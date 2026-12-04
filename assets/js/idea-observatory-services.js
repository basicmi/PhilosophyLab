(function(root){
"use strict";
function createResearchServices(domain){
const safeEvidenceUrl=domain.safeEvidenceUrl;
const collectResearchGaps=domain.collectResearchGaps;
const researchGapLabels=domain.researchGapLabels;
const evaluationLevels=domain.evaluationLevels;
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
return Object.freeze({buildResearchReport,buildResearchNetwork,networkLayout});
}
root.PhilosophyResearchServices=Object.freeze({createResearchServices});
})(typeof window!=="undefined"?window:this);
