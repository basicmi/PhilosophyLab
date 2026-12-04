"use strict";
const assert=require("node:assert/strict");
const {chromium}=require("playwright");
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
 const page=await browser.newPage({acceptDownloads:true});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("http://127.0.0.1:4173/index.html");
 await page.evaluate(()=>window.ideaObservatoryHome());
 await page.locator('[data-research-nav="workspace"]').click();
 await page.locator("#io-project-new-title").fill("Browser test project");
 await page.locator("#io-project-new-question").fill("What counts as evidence?");
 await page.locator("#io-project-create").click();
 await page.locator("#io-project-scope").fill("Saved scope");
 await page.locator("#io-project-save").click();
 await page.locator("#io-project-report").click();
 await page.locator("#io-report-preview").waitFor();
 assert.match(await page.locator("#io-report-preview").textContent(),/Saved scope/);
 const download=page.waitForEvent("download");
 await page.locator("#io-report-download").click();
 assert.equal((await download).suggestedFilename(),"philosophy-research-report.md");
 await page.locator("#io-report-workspace").click();
 await page.locator("#io-project-scope").fill("Unsaved scope");
 const dialog=page.waitForEvent("dialog");
 const click=page.locator('[data-research-nav="report"]').click();
 const prompt=await dialog;assert.equal(prompt.type(),"confirm");await prompt.dismiss();await click;
 assert.equal(await page.locator("#io-project-scope").inputValue(),"Unsaved scope");
 await page.reload();
 await page.evaluate(()=>window.ideaResearchOpen("workspace"));
 await page.locator("[data-project]").first().click();
 assert.equal(await page.locator("#io-project-scope").inputValue(),"Unsaved scope");
 assert.match(await page.locator("#io-project-draft-status").textContent(),/已恢复/);
 page.once("dialog",d=>d.accept());
 await page.locator("#io-project-draft-discard").click();
 assert.equal(await page.locator("#io-project-scope").inputValue(),"Saved scope");
 assert.deepEqual(errors,[]);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
