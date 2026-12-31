(function(root){
"use strict";
const KEY="philosophy-idea-observatory-v1",VERSION=1;
const COLLECTIONS=Object.freeze(["inbox","accepted","rejected","sessions","projects"]);
function normalizeResearchData(value){
const d=value&&typeof value==="object"&&!Array.isArray(value)?value:{};
const result={schemaVersion:VERSION};
for(const key of COLLECTIONS)result[key]=Array.isArray(d[key])?d[key]:[];
result.active=typeof d.active==="string"&&d.active?d.active:null;
return result;
}
function readResearchData(raw){
if(raw===null||raw===undefined)return normalizeResearchData({});
const parsed=JSON.parse(raw);
if(!parsed||typeof parsed!=="object"||Array.isArray(parsed))throw new Error("研究数据格式无效");
if(parsed.schemaVersion!==undefined&&parsed.schemaVersion!==VERSION)throw new Error("不支持的研究数据版本");
return normalizeResearchData(parsed);
}
function encodeResearchData(data){
if(data.schemaVersion!==undefined&&data.schemaVersion!==VERSION)throw new Error("不支持的研究数据版本");
return JSON.stringify(normalizeResearchData(data));
}
function validateBackup(payload){
if(!payload||typeof payload!=="object"||Array.isArray(payload)||payload.schema!==KEY)return "备份文件类型或版本不匹配。";
if(payload.schemaVersion!==undefined&&payload.schemaVersion!==VERSION)return "不支持的备份数据版本。";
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
function createBackup(data,exportedAt){return {schema:KEY,exportedAt,...normalizeResearchData(data)};}
root.PhilosophyResearchData=Object.freeze({KEY,VERSION,COLLECTIONS,normalizeResearchData,readResearchData,encodeResearchData,validateBackup,mergeResearchBackup,createBackup});
})(typeof window!=="undefined"?window:this);
