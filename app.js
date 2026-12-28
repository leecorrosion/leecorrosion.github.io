'use strict';
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => Array.from(root.querySelectorAll(s));
const pageIds=['home','members','research','publications','access'];
const pageNames={home:'Home',members:'Member',research:'Research',publications:'Publication',access:'Access'};
const data=window.LAB_CONTENT;
function el(tag, cls, text){const n=document.createElement(tag); if(cls)n.className=cls;if(text!==undefined)n.textContent=String(text??'');return n;}
function setLines(node, lines){node.replaceChildren();(Array.isArray(lines)?lines:[lines]).forEach((line,i)=>{if(i)node.append(el('br'));node.append(document.createTextNode(String(line??'')));});}
function validImage(path){return typeof path==='string'&&(/^assets\/[\w.\-]+\.(?:png|jpe?g|webp|gif)$/i.test(path)||(/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/i.test(path)&&path.length<=1800000));}
function linkURL(value){try{const u=new URL(value);return u.protocol==='https:'?u.href:null;}catch{return null;}}
function setExternal(a,url){const safe=linkURL(url);if(safe)a.href=safe;else a.removeAttribute('href');}
function navTo(page,{reset=true}={}){if(!pageIds.includes(page))page='home';$$('.page').forEach(p=>{const active=p.id===page;p.classList.toggle('active',active);p.hidden=!active;});$$('.nav a').forEach(a=>{if(a.dataset.page===page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});document.title=page==='home'?'Lee Corrosion Research Group | Changwon National University':pageNames[page]+' | Lee Corrosion Research Group · CWNU';if(reset)$('#'+page).scrollTop=0;scheduleVisualLayout();}
function fromHash(){return location.hash.slice(1)||'home';}
function timeline(items){const box=el('div','timeline');items.forEach(item=>{const row=el('div','timeline-row');row.append(el('time','',item.period),el('div','',item.detail));box.append(row);});return box;}
function memberRow(m,key){const row=el('article','member-row');if(key)row.dataset.veKey=key;const name=el('div','name',m.name);if(m.korean){const kr=el('span','kr',m.korean);kr.lang='ko';name.append(kr);}row.append(name,el('div','duration',m.period));return row;}
function renderMembers(){const p=data.profile, box=$('#faculty-content');const pi=el('section','pi-record'),identity=el('div','pi-identity');const name=el('h2','',p.name);if(p.korean){const kr=el('span','kr',p.korean);kr.lang='ko';name.append(kr);}identity.append(el('p','role',p.role),name);pi.append(identity,el('p','pi-affil',p.affiliation));const details=el('div','profile-section');const grid=el('div','pi-grid');const left=el('div','cv-col'),right=el('div','cv-col');left.append(el('h3','cv-heading','Education'),timeline(p.education),el('h3','cv-heading cv-career','Career'),timeline(p.career));right.append(el('h3','cv-heading','Professional activities'),timeline(p.activities));grid.append(left,right);details.append(grid);box.replaceChildren(pi,details);const students=$('#students-content');students.replaceChildren();for(const [gi,group] of data.members.students.entries()){if(!group.people.length)continue;const section=el('section','member-listing');section.append(el('h3','',group.degree));for(const [mi,member] of group.people.entries())section.append(memberRow(member,`student:${gi}:${mi}`));students.append(section);}const alumni=$('#alumni-content');alumni.replaceChildren(...data.members.alumni.map((member,i)=>memberRow(member,`alumni:${i}`)));}
function authorMarkup(parent,text){const re=/(\bJS\s+Lee\b|\*)/gi;let pos=0;for(const match of String(text).matchAll(re)){parent.append(document.createTextNode(text.slice(pos,match.index)));parent.append(el('strong',match[0]==='*'?'author-star':'author-highlight',match[0]));pos=match.index+match[0].length;}parent.append(document.createTextNode(text.slice(pos)));}
function doiURL(doi){if(typeof doi!=='string')return null;const v=doi.trim().replace(/^https?:\/\/(?:dx\.)?doi\.org\//i,'');return /^10\.\d{4,9}\/[^\s]+$/i.test(v)?'https://doi.org/'+v:null;}
function publicationRow(p){const row=el('article','paper');row.dataset.veKey='paper:'+data.publications.indexOf(p);row.dataset.year=String(p.year);const title=el('div','paper-title');const href=doiURL(p.doi);if(href){const a=el('a','',p.title);a.href=href;a.target='_blank';a.rel='noopener noreferrer';title.append(a);}else{title.textContent=p.title;}const meta=el('div','paper-meta');authorMarkup(meta,p.citation);row.append(title,meta);return row;}
function renderPublications(){const pubs=data.publications.slice().sort((a,b)=>Number(b.year)-Number(a.year));const years=[...new Set(pubs.map(p=>String(p.year)))];const nav=$('#yearnav'),select=$('#pub-year'),groups=$('#paper-groups');nav.replaceChildren();select.replaceChildren(new Option('All years','all'));groups.replaceChildren();for(const y of years){const link=el('a','',y);link.href='#year-'+y;link.dataset.yearjump=y;nav.append(link);select.add(new Option(y,y));const g=el('section','pub-group');g.dataset.group=y;g.id='year-'+y;g.append(el('h2','',y));for(const p of pubs)if(String(p.year)===y)g.append(publicationRow(p));groups.append(g);}filterPubs();}
function filterPubs(){const q=$('#pub-search').value.trim().toLowerCase(),y=$('#pub-year').value;let count=0;for(const group of $$('.pub-group')){let local=0;for(const paper of $$('.paper',group)){const visible=(y==='all'||paper.dataset.year===y)&&(!q||paper.textContent.toLowerCase().includes(q));paper.hidden=!visible;if(visible){count++;local++;}}group.hidden=local===0;}$('#result-count').textContent=count+' publication'+(count===1?'':'s');$('#no-results').hidden=count!==0;}
function scale(value,min,max,backup=100){const n=Number(value);return Number.isFinite(n)?Math.min(max,Math.max(min,n)):backup;}
function renderSite(){const s=data.site;const root=document.documentElement;const prop=(k,v,min,max,defaultValue=100)=>root.style.setProperty(k,String(scale(v,min,max,defaultValue)/100));
for(const [k,propName,min,max] of [['homeTitleScale','--home-title-scale',80,115],['homePIScale','--home-pi-scale',80,120],['homeAffiliationScale','--home-affil-scale',80,115],['brandScale','--brand-scale',80,110],['homeImageScale','--home-image-scale',25,100],['researchImageScale','--research-image-scale',40,100],['campusImageScale','--campus-image-scale',50,100],['memberTextScale','--member-text-scale',85,115],['publicationTextScale','--paper-text-scale',85,115],['accessTextScale','--access-text-scale',85,110]])prop(propName,s[k],min,max);
root.style.setProperty('--marker-x',scale(s.pointerX,4,98,90.1)+'%');root.style.setProperty('--marker-y',scale(s.pointerY,5,95,51.7)+'%');$('#building-link').classList.toggle('pointer-left',scale(s.pointerX,4,98,90.1)<25);
for(const [id,key] of [['brand-name','brandName'],['brand-affiliation','brandAffiliation'],['member-heading','memberHeading'],['publication-heading','publicationHeading'],['access-heading','accessHeading'],['faculty-heading','facultyHeading'],['students-heading','studentsHeading'],['alumni-heading','alumniHeading'],['building-en','buildingEn'],['building-ko','buildingKo']])if(typeof s[key]==='string'&&s[key].trim())$('#'+id).textContent=s[key];
setLines($('#home-title'),Array.isArray(s.homeTitle)&&s.homeTitle.length?s.homeTitle:['Corrosion','Research Group']);if(typeof s.researchAlt==='string')$('#research-image').alt=s.researchAlt;if(typeof s.campusAlt==='string')$('#campus-image').alt=s.campusAlt;
$('#home-pi').textContent=s.homePI;setLines($('#home-affiliation'),s.affiliation);const home=$('#home-image-slot');if(validImage(s.homeImage)){const img=el('img');img.src=s.homeImage;img.alt=s.homeImageAlt||'Research group artwork';home.replaceChildren(img);home.removeAttribute('aria-hidden');}else{home.replaceChildren();home.setAttribute('aria-hidden','true');}if(validImage(s.researchImage))$('#research-image').src=s.researchImage;if(validImage(s.campusImage))$('#campus-image').src=s.campusImage;const campus=$('#campus-image');const aspect=()=>{if(campus.naturalWidth&&campus.naturalHeight){const ratio=campus.naturalWidth/campus.naturalHeight;root.style.setProperty('--campus-ratio',String(ratio));root.style.setProperty('--campus-native',campus.naturalWidth+'px');}};campus.addEventListener('load',aspect);if(campus.complete)aspect();setExternal($('#scholar-link'),s.scholarURL);setExternal($('#building-link'),s.departmentURL);setLines($('#address'),s.address);const coordinates=String(s.coordinates||'');$('#coordinates').textContent=coordinates;const url='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(coordinates);setExternal($('#map-link'),url);setExternal($('#coordinate-link'),url);}
function init(){if(!data||!data.profile||!data.members||!Array.isArray(data.publications)){const b=el('p','noscript','The content file could not be loaded.');$('#home').append(b);return;}renderSite();renderMembers();renderPublications();navTo(fromHash());}
document.addEventListener('click',e=>{const a=e.target.closest('a[data-page]');if(a){const page=a.dataset.page;if(page===fromHash()){e.preventDefault();navTo(page);}return;}const year=e.target.closest('a[data-yearjump]');if(year){e.preventDefault();$('#pub-year').value='all';$('#pub-search').value='';filterPubs();$('#year-'+year.dataset.yearjump)?.scrollIntoView({behavior:'auto',block:'start'});}});
window.addEventListener('hashchange',()=>navTo(fromHash()));
$('#pub-search').addEventListener('input',filterPubs);$('#pub-year').addEventListener('change',filterPubs);
const dialog=$('#image-dialog'),zoomButton=$('#zoom-image'),zoomArea=$('.dialog-image');function setZoom(enabled){const im=$('#expanded-image');if(enabled&&im.naturalWidth){im.style.width=im.naturalWidth+'px';im.style.height='auto'}else{im.style.removeProperty('width');im.style.removeProperty('height')}zoomArea.classList.toggle('zoomed',enabled);zoomButton.setAttribute('aria-pressed',String(enabled));zoomButton.textContent=enabled?'Fit image':'Original size';zoomArea.scrollTop=0;zoomArea.scrollLeft=0;}$('#enlarge-research').addEventListener('click',()=>{$('#expanded-image').src=$('#research-image').src;setZoom(false);dialog.showModal();});$('#expanded-image').addEventListener('load',()=>{if(zoomArea.classList.contains('zoomed'))setZoom(true)});zoomButton.addEventListener('click',()=>setZoom(!zoomArea.classList.contains('zoomed')));$('#close-image').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
// Responsive, bounded layout adjustments stored in content.js.
const visualTargets = {
  'home-copy':{type:'move',bound:'.home-layout'},
  'home-pi':{type:'text'},'home-title':{type:'text'},'home-affiliation':{type:'text'},
  'home-art':{type:'move',selector:'#home-image-slot img',bound:'#home-image-slot'},
  'brand-name':{type:'text'},'brand-affiliation':{type:'text'},
  'member-heading':{type:'text'},'faculty-heading':{type:'text'},'students-heading':{type:'text'},'alumni-heading':{type:'text'},
  'pi-identity':{type:'text',selector:'.pi-identity'},'pi-affil':{type:'text',selector:'.pi-affil'},
  'research-image':{type:'move',bound:'.research-picture'},
  'publication-heading':{type:'text'},'scholar-link':{type:'text'},
  'access-heading':{type:'text'},'map-link':{type:'text'},
  'campus-guide':{type:'move',selector:'.campus-guide',bound:'.access-map-stage'},
  'building-link':{type:'marker'},'address':{type:'text'},'coordinates':{type:'text'}
};
const visualNode=key=>$(visualTargets[key]?.selector||'#'+key);
const visualMode=()=>window.innerWidth<=820?'mobile':'pc';
const visualClamp=(v,a,b,d=0)=>Number.isFinite(Number(v))?Math.min(b,Math.max(a,Number(v))):d;
const visualOriginal=new WeakMap();
function resetVisualStyle(node){const prev=visualOriginal.get(node);if(prev){for(const [key,value] of Object.entries(prev))node.style[key]=value;visualOriginal.delete(node);}}
function visualStyle(node,key,value){if(!visualOriginal.has(node))visualOriginal.set(node,{});const prev=visualOriginal.get(node);if(!(key in prev))prev[key]=node.style[key];node.style[key]=value;}
function visualBoundary(key,node){const spec=visualTargets[key],container=$(spec.bound);if(!container)return null;const b=container.getBoundingClientRect();let left=b.left,top=b.top,right=b.right,bottom=b.bottom;
  if(key==='home-copy') {const art=$('#home-image-slot').getBoundingClientRect();const cs=getComputedStyle(container);left+=parseFloat(cs.paddingLeft)||0;right-=parseFloat(cs.paddingRight)||0;top+=parseFloat(cs.paddingTop)||0;bottom-=parseFloat(cs.paddingBottom)||0;
    if(art.top>node.getBoundingClientRect().bottom-2)bottom=Math.min(bottom,art.top-4);else if(art.left>node.getBoundingClientRect().right-2)right=Math.min(right,art.left-4);}
  return {left,top,right,bottom,width:Math.max(1,right-left),height:Math.max(1,bottom-top)};
}
function visualTranslate(key,node,x,y){const b=visualBoundary(key,node);if(!b)return;node.style.translate='none';const r=node.getBoundingClientRect();const maxX=Math.max(0,b.right-r.right),minX=Math.min(0,b.left-r.left),maxY=Math.max(0,b.bottom-r.bottom),minY=Math.min(0,b.top-r.top);const dx=visualClamp(x,-100,100)*(x<0?-minX:maxX)/100,dy=visualClamp(y,-100,100)*(y<0?-minY:maxY)/100;visualStyle(node,'translate',`${dx}px ${dy}px`);}
function applyVisualLayout(){const mode=visualMode(),layout=data.site.visualLayout?.[mode]||{};
  for(const key of Object.keys(visualTargets)){const n=visualNode(key);if(n)resetVisualStyle(n);}
  for(const n of $$('.pi-identity h2,.pi-identity .role'))resetVisualStyle(n);
  for(const [key,base,variable,min] of [['home-art','homeImageScale','--home-image-scale',25],['research-image','researchImageScale','--research-image-scale',40],['campus-guide','campusImageScale','--campus-image-scale',50]]){
    const v=visualClamp(layout[key]?.imageScale??data.site[base],min,100,100);document.documentElement.style.setProperty(variable,String(v/100));
  }
  // Font, spacing and width are applied before calculating safe drag bounds.
  for(const [key,entry] of Object.entries(layout)){const spec=visualTargets[key];if(!spec||!entry||typeof entry!=='object')continue;const n=visualNode(key);if(!n||!n.getClientRects().length)continue;
    if(spec.type==='text'){
      const sz=visualClamp(entry.font,70,130,100);if(sz!==100){const targets=key==='pi-identity'?$$('h2,.role',n):[n];for(const item of targets)visualStyle(item,'fontSize',(parseFloat(getComputedStyle(item).fontSize)*sz/100)+'px');}
      if(['left','center','right'].includes(entry.align))visualStyle(n,'textAlign',entry.align);
      const gap=visualClamp(entry.gap,0,26);if(gap)visualStyle(n,'marginTop',(parseFloat(getComputedStyle(n).marginTop)||0)+gap+'px');
      if(entry.lineHeight)visualStyle(n,'lineHeight',String(visualClamp(entry.lineHeight,110,180,135)/100));
    }
    if(key==='home-copy'&&entry.width&&entry.width!==100)visualStyle(n,'width',visualClamp(entry.width,70,100,100)+'%');
  }
  for(const [key,entry] of Object.entries(layout)){if(visualTargets[key]?.type!=='move'||!entry)continue;const n=visualNode(key);if(!n||!n.getClientRects().length)continue;visualStyle(n,'translate','none');visualTranslate(key,n,visualClamp(entry.x,-100,100),visualClamp(entry.y,-100,100));}
}
let visualTick=0;function scheduleVisualLayout(){cancelAnimationFrame(visualTick);visualTick=requestAnimationFrame(applyVisualLayout);}
window.addEventListener('resize',scheduleVisualLayout);
document.addEventListener('load',e=>{if(e.target instanceof HTMLImageElement)scheduleVisualLayout()},true);

init();
