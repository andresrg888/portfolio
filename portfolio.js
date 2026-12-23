const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const work = $("#work");
const dialog = $("#project");
const zoom = $("#zoom");
const area = $("#project-body");
const media = "assets/work/";
const menu = $(".menu");
const filters = $(".filters");
let current, trigger, returnHash, storedFocus;
let device = "desktop", step = 0, after = true;
const kind = p => p.client ? "Client project" : "Concept project";
const ext = (url, label, style="under") =>
  '<a class="'+style+'" href="'+url+'" target="_blank" rel="noopener">'+label+' <span aria-hidden="true">↗</span></a>';

menu.onclick = () => {
  const expand=menu.getAttribute("aria-expanded")!=="true";
  menu.setAttribute("aria-expanded",String(expand));
  if(expand)$("#nav a").focus({preventScroll:true});
};
document.addEventListener("click", e => {
  if (!menu.contains(e.target)) menu.setAttribute("aria-expanded", "false");
});
document.addEventListener("keydown", e => {
  if(e.key==="Escape" && menu.getAttribute("aria-expanded")==="true"){
    menu.setAttribute("aria-expanded","false");
    menu.focus();
  }
});

// Keep links to the websites independent of the local screen previews.
function card(p, index) {
  const preview = (p.deck || p.brand) ? p.screens[2][1] : p.screens?.[0][1] || (p.lessons && 'lesson-3.webp');
  const mock = p.routes ? '<span class="routing-cover"><b>New inquiry</b><i></i><b>Sales</b><b>Service</b><b>Billing</b></span>' :
    '<img class="cover" src="'+media+p.cover+'" loading="'+(index<2?'eager':'lazy')+'" alt=""><span class="peek" aria-hidden="true"><span class="mini"><span class="dots"></span><img data-src="'+media+preview+'" alt=""></span></span>';
  return '<article class="case" data-id="'+p.id+'" data-category="'+p.category+'">'+
    '<button class="open" type="button" aria-label="Explore '+p.title+' · '+kind(p)+'">'+
    '<span class="photo">'+mock+'</span>'+
    '<span class="meta"><span>'+kind(p)+'</span><span class="break"> / </span>'+p.service+'</span>'+
    '<span class="case-title">'+p.title+'<span class="launch" aria-hidden="true">↗</span></span></button></article>';
}
// Existing design bookmarks still open the original viewer, without loading those cards on the homepage.
const interactiveProjects = projects.filter(p=>Object.hasOwn(categories,p.category));
$("#gallery").innerHTML = interactiveProjects.map(card).join("");
filters.innerHTML = Object.entries(categories).map(([key,label]) =>
  '<button type="button" data-filter="'+key+'" aria-pressed="'+(key==="all")+'">'+label+'</button>').join("");

