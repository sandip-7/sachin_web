// Front-end portfolio demo. Change this passcode before local testing.
// IMPORTANT: a password in client-side JavaScript is not secure authentication.
const DEMO_ADMIN_PASSWORD = 'studio123';
const DB_NAME = 'personalPhotographyPortfolio';
const STORE_NAME = 'photos';
const starterPhoto = {id:'mountain-portrait',title:'Somewhere above the ordinary',category:'travel',src:'assets/mountain-viewpoint-portrait.png',starter:true};
let photos = [starterPhoto];
let selectedFiles = [];
let activeFilter = 'all';
let lightboxIndex = 0;
const $ = id => document.getElementById(id);

function openDB(){return new Promise((resolve,reject)=>{const request=indexedDB.open(DB_NAME,1);request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains(STORE_NAME))db.createObjectStore(STORE_NAME,{keyPath:'id'});};request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});}
async function loadSavedPhotos(){try{const db=await openDB();const rows=await new Promise((resolve,reject)=>{const tx=db.transaction(STORE_NAME,'readonly');const req=tx.objectStore(STORE_NAME).getAll();req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});photos=[starterPhoto,...rows.filter(p=>!p.starter)];}catch(e){console.warn('Local photo storage unavailable',e);}renderGallery();renderManageList();}
async function savePhoto(photo){const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction(STORE_NAME,'readwrite');tx.objectStore(STORE_NAME).put(photo);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});}
async function removePhoto(id){const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction(STORE_NAME,'readwrite');tx.objectStore(STORE_NAME).delete(id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});}
function categoryName(value){return ({travel:'TRAVEL',portraits:'PORTRAITS',moments:'MOMENTS'})[value]||'PHOTOGRAPHY';}
function renderGallery(){const gallery=$('gallery');const shown=photos.filter(p=>activeFilter==='all'||p.category===activeFilter);$('workCount').textContent=String(shown.length).padStart(2,'0')+' PHOTOGRAPH'+(shown.length===1?'':'S');gallery.innerHTML='';shown.forEach((p,i)=>{const card=document.createElement('button');card.className='photo-card';card.setAttribute('aria-label','Open '+p.title);const img=document.createElement('img');img.src=p.src;img.alt=p.title;const overlay=document.createElement('span');overlay.className='photo-overlay';const cat=document.createElement('span');cat.textContent=String(i+1).padStart(2,'0')+' / '+categoryName(p.category);const title=document.createElement('strong');title.textContent=p.title;const arrow=document.createElement('i');arrow.textContent='↗';overlay.append(cat,title,arrow);card.append(img,overlay);card.addEventListener('click',()=>openLightbox(p.id));gallery.append(card);});if(!shown.length){const empty=document.createElement('div');empty.className='gallery-note';empty.innerHTML='<p>No photographs in this collection yet.</p><small>Sign in to the admin area to add your work.</small>';gallery.append(empty);}if(shown.length===1){const note=document.createElement('div');note.className='gallery-note';note.innerHTML='<span class="note-number">COLLECTION IN PROGRESS</span><p>More stories are on their way.</p><small>New photographs will appear here as the collection grows.</small>';gallery.append(note);}}
function renderManageList(){const list=$('manageList');list.innerHTML='';$('manageCount').textContent=photos.length+' ITEM'+(photos.length===1?'':'S');photos.forEach(p=>{const row=document.createElement('div');row.className='manage-item';const img=document.createElement('img');img.src=p.src;const info=document.createElement('span');info.textContent=p.title;const small=document.createElement('small');small.textContent=categoryName(p.category)+(p.starter?' · INCLUDED PHOTO':p.external?' · URL LINK':' · LOCAL UPLOAD');info.append(small);row.append(img,info);if(!p.starter){const del=document.createElement('button');del.className='delete-photo';del.textContent='DELETE';del.addEventListener('click',async()=>{await removePhoto(p.id);photos=photos.filter(x=>x.id!==p.id);renderGallery();renderManageList();});row.append(del);}list.append(row);});}
function openLightbox(id){lightboxIndex=photos.findIndex(p=>p.id===id);showLightbox();$('lightbox').classList.add('open');$('lightbox').setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
function showLightbox(){const p=photos[lightboxIndex];if(!p)return;$('lightboxImage').src=p.src;$('lightboxImage').alt=p.title;$('lightboxCaption').textContent=p.title+' · '+categoryName(p.category);}
function closeLightbox(){$('lightbox').classList.remove('open');$('lightbox').setAttribute('aria-hidden','true');document.body.style.overflow='';}
function openAdmin(){ $('adminModal').classList.add('open');$('adminModal').setAttribute('aria-hidden','false');document.body.style.overflow='hidden'; }
function closeAdmin(){ $('adminModal').classList.remove('open');$('adminModal').setAttribute('aria-hidden','true');document.body.style.overflow=''; }
function showDashboard(){ $('loginView').hidden=true;$('dashboardView').hidden=false;renderManageList(); }
function showLogin(){ $('loginView').hidden=false;$('dashboardView').hidden=true;$('adminPassword').value=''; }
$('year').textContent=new Date().getFullYear();
$('menuToggle').addEventListener('click',()=>$('mainNav').classList.toggle('open'));
document.querySelectorAll('#mainNav a').forEach(a=>a.addEventListener('click',()=>$('mainNav').classList.remove('open')));
$('openAdmin').addEventListener('click',openAdmin);
document.querySelectorAll('[data-close="admin"]').forEach(el=>el.addEventListener('click',closeAdmin));
$('loginButton').addEventListener('click',()=>{if($('adminPassword').value===DEMO_ADMIN_PASSWORD){$('loginError').textContent='';showDashboard();}else{$('loginError').textContent='Incorrect password. Please try again.';}});
$('adminPassword').addEventListener('keydown',e=>{if(e.key==='Enter')$('loginButton').click();});
$('logoutButton').addEventListener('click',showLogin);
document.querySelectorAll('[data-collection]').forEach(card=>card.addEventListener('click',()=>{const category=card.dataset.collection;document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b.dataset.filter===category);});activeFilter=category;renderGallery();$('work').scrollIntoView({behavior:'smooth'});}));
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');activeFilter=btn.dataset.filter;renderGallery();}));
$('lightboxClose').addEventListener('click',closeLightbox);$('lightbox').addEventListener('click',e=>{if(e.target===$('lightbox'))closeLightbox();});
$('lightboxPrev').addEventListener('click',()=>{lightboxIndex=(lightboxIndex-1+photos.length)%photos.length;showLightbox();});$('lightboxNext').addEventListener('click',()=>{lightboxIndex=(lightboxIndex+1)%photos.length;showLightbox();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeLightbox();closeAdmin();}if($('lightbox').classList.contains('open')&&e.key==='ArrowRight')$('lightboxNext').click();if($('lightbox').classList.contains('open')&&e.key==='ArrowLeft')$('lightboxPrev').click();});
function acceptFiles(files){selectedFiles=Array.from(files).filter(f=>['image/jpeg','image/png','image/webp'].includes(f.type));$('uploadStatus').textContent=selectedFiles.length+' image(s) ready to add.';}
$('photoInput').addEventListener('change',e=>acceptFiles(e.target.files));
const zone=$('uploadZone');['dragenter','dragover'].forEach(type=>zone.addEventListener(type,e=>{e.preventDefault();zone.classList.add('drag');}));['dragleave','drop'].forEach(type=>zone.addEventListener(type,e=>{e.preventDefault();zone.classList.remove('drag');}));zone.addEventListener('drop',e=>acceptFiles(e.dataTransfer.files));
$('savePhotos').addEventListener('click',async()=>{if(!selectedFiles.length){$('uploadStatus').textContent='Choose at least one image first.';return;}const title=$('photoTitle').value.trim();const category=$('photoCategory').value;try{for(let i=0;i<selectedFiles.length;i++){const file=selectedFiles[i];const dataUrl=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);});const photo={id:'photo-'+Date.now()+'-'+i,title:title||file.name.replace(/\.[^.]+$/,''),category,src:dataUrl,blobType:file.type};await savePhoto(photo);photos.push(photo);}const count=selectedFiles.length;selectedFiles=[];$('photoInput').value='';$('photoTitle').value='';$('uploadStatus').textContent=count+' photograph(s) added to this browser.';renderGallery();renderManageList();}catch(err){console.error(err);$('uploadStatus').textContent='Could not save photos. Try smaller image files.';}});
loadSavedPhotos();


