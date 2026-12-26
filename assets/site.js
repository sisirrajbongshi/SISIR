    (function(){
      var html=document.documentElement, tt=document.getElementById("themeToggle");
      var saved=null; try{saved=localStorage.getItem("theme")}catch(e){}
      if(saved) html.setAttribute("data-theme",saved);
      function icon(){tt.innerHTML=html.getAttribute("data-theme")==="dark"?'<i class="fa-solid fa-sun"></i>':'<i class="fa-solid fa-moon"></i>'}
      icon();
      tt.addEventListener("click",function(){
        var d=html.getAttribute("data-theme")==="dark"; var n=d?"light":"dark";
        html.setAttribute("data-theme",n); try{localStorage.setItem("theme",n)}catch(e){} icon();
      });
      var mt=document.getElementById("menuToggle"), nl=document.getElementById("navLinks");
      mt.addEventListener("click",function(){var o=nl.classList.toggle("open");mt.setAttribute("aria-expanded",o)});
      nl.addEventListener("click",function(e){if(e.target.tagName==="A"){nl.classList.remove("open");mt.setAttribute("aria-expanded","false")}});
      var els=document.querySelectorAll(".reveal");
      if("IntersectionObserver" in window){
        var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.08});
        els.forEach(function(el){io.observe(el)});
      } else {els.forEach(function(el){el.classList.add("in")})}
    })();
  