(function(){
  var y=document.getElementById('y'); if(y) y.textContent=new Date().getFullYear();

  var nav=document.getElementById('nav');
  var onScroll=function(){ nav.classList.toggle('solid', window.scrollY>20); };
  onScroll(); window.addEventListener('scroll',onScroll,{passive:true});

  var burger=document.querySelector('.burger'), mob=document.querySelector('.mob');
  if(burger&&mob){
    burger.addEventListener('click',function(){
      var open=burger.getAttribute('aria-expanded')==='true';
      burger.setAttribute('aria-expanded',String(!open));
      mob.hidden=open;
    });
    mob.addEventListener('click',function(e){ if(e.target.tagName==='A'){burger.setAttribute('aria-expanded','false');mob.hidden=true;} });
  }

  var tabs=document.querySelectorAll('.tab');
  var items=document.querySelectorAll('.item');
  tabs.forEach(function(t){
    t.addEventListener('click',function(){
      tabs.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-selected','false');});
      t.classList.add('on'); t.setAttribute('aria-selected','true');
      var cat=t.getAttribute('data-cat');
      items.forEach(function(it){
        var show = cat==='all' || it.getAttribute('data-cat')===cat;
        it.classList.toggle('hide',!show);
      });
    });
  });

  var form=document.querySelector('.book-form');
  var msg=form&&form.querySelector('.form-msg');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var name=form.name.value.trim(), phone=form.phone.value.trim(), date=form.date.value, time=form.time.value;
      msg.classList.remove('err');
      if(name.length<2){ msg.classList.add('err'); msg.textContent='اكتب اسمك الأول.'; return; }
      if(!/^0?1[0-9]{9}$/.test(phone.replace(/\s|-/g,''))){ msg.classList.add('err'); msg.textContent='رقم الموبايل مش مظبوط (11 رقم يبدأ ب01).'; return; }
      if(!date||!time){ msg.classList.add('err'); msg.textContent='اختار اليوم والساعة.'; return; }
      msg.textContent='تم استلام طلب الحجز يا '+name+' — ده نموذج تجريبي، مفيش بيانات اتبعتت.';
      form.reset();
    });
  }

  if('IntersectionObserver' in window){
    var els=document.querySelectorAll('.head, .item, .story-art, .story-copy, .book-copy, .book-form, .visit-in > *');
    els.forEach(function(el,i){
      if(el.getBoundingClientRect().top<window.innerHeight*.9) return;
      el.classList.add('rv'); el.style.transitionDelay=(i%3)*80+'ms';
    });
    var io=new IntersectionObserver(function(en){
      en.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{threshold:.1,rootMargin:'0px 0px -6% 0px'});
    document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});
  }
})();