// Add an externally hosted image by URL. Google Drive files must be shared as
// "Anyone with the link" (Viewer). Google Photos album share pages are not image URLs.
function normalizeImageUrl(raw){
  let url;
  try{url=new URL(raw.trim());}catch{return null;}
  if(!['https:','http:'].includes(url.protocol))return null;
  const host=url.hostname.toLowerCase();
  if(host==='drive.google.com'||host==='docs.google.com'){
    let id='';
    const match=url.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if(match)id=match[1];
    if(!id)id=url.searchParams.get('id')||'';
    if(id)return 'https://drive.google.com/uc?export=view&id='+encodeURIComponent(id);
  }
  if(host==='photos.google.com'||host==='photos.app.goo.gl')return null;
  return url.href;
}
$('addUrlPhoto').addEventListener('click',async()=>{
  const raw=$('photoUrl').value.trim();
  const src=normalizeImageUrl(raw);
  if(!src){$('uploadStatus').textContent=/photos\.google\.com|photos\.app\.goo\.gl/i.test(raw)?'Google Photos shared-album links cannot be embedded directly. Use a Google Drive image link or direct image URL.':'Enter a valid image URL. For Drive, use a file share link.';return;}
  const title=$('photoTitle').value.trim()||'Photo from link';
  const category=$('photoCategory').value;
  const photo={id:'url-photo-'+Date.now(),title,category,src,sourceUrl:raw,external:true};
  const probe=new Image();
  $('uploadStatus').textContent='Checking image link…';
  probe.onload=async()=>{try{await savePhoto(photo);photos.push(photo);$('photoUrl').value='';$('photoTitle').value='';$('uploadStatus').textContent='Photo link added to your portfolio.';renderGallery();renderManageList();}catch(err){$('uploadStatus').textContent='Could not save this link in browser storage.';}};
  probe.onerror=()=>{$('uploadStatus').textContent='Image could not be loaded. Check that the link is public and points to an image.';};
  probe.referrerPolicy='no-referrer';probe.src=src;
});
