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
