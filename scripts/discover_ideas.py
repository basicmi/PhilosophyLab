#!/usr/bin/env python3
"""Collect public RSS metadata into a review-only Idea Observatory candidate feed."""
import datetime as dt
import hashlib
import html
import json
import re
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONFIG = ROOT / "config" / "idea-discovery-sources.json"
OUTPUT = ROOT / "data" / "discovery-candidates.json"
UA = "PhilosophyLab-IdeaDiscovery/1.0 (+https://github.com/basicmi/PhilosophyLab)"

def clean(value, limit=900):
    value = html.unescape(re.sub(r"<[^>]+>", " ", value or ""))
    value = re.sub(r"\s+", " ", value).strip()
    return value[:limit]

def parse_date(value):
    if not value:
        return None
    for fmt in ("%a, %d %b %Y %H:%M:%S %z", "%Y-%m-%dT%H:%M:%SZ", "%Y-%m-%d"):
        try:
            parsed = dt.datetime.strptime(value.strip(), fmt)
            if parsed.tzinfo is None:
                parsed = parsed.replace(tzinfo=dt.timezone.utc)
            return parsed.astimezone(dt.timezone.utc)
        except ValueError:
            pass
    try:
        return dt.datetime.fromisoformat(value.replace("Z", "+00:00")).astimezone(dt.timezone.utc)
    except ValueError:
        return None

def tag_text(node, names):
    for name in names:
        found = node.find(name)
        if found is not None and found.text:
            return found.text.strip()
    return ""

def collect_feed(feed, cutoff, limit):
    request = urllib.request.Request(feed["url"], headers={"User-Agent": UA, "Accept": "application/rss+xml, application/xml, text/xml"})
    with urllib.request.urlopen(request, timeout=25) as response:
        payload = response.read(4_000_000)
    root = ET.fromstring(payload)
    items = root.findall(".//item")
    if not items:
        ns = {"atom": "http://www.w3.org/2005/Atom"}
        items = root.findall(".//atom:entry", ns)
    collected = []
    for item in items:
        title = clean(tag_text(item, ["title", "{http://www.w3.org/2005/Atom}title"]), 300)
        link = tag_text(item, ["link"])
        if not link:
            link_node = item.find("{http://www.w3.org/2005/Atom}link")
            link = link_node.get("href", "") if link_node is not None else ""
        summary = tag_text(item, ["description", "{http://www.w3.org/2005/Atom}summary", "{http://www.w3.org/2005/Atom}content"])
        date_raw = tag_text(item, ["pubDate", "published", "updated", "{http://www.w3.org/2005/Atom}published", "{http://www.w3.org/2005/Atom}updated"])
        published = parse_date(date_raw)
        if not title or not link or (published and published < cutoff):
            continue
        authors = tag_text(item, ["author", "dc:creator", "{http://purl.org/dc/elements/1.1/}creator"])
        identity = hashlib.sha256(link.encode("utf-8")).hexdigest()[:20]
        collected.append({
            "id": "discovery-" + identity,
            "title": title,
            "url": link,
            "summary": clean(summary, 900),
            "published_at": published.isoformat().replace("+00:00", "Z") if published else "",
            "author": clean(authors, 180),
            "source_id": feed["id"],
            "source_name": feed["name"],
            "topic": feed.get("topic", "待分类"),
            "kind": feed.get("kind", "article"),
            "discovered_at": dt.datetime.now(dt.timezone.utc).isoformat().replace("+00:00", "Z")
        })
        if len(collected) >= limit:
            break
    return collected

def main():
    config = json.loads(CONFIG.read_text(encoding="utf-8"))
    now = dt.datetime.now(dt.timezone.utc)
    cutoff = now - dt.timedelta(days=int(config.get("lookback_days", 21)))
    all_items, statuses, successful = {}, [], 0
    for feed in config["feeds"]:
        try:
            items = collect_feed(feed, cutoff, int(config.get("max_items_per_feed", 12)))
            successful += 1
            statuses.append({"id": feed["id"], "name": feed["name"], "ok": True, "items": len(items)})
            for item in items:
                all_items[item["id"]] = item
        except (urllib.error.URLError, TimeoutError, ET.ParseError, OSError, ValueError) as exc:
            statuses.append({"id": feed["id"], "name": feed["name"], "ok": False, "error": str(exc)[:240]})
            print(f"WARNING: {feed['id']}: {exc}", file=sys.stderr)
    if successful == 0:
        raise SystemExit("All configured RSS feeds failed; refusing to overwrite the last successful candidate snapshot.")
    previous = {}
    if OUTPUT.exists():
        try:
            previous = json.loads(OUTPUT.read_text(encoding="utf-8"))
        except (json.JSONDecodeError, OSError):
            previous = {}
    existing = {x.get("id"): x for x in previous.get("candidates", []) if x.get("id")}
    merged = {**existing, **all_items}
    candidates = sorted(merged.values(), key=lambda x: x.get("published_at", ""), reverse=True)[:180]
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    document = {
        "schema_version": 1,
        "generated_at": now.isoformat().replace("+00:00", "Z"),
        "lookback_days": int(config.get("lookback_days", 21)),
        "source_status": statuses,
        "candidate_count": len(candidates),
        "candidates": candidates
    }
    OUTPUT.write_text(json.dumps(document, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Collected {len(all_items)} current items; retained {len(candidates)} candidates from {successful}/{len(config['feeds'])} feeds.")

if __name__ == "__main__":
    main()
