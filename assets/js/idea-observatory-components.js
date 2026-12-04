(function(root){
"use strict";
function createResearchComponents({esc,networkLayout}){
if(typeof esc!=="function"||typeof networkLayout!=="function")throw new TypeError("Research components require escape and layout functions");
function researchNavigation(current){
const links=[["observatory","思想观察站"],["workspace","研究项目"],["studio","苏格拉底研究室"],["explorer","知识探索器"],["network","知识网络"],["gaps","研究空白"],["report","研究报告"],["course","课程总览"],["concepts","概念索引"]];
return '<nav class="io-unified-nav" aria-label="研究工作区导航">'+links.map(([key,label])=>'<button type="button" data-research-nav="'+key+'" '+(key===current?'aria-current="page" disabled':'')+'>'+label+'</button>').join("")+'</nav>';
}
function networkDiagram(id,byId,edges){
const {points,hidden}=networkLayout(id,edges),colors={"项目":"#e2e8ee","研究会话":"#e9e6dc","思想":"#e2e8ee","论证草案":"#f0e6da","证据":"#e1eadf"},short=v=>Array.from(String(v)).length>13?Array.from(String(v)).slice(0,12).join("")+"…":String(v);
const lines=points.map(p=>'<line x1="320" y1="215" x2="'+p.x+'" y2="'+p.y+'" stroke="#9ca9a7" stroke-width="1.5"/>').join("");
const node=(n,x,y,center)=>'<g role="button" tabindex="0" data-network-target="'+esc(n.id)+'" aria-label="'+esc(n.label)+'" class="io-network-svg-node"><title>'+esc(n.label)+'</title><rect x="'+(x-65)+'" y="'+(y-22)+'" width="130" height="44" rx="7" fill="'+(center?"#314e60":colors[n.kind]||"#eee")+'" stroke="#9ca9a7"/><text x="'+x+'" y="'+(y-4)+'" text-anchor="middle" font-size="10" fill="'+(center?"#fff":"#52615f")+'">'+esc(n.kind)+'</text><text x="'+x+'" y="'+(y+12)+'" text-anchor="middle" font-size="12" fill="'+(center?"#fff":"#273735")+'">'+esc(short(n.label))+'</text></g>';
return '<div class="io-graph-controls"><button type="button" data-graph-zoom="out" aria-label="缩小图谱">−</button><button type="button" data-graph-zoom="reset">重置</button><button type="button" data-graph-zoom="in" aria-label="放大图谱">＋</button></div><div class="io-graph-scroll"><svg class="io-network-svg" viewBox="0 0 640 430" width="640" height="430" aria-label="当前节点的局部关系图">'+lines+points.map(p=>node(byId.get(p.id),p.x,p.y,false)).join("")+node(byId.get(id),320,215,true)+'</svg></div><p class="io-muted">点击节点探索其邻接关系。'+(hidden?"还有 "+hidden+" 个邻居，请在下方完整关系列表中查看。":"线条表示记录关联；方向和类型见下方列表。")+'</p>';
}
return Object.freeze({researchNavigation,networkDiagram});
}
root.PhilosophyResearchComponents=Object.freeze({createResearchComponents});
})(typeof window!=="undefined"?window:this);