function filter(key) {
  let count=0;
  $$(".case").forEach(el=>{
    el.hidden=key!=="all" && el.dataset.category!==key;
    if (!el.hidden) count++;
  });
  $("#gallery").hidden=count===0;
  $("#data").hidden=!(key==="all"||key==="data");
  if(!$("#data").hidden) count+=$$(".analysis article").length;
  $$("[data-filter]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter===key)));
  $("#results").textContent=String(count)+(count===1?" project":" projects")+" · "+categories[key];
}
filters.onclick=e=>{
  const b=e.target.closest("[data-filter]");
  if(!b)return;
  filter(b.dataset.filter);
  history.replaceState(null,"","#work");
};
filter("all");

$$(".case").forEach(el=>{
  const btn=$("button",el);
  const load=()=>{
    const image=$("[data-src]",el);
    if(image){
      image.onload=()=>image.closest(".peek").classList.add("loaded");
      image.src=image.dataset.src;
      image.removeAttribute("data-src");
    }
  };
  btn.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")load()});
  btn.addEventListener("focus",load);
  btn.addEventListener("click",()=>{
    const id=el.dataset.id;
    trigger=btn;
    returnHash=location.hash;
    history.pushState({workPreview:true},"","#project-"+id);
    showProject(projects.find(p=>p.id===id));
  });
});

function choices(items, selected, action, title) {
  return '<div class="choices" role="group" aria-label="'+title+'">'+items.map((name,i)=>
    '<button type="button" data-action="'+action+'" data-value="'+i+'" aria-pressed="'+(i===selected)+'">'+name+'</button>'
  ).join("")+'</div>';
}

function showProject(p){
  current=p;
  device="desktop"; step=0; after=true;
  $("#kind").textContent=kind(p)+"  /  "+p.service;
  area.innerHTML='<div class="story"><div><h2 id="project-name">'+p.title+'<span>.</span></h2><h3>'+p.question+'</h3><p>'+p.story+'</p></div>'+
    (p.url ? '<div class="actions">'+ext(p.url,p.cta||"Live website","primary")+
    (p.caseId?ext("https://julul.com/work-"+p.caseId+"/","Case study"):"")+'</div>':"")+
    '</div><div class="viewer" id="viewer"></div>';
  renderViewer();
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
}
function renderViewer(){
  const p=current, viewer=$("#viewer");
  const focus=document.activeElement;
  const was=viewer.contains(focus)? [focus.dataset.action,focus.dataset.value] : null;
  let tools="", body="";
  if (p.mobile) tools+=choices(["Desktop","Mobile"],device==="desktop"?0:1,"device","Device preview");
  if (p.lessons) tools+=choices(["Before","After"],after?1:0,"version","Slide version");
  const screens=device==="mobile"?p.mobile:p.screens;
  const options=p.routes || p.lessons || screens;
  const controlLabel=device==="mobile"?"Choose a mobile screen":p.label;
  const steps=choices(options.map(a=>a[0]),step,"step",controlLabel);
  if (p.routes) {
    const [name,owner,task,detail]=p.routes[step];
    body='<div class="simulation" aria-live="polite"><div class="row"><span>Incoming request</span><strong>'+name+'</strong></div>'+
      '<span class="down" aria-hidden="true">↓</span><div class="row"><span>Assigned to</span><strong>'+owner+'</strong></div>'+
      '<div class="task"><small>Next task</small><h3>'+task+'</h3><p>'+detail+'</p></div></div>'+
      '<p class="caption">Local simulation. No customer data is collected or sent.</p>';
  } else {
    const [name,src,note,live] = p.lessons ?
      [(after?"After":"Before")+" · "+p.lessons[step][0],"lesson-"+(2+step*2+Number(after))+".webp",p.lessons[step][1]] : screens[step];
    const alt=p.brand?p.title+" — "+name+". "+note:p.title+" — "+name+" "+(p.lessons||p.deck?"slide":device+" capture");
    const title=p.brand?name+" · "+(step+1)+" / "+screens.length:p.deck?p.title+" · "+(step+1)+" / "+screens.length:p.lessons?"Ferryfold Dispatch · "+name:new URL(live||p.url).hostname;
    const frameClass=p.brand?"brand-art":p.lessons||p.deck?"slide":device;
    body='<div class="stage '+frameClass+'"><button type="button" class="frame" data-action="zoom" aria-label="Enlarge '+alt+'">'+
      '<span class="chrome"><span class="dots"></span>'+title+'<span class="plus" aria-hidden="true">+</span></span>'+
      '<img class="screen" src="'+media+src+'" alt="'+alt+'"></button></div>'+
      '<div class="caption" aria-live="polite"><p>'+note+'</p>'+(live?ext(live,"Open this page"):"")+'</div>';
    if(step===p.marginStep) body+='<div class="profit-test"><label>Tableware margin <select id="margin">'+
      [36,36.5,37,37.5,38].map(n=>'<option value="'+n+'"'+(n===37.5?' selected':'')+'>'+n+'%</option>').join('')+
      '</select></label><output for="margin" aria-live="polite"></output></div>';
  }
  viewer.innerHTML='<div class="viewer-top"><strong>'+controlLabel+'</strong>'+tools+'</div>'+steps+body;
  if(p.deck || p.lessons || p.brand){
    const tabs=$$('[data-action="step"]',viewer);
    const group=tabs[0].parentElement;
    group.setAttribute("aria-keyshortcuts","ArrowLeft ArrowRight");
    group.onkeydown=e=>{
      if(!["ArrowLeft","ArrowRight"].includes(e.key)||e.altKey||e.metaKey||e.ctrlKey)return;
      e.preventDefault();
      step=(step+tabs.length+(e.key==="ArrowLeft"?-1:1))%tabs.length;
      renderViewer();
      $('[data-action="step"][aria-pressed="true"]',viewer).focus({preventScroll:true});
    };
  }
  const margin=$("#margin",viewer);
  if(margin){
    margin.onchange=()=>{
      const profit=Math.round(720000*Number(margin.value)/100);
      const usd=n=>"$"+n.toLocaleString("en-US");
      $("output",viewer).textContent=usd(profit)+" tableware gross profit. The store is "+usd(24000-(profit-252000))+" below budget.";
    };
    margin.onchange();
  }
  if(was) $('[data-action="'+was[0]+'"][data-value="'+was[1]+'"]',viewer)?.focus({preventScroll:true});
}
area.onclick=e=>{
  const b=e.target.closest("[data-action]");
  if(!b || b.getAttribute("aria-pressed")==="true") return;
  const i=Number(b.dataset.value);
  switch(b.dataset.action){
    case "zoom":{
      storedFocus=b;
      const img=$("img",b),big=$("img",zoom);
      big.alt=img.alt;
      big.src=img.src;
      zoom.showModal();
      $(".pan").scrollTo(0,0);
      return;
    }
    case "step": step=i;break;
    case "device": device=i?"mobile":"desktop";step=0;break;
    case "version": after=Boolean(i);break;
  }
  renderViewer();
};
$(".close",zoom).onclick=()=>zoom.close();
zoom.addEventListener("close",()=>{if(dialog.open)storedFocus?.focus({preventScroll:true})});
function closeProject(){
  if(history.state?.workPreview)history.back();
  else {
    history.replaceState(null,"",returnHash||"#work");
    dialog.close();
    if(returnHash==="#branding" || returnHash==="#presentations"){
      $(returnHash).scrollIntoView({block:"center"});
    }else work.scrollIntoView();
  }
}
$(".close",dialog).onclick=closeProject;
dialog.addEventListener("cancel",e=>{e.preventDefault();closeProject()});
dialog.addEventListener("close",()=>{
  trigger?.focus({preventScroll:true});
  trigger=null;
  area.replaceChildren();
});
for (const d of [dialog,zoom]) d.addEventListener("click",e=>{
  if(e.target!==d)return;
  const b=d.getBoundingClientRect();
  if(e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom)
    d===zoom?zoom.close():closeProject();
});
function handleHash(){
  const selected=projects.find(p=>location.hash==="#project-"+p.id);
  if(zoom.open) zoom.close();
  if(selected){
    trigger=$('[data-id="'+selected.id+'"] button');
    if(trigger?.closest("article").hidden) filter("all");
    if(!trigger){
      returnHash=selected.category==="branding"?"#branding":"#presentations";
      trigger=$(returnHash);
    }
    showProject(selected);
  }else if(dialog.open)dialog.close();
  if(location.hash==="#data" && $("#data").hidden)filter("data");
  if(location.hash==="#branding" || location.hash==="#presentations"){
    $(location.hash).scrollIntoView({block:"center"});
  }
}
window.addEventListener("hashchange",handleHash);
handleHash();
