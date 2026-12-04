(function(){
"use strict";
const KEY="philosophy-idea-observatory-v1", $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const seeds=[
["wolfram-01","简单规则能否产生复杂世界？","复杂性与计算","00:35–09:19","非常简单的局部规则也可能产生极其复杂、难以直观预测的行为。",["元胞自动机由简单的局部更新规则构成。","反复执行规则可以产生复杂图案。","规则简单不意味着行为简单。"],["复杂图案是否等于复杂行为？","从元胞自动机推广到自然界，需要哪些证据？"],"简单模型展示复杂性的可能性，但不能仅凭图案相似证明自然界采用同一机制。",["Cellular Automata","Rule 30"]],
["wolfram-02","Rule 30：确定性规则为何产生貌似随机的结果？","随机性与确定性","12:09–13:22","一个确定性的简单规则，可以生成对观察者而言近似随机的序列。",["Rule 30 的更新规则是确定的。","从单个初始格子出发，迭代产生复杂图案。","其中心列在实践中呈现难以预测的模式。"],["统计上像随机，是否意味着真正随机？","不可预测性是否取决于计算资源？"],"伪随机、统计随机和算法不可压缩性是不同概念，不能混为一谈。",["Randomness","Determinism"]],
["wolfram-03","计算不可约性：知道规则不等于能预测结果","科学哲学","17:18–18:55","某些系统即使规则已知，也可能没有有效捷径预测远期状态，只能逐步运行。",["系统按明确规则演化。","预测远期状态可能需要执行大量中间步骤。","知道规则不保证能够快速预测结果。"],["如何区分真正不可约与暂时没找到捷径？","哪些复杂系统已有可验证的不可约证据？"],"不可约性必须针对具体问题、预测目标与计算模型定义；不能把预测困难直接视为基本定律。",["Computational Irreducibility","Prediction"]],
["wolfram-04","计算等价原理：复杂系统的计算能力是否趋同？","计算理论","10:24–11:23; 39:44–40:17","Wolfram 猜想，许多非简单的自然与人工系统可能达到相近的通用计算能力。",["不同计算模型可以模拟彼此。","许多自然系统呈现复杂行为。","Wolfram 将这一观察推广为计算等价原理。"],["如何定义足够复杂？","通用计算能力相同，是否意味着系统能力或行为相同？"],"图灵完备性不代表资源效率、可观测行为或实际能力等价；原理的普遍适用性仍有争议。",["Computational Equivalence","Turing Completeness"]],
["wolfram-05","Ruliad：所有可能计算的抽象整体","形而上学与物理","31:00–33:45","Ruliad 被描述为所有可能计算及其相互关联形成的抽象整体。",["存在大量可能的计算规则与初始状态。","不同计算过程可能产生相同结果并彼此关联。","将所有可能计算及其关系视为一个整体，称为 Ruliad。"],["Ruliad 是数学对象、模型，还是物理本体？","从抽象上包含所有计算，如何推出我们的宇宙由它描述？"],"定义涵盖可能计算的抽象结构，不等于证明现实世界就是该结构的物理实现。",["Ruliad","Ontology"]],
["wolfram-06","观察者的计算边界与热力学第二定律","观察者与热力学","34:20–38:29","Wolfram 强调有限计算能力的观察者如何体验微观复杂过程，并形成宏观不可逆性的描述。",["微观动力学在理想条件下可能具有时间反演对称性。","有限观察者无法追踪全部微观状态。","宏观上呈现不可逆与熵增的经验。"],["观察者计算边界在热力学解释中扮演什么角色？","这是否补充还是挑战统计力学的标准解释？"],"热力学第二定律的标准统计力学解释还涉及概率、宏观态、初始条件与典型性；不能简单归结为人类算力不足。",["Observer","Entropy"]],
["wolfram-07","计算不可约性是否为自由意志留下空间？","自由意志与决定论","44:59–46:17","即使底层规则是确定的，计算不可约性也可能使行为无法被外部观察者提前预测。",["人的行为可能由底层物理规则决定。","复杂过程可能无法被有效简化或提前预测。","外部观察者需要实际运行过程才能知道行为结果。"],["不可预测性与自由意志之间是否存在逻辑跳跃？","自由意志需要不可预测性，还是理由响应能力与自主性？"],"不可预测性不等于自由意志；随机数生成器同样可能不可预测，却不因此拥有意志。",["Free Will","Determinism","Compatibilism"]],
["wolfram-08","AI 是否会成为一种需要共存的新文明？","AI 与社会哲学","46:17–51:55","高度复杂的 AI 可能产生难以完全预测的行为，人类需要发展与之共存的治理方式。",["复杂计算系统可能出现难以预见的行为。","能力与可预测性之间可能存在张力。","人类或许需要建立与 AI 共存的制度与边界。"],["不可预测的内部过程是否意味着无法治理？","可验证边界、沙箱、权限控制能否兼顾能力与安全？"],"内部行为不可完全预测，不等于外部行动不可约束；权限控制、监控、形式化约束和故障隔离仍可发挥作用。",["AI Governance","Agency","Safety"]]
];
function db(){try{const d=JSON.parse(localStorage.getItem(KEY)||"{}");return {inbox:Array.isArray(d.inbox)?d.inbox:[],accepted:Array.isArray(d.accepted)?d.accepted:[],rejected:Array.isArray(d.rejected)?d.rejected:[],sessions:Array.isArray(d.sessions)?d.sessions:[],projects:Array.isArray(d.projects)?d.projects:[],active:d.active||null};}catch(e){return {inbox:[],accepted:[],rejected:[],sessions:[],projects:[],active:null};}}
function put(d){localStorage.setItem(KEY,JSON.stringify(d));}
function init(){const d=db();if(!d.inbox.length&&!d.accepted.length&&!d.rejected.length){d.inbox=seeds.map(s=>({id:s[0],title:s[1],topic:s[2],timestamp:s[3],claim:s[4],argument:s[5],questions:s[6],counter:s[7],tags:s[8],source:"Stephen Wolfram · Computational Universe Talk",kind:"talk",status:"inbox",discussion:"",position:"",confidence:"",createdAt:"2026-12-02"}));put(d);}render();}
function renderPositionHistory(x){
const history=Array.isArray(x.positionHistory)?x.positionHistory:[];
const confidenceLabel={low:"低",medium:"中",high:"高"};
return '<section class="io-evolution"><div class="io-evolution-head"><div><span class="io-kicker">POSITION JOURNAL · V6.1</span><h3>观点演化记录</h3><p>记录你何时、为什么改变立场。历史记录只追加，不覆盖旧版本。</p></div><span class="io-chip">'+history.length+' 个版本</span></div>'+
(history.length?'<ol class="io-timeline">'+history.map(h=>'<li class="io-timeline-item"><span class="io-timeline-dot"></span><div><div class="io-timeline-meta"><b>'+(h.type==="accepted"?"首次纳入":"观点修正")+'</b><time>'+esc(h.at?new Date(h.at).toLocaleString():"时间未知")+'</time></div><p class="io-version-position">'+esc(h.position||"未记录立场")+'</p>'+(h.reason?'<p class="io-version-reason"><b>变化原因：</b>'+esc(h.reason)+'</p>':"")+(h.evidence?'<p class="io-version-evidence"><b>新证据 / 参考来源：</b>'+esc(h.evidence)+'</p>':"")+'<span class="io-version-confidence">信心：'+esc(confidenceLabel[h.confidence]||"未判断")+'</span></div></li>').join("")+'</ol>':'<p class="io-muted">尚无历史版本。</p>')+
'<div class="io-evolution-form"><h4>记录一次观点修正</h4><label>修正后的立场<textarea id="io-revision-position" placeholder="现在你如何理解这个问题？尽量写出完整、可检验的表述。"></textarea></label><label>为什么发生变化？<textarea id="io-revision-reason" placeholder="是什么论证、反例、经验或讨论促使你调整立场？"></textarea></label><label>新证据 / 来源（可选）<input id="io-revision-evidence" placeholder="论文标题、URL、页码或其他可追溯线索"></label><label>当前信心程度<select id="io-revision-confidence"><option value="">尚未判断</option><option value="low">低</option><option value="medium">中</option><option value="high">高</option></select></label><button class="primary" id="io-add-revision">保存为新版本</button><p id="io-revision-status" class="io-muted" aria-live="polite"></p></div></section>';
}
function viewpointNodes(){
try{const course=JSON.parse(localStorage.getItem("philosophy-course-v1")||"{}");return Array.isArray(course.viewpoints29)?course.viewpoints29:[];}catch(e){return [];}
}
function renderKnowledgeLinks(x){
const nodes=viewpointNodes(),links=Array.isArray(x.graphLinks)?x.graphLinks:[];
const relation={supports:"支持",challenges:"反驳",depends:"依赖前提",evidence:"证据支持",qualifies:"限定",revises:"修正",related:"相关"};
const cards=links.map((l,i)=>{const node=nodes.find(n=>String(n.id)===String(l.targetId));return '<article class="io-knowledge-link"><div><b>'+esc(node?.claim||l.targetClaim||l.targetId)+'</b><span>'+esc(relation[l.relation]||l.relation)+' · '+esc(l.createdAt?new Date(l.createdAt).toLocaleDateString():"")+'</span></div><p>'+esc(l.rationale||"")+'</p><small>已由你确认写入观点图谱</small></article>';}).join("");
const options=nodes.map(n=>'<option value="'+esc(n.id)+'">'+esc((n.claim||"未命名观点").slice(0,180))+'</option>').join("");
return '<section class="io-knowledge-panel"><div class="io-evolution-head"><div><span class="io-kicker">KNOWLEDGE BRIDGE · V6.2</span><h3>连接到个人知识图谱</h3><p>把这条已确认思想与既有观点连接。每条关系都由你选择并确认，不自动推断。</p></div><span class="io-chip">'+links.length+' 条连接</span></div>'+
(cards||'<p class="io-muted">尚未建立连接。</p>')+
(nodes.length?'<div class="io-knowledge-form"><label>选择已有观点<select id="io-link-target"><option value="">选择一个观点…</option>'+options+'</select></label><label>关系类型<select id="io-link-relation"><option value="supports">支持</option><option value="challenges">反驳 / 挑战</option><option value="depends">依赖前提</option><option value="evidence">提供证据</option><option value="qualifies">限定</option><option value="revises">修正</option><option value="related">相关</option></select></label><label>连接理由<textarea id="io-link-rationale" placeholder="说明两条观点之间的具体逻辑关系；避免只写‘有关’。"></textarea></label><button class="primary" id="io-save-knowledge-link">确认建立连接</button><p id="io-link-status" class="io-muted" aria-live="polite"></p></div>':'<p class="io-muted">当前没有可连接的个人观点节点。请先在 Philosophy Lab 的观点图谱中建立观点。</p>')+
'</section>';
}
function safeEvidenceUrl(value){
const url=String(value||"").trim();if(!url)return "";
if(!/^https?:\/\//i.test(url))return "";
try{const parsed=new URL(url);return parsed.protocol==="https:"||parsed.protocol==="http:"?parsed.href:"";}catch(e){return "";}
}
const evaluationLevels={unknown:"尚未判断",strong:"较强",moderate:"中等",weak:"较弱",na:"不适用"};
function validateEvidenceEvaluation(value){
return ["sourceReliability","methodQuality","inferenceStrength"].every(k=>Object.hasOwn(evaluationLevels,value[k]))&&["unknown","consistent","conflicting","mixed"].includes(value.conflict)&&["unknown","none","premise","scope","conclusion"].includes(value.counterEffect)&&typeof value.rationale==="string"&&!!value.rationale.trim();
}
function renderEvidenceEvaluation(entry,index,readOnly){
const e=entry.evaluation||{},conflicts={unknown:"尚未判断",consistent:"暂未发现冲突",conflicting:"存在冲突",mixed:"部分一致"},effects={unknown:"尚未判断",none:"不构成反例",premise:"挑战前提",scope:"限制适用范围",conclusion:"挑战结论"};
const options=(values,current)=>Object.entries(values).map(([key,label])=>'<option value="'+key+'" '+(key===(current||"unknown")?"selected":"")+'>'+esc(label)+'</option>').join("");
const select=(key,label,values)=>'<label>'+label+'<select data-eval-field="'+key+'" '+(readOnly?"disabled":"")+'>'+options(values,e[key])+'</select></label>';
return '<details class="io-evaluation" data-eval-index="'+index+'"><summary>证据评估 · '+(e.assessedAt?"已记录人工判断":"尚未评估")+'</summary><p class="io-muted">来源质量、推理强度与支持方向分别判断，不计算真理分数。</p>'+select("sourceReliability","来源可靠性",evaluationLevels)+select("methodQuality","研究方法质量（非实证论证可选不适用）",evaluationLevels)+select("inferenceStrength","证据到主张的推理强度",evaluationLevels)+select("conflict","与其他来源的冲突",conflicts)+select("counterEffect","反例的作用",effects)+'<label>判断理由 / 方法限制 / 冲突来源<textarea data-eval-field="rationale" maxlength="3000" '+(readOnly?"disabled":"")+'>'+esc(e.rationale||"")+'</textarea></label>'+(readOnly?"":'<button type="button" data-eval-save="'+index+'">保存人工评估</button><p class="io-muted" data-eval-status aria-live="polite"></p>')+'</details>';
}
function renderEvidenceLedger(item,readOnly){
const entries=Array.isArray(item.evidenceEntries)?item.evidenceEntries:[];
const relation={supports:"支持",challenges:"反驳",qualifies:"限定",undercuts:"削弱",contextualizes:"提供背景"};
const quality={primary:"一手来源",peer_reviewed:"同行评审研究",scholarly:"学术出版物",empirical:"经验 / 实证材料",reference:"参考资料",other:"其他"};
const cards=entries.map((entry,index)=>{
const url=safeEvidenceUrl(entry.url);
return '<article class="io-evidence-card"><div class="io-evidence-card-head"><div><span class="io-evidence-relation">'+esc(relation[entry.relation]||"未分类关系")+'</span><b>'+esc(entry.sourceTitle||"未命名来源")+'</b><span class="io-evidence-meta">'+esc(entry.author||"作者未注明")+' · '+esc(quality[entry.quality]||"类型未注明")+' · '+esc(entry.locator||"位置未注明")+'</span></div><span class="io-evidence-state '+(entry.reviewed?"reviewed":"")+'">'+(entry.reviewed?"已人工核验":"待核验")+'</span></div>'+(entry.linkedClaim?'<p><b>关联主张：</b>'+esc(entry.linkedClaim)+'</p>':"")+(entry.excerpt?'<blockquote>'+esc(entry.excerpt)+'</blockquote>':"")+(entry.notes?'<p>'+esc(entry.notes)+'</p>':"")+(url?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">打开来源 ↗</a>':(entry.url?'<span class="io-muted">来源链接格式无效，未生成可点击链接。</span>':""))+renderEvidenceEvaluation(entry,index,readOnly)+'<div class="io-evidence-actions">'+(readOnly?"":'<button type="button" data-evidence-review="'+index+'">'+(entry.reviewed?"撤销核验":"标记为已核验")+'</button><button type="button" data-evidence-delete="'+index+'">删除</button>')+'<span class="io-evidence-date">记录于 '+esc(entry.createdAt?new Date(entry.createdAt).toLocaleDateString():"日期未知")+'</span></div></article>';
}).join("");
return '<section class="io-evidence-ledger"><div class="io-evidence-head"><div><span class="io-kicker">EVIDENCE LEDGER · V6.7</span><h3>证据账本</h3><p>记录来源、证据与具体主张之间的关系。证据条目是研究材料，不代表结论已被证明。</p></div><span class="io-chip">'+entries.length+' 条记录 · '+entries.filter(e=>e.reviewed).length+' 条已核验</span></div>'+(cards||'<p class="io-muted">还没有证据记录。可以从一条原始来源或反例开始。</p>')+(readOnly?'<p class="io-muted">此条目已归档，证据记录仅供查看。</p>':'<details class="io-evidence-add"><summary>＋ 添加证据 / 来源</summary><div class="io-evidence-form"><label>来源标题 *<input id="io-evidence-title" maxlength="240" placeholder="论文、书籍、数据集或原始文献名称"></label><div class="io-evidence-grid"><label>作者 / 机构<input id="io-evidence-author" maxlength="180" placeholder="作者或发布机构"></label><label>来源类型<select id="io-evidence-quality"><option value="primary">一手来源</option><option value="peer_reviewed">同行评审研究</option><option value="scholarly">学术出版物</option><option value="empirical">经验 / 实证材料</option><option value="reference">参考资料</option><option value="other">其他</option></select></label></div><label>来源链接（可选）<input id="io-evidence-url" type="url" maxlength="1200" placeholder="https://..."></label><div class="io-evidence-grid"><label>页码 / 段落 / 时间戳<input id="io-evidence-locator" maxlength="180" placeholder="例如：p. 12、§3、12:30"></label><label>与主张的关系<select id="io-evidence-relation"><option value="supports">支持</option><option value="challenges">反驳</option><option value="qualifies">限定</option><option value="undercuts">削弱</option><option value="contextualizes">提供背景</option></select></label></div><label>关联的具体主张<input id="io-evidence-claim" maxlength="500" placeholder="它支持或挑战哪一个具体命题？"></label><label>摘录 / 数据 / 关键内容<textarea id="io-evidence-excerpt" maxlength="5000" placeholder="记录可追溯的原文、数据或摘要，并保留上下文。"></textarea></label><label>我的评注<textarea id="io-evidence-notes" maxlength="2000" placeholder="它的适用范围、方法限制、潜在偏差或需要进一步核实之处。"></textarea></label><button type="button" class="primary" id="io-evidence-save">保存证据记录</button><p id="io-evidence-status" class="io-muted" aria-live="polite"></p><p class="io-muted">保存后默认标记为“待核验”。只有你亲自检查来源与上下文后，才将其标记为已核验。来源类型是分类，不是质量评分。</p></div></details>')+'</section>';
}
function findEvidenceItem(id){
const d=db();for(const key of ["inbox","accepted","rejected"]){const item=d[key].find(x=>x.id===id);if(item)return {d,key,item};}return null;
}
function wireEvidence(item,readOnly){
const section=document.querySelector(".io-evidence-ledger");if(!section||readOnly)return;
const save=$("io-evidence-save");
if(save)save.onclick=()=>{
const title=$("io-evidence-title").value.trim(),url=$("io-evidence-url").value.trim(),locator=$("io-evidence-locator").value.trim(),excerpt=$("io-evidence-excerpt").value.trim(),status=$("io-evidence-status");
if(!title){status.textContent="请填写来源标题。";return;}
if(url&&!safeEvidenceUrl(url)){status.textContent="来源链接必须是有效的 http:// 或 https:// 地址。";return;}
if(!locator&&!excerpt){status.textContent="请至少填写页码 / 位置，或摘录 / 数据，确保记录可追溯。";return;}
const found=findEvidenceItem(item.id);if(!found){status.textContent="找不到对应思想记录，请刷新后重试。";return;}
found.item.evidenceEntries=Array.isArray(found.item.evidenceEntries)?found.item.evidenceEntries:[];
const id=window.crypto?.randomUUID?window.crypto.randomUUID():"ev-"+Date.now()+"-"+Math.random().toString(36).slice(2,8);
found.item.evidenceEntries.push({id,sourceTitle:title,author:$("io-evidence-author").value.trim(),quality:$("io-evidence-quality").value,url,locator,relation:$("io-evidence-relation").value,linkedClaim:$("io-evidence-claim").value.trim(),excerpt,notes:$("io-evidence-notes").value.trim(),reviewed:false,createdAt:new Date().toISOString()});
found.item.updatedAt=new Date().toISOString();put(found.d);render();
};
section.querySelectorAll("[data-eval-save]").forEach(button=>button.onclick=()=>{
const panel=button.closest(".io-evaluation"),status=panel.querySelector("[data-eval-status]"),value={};
panel.querySelectorAll("[data-eval-field]").forEach(el=>value[el.dataset.evalField]=el.value);
if(!validateEvidenceEvaluation(value)){status.textContent="请填写评估理由并检查选项。";return;}
const found=findEvidenceItem(item.id),original=item.evidenceEntries?.[Number(button.dataset.evalSave)],entry=found?.item.evidenceEntries?.find(e=>e.id===original?.id);
if(!entry||found.key==="rejected"){status.textContent="记录已不存在或已归档。";return;}
entry.evaluation={...value,assessedAt:new Date().toISOString()};put(found.d);status.textContent="人工评估已保存；未改变观点信心或核验状态。";panel.querySelector("summary").textContent="证据评估 · 已记录人工判断";
});
section.querySelectorAll("[data-evidence-review]").forEach(button=>button.onclick=()=>{
const found=findEvidenceItem(item.id),entry=found?.item.evidenceEntries?.[Number(button.dataset.evidenceReview)];if(!entry)return;
entry.reviewed=!entry.reviewed;entry.reviewedAt=entry.reviewed?new Date().toISOString():null;put(found.d);render();
});
section.querySelectorAll("[data-evidence-delete]").forEach(button=>button.onclick=()=>{
const found=findEvidenceItem(item.id),index=Number(button.dataset.evidenceDelete);if(!found||!found.item.evidenceEntries?.[index])return;
if(!window.confirm("确定删除这条证据记录？此操作会同步保存到本地档案。"))return;
found.item.evidenceEntries.splice(index,1);put(found.d);render();
});
}
function detail(x,archived){return '<div class="io-detail-head"><span class="io-kicker">'+esc(x.source||"手动导入")+' '+esc(x.timestamp||"")+'</span><h2>'+esc(x.title)+'</h2><p>'+esc(x.topic||"未分类")+'</p>'+(x.url?'<a href="'+esc(x.url)+'" target="_blank" rel="noopener">打开原始来源 ↗</a>':"")+'</div>'+(x.claim?'<div class="io-callout"><b>核心观点（来源提炼）</b><p>'+esc(x.claim)+'</p></div>':"")+(x.raw?'<h3>原始内容</h3><p class="io-raw">'+esc(x.raw)+'</p>':"")+(x.argument?.length?'<h3>论证结构</h3><ol>'+x.argument.map(v=>'<li>'+esc(v)+'</li>').join("")+'</ol>':"")+(x.questions?.length?'<h3>值得追问</h3><ul>'+x.questions.map(v=>'<li>'+esc(v)+'</li>').join("")+'</ul>':"")+(x.counter?'<div class="io-counter"><b>初步反方意见 / 需要检验之处</b><p>'+esc(x.counter)+'</p></div>':"")+renderEvidenceLedger(x,x.status==="rejected")+(x.aiAnalysis?renderAIAnalysis(x.aiAnalysis,x):"")+(archived?"":'<div class="io-ai-tools"><button id="io-ai-analyze" class="primary">✧ AI 拆解 + 思想关联分析</button><span class="io-muted">复用 V5.1 模型配置。分析时会将当前候选原文及最多 80 条个人观点图谱节点发送至你配置的模型服务；请确认该服务可信。结果不会自动覆盖原始材料或写入知识图谱。</span></div><p id="io-ai-status" class="io-muted" aria-live="polite"></p>')+'<div class="io-tags">'+(x.tags||[]).map(t=>'<span>'+esc(t)+'</span>').join("")+'</div><h3>我的讨论记录</h3><label>我如何理解这个观点？<textarea id="io-discussion" '+(archived?"disabled":"")+' placeholder="用自己的话重述观点，记录疑问与论据……">'+esc(x.discussion||"")+'</textarea></label><label>我的当前立场 / 修正后的观点<textarea id="io-position" '+(archived?"disabled":"")+' placeholder="我赞成、反对还是暂时搁置？理由是什么？">'+esc(x.position||"")+'</textarea></label><label>信心程度<select id="io-confidence" '+(archived?"disabled":"")+'><option value="">尚未判断</option><option value="low">低</option><option value="medium">中</option><option value="high">高</option></select></label>'+(archived?'<p class="io-muted">此观点已归档，不会自动写入原有课程或概念库。</p>':'<div class="io-review-note">纳入规则：先完成理解记录和当前立场，再由你明确确认。导入、阅读或 AI 提炼都不会自动纳入。</div><div class="io-actions"><button id="io-save-notes">保存讨论</button><button class="primary" id="io-accept">确认纳入思想档案</button><button id="io-reject">暂不纳入 / 归档</button></div><p id="io-status" class="io-muted" aria-live="polite"></p>')+(x.status==="accepted"?renderPositionHistory(x)+renderKnowledgeLinks(x):"");}
function buildResearchNetwork(d){
const nodes=[],edges=[],byId=new Map(),list=v=>Array.isArray(v)?v:[],add=(id,kind,label,note="",url="")=>{if(byId.has(id))return;const n={id,kind,label:String(label||"未命名"),note:String(note||""),url:safeEvidenceUrl(url)};nodes.push(n);byId.set(id,n);},edge=(from,to,label)=>{if(byId.has(from)&&byId.has(to)&&!edges.some(e=>e.from===from&&e.to===to&&e.label===label))edges.push({from,to,label});};
for(const p of list(d.projects))add("project:"+p.id,"项目",p.title,p.question);
for(const s of list(d.sessions)){
const id="session:"+s.id;add(id,"研究会话",s.question,s.myResponse||s.position);
for(const [key,label] of [["premises","前提"],["inferences","推理"],["conclusion","结论"],["hiddenAssumptions","隐含假设"],["counterexamples","反例"],["weakPoints","薄弱环节"]]){
const value=s.argumentMap?.[key];if(!value||(Array.isArray(value)&&!value.length))continue;
const aid=id+":"+key;add(aid,"论证草案",label,Array.isArray(value)?value.join("\n"):String(value));edge(id,aid,"包含草案");
}}
for(const [key,status] of [["accepted","已确认"],["inbox","待讨论"],["rejected","已归档"]])for(const x of list(d[key])){
const id="idea:"+x.id;if(byId.has(id))continue;add(id,"思想",x.title,status+" · "+(x.position||x.claim||""),x.url);
if(x.researchSessionId)edge("session:"+x.researchSessionId,id,"讨论形成候选");
for(const e of list(x.evidenceEntries)){if(!e||!e.id)continue;const eid=id+":evidence:"+e.id;add(eid,"证据",e.sourceTitle,[e.linkedClaim,e.excerpt,e.reviewed?"已人工核验":"待核验",e.evaluation?.rationale].filter(Boolean).join("\n"),e.url);edge(eid,id,({supports:"支持",challenges:"反驳",qualifies:"限定",undercuts:"削弱",contextualizes:"提供背景"})[e.relation]||"记录关联");}
}
for(const p of list(d.projects)){for(const id of list(p.ideaIds))edge("project:"+p.id,"idea:"+id,"收录");for(const id of list(p.sessionIds))edge("project:"+p.id,"session:"+id,"收录");}
return {nodes,edges};
}
function networkLayout(id,edges,limit=12){
const adjacent=edges.filter(e=>e.from===id||e.to===id),ids=[...new Set(adjacent.map(e=>e.from===id?e.to:e.from))].filter(x=>x!==id),shown=ids.slice(0,limit);
return {points:shown.map((nodeId,i)=>{const angle=-Math.PI/2+2*Math.PI*i/shown.length;return {id:nodeId,x:320+220*Math.cos(angle),y:215+145*Math.sin(angle)};}),hidden:ids.length-shown.length};
}
function networkDiagram(id,byId,edges){
const {points,hidden}=networkLayout(id,edges),colors={"项目":"#e2e8ee","研究会话":"#e9e6dc","思想":"#e2e8ee","论证草案":"#f0e6da","证据":"#e1eadf"},short=v=>Array.from(String(v)).length>13?Array.from(String(v)).slice(0,12).join("")+"…":String(v);
const lines=points.map(p=>'<line x1="320" y1="215" x2="'+p.x+'" y2="'+p.y+'" stroke="#9ca9a7" stroke-width="1.5"/>').join("");
const node=(n,x,y,center)=>'<g role="button" tabindex="0" data-network-target="'+esc(n.id)+'" aria-label="'+esc(n.label)+'" class="io-network-svg-node"><title>'+esc(n.label)+'</title><rect x="'+(x-65)+'" y="'+(y-22)+'" width="130" height="44" rx="7" fill="'+(center?"#314e60":colors[n.kind]||"#eee")+'" stroke="#9ca9a7"/><text x="'+x+'" y="'+(y-4)+'" text-anchor="middle" font-size="10" fill="'+(center?"#fff":"#52615f")+'">'+esc(n.kind)+'</text><text x="'+x+'" y="'+(y+12)+'" text-anchor="middle" font-size="12" fill="'+(center?"#fff":"#273735")+'">'+esc(short(n.label))+'</text></g>';
return '<div class="io-graph-controls"><button type="button" data-graph-zoom="out" aria-label="缩小图谱">−</button><button type="button" data-graph-zoom="reset">重置</button><button type="button" data-graph-zoom="in" aria-label="放大图谱">＋</button></div><div class="io-graph-scroll"><svg class="io-network-svg" viewBox="0 0 640 430" width="640" height="430" aria-label="当前节点的局部关系图">'+lines+points.map(p=>node(byId.get(p.id),p.x,p.y,false)).join("")+node(byId.get(id),320,215,true)+'</svg></div><p class="io-muted">点击节点探索其邻接关系。'+(hidden?"还有 "+hidden+" 个邻居，请在下方完整关系列表中查看。":"线条表示记录关联；方向和类型见下方列表。")+'</p>';
}
function collectResearchGaps(d){
const rows=[],list=x=>Array.isArray(x)?x:[],nonempty=x=>Array.isArray(x)?x.some(nonempty):typeof x==="string"?!!x.trim():!!x&&typeof x==="object"&&Object.values(x).some(nonempty);
const add=(type,id,title,detail,action,area)=>rows.push({type,id,title,detail,action,area});
for(const x of [...list(d.inbox),...list(d.accepted)]){
if(!x||!x.id)continue;
const es=list(x.evidenceEntries).filter(Boolean),title=x.title||"未命名思想";
const support=es.filter(e=>e.relation==="supports"&&e.reviewed===true);
if(!support.length)add("support",x.id,title,"账本尚无已人工核验的支持性记录；不代表该主张客观上没有证据。","明确具体主张，补充并核验来源。","idea");
for(const e of es){
if(e.reviewed!==true||!e.evaluation?.assessedAt)add("review",x.id,title,"证据「"+(e.sourceTitle||"未命名")+"」尚待"+(e.reviewed!==true?"来源核验":"人工评估")+"。","检查来源、适用范围与推理强度。","idea");
if(e.evaluation?.conflict==="conflicting"||e.evaluation?.conflict==="mixed")add("conflict",x.id,title,"人工评估标记「"+(e.sourceTitle||"未命名")+"」存在冲突或部分一致："+(e.evaluation.rationale||"未说明理由"),"核对冲突来源是否讨论相同命题及条件。","idea");
}
const opposing=es.filter(e=>["challenges","undercuts"].includes(e.relation));
if(opposing.length)add("challenge",x.id,title,"记录了 "+opposing.length+" 条反驳或削弱关系；尚不能仅凭条目判定主张错误。","检查反驳针对前提、推理还是结论，并记录回应。","idea");
}
for(const session of list(d.sessions)){
if(!session||!session.id)continue;
const title=session.question||"未命名研究会话";
if(nonempty(session.assumptions)||nonempty(session.argumentMap?.hiddenAssumptions))add("assumption",session.id,title,"会话保存了隐含假设，当前记录没有逐项验证状态。","逐条区分定义、经验假设与逻辑前提。","session");
if(nonempty(session.strongestObjection)&&!nonempty(session.myResponse))add("response",session.id,title,"存在反方论证，但未记录个人回应。","先重述最强反方，再记录自己的回应。","session");
if(nonempty(session.tests)||nonempty(session.argumentMap?.weakPoints))add("test",session.id,title,"会话记录了检验判准或薄弱环节；尚无逐项完成状态。","选择可检验的问题，明确什么结果会改变立场。","session");
}
return rows;
}
const researchGapLabels={support:"支持记录不足",review:"待核验或评估",conflict:"人工标记的冲突",challenge:"反方材料",assumption:"隐含假设",response:"未记录回应",test:"检验线索"};
function renderResearchGaps(){try{return renderResearchGapsView();}finally{rememberResearchForm();}}
function renderResearchGapsView(){
const main=$("main");if(!main)return;const rows=collectResearchGaps(db());
main.innerHTML='<section class="io-page">'+researchNavigation("gaps")+'<div class="eyebrow">RESEARCH GAPS · V7.3</div><h1>研究空白与冲突线索</h1><p class="lead">从本地记录生成可复查的研究线索，不进行自动真伪判断。缺少记录不等于缺少真实证据；冲突必须由你核查。</p><div class="io-gap-summary">'+Object.entries(researchGapLabels).map(([key,label])=>'<div><b>'+rows.filter(x=>x.type===key).length+'</b><span>'+label+'</span></div>').join("")+'</div><label>筛选线索<select id="io-gap-filter"><option value="">全部类型</option>'+Object.entries(researchGapLabels).map(([key,label])=>'<option value="'+key+'">'+label+'</option>').join("")+'</select></label><div id="io-gap-list"></div></section>';
wireResearchNavigation();
function refresh(){const kind=$("io-gap-filter").value,filtered=rows.filter(x=>!kind||x.type===kind),box=$("io-gap-list");box.innerHTML=filtered.map((x,i)=>'<article class="io-gap-card"><span class="io-kicker">'+esc(researchGapLabels[x.type])+'</span><h3>'+esc(x.title)+'</h3><p>'+esc(x.detail)+'</p><p><b>建议：</b>'+esc(x.action)+'</p><button data-gap-index="'+i+'">打开原始记录</button></article>').join("")||'<p class="io-muted">当前没有匹配的线索。这不代表研究已经完备。</p>';box.querySelectorAll("[data-gap-index]").forEach(b=>b.onclick=()=>{const x=filtered[Number(b.dataset.gapIndex)];if(!x)return;if(x.area==="session"){renderSocraticStudio();loadSocraticSession(x.id);}else{const d=db(),filter=d.accepted.some(v=>v.id===x.id)?"accepted":"inbox";d.active=x.id;put(d);render(filter);}});}
$("io-gap-filter").onchange=refresh;refresh();
}
function buildResearchReport(d,projectId){
const list=x=>Array.isArray(x)?x.filter(Boolean):[],project=list(d.projects).find(p=>p.id===projectId);if(!project)return "";
const text=v=>Array.isArray(v)?v.map(text).filter(Boolean).join("；"):v&&typeof v==="object"?Object.entries(v).map(([k,val])=>k+"："+text(val)).join("；"):String(v??"").trim();
const md=v=>text(v).replace(/[\r\n]+/g," ").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/[\\`*_{}\[\]#!|~]/g,"\\function researchNavigation(current){");
const field=(label,v)=>"- **"+label+"：** "+(md(v)||"未记录"),out=[],ideas=[],sessions=[],seen=new Set(),missing=[];
for(const id of new Set(list(project.ideaIds))){let found;for(const [key,status] of [["accepted","已确认"],["inbox","待讨论"],["rejected","已归档"]]){const item=list(d[key]).find(x=>x.id===id);if(item){found={item,status};break;}}if(found)ideas.push(found);else missing.push("思想："+id);}
for(const id of new Set(list(project.sessionIds))){const item=list(d.sessions).find(x=>x.id===id);if(item)sessions.push(item);else missing.push("会话："+id);}
const relation={supports:"支持",challenges:"反驳",qualifies:"限定",undercuts:"削弱",contextualizes:"背景"},status={active:"进行中",paused:"暂缓",completed:"已完成",archived:"已归档"};
out.push("# "+md(project.title||"未命名研究项目"),"","本报告由本地已保存记录整理，不代表经过独立学术审查；模型生成内容仍是草案。","","## 1. 核心问题与研究范围",field("项目 ID",project.id),field("核心问题",project.question),field("研究范围",project.scope),field("状态",status[project.status]||project.status),"","## 2. 思想与竞争立场");
for(const {item:x,status:state} of ideas){out.push("","### "+md(x.title),field("原始记录 ID",x.id),field("状态",state),field("来源",x.source),field("主张",x.claim),field("论证",x.argument),field("追问",x.questions),field("反方",x.counter),field("个人讨论",x.discussion),field("当前立场",x.position));if(x.aiAnalysis?.claim)out.push(field("AI 提炼（草案）",x.aiAnalysis.claim));}
if(!ideas.length)out.push("尚未关联思想条目。");
out.push("","## 3. 苏格拉底讨论与论证草案");
for(const x of sessions){out.push("","### "+md(x.question),field("会话 ID",x.id),field("初始立场",x.position),field("追问",x.clarifyingQuestions),field("隐含假设",x.assumptions),field("最强反方",x.strongestObjection),field("思想实验",x.thoughtExperiment),field("检验判准",x.tests),field("个人回应",x.myResponse));for(const [k,label] of [["premises","前提"],["inferences","推理"],["conclusion","结论"],["hiddenAssumptions","隐含假设"],["counterexamples","反例"],["weakPoints","薄弱环节"]])if(x.argumentMap)out.push(field(label+"（论证草案）",x.argumentMap[k]));}
if(!sessions.length)out.push("尚未关联研究会话。");
out.push("","## 4. 证据与人工评估");
let evidenceCount=0;
for(const {item:x} of ideas)for(const e of list(x.evidenceEntries)){evidenceCount++;out.push("","### "+md(e.sourceTitle||"未命名来源"),field("归属思想 ID",x.id),field("证据 ID",e.id),field("作者",e.author),field("来源类型",e.quality),field("位置",e.locator),field("具体主张",e.linkedClaim),field("关系",relation[e.relation]||e.relation),field("摘录",e.excerpt),field("评注",e.notes),field("来源核验",e.reviewed===true?"已人工核验":"待核验"));const a=e.evaluation;if(a?.assessedAt)out.push(field("来源可靠性",evaluationLevels[a.sourceReliability]),field("方法质量",evaluationLevels[a.methodQuality]),field("推理强度",evaluationLevels[a.inferenceStrength]),field("冲突标记",a.conflict),field("反例作用",a.counterEffect),field("评估理由",a.rationale));else out.push("尚无人工评估。");}
if(!evidenceCount)out.push("尚未记录证据。");
out.push("","## 5. 个人立场与演化");
for(const {item:x} of ideas){out.push("","### "+md(x.title),field("当前立场",x.position),field("信心",x.confidence));for(const h of list(x.positionHistory))out.push(field("历史版本 "+text(h.at),h.position),field("修正理由",h.reason),field("证据",h.evidence));}
if(!ideas.length)out.push("尚无相关立场记录。");
out.push("","## 6. 研究空白与下一步");
const gaps=collectResearchGaps({inbox:ideas.filter(x=>x.status==="待讨论").map(x=>x.item),accepted:ideas.filter(x=>x.status==="已确认").map(x=>x.item),sessions});
for(const g of gaps)out.push("- "+md(researchGapLabels[g.type]+"｜"+g.title+"："+g.detail+" 建议："+g.action)+"（记录 "+md(g.id)+"）");
if(!gaps.length)out.push("当前规则未生成线索，不代表研究已经完备。");
out.push(field("下一步计划",project.nextStep),"","## 7. 来源索引（已有记录）");
for(const {item:x} of ideas){for(const source of [{title:x.source||x.title,url:x.url},...list(x.evidenceEntries).map(e=>({title:e.sourceTitle,url:e.url,locator:e.locator}))]){const url=safeEvidenceUrl(source.url),key=text(source.title)+"|"+url+"|"+text(source.locator);if(seen.has(key))continue;seen.add(key);out.push("- "+md(source.title||"未命名来源")+(source.locator?"；"+md(source.locator):"")+(url?"；"+md(url):""));}}
if(!seen.size)out.push("尚未关联来源。");
out.push("","## 8. 记录完整性",field("思想条目数",ideas.length),field("研究会话数",sessions.length),field("证据记录数",evidenceCount));if(missing.length)out.push(field("未找到的关联 ID",missing));else out.push("未发现缺失的项目关联记录。");
return out.join("\n")+"\n";
}
function renderResearchReport(projectId){try{return renderResearchReportView(projectId);}finally{rememberResearchForm();}}
function renderResearchReportView(projectId){
const main=$("main");if(!main)return;const d=db(),projects=d.projects||[],selected=projects.find(p=>p.id===projectId)||projects[0];
main.innerHTML='<section class="io-page">'+researchNavigation("report")+'<div class="eyebrow">RESEARCH REPORT · V7.4</div><h1>个人哲学研究报告</h1><p class="lead">从已保存的项目关联记录生成报告。原始记录仍是权威来源，不自动补写结论、文献或证据。</p><label>选择研究项目<select id="io-report-project">'+projects.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.title)+'</option>').join("")+'</select></label><div class="io-actions"><button id="io-report-download" class="primary" '+(selected?"":"disabled")+'>导出 Markdown</button><button id="io-report-workspace">返回研究项目</button></div><pre id="io-report-preview" class="io-report-preview" aria-label="Markdown 报告预览"></pre></section>';
wireResearchNavigation();const picker=$("io-report-project"),preview=$("io-report-preview");if(selected)picker.value=selected.id;
function refresh(){preview.textContent=buildResearchReport(db(),picker.value)||"尚无研究项目。请先建立项目并关联记录。";}
picker.onchange=refresh;$("io-report-workspace").onclick=()=>renderResearchWorkspace(picker.value);
$("io-report-download").onclick=()=>{const report=buildResearchReport(db(),picker.value);if(!report)return;const url=URL.createObjectURL(new Blob([report],{type:"text/markdown;charset=utf-8"})),a=document.createElement("a");a.href=url;a.download="philosophy-research-report.md";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};refresh();
}
function researchNavigation(current){
const links=[["observatory","思想观察站"],["workspace","研究项目"],["studio","苏格拉底研究室"],["explorer","知识探索器"],["network","知识网络"],["gaps","研究空白"],["report","研究报告"],["course","课程总览"],["concepts","概念索引"]];
return '<nav class="io-unified-nav" aria-label="研究工作区导航">'+links.map(([key,label])=>'<button type="button" data-research-nav="'+key+'" '+(key===current?'aria-current="page" disabled':'')+'>'+label+'</button>').join("")+'</nav>';
}
function openResearchArea(key){
const actions={observatory:init,workspace:()=>renderResearchWorkspace(),studio:renderSocraticStudio,explorer:renderKnowledgeExplorer,network:renderResearchNetwork,gaps:renderResearchGaps,report:()=>renderResearchReport(),course:()=>window.home?.(),concepts:()=>window.glossary?.()};
if(Object.hasOwn(actions,key))actions[key]();
}
function researchFormSnapshot(){
const main=$("main");if(!main)return "";
return JSON.stringify(Array.from(main.querySelectorAll("textarea,input:not([type=file]):not([type=search]),select:not(#io-filter):not(#io-network-kind):not(#io-explorer-kind):not(#io-gap-filter):not(#io-report-project)")).filter(el=>!el.disabled).map(el=>[el.id||el.dataset.studioField||el.dataset.mapField||el.dataset.evalField||"",el.value]));
}
function wireResearchNavigation(){
document.querySelectorAll("[data-research-nav]").forEach(b=>b.onclick=()=>{
if(researchFormSnapshot()!==researchNavBaseline&&!window.confirm("当前页面有可能尚未保存的编辑。确认离开？"))return;
openResearchArea(b.dataset.researchNav);
});
}
let researchNavBaseline="";
function rememberResearchForm(){researchNavBaseline=researchFormSnapshot();}

function renderResearchNetwork(){try{return renderResearchNetworkView();}finally{rememberResearchForm();}}
function renderResearchNetworkView(){
const main=$("main");if(!main)return;const {nodes,edges}=buildResearchNetwork(db()),byId=new Map(nodes.map(n=>[n.id,n]));let active="";
main.innerHTML='<section class="io-page">'+researchNavigation("network")+'<div class="eyebrow">RESEARCH NETWORK · V7.2</div><h1>研究知识网络</h1><p class="lead">沿着已保存的项目、讨论、论证与证据关系探索思想。连线来自本地记录，不代表自动推断或证明。</p><div class="io-actions"><button id="io-network-back">返回知识探索器</button><button id="io-network-home">返回思想观察站</button></div><p class="io-muted">'+nodes.length+' 个节点 · '+edges.length+' 条记录关系</p><div class="io-explorer-layout"><aside class="io-explorer-sidebar"><label>搜索节点<input id="io-network-search" type="search"></label><label>节点类型<select id="io-network-kind"><option value="">全部</option>'+["项目","研究会话","思想","论证草案","证据"].map(k=>'<option>'+k+'</option>').join("")+'</select></label><div id="io-network-list" class="io-explorer-node-list"></div></aside><section id="io-network-detail" class="io-explorer-detail"></section></div></section>';
wireResearchNavigation();$("io-network-back").onclick=renderKnowledgeExplorer;$("io-network-home").onclick=()=>render();
const list=$("io-network-list"),detailBox=$("io-network-detail");
function show(id){const n=byId.get(id);if(!n)return;active=id;const neighbors=edges.filter(e=>e.from===id||e.to===id);const links=neighbors.map(e=>{const other=byId.get(e.from===id?e.to:e.from);return '<article class="io-network-edge"><span>'+esc(e.from===id?"→ "+e.label:"← "+e.label)+'</span><button data-network-target="'+esc(other.id)+'">'+esc(other.label)+'</button></article>';}).join("");
detailBox.innerHTML='<span class="io-kicker">'+esc(n.kind)+'</span><h2>'+esc(n.label)+'</h2><p class="io-network-note">'+esc(n.note||"暂无补充记录")+'</p>'+(n.url?'<a href="'+esc(n.url)+'" target="_blank" rel="noopener noreferrer">打开原始来源</a>':"")+networkDiagram(id,byId,edges)+'<div class="io-network-neighbors">'+(links||'<p class="io-muted">暂无已记录关系。</p>')+'</div>';detailBox.querySelectorAll("[data-network-target]").forEach(b=>{b.onclick=()=>show(b.dataset.networkTarget);if(b.tagName.toLowerCase()==="g")b.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();show(b.dataset.networkTarget);}};});let zoom=1;detailBox.querySelectorAll("[data-graph-zoom]").forEach(b=>b.onclick=()=>{zoom=b.dataset.graphZoom==="reset"?1:Math.min(2,Math.max(.6,zoom+(b.dataset.graphZoom==="in"?.2:-.2)));const svg=detailBox.querySelector(".io-network-svg");svg.setAttribute("width",Math.round(640*zoom));svg.setAttribute("height",Math.round(430*zoom));});list.querySelectorAll("[data-network-id]").forEach(b=>b.classList.toggle("active",b.dataset.networkId===id));}
function refresh(){const q=$("io-network-search").value.trim().toLowerCase(),kind=$("io-network-kind").value,found=nodes.filter(n=>(!kind||n.kind===kind)&&(!q||[n.label,n.note,n.kind].join(" ").toLowerCase().includes(q)));list.innerHTML=found.map(n=>'<button class="io-explorer-node" data-network-id="'+esc(n.id)+'"><b>'+esc(n.label)+'</b><span>'+esc(n.kind)+'</span></button>').join("")||'<p class="io-muted">暂无匹配节点。</p>';list.querySelectorAll("[data-network-id]").forEach(b=>b.onclick=()=>show(b.dataset.networkId));if(found.some(n=>n.id===active))show(active);else if(found[0])show(found[0].id);else{active="";detailBox.textContent="没有匹配的节点。";}}
$("io-network-search").oninput=refresh;$("io-network-kind").onchange=refresh;refresh();
}
function renderKnowledgeExplorer(){try{return renderKnowledgeExplorerView();}finally{rememberResearchForm();}}
function renderKnowledgeExplorerView(){
const main=$("main");if(!main)return;
const d=db();let course={};try{course=JSON.parse(localStorage.getItem("philosophy-course-v1")||"{}");}catch(e){}
const nodes=Array.isArray(course.viewpoints29)?course.viewpoints29:[],accepted=d.accepted||[];
const byId=new Map(nodes.map(n=>[String(n.id),n]));
const relations={supports:"支持",challenges:"反驳",depends:"依赖前提",evidence:"证据支持",qualifies:"限定",revises:"修正",related:"相关"};
const edges=nodes.flatMap(n=>(Array.isArray(n.edges)?n.edges:[]).filter(e=>byId.has(String(e.to))).map(e=>({from:n,to:byId.get(String(e.to)),type:e.type,rationale:e.rationale||"",reviewed:!!e.reviewedByUser})));
const acceptedNodes=accepted.map(x=>({id:"idea:"+x.id,claim:x.position||x.aiAnalysis?.claim||x.claim||x.title,kind:"idea",status:"accepted",source:x.source||"未注明",url:x.url||"",item:x,edges:Array.isArray(x.graphLinks)?x.graphLinks:[]}));
for(const idea of acceptedNodes)for(const link of idea.edges){const target=byId.get(String(link.targetId));if(target)edges.push({from:idea,to:target,type:link.relation,rationale:link.rationale||"",reviewed:!!link.reviewedByUser});}
const all=[...nodes.map(n=>({...n,kind:n.kind||"claim"})),...acceptedNodes];
const selected=new URLSearchParams(location.hash.slice(1)).get("node")||"";
main.innerHTML='<section class="io-page">'+researchNavigation("explorer")+'<div class="eyebrow">PHILOSOPHICAL KNOWLEDGE EXPLORER · V6.3</div><h1>哲学知识探索器</h1><p class="lead">从个人观点、已确认思想和原始来源出发，追踪论证关系与思想脉络。所有连接均以现有记录为依据，不把相关性误当成因果或证明。</p><div class="io-actions"><button id="io-explorer-back">返回思想观察站</button><button id="io-open-network">研究知识网络 V7.1</button><button id="io-explorer-export">导出思想档案</button><button id="io-explorer-course">返回课程总览</button></div><div class="io-explorer-stats"><div><b>'+nodes.length+'</b><span>个人观点节点</span></div><div><b>'+accepted.length+'</b><span>已确认思想</span></div><div><b>'+edges.length+'</b><span>有效关系边</span></div><div><b>'+accepted.filter(x=>x.url||x.source).length+'</b><span>有来源记录</span></div></div><div class="io-explorer-layout"><aside class="io-explorer-sidebar"><label>搜索观点、概念或来源<input id="io-explorer-search" type="search" placeholder="输入关键词…"></label><label>节点类型<select id="io-explorer-kind"><option value="">全部类型</option><option value="claim">主张</option><option value="question">问题</option><option value="reason">理由</option><option value="counter">反例 / 反驳</option><option value="evidence">证据</option><option value="concept">概念</option><option value="idea">已确认思想</option></select></label><div class="io-explorer-node-list" id="io-explorer-node-list"></div></aside><section class="io-explorer-detail" id="io-explorer-detail"><div class="io-empty"><b>选择一个节点</b><p>查看它的前提、支持、反驳、来源和关联思想。</p></div></section></div><p class="io-privacy">探索器只读取当前浏览器中的课程观点图谱与思想观察站记录，不会上传数据或自动修改节点。</p></section>';
wireResearchNavigation();$("io-explorer-back").onclick=()=>{const z=db();z.active=null;put(z);render();};
$("io-explorer-export").onclick=exportData;$("io-open-network").onclick=renderResearchNetwork;
$("io-explorer-course").onclick=()=>window.home?.();
const list=$("io-explorer-node-list"),detailBox=$("io-explorer-detail"),search=$("io-explorer-search"),kind=$("io-explorer-kind");
function showNode(id){
const n=all.find(x=>String(x.id)===String(id));if(!n)return;
const incoming=edges.filter(e=>String(e.to.id)===String(n.id)),outgoing=edges.filter(e=>String(e.from.id)===String(n.id));
const relatedIdeas=accepted.filter(x=>(x.graphLinks||[]).some(l=>String(l.targetId)===String(n.id)));
const source=n.item||n;
detailBox.innerHTML='<span class="io-kicker">'+esc(n.kind||"观点")+' · '+esc(n.status||"")+'</span><h2>'+esc(n.claim||"未命名观点")+'</h2><p>'+esc(n.note||"暂无补充说明。")+'</p>'+(n.source?'<p class="io-source-line"><b>来源：</b>'+esc(n.source)+(n.url?' · <a href="'+esc(n.url)+'" target="_blank" rel="noopener">打开原始来源 ↗</a>':"")+'</p>':"")+
'<div class="io-genealogy"><h3>思想谱系</h3><div class="io-genealogy-columns"><section><h4>指向的观点 / 后续影响 ('+outgoing.length+')</h4>'+(outgoing.map(e=>'<article><b>'+esc(e.to.claim||"")+'</b><span>'+esc(relations[e.type]||e.type||"关系未标注")+(e.reviewed?" · 已人工确认":"")+'</span>'+(e.rationale?'<p>'+esc(e.rationale)+'</p>':"")+'</article>').join("")||'<p class="io-muted">暂无出向关系。</p>')+'</section><section><h4>支持它 / 挑战它的观点 ('+incoming.length+')</h4>'+(incoming.map(e=>'<article><b>'+esc(e.from.claim||"")+'</b><span>'+esc(relations[e.type]||e.type||"关系未标注")+(e.reviewed?" · 已人工确认":"")+'</span>'+(e.rationale?'<p>'+esc(e.rationale)+'</p>':"")+'</article>').join("")||'<p class="io-muted">暂无入向关系。</p>')+'</section></div></div>'+
(relatedIdeas.length?'<h3>相关已确认思想</h3>'+relatedIdeas.map(x=>'<article class="io-explorer-source"><b>'+esc(x.title)+'</b><p>'+esc(x.position||"")+'</p>'+(x.url?'<a href="'+esc(x.url)+'" target="_blank" rel="noopener">查看来源 ↗</a>':"")+'</article>').join(""):"")+
(n.item ? ('<h3>观点演化</h3>' + ((n.item.positionHistory||[]).map(h => '<article class="io-explorer-source"><b>'+esc(h.type==="accepted"?"初始立场":"立场修正")+' · '+esc(h.at?new Date(h.at).toLocaleDateString():"")+'</b><p>'+esc(h.position||"")+'</p>'+(h.reason?'<p>'+esc(h.reason)+'</p>':"")+'</article>').join("") || '<p class="io-muted">暂无历史版本。</p>')) : "");
}
function refreshList(){
const q=search.value.trim().toLowerCase(),k=kind.value;
const filtered=all.filter(n=>(!k||n.kind===k)&&(!q||[n.claim,n.note,n.source,n.status].join(" ").toLowerCase().includes(q)));
list.innerHTML=filtered.map(n=>'<button class="io-explorer-node '+(String(n.id)===String(selected)?"active":"")+'" data-node="'+esc(n.id)+'"><b>'+esc(n.claim||"未命名观点")+'</b><span>'+esc(n.kind||"观点")+' · '+esc(n.status||"")+'</span></button>').join("")||'<p class="io-muted">没有匹配的节点。</p>';
list.querySelectorAll("[data-node]").forEach(b=>b.onclick=()=>{showNode(b.dataset.node);list.querySelectorAll(".active").forEach(x=>x.classList.remove("active"));b.classList.add("active");});
if(selected&&filtered.some(n=>String(n.id)===String(selected)))showNode(selected);else if(filtered[0])showNode(filtered[0].id);
}
search.oninput=refreshList;kind.onchange=refreshList;refreshList();
}
function renderSocraticStudio(){try{return renderSocraticStudioView();}finally{rememberResearchForm();}}
function renderSocraticStudioView(){
const main=$("main");if(!main)return;const d=db(),sessions=d.sessions||[];
main.innerHTML='<section class="io-page">'+researchNavigation("studio")+'<div class="eyebrow">SOCRATIC RESEARCH STUDIO · V6.4</div><h1>苏格拉底式研究工作室</h1><p class="lead">不是替你得出结论，而是帮助你澄清概念、暴露隐含前提、面对最强反方，并用思想实验检验观点。AI 输出是研究草案，必须由你审阅。</p><div class="io-actions"><button id="io-studio-back">返回思想观察站</button><button id="io-studio-export">导出思想档案</button></div><div class="io-studio-layout"><section class="io-studio-editor"><label>研究问题 / 待检验观点<textarea id="io-studio-question" placeholder="例如：语言报告是否足以证明一个 AI 系统具有主观体验？"></textarea></label><label>你的初始立场<textarea id="io-studio-position" placeholder="先写下你目前的判断，以及最主要的理由。"></textarea></label><label>讨论重点<select id="io-studio-mode"><option value="concept">概念澄清与定义</option><option value="premise">隐含前提与论证结构</option><option value="opposition">最强反方论证</option><option value="experiment">思想实验与边界案例</option><option value="full">完整研究流程</option></select></label><div class="io-actions"><button class="primary" id="io-studio-generate">✧ 生成追问与反方挑战</button><button id="io-studio-save">保存本次研究</button></div><p class="io-muted" id="io-studio-status" aria-live="polite">AI 功能复用 V5.1 本地 AI 导师配置；也可以不使用 AI，直接手动记录。</p></section><section class="io-studio-output" id="io-studio-output"><div class="io-empty"><b>从一个真实困惑开始</b><p>好的哲学讨论不是尽快回答，而是先弄清楚我们究竟在问什么。</p></div></section></div><section class="io-studio-history"><h2>研究记录</h2><p class="io-muted">保存在当前浏览器本地。你可以随时重新打开、修改并决定是否纳入思想收集箱。</p><div id="io-studio-sessions">'+(sessions.length?sessions.slice().reverse().map(x=>'<button class="io-studio-session" data-session="'+esc(x.id)+'"><b>'+esc(x.question)+'</b><span>'+esc(x.updatedAt?new Date(x.updatedAt).toLocaleString():"")+' · '+esc(x.mode||"")+'</span></button>').join(""):'<p class="io-muted">还没有研究记录。</p>')+'</div></section><p class="io-privacy">研究记录仅保存在本地浏览器。点击 AI 按钮时，问题、初始立场及相关上下文会发送到你配置的模型服务。</p></section>';
wireResearchNavigation();$("io-studio-back").onclick=()=>render();$("io-studio-export").onclick=exportData;
$("io-studio-generate").onclick=()=>runSocraticSession();
$("io-studio-save").onclick=()=>saveSocraticSession();
document.querySelectorAll("[data-session]").forEach(b=>b.onclick=()=>loadSocraticSession(b.dataset.session));
}
function renderSocraticOutput(session){
const box=$("io-studio-output");if(!box)return;
const sections=[["clarifyingQuestions","苏格拉底式追问"],["assumptions","需要检验的隐含前提"],["strongestObjection","最强反方论证"],["thoughtExperiment","思想实验"],["tests","如何检验 / 什么会改变判断"]];
const mapFields=[["premises","前提 Premises"],["inferences","推理 Inferences"],["conclusion","结论 Conclusion"],["hiddenAssumptions","隐含假设 Hidden Assumptions"],["counterexamples","反例 Counterexamples"],["weakPoints","薄弱环节与待验证点"]];
const map=session.argumentMap||{};
box.innerHTML='<div class="io-studio-result"><span class="io-kicker">RESEARCH DRAFT · '+esc(session.model||"手动记录")+'</span><h2>'+esc(session.question)+'</h2><p class="io-muted">以下内容是讨论脚手架，不是结论。请逐项审查其准确性与公平性。</p>'+sections.map(([key,label])=>'<label><b>'+label+'</b><textarea data-studio-field="'+key+'">'+esc(Array.isArray(session[key])?session[key].map((v,i)=>(i+1)+". "+v).join("\\n"):session[key]||"")+'</textarea></label>').join("")+'<label><b>我的回应 / 新理解</b><textarea data-studio-field="myResponse">'+esc(session.myResponse||"")+'</textarea></label><section class="io-argument-map"><div class="io-argument-head"><div><span class="io-kicker">ARGUMENT MAPPER · V6.5</span><h3>论证结构分析</h3><p>区分明确表达的前提与模型推断，不把推测冒充成你的原始立场。</p></div><button id="io-map-generate">分析论证结构</button></div>'+(session.argumentMap?mapFields.map(([key,label])=>'<label><b>'+label+'</b><textarea data-map-field="'+key+'">'+esc(Array.isArray(map[key])?map[key].map((v,i)=>(i+1)+". "+v).join("\\n"):map[key]||"")+'</textarea></label>').join("")+'<p class="io-muted">分析依据：'+esc(map.basis||"用户提供的研究问题、初始立场与回应")+'</p>':'<p class="io-muted">尚未生成论证图。建议先填写自己的立场或回应。</p>')+'</section><div class="io-actions"><button class="primary" id="io-studio-update">保存研究记录</button><button id="io-studio-capture">将讨论结果送入收集箱</button></div><p id="io-studio-result-status" class="io-muted" aria-live="polite"></p></div>';
$("io-studio-update").onclick=()=>{const values={};box.querySelectorAll("[data-studio-field]").forEach(el=>values[el.dataset.studioField]=el.value);if(session.argumentMap){box.querySelectorAll("[data-map-field]").forEach(el=>session.argumentMap[el.dataset.mapField]=el.value);}Object.assign(session,values,{updatedAt:new Date().toISOString()});persistSocraticSession(session);$("io-studio-result-status").textContent="研究记录已保存。";};
$("io-studio-capture").onclick=()=>captureSocraticSession(session);
$("io-map-generate").onclick=()=>analyzeArgumentMap(session);
}
async function analyzeArgumentMap(session){
const status=$("io-studio-result-status"),button=$("io-map-generate"),box=$("io-studio-output");if(!status||!button)return;
const values={};box.querySelectorAll("[data-studio-field]").forEach(el=>values[el.dataset.studioField]=el.value);Object.assign(session,values);
if(!(session.position||session.myResponse||session.clarifyingQuestions?.length)){status.textContent="请先提供自己的立场或回应，避免凭空替你构造论证。";return;}
let cfg={};try{cfg=JSON.parse(localStorage.getItem("philosophy-course-v1")||"{}").localMentor51?.config||{};}catch(e){}
const base=String(cfg.baseUrl||"").trim().replace(/\/+$/,"").replace(/\/chat\/completions$/,"").replace(/\/models$/,""),model=String(cfg.model||"").trim(),key=window.__v51ApiKey||"";
if(!base||!model){status.textContent="请先配置 V5.1 兼容模型服务。";return;}
button.disabled=true;status.textContent="正在区分前提、推理步骤与结论……";
const prompt={material:["研究问题："+session.question,"初始立场："+(session.position||""),"我的回应："+(session.myResponse||""),"追问："+researchLines(session.clarifyingQuestions).join("；")].join("\\n\\n"),requirements:["只分析用户明确表达或可合理重建的论证，不要替用户补充立场。","premises 中每项标记 explicit 或 inferred，并说明依据。","inferences 描述前提到结论的步骤、桥接假设和推理强度。","conclusion 区分用户明确主张与模型归纳。","hiddenAssumptions 说明未明说但推理可能依赖的假设。","counterexamples 给出具体边界情形并说明挑战何处。","weakPoints 指出歧义、证据不足或逻辑跳跃。","区分有效性、健全性与事实真伪；不确定时明确标注。","不伪造引用。"],schema:{premises:[{text:"string",status:"explicit|inferred",basis:"string"}],inferences:[{from:"string",to:"string",bridge:"string",strength:"strong|moderate|weak|unclear"}],conclusion:{text:"string",status:"explicit|inferred",basis:"string"},hiddenAssumptions:[{text:"string",whyNeeded:"string",confidence:"low|medium|high"}],counterexamples:[{scenario:"string",challenges:"string"}],weakPoints:["string"],basis:"string"}};
try{const headers={"Content-Type":"application/json"};if(key)headers.Authorization="Bearer "+key;
const res=await fetch(base+"/chat/completions",{method:"POST",headers,body:JSON.stringify({model,temperature:0.2,max_tokens:2200,stream:false,messages:[{role:"system",content:"你是严格的论证分析助理。忠实区分用户原话、合理重建和模型推断。只输出 JSON。"},{"role":"user",content:JSON.stringify(prompt)}]})});
const raw=await res.text();if(!res.ok)throw new Error("HTTP "+res.status+"："+raw.slice(0,350));
const data=JSON.parse(raw),content=data.choices?.[0]?.message?.content;if(typeof content!=="string")throw new Error("接口没有返回标准 message.content。");
const t=content.trim().replace(/^`{3}(?:json)?\s*/i,"").replace(/\s*`{3}$/,""),a0=t.indexOf("{"),b0=t.lastIndexOf("}");if(a0<0||b0<a0)throw new Error("模型没有返回 JSON 对象。");
const a=JSON.parse(t.slice(a0,b0+1));for(const k of ["premises","inferences","hiddenAssumptions","counterexamples","weakPoints"])if(!Array.isArray(a[k]))throw new Error("字段 "+k+" 格式不正确。");if(!a.conclusion||typeof a.conclusion.text!=="string")throw new Error("缺少结论字段。");
const fmt=(arr,fn)=>arr.map((x,i)=>(i+1)+". "+fn(x)).join("\\n");
session.argumentMap={premises:fmt(a.premises,x=>"["+x.status+"] "+x.text+"（依据："+(x.basis||"未说明")+"）"),inferences:fmt(a.inferences,x=>x.from+" → "+x.to+"；桥接："+x.bridge+"；强度："+x.strength),conclusion:"["+a.conclusion.status+"] "+a.conclusion.text+"（依据："+(a.conclusion.basis||"未说明")+"）",hiddenAssumptions:fmt(a.hiddenAssumptions,x=>x.text+"；必要性："+x.whyNeeded+"；信心："+x.confidence),counterexamples:fmt(a.counterexamples,x=>x.scenario+"；挑战："+x.challenges),weakPoints:a.weakPoints,basis:a.basis||"用户提供的研究材料",generatedAt:new Date().toISOString()};
persistSocraticSession(session);renderSocraticOutput(session);$("io-studio-result-status").textContent="论证结构草案已生成。请核对 explicit / inferred 标记和每一步推理。";
}catch(e){status.textContent="论证分析失败："+e.message;}finally{button.disabled=false;}
}
function persistSocraticSession(session){
const d=db();d.sessions=d.sessions||[];const i=d.sessions.findIndex(x=>x.id===session.id);if(i>=0)d.sessions[i]=session;else d.sessions.push(session);put(d);
}
function saveSocraticSession(){
const question=$("io-studio-question")?.value.trim(),position=$("io-studio-position")?.value.trim(),status=$("io-studio-status");
if(!question){status.textContent="请先填写研究问题。";return;}
const session={id:"soc-"+Date.now(),question,position,mode:$("io-studio-mode").value,clarifyingQuestions:[],assumptions:[],strongestObjection:"",thoughtExperiment:"",tests:[],myResponse:"",createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),model:"手动记录"};
persistSocraticSession(session);status.textContent="研究问题已保存。";renderSocraticOutput(session);
}
async function runSocraticSession(){
const question=$("io-studio-question")?.value.trim(),position=$("io-studio-position")?.value.trim(),mode=$("io-studio-mode").value,status=$("io-studio-status"),button=$("io-studio-generate");
if(!question){status.textContent="请先填写研究问题。";return;}
let cfg={};try{cfg=JSON.parse(localStorage.getItem("philosophy-course-v1")||"{}").localMentor51?.config||{};}catch(e){}
const base=String(cfg.baseUrl||"").trim().replace(/\/+$/,"").replace(/\/chat\/completions$/,"").replace(/\/models$/,""),model=String(cfg.model||"").trim(),key=window.__v51ApiKey||"";
if(!base||!model){status.textContent="尚未配置 V5.1 兼容模型服务。你仍可手动保存研究问题；配置后即可生成 AI 追问。";return;}
button.disabled=true;status.textContent="正在构造追问、最强反方与思想实验……";
const prompt={question,initialPosition:position,mode,instructions:["先用一两句话准确重述问题，不要替用户补充立场。","提出 4 至 6 个递进的苏格拉底式问题；每个问题只包含一个核心追问，避免直接给答案。","识别 2 至 4 个隐含前提，并说明每个前提为什么需要检验。","构造最强、最公平的反方论证，避免稻草人；指出它攻击论证的哪一步。","设计一个具体思想实验或边界案例，说明它区分哪两种立场。","给出 2 至 3 个可能改变判断的证据或判准。","区分事实、概念和价值判断；信息不足时明确说不确定。","不伪造引用、研究或哲学家观点。"],outputSchema:{clarifyingQuestions:["string"],assumptions:["string"],strongestObjection:"string",thoughtExperiment:"string",tests:["string"]}};
try{
const headers={"Content-Type":"application/json"};if(key)headers.Authorization="Bearer "+key;
const res=await fetch(base+"/chat/completions",{method:"POST",headers,body:JSON.stringify({model,temperature:0.35,max_tokens:2200,stream:false,messages:[{role:"system",content:"你是一位严谨的苏格拉底式讨论主持人。不要替用户回答，不要把争议问题包装成定论。只输出 JSON。"},{"role":"user",content:JSON.stringify(prompt)}]})});
const raw=await res.text();if(!res.ok)throw new Error("HTTP "+res.status+"："+raw.slice(0,350));
const data=JSON.parse(raw),content=data.choices?.[0]?.message?.content;if(typeof content!=="string")throw new Error("接口没有返回标准 message.content。");
const t=content.trim().replace(/^\`\`\`(?:json)?\s*/i,"").replace(/\s*\`\`\`$/,""),start=t.indexOf("{"),end=t.lastIndexOf("}");if(start<0||end<start)throw new Error("模型没有返回 JSON 对象。");
const a=JSON.parse(t.slice(start,end+1));for(const k of ["clarifyingQuestions","assumptions","tests"])if(!Array.isArray(a[k]))throw new Error("字段 "+k+" 格式不正确。");
if(typeof a.strongestObjection!=="string"||typeof a.thoughtExperiment!=="string")throw new Error("反方论证或思想实验字段缺失。");
const session={id:"soc-"+Date.now(),question,position,mode,...a,myResponse:"",createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),model};persistSocraticSession(session);renderSocraticOutput(session);status.textContent="研究草案已生成。请审查每一项，不满意的内容可以直接修改。";
}catch(e){status.textContent="生成失败："+e.message+"。检查模型 ID、接口地址、API Key 与 CORS 设置。";}
finally{button.disabled=false;}
}
function loadSocraticSession(id){try{return loadSocraticSessionView(id);}finally{rememberResearchForm();}}
function loadSocraticSessionView(id){
const session=(db().sessions||[]).find(x=>x.id===id);if(!session)return;
$("io-studio-question").value=session.question||"";$("io-studio-position").value=session.position||"";$("io-studio-mode").value=session.mode||"full";renderSocraticOutput(session);
}
function researchLines(value){return Array.isArray(value)?value.map(String):String(value||"").split(/\r?\n/).map(v=>v.trim()).filter(Boolean);}
function captureSocraticSession(session){
const box=$("io-studio-output"),values={};box.querySelectorAll("[data-studio-field]").forEach(el=>values[el.dataset.studioField]=el.value);
Object.assign(session,values);if(session.argumentMap){box.querySelectorAll("[data-map-field]").forEach(el=>session.argumentMap[el.dataset.mapField]=el.value);}
session.updatedAt=new Date().toISOString();persistSocraticSession(session);
const d=db(),id="socratic-capture-"+session.id;
if([...d.inbox,...d.accepted,...d.rejected].some(x=>x.id===id)){ $("io-studio-result-status").textContent="这次研究已经送入收集箱，无需重复。";return;}
const raw=["研究问题："+session.question,"初始立场："+(session.position||"未提供"),"苏格拉底式追问："+researchLines(session.clarifyingQuestions).join("；"),"隐含前提："+researchLines(session.assumptions).join("；"),"最强反方："+(session.strongestObjection||""),"思想实验："+(session.thoughtExperiment||""),"检验判准："+researchLines(session.tests).join("；"),"我的回应："+(session.myResponse||""),"论证结构："+(session.argumentMap?JSON.stringify(session.argumentMap):"尚未分析")].join("\n\n");
d.inbox.unshift({id,title:"研究讨论："+session.question.slice(0,90),kind:"personal",topic:"苏格拉底式研究",source:"Philosophy Lab Socratic Research Studio",raw,claim:session.question,argument:[],questions:researchLines(session.clarifyingQuestions),counter:session.strongestObjection||"",discussion:session.myResponse||"",position:"",confidence:"",status:"inbox",createdAt:new Date().toISOString(),researchSessionId:session.id});d.active=id;put(d);
$("io-studio-result-status").textContent="已送入思想观察站收集箱。它仍是待讨论候选，不会自动进入正式思想档案。";
}
const PROJECT_DRAFT_KEY=KEY+"-project-drafts",PROJECT_CONTEXT_KEY=KEY+"-project-context";
const projectDraftFields={title:"io-project-title",question:"io-project-question",scope:"io-project-scope",status:"io-project-status",nextStep:"io-project-next"};
function projectSavedValues(p){return Object.fromEntries(Object.keys(projectDraftFields).map(k=>[k,String(p[k]??(k==="status"?"active":""))]));}
function readProjectDrafts(){try{const v=JSON.parse(localStorage.getItem(PROJECT_DRAFT_KEY)||"{}");return v&&typeof v==="object"&&!Array.isArray(v)?v:{};}catch(e){return {};}}
function writeProjectDraft(id,value){try{const drafts=readProjectDrafts();if(value)Object.defineProperty(drafts,id,{value,enumerable:true,configurable:true,writable:true});else delete drafts[id];localStorage.setItem(PROJECT_DRAFT_KEY,JSON.stringify(drafts));return true;}catch(e){return false;}}
function projectDraftState(saved,current){return Object.keys(projectDraftFields).some(k=>saved[k]!==current[k]);}
function readProjectContext(){try{return localStorage.getItem(PROJECT_CONTEXT_KEY)||"";}catch(e){return "";}}
function saveProjectContext(id){try{if(id)localStorage.setItem(PROJECT_CONTEXT_KEY,id);else localStorage.removeItem(PROJECT_CONTEXT_KEY);}catch(e){}}
function wireProjectDraft(project){
const fields=Object.fromEntries(Object.entries(projectDraftFields).map(([k,id])=>[k,$(id)])),saved=projectSavedValues(project),status=$("io-project-draft-status"),discard=$("io-project-draft-discard");
const values=()=>Object.fromEntries(Object.entries(fields).map(([k,el])=>[k,el.value]));
const apply=v=>Object.entries(fields).forEach(([k,el])=>{if(typeof v[k]==="string")el.value=v[k];});
const draft=readProjectDrafts()[project.id];
if(draft&&draft.values&&draft.base&&JSON.stringify(draft.base)===JSON.stringify(saved)&&projectDraftState(saved,draft.values)){apply(draft.values);status.textContent="已恢复本地未提交草稿。正式项目记录尚未改变。";}
else if(draft){status.textContent="发现基于旧版本的草稿，未自动覆盖。请检查后选择丢弃或恢复。";const restore=$("io-project-draft-restore");restore.hidden=false;restore.onclick=()=>{if(!window.confirm("将旧草稿恢复到编辑表单？正式记录不会改变，直到手动保存。"))return;apply(draft.values||{});restore.hidden=true;update();};}
function update(){const current=values(),dirty=projectDraftState(saved,current);const ok=writeProjectDraft(project.id,dirty?{base:saved,values:current}:null);status.textContent=ok?(dirty?"草稿已保存在当前浏览器；请手动保存以更新正式记录。":"没有未提交的编辑。"):"草稿保存失败，请手动保存后离开。";discard.disabled=!dirty&&!readProjectDrafts()[project.id];}
Object.values(fields).forEach(el=>{el.addEventListener("input",update);el.addEventListener("change",update);});
discard.disabled=!draft;discard.onclick=()=>{if(!window.confirm("丢弃该项目的未提交草稿？"))return;if(!writeProjectDraft(project.id,null)){status.textContent="无法删除草稿。";return;}apply(saved);$("io-project-draft-restore").hidden=true;update();rememberResearchForm();};
}
function renderResearchWorkspace(selectedId){try{return renderResearchWorkspaceView(selectedId);}finally{rememberResearchForm();}}
function renderResearchWorkspaceView(selectedId){
const main=$("main");if(!main)return;
const d=db(),projects=d.projects||[],selected=projects.find(p=>p.id===(selectedId===undefined?readProjectContext():selectedId))||null;
if(selected)saveProjectContext(selected.id);const ideas=[...d.inbox,...d.accepted,...d.rejected],ideaMap=new Map(ideas.map(x=>[x.id,x]));
const sessionMap=new Map((d.sessions||[]).map(x=>[x.id,x]));
const statusLabels={active:"进行中",paused:"暂缓",completed:"已完成",archived:"已归档"};
const projectCards=projects.slice().sort((a,b)=>(b.updatedAt||"").localeCompare(a.updatedAt||"")).map(p=>'<button class="io-project-card '+(p.id===selected?.id?"active":"")+'" data-project="'+esc(p.id)+'"><span class="io-kicker">'+esc(statusLabels[p.status]||"进行中")+'</span><b>'+esc(p.title||"未命名研究")+'</b><span>'+esc(p.question||"尚未定义核心问题")+'</span><small>'+((p.ideaIds||[]).length)+' 条思想 · '+((p.sessionIds||[]).length)+' 次讨论</small></button>').join("");
const linkedIdeas=(selected?.ideaIds||[]).map(id=>ideaMap.get(id)).filter(Boolean);
const linkedSessions=(selected?.sessionIds||[]).map(id=>sessionMap.get(id)).filter(Boolean);
main.innerHTML='<section class="io-page">'+researchNavigation("workspace")+'<div class="eyebrow">RESEARCH WORKSPACE · V6.8</div><h1>哲学研究工作台</h1><p class="lead">以一个持续研究的问题为中心，组织思想条目、苏格拉底讨论、论证草图和证据记录。项目只建立索引，不复制或覆盖原始记录。</p><div class="io-actions"><button id="io-workspace-back">返回思想观察站</button><button id="io-workspace-export">导出思想档案</button></div><div class="io-workspace-layout"><aside class="io-workspace-sidebar"><div class="io-workspace-list-head"><h2>研究项目</h2><span class="io-chip">'+projects.length+' 个项目</span></div><div class="io-project-list">'+(projectCards||'<p class="io-muted">还没有研究项目。</p>')+'</div><section class="io-workspace-create"><h3>＋ 新建研究项目</h3><label>项目名称<input id="io-project-new-title" maxlength="160" placeholder="例如：AI 是否可能具有主观体验？"></label><label>核心研究问题<textarea id="io-project-new-question" maxlength="1600" placeholder="明确一个可以持续研究、拆分和检验的问题。"></textarea></label><button class="primary" id="io-project-create">创建项目</button><p id="io-project-create-status" class="io-muted" aria-live="polite"></p></section></aside><section class="io-workspace-detail">'+(selected?'<div class="io-workspace-project-head"><div><span class="io-kicker">RESEARCH PROJECT</span><h2>'+esc(selected.title)+'</h2><p>'+esc(statusLabels[selected.status]||"进行中")+' · 最近更新 '+esc(selected.updatedAt?new Date(selected.updatedAt).toLocaleString():"")+'</p></div><button id="io-project-report">生成研究报告</button><button id="io-project-delete" class="io-danger">删除项目</button></div><div class="io-workspace-fields"><label>项目名称<input id="io-project-title" maxlength="160" value="'+esc(selected.title||"")+'"></label><label>核心研究问题<textarea id="io-project-question" maxlength="1600">'+esc(selected.question||"")+'</textarea></label><label>研究目标 / 范围<textarea id="io-project-scope" maxlength="3000" placeholder="希望澄清哪些概念？研究边界是什么？">'+esc(selected.scope||"")+'</textarea></label><label>当前状态<select id="io-project-status"><option value="active">进行中</option><option value="paused">暂缓</option><option value="completed">已完成</option><option value="archived">已归档</option></select></label><label>当前阶段 / 下一步<textarea id="io-project-next" maxlength="2000" placeholder="当前卡点、下一步要阅读的材料或需要检验的假设。">'+esc(selected.nextStep||"")+'</textarea></label><button class="primary" id="io-project-save">保存项目概况</button><span id="io-project-save-status" class="io-muted" aria-live="polite"></span><p id="io-project-draft-status" class="io-muted" aria-live="polite"></p><button type="button" id="io-project-draft-discard">丢弃草稿</button><button type="button" id="io-project-draft-restore" hidden>恢复旧草稿</button></div><section class="io-project-links"><div class="io-workspace-list-head"><h3>关联思想条目</h3><span class="io-chip">'+linkedIdeas.length+' 条</span></div>'+(linkedIdeas.map(x=>'<article class="io-project-linked"><div><b>'+esc(x.title)+'</b><span>'+esc(x.topic||"未分类")+' · '+esc(x.status==="accepted"?"已确认":x.status==="rejected"?"已归档":"待讨论")+'</span></div><button data-open-idea="'+esc(x.id)+'">打开</button><button data-remove-idea="'+esc(x.id)+'">移除</button></article>').join("")||'<p class="io-muted">尚未关联思想条目。</p>')+'<div class="io-project-attach"><label>添加思想条目<select id="io-project-add-idea"><option value="">选择收集箱 / 已确认 / 已归档条目</option>'+ideas.filter(x=>!(selected.ideaIds||[]).includes(x.id)).map(x=>'<option value="'+esc(x.id)+'">'+esc(x.title)+' · '+esc(x.status==="accepted"?"已确认":x.status==="rejected"?"已归档":"待讨论")+'</option>').join("")+'</select></label><button id="io-project-link-idea">关联思想</button></div></section><section class="io-project-links"><div class="io-workspace-list-head"><h3>关联苏格拉底研究会话</h3><span class="io-chip">'+linkedSessions.length+' 次</span></div>'+(linkedSessions.map(x=>'<article class="io-project-linked"><div><b>'+esc(x.question||"未命名研究会话")+'</b><span>'+esc(x.updatedAt?new Date(x.updatedAt).toLocaleString():"")+' · '+esc(x.mode||"")+'</span></div><button data-open-session="'+esc(x.id)+'">打开</button><button data-remove-session="'+esc(x.id)+'">移除</button></article>').join("")||'<p class="io-muted">尚未关联研究会话。</p>')+'<div class="io-project-attach"><label>添加研究会话<select id="io-project-add-session"><option value="">选择已有研究会话</option>'+(d.sessions||[]).filter(x=>!(selected.sessionIds||[]).includes(x.id)).map(x=>'<option value="'+esc(x.id)+'">'+esc(x.question||"未命名研究会话")+'</option>').join("")+'</select></label><button id="io-project-link-session">关联会话</button></div></section><p class="io-privacy">项目与思想、会话通过 ID 建立关联。删除项目不会删除原始思想、证据、研究会话或知识图谱。</p>':'<div class="io-empty"><b>从一个研究问题开始</b><p>新建项目后，将相关思想条目和苏格拉底研究会话关联进来。项目帮助你管理研究过程，不替你判断结论。</p></div>')+'</section></div></section>';
wireResearchNavigation();$("io-workspace-back").onclick=()=>render();$("io-workspace-export").onclick=exportData;
document.querySelectorAll("[data-project]").forEach(b=>b.onclick=()=>renderResearchWorkspace(b.dataset.project));
const create=$("io-project-create");if(create)create.onclick=()=>{
const title=$("io-project-new-title").value.trim(),question=$("io-project-new-question").value.trim(),status=$("io-project-create-status");
if(!title||!question){status.textContent="请填写项目名称和核心研究问题。";return;}
const z=db();z.projects=z.projects||[];const id="research-"+(window.crypto?.randomUUID?window.crypto.randomUUID():Date.now()+"-"+Math.random().toString(36).slice(2,8));
z.projects.unshift({id,title,question,scope:"",status:"active",nextStep:"",ideaIds:[],sessionIds:[],createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()});put(z);renderResearchWorkspace(id);
};
if(!selected)return;
$("io-project-status").value=selected.status||"active";wireProjectDraft(selected);$("io-project-report").onclick=()=>renderResearchReport(selected.id);
$("io-project-save").onclick=()=>{
const z=db(),p=z.projects.find(x=>x.id===selected.id);if(!p)return;
const title=$("io-project-title").value.trim(),question=$("io-project-question").value.trim();
if(!title||!question){$("io-project-save-status").textContent="项目名称和核心问题不能为空。";return;}
Object.assign(p,{title,question,scope:$("io-project-scope").value.trim(),status:$("io-project-status").value,nextStep:$("io-project-next").value.trim(),updatedAt:new Date().toISOString()});put(z);writeProjectDraft(p.id,null);renderResearchWorkspace(p.id);
};
$("io-project-delete").onclick=()=>{
if(!window.confirm("删除这个研究项目？关联的思想条目、证据、会话和观点图谱不会删除。"))return;
const z=db();z.projects=z.projects.filter(p=>p.id!==selected.id);put(z);writeProjectDraft(selected.id,null);saveProjectContext("");renderResearchWorkspace();
};
$("io-project-link-idea").onclick=()=>{
const id=$("io-project-add-idea").value;if(!id)return;
const z=db(),p=z.projects.find(x=>x.id===selected.id);if(!p)return;
p.ideaIds=Array.isArray(p.ideaIds)?p.ideaIds:[];if(!p.ideaIds.includes(id))p.ideaIds.push(id);p.updatedAt=new Date().toISOString();put(z);renderResearchWorkspace(p.id);
};
$("io-project-link-session").onclick=()=>{
const id=$("io-project-add-session").value;if(!id)return;
const z=db(),p=z.projects.find(x=>x.id===selected.id);if(!p)return;
p.sessionIds=Array.isArray(p.sessionIds)?p.sessionIds:[];if(!p.sessionIds.includes(id))p.sessionIds.push(id);p.updatedAt=new Date().toISOString();put(z);renderResearchWorkspace(p.id);
};
document.querySelectorAll("[data-remove-idea]").forEach(b=>b.onclick=()=>{
const z=db(),p=z.projects.find(x=>x.id===selected.id);if(!p)return;p.ideaIds=(p.ideaIds||[]).filter(id=>id!==b.dataset.removeIdea);p.updatedAt=new Date().toISOString();put(z);renderResearchWorkspace(p.id);
});
document.querySelectorAll("[data-remove-session]").forEach(b=>b.onclick=()=>{
const z=db(),p=z.projects.find(x=>x.id===selected.id);if(!p)return;p.sessionIds=(p.sessionIds||[]).filter(id=>id!==b.dataset.removeSession);p.updatedAt=new Date().toISOString();put(z);renderResearchWorkspace(p.id);
});
document.querySelectorAll("[data-open-idea]").forEach(b=>b.onclick=()=>{
const z=db(),id=b.dataset.openIdea,filter=z.accepted.some(x=>x.id===id)?"accepted":z.rejected.some(x=>x.id===id)?"rejected":"inbox";z.active=id;put(z);render(filter);
});
document.querySelectorAll("[data-open-session]").forEach(b=>b.onclick=()=>{renderSocraticStudio();loadSocraticSession(b.dataset.openSession);});
}
function render(preferredFilter){try{return renderView(preferredFilter);}finally{rememberResearchForm();}}
function renderView(preferredFilter){const d=db(),main=$("main");if(!main)return;const filter=preferredFilter||$("io-filter")?.value||"inbox",q=($("io-search")?.value||"").toLowerCase(),items=filter==="accepted"?d.accepted:filter==="rejected"?d.rejected:d.inbox;const found=items.filter(x=>!q||[x.title,x.source,x.topic,x.claim,...(x.tags||[])].join(" ").toLowerCase().includes(q));const active=items.find(x=>x.id===d.active);main.innerHTML='<section class="io-page">'+researchNavigation("observatory")+'<div class="eyebrow">IDEA OBSERVATORY · V7.6</div><h1>思想观察站</h1><p class="lead">把新思想带进来，拆解论证，认真讨论，再由你决定是否纳入正式思想体系。</p><div class="io-stats"><div><strong>'+d.inbox.length+'</strong><span>收集箱</span></div><div><strong>'+d.accepted.length+'</strong><span>已确认思想</span></div><div><strong>'+d.rejected.length+'</strong><span>已归档</span></div></div><div class="io-actions"><button class="primary" id="io-toggle">＋ 导入新观点</button><button id="io-open-explorer">知识探索器</button><button id="io-open-studio">苏格拉底研究室</button><button id="io-open-workspace">研究工作台</button><button id="io-export">导出思想档案</button><button id="io-import">导入备份</button><input id="io-backup-file" type="file" accept="application/json,.json" hidden><button id="io-home">返回 Philosophy Lab</button></div><section id="io-add" class="io-panel" hidden><h2>人工导入</h2><p class="io-muted">导入 Talk、论文、书籍、文章或个人想法。请保留来源和原始摘录。</p><label>观点标题<input id="io-title" placeholder="例如：不可预测性是否意味着自由意志？"></label><div class="io-two"><label>来源类型<select id="io-kind"><option value="talk">Talk / 演讲</option><option value="paper">论文</option><option value="book">书籍</option><option value="article">文章</option><option value="personal">个人想法</option><option value="other">其他</option></select></label><label>主题<input id="io-topic" placeholder="例如：自由意志与决定论"></label></div><label>来源 / 作者<input id="io-source" placeholder="作者、标题或出版信息"></label><label>来源链接<input id="io-url" type="url" placeholder="https://..."></label><label>时间戳 / 页码<input id="io-time" placeholder="例如：12:30–15:10 或第 42 页"></label><label>原始摘录或核心内容<textarea id="io-raw" placeholder="粘贴原文，或记录你想讨论的观点。"></textarea></label><button class="primary" id="io-save">保存到收集箱</button><span id="io-add-status" class="io-muted" aria-live="polite"></span></section><div class="io-discovery"><div><span class="io-kicker">IDEA DISCOVERY · V6.0.3</span><h2>主动发现新思想</h2><p>每周从配置的信息源收集公开论文元数据。候选只会进入待导入列表；你选择导入后才进入本地收集箱。</p><div class="io-discovery-meta" id="io-discovery-meta">正在读取候选快照……</div></div><div class="io-discovery-controls"><button class="primary" id="io-discovery-refresh">检查新候选</button><button id="io-discovery-import">导入全部未读候选</button><span class="io-chip" id="io-discovery-count">尚未读取</span></div><div id="io-discovery-list" class="io-discovery-list"></div><p id="io-discovery-status" class="io-muted" aria-live="polite"></p></div><div class="io-layout"><section><div class="io-toolbar"><select id="io-filter"><option value="inbox">收集箱 · 待讨论</option><option value="accepted">已确认思想</option><option value="rejected">已归档</option></select><input id="io-search" type="search" placeholder="搜索标题、来源或主题"></div><div class="io-list">'+(found.map(x=>'<button class="io-card '+(x.id===d.active?"active":"")+'" data-id="'+esc(x.id)+'"><span class="io-kicker">'+esc(x.topic||"未分类")+'</span><strong>'+esc(x.title)+'</strong><span>'+esc(x.source||"手动导入")+'</span><p>'+esc(x.claim||x.raw||"尚未提炼核心观点")+'</p><span class="io-status">'+(filter==="accepted"?"已确认纳入":filter==="rejected"?"已归档":"待讨论")+'</span></button>').join("")||'<p class="io-muted">这里还没有观点。可以导入一条新思想。</p>')+'</div></section><section id="io-detail" class="io-detail">'+(active?detail(active,filter!=="inbox"):'<div class="io-empty"><strong>选择一条观点开始研究</strong><p>每个观点都保留来源、论证、反例与个人讨论记录。</p></div>')+'</section></div><p class="io-privacy">数据保存在当前浏览器本地存储。请定期导出备份；清理浏览器数据可能导致记录丢失。</p></section>';
wireResearchNavigation();$("io-toggle").onclick=()=>$("io-add").hidden=!$("io-add").hidden;$("io-open-explorer").onclick=renderKnowledgeExplorer;$("io-open-studio").onclick=renderSocraticStudio;$("io-open-workspace").onclick=()=>renderResearchWorkspace();$("io-home").onclick=()=>window.home?.();$("io-export").onclick=exportData;$("io-import").onclick=()=>$("io-backup-file").click();$("io-backup-file").onchange=()=>{const file=$("io-backup-file").files?.[0];if(file)importBackup(file);};$("io-filter").value=filter;$("io-filter").onchange=()=>{const z=db();z.active=null;put(z);render();};$("io-search").value=q;$("io-search").oninput=()=>{const val=$("io-search").value;render();$("io-search").focus();$("io-search").value=val;};$("io-save").onclick=saveNew;setupDiscovery();document.querySelectorAll(".io-card").forEach(b=>b.onclick=()=>{const z=db();z.active=b.dataset.id;put(z);render();});if(active&&filter==="inbox")wire(active);if(active&&filter==="accepted")wireAccepted(active);if(active)wireEvidence(active,active.status==="rejected");}
let discoverySnapshot=null;
async function loadDiscovery(){
const meta=$("io-discovery-meta"),count=$("io-discovery-count"),list=$("io-discovery-list"),status=$("io-discovery-status");
if(!meta||!count||!list)return;
meta.textContent="正在读取候选快照……";
try{
const response=await fetch("./data/discovery-candidates.json?ts="+Date.now(),{cache:"no-store"});
if(!response.ok)throw new Error("HTTP "+response.status);
const payload=await response.json();
if(payload.schema_version!==1||!Array.isArray(payload.candidates))throw new Error("候选文件格式不受支持。");
discoverySnapshot=payload;
const d=db(),known=new Set([...d.inbox,...d.accepted,...d.rejected].map(x=>x.id));
const fresh=payload.candidates.filter(x=>!known.has(x.id));
meta.textContent="最近更新："+(payload.generated_at?new Date(payload.generated_at).toLocaleString():"尚未运行")+
" · 来源状态："+(payload.source_status||[]).filter(x=>x.ok).length+"/"+(payload.source_status||[]).length+" 成功";
count.textContent=fresh.length+" 条未导入";
list.innerHTML=fresh.slice(0,8).map(x=>'<article class="io-discovery-item"><b>'+esc(x.title)+'</b><span>'+esc(x.source_name)+' · '+esc(x.published_at||"日期未提供")+'</span><p>'+esc(x.summary||"RSS 未提供摘要")+'</p><a href="'+esc(x.url)+'" target="_blank" rel="noopener">查看原始来源 ↗</a></article>').join("")||'<p class="io-muted">当前没有新的候选。你可以稍后再检查。</p>';
if(status)status.textContent=(payload.candidate_count||0)+" 条候选保存在公开快照中；个人讨论和审核状态仍保存在本地浏览器。";
return fresh;
}catch(e){meta.textContent="无法读取候选快照："+e.message;count.textContent="读取失败";list.innerHTML="";return [];}
}
function importDiscovered(){
if(!discoverySnapshot){$("io-discovery-status").textContent="请先检查新候选。";return;}
const d=db(),known=new Set([...d.inbox,...d.accepted,...d.rejected].map(x=>x.id));
const fresh=discoverySnapshot.candidates.filter(x=>!known.has(x.id));
for(const x of fresh){
d.inbox.unshift({id:x.id,title:x.title,kind:x.kind||"paper",topic:x.topic||"待分类",source:x.source_name||"RSS discovery",url:x.url||"",timestamp:x.published_at||"",raw:x.summary||"",claim:"待讨论：请先阅读原始来源并提炼核心观点。",argument:[],questions:["作者的核心主张是什么？","论证依赖哪些前提？","有哪些反例或竞争解释？"],counter:"待补充：请结合原文和独立资料核验。",tags:[x.source_id||"discovered"],discussion:"",position:"",confidence:"",status:"inbox",discovered:true,discoveredAt:x.discovered_at||"",createdAt:new Date().toISOString()});
}
if(fresh.length){d.active=fresh[0].id;put(d);render();}
const status=$("io-discovery-status");if(status)status.textContent=fresh.length+" 条候选已加入本地收集箱。AI 拆解与人工确认仍需逐条进行。";
}
function setupDiscovery(){
const refresh=$("io-discovery-refresh"),add=$("io-discovery-import");
if(refresh)refresh.onclick=loadDiscovery;
if(add)add.onclick=importDiscovered;
loadDiscovery();
}
function graphNodeLookup(id){try{const course=JSON.parse(localStorage.getItem("philosophy-course-v1")||"{}");return (Array.isArray(course.viewpoints29)?course.viewpoints29:[]).find(n=>String(n.id)===String(id))||null;}catch(e){return null;}}
function renderAIAnalysis(a,x){
const rows=(title,items)=>Array.isArray(items)&&items.length?'<h4>'+esc(title)+'</h4><ul>'+items.map(v=>'<li>'+esc(v)+'</li>').join("")+'</ul>':"";
const novelty=a.novelty||{};
const noveltyHtml=novelty.type?'<div class="io-novelty"><b>新颖性初步判断：'+esc(({duplicate:"可能重复",extension:"已有观点的延伸",contradiction:"与已有观点存在张力",new_question:"提出新问题",unclear:"暂时无法判断"})[novelty.type]||novelty.type)+'</b><p>'+esc(novelty.rationale||"")+'</p><span>模型置信度：'+esc(novelty.confidence??"未提供")+'</span></div>':"";
const links=Array.isArray(a.relatedViewpoints)?a.relatedViewpoints:[];
const linkHtml=links.length?'<h4>与个人观点图谱的潜在关系（需人工确认）</h4>'+links.map((v,i)=>'<div class="io-link-suggestion"><b>'+esc(graphNodeLookup(v.targetId)?.claim||v.targetId||"未知节点")+'</b><span>'+esc(({supports:"支持",challenges:"反驳",depends:"依赖前提",evidence:"证据支持",qualifies:"限定",revises:"修正",related:"相关"})[v.relation]||v.relation||"待判断")+' · 置信度 '+esc(v.confidence??"未提供")+'</span><p>'+esc(v.rationale||"")+'</p>'+(v.linkedAt?'<span>已写入个人观点图谱</span>':(graphNodeLookup(v.targetId)?'<button class="io-link-graph" data-link-index="'+i+'">确认并写入观点图谱</button>':'<span>目标节点已不存在或不在当前图谱中；未提供写入操作。</span>'))+'</div>').join(""):'<p class="io-muted">没有找到足够明确的关联节点。模型不会为了凑数强行建立关系。</p>';
const counters=Array.isArray(a.counterPositions)?a.counterPositions:[];
const counterHtml=counters.length?'<h4>反方观点与进一步检索线索</h4>'+counters.map(v=>'<div class="io-counter-candidate"><b>'+esc(v.position||"竞争立场")+'</b><p>'+esc(v.claim||"")+'</p><p>'+esc(v.whyRelevant||"")+'</p><span>建议检索：'+esc(v.searchQuery||"")+'</span></div>').join(""):"";
return '<section class="io-ai-analysis"><div class="io-ai-heading"><b>AI 观点拆解 · 待人工核验</b><span>'+esc(a.model||"model")+' · '+esc(a.analyzedAt||"")+'</span></div><p><b>核心主张：</b>'+esc(a.claim||"")+'</p>'+rows("论证步骤",a.argument)+rows("隐含前提",a.assumptions)+rows("证据需求",a.evidence)+rows("可能反驳",a.objections)+rows("开放问题",a.questions)+rows("适用范围与限制",a.scopeLimits)+rows("建议标签",a.tags)+noveltyHtml+linkHtml+counterHtml+'<p class="io-muted">关联与新颖性判断只是模型提出的研究假设，不是来源事实、证明或自动更新。请核对原文；只有点击确认后才写入个人观点图谱。</p></section>';
}
function parseAIJson(text){
const t=String(text||"").trim().replace(/^\`\`\`(?:json)?\s*/i,"").replace(/\s*\`\`\`$/,"");
const start=t.indexOf("{"),end=t.lastIndexOf("}");if(start<0||end<start)throw new Error("模型未返回 JSON 对象。");
const obj=JSON.parse(t.slice(start,end+1));
for(const key of ["argument","assumptions","evidence","objections","questions","scopeLimits","tags","relatedViewpoints","counterPositions"])if(obj[key]!==undefined&&!Array.isArray(obj[key]))throw new Error("字段 "+key+" 应为数组，请重试。");
if(typeof obj.claim!=="string"||!obj.claim.trim())throw new Error("模型没有返回有效的核心主张。");
if(obj.novelty!==undefined&&(!obj.novelty||typeof obj.novelty!=="object"||!["duplicate","extension","contradiction","new_question","unclear"].includes(obj.novelty.type)))throw new Error("新颖性判断格式不正确。");
const allowed=["supports","challenges","depends","evidence","qualifies","revises","related"];
for(const item of obj.relatedViewpoints||[])if(!item||typeof item.targetId!=="string"||!allowed.includes(item.relation))throw new Error("观点关联建议包含无效的目标节点或关系类型。");
return obj;
}
async function runAIAnalysis(x){
const status=$("io-ai-status"),button=$("io-ai-analyze");if(!status||!button)return;
let cfg={};try{const state=JSON.parse(localStorage.getItem("philosophy-course-v1")||"{}");cfg=state.localMentor51?.config||{};}catch(e){}
const base=String(cfg.baseUrl||"").trim().replace(/\/+$/,"").replace(/\/chat\/completions$/,"").replace(/\/models$/,""),model=String(cfg.model||"").trim(),key=window.__v51ApiKey||"";
if(!base||!model){status.textContent="请先进入 V5.1 本地 AI 导师，配置并保存兼容接口地址和模型 ID。";return;}
const source=String(x.raw||x.claim||"").trim();if(!source){status.textContent="缺少原始摘录或核心内容，无法进行有依据的分析。";return;}
button.disabled=true;status.textContent="正在分析观点……原始材料不会被覆盖。";
let graphNodes=[];try{const course=JSON.parse(localStorage.getItem("philosophy-course-v1")||"{}");graphNodes=(Array.isArray(course.viewpoints29)?course.viewpoints29:[]).slice(0,80).map(n=>({id:String(n.id),claim:String(n.claim||""),kind:n.kind||"",status:n.status||"",note:String(n.note||"").slice(0,350)}));}catch(e){}
const prompt={task:"philosophical_idea_decomposition_and_knowledge_bridge",rules:["严格区分来源明确表达的主张与模型推断。","不要补造作者未提出的前提、证据或结论。","若原始材料不足，明确写出不确定性。","反方意见应尽可能强而公平，不要稻草人化。","区分经验性、概念性和规范性主张。","新颖性仅指相对于提供的个人观点图谱的初步关系判断，不得声称世界范围内原创。","如果没有足够依据关联某个节点，relatedViewpoints 返回空数组；只能使用输入中真实存在的 targetId。","关系方向固定为新观点节点 → 已有节点；不要推断已有节点为真。","反方观点应给出可检索的立场名称、简短主张和检索词，不要伪造具体论文或引用。","只输出 JSON，不要 Markdown 代码围栏。"],schema:{claim:"string",argument:["string"],assumptions:["string"],evidence:["string"],objections:["string"],questions:["string"],scopeLimits:["string"],tags:["string"],novelty:{type:"duplicate|extension|contradiction|new_question|unclear",rationale:"string",confidence:"number 0..1"},relatedViewpoints:[{targetId:"exact existing node id",targetClaim:"existing node claim",relation:"supports|challenges|depends|evidence|qualifies|revises|related",rationale:"string",confidence:"number 0..1"}],counterPositions:[{position:"string",claim:"string",whyRelevant:"string",searchQuery:"string"}]},existingPersonalViewpoints:graphNodes,source:{title:x.title,authorOrSource:x.source,kind:x.kind,url:x.url,timestampOrPage:x.timestamp,topic:x.topic,originalExcerpt:source}};
try{
const headers={"Content-Type":"application/json"};if(key)headers.Authorization="Bearer "+key;
const res=await fetch(base+"/chat/completions",{method:"POST",headers,body:JSON.stringify({model,temperature:0.2,max_tokens:2600,stream:false,messages:[{role:"system",content:"你是严谨的哲学研究助理。你必须忠实处理给定材料，不能将模型推断伪装成作者原话。输出可解析 JSON。"},{"role":"user",content:JSON.stringify(prompt)}]})});
const raw=await res.text();if(!res.ok)throw new Error("HTTP "+res.status+"："+raw.slice(0,500));
const data=JSON.parse(raw),content=data.choices?.[0]?.message?.content;if(typeof content!=="string")throw new Error("接口没有返回标准 message.content。");
const result=parseAIJson(content),d=db(),item=d.inbox.find(y=>y.id===x.id);if(!item)throw new Error("该观点已不在收集箱中，请刷新后重试。");
item.aiAnalysis={...result,model,analyzedAt:new Date().toISOString(),reviewed:false,sourceExcerpt:source};put(d);render();
}catch(e){status.textContent="AI 拆解失败："+e.message+"。请检查接口、CORS、模型 ID 和 API Key。";button.disabled=false;}
}
function linkIdeaToGraph(itemId,index){
const d=db(),item=d.inbox.find(x=>x.id===itemId);if(!item||!item.aiAnalysis)return;
const suggestion=item.aiAnalysis.relatedViewpoints?.[index];if(!suggestion)return;
const allowed=["supports","challenges","depends","evidence","qualifies","revises","related"];
if(!allowed.includes(suggestion.relation))return;
let course={};try{course=JSON.parse(localStorage.getItem("philosophy-course-v1")||"{}");}catch(e){}
course.viewpoints29=Array.isArray(course.viewpoints29)?course.viewpoints29:[];
let candidate=course.viewpoints29.find(n=>n.ideaObservatoryId===itemId);
if(!candidate){
candidate={id:"vp-idea-"+String(itemId).replace(/[^a-zA-Z0-9_-]/g,"").slice(0,80),claim:item.aiAnalysis.claim||item.title,kind:"claim",status:"exploring",confidence:50,note:"来自思想观察站的候选观点。AI 分析： "+(suggestion.rationale||"")+"。原始来源："+(item.source||"未注明")+" "+(item.url||""),edges:[],created:new Date().toISOString(),source:item.source||"",ideaObservatoryId:itemId};
course.viewpoints29.push(candidate);
}
const target=course.viewpoints29.find(n=>String(n.id)===String(suggestion.targetId));
if(!target){const status=$("io-ai-status");if(status)status.textContent="目标观点节点已不存在，未写入关系。请重新运行 AI 分析。";return;}
candidate.edges=Array.isArray(candidate.edges)?candidate.edges:[];
if(!candidate.edges.some(e=>String(e.to)===String(target.id)&&e.type===suggestion.relation))candidate.edges.push({to:target.id,type:suggestion.relation,source:"idea-observatory-ai-suggestion",rationale:suggestion.rationale||"",reviewedByUser:true,created:new Date().toISOString()});
localStorage.setItem("philosophy-course-v1",JSON.stringify(course));
suggestion.linkedAt=new Date().toISOString();suggestion.graphNodeId=candidate.id;put(d);render();
}
function saveNew(){const title=$("io-title").value.trim(),raw=$("io-raw").value.trim();if(!title||!raw){$("io-add-status").textContent="请填写标题和原始摘录/核心内容，确保观点可追溯。";return;}const d=db(),x={id:"idea-"+Date.now(),title,kind:$("io-kind").value,topic:$("io-topic").value.trim()||"待分类",source:$("io-source").value.trim()||"手动导入",url:$("io-url").value.trim(),timestamp:$("io-time").value.trim(),raw,claim:"待讨论：请先用自己的话提炼核心观点。",argument:[],questions:["作者的核心主张是什么？","论证依赖哪些前提？","有哪些反例或竞争解释？"],counter:"待补充",tags:[],discussion:"",position:"",confidence:"",status:"inbox",createdAt:new Date().toISOString()};d.inbox.unshift(x);d.active=x.id;put(d);render();}
function wire(x){$("io-confidence").value=x.confidence||"";if($("io-ai-analyze"))$("io-ai-analyze").onclick=()=>runAIAnalysis(x);document.querySelectorAll(".io-link-graph").forEach(button=>button.onclick=()=>linkIdeaToGraph(x.id,Number(button.dataset.linkIndex)));function save(){const d=db(),i=d.inbox.find(y=>y.id===x.id);if(!i)return;i.discussion=$("io-discussion").value;i.position=$("io-position").value;i.confidence=$("io-confidence").value;i.updatedAt=new Date().toISOString();put(d);return i;}$("io-save-notes").onclick=()=>{save();$("io-status").textContent="讨论记录已保存。";};$("io-accept").onclick=()=>{const i=save();if(!i.discussion.trim()||!i.position.trim()){$("io-status").textContent="请先填写理解记录和当前立场，再确认纳入。";return;}const d=db();i.status="accepted";i.acceptedAt=new Date().toISOString();i.positionHistory=Array.isArray(i.positionHistory)?i.positionHistory:[];i.positionHistory.push({type:"accepted",at:i.acceptedAt,position:i.position,reason:"首次确认纳入思想档案",evidence:"",confidence:i.confidence||""});d.accepted.unshift(i);d.inbox=d.inbox.filter(y=>y.id!==x.id);d.active=i.id;put(d);render();};$("io-reject").onclick=()=>{const i=save(),d=db();i.status="rejected";d.rejected.unshift(i);d.inbox=d.inbox.filter(y=>y.id!==x.id);d.active=i.id;put(d);render();};}
function wireAccepted(x){
const button=$("io-add-revision");
if(button)button.onclick=()=>{
const position=$("io-revision-position").value.trim(),reason=$("io-revision-reason").value.trim(),evidence=$("io-revision-evidence").value.trim(),confidence=$("io-revision-confidence").value,status=$("io-revision-status");
if(!position||!reason){status.textContent="请填写修正后的立场，以及促使你改变的原因。";return;}
const d=db(),item=d.accepted.find(v=>v.id===x.id);if(!item){status.textContent="找不到这条已确认思想，请刷新后重试。";return;}
item.positionHistory=Array.isArray(item.positionHistory)?item.positionHistory:[];
item.positionHistory.push({type:"revised",at:new Date().toISOString(),position,reason,evidence,confidence});
item.position=position;item.confidence=confidence;item.updatedAt=new Date().toISOString();
put(d);render();
};
const linkButton=$("io-save-knowledge-link");
if(linkButton)linkButton.onclick=()=>{
const targetId=$("io-link-target").value,relation=$("io-link-relation").value,rationale=$("io-link-rationale").value.trim(),status=$("io-link-status");
if(!targetId){status.textContent="请先选择一个已有观点。";return;}
if(!rationale){status.textContent="请说明建立这条关系的理由。";return;}
const nodes=viewpointNodes(),target=nodes.find(n=>String(n.id)===String(targetId));
if(!target){status.textContent="目标观点已不存在，请刷新后重新选择。";return;}
let course={};try{course=JSON.parse(localStorage.getItem("philosophy-course-v1")||"{}");}catch(e){}
course.viewpoints29=Array.isArray(course.viewpoints29)?course.viewpoints29:[];
let candidate=course.viewpoints29.find(n=>n.ideaObservatoryId===x.id);
if(!candidate){
candidate={id:"vp-idea-"+String(x.id).replace(/[^a-zA-Z0-9_-]/g,"").slice(0,80),claim:x.aiAnalysis?.claim||x.claim||x.title,kind:"claim",status:"exploring",confidence:50,note:"来自思想观察站已确认思想。原始来源："+(x.source||"未注明")+" "+(x.url||""),edges:[],created:new Date().toISOString(),source:x.source||"",ideaObservatoryId:x.id};
course.viewpoints29.push(candidate);
}
candidate.edges=Array.isArray(candidate.edges)?candidate.edges:[];
const duplicate=candidate.edges.some(e=>String(e.to)===String(target.id)&&e.type===relation);
if(duplicate){status.textContent="这条关系已经存在，无需重复添加。";return;}
const now=new Date().toISOString();
candidate.edges.push({to:target.id,type:relation,source:"idea-observatory-user-confirmed",rationale,reviewedByUser:true,created:now});
localStorage.setItem("philosophy-course-v1",JSON.stringify(course));
const d=db(),item=d.accepted.find(v=>v.id===x.id);if(item){item.graphLinks=Array.isArray(item.graphLinks)?item.graphLinks:[];item.graphLinks.push({targetId:target.id,targetClaim:target.claim||"",relation,rationale,createdAt:now,reviewedByUser:true});put(d);}
render();
};
}
function exportData(){const d=db(),blob=new Blob([JSON.stringify({schema:KEY,exportedAt:new Date().toISOString(),...d},null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="philosophy-idea-observatory-backup.json";a.click();URL.revokeObjectURL(url);}
function validateBackup(payload){
if(!payload||typeof payload!=="object"||Array.isArray(payload)||payload.schema!==KEY)return "备份文件类型或版本不匹配。";
for(const key of ["inbox","accepted","rejected","sessions","projects"]){
if(key==="projects"&&payload.projects===undefined)continue;
if(!Array.isArray(payload[key]))return "备份缺少有效的 "+key+" 数据。";
if(payload[key].some(item=>!item||typeof item!=="object"||Array.isArray(item)||typeof item.id!=="string"||!item.id.trim()))return key+" 中存在无效记录，未导入任何数据。";
const ids=payload[key].map(item=>item.id);if(new Set(ids).size!==ids.length)return key+" 中存在重复 ID，未导入任何数据。";
}
const ideaIds=new Set();
for(const key of ["inbox","accepted","rejected"])for(const item of payload[key]){
if(ideaIds.has(item.id))return "同一思想 ID 出现在多个状态中，请先修复备份。";ideaIds.add(item.id);
for(const field of ["argument","questions","tags"])if(item[field]!==undefined&&!Array.isArray(item[field]))return "思想记录 "+item.id+" 的 "+field+" 格式无效。";
for(const field of ["evidenceEntries","positionHistory","graphLinks"])if(item[field]!==undefined&&(!Array.isArray(item[field])||item[field].some(v=>!v||typeof v!=="object"||Array.isArray(v))))return "思想记录 "+item.id+" 的 "+field+" 格式无效。";
}
for(const p of payload.projects||[])for(const field of ["ideaIds","sessionIds"])if(p[field]!==undefined&&(!Array.isArray(p[field])||p[field].some(v=>typeof v!=="string")))return "项目关联格式无效："+p.id;
if(payload.active!==null&&payload.active!==undefined&&typeof payload.active!=="string")return "备份中的当前选中项格式不正确。";
return "";
}
function mergeBackupRecords(current,incoming){
const ids=new Set(current.map(item=>item.id));
return current.concat(incoming.filter(item=>!ids.has(item.id)));
}
function mergeResearchBackup(current,payload){
const known=new Set([...current.inbox,...current.accepted,...current.rejected].map(x=>x.id)),merged={...current};
for(const key of ["inbox","accepted","rejected"]){merged[key]=current[key].slice();for(const item of payload[key])if(!known.has(item.id)){merged[key].push(item);known.add(item.id);}}
merged.sessions=mergeBackupRecords(current.sessions,payload.sessions);
merged.projects=mergeBackupRecords(current.projects,payload.projects||[]);
merged.active=known.has(current.active)?current.active:known.has(payload.active)?payload.active:null;
return merged;
}
async function importBackup(file){
if(file.size>10*1024*1024){window.alert("备份文件超过 10 MB，已取消导入。");$("io-backup-file").value="";return;}
try{
const payload=JSON.parse(await file.text()),problem=validateBackup(payload);
if(problem)throw new Error(problem);
const current=db(),counts={inbox:payload.inbox.length,accepted:payload.accepted.length,rejected:payload.rejected.length,sessions:payload.sessions.length,projects:(payload.projects||[]).length};
const incomingTotal=Object.values(counts).reduce((a,b)=>a+b,0);
if(!incomingTotal){window.alert("备份文件有效，但没有可导入的记录。");return;}
if(!window.confirm("备份文件包含：收集箱 "+counts.inbox+" 条、已确认思想 "+counts.accepted+" 条、已归档 "+counts.rejected+" 条、研究会话 "+counts.sessions+" 条。\n\n将采用安全合并：已有同 ID 记录保持不变，只追加本地不存在的记录；不会覆盖当前数据。继续吗？"))return;
const merged=mergeResearchBackup(current,payload);


put(merged);
const added=Object.fromEntries(["inbox","accepted","rejected","sessions","projects"].map(key=>[key,merged[key].length-current[key].length]));
window.alert("备份合并完成。新增："+Object.entries(added).map(([key,n])=>key+" "+n+" 条").join("；")+"。原有记录未被覆盖。");
render();
}catch(error){window.alert("备份导入失败："+error.message);}
finally{const input=$("io-backup-file");if(input)input.value="";}
}
window.ideaObservatoryHome=init;window.ideaResearchOpen=openResearchArea;window.ideaObservatoryExport=exportData;
})();