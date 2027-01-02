
(function(){
  var pages=["home","work","running","lego","music","built"];
  var accents={red:"var(--red)",blue:"var(--blue)",yellow:"var(--yellow)",green:"var(--green)",track:"var(--track)"};
  function show(){
    var id=(location.hash||"#home").slice(1);
    if(pages.indexOf(id)<0) id="home";
    pages.forEach(function(p){
      var el=document.getElementById(p);
      var on=p===id;
      el.classList.toggle("active",on);
      if(on){
        var a=accents[el.dataset.accent]||accents.blue;
        el.style.setProperty("--accent","var(--brand)");
      }
    });
    document.querySelectorAll("nav a").forEach(function(a){
      if(a.getAttribute("href")==="#"+id) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
    });
    window.scrollTo(0,0);
  }
  window.addEventListener("hashchange",show);
  show();

  /* ===== Career journey, from Alexis's resume ===== */
  var LB="Limited Brands", Q="Qualtrics";
  var J=[
    {id:"usu",kind:"edu",start:"2010-05",org:"Utah State University",title:"B.S. in Psychology, minor in Human Resource Management",place:"Logan, Utah",pts:["Worked 20–30 hours a week in restaurants while going to school."]},
    {id:"lb-intern",kind:"lb",start:"2013-01",end:"2014-06",org:LB,title:"HR Intern (University Recruiting, HR Generalist, Compensation rotations)",place:"Columbus, Ohio",pts:["Coordinated onboarding and events for 167 summer interns, then built and analyzed their performance evaluations and engagement survey.","Evaluated pay for seasonal distribution center employees and recommended against an increase, saving about $750K with no added attrition."]},
    {id:"osu",kind:"edu",start:"2014-05",org:"The Ohio State University",title:"Master of Human Resource Management",place:"Columbus, Ohio",pts:["Graduate teaching assistant in business ethics and business writing, 20–30 hours a week.","First place, Fisher Professional Services consulting case competition."]},
    {id:"lb-spec",kind:"lb",start:"2014-06",end:"2015-06",org:LB,title:"Executive Compensation Analyst",place:"Columbus, Ohio",pts:["Calculated and processed biannual incentive payouts for 2,500 associates, about $200M each cycle, with monthly projections to Finance.","Administered the company equity plan, including ISOs, NSOs, RSUs, and PSUs.","Built competitive salary structures within the company's financial constraints, using national benchmarking surveys."]},
    {id:"q1",kind:"q",start:"2015-06",end:"2016-04",org:Q,title:"Compensation Analyst",place:"Provo, Utah",pts:["Joined as a founding member of the People team and launched the first Qualtrics employee engagement survey.","Designed the company's first compensation structure and its performance, promotion, and equity processes, rewarding about $75M a year.","Led the semi-annual promotion cycle for all non-sales employees, about $10M a year.","Ran equity calibration with the executive team for all senior leaders ($60M) and facilitated performance calibration with senior leaders and executives."]},
    {id:"q2",kind:"q",start:"2016-04",end:"2017-10",org:Q,title:"Senior Compensation Analyst",place:"Provo, Utah",pts:["Implemented Workday in 2016, owning performance, promotion, compensation, and people data."]},
    {id:"q4",kind:"q",start:"2017-10",end:"2019-05",org:Q,title:"Principal Analyst, People Operations",place:"Provo, Utah",pts:["Launched an updated employee engagement program focused on measuring manager effectiveness.","Showed the link between the top 10% of managers and the highest-performing teams."]},
    {id:"q5",kind:"q",start:"2019-05",end:"2021-04",org:Q,title:"Associate Manager, People Analytics",place:"Provo, Utah",pts:["Built a people analytics team, including data scientists and analytics engineers.","Moved people reporting from spreadsheets into a data warehouse, standardizing reporting across the company."]},
    {id:"q6",kind:"q",start:"2021-04",end:"2023-10",org:Q,title:"Manager, People Analytics & Systems",place:"Provo, Utah",pts:["Implemented SuccessFactors in 9 months, moving 5,000 employees out of SAP into the Qualtrics instance to prepare for the IPO.","Built a listening program spanning the whole employee journey, from candidate experience to exit."]},
    {id:"q7",kind:"q",start:"2023-10",org:Q,title:"Global Head, People Service Delivery & Insights",place:"Provo, Utah",pts:["Lead a 30-person global team spanning People Operations, the Shared Service Center, People Analytics, People Systems, Workforce Planning, Data Architecture, and Employee Listening.","Build and deliver board-level people insights, and designed the QBR and MBR reporting structure that sets the People team's operating cadence with the executive team.","Project-managed the People track of a 3,500-employee acquisition, bringing acquired employees' data onto our HRIS in 3 months and supporting legal entity migrations.","Built the business case for a global Shared Service Center with hubs in Mexico City and Kraków. Year one: time to first response fell from 29 to 7 hours and time to resolution from 149 to 20 hours across 18,700+ requests, at 4.52/5 CSAT.","Launched the ServiceNow Assist AI agent on 335 new, validated knowledge articles and retired the legacy knowledge base, so AI answers come from one reviewed source of truth.","Launched a people data warehouse with Data Engineering, enabling statistical models and predictive insights for executive decisions.","Own audit outcomes for all people data as the People partner to Internal Audit on SOX and compliance controls.","The team won the company culture award two years running and was a finalist the third."]}
  ];
  /* Key projects per role, from Alexis's career inventory: [title, summary, impact] */
  var PROJ={
    q7:[
      ["Press Ganey Forsta integration","Led the People workstream through a 12-month integration, from pre-close planning through close to organization integration and alignment: Qualtrics systems, HR support, benefits, and legal entity transfers in six countries.","3,500 employees · 18 countries"],
      ["Hourly and pay-frequency conversion","Senior sponsor and decision maker, with employment counsel, for moving US salaried non-exempt employees to hourly pay. My team led the system build, communications, and manager training.","About 200 employees · live Dec 2026"],
      ["Raising trust to raise engagement","My team found trust in senior leadership was the biggest driver of engagement, then partnered with L&D, the brand team, and executives to build it.","Drove a 25-point increase in engagement"],
      ["SuccessFactors recovery","Led the recovery program that made SuccessFactors work, then delivered Position Management and moved analytics onto Crunchr.","Payroll errors under 0.1%"]
    ],
    q6:[
      ["Equity Scorecard and automation","Gave HRBPs real-time ratings views and automated transfer notifications to Payroll, Equity, and IT.","Real-time, not quarterly"],
      ["One attrition standard","Set a single company-wide definition for attrition: regretted, neutral, or non-regretted, and voluntary or involuntary.","One source of truth"],
      ["Return-to-office analysis","Built an office-proximity analysis combined with performance and quota data to inform return-to-office decisions.","Informed RTO policy"]
    ],
    q5:[
      ["Diversity Big Bet","Built monthly diversity reports for every leader and led trainings on casting a wider hiring net. You don't get done what you don't measure.","Monthly reports for every leader"],
      ["Executive attrition reporting","Created the monthly attrition summary for Qualtrics and SAP leadership, with exit-survey themes and risk by region and function.","Monthly to Qualtrics & SAP leaders"],
      ["Listening through COVID","Stood up return-to-work pulses and weekly continuous-listening dashboards for leaders.","Weekly read on employees"]
    ],
    q4:[
      ["Promotion equity check","Ran promotion committees by track and level within budget, with an equity review of every outcome.","Every cycle within budget"],
      ["Performance and comp planning tools","Launched the ratings tool, calibration, and the compensation planning tool for merit.","Spreadsheets to one tool"],
      ["Titles and promotion guidelines","Led a company-wide title clean-up and tightened promotion timing guidelines with the executive sponsor.","Company-wide"]
    ],
    q2:[
      ["Promotion process build-out","Built the formal promotion process: packets, committees by track and level, and Promotion 360.","Levels 3 to 7, in half steps"],
      ["Turnover reporting","Created monthly turnover reporting for Finance and the executive staff, and redesigned exit surveys and interviews.","Monthly to executives"],
      ["Pay scales and levels","Cleaned up pay scales and levels and set clear rules for moving between them.","Company-wide"]
    ],
    q1:[
      ["First Development 360","Launched the first company-wide Development 360.","Every employee"],
      ["EMEA pay realignment","Built three new EMEA pay levels with Finance, plus relocation, language premiums, and promotion criteria.","3 new pay levels"],
      ["Commissions training","Produced commissions training videos for sales, reviewed with Finance and Accounting.","5 videos"]
    ]
  };
  var NOW=(function(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")})(new Date());
  function mi(s){var p=s.split("-");return +p[0]*12+(+p[1]-1)}
  var MONS=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  function ymLong(s){var p=s.split("-");return MONS[+p[1]-1]+" "+p[0]}
  function dur(a,b){var n=mi(b)-mi(a),y=Math.floor(n/12),m=n%12;return [y?y+(y>1?" yrs":" yr"):"",m?m+(m>1?" mos":" mo"):""].filter(Boolean).join(" ")||"Under a month"}
  var T0=mi("2010-01"), T1=mi("2027-01");
  function pct(s){return ((mi(s)-T0)/(T1-T0)*100).toFixed(2)+"%"}
  var sel="q7";

  var bands=document.getElementById("jbands");
  [["lb",LB,"2013-01","2015-06"],["q",Q,"2015-06",NOW]].forEach(function(b){
    var d=document.createElement("div");d.className="jband "+b[0];d.textContent=b[1];
    d.style.left=pct(b[2]);d.style.width="calc("+pct(b[3])+" - "+pct(b[2])+")";bands.appendChild(d);
  });
  var years=document.getElementById("jyears");
  for(var y=2010;y<=2026;y+=2){var ys=document.createElement("span");ys.textContent=y;ys.style.left=pct(y+"-01");years.appendChild(ys)}
  var rail=document.getElementById("jrail"), list=document.getElementById("moments"), detail=document.getElementById("detail");
  J.forEach(function(m){
    var b=document.createElement("button");
    b.className="jdot"+(m.kind==="edu"?" edu":m.kind==="lb"?" lbdot":"");
    b.style.left=pct(m.start);b.type="button";b.dataset.id=m.id;
    b.setAttribute("aria-label",ymLong(m.start)+": "+m.title+", "+m.org);b.title=m.title;
    b.addEventListener("click",function(){pick(m.id)});
    (m.kind==="edu"?document.getElementById("jedu"):rail).appendChild(b);
  });
  var lastYear="";
  J.slice().reverse().forEach(function(m){
    var y=m.start.slice(0,4);
    if(y!==lastYear){lastYear=y;var ym_=document.createElement("li");ym_.className="yearmark";ym_.textContent=y;list.appendChild(ym_)}
    var li=document.createElement("li"), b=document.createElement("button");
    b.type="button";b.className="mbtn"+(m.kind==="edu"?" edu":"");b.dataset.id=m.id;
    b.innerHTML='<span class="mt">'+m.title+'</span><span class="mo">'+m.org+' · '+ymLong(m.start)+'</span>';
    b.addEventListener("click",function(){pick(m.id,true)});
    li.appendChild(b);list.appendChild(li);
  });
  function pick(id,fromList){
    sel=id;
    var i=J.findIndex(function(m){return m.id===id}), m=J[i];
    document.querySelectorAll(".jdot,.mbtn").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.id===id))});
    var prev=null;for(var k=i-1;k>=0;k--){if(J[k].org===m.org&&J[k].kind!=="edu"){prev=J[k];break}}
    var when=m.kind==="edu"
      ? '<span><b>Graduated '+ymLong(m.start)+'</b></span><span>'+m.place+'</span>'
      : '<span><b>'+ymLong(m.start)+' – '+(m.end?ymLong(m.end):"Present")+'</b></span><span>'+dur(m.start,m.end||NOW)+'</span><span>'+m.place+'</span>'+(prev?'<span>Promoted after '+dur(prev.start,m.start)+' as '+prev.title+'</span>':"");
    var org=m.org===LB?"Limited Brands · Victoria's Secret, Bath & Body Works, PINK":m.org;
    var pts=m.pts.length?'<ul>'+m.pts.map(function(p){return "<li>"+p+"</li>"}).join("")+'</ul>':"";
    var soon=!m.pts.length?'<p class="soon">Details for this role are coming next.</p>':"";
    var pj=PROJ[m.id]||[];
    var projs=pj.length?'<p class="projh">Key projects</p><div class="projs">'+pj.map(function(p){return '<div class="proj"><h3>'+p[0]+'</h3><p>'+p[1]+'</p><span class="pimp">'+p[2]+'</span></div>'}).join("")+'</div>':"";
    detail.innerHTML='<span class="org"><i class="'+(m.kind==="edu"?"edu":m.kind==="lb"?"lb":"")+'"></i>'+org+'</span><h2>'+m.title+'</h2><div class="when">'+when+'</div>'+pts+projs+soon+
      '<div class="nav"><button type="button" data-go="-1"'+(i===0?" disabled":"")+'>← Earlier</button><button type="button" data-go="1"'+(i===J.length-1?" disabled":"")+'>Later →</button></div>';
    detail.querySelectorAll("[data-go]").forEach(function(b){b.addEventListener("click",function(){pick(J[i+ +b.dataset.go].id)})});
    if(fromList&&window.matchMedia("(max-width:859px)").matches){detail.scrollIntoView({behavior:"smooth",block:"start"})}
  }
  pick(sel);
  document.querySelectorAll(".head[data-role]").forEach(function(h){h.addEventListener("click",function(){pick(h.dataset.role);detail.scrollIntoView({behavior:"smooth",block:"start"})})});
  (function(){
    var lane=document.getElementById("jhl"); if(!lane) return;
    var heads=[].slice.call(document.querySelectorAll(".head[data-role]"));
    heads.forEach(function(h,idx){
      var yrs=(h.querySelector(".hy").textContent.match(/\d{4}/g)||[]);
      if(!yrs.length) return;
      var start=yrs[0]==="2015"?"2015-06":yrs[0]+"-01";
      var end=(yrs[1]||yrs[0])+"-12";
      var title=h.querySelector("h3").textContent;
      var span=document.createElement("span"); span.className="jhl-span";
      span.style.left=pct(start); span.style.width="calc("+pct(end>NOW?NOW:end)+" - "+pct(start)+")";
      span.style.top=(4+ (idx%3)*9)+"px";
      lane.appendChild(span);
      var b=document.createElement("button"); b.type="button"; b.className="jhl-dot";
      b.style.left=pct(start); b.style.top=(idx%3)*9+"px";
      b.title=title+" ("+yrs.join("–")+")"; b.setAttribute("aria-label","Highlight: "+title+", "+yrs.join(" to "));
      b.addEventListener("click",function(){pick(h.dataset.role);heads.forEach(function(x){x.classList.toggle("lit",x===h)});detail.scrollIntoView({behavior:"smooth",block:"start"})});
      b.addEventListener("mouseenter",function(){h.classList.add("lit")}); b.addEventListener("mouseleave",function(){h.classList.remove("lit")});
      lane.appendChild(b);
    });
  })();


  /* Race history, from the Races tab of Alexis's running sheet: [name, date, miles, time] */
  var R=[
["Run SLC 5k","2023-02-04",3.1,"0:36:09"],["Run SLC 10k","2023-03-04",6.2,"1:08:14"],["Run SLC 15k","2023-04-08",9.3,"1:47:19"],["SLC Half","2023-04-22",13.1,"2:38:12"],["Drop 13 Half","2023-06-10",13.1,"2:16:15"],
["Run SLC 5k","2024-02-03",3.1,"0:29:26"],["Run SLC 10k","2024-03-02",6.2,"1:04:59"],["Run SLC 15k","2024-04-13",9.3,"1:34:32"],["SLC Half","2024-04-20",13.1,"2:19:04"],["PCT 5k","2024-06-01",3.1,"0:34:00"],["Drop 13 Half","2024-06-08",13.1,"2:06:37"],["PCT 10k","2024-07-13",6.2,"1:21:08"],["Deseret News Half","2024-07-24",13.1,"2:07:50"],["PCT Half","2024-08-03",13.1,"3:49:51"],["Cottonwood Marathon","2024-09-14",26.2,"5:21:09"],["Emigration Haunted Half","2024-10-19",13.1,"2:05:00"],["Turkey Trot","2024-11-28",3.1,"0:56:47"],
["Run SLC 5k","2025-02-01",3.1,"0:28:18"],["Winter 5k","2025-02-15",3.1,"0:37:02"],["Disney World Half","2025-02-23",13.1,"2:51:04"],["Run SLC 10k","2025-03-01",6.2,"0:57:45"],["Winter 10k","2025-03-01",6.2,"1:03:23"],["Winter 10 Miler","2025-03-15",10,"1:36:46"],["Winter Half","2025-04-05",13.1,"2:06:48"],["Run SLC 15k","2025-04-12",9.3,"1:25:56"],["Eggs Legs 5k","2025-04-19",3.1,"1:08:36"],["SLC Half","2025-04-26",13.1,"2:05:14"],["Ogden Half","2025-05-17",13.1,"1:59:18"],["PCT 5k","2025-06-07",3.1,"0:38:30"],["Drop 13 Half","2025-06-14",13.1,"1:47:06"],["PCT 10k","2025-07-12",6.2,"1:30:08"],["Deseret News Half","2025-07-24",13.1,"1:48:07"],["PCT Half","2025-08-02",13.6,"2:46:39"],["Disneyland Half","2025-09-07",13.1,"2:24:22"],["Revel Half","2025-09-13",13.1,"1:39:08"],["Emigration Haunted Half","2025-10-18",13.1,"1:41:11"],["Howl-oween 5k","2025-10-25",3.1,"0:32:32"],["Turkey Trot","2025-11-27",3.1,"0:45:00"],
["WDW 5k","2026-01-08",3.1,"0:29:06"],["WDW 10k","2026-01-09",6.2,"1:59:50"],["WDW Half","2026-01-10",13.1,"2:32:44"],["WDW Marathon","2026-01-11",26.2,"4:39:52"],["Run SLC 5k","2026-02-07",3.1,"0:23:37"],["Winter Series 5k","2026-02-14",3.1,"0:23:26"],["Winter Series 10k","2026-02-28",6.2,"0:53:25"],["Winter Series 10 Mile","2026-03-14",10,"1:22:23"],["Winter Series Half","2026-04-04",13.1,"1:48:37"],["Run SLC 15k","2026-04-11",9.3,"1:12:56"],["SLC Half","2026-04-25",13.1,"1:47:20"],["Run Vigor Half","2026-05-09",13.1,"1:32:45"],["Ogden Half","2026-05-16",13.1,"1:47:39"],["Girls on the Run","2026-05-30",3.1,"0:32:07"],["Round Valley Rambler","2026-06-13",13.1,"2:34:05"],["Jupiter Peak 25k","2026-07-18",16.5,"4:13:57"],["Deseret News Half","2026-07-24",13.1,"1:42:42"],["Mid Mountain 50k","2026-08-15",31.07,"7:58:14"],["St. George Marathon","2026-10-03",26.2,"4:39:20"]
  ];
  var NEXT=[["Jan '27","Walt Disney World 5k, 10k, half, and marathon"],["Apr '27","Springtime Surprise 5k, 10k, and 10 miler"],["May '27","Brooklyn Half"],["Jun '27","Drop 13 Half"],["Jul '27","Deseret News Marathon"]];
  function sec(t){var p=t.split(":").map(Number);return p[0]*3600+p[1]*60+p[2]}
  function fmt(s){s=Math.round(s);var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+":"+String(m).padStart(2,"0"):m)+":"+String(x).padStart(2,"0")}
  function pace(r){return fmt(sec(r[3])/r[2])}
  var MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  function d(s){var p=s.split("-");return MON[+p[1]-1]+" "+(+p[2])}
  var tip=document.getElementById("race-tip");
  function attachTip(el,host,txt){
    function on(){tip.textContent=txt;tip.hidden=false;var hr=host.getBoundingClientRect(),er=el.getBoundingClientRect();tip.style.top=Math.max(4,er.top-hr.top-10)+"px";tip.style.left=Math.max(8,Math.min(er.left-hr.left,hr.width-tip.offsetWidth-8))+"px"}
    function off(){tip.hidden=true}
    el.addEventListener("mouseenter",on);el.addEventListener("focus",on);el.addEventListener("mouseleave",off);el.addEventListener("blur",off);
  }

  /* Small multiples: same course each year */
  var host=document.getElementById("multiples"), fig=host.parentNode;
  ["Run SLC 5k","Run SLC 15k","SLC Half"].forEach(function(name){
    var rs=R.filter(function(r){return r[0]===name});
    var mx=Math.max.apply(null,rs.map(function(r){return sec(r[3])}));
    var first=sec(rs[0][3]), last=sec(rs[rs.length-1][3]);
    var m=document.createElement("div");m.className="mini";
    m.innerHTML='<h4>'+name+'</h4><span class="delta">'+fmt(first-last)+' faster since 2023</span><div class="cols"></div><div class="yrs">'+rs.map(function(r){return "<span>"+r[1].slice(0,4)+"</span>"}).join("")+'</div>';
    var cols=m.querySelector(".cols");
    rs.forEach(function(r,i){
      var c=document.createElement("div");c.className="col"+(i===rs.length-1?" last":"");c.tabIndex=0;
      var lbl=r[1].slice(0,4)+": "+r[3].replace(/^0:/,"")+" ("+pace(r)+"/mi)";
      c.setAttribute("aria-label",name+", "+lbl);
      c.innerHTML='<span class="t">'+r[3].replace(/^0:/,"")+'</span><span class="b" style="height:calc((100% - 22px) * '+(sec(r[3])/mx).toFixed(4)+')"></span>';
      attachTip(c,fig,lbl);
      cols.appendChild(c);
    });
    host.appendChild(m);
  });

  /* Half marathon pace, from the "Half Improvements" tab: [race, year-month, net elevation ft, time] */
  var H=[["SLC Half","2023-04",411,"2:38:12"],["Drop 13 Half","2023-06",-3200,"2:16:15"],["SLC Half","2024-04",411,"2:19:04"],["Drop 13 Half","2024-06",-3200,"2:06:37"],["Deseret News Half","2024-07",-1656,"2:07:50"],["Emigration Haunted Half","2024-10",-1834,"2:05:00"],["Winter Half","2025-04",282,"2:06:48"],["SLC Half","2025-04",411,"2:05:14"],["Ogden Half","2025-05",-645,"1:59:18"],["Drop 13 Half","2025-06",-3200,"1:47:06"],["Deseret News Half","2025-07",-1656,"1:48:07"],["Revel Half","2025-09",-3200,"1:39:08"],["Emigration Haunted Half","2025-10",-1656,"1:41:11"],["Winter Series Half","2026-04",282,"1:48:37"],["SLC Half","2026-04",411,"1:47:20"],["Run Vigor Half","2026-05",-3200,"1:32:45"],["Ogden Half","2026-05",-645,"1:47:39"],["Deseret News Half","2026-07",-1656,"1:42:42"]];
  var hplot=document.getElementById("half-plot"), htip=document.getElementById("half-tip"), hfig=hplot.parentNode;
  function mon(s){var p=s.split("-");return (+p[0]-2023)*12+(+p[1]-1)}
  function ym(s){var p=s.split("-");return MON[+p[1]-1]+" "+p[0]}
  var NS="http://www.w3.org/2000/svg";
  function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
  function drawHalf(){
    var W=Math.max(300,hplot.clientWidth), Hh=280, m={l:44,r:16,t:22,b:28};
    var x0=0,x1=mon("2026-12"), y0=6.5*60, y1=12.5*60;
    function X(v){return m.l+(v-x0)/(x1-x0)*(W-m.l-m.r)}
    function Y(p){return m.t+(p-y0)/(y1-y0)*(Hh-m.t-m.b)}
    hplot.innerHTML="";
    var svg=el("svg",{viewBox:"0 0 "+W+" "+Hh,role:"img","aria-label":"Half marathon pace from 12:05 per mile in April 2023 to 7:05 per mile in May 2026"},hplot);
    var g=el("g",{"class":"grid"},svg), ax=el("g",{"class":"axis"},svg);
    for(var p=7;p<=12;p++){var yy=Y(p*60);el("line",{x1:m.l,x2:W-m.r,y1:yy,y2:yy},g);var t=el("text",{x:m.l-8,y:yy+4,"text-anchor":"end"},ax);t.textContent=p+":00"}
    [2023,2024,2025,2026].forEach(function(y){var t=el("text",{x:X((y-2023)*12+6),y:Hh-6,"text-anchor":"middle"},ax);t.textContent=y;if(y>2023)el("line",{x1:X((y-2023)*12),x2:X((y-2023)*12),y1:m.t,y2:Hh-m.b},g)});
    var pts=H.map(function(r,i){var same=H.filter(function(q,j){return j<i&&q[1]===r[1]}).length;return {r:r,x:X(mon(r[1])+.5)+same*9,y:Y(sec(r[3])/13.1)}});
    el("path",{"class":"trace",d:"M"+pts.map(function(p){return p.x.toFixed(1)+","+p.y.toFixed(1)}).join("L")},svg);
    pts.forEach(function(p,i){
      var r=p.r, down=r[2]<=-1000;
      var c=el("circle",{cx:p.x,cy:p.y,r:6,"class":"pt "+(down?"open":"solid"),tabindex:0,"aria-label":r[0]+", "+ym(r[1])+": "+r[3]+", "+fmt(sec(r[3])/13.1)+" per mile"},svg);
      var txt=r[0]+" · "+ym(r[1])+" — "+r[3]+" ("+fmt(sec(r[3])/13.1)+"/mi)";
      function on(){htip.textContent=txt;htip.hidden=false;var hr=hfig.getBoundingClientRect(),cr=c.getBoundingClientRect();htip.style.top=(cr.top-hr.top-40)+"px";htip.style.left=Math.max(8,Math.min(cr.left-hr.left-60,hr.width-htip.offsetWidth-8))+"px"}
      function off(){htip.hidden=true}
      c.addEventListener("mouseenter",on);c.addEventListener("focus",on);c.addEventListener("mouseleave",off);c.addEventListener("blur",off);
    });
    var a=pts[0], b=pts[15];
    var n1=el("text",{x:a.x+10,y:a.y+4,"class":"note"},svg);n1.textContent="First half · 12:05/mi";
    var n2=el("text",{x:b.x-10,y:b.y+20,"class":"note","text-anchor":"end"},svg);n2.textContent="PR · 7:05/mi";
  }
  drawHalf();
  var rz;window.addEventListener("resize",function(){clearTimeout(rz);rz=setTimeout(drawHalf,120)});
  document.querySelectorAll('nav a[href="#running"], .set[href="#running"]').forEach(function(a){a.addEventListener("click",function(){setTimeout(drawHalf,0)})});
  window.addEventListener("hashchange",function(){if(location.hash==="#running")drawHalf()});
  var htb=document.querySelector("#half-table tbody");
  H.forEach(function(r){var tr=document.createElement("tr");tr.innerHTML="<td>"+r[0]+"</td><td>"+ym(r[1])+"</td><td>"+r[2].toLocaleString()+"</td><td>"+r[3]+"</td><td>"+fmt(sec(r[3])/13.1)+"</td>";htb.appendChild(tr)});

  /* Race miles by year */
  var vol=document.getElementById("vol-bars"), years={};
  R.forEach(function(r){var y=r[1].slice(0,4);years[y]=years[y]||{n:0,mi:0};years[y].n++;years[y].mi+=r[2]});
  var vmax=Math.max.apply(null,Object.keys(years).map(function(y){return years[y].mi}));
  Object.keys(years).sort().forEach(function(y){
    var v=years[y], row=document.createElement("div");row.className="row";row.style.gridTemplateColumns="4ch 1fr 11ch";
    row.innerHTML='<span class="lab">'+y+'</span><span class="track"><span class="fill" style="width:'+(v.mi/vmax*100)+'%"></span></span><span class="v">'+v.mi.toFixed(1)+' mi</span>';
    row.setAttribute("aria-label",y+": "+v.n+" races, "+v.mi.toFixed(1)+" miles");
    row.title=v.n+" races";
    vol.appendChild(row);
  });

  /* Full history with PRs (fastest time at each distance) */
  var best={};
  R.forEach(function(r){var k=r[2];if([3.1,6.2,9.3,10,13.1,26.2].indexOf(k)<0)return;if(!best[k]||sec(r[3])<sec(best[k][3]))best[k]=r});
  var tb=document.querySelector("#hist-table tbody"), cur="";
  R.slice().reverse().forEach(function(r){
    var y=r[1].slice(0,4);
    if(y!==cur){cur=y;var yr=document.createElement("tr");yr.className="yr";yr.innerHTML='<td colspan="5">'+y+'</td>';tb.appendChild(yr)}
    var tr=document.createElement("tr");
    tr.innerHTML="<td>"+d(r[1])+"</td><td>"+r[0]+(best[r[2]]===r?'<span class="pr">PR</span>':"")+"</td><td>"+r[2]+"</td><td>"+r[3].replace(/^0:/,"")+"</td><td>"+pace(r)+"</td>";
    tb.appendChild(tr);
  });

  /* Upcoming */
  var nl=document.getElementById("next-list");
  NEXT.forEach(function(n,i){var li=document.createElement("li");li.innerHTML='<span class="qty">'+n[0]+'</span><span>'+n[1]+'</span>';nl.appendChild(li)});

  /* The 500 Greatest Albums list ([artist, album, year], index = rank - 1) */
  var ALB=[["Marvin Gaye","What's Going On",1971],["The Beach Boys","Pet Sounds",1966],["Joni Mitchell","Blue",1971],["Stevie Wonder","Songs in the Key of Life",1976],["The Beatles","Abbey Road",1969],["Nirvana","Nevermind",1991],["Fleetwood Mac","Rumours",1977],["Prince and the Revolution","Purple Rain",1984],["Bob Dylan","Blood on the Tracks",1975],["Lauryn Hill","The Miseducation of Lauryn Hill",1998],["The Beatles","Revolver",1966],["Michael Jackson","Thriller",1982],["Aretha Franklin","I Never Loved a Man the Way I Love You",1967],["The Rolling Stones","Exile on Main Street",1972],["Public Enemy","It Takes a Nation of Millions to Hold Us Back",1988],["The Clash","London Calling",1979],["Kanye West","My Beautiful Dark Twisted Fantasy",2010],["Bob Dylan","Highway 61 Revisited",1965],["Kendrick Lamar","To Pimp a Butterfly",2015],["Radiohead","Kid A",2000],["Bruce Springsteen","Born to Run",1975],["The Notorious B.I.G.","Ready to Die",1994],["The Velvet Underground","The Velvet Underground and Nico",1967],["The Beatles","Sgt. Pepper's Lonely Hearts Club Band",1967],["Carole King","Tapestry",1971],["Patti Smith","Horses",1975],["Wu-Tang Clan","Enter the Wu-Tang (36 Chambers)",1993],["D'Angelo","Voodoo",2000],["The Beatles","White Album",1968],["Jimi Hendrix","Are You Experienced",1967],["Miles Davis","Kind of Blue",1959],["Beyoncé","Lemonade",2016],["Amy Winehouse","Back to Black",2006],["Stevie Wonder","Innervisions",1973],["The Beatles","Rubber Soul",1965],["Michael Jackson","Off the Wall",1979],["Dr. Dre","The Chronic",1992],["Bob Dylan","Blonde on Blonde",1966],["Talking Heads","Remain in Light",1980],["David Bowie","The Rise and Fall of Ziggy Stardust and the Spiders From Mars",1972],["The Rolling Stones","Let It Bleed",1969],["Radiohead","OK Computer",1997],["A Tribe Called Quest","The Low End Theory",1991],["Nas","Illmatic",1994],["Prince","Sign O' the Times",1987],["Paul Simon","Graceland",1986],["Ramones","Ramones",1976],["Bob Marley and the Wailers","Legend",1984],["OutKast","Aquemini",1998],["Jay-Z","The Blueprint",2001],["Chuck Berry","The Great Twenty-Eight",1982],["David Bowie","Station to Station",1976],["Jimi Hendrix","Electric Ladyland",1968],["James Brown","Star Time",1991],["Pink Floyd","The Dark Side of the Moon",1973],["Liz Phair","Exile in Guyville",1993],["The Band","The Band",1969],["Led Zeppelin","Led Zeppelin IV",1971],["Stevie Wonder","Talking Book",1972],["Van Morrison","Astral Weeks",1968],["Eric B. and Rakim","Paid in Full",1987],["Guns N' Roses","Appetite for Destruction",1987],["Steely Dan","Aja",1977],["OutKast","Stankonia",2000],["James Brown","Live at the Apollo",1963],["John Coltrane","A Love Supreme",1965],["Jay-Z","Reasonable Doubt",1996],["Kate Bush","Hounds of Love",1985],["Alanis Morissette","Jagged Little Pill",1995],["N.W.A","Straight Outta Compton",1988],["Bob Marley and the Wailers","Exodus",1977],["Neil Young","Harvest",1972],["My Bloody Valentine","Loveless",1991],["Kanye West","The College Dropout",2004],["Aretha Franklin","Lady Soul",1968],["Curtis Mayfield","Superfly",1972],["The Who","Who's Next",1971],["Elvis Presley","The Sun Sessions",1976],["Frank Ocean","Blond",2016],["The Sex Pistols","Never Mind the Bollocks Here's the Sex Pistols",1977],["Beyoncé","Beyoncé",2013],["Sly and the Family Stone","There's a Riot Goin' On",1971],["Dusty Springfield","Dusty in Memphis",1969],["AC/DC","Back in Black",1980],["John Lennon","Plastic Ono Band",1970],["The Doors","The Doors",1967],["Miles Davis","Bitches Brew",1970],["David Bowie","Hunky Dory",1971],["Erykah Badu","Baduizm",1997],["Neil Young","After the Gold Rush",1970],["Bruce Springsteen","Darkness on the Edge of Town",1978],["The Jimi Hendrix Experience","Axis: Bold as Love",1967],["Missy \"Misdemeanor\" Elliott","Supa Dupa Fly",1997],["The Stooges","Fun House",1970],["Drake","Take Care",2011],["R.E.M.","Automatic for the People",1992],["Metallica","Master of Puppets",1986],["Lucinda Williams","Car Wheels on a Gravel Road",1998],["Taylor Swift","Red",2012],["The Band","Music From Big Pink",1968],["Led Zeppelin","Led Zeppelin",1969],["The Clash","The Clash",1977],["De La Soul","Three Feet High and Rising",1989],["The Rolling Stones","Sticky Fingers",1971],["The Allman Brothers","At Fillmore East",1971],["Hole","Live Through This",1994],["Television","Marquee Moon",1977],["Fiona Apple","When the Pawn...",1999],["Lou Reed","Transformer",1972],["Joni Mitchell","Court and Spark",1974],["Janet Jackson","Control",1986],["Elton John","Goodbye Yellow Brick Road",1973],["The Smiths","The Queen Is Dead",1986],["The Strokes","Is This It",2001],["Kendrick Lamar","good kid, m.A.A.d city",2012],["The Cure","Disintegration",1989],["Kanye West","Late Registration",2005],["The Eagles","Hotel California",1976],["Sly and the Family Stone","Stand!",1969],["Van Morrison","Moondance",1970],["Elvis Costello","This Year's Model",1978],["Nine Inch Nails","The Downward Spiral",1994],["Led Zeppelin","Led Zeppelin II",1969],["U2","Achtung Baby",1991],["Beastie Boys","Paul's Boutique",1989],["Mary J. Blige","My Life",1994],["Ray Charles","Modern Sounds in Country and Western Music",1962],["Queen","A Night at the Opera",1975],["Pink Floyd","The Wall",1979],["Prince","1999",1982],["Portishead","Dummy",1994],["Hank Williams","40 Greatest Hits",1978],["Joni Mitchell","Hejira",1976],["Fugees","The Score",1996],["U2","The Joshua Tree",1987],["Funkadelic","Maggot Brain",1971],["Adele","21",2011],["Madonna","The Immaculate Collection",1990],["Black Sabbath","Paranoid",1970],["Bob Marley and the Wailers","Catch a Fire",1973],["Pixies","Doolittle",1989],["Bruce Springsteen","Born in the U.S.A.",1984],["The Velvet Underground","The Velvet Underground",1969],["Led Zeppelin","Physical Graffiti",1975],["Eminem","The Marshall Mathers LP",2000],["Blondie","Parallel Lines",1978],["Jeff Buckley","Grace",1994],["Frank Ocean","Channel Orange",2012],["John Prine","John Prine",1971],["Bruce Springsteen","Nebraska",1982],["George Michael","Faith",1987],["The Pretenders","Pretenders",1980],["PJ Harvey","Rid of Me",1993],["Aretha Franklin","Amazing Grace",1972],["Jay-Z","The Black Album",2003],["The Replacements","Let It Be",1984],["Oasis","(What's the Story) Morning Glory?",1995],["Erykah Badu","Mama's Gun",2000],["The Police","Synchronicity",1983],["Pearl Jam","Ten",1991],["Crosby, Stills & Nash","Crosby, Stills & Nash",1969],["Pulp","Different Class",1995],["Various Artists","Saturday Night Fever",1977],["Johnny Cash","At Folsom Prison",1968],["R.E.M.","Murmur",1983],["Buddy Holly","20 Golden Greats",1978],["Depeche Mode","Violator",1990],["Steely Dan","Can't Buy a Thrill",1972],["Billy Joel","The Stranger",1977],["Cream","Disraeli Gears",1967],["Sonic Youth","Daydream Nation",1988],["Simon and Garfunkel","Bridge Over Troubled Water",1970],["Nirvana","In Utero",1993],["Jimmy Cliff and Various Artists","The Harder They Come: Original Soundtrack",1972],["Kendrick Lamar","DAMN.",2017],["Public Enemy","Fear of a Black Planet",1990],["Rod Stewart","Every Picture Tells a Story",1971],["Otis Redding","Otis Blue",1965],["Notorious B.I.G.","Life After Death",1997],["Love","Forever Changes",1967],["Bob Dylan","Bringing It All Back Home",1965],["James Taylor","Sweet Baby James",1970],["D'Angelo","Brown Sugar",1995],["Cyndi Lauper","She's So Unusual",1983],["The Rolling Stones","Beggars Banquet",1968],["Red Hot Chili Peppers","Blood Sugar Sex Magik",1991],["Ice Cube","AmeriKKKa's Most Wanted",1990],["T. Rex","Electric Warrior",1971],["Sleater-Kinney","Dig Me Out",1997],["The Who","Tommy",1969],["Etta James","At Last!",1961],["Beastie Boys","Licensed to Ill",1986],["Creedence Clearwater Revival","Willy and the Poor Boys",1969],["Michael Jackson","Bad",1987],["Leonard Cohen","Songs of Leonard Cohen",1967],["Robyn","Body Talk",2010],["The Beatles","Meet the Beatles!",1964],["The B-52's","The B-52's",1979],["Pavement","Slanted and Enchanted",1993],["Sade","Diamond Life",1984],["A Tribe Called Quest","Midnight Marauders",1993],["Björk","Homogenic",1997],["Nick Drake","Pink Moon",1979],["Kanye West","Graduation",2007],["Cat Stevens","Tea for the Tillerman",1970],["David Bowie","Low",1977],["Eagles","Eagles",1972],["Lil Wayne","Tha Carter III",2008],["Run-DMC","Raising Hell",1986],["Ray Charles","The Birth of Soul",1991],["Joy Division","Unknown Pleasures",1980],["Nina Simone","Wild Is the Wind",1966],["Fiona Apple","The Idler Wheel",2012],["Tom Petty","Wildflowers",1994],["Grateful Dead","American Beauty",1970],["Elliott Smith","Either/Or",1997],["Oasis","Definitely Maybe",1994],["TLC","CrazySexyCool",1994],["Raekwon","Only Built 4 Cuban Linx",1995],["Crosby, Stills, Nash, and Young","Déjà Vu",1970],["Rage Against the Machine","Rage Against the Machine",1992],["Madonna","Ray of Light",1998],["John Lennon","Imagine",1971],["Dixie Chicks","Fly",1999],["Wilco","Yankee Hotel Foxtrot",2001],["Derek and the Dominos","Layla and Other Assorted Love Songs",1970],["Little Richard","Here's Little Richard",1957],["De La Soul","De La Soul Is Dead",1991],["Patsy Cline","The Ultimate Collection",2000],["Rihanna","Anti",2016],["Tom Petty and the Heartbreakers","Damn the Torpedoes",1979],["John Coltrane","Giant Steps",1960],["Tori Amos","Little Earthquakes",1992],["Black Sabbath","Master of Reality",1971],["Metallica","Metallica (The Black Album)",1991],["Daft Punk","Discovery",2001],["Willie Nelson","Red Headed Stranger",1975],["Kraftwerk","Trans Europe Express",1977],["Boogie Down Productions","Criminal Minded",1987],["Sam Cooke","Live at the Harlem Square Club, 1963",1985],["Massive Attack","Blue Lines",1991],["The Velvet Underground","Loaded",1970],["The Zombies","Odessey and Oracle",1968],["Kanye West","808s & Heartbreak",2008],["Cocteau Twins","Heaven or Las Vegas",1990],["LL Cool J","Mama Said Knock You Out",1991],["Sade","Love Deluxe",1992],["Green Day","American Idiot",2004],["Whitney Houston","Whitney Houston",1985],["Buzzcocks","Singles Going Steady",1979],["Elton John","Honky Château",1972],["Devo","Q: Are We Not Men? A: We Are Devo!",1978],["Pink Floyd","The Piper at the Gates of Dawn",1967],["Herbie Hancock","Head Hunters",1973],["Bob Dylan","The Freewheelin' Bob Dylan",1963],["Tracy Chapman","Tracy Chapman",1988],["Dolly Parton","Coat of Many Colors",1971],["Joni Mitchell","The Hissing of Summer Lawns",1975],["Janis Joplin","Pearl",1971],["The Slits","Cut",1979],["Beastie Boys","Check Your Head",1992],["New Order","Power, Corruption & Lies",1983],["The Beatles","Hard Day's Night",1964],["Pink Floyd","Wish You Were Here",1975],["Pavement","Wowee Zowee",1995],["The Beatles","Help!",1965],["Minutemen","Double Nickels on the Dime",1984],["Randy Newman","Sail Away",1972],["Kanye West","Yeezus",2013],["Kacey Musgraves","Golden Hour",2018],["Mary J. Blige","What's the 411?",1992],["The Velvet Underground","White Light/White Heat",1968],["Gang of Four","Entertainment!",1979],["The Byrds","Sweetheart of the Rodeo",1968],["Curtis Mayfield","Curtis",1970],["Radiohead","The Bends",1995],["Alicia Keys","The Diary of Alicia Keys",2003],["Led Zeppelin","Houses of the Holy",1973],["Nirvana","MTV Unplugged in New York",1994],["50 Cent","Get Rich or Die Tryin'",2002],["Harry Nilsson","Nilsson Schmilsson",1971],["Frank Sinatra","In the Wee Small Hours",1955],["Donna Summer","Bad Girls",1975],["Merle Haggard","Down Every Road 1962-1994",1996],["Big Star","Third/Sister Lovers",1978],["Red Hot Chili Peppers","Californication",1999],["The Byrds","Mr. Tambourine Man",1965],["The Modern Lovers","The Modern Lovers",1976],["Björk","Post",1995],["OutKast","Speakerboxxx/The Love Below",2003],["Destiny's Child","The Writing's on the Wall",1999],["Van Halen","Van Halen",1978],["The Breeders","Last Splash",1993],["Weezer","Weezer (The Blue Album)",1994],["Daft Punk","Random Access Memories",2013],["Neil Young","Rust Never Sleeps",1979],["Peter Gabriel","So",1986],["Tom Petty","Full Moon Fever",1989],["B.B. King","Live at the Regal",1965],["Shania Twain","Come on Over",1997],["New York Dolls","New York Dolls",1973],["Neil Young","Tonight's the Night",1975],["ABBA","The Definitive Collection",2001],["Bill Withers","Just As I Am",1971],["Kiss","Alive!",1975],["Al Green","I'm Still in Love With You",1972],["Sam Cooke","Portrait of a Legend",2003],["Brian Eno","Here Come the Warm Jets",1974],["Joy Division","Closer",1980],["Wire","Pink Flag",1977],["Neil Young","On the Beach",1974],["Solange","A Seat at the Table",2016],["PJ Harvey","Stories From the City, Stories From the Sea",2000],["Aaliyah","One in a Million",1996],["Rosalía","El Mal Querer",2018],["The Who","The Who Sell Out",1967],["Billie Holiday","Lady in Satin",1958],["Janet Jackson","The Velvet Rope",1997],["The Stone Roses","The Stone Roses",1989],["X","Los Angeles",1980],["Lana Del Rey","Norman Fucking Rockwell!",2019],["Elvis Presley","From Elvis in Memphis",1969],["The Clash","Sandinista!",1980],["Coldplay","A Rush of Blood to the Head",2002],["Jerry Lee Lewis","All Killer No Filler!",1993],["Prince","Dirty Mind",1980],["The Who","Live at Leeds",1970],["Vampire Weekend","Modern Vampires of the City",2013],["DJ Shadow","Endtroducing.....",1996],["The Rolling Stones","Aftermath",1966],["Madonna","Like a Prayer",1989],["Elvis Presley","Elvis Presley",1956],["Bill Withers","Still Bill",1972],["Santana","Abraxas",1970],["Bob Dylan and the Band","The Basement Tapes",1975],["Roxy Music","Avalon",1982],["Bob Dylan","John Wesley Harding",1967],["Brian Eno","Another Green World",1975],["Janet Jackson","Rhythm Nation 1814",1989],["Snoop Doggy Dogg","Doggystyle",1993],["The Smashing Pumpkins","Siamese Dream",1993],["The Beatles","Let It Be",1970],["Sly and the Family Stone","Greatest Hits",1970],["Toots and the Maytals","Funky Kingston",1973],["Bruce Springsteen","The Wild, the Innocent & the E Street Shuffle",1973],["Arctic Monkeys","AM",2013],["GZA","Liquid Swords",1995],["Gillian Welch","Time (The Revelator)",2001],["MC5","Kick Out the Jams",1969],["Stevie Wonder","Music of My Mind",1972],["Roxy Music","For Your Pleasure",1973],["Eminem","The Slim Shady LP",1999],["The Cars","The Cars",1978],["X-Ray Spex","Germfree Adolescents",1978],["Black Sabbath","Black Sabbath",1970],["Dr. John","Gris-Gris",1968],["Tom Waits","Rain Dogs",1985],["Sonic Youth","Goo",1990],["Big Star","Radio City",1974],["Funkadelic","One Nation Under a Groove",1978],["My Chemical Romance","The Black Parade",2006],["Luther Vandross","Never Too Much",1981],["Parliament","The Mothership Connection",1975],["Talking Heads","More Songs About Buildings and Food",1978],["Madvillain","Madvillainy",2004],["Aerosmith","Rocks",1976],["Drake","If You're Reading This It's Too Late",2015],["George Harrison","All Things Must Pass",1970],["Mobb Deep","The Infamous",1995],["Lil Wayne","Tha Carter II",2005],["The Temptations","Anthology",1973],["Big Brother and the Holding Company","Cheap Thrills",1968],["Isaac Hayes","Hot Buttered Soul",1969],["Robert Johnson","King of the Delta Blues Singers",1961],["Green Day","Dookie",1994],["Neutral Milk Hotel","In the Aeroplane Over the Sea",1998],["Yeah Yeah Yeahs","Fever to Tell",2003],["Run-DMC","Run-D.M.C.",1983],["Rush","Moving Pictures",1981],["Charles Mingus","Mingus Ah Um",1959],["Lynyrd Skynyrd","(Pronounced 'Lĕh-'nérd 'Skin-'nérd)",1973],["Tame Impala","Currents",2015],["Massive Attack","Mezzanine",1998],["The Kinks","The Kinks Are the Village Green Preservation Society",1969],["Ramones","Rocket to Russia",1977],["J Dilla","Donuts",2006],["Radiohead","In Rainbows",2007],["Aretha Franklin","Young, Gifted and Black",1972],["Mariah Carey","The Emancipation of Mimi",2005],["Pixies","Surfer Rosa",1988],["Kelis","Kaleidoscope",1999],["Ike and Tina Turner","Proud Mary: The Best of Ike and Tina Turner",1991],["Taylor Swift","1989",2014],["Diana Ross","Diana",1980],["D'Angelo and the Vanguard","Black Messiah",2014],["Todd Rundgren","Something/Anything?",1972],["Billie Eilish","When We All Fall Asleep, Where Do We Go?",2019],["The Raincoats","The Raincoats",1979],["Brian Wilson","Smile",2004],["The Go-Go's","Beauty and the Beat",1981],["Blondie","Blondie",1977],["Fela Kuti and Africa 70","Expensive Shit",1975],["Ghostface Killah","Supreme Clientele",2000],["Anita Baker","Rapture",1986],["Various Artists","Nuggets: Original Artyfacts from the First Psychedelic Era",1972],["Magnetic Fields","69 Love Songs",1999],["Neil Young","Everybody Knows This Is Nowhere",1969],["Motörhead","Ace of Spades",1980],["Grateful Dead","Workingman's Dead",1970],["The Beach Boys","Wild Honey",1967],["Bob Dylan","Love and Theft",2001],["Smokey Robinson and the Miracles","Going to a Go Go",1965],["Creedence Clearwater Revival","Cosmo's Factory",1970],["Chic","Risqué",1979],["The Meters","Looka Py Py",1969],["The Roots","Things Fall Apart",1999],["Ornette Coleman","The Shape of Jazz to Come",1959],["Dire Straits","Brothers in Arms",1985],["Eric Church","Chief",2011],["Earth, Wind and Fire","That's the Way of the World",1975],["M.I.A.","Arular",2005],["Marvin Gaye","Let's Get It On",1973],["Yo La Tengo","I Can Hear the Heart Beating As One",1997],["Beck","Odelay",1996],["Paul Simon","Paul Simon",1972],["Lucinda Williams","Lucinda Williams",1988],["Al Green","Call Me",1973],["Hüsker Dü","New Day Rising",1985],["The Four Tops","Reach Out",1967],["Elvis Costello","My Aim Is True",1977],["Los Lobos","How Will the Wolf Survive?",1984],["Usher","Confessions",2004],["LCD Soundsystem","Sound of Silver",2007],["Pavement","Crooked Rain, Crooked Rain",1994],["Pet Shop Boys","Actually",1987],["2Pac","All Eyez on Me",1996],["Primal Scream","Screamadelica",1991],["Blur","Parklife",1994],["James Brown","Sex Machine",1970],["Loretta Lynn","Coal Miner's Daughter",1971],["Britney Spears","Blackout",2007],["The Weeknd","Beauty Behind the Madness",2015],["David Bowie","Scary Monsters",1980],["Fiona Apple","Extraordinary Machine",2005],["Yes","Close to the Edge",1972],["Alice Coltrane","Journey in Satchidananda",1971],["Bad Bunny","X 100pre",2018],["Otis Redding","Dictionary of Soul",1966],["The White Stripes","Elephant",2003],["Paul and Linda McCartney","Ram",1971],["Roberta Flack","First Take",1969],["Diana Ross and the Supremes","Anthology",1974],["Nine Inch Nails","Pretty Hate Machine",1989],["Can","Ege Bamyasi",1972],["Bo Diddley","Bo Diddley/Go Bo Diddley",1958],["Al Green","Greatest Hits",1975],["Sinéad O'Connor","I Do Not Want What I Haven't Got",1990],["Jason Isbell","Southeastern",2013],["Kid Cudi","Man on the Moon: The End of the Day",2009],["Lorde","Melodrama",2017],["Bon Iver","For Emma, Forever Ago",2008],["The Flying Burrito Brothers","The Gilded Palace of Sin",1969],["Laura Nyro","Eli & the 13th Confession",1968],["The Isley Brothers","3 + 3",1973],["King Sunny Adé","The Best of the Classic Years",2003],["The Beach Boys","The Beach Boys Today!",1965],["Maxwell","BLACKsummers'night",2009],["The Rolling Stones","Some Girls",1978],["Manu Chao","Clandestino",1998],["Juvenile","400 Degreez",1998],["Jefferson Airplane","Surrealistic Pillow",1967],["SZA","Ctrl",2017],["Daddy Yankee","Barrio Fino",2004],["Big Star","#1 Record",1972],["Sheryl Crow","Sheryl Crow",1996],["Sparks","Kimono My House",1974],["Howlin' Wolf","Moanin' in the Moonlight",1959],["The Kinks","Something Else by the Kinks",1968],["Selena","Amor Prohibido",1994],["Miranda Lambert","The Weight of These Wings",2016],["Belle and Sebastian","If You're Feeling Sinister",1996],["The Pharcyde","Bizarre Ride II the Pharcyde",1992],["Muddy Waters","The Anthology",2001],["Lady Gaga","Born This Way",2011],["Richard and Linda Thompson","I Want to See the Bright Lights Tonight",1974],["John Mayer","Continuum",2006],["Black Flag","Damaged",1981],["The Stooges","The Stooges",1969],["Phil Spector and Various Artists","Back to Mono (1958-1969)",1991],["Linda Ronstadt","Heart Like a Wheel",1975],["Harry Styles","Fine Line",2019],["Bonnie Raitt","Nick of Time",1989],["Marvin Gaye","Here, My Dear",1978],["The Ronettes","Presenting the Fabulous Ronettes",1964],["Boyz II Men","II",1991],["Shakira","Dónde Están los Ladrones",1998],["Various Artists","The Indestructible Beat of Soweto",1985],["Suicide","Suicide",1977],["Rufus, Chaka Khan","Ask Rufus",1977],["Arcade Fire","Funeral",2004]];
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
  function coverStyle(rank){
    var a=ALB[rank-1], h=hash(a[0]+a[1]), h1=h%360, h2=(h1+40+(h>>9)%120)%360, ang=(h>>3)%360;
    return "background:linear-gradient("+ang+"deg,hsl("+h1+" 62% 46%),hsl("+h2+" 58% 24%))";
  }
  function initials(t){var w=t.replace(/[^\p{L}\p{N} ]/gu,"").split(/\s+/).filter(function(x){return x&&!/^(the|a|an|of|and)$/i.test(x)});return (w[0]||t).charAt(0).toUpperCase()+(w[1]?w[1].charAt(0).toUpperCase():"")}
  function starsHtml(n){return '<span class="mstars" aria-label="'+n+' out of 5 stars">'+"★".repeat(n)+'<span class="off">'+"★".repeat(5-n)+'</span></span>'}
  function tags(s){var t=[];if(s.heavy)t.push("Heavy rotation");if(s.run)t.push(s.run);if(s.kids)t.push(s.kids);if(s.heard==="Yes")t.push("Heard before");if(s.heard==="Some")t.push("Heard some before");return t}

  function __music(){
  /* My listening status, from the 500 Greatest Albums sheet (refreshed Dec 27, 2026) */
  var ST={};
  function st(r){return ST[r]||(ST[r]={})}
  [7,10,16,19,20,32,44,69,74,99,111,115,175,192,204,224,277,294,300,331,387,393,432,444,479].forEach(function(r){st(r).heard="Yes"});
  [169,500].forEach(function(r){st(r).heard="Some"});
  [2,3,5,7,8,9,20,25,169,266,298,299,300,460,500].forEach(function(r){st(r).heavy=true});
  var KIDS={1:"Kid approved",2:"Kid approved",3:"Some kid approved",4:"Some kid approved",5:"Kid approved",7:"Kid approved",8:"Kid approved",9:"Maybe for the kids",15:"Teen approved",16:"Kid approved",20:"Kid approved",21:"Kid approved",25:"Kid approved",33:"Teen approved",169:"Kid approved",266:"Kid approved",298:"Kid approved",299:"Kid approved",300:"Some kid approved",460:"Maybe for the kids",494:"Kid approved",500:"Kid approved"};
  Object.keys(KIDS).forEach(function(r){st(r).kids=KIDS[r]});
  var RUN={2:"Trail runs",3:"Trail runs",7:"Running",8:"Running",15:"Running",25:"Trail runs",33:"Running",266:"Running",460:"Running"};
  Object.keys(RUN).forEach(function(r){st(r).run=RUN[r]});
  var RATE={1:5,2:5,3:5,4:3,5:5,7:5,8:5,9:5,10:5,11:2,15:4,16:3,20:5,21:3,25:5,33:4,42:4,44:5,99:5,169:5,224:5,266:5,294:5,297:2,300:5,321:5,387:5,393:5,444:5,460:4,479:5,494:5,500:5};
  Object.keys(RATE).forEach(function(r){st(r).stars=RATE[r]});
  st(1).review="Feels like an album that has influenced many.";
  st(11).review="Meh. Surprised how high this is, outside of Eleanor Rigby.";st(11).fav="Eleanor Rigby";st(11).kid="Eleanor Rigby";
  st(21).review="Very American. I understand his appeal, but it's not for me. I'll listen to it a few more times, though.";
  st(25).review="Every song is a hit.";st(25).fav="Feel the Earth Move";
  st(169).review="There is a reason he is considered one of the greatest songwriters. Also great hooks. Very of the time. Scenes from an Italian Restaurant: surprisingly fun.";st(169).fav="Vienna, Moving Out";st(169).kid="All of them";


  if(window.__MUSIC&&window.__MUSIC.albums){
    var D=window.__MUSIC.albums; ST={}; RATE={};
    Object.keys(D).forEach(function(k){var d=D[k],s=st(+k);
      if(d.heard)s.heard=d.heard; if(d.heavy)s.heavy=true; if(d.kids)s.kids=(d.kids==="Yes"?"Kid approved":d.kids); if(d.run)s.run=(d.run==="Yes"?"Running":d.run);
      if(d.review)s.review=d.review; if(d.fav)s.fav=d.fav; if(d.kid)s.kid=d.kid;
      if(d.stars){s.stars=d.stars;RATE[+k]=d.stars}});
  }
  (function(){var nr=Object.keys(RATE).length,nh=0;Object.keys(ST).forEach(function(k){if(ST[k].heard==="Yes"||ST[k].heard==="Some")nh++});
    var e=document.getElementById("m-rated");if(e)e.textContent=nr+" rated";
    e=document.getElementById("m-heard");if(e)e.textContent=nh+" heard before";
    var n=document.querySelectorAll(".nb-n");if(n[0])n[0].textContent=nr;
    var t=document.querySelector(".nb-track");if(t){t.setAttribute("aria-valuenow",nr);t.firstElementChild.style.width=(nr/5)+"%"}})();
  /* ===== The listening room (v10) ===== */
  (function(){
    var room=document.getElementById("room"); if(!room)return;
    var wall=document.getElementById("wall"), tip=document.getElementById("rm-tip"), q=document.getElementById("m-q"), rec=document.getElementById("tt-rec");
    var CV=(window.__COVERS&&window.__COVERS.albums)||{};
    var L=window.__LISTEN||{};
    var rated=Object.keys(RATE).map(Number), nr=rated.length;
    function art(r){var c=CV[r];return c&&c.img?c.img:""}
    function artSm(r){var c=CV[r];return c&&(c.sm||c.img)?(c.sm||c.img):""}
    function hue(r){var a=ALB[r-1];return hash(a[0]+a[1])%360}
    function mute(r){var h=hue(r);return "linear-gradient(135deg,hsl("+h+" 22% 40%),hsl("+((h+30)%360)+" 20% 26%))"}
    function lum(hex){var n=parseInt(hex.slice(1),16),r=(n>>16)&255,g=(n>>8)&255,b=n&255;return (0.299*r+0.587*g+0.114*b)/255}
    function ago(t){var d=(Date.now()-Date.parse(t))/864e5;if(d<1)return "Today";if(d<2)return "Yesterday";if(d<7)return Math.floor(d)+" days ago";if(d<14)return "Last week";return Math.floor(d/7)+" weeks ago"}

    /* counts */
    document.getElementById("m-count").textContent=nr+" of 500 reviewed";
    document.getElementById("m-frame-n").textContent=nr;
    document.getElementById("m-frame-bar").style.width=(nr/5)+"%";
    var homeNum=document.querySelector('a[href="#music"] .rd-num'); if(homeNum)homeNum.textContent=nr;

    /* all 500 as album covers, in crates of 50 with tabs */
    var html="";
    for(var g=0;g<10;g++){
      html+='<div class="rm-group'+(g===0?' on':'')+'"><div class="rm-grid">';
      for(var r=g*50+1;r<=g*50+50;r++){
        var a=ALB[r-1], s=ST[r]||{}, im=artSm(r);
        html+='<button type="button" class="tile'+(s.stars?'':' unrev')+'" data-r="'+r+'" tabindex="-1" style="background:'+mute(r)+'" aria-label="#'+r+" "+esc(a[1])+" by "+esc(a[0])+(s.stars?", "+s.stars+" stars":", not reviewed yet")+'">'+(im?'<img src="'+esc(im)+'" alt="" loading="lazy" decoding="async">':'<span class="ini">'+esc(initials(a[1]))+'</span>')+'<span class="sn">'+r+'</span>'+(s.stars?'<i class="st"></i>':'')+'</button>';
      }
      html+='</div></div>';
    }
    wall.innerHTML=html;
    var spines=wall.querySelectorAll(".tile");
    function spine(r){return spines[r-1]}
    var tabs=document.getElementById("rm-tabs"),groups=wall.querySelectorAll(".rm-group"),curG=0;
    tabs.innerHTML=Array.prototype.map.call(groups,function(g,i){return '<button type="button" class="rm-tab" role="tab" data-g="'+i+'" aria-selected="'+(i===0)+'">'+(i*50+1)+'–'+(i*50+50)+'</button>'}).join("");
    function showGroup(i){if(i===curG)return;curG=i;groups.forEach(function(g,k){g.classList.toggle("on",k===i)});tabs.querySelectorAll(".rm-tab").forEach(function(t,k){t.setAttribute("aria-selected",String(k===i))})}
    tabs.addEventListener("click",function(e){var t=e.target.closest(".rm-tab");if(t)showGroup(+t.dataset.g)});
    function cols(){return getComputedStyle(wall.querySelector(".rm-group.on .rm-grid")||wall.querySelector(".rm-grid")).gridTemplateColumns.split(" ").length||10}

    /* last four from Spotify (albums on the list), newest first */
    var recentEl=document.getElementById("recent");
    var hist=Object.keys(L.albums||{}).map(function(k){return L.albums[k]}).filter(function(v){return v.rank&&ALB[v.rank-1]}).sort(function(a,b){return a.last_played<b.last_played?1:-1});
    var seen={}, four=[];hist.forEach(function(v){if(!seen[v.rank]&&four.length<4){seen[v.rank]=1;four.push(v)}});
    if(!four.length){recentEl.innerHTML='<p class="recent-empty">Nothing from the list played on Spotify lately.</p>'}
    else recentEl.innerHTML=four.map(function(v){
      var r=v.rank,a=ALB[r-1],s=ST[r]||{},im=v.img||art(r);
      return '<button type="button" data-r="'+r+'" aria-label="Play #'+r+" "+esc(a[1])+" by "+esc(a[0])+'"><i class="rc" style="background:'+mute(r)+'">'+(im?'<img src="'+esc(im)+'" alt="" loading="lazy">':esc(initials(a[1])))+'</i><span class="rt">'+esc(a[1])+'</span><span class="ra">'+esc(a[0])+'</span><span class="rs">'+(s.stars?starsHtml(s.stars):'<span class="rm-unr">Not rated yet</span>')+'<span>'+esc(ago(v.last_played))+'</span></span></button>';
    }).join("");
    recentEl.addEventListener("click",function(e){var b=e.target.closest("button[data-r]");if(b)play(+b.dataset.r,{scroll:true})});

    /* tooltip with a peek at the cover */
    function showTip(el){
      var r=+el.dataset.r,a=ALB[r-1],s=ST[r]||{},im=artSm(r);
      tip.innerHTML=(im?'<img src="'+esc(im)+'" alt="">':'<i class="tc" style="background:'+mute(r)+'"></i>')+'<div><b>#'+r+" · "+esc(a[1])+'</b>'+esc(a[0])+" · "+a[2]+(s.stars?'<br><em>'+"★".repeat(s.stars)+'</em>':"")+'</div>';
      var rr=room.getBoundingClientRect(), er=el.getBoundingClientRect();
      var x=Math.min(Math.max(er.left+er.width/2-rr.left,120),rr.width-120);
      tip.style.left=x+"px"; tip.style.top=(er.top-rr.top-26)+"px"; tip.hidden=false;
    }
    function hideTip(){tip.hidden=true}
    wall.addEventListener("mouseover",function(e){var b=e.target.closest(".tile");if(b)showTip(b)});
    wall.addEventListener("mouseleave",hideTip);
    wall.addEventListener("focusin",function(e){var b=e.target.closest(".tile");if(b)showTip(b)});
    wall.addEventListener("focusout",hideTip);

    /* roving focus */
    var focusR=1;
    function setFocus(r,move){r=Math.max(1,Math.min(500,r));spine(focusR).tabIndex=-1;focusR=r;var el=spine(r);el.tabIndex=0;if(move){showGroup(Math.floor((r-1)/50));el.focus({preventScroll:true});el.scrollIntoView({block:"nearest",inline:"nearest"})}}
    wall.addEventListener("keydown",function(e){
      var b=e.target.closest(".tile");if(!b)return;var r=+b.dataset.r,k=e.key;
      if(k==="ArrowRight")r++;else if(k==="ArrowLeft")r--;else if(k==="ArrowDown")r+=cols();else if(k==="ArrowUp")r-=cols();else if(k==="Home")r=1;else if(k==="End")r=500;else return;
      e.preventDefault();setFocus(r,true);
    });
    wall.addEventListener("click",function(e){var b=e.target.closest(".tile");if(b){setFocus(+b.dataset.r,false);play(+b.dataset.r,{scroll:true})}});

    /* the turntable */
    var cur=0, spinTimer=null;
    function play(r,opt){
      opt=opt||{};
      if(cur)spine(cur).classList.remove("sel");
      cur=r; spine(r).classList.add("sel"); showGroup(Math.floor((r-1)/50));
      var a=ALB[r-1], s=ST[r]||{}, h=hue(r), im=opt.img||art(r);
      function paint(){var lb=document.getElementById("tt-label");lb.style.backgroundColor="hsl("+h+" 40% 36%)";lb.style.backgroundImage=im?'url("'+im+'")':"none";document.getElementById("tt-rank").textContent="#"+r}
      if(opt.instant){paint();room.classList.add("playing")}
      else{rec.classList.remove("swap");void rec.offsetWidth;rec.classList.add("swap");room.classList.remove("playing");setTimeout(paint,260);clearTimeout(spinTimer);spinTimer=setTimeout(function(){rec.classList.remove("swap");room.classList.add("playing")},600)}
      var st=document.getElementById("rm-status");st.className="rm-status"+(opt.live?" live":"");st.textContent=opt.status||"On the turntable";
      document.getElementById("rm-coverrank").textContent="No. "+r+" of 500";
      document.getElementById("rm-title").textContent=a[1];
      document.getElementById("rm-artist").textContent=a[0]+" · "+a[2];
      document.getElementById("rm-stars").innerHTML=s.stars?starsHtml(s.stars):'<span class="rm-unr">Not reviewed yet</span>';
      var rv=document.getElementById("rm-review");
      if(s.review){rv.className="rm-review";rv.textContent="“"+s.review+"”"}
      else if(s.stars){rv.className="rm-review muted";rv.textContent="Rated, review coming soon."}
      else{rv.className="rm-review muted";rv.textContent="I haven't reviewed this one yet. It's #"+r+" of 500, so it's on the way."}
      var meta="";
      if(s.fav)meta+="<dt>Favorite track</dt><dd>"+esc(s.fav)+"</dd>";
      if(s.kid)meta+="<dt>Kid pass track</dt><dd>"+esc(s.kid)+"</dd>";
      if(opt.progress)meta+="<dt>Spotify</dt><dd>"+esc(opt.progress)+"</dd>";
      document.getElementById("rm-meta").innerHTML=meta;
      document.getElementById("rm-tags").innerHTML=tags(s).map(function(t){return '<span class="rm-tag">'+esc(t)+'</span>'}).join("");
      var sp=document.getElementById("rm-sp"),c=CV[r];if(c&&c.url){sp.href=c.url;sp.hidden=false}else sp.hidden=true;
      if(opt.scroll)document.getElementById("deck").scrollIntoView({behavior:"smooth",block:"center"});
    }
    document.getElementById("rm-prev").addEventListener("click",function(){play(cur>1?cur-1:500)});
    document.getElementById("rm-next").addEventListener("click",function(){play(cur<500?cur+1:1)});
    document.getElementById("rm-rand").addEventListener("click",function(){var pool=rated.length&&Math.random()<.6?rated:null,r=pool?pool[Math.floor(Math.random()*pool.length)]:1+Math.floor(Math.random()*500);play(r)});

    /* search + highlight */
    var filt="all", hint=document.getElementById("m-hint"), hint0=hint.textContent;
    function match(r){
      var s=ST[r]||{},a=ALB[r-1];
      if(filt==="rated"&&!s.stars)return false;
      if(filt==="heavy"&&!s.heavy)return false;
      if(filt==="run"&&!s.run)return false;
      if(filt==="kids"&&!(s.kids&&/approved/i.test(s.kids)))return false;
      var t=q.value.trim().toLowerCase();
      return !t||(a[0]+" "+a[1]).toLowerCase().indexOf(t)>=0||String(r)===t;
    }
    function highlight(){
      var on=filt!=="all"||q.value.trim(),n=0,first=0;
      wall.classList.toggle("filtering",!!on);
      for(var r=1;r<=500;r++){var m=on&&match(r);spine(r).classList.toggle("hit",m);if(m){n++;if(!first)first=r}}
      groups.forEach(function(g){g.classList.toggle("empty",!!on&&!g.querySelector(".tile.hit"))});
      hint.textContent=on?(n?n+" record"+(n===1?"":"s")+" found. Press Enter to play the first one.":"No records match."):hint0;
      return first;
    }
    document.querySelectorAll(".rm-chip").forEach(function(b){b.addEventListener("click",function(){filt=b.dataset.f;document.querySelectorAll(".rm-chip").forEach(function(x){x.setAttribute("aria-pressed",String(x===b))});highlight()})});
    q.addEventListener("input",highlight);
    q.addEventListener("keydown",function(e){if(e.key==="Enter"){var f=highlight();if(f){setFocus(f,false);play(f,{scroll:true})}}});

    /* first record: Spotify now playing, else next unreviewed */
    setFocus(1,false);
    var n=L.now;
    var last=n&&n.rank&&ALB[n.rank-1]?n:(four[0]||null);
    if(last){
      var fresh=Date.now()-Date.parse(last.last_played)<3*864e5;
      play(last.rank,{instant:true,live:fresh,img:last.img,status:fresh?(last.finished?"Just finished on Spotify":"Now spinning on Spotify"):"Last played on Spotify · "+ago(last.last_played).toLowerCase(),progress:(last.played&&last.played.length!=null?last.played.length:last.played)+" of "+last.total+" tracks played"});
    }else{var nx=1;while(RATE[nx])nx++;play(nx,{instant:true,status:"Up next on the list"})}
  })();
  }
  (function(){function j(u){return fetch(u,{cache:"no-store"}).then(function(r){return r.ok?r.json():null}).catch(function(){return null})}
    var done=false,go=function(){if(!done){done=true;__music()}};setTimeout(go,4000);
    function live(){return new Promise(function(res){var done=false,t=setTimeout(function(){if(!done){done=true;res(null)}},2200);window.__sheetCB=function(d){if(done)return;done=true;clearTimeout(t);try{res(parseSheet(d))}catch(e){res(null)}};var s=document.createElement("script");s.src="https://docs.google.com/spreadsheets/d/1a3eD1fLiIHpd5ylevvQH1sj1KssHyfEC44rxIuIOe-8/gviz/tq?headers=1&sheet="+encodeURIComponent("Rolling Stones 500 Albums Master Tracker")+"&tqx=responseHandler:__sheetCB&t="+Date.now();s.onerror=function(){if(!done){done=true;clearTimeout(t);res(null)}};document.head.appendChild(s)})}
    function parseSheet(d){var cols=d.table.cols.map(function(c){return (c.label||"").trim().toLowerCase()});function ix(p,f){for(var i=0;i<cols.length;i++)if(cols[i].indexOf(p)===0)return i;return f}
      var I={rank:ix("rank",0),heavy:ix("heavy",6),kids:ix("for the kids",7),run:ix("for running",8),heard:ix("listened",9),review:ix("overall vibe",10),fav:ix("top favorite",11),kid:ix("kid pass",12),verdict:ix("final verdict",13)};
      function val(r,i){var c=r.c[i];return c&&c.v!=null?String(c.f!=null&&typeof c.v!=="string"?c.v:c.v).trim():""}function yes(v){return /^(yes|y|true|x)$/i.test(v)}function no(v){return !v||/^(no|n|false|none|n\/a|na|-)$/i.test(v)}
      var out={};d.table.rows.forEach(function(r){var rank=parseInt(val(r,I.rank),10);if(!rank)return;var o={},v;
        v=val(r,I.verdict);var n=(v.match(/★/g)||[]).length;if(n)o.stars=n;
        v=val(r,I.heard);if(/^(yes|some)$/i.test(v))o.heard=v.charAt(0).toUpperCase()+v.slice(1).toLowerCase();
        if(yes(val(r,I.heavy)))o.heavy=true;
        v=val(r,I.kids);if(!no(v))o.kids=yes(v)?"Kid approved":v;v=val(r,I.run);if(!no(v))o.run=yes(v)?"Running":v;
        v=val(r,I.review);if(!no(v))o.review=v;v=val(r,I.fav);if(!no(v))o.fav=v;v=val(r,I.kid);if(!no(v))o.kid=v;
        if(Object.keys(o).length)out[rank]=o});return Object.keys(out).length?{albums:out,source:"live"}:null}
    Promise.all([j("data/music.json"),j("data/listening.json"),j("data/covers.json"),live()]).then(function(v){var sv=v[0],lv=v[3];function ns(m){return m&&m.albums?Object.keys(m.albums).filter(function(k){return m.albums[k].stars}).length:0}window.__MUSIC=(lv&&ns(lv)>=ns(sv))?lv:(sv||lv);window.__LISTEN=v[1];window.__COVERS=v[2];go()})})();
  /* ===== LEGO collection, from Alexis's Brickset export (Oct 11, 2026): [number, name, theme, subtheme, year, pieces, minifigs] ===== */
  var OWN=[["6706","Frontier Patrol","Western","Cowboys",1997,25,3],["6709","Tribal Chief","Western","Indians",1997,16,1],["6712","Sheriff's Showdown","Western","Cowboys",1996,28,2],["6716","Covered Wagon","Western","Cowboys",1996,64,1],["6718","Raindance Ridge","Western","Indians",1997,71,2],["6746","Chief's Tepee","Western","Indians",1997,131,3],["6748","Boulder Cliff Canyon","Western","Indians",1997,250,6],["6755","Sheriff's Lock-Up","Western","Cowboys",1996,176,4],["6761","Bandit's Secret Hide-Out","Western","Cowboys",1996,250,5],["6765","Gold City Junction","Western","Cowboys",1996,350,6],["6766","Rapid River Village","Western","Indians",1997,343,7],["6769","Fort Legoredo","Western","Cowboys",1996,687,10],["10242","MINI Cooper MK VII","Creator Expert","Vehicles",2014,1077,0],["10271","Fiat 500","Creator Expert","Vehicles",2020,960,0],["10276","Colosseum","Icons","Landmarks",2020,9036,0],["10280","Flower Bouquet","Icons","Botanical Collection",2021,756,0],["10281","Bonsai Tree","Icons","Botanical Collection",2021,878,0],["10282","Adidas Originals Superstar","Icons","Adidas",2021,731,0],["10289","Bird of Paradise","Icons","Botanical Collection",2021,1173,0],["10293","Santa's Visit","Icons","Winter Village Collection",2021,1445,4],["10294","Titanic","Icons","Miscellaneous",2021,9090,0],["10305","Lion Knights' Castle","Icons","Castle System",2022,4514,22],["10308","Holiday Main Street","Icons","Winter Village Collection",2022,1514,6],["10317","Land Rover Classic Defender 90","Icons","Vehicles",2023,2336,0],["10331","Kingfisher","Icons","Miscellaneous",2024,834,0],["10339","Santa's Post Office","Icons","Winter Village Collection",2024,1440,5],["10343","Mini Orchid","Botanicals","Botanical Collection",2025,274,0],["21028","New York City","Architecture","Skylines",2016,598,0],["21032","Sydney","Architecture","Skylines",2017,361,0],["21034","London","Architecture","Skylines",2017,468,0],["21056","Taj Mahal","Architecture","Landmark Series",2021,2022,0],["21226","Art Project - Create Together","Art","Miscellaneous",2021,4138,0],["21318","Tree House","Ideas","",2019,3036,4],["21327","Typewriter","Ideas","",2021,2079,0],["21329","Fender Stratocaster","Ideas","Licensed",2021,1074,0],["21332","The Globe","Ideas","",2022,2585,0],["21334","Jazz Quartet","Ideas","",2022,1606,0],["21336","The Office","Ideas","Licensed",2022,1164,15],["21338","A-Frame Cabin","Ideas","",2023,2082,4],["21342","The Insect Collection","Ideas","",2023,1111,0],["21349","Tuxedo Cat","Ideas","",2024,1710,0],["21357","Disney Pixar Luxo Jr.","Ideas","Licensed",2025,613,0],["30628","Monster Book of Monsters","Harry Potter","Promotional",2020,320,1],["31152","Space Astronaut","Creator","3 in 1",2024,647,0],["31197","Andy Warhol's Marilyn Monroe","Art","Pop Art",2020,3341,0],["31203","World Map","Art","Miscellaneous",2021,11695,0],["31211","The Fauna Collection - Macaw Parrots","Art","The Fauna Collection",2024,644,0],["40338","Christmas Tree","Seasonal","Christmas",2019,392,0],["40550","Chip & Dale","BrickHeadz","Disney",2022,226,0],["40603","Wintertime Carriage Ride","Seasonal","Christmas",2023,153,3],["40604","Christmas Decor Set","Seasonal","Christmas",2023,182,0],["40681","Retro Food Truck","Icons","Promotional",2024,310,2],["40797","Eeyore","BrickHeadz","Disney",2025,156,0],["42122","Jeep Wrangler","Technic","Licensed",2021,665,0],["43179","Mickey Mouse and Minnie Mouse Buildable Characters","Disney","Miscellaneous",2020,1739,0],["43249","Stitch","Disney","Lilo & Stitch",2024,730,0],["43300","Winnie the Pooh","Disney","Winnie the Pooh",2026,1399,2],["71043","Hogwarts Castle","Harry Potter","Miscellaneous",2018,6020,28],["71374","Nintendo Entertainment System","Super Mario","Miscellaneous",2020,2646,1],["71395","Super Mario 64 Question Mark Block","Super Mario","Miscellaneous",2021,2064,0],["71411","The Mighty Bowser","Super Mario","Miscellaneous",2022,2807,0],["71426","Piranha Plant","Super Mario","Miscellaneous",2023,540,0],["71438","Super Mario World: Mario & Yoshi","Super Mario","Miscellaneous",2024,1215,0],["72037","Mario Kart - Mario & Standard Kart","Super Mario","Mario Kart",2025,1972,0],["75953","Hogwarts Whomping Willow","Harry Potter","Chamber of Secrets",2018,753,6],["75954","Hogwarts Great Hall","Harry Potter","Philosopher's Stone",2018,878,10],["75955","Hogwarts Express","Harry Potter","Prisoner of Azkaban",2018,801,6],["75978","Diagon Alley","Harry Potter","General",2020,5544,17],["76217","I am Groot","Marvel Super Heroes","Guardians of the Galaxy Vol. 2",2022,476,0],["76391","Hogwarts Icons - Collectors' Edition","Harry Potter","Sculptures",2021,3010,3],["76424","Flying Ford Anglia","Harry Potter","Chamber of Secrets",2024,165,2],["76968","Dinosaur Fossils: Tyrannosaurus rex","Jurassic World","Dinosaur Fossils",2025,3145,2],["77092","Great Deku Tree 2-in-1","The Legend of Zelda","Miscellaneous",2024,2500,4]];
  var WANT=[["10325","Alpine Lodge","Icons","Winter Village Collection",2023,1517,5],["10334","Retro Radio","Icons","Miscellaneous",2024,906,0],["10335","The Endurance","Icons","Miscellaneous",2024,3011,0],["10341","NASA Artemis Space Launch System","Icons","Space",2024,3601,0],["10344","Lucky Bamboo","Botanicals","Botanical Collection",2025,325,0],["10349","Happy Plants","Botanicals","Happy Plants",2025,217,0],["10350","Tudor Corner","Icons","Modular Buildings Collection",2025,3266,8],["10363","Leonardo da Vinci's Flying Machine","Icons","Miscellaneous",2025,493,1],["10366","Tropical Aquarium","Icons","Miscellaneous",2025,4154,0],["10368","Chrysanthemum","Icons","Botanical Collection",2024,278,0],["10369","Plum Blossom","Icons","Botanical Collection",2024,327,0],["11376","Ford Model T","Icons","Vehicles",2026,1060,0],["11380","Road Bike","Icons","Vehicles",2026,1015,0],["11387","Holiday House","Icons","Winter Village Collection",2026,1354,0],["11505","Woodland Mushrooms","Botanicals","Botanical Collection",2026,806,0],["21061","Notre-Dame de Paris","Architecture","Landmark Series",2024,4383,0],["21063","Neuschwanstein Castle","Architecture","Landmark Series",2025,3455,0],["21064","Paris - City of Love","Architecture","Iconic Landmarks",2026,958,0],["21066","New York City – The Big Apple","Architecture","Iconic Landmarks",2026,1465,1],["21067","Tower Bridge","Architecture","Landmark Series",2026,3745,0],["21311","Voltron","Ideas","Licensed",2018,2321,0],["21316","The Flintstones","Ideas","Licensed",2019,748,4],["21317","Steamboat Willie","Ideas","Licensed",2019,751,2],["21320","Dinosaur Fossils","Ideas","",2019,910,2],["21323","Grand Piano","Ideas","",2020,3662,0],["21324","123 Sesame Street","Ideas","Licensed",2020,1367,6],["21341","Disney Hocus Pocus: The Sanderson Sisters' Cottage","Ideas","Licensed",2023,2316,9],["21347","Red London Telephone Box","Ideas","Licensed",2024,1460,0],["21351","Disney Tim Burton's The Nightmare Before Christmas","Ideas","Licensed",2024,2193,8],["21362","Mineral Collection","Ideas","",2025,880,0],["21363","The Goonies","Ideas","Licensed",2025,2912,13],["21368","Peanuts: Snoopy's Doghouse","Ideas","Licensed",2026,964,0],["21371","Wallace & Gromit","Ideas","Licensed",2026,1038,0],["21372","La Catrina","Ideas","",2026,1212,0],["31167","Haunted Mansion","Creator","3 in 1",2025,736,5],["31168","Medieval Horse Knight Castle","Creator","3 in 1",2025,1371,6],["40477","Scrooge McDuck, Huey, Dewey & Louie","BrickHeadz","Disney",2021,340,0],["40787","Mario Kart - Spiny Shell","Super Mario","Promotional",2025,234,0],["43008","Nike Dunk","Nike","",2025,1180,1],["43010","Nike Slam Dunk","Nike","",2025,809,0],["43021","Nike Dunk Trickshot","Nike","",2025,454,1],["43025","Nike Air Max 95","Nike","",2026,1213,1],["43026","Nike Air Force 1","Nike","",2026,1093,1],["43305","Piglet's Birthday Fun","Disney","Winnie the Pooh",2026,544,1],["43307","Alien with Pizza Planet Rocket Ride","Disney","Toy Story",2026,714,0],["71038-14","Robin Hood","Collectable Minifigures","Disney 100 Series",2023,7,1],["72050","Mario Kart – Luigi & Mach 8","Super Mario","Mario Kart",2026,2234,0],["72051","Donkey Kong Arcade","Super Mario","Donkey Kong",2026,1367,1],["72150","Munchlax","Pokémon","Sculptures",2026,757,0],["72151","Eevee","Pokémon","Sculptures",2026,587,0],["72152","Pikachu and Poké Ball","Pokémon","Sculptures",2026,2050,0],["72153","Venusaur, Charizard and Blastoise","Pokémon","Sculptures",2026,6838,0],["72154","Iconic Trainer Moments Poké Ball","Pokémon","Miscellaneous",2026,2386,0],["72160","Arcanine","Pokémon","Sculptures",2026,1190,0],["72423","Shrek, Donkey & Puss in Boots","Shrek","",2026,1403,1],["76252","Batcave – Shadow Box","DC Comics Super Heroes","Batman Returns",2023,3981,7],["76271","Batman: The Animated Series Gotham City","DC Comics Super Heroes","Batman: The Animated Series",2024,4210,4],["76443","Hagrid & Harry's Motorcycle Ride","Harry Potter","Deathly Hallows",2025,617,0],["76964","Dinosaur Fossils: T. rex Skull","Jurassic World","Dinosaur Fossils",2024,577,0],["76969","Dinosaur Fossils: Triceratops Skull","Jurassic World","Dinosaur Fossils",2025,468,1],["77094","Ocarina of Time - Link & Epona","The Legend of Zelda","Ocarina of Time",2027,1750,0],["77985","Dinosaur Fossils: Triceratops","Jurassic World","Dinosaur Fossils",2026,1154,1],["910037","Mushroom House","BrickLink","Designer Program Series 2",2024,964,3],["910041","Camping Adventure","BrickLink","Designer Program Series 3",2025,669,2],["910055","Gold Mine Expedition","BrickLink","Designer Program Series 6",2025,3382,13],["910056","Off-Road Adventure","BrickLink","Designer Program Series 6",2025,978,3],["910057","Outlaw Forest Den","BrickLink","Designer Program Series 6",2025,2618,10],["910058","Sequoia Tree Trail","BrickLink","Designer Program Series 6",2025,3187,10],["910059","Privateer Frigate Fortuna","BrickLink","Designer Program Series 7",2026,4087,20],["910071","Wild West Blacksmith","BrickLink","Designer Program Series 9",2027,2533,0]];
  var BRICKS=["red","blue","yellow","green","orange","purple","lime","tan"];
  var themeOrder=(function(){var c={};OWN.concat(WANT).forEach(function(s){c[s[2]]=(c[s[2]]||0)+(OWN.indexOf(s)>=0?1000:1)});return Object.keys(c).sort(function(a,b){return c[b]-c[a]||a.localeCompare(b)})})();
  function brick(theme){return BRICKS[themeOrder.indexOf(theme)%BRICKS.length]}
  function num(n){return n.toLocaleString("en-US")}

  /* Biggest builds: real ranking by piece count */
  var big=OWN.slice().sort(function(a,b){return b[5]-a[5]}).slice(0,5);
  document.getElementById("lg-big").innerHTML=big.map(function(s,i){
    return '<li class="step"><span class="n">'+(i+1)+'</span><div><p class="meta">'+esc(s[2])+' · '+s[4]+' · Set '+esc(s[0])+'</p><h3>'+esc(s[1])+'</h3><p>'+num(s[5])+' pieces'+(s[6]?', '+s[6]+' minifigures':"")+'</p></div></li>';
  }).join("");

  /* Sets by theme */
  var tc={};OWN.forEach(function(s){tc[s[2]]=(tc[s[2]]||0)+1});
  var tmax=Math.max.apply(null,Object.keys(tc).map(function(k){return tc[k]}));
  document.getElementById("lg-themes").innerHTML=Object.keys(tc).sort(function(a,b){return tc[b]-tc[a]||a.localeCompare(b)}).map(function(t){
    return '<li><span class="tn">'+esc(t)+'</span><span class="tb"><i class="bk-'+brick(t)+'" style="width:'+(tc[t]/tmax*100).toFixed(1)+'%"></i></span><span class="qty">'+tc[t]+'</span></li>';
  }).join("");

  /* Collection grid */
  var lgList="own", grid=document.getElementById("lg-grid"), selT=document.getElementById("lg-theme"), selS=document.getElementById("lg-sort"), lq=document.getElementById("lg-q"), lcount=document.getElementById("lg-count");
  function fillThemes(){
    var src=lgList==="own"?OWN:WANT, c={};src.forEach(function(s){c[s[2]]=(c[s[2]]||0)+1});
    var cur=selT.value;
    selT.innerHTML='<option value="">All themes ('+src.length+')</option>'+Object.keys(c).sort().map(function(t){return '<option value="'+esc(t)+'">'+esc(t)+' ('+c[t]+')</option>'}).join("");
    selT.value=c[cur]?cur:"";
  }
  function renderSets(){
    var src=lgList==="own"?OWN:WANT, t=selT.value, q=lq.value.trim().toLowerCase(), s=selS.value;
    var list=src.filter(function(x){return (!t||x[2]===t)&&(!q||(x[0]+" "+x[1]+" "+x[3]).toLowerCase().indexOf(q)>=0)});
    list.sort(function(a,b){return s==="pieces"?b[5]-a[5]:s==="new"?b[4]-a[4]||b[5]-a[5]:s==="old"?a[4]-b[4]||a[0].localeCompare(b[0],undefined,{numeric:true}):a[0].localeCompare(b[0],undefined,{numeric:true})});
    var pcs=list.reduce(function(n,x){return n+x[5]},0);
    lcount.textContent=list.length?(list.length+(list.length===1?" set":" sets")+" · "+num(pcs)+" pieces"):"No sets match. Try another theme or search.";
    grid.className="shelf3"+(lgList==="want"?" wish":"");
    grid.innerHTML=list.map(function(x){
      var b=brick(x[2]);
      return '<article class="lcard"><div class="lbox bk-'+b+'"><img class="limg" src="https://images.brickset.com/sets/images/'+(String(x[0]).indexOf("-")>0?x[0]:x[0]+"-1")+'.jpg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add(\'noimg\');this.remove()"><span class="lnum">'+esc(x[0])+'</span><span class="lyr">'+x[4]+'</span>'+(lgList==="want"?'<span class="lwant">Wanted</span>':"")+'</div><div class="lbody"><span class="lth">'+esc(x[2])+(x[3]&&x[3]!=="Miscellaneous"&&x[3]!=="General"?' · '+esc(x[3]):"")+'</span><h3>'+esc(x[1])+'</h3><p class="lpc"><b>'+num(x[5])+'</b> pieces'+(x[6]?' · <b>'+x[6]+'</b> minifig'+(x[6]>1?"s":""):"")+'</p></div></article>';
    }).join("");
  }
  function setTab(which){
    lgList=which;
    [["own","tab-own"],["want","tab-want"]].forEach(function(p){var b=document.getElementById(p[1]);b.setAttribute("aria-selected",String(p[0]===which))});
    grid.setAttribute("aria-labelledby",which==="own"?"tab-own":"tab-want");
    fillThemes();renderSets();
  }
  document.getElementById("tab-own").addEventListener("click",function(){setTab("own")});
  document.getElementById("tab-want").addEventListener("click",function(){setTab("want")});
  selT.addEventListener("change",renderSets);selS.addEventListener("change",renderSets);lq.addEventListener("input",renderSets);
  setTab("own");
  /* ===== Training log, live from Strava ===== */
  (function(){
    var box=document.getElementById("tl"); if(!box)return;
    fetch("data/running.json",{cache:"no-store"}).then(function(r){return r.ok?r.json():null}).catch(function(){return null}).then(function(d){
      if(!d||!d.totals)return;
      box.hidden=false;
      function n(x){return Number(x).toLocaleString("en-US")}
      function pace(s){if(!s)return "";var m=Math.floor(s/60),ss=Math.round(s%60);return m+":"+(ss<10?"0":"")+ss+"/mi"}
      function day(iso){var p=iso.split("-");return new Date(+p[0],+p[1]-1,+p[2]).toLocaleDateString("en-US",{month:"short",day:"numeric"})}
      document.getElementById("tl-miles").textContent=n(d.totals.miles);
      document.getElementById("tl-runs").textContent=n(d.totals.runs);
      document.getElementById("tl-strength").textContent=n(d.totals.strength);
      document.getElementById("tl-week").textContent=d.week?d.week.miles:"0";
      if(d.updated){var u=new Date(d.updated);document.getElementById("tl-upd").textContent=" · updated "+u.toLocaleDateString("en-US",{month:"short",day:"numeric"})+", "+u.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"})}
      var max=Math.max.apply(null,d.weeks.map(function(w){return w.miles}).concat([10]));
      var bars=document.getElementById("tl-bars");
      bars.setAttribute("aria-label","Miles per week for the last 16 weeks: "+d.weeks.map(function(w){return day(w.start)+" "+w.miles}).join(", "));
      bars.innerHTML=d.weeks.map(function(w,i){
        var h=Math.round(w.miles/max*100),dots="";for(var k=0;k<Math.min(w.strength,5);k++)dots+="<i></i>";
        return '<div class="tlb'+(i===d.weeks.length-1?" now":"")+'" title="Week of '+day(w.start)+': '+w.miles+' mi, '+w.runs+' runs, '+w.strength+' strength"><span class="tlv">'+(w.miles?Math.round(w.miles):"")+'</span><span class="tlc" style="height:'+h+'%"></span><span class="tld">'+dots+'</span><span class="tlx">'+(i%4===0||i===d.weeks.length-1?day(w.start):"")+'</span></div>';
      }).join("");
      document.getElementById("tl-list").innerHTML=d.recent.map(function(r){
        return '<li><span class="tlr-d">'+day(r.date)+'</span><span class="tlr-n">'+(r.type==="TrailRun"?"Trail · ":"")+r.name.replace(/[<>&]/g,"")+'</span><span class="tlr-m">'+r.miles.toFixed(1)+' mi</span><span class="tlr-p">'+pace(r.pace)+'</span></li>';
      }).join("");
    });
  })();
})();
