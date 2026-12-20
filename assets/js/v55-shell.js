(function () {
  "use strict";
  const workspaces = [
    { id:"learning", icon:"✦", title:"学习中心", desc:"课程、复习与学习路径。循序建立概念基础，而不是只浏览知识点。", tools:[
      ["开始基础课程","showBase","从第一节基础课开始"],["进阶课程","advancedHome","进入进阶课程体系"],["学习仪表盘","learningDashboard","检查学习进度"],["自适应学习路径","learningPath","规划下一步学习"],["概念闪卡","flashcards","主动回忆关键概念"],["专注学习","focusStudio","开始一段专注学习"],["复习中心","review","检查到期复习"],["深度学习复盘","deepStudyOverview","检验理解与迁移"]
    ]},
    { id:"concepts", icon:"◇", title:"概念与知识", desc:"理解概念之间的联系、哲学家的分歧和思想史的发展。", tools:[
      ["中英文术语","glossary","检索哲学术语"],["知识图谱","knowledgeMap","查看课程与概念连接"],["概念关系探索","conceptExplorer","探索概念关联"],["哲学家关系图","philosopherMap","查看思想影响与分歧"],["哲学史时间线","historyTimeline","追踪思想史发展"],["哲学家比较","thinkerCompare41","比较哲学家的立场"],["经典原著精读","classicsRoom","进入经典阅读"],["科学与哲学","sciencePhilosophyLab","探索跨学科问题"]
    ]},
    { id:"logic", icon:"∴", title:"论证与逻辑", desc:"把直觉变成明确的前提、结论和可检验结构。", tools:[
      ["命题逻辑验证","logicLab32","真值表与反例"],["谓词逻辑实验室","predicateLab34","量词与关系"],["自然语言形式化","formalizationStudio35","拆解自然语言论证"],["逻辑证明树","proofStudio35","逐步构建形式证明"],["模态逻辑","modalLab33","可能世界与必然性"],["公式等价性","equivalence33","检查逻辑等价"],["论证压力测试","argumentStressTest31","追踪前提依赖"],["论证质量审查","argumentAudit42","审查隐藏前提与反例"]
    ]},
    { id:"research", icon:"⌕", title:"研究工作台", desc:"将问题、文献、证据和论证组织成可持续推进的研究项目。", tools:[
      ["综合研究档案","researchHub43","汇总研究项目与材料"],["研究工作台","researchStudio","组织研究问题"],["研究项目","researchProject30","管理研究项目"],["研究资料库","sourceLibrary","管理来源与证据"],["论文精读器","paperReader29","逐段分析论文"],["经典原文研读","classic25","分析经典文本"],["原文精读分析","closeReading","重建作者论证"],["综合写作","synthesisStudio","形成研究文章"]
    ]},
    { id:"observatory", icon:"✧", title:"思想观察站", desc:"导入新思想、审查论证、记录讨论，并由你决定是否纳入个人思想档案。", tools:[["思想收集箱","ideaObservatory","管理新观点与待讨论材料"],["研究项目（新版）","ideaWorkspace","组织长期研究问题"],["苏格拉底研究室","ideaStudio","开展结构化研究讨论"],["知识探索器","ideaExplorer","探索个人观点关系"],["研究知识网络","ideaNetwork","浏览项目、论证与证据图谱"],["研究空白","ideaGaps","检查证据缺口与冲突线索"],["研究报告","ideaReport","整理项目与导出 Markdown"],["Wolfram Talk 试点","ideaObservatory","研究计算宇宙与自由意志"]] },
    { id:"dialogue", icon:"↔", title:"对话与思想实验", desc:"通过反方观点、交叉质询和思想实验检验自己的直觉。", tools:[
      ["哲学辩论模拟","debateArena53","多立场辩论"],["苏格拉底辩论室","debateRoom","提出问题与回应"],["辩论工作室","debateStudio42","结构化思想交锋"],["苏格拉底式导师","socraticTutor","通过追问检验观点"],["交互式思想实验","thoughtLab","调整条件观察直觉变化"],["思想实验室","thoughtExperiments41","探索经典思想实验"],["哲学实验室","experimentStudio","运行专题实验"],["论证推演台","argumentSimulator","改变前提观察推论"]
    ]},
    { id:"profile", icon:"◎", title:"个人思想档案", desc:"记录观点、证据、反例与修正，形成长期的个人思想演化史。", tools:[
      ["观点演化档案","positionJournal","记录观点与信心"],["观点历史","viewpointHistory41","回顾观点变化"],["个人观点图谱","viewpointGraph29","连接自己的主张与证据"],["信念网络","beliefLab49","检查信念之间的关系"],["长期导师","localMentor51","持续整理研究问题"],["哲学 Lab 工作台","philosophyOS52","进入综合工作空间"],["研究资料归档","researchHub43","整理已有研究材料"],["导出与备份","backup","导出本地学习数据"]
    ]}
  ];
  const actions = {
    ideaReport:function(){window.ideaResearchOpen?.("report");},
    ideaGaps:function(){window.ideaResearchOpen?.("gaps");},
    ideaWorkspace:function(){window.ideaResearchOpen?.("workspace");},
    ideaStudio:function(){window.ideaResearchOpen?.("studio");},
    ideaExplorer:function(){window.ideaResearchOpen?.("explorer");},
    ideaNetwork:function(){window.ideaResearchOpen?.("network");},
    ideaObservatory:function(){if(typeof window.ideaObservatoryHome==="function")window.ideaObservatoryHome();},
    showBase:function(){if(typeof window.show==="function")window.show(0);},
    advancedHome:function(){window.advancedHome();},learningDashboard:function(){window.learningDashboard();},
    learningPath:function(){window.learningPathV56();},flashcards:function(){window.flashcards();},
    focusStudio:function(){window.focusStudio();},review:function(){window.review();},
    deepStudyOverview:function(){window.deepStudyOverview();},glossary:function(){window.glossary();},
    knowledgeMap:function(){window.knowledgeMap();},conceptExplorer:function(){window.conceptExplorer();},
    philosopherMap:function(){window.philosopherMap();},historyTimeline:function(){window.historyTimeline();},
    thinkerCompare41:function(){window.thinkerCompare41();},classicsRoom:function(){window.classicsRoom();},
    sciencePhilosophyLab:function(){window.sciencePhilosophyLab();},logicLab32:function(){window.logicLab32();},
    predicateLab34:function(){window.predicateLab34();},formalizationStudio35:function(){window.formalizationStudio35();},
    proofStudio35:function(){window.proofStudio35();},modalLab33:function(){window.modalLab33();},
    equivalence33:function(){window.equivalence33();},argumentStressTest31:function(){window.argumentStressTest31();},
    argumentAudit42:function(){window.argumentAudit42();},researchHub43:function(){window.researchHub43();},
    researchStudio:function(){window.researchStudio();},researchProject30:function(){window.researchProject30();},
    sourceLibrary:function(){window.sourceLibrary();},paperReader29:function(){window.paperReader29();},
    classic25:function(){window.classic25();},closeReading:function(){window.closeReading();},
    synthesisStudio:function(){window.synthesisStudio();},debateArena53:function(){window.debateArena53();},
    debateRoom:function(){window.debateRoom();},debateStudio42:function(){window.debateStudio42();},
    socraticTutor:function(){window.socraticTutor();},thoughtLab:function(){window.thoughtLab();},
    thoughtExperiments41:function(){window.thoughtExperiments41();},experimentStudio:function(){window.experimentStudio();},
    argumentSimulator:function(){window.argumentSimulator();},positionJournal:function(){window.positionJournal();},
    viewpointHistory41:function(){window.viewpointHistory41();},viewpointGraph29:function(){window.viewpointGraph29();},
    beliefLab49:function(){window.beliefLab49();},localMentor51:function(){window.localMentor51();},
    philosophyOS52:function(){window.philosophyOS52();},
    backup:function(){if(typeof window.backup==="function")window.backup();}
  };
  function metricData(){
    try{const s=JSON.parse(localStorage.getItem("philosophy-course-v1")||"{}");return {base:Array.isArray(s.done)?s.done.length:0,advanced:Object.values(s.advanced||{}).filter(function(x){return x&&x.done;}).length};}
    catch(e){return {base:0,advanced:0};}
  }
  function renderHome(){
    document.body.classList.add("v55-home");
    const header=document.querySelector("body>header");
    if(header)header.innerHTML='<button type="button" id="menu" class="v55-menu" onclick="document.querySelector(\'aside\').classList.toggle(\'open\')">☰ 目录</button><div class="v55-brand"><span class="v55-mark">P</span><div><strong>Philosophy Lab</strong><small>PERSONAL PHILOSOPHY LEARNING & RESEARCH</small></div></div><span class="spacer"></span><div class="v55-header-actions"><button onclick="home()">总览</button><button onclick="learningPathV56()">学习路径</button><button onclick="advancedHome()">进阶课程</button><button onclick="glossary()">术语索引</button><button onclick="v55LegacyHome()">旧版功能目录</button></div>';
    const m=metricData();
    const done=typeof state!=="undefined"&&Array.isArray(state.done)?state.done:[];
    const last=typeof state!=="undefined"&&Number.isInteger(state.last)&&state.last>=0&&state.last<28?state.last:0;
    const next=Array.from({length:28},(_,i)=>i).find(i=>!done.includes(i));
    const resume=next===undefined?last:(!done.includes(last)?last:next);
    const resumeLabel=done.length>=28?"回顾课程":(done.length?"继续第 "+(resume+1)+" 课":"开始第一课");
    const cards=workspaces.map(function(w){
      const tools=w.tools.map(function(t){return '<button class="v55-tool" data-search="'+(t[0]+" "+t[2]).toLowerCase()+'" onclick="v55Open(\''+t[1]+'\')">'+t[0]+'</button>';}).join("");
      return '<section class="v55-workspace" data-workspace="'+w.id+'"><div class="v55-workspace-top"><span class="v55-workspace-icon">'+w.icon+'</span><h3>'+w.title+'</h3></div><p>'+w.desc+'</p><div class="v55-tools">'+tools+'</div></section>';
    }).join("");
    const main=document.getElementById("main");if(!main)return;
    main.innerHTML='<div class="v55-hero"><section class="v55-hero-copy"><div class="v55-kicker">A SPACE FOR THINKING, NOT JUST LEARNING</div><h1>用哲学理解世界，<br>也重新审视自己的观点。</h1><p>从概念学习、逻辑分析到独立研究。让每一个观点都有清晰的前提、可靠的证据，以及接受反驳的空间。</p><div class="v55-hero-cta"><button class="primary" onclick="show('+resume+')">'+resumeLabel+' →</button><button onclick="learningPathV56()">查看学习路径</button><button onclick="v55Open(\'socraticTutor\')">进入苏格拉底导师</button></div></section><aside class="v55-hero-side"><div><div class="v55-kicker">YOUR LEARNING SPACE</div><h3>学习概况</h3><p class="muted">进度保存在当前浏览器中。</p></div><div class="v55-metrics"><div class="v55-metric"><strong>47</strong><span>基础与进阶课程</span></div><div class="v55-metric"><strong>06</strong><span>核心工作区</span></div><div class="v55-metric"><strong>'+m.base+'/28</strong><span>基础课程已完成</span></div><div class="v55-metric"><strong>'+m.advanced+'/19</strong><span>进阶课程已完成</span></div></div></aside></div><div class="v55-section-head"><div><h2>工作区</h2><p>按学习目标组织现有功能，原有工具和课程均予以保留。</p></div></div><div class="v55-search"><input id="v55-search" type="search" placeholder="搜索课程、术语或工具，例如：意识、贝叶斯、论证…" oninput="v55Filter(this.value)"></div><div id="v55-course-results" class="v55-course-results" hidden></div><div class="v55-workspaces">'+cards+'</div><div id="v55-empty" class="v55-empty">没有找到匹配的课程或工具。试试其他关键词。</div><div class="v55-section-head"><div><h2>常用入口</h2><p>从学习、复习和研究中快速开始。</p></div></div><div class="v55-quick"><button onclick="review()"><b>复习中心</b><span>回顾待复习概念与课程测验</span></button><button onclick="researchHub43()"><b>研究档案</b><span>继续整理研究问题、论证和资料</span></button><button onclick="backup()"><b>备份学习数据</b><span>导出当前浏览器中的个人记录</span></button></div><div class="v55-footer"><span>PHILOSOPHY LAB · V5.6</span><span>独立思考 · 清晰论证 · 持续修正</span><span>本地数据不会自动跨设备同步</span></div>';
    document.title="Philosophy Lab V5.6 · 个人哲学研究系统";
  }
  window.v55Open=function(key){const fn=actions[key];if(typeof fn!=="function"){console.warn("Unknown Philosophy Lab action:",key);return;}document.body.classList.remove("v55-home");fn();};
  window.v55Filter=function(query){
    const q=String(query||"").trim().toLowerCase();
    let shown=0;
    document.querySelectorAll(".v55-workspace").forEach(function(card){
      let n=0;
      card.querySelectorAll(".v55-tool").forEach(function(tool){
        const match=!q||tool.dataset.search.indexOf(q)>=0||card.querySelector("h3").innerText.toLowerCase().indexOf(q)>=0;
        tool.hidden=!match;
        if(match)n++;
      });
      card.hidden=n===0;
      if(n)shown++;
    });
    const box=document.getElementById("v55-course-results");
    const hits=[];
    if(q&&typeof lessons!=="undefined"){
      const seen={};
      lessons.forEach(function(lesson,index){
        const hay=[lesson.title,lesson.question,lesson.body,lesson.case,lesson.counter,(lesson.terms||[]).join(" "),lesson.reading||""].join(" ").toLowerCase();
        if(hay.indexOf(q)>=0){seen[index]=true;hits.push({index:index,title:lesson.title,note:"第 "+(index+1)+" 课 · "+(typeof modules!=="undefined"?modules[Math.floor(index/4)]:"基础课程")});}
      });
      if(typeof termInfo!=="undefined"){
        Object.keys(termInfo).forEach(function(term){
          const info=termInfo[term]||[];
          const hay=(term+" "+info.join(" ")).toLowerCase();
          if(hay.indexOf(q)<0)return;
          lessons.forEach(function(lesson,index){
            if(seen[index]||(lesson.terms||[]).indexOf(term)<0)return;
            seen[index]=true;
            hits.push({index:index,title:lesson.title,note:"术语 · "+term});
          });
        });
      }
    }
    if(box){
      if(!q||!hits.length){box.hidden=true;box.innerHTML="";}
      else{
        box.hidden=false;
        box.innerHTML='<p class="muted">找到 '+hits.length+' 节相关课程</p>'+hits.slice(0,8).map(function(hit){
          return '<button type="button" class="v55-course-hit" onclick="show('+hit.index+')"><b>'+hit.title+'</b><small>'+hit.note+'</small></button>';
        }).join("");
      }
    }
    const empty=document.getElementById("v55-empty");
    if(empty)empty.style.display=(shown||hits.length)?"none":"block";
  };
  window.v55LegacyHome=function(){document.body.classList.remove("v55-home");if(typeof window.v55LegacyHomeFn==="function")window.v55LegacyHomeFn();};
  window.v55LegacyHomeFn=window.home;
  window.home=renderHome;
  if(typeof refreshView==="function"){
    const baseRefresh=refreshView;
    window.refreshView=function(){document.body.classList.remove("v55-home");baseRefresh();};
    refreshView=window.refreshView;
  }
  renderHome();
})();