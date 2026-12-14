(() => {
 const page = document.body.dataset.page;
 document.querySelectorAll(".main-nav a").forEach(a => { if(a.classList.contains("active")) a.setAttribute("aria-current","page"); });
 if(page==="maps"){
   const cards=[...document.querySelectorAll(".day-card")], buttons=[...document.querySelectorAll("[data-filter]")], search=document.querySelector("#day-search");
   let selected="all";
   const filter=()=>{const q=(search?.value||"").trim().toLowerCase();let count=0;cards.forEach(c=>{const match=(selected==="all"||c.dataset.city===selected)&&(!q||c.dataset.search.includes(q));c.hidden=!match;if(match)count++;});const n=document.querySelector("#map-count");if(n)n.textContent=count;const empty=document.querySelector(".empty-state");if(empty)empty.style.display=count?"none":"block";};
   buttons.forEach(b=>b.addEventListener("click",()=>{selected=b.dataset.filter;buttons.forEach(x=>x.classList.toggle("active",x===b));filter();}));
   search?.addEventListener("input",filter);
   const box=document.querySelector(".lightbox");
   document.querySelectorAll("[data-lightbox]").forEach(el=>el.addEventListener("click",()=>{box.querySelector("img").src=el.dataset.lightbox;box.classList.add("open");document.body.style.overflow="hidden";}));
   const close=()=>{box?.classList.remove("open");document.body.style.overflow="";};
   box?.addEventListener("click",e=>{if(e.target===box||e.target.closest("button"))close();});
   document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
 }
 if(page==="food"){
   let selected="all";const cards=[...document.querySelectorAll(".food-card")],buttons=[...document.querySelectorAll("[data-food-filter]")];
   const filter=()=>cards.forEach(c=>c.hidden=!(selected==="all"||c.dataset.city===selected));
   buttons.forEach(b=>b.addEventListener("click",()=>{selected=b.dataset.foodFilter;buttons.forEach(x=>x.classList.toggle("active",x===b));filter();}));
 }
 if(page==="reminders"){
   const key="brook-cherry-2027-reminders-v1",checks=[...document.querySelectorAll("[data-task]")];let saved={};
   try{saved=JSON.parse(localStorage.getItem(key)||"{}")}catch{}
   checks.forEach(c=>{c.checked=!!saved[c.dataset.task];c.closest(".reminder-item").classList.toggle("done",c.checked);c.addEventListener("change",()=>{saved[c.dataset.task]=c.checked;try{localStorage.setItem(key,JSON.stringify(saved))}catch{};c.closest(".reminder-item").classList.toggle("done",c.checked);update();});});
   const update=()=>{const done=checks.filter(c=>c.checked).length,total=checks.length,pct=total?done/total*100:0;const n=document.querySelector("#task-count"),bar=document.querySelector("#task-progress");if(n)n.textContent=done+" / "+total;if(bar)bar.style.width=pct+"%";};
   update();
 }
})();