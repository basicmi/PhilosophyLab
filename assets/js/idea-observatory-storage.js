(function(root){
"use strict";
const DRAFT_KEY="philosophy-idea-observatory-v1-project-drafts";
const CONTEXT_KEY="philosophy-idea-observatory-v1-project-context";
function storage(){try{return root.localStorage||null;}catch(e){return null;}}
function readProjectDrafts(){try{const s=storage(),v=s?JSON.parse(s.getItem(DRAFT_KEY)||"{}"):{};return v&&typeof v==="object"&&!Array.isArray(v)?v:{};}catch(e){return {};}}
function writeProjectDraft(id,value){try{const s=storage();if(!s)return false;const drafts=readProjectDrafts();if(value)Object.defineProperty(drafts,id,{value,enumerable:true,configurable:true,writable:true});else delete drafts[id];s.setItem(DRAFT_KEY,JSON.stringify(drafts));return true;}catch(e){return false;}}
function projectDraftState(saved,current){return Object.keys(saved||{}).some(k=>saved[k]!==current?.[k]);}
function readProjectContext(){try{return storage()?.getItem(CONTEXT_KEY)||"";}catch(e){return "";}}
function saveProjectContext(id){try{const s=storage();if(!s)return false;if(id)s.setItem(CONTEXT_KEY,id);else s.removeItem(CONTEXT_KEY);return true;}catch(e){return false;}}
root.PhilosophyProjectDrafts=Object.freeze({readProjectDrafts,writeProjectDraft,projectDraftState,readProjectContext,saveProjectContext});
})(typeof window!=="undefined"?window:this);
