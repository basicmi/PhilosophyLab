(function(){
"use strict";
const definitions=[
{id:0,name:"逻辑学 · Logic",prerequisites:[],purpose:"建立论证结构、有效性与反例检验的方法"},
{id:1,name:"认识论 · Epistemology",prerequisites:[0],purpose:"理解知识、证据、怀疑与信念的正当化"},
{id:2,name:"形而上学 · Metaphysics",prerequisites:[0,1],purpose:"分析存在、因果、同一性与现实的基本结构"},
{id:3,name:"意识哲学 · Philosophy of Mind",prerequisites:[1,2],purpose:"讨论心灵、意识、主观体验与物理世界"},
{id:4,name:"科学哲学 · Philosophy of Science",prerequisites:[0,1],purpose:"理解科学解释、证伪、范式与理论边界"},
{id:5,name:"宇宙与宗教哲学 · Philosophy of Religion",prerequisites:[1,2],purpose:"分析神存在、恶的问题、精细调节与宇宙观"},
{id:6,name:"伦理学与自由意志 · Ethics",prerequisites:[0,1,3],purpose:"讨论价值、责任、自由意志与个体利益"}
];
function moduleComplete(set,id){return [id*4,id*4+1,id*4+2,id*4+3].every(i=>set.has(i));}
function buildModel(doneInput,answersInput,lessonMeta){
const done=new Set(Array.isArray(doneInput)?doneInput.filter(x=>Number.isInteger(x)&&x>=0&&x<28):[]);
const answers=answersInput&&typeof answersInput==="object"?answersInput:{};
const lessons=Array.isArray(lessonMeta)?lessonMeta:[];
const modules=definitions.map(d=>{
const ids=[d.id*4,d.id*4+1,d.id*4+2,d.id*4+3];
const attempted=ids.filter(i=>Number.isInteger(answers[i])&&lessons[i]&&Number.isInteger(lessons[i].answer));
const wrong=attempted.filter(i=>answers[i]!==lessons[i].answer);
const correct=attempted.length-wrong.length;
return {id:d.id,name:d.name,purpose:d.purpose,prerequisites:d.prerequisites.slice(),prerequisiteNames:d.prerequisites.map(i=>definitions[i].name),ids,done:ids.filter(i=>done.has(i)).length,complete:ids.every(i=>done.has(i)),attempted:attempted.length,correct,wrong,accuracy:attempted.length?Math.round(correct/attempted.length*100):null,ready:d.prerequisites.every(i=>moduleComplete(done,i))};
});
const weak=modules.filter(m=>m.wrong.length).sort((a,b)=>(a.accuracy??100)-(b.accuracy??100)||b.wrong.length-a.wrong.length)[0];
const firstIncomplete=Array.from({length:28},(_,i)=>i).find(i=>!done.has(i));
let nextLesson=null,reason="";
if(weak){nextLesson=weak.wrong[0];reason="你在「"+weak.name+"」有答错的测验，建议先重建论证并检查反例。";}
else if(firstIncomplete!==undefined){nextLesson=firstIncomplete;reason="按课程顺序继续学习。先完成本课，再用自己的话重建核心论证。";}
else{
const review=modules.filter(m=>m.accuracy!==null&&m.accuracy<100).sort((a,b)=>a.accuracy-b.accuracy)[0];
if(review){nextLesson=review.ids[0];reason="基础课程均已标记完成。建议回顾「"+review.name+"」并检查答题理由。";}
else reason="28节基础课程均已标记完成。可以进入进阶课程，或回顾个人观点的变化。";
}
const tried=modules.reduce((n,m)=>n+m.attempted,0),right=modules.reduce((n,m)=>n+m.correct,0);
return {modules,nextLesson,reason,completed:done.size,total:28,overallAccuracy:tried?Math.round(right/tried*100):null};
}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
window.philosophyPathModelV56=buildModel;
window.learningPathV56=function(){
const model=buildModel(state.done,state.answers,lessons.map(l=>({title:l.title,answer:l.answer})));
const next=model.nextLesson;
const title=next===null?"进入进阶课程":lessons[next].title;
const action=next===null?"advancedHome()":"show("+next+")";
const cards=model.modules.map(m=>{
const target=m.wrong.length?m.wrong[0]:m.ids.find(i=>!state.done.includes(i));
const prereq=m.prerequisiteNames.length?m.prerequisiteNames.join("、"):"无";
const status=m.complete?"已完成":m.done?"进行中":m.ready?"可以开始":"建议先修";
const rows=m.ids.map(id=>{
const done=state.done.includes(id),answer=state.answers[id],wrong=Number.isInteger(answer)&&answer!==lessons[id].answer;
return '<div class="v56-lesson-row"><span class="v56-dot '+(done?"done":"")+'"></span><span>'+esc(lessons[id].title)+'</span><span class="v56-tag">'+(wrong?"待复习":done?"完成":answer!==undefined?"已作答":"未开始")+'</span><button onclick="show('+id+')">打开</button></div>';
}).join("");
return '<section class="v56-module-card"><div class="v56-module-head"><h3>'+esc(m.name)+'</h3><span class="v56-tag '+(m.complete?"active":"")+'">'+status+'</span></div><p>'+esc(m.purpose)+'</p><div class="v56-module-meta">'+m.done+'/4 课程完成 · '+(m.accuracy===null?"尚无测验记录":"测验正确率 "+m.accuracy+"%")+'</div><div class="progress"><i style="width:'+(m.done/4*100)+'%"></i></div><div class="v56-module-lessons">'+rows+'</div><div class="v56-prereq">建议先修：'+esc(prereq)+'。这是学习建议，不是强制解锁条件。</div>'+(target!==undefined?'<button style="margin-top:10px" onclick="show('+target+')">'+(m.wrong.length?"针对性复习":"继续本模块")+'</button>':'')+'</section>';
}).join("");
el("main").innerHTML='<div class="eyebrow">GUIDED LEARNING PATH · V5.6</div><h1>自适应学习路径</h1><p class="lead">把 28 节基础课程组织成一张可理解、可调整的学习地图。模块之间给出建议先修关系，但不锁定课程；你仍可以按兴趣自由探索。</p><div class="v56-path-hero"><section class="v56-path-callout"><div class="eyebrow">RECOMMENDED NEXT STEP</div><h2>'+esc(title)+'</h2><p>'+esc(model.reason)+'</p><div class="v56-hero-resume"><button class="primary" onclick="'+action+'">'+(next===null?"进入19节进阶课程":"继续学习 →")+'</button><button onclick="learningDashboard()">查看学习仪表盘</button></div></section><aside class="v56-path-summary"><div class="eyebrow">YOUR PROGRESS</div><h2>'+model.completed+' / '+model.total+'</h2><p>已标记完成的基础课程</p><div class="progress"><i style="width:'+(model.completed/model.total*100)+'%"></i></div><p>已作答测验正确率：'+(model.overallAccuracy===null?"尚无记录":model.overallAccuracy+"%")+'</p><p>正确率仅统计已作答题目，不把未作答视为错误。</p></aside></div><div class="v55-section-head"><div><h2>七大知识模块</h2><p>每个模块包含四节课程。完成情况、测验表现与建议先修关系分别呈现。</p></div></div><div class="v56-module-grid">'+cards+'</div><div class="panel"><h2>建议的单课学习节奏 · 30 分钟</h2><div class="v56-study-flow"><div><b>01 · 理解概念</b><span>8 分钟：先用自己的话解释问题</span></div><div><b>02 · 重建论证</b><span>8 分钟：拆分前提、推理和结论</span></div><div><b>03 · 寻找反例</b><span>7 分钟：检验适用边界与反方观点</span></div><div><b>04 · 主动回忆</b><span>7 分钟：合上课程总结并完成测验</span></div></div></div><div class="flex"><button onclick="review()">今日复习</button><button onclick="flashcards()">概念闪卡</button><button onclick="positionJournal()">观点演化档案</button><button onclick="home()">返回工作区</button></div>';
current=-1;refreshView();
};
})();