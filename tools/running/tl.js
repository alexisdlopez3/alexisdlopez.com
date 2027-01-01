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
