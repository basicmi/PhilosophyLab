(function(root){
"use strict";
const evaluationLevels=Object.freeze({unknown:"尚未判断",strong:"较强",moderate:"中等",weak:"较弱",na:"不适用"});
const researchGapLabels=Object.freeze({support:"支持记录不足",review:"待核验或评估",conflict:"人工标记的冲突",challenge:"反方材料",assumption:"隐含假设",response:"未记录回应",test:"检验线索"});
function safeEvidenceUrl(value){
const url=String(value||"").trim();if(!url)return "";
try{const parsed=new URL(url);return parsed.protocol==="https:"||parsed.protocol==="http:"?parsed.href:"";}catch(e){return "";}
}
function validateEvidenceEvaluation(value){
if(!value||typeof value!=="object"||Array.isArray(value))return false;
return ["sourceReliability","methodQuality","inferenceStrength"].every(k=>Object.hasOwn(evaluationLevels,value[k]))&&["unknown","consistent","conflicting","mixed"].includes(value.conflict)&&["unknown","none","premise","scope","conclusion"].includes(value.counterEffect)&&typeof value.rationale==="string"&&!!value.rationale.trim();
}
function collectResearchGaps(d){
d=d&&typeof d==="object"?d:{};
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
root.PhilosophyResearchDomain=Object.freeze({evaluationLevels,researchGapLabels,safeEvidenceUrl,validateEvidenceEvaluation,collectResearchGaps});
})(typeof window!=="undefined"?window:this);
