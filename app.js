(function(){
  var tabs=[].slice.call(document.querySelectorAll('.tabs .tab'));
  var panels=[].slice.call(document.querySelectorAll('.panel'));
  function go(n){
    n=String(n);
    tabs.forEach(function(t){
      var on=t.getAttribute('data-t')===n;
      t.className='tab'+(on?' on':'');
      t.setAttribute('aria-selected',on?'true':'false');
    });
    panels.forEach(function(p){p.className='panel'+(p.id==='tab'+n?' on':'');});
    if(window.scrollY>80){window.scrollTo({top:0,behavior:'smooth'});}
  }
  tabs.forEach(function(t){t.addEventListener('click',function(){go(t.getAttribute('data-t'));});});

  [].slice.call(document.querySelectorAll('.chk li')).forEach(function(li){
    li.setAttribute('role','checkbox');
    li.setAttribute('tabindex','0');
    li.setAttribute('aria-checked','false');
    function tog(){
      var on=li.classList.toggle('on');
      li.setAttribute('aria-checked',on?'true':'false');
    }
    li.addEventListener('click',tog);
    li.addEventListener('keydown',function(e){
      if(e.key==='Enter'||e.key===' '){e.preventDefault();tog();}
    });
  });

  var cfgEl=document.getElementById('ptcalc-cfg');
  if(!cfgEl){return;}
  var L=JSON.parse(cfgEl.textContent);
  var q=function(id){return document.getElementById(id);};
  var korState=1, plusState=0;
  function seg(id, cb){
    var bs=[].slice.call(document.querySelectorAll('#'+id+' button'));
    bs.forEach(function(b){
      b.addEventListener('click',function(){
        bs.forEach(function(x){x.className=(x===b?'on':'');});
        cb(Number(b.getAttribute('data-v')));
      });
    });
  }
  seg('pt-kor', function(v){korState=v; calc();});
  seg('pt-plus', function(v){plusState=v; calc();});
  q('pt-track').addEventListener('change', calc);
  function calc(){
    var track=Number(q('pt-track').value), kor=(korState===1), plus=(plusState===1);
    var weekday, weekend;
    if(track===0){
      weekday = !kor ? 10 : (plus ? 25 : 20);
      weekend = L.weekend_d4.replace('{h}', String(weekday));
    } else if(track===1 || track===2){
      weekday = !kor ? 10 : (plus ? 30 : 25);
      weekend = L.weekend_free;
    } else {
      weekday = !kor ? 15 : (plus ? 35 : 30);
      weekend = L.weekend_free;
    }
    q('pt-weekday').textContent = L.hours.replace('{h}', String(weekday));
    q('pt-weekend').textContent = weekend;
    var msg, cls;
    if(!kor){
      msg = L.msg_not; cls='warn';
      if(plus){ msg += '<br>' + L.msg_plus_ignored; }
    } else {
      msg = L.msg_met; cls='okmsg';
    }
    if(track===0){ msg += '<br>' + L.msg_d4_weekend; }
    q('pt-msg').innerHTML = '<div class="'+cls+'">'+msg+'</div>';
  }
  calc();
})();
