const tiles="<svg class=\"tiles\" viewBox=\"0 0 150 140\"><g transform=\"translate(0 38)\"><path d=\"M8 40L75 5 142 40 75 75Z\" fill=\"#153954\" stroke=\"#63e2d2\"/><path d=\"M41 23L108 58M41 58L108 23\" stroke=\"#092440\" stroke-width=\"2\"/></g><g transform=\"translate(0 19)\"><path d=\"M8 40L75 5 142 40 75 75Z\" fill=\"#135369\" stroke=\"#63e2d2\"/><path d=\"M41 23L108 58M41 58L108 23\" stroke=\"#092440\" stroke-width=\"2\"/></g><g transform=\"translate(0 0)\"><path d=\"M8 40L75 5 142 40 75 75Z\" fill=\"#12c6ac\" stroke=\"#63e2d2\"/><path d=\"M41 23L108 58M41 58L108 23\" stroke=\"#092440\" stroke-width=\"2\"/></g></svg>",icons=["<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 12h14\"/><path d=\"M12 5v14\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m9 18 6-6-6-6\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\"/><path d=\"M2 6h4\"/><path d=\"M2 10h4\"/><path d=\"M2 14h4\"/><path d=\"M2 18h4\"/><path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\"/><circle cx=\"12\" cy=\"13\" r=\"3\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\"/><path d=\"m14.5 12.5 2-2\"/><path d=\"m11.5 9.5 2-2\"/><path d=\"m8.5 6.5 2-2\"/><path d=\"m17.5 15.5 2-2\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M11.35 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5.35\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M14 19h6\"/><path d=\"M17 16v6\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 6 9 17l-5-5\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 11v6\"/><path d=\"M14 11v6\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/><path d=\"M3 6h18\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/></svg>"];
const $=s=>document.querySelector(s),main=$('main'),dialog=$('dialog')
const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const money=c=>(c/100).toLocaleString('fr-FR',{style:'currency',currency:'EUR'}),num=n=>n.toLocaleString('fr-FR',{maximumFractionDigits:4}),day=()=>new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})
let state,jobs,idx=0,job,dims,lines,busy=false
if(!localStorage.ct&&sessionStorage.ct)localStorage.ct=sessionStorage.ct;sessionStorage.removeItem('ct')
window.addEventListener('storage',v=>{if(v.key==='ct')location.reload()})
const ONLINE=Boolean(window.CARNETEO),API=window.CARNETEO?.api||''
const post=(url,obj)=>fetch(API+url,{method:'POST',headers:{authorization:localStorage.ct||'','Content-Type':'application/json'},body:JSON.stringify(obj)})
async function save(fn,next){
 if(busy)return
 busy=true
 const original=structuredClone(jobs)
 try{fn();await persist()
 }catch(err){state.jobs=jobs=original;job=jobs[idx];alert(err.message);return}
 finally{busy=false}
 dialog.close();next()
}
function styleActions(root){
 root.querySelectorAll('button.primary,button.wide,button.pill,button.btn').forEach(button=>{
 if(button.querySelector('svg'))return
 const text=button.textContent.trim()
 const icon=/^(Créer|Ajouter|Nouveau|Nouvelle|Dupliquer)/.test(text)?0:/^(Enregistrer|Valider|Confirmer)/.test(text)?10:1
 button.insertAdjacentHTML('afterbegin',icons[icon])
 })
}
function render(content,tab=1){
 main.innerHTML=content;styleActions(main);window.scrollTo(0,0)
 document.querySelectorAll('nav div').forEach((el,i)=>el.classList.toggle('active',i===tab))
}
const btn=(label,action,c='primary')=>`<button class="${c}" onclick="${action}">${label}</button>`
const title=(name,sub,extra='')=>`<div class="row"><div><h1>${name}</h1><small>${sub}</small></div>${extra}</div>`
const receiptIcon='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3l2 1.5L9.5 3 12 4.5 14.5 3 17 4.5 19 3v18l-2-1.5-2.5 1.5-2.5-1.5L9.5 21 7 19.5 5 21Z"/><path d="M14.5 9.3A3.5 3.5 0 1 0 14.5 15M8 11h5m-5 2h5"/></svg>'
function creationTabs(active=''){
 return '<div class="creationTabs" aria-label="Création de documents">'+['facture','devis'].map((type,i)=>
 '<button '+(active===type?'aria-current="page"':'')+' onclick="createPage(\''+type+'\')">'+(i?icons[6]:receiptIcon)+(i?'Créer un devis':'Créer une facture')+'</button>').join('')+'</div>'
}
function createPage(type){
 const invoice=type==='facture',n=invoice?4:3
 linkTo('documents/creer-'+type)
 render(title('Documents','Devis et factures de simulation',creationTabs(type))+
 '<div class="selectProject">'+back('Tous les documents','docs()')+
 '<h2>'+(invoice?'Nouvelle facture · sans devis':'Nouveau devis')+'</h2><p>Choisissez un chantier ou créez-en un pour un nouveau client.</p>'+
 btn(icons[0]+'Nouveau chantier','jobForm(-1,-1,'+n+')','link')+
 (jobs.length?list(i=>'select('+i+');action('+n+')'):'')+'</div>',3)
}
function docHeading(tab){
 const all=entries(),bills=all.filter(x=>x.q.invoice)
 const live=bills.filter(({q})=>!q.draft)
 const outstanding=rows=>sum(rows.map(({j,q})=>Math.max(0,Core.left(j,q))))
 const late=outstanding(live.filter(({q,j})=>docState(j,q)==='En retard'))
 const tabs=[['tous','Tous',all.length],['devis','Devis',all.length-bills.length],['factures','Factures',bills.length]]
 return '<div class="docTabs" aria-label="Type de document">'+tabs.map(([slug,name,n])=>'<button '+(tab===slug?'aria-current="page"':'')+' onclick="docs(\''+slug+'\')">'+name+' <span>'+n+'</span></button>').join('')+'</div>'+
 (tab==='devis'?'':'<div class="balances"><section>À encaisser<small>Retards inclus</small><strong>'+money(outstanding(live))+'</strong></section><section class="'+(late?'overdue':'')+'">En retard<small>Échéance dépassée</small><strong>'+money(late)+'</strong></section></div>')
}
function startBill(){quote(true,-1,true)}
// L'émission se fait sur le serveur : numéro définitif et contenu figé.
async function issueDoc(i,k){
 const q=jobs[i].docs[k],credit=q.kind==='avoir'
 if(!q?.draft||busy)return
 if(queue.length||offline)return alert('Reconnectez-vous pour valider ce document.')
 if(!confirm('Valider '+(credit?'cet avoir':'cette facture')+' de '+money(q.total)+' TTC ? Le numéro sera définitif et le contenu ne pourra plus être modifié. Aucun envoi au client.'))return
 busy=true
 let message
 try{
  const r=await post('/issue',{uid:q.uid,total:q.total}),d=await r.json()
  if(r.ok){state.revision=d.revision;adopt(d.jobs);await remember().catch(()=>{})}
  else message=d.message||'Validation impossible. Rechargez la page.'
 }catch{message='Connexion interrompue. Le document sera vérifié à la reconnexion.'}
 finally{busy=false}
 if(message)alert(message);else openDoc(q.uid)
}
function openDoc(uid){const hit=entries().find(x=>x.q.uid===uid);if(hit){linkTo((hit.q.invoice?'factures/':'devis/')+hit.q.id,true);manageDoc(hit.i,hit.k)}else docs()}
const docName=q=>q.invoice?Core.KINDS[q.kind]||'Facture':'Devis'
function draftNumber(){
 let n=1
 while(entries().some(({q})=>q.id==='BR-'+n))n++
 return 'BR-'+n
}

const actions=['Note','Photo','Cote','Devis','Facture']
const quick=home=>`<div class="quick">${actions.map((a,i)=>`<div role="button" tabindex="0" onclick="${home?'pick':'action'}(${i})">${i===4?receiptIcon:icons[i+3]}${a}</div>`).join('')}</div>`
const short=j=>e(j.client.split(' ').at(-1))
const row=(text,sub,act)=>`<article tabindex="0" role="button" onclick="${act}"><div><b>${text}</b><small>${sub}</small></div>${icons[2]}</article>`
function home(){linkTo('accueil');
overview()}
function popup(t,s){dialog.innerHTML='<div class="row"><h1>'+t+'</h1>'+btn(icons[8],'dialog.close()','plain')+'</div>'+s;styleActions(dialog);dialog.showModal()}

function menu(){popup('Ajouter',quick(true)+btn('Nouveau chantier','newJob()','wide')+btn('Rendez-vous','visitForm(0)','link')+btn('Clients','dialog.close();clients()','link')+btn('Outils terrain','chooseJob(\'sheet\')','link'))}
const list=a=>'<section>'+jobs.map((j,i)=>row(e(j.title+' · '+j.client),e(j.address),a(i))).join('')+'</section>'
function pick(n){
 if(!jobs.length)return jobForm(-1,-1,n)
 popup(actions[n]+' · Quel chantier ?',list(i=>'dialog.close();select('+i+');action('+n+')')+btn(icons[0]+'Nouveau chantier','jobForm(-1,-1,'+n+')','link'))
}
function action(n){[note,photo,measure,quote,startBill][n]()}
function select(i){idx=i;job=jobs[i]}
function newJob(){jobForm()}
function openJob(i){select(i);sheet()}
function back(label,fn){return btn(icons[7]+label,fn,'plain back')}
const area=Core.area
const sum=arr=>arr.reduce((a,b)=>a+b,0)
const total=ds=>Math.round(sum(ds.map(area))*10000)/10000


function note(index=-1){
 const current=index<0?'':job.notes[index]
 popup(index<0?'Note · '+short(job):'Modifier la note',
 '<form id="editNote"><textarea required maxlength="2000" rows="5" aria-label="Note" placeholder="À retenir sur ce chantier…" autofocus>'+e(current)+'</textarea><button class="wide">'+icons[10]+'Enregistrer</button></form>')
 $('#editNote').onsubmit=event=>{
  event.preventDefault()
  const field=$('#editNote textarea'),text=field.value.trim()
  if(!text){field.focus();return}
  save(()=>{if(index<0)job.notes.unshift(text);else job.notes[index]=text},sheet)
 }
}
function editButtons(group,k){
 const memo=group==='memos'
 return '<div class="itemActions">'+btn(memo?'Réenregistrer':'Modifier',(memo?'recordNote':'note')+'('+k+')','plain')+
 btn(icons[11]+'Supprimer',"removeAttachment('"+group+"',"+k+")",'plain remove')+'</div>'
}
function removeAttachment(group,k){
 const label={notes:'cette note',photos:'cette photo',memos:'ce mémo vocal'}[group]
 if(!label||!confirm('Supprimer '+label+' ?'))return
 const jobIndex=idx,entry=job[group][k]
 save(()=>job[group].splice(k,1),()=>{
  sheet()
  if(group==='notes')offerUndo(jobIndex,k,entry)
 })
}
function offerUndo(jobIndex,k,text){
 let wrap=$('#undos')
 if(!wrap){wrap=document.createElement('div');wrap.id='undos';document.body.append(wrap)}
 const toast=document.createElement('div')
 toast.setAttribute('role','status')
 toast.innerHTML='Note supprimée <button type="button">Annuler</button>'
 wrap.append(toast)
 const expire=setTimeout(()=>toast.remove(),8000)
 toast.querySelector('button').onclick=()=>{
  if(busy)return
  clearTimeout(expire)
  save(()=>jobs[jobIndex].notes.splice(k,0,text),()=>{
   toast.remove()
   if(location.hash==='#/chantiers/'+(jobIndex+1))openJob(jobIndex)
  })
 }
}
function preview(i){
 popup('Photo','<img style="max-width:100%;max-height:52vh" src="'+e(job.photos[i])+'">'+btn('Annoter une copie','sketch('+i+')','wide')+
 btn('Remplacer la photo','photo('+i+')','link')+btn(icons[11]+'Supprimer la photo',"removeAttachment('photos',"+i+")",'link remove'))
}
const billsOf=(j,q)=>j.docs.filter(d=>d.invoice&&d.quote===q.uid)
function isDraft(q){return q.invoice?Boolean(q.draft):editable(q)&&(!q.status||q.status==='Brouillon')}
function deleteDraft(i,k){
 const q=jobs[i].docs[k]
 if(!isDraft(q)||!confirm('Supprimer le brouillon '+q.id+' ?'))return
 save(()=>jobs[i].docs.splice(k,1),()=>{history.replaceState(null,'','#/documents');docs()})
}
function dropDim(i,toQuote){
 if(i<job.dims.length&&!confirm('Retirer cette cote ? Enregistrez ensuite les cotes pour confirmer la modification.'))return
 dims.splice(i,1)
 drawDims(toQuote)
}

function photo(index=-1){
 const owner=idx
 popup('Photo · '+short(job),'<p>Prendre une photo ou choisir une image</p><input type="file" accept="image/*">')
 $('dialog input').onchange=async ev=>{
 let file=ev.target.files[0];if(!file)return
 try{let im=await createImageBitmap(file),c=document.createElement('canvas'),s=Math.min(1,1440/Math.max(im.width,im.height));c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);im.close()
 if(dialog.open&&ev.target.isConnected&&owner===idx){
 const src=c.toDataURL('image/jpeg',.82)
 if(index>=0&&!confirm('Remplacer la photo actuelle ?'))return
 save(()=>{if(index<0)job.photos.unshift(src);else job.photos[index]=src},sheet)
 }}catch{alert('Image illisible. Essayez un JPEG ou un PNG.')}}
}

document.querySelectorAll('nav div,.brand').forEach((el,i)=>{el.setAttribute('role','button');el.tabIndex=0;el.onclick=[home,home,allJobs,()=>calendar(),docs][i]})
document.addEventListener('keydown',ev=>{if(ev.target.matches('[role=button]')&&['Enter',' '].includes(ev.key)){ev.preventDefault();ev.target.click()}})
const blank=()=>({name:'',l:0,w:0})
function measure(toQuote=false){linkTo('chantiers/'+(idx+1)+'/cotes'+(toQuote?'/devis':''));
dims=structuredClone(job.dims);if(!dims.length)dims.push(blank());drawDims(toQuote)}
function field(label,val,code,decimal=false){return `<label>${label}<input required maxlength="${decimal?8:80}" value="${e(val)}" oninput="${code}" ${decimal?'inputmode="decimal" pattern="[0-9]{1,5}([,.][0-9]{1,2})?" placeholder="0,00"':'pattern=".*\\S.*" placeholder="Ex. Sol, mur nord"'}></label>`}
function drawDims(toQuote){
 render(back('Fiche chantier','sheet()')+title('Prise de cotes',e(job.title+' · '+job.client))+`<form id="measures"><div class="grid"><div>${dims.map((d,i)=>`<section class="edit"><div class="row"><b>Surface ${i+1}</b>${btn(icons[11],'event.preventDefault();dropDim('+i+','+toQuote+')','plain')}</div>${field('Zone',d.name,'dims['+i+'].name=this.value')}<div class="pair">${['l','w'].map((k,n)=>field(n?'Largeur / hauteur (m)':'Longueur (m)',d[k]?num(d[k]):'','dims['+i+'].'+k+'=decimal(this);calc()',true)).join('')}</div><output></output></section>`).join('')}${btn(icons[0]+'Ajouter une surface','event.preventDefault();dims.push(blank());drawDims('+toQuote+');document.querySelectorAll(&quot;input&quot;)[dims.length*3-3].focus()','link')}</div>
 <div><section class="summary">Surface totale<strong id="total"></strong><small>Mesures en mètres, au centimètre près.</small></section><button class="wide">${toQuote?'Enregistrer et créer le devis':'Enregistrer les cotes'}</button></div></div></form>`)
 calc();$('#measures').onsubmit=ev=>{ev.preventDefault();if(dims.some(d=>!d.l||!d.w||!d.name.trim())||!dims.length&&toQuote)return alert('Renseignez une zone et deux dimensions positives.');save(()=>job.dims=dims,toQuote?quote:sheet)}
}
function decimal(input){let x=Number(input.value.replace(',','.'));return x>=0&&input.validity.valid?x:0}
function calc(){document.querySelectorAll('output').forEach((o,i)=>o.textContent=num(area(dims[i]))+' m²');$('#total').textContent=num(total(dims))+' m²'}
const cents=Core.cents

async function downloadPDF(index,doc){
 if(queue.length||offline)return alert('Le PDF est préparé par le serveur. Il sera disponible dès la reconnexion.')
 if(busy)return;busy=true
 const msg=document.createElement('p');msg.textContent='Préparation du PDF…';msg.className='toast';(dialog.open?dialog:document.body).append(msg)
 try{let r=await post('/pdf',{uid:jobs[index].docs[doc].uid});if(!r.ok)throw Error();let a=document.createElement('a');a.href=URL.createObjectURL(await r.blob());a.download='Carneteo-'+jobs[index].docs[doc].id+'.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);dialog.close()}catch{alert('PDF indisponible. Vérifiez la connexion et la synchronisation du dossier.')}finally{busy=false;msg.remove()}
}

const trades={
 Carreleur:[['Pose seule',30],['Pose avec fourniture',40],['Plinthes',9,'ml']],
 Peintre:[['Peinture en deux couches',24],['Préparation des murs',12],['Retouches',38,'h']],
 Plaquiste:[['Cloison',42],['Faux plafond',48],['Bandes',5,'ml']],
 Parqueteur:[['Pose flottante',22],['Pose collée',35],['Plinthes',8,'ml']],
 Paysagiste:[['Engazonnement',12],['Dallage',45],['Taille',35,'h']],
 'Agent de nettoyage':[['Entretien',3],['Remise en état',6],['Intervention',30,'h']],
 Autre:[['Prestation au mètre carré',30],['Fourniture et pose',45],['Main-d’œuvre',40,'h']]
}
function library(){return state.details.prices||(trades[state.trade]||trades.Autre).map(([name,rate,unit='m²'])=>({name,rate,unit}))}
function catalog(){return library().filter(x=>x.unit==='m²')}
const input=(title,name,value='',type='text',attrs='')=>`<label>${title}<input type="${type}" name="${name}" value="${e(value)}" ${attrs}></label>`
function welcome(mode='signup'){if(!location.hash||['#/connexion','#/inscription'].includes(location.hash))linkTo(mode==='login'?'connexion':'inscription');

 document.body.className='guest'
 const login=mode==='login'
 main.innerHTML=`<div class="onboard"><div class="intro">${tiles}<div class="eyebrow">CARNETÉO · VERSION D’ESSAI</div><h1>Du premier relevé<br>au devis.</h1><p>Gardez vos photos, vos cotes et vos prix dans le même dossier chantier.</p></div>
 <section class="start"><div class="switch">${btn('Inscription','welcome()' ,login?'':'chosen')}${btn('Connexion',"welcome('login')",login?'chosen':'')}</div>
 <h1>${login?'Bon retour':'Créer mon espace'}</h1>
 <form id="signup">${input('E-mail','email','','email','required autocomplete="email" placeholder="nom@entreprise.fr" maxlength="180"')}
 ${login?input('Clé personnelle ou code à 8 chiffres','key','','password','required autocomplete="current-password"')+'<small>Sur un nouveau téléphone : ouvrez Carnetéo sur l’appareil déjà connecté, touchez vos initiales puis « Connecter un autre appareil ».</small>':input('Nom de l’entreprise','name','','text','required maxlength="80" placeholder="Atelier Rivière"')+`<label>Métier<select name="trade" required><option value="">Choisir un métier</option>${Object.keys(trades).map(t=>'<option>'+t+'</option>').join('')}</select></label><small>Votre métier prépare des tarifs d’exemple modifiables.</small>${input('Code d’invitation','invite','','text','required autocomplete="off" maxlength="80"')}`}
 <div role="alert"></div><button class="wide">${login?'Me connecter':'Créer mon espace'} ${icons[1]}</button></form>
 ${btn('Explorer la démo Tiles Concept',"authenticate('demo',{})",'link')}<small>Version d’essai privée · Aucun e-mail envoyé.</small></section></div>`
 $('#signup').onsubmit=ev=>{ev.preventDefault();authenticate(mode,Object.fromEntries(new FormData(ev.target)))}
}
async function authenticate(mode,body){
 if(busy)return;busy=true
 try{
 const r=await post('/'+mode,body)
 if(!r.ok)throw Error(r.status===409?'Adresse déjà utilisée. Choisissez Connexion.':r.status===401?'E-mail, clé ou code incorrect.':r.status===403?'Code d’invitation incorrect.':r.status===429?'Trop de tentatives. Réessayez dans quelques minutes.':'Vérifiez les champs.')
 const data=await r.json();localStorage.ct=data.token;sessionStorage.removeItem('ct')
 await loadSpace()
 if(data.secret){
 popup('Clé de connexion',`<p>Conservez cette clé avec votre e-mail. Elle ne sera affichée qu’une fois et ne peut pas être récupérée.</p><input readonly aria-label="Clé personnelle" value="${data.secret}" onclick="this.select()">${btn('Enregistrer ma clé sur cet appareil','keepKey()','wide')}${btn('J’ai conservé ma clé','dialog.close()','link')}`)
 dialog.oncancel=ev=>ev.preventDefault();dialog.onclose=()=>{dialog.innerHTML='';dialog.oncancel=null;dialog.onclose=null}
 }
 }catch(err){const out=$('[role=alert]');if(out)out.textContent=err.message;else alert(err.message)}
 finally{busy=false}
}
function keepKey(){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['Carnetéo · Accès local confidentiel\n'+state.email+'\n'+$('dialog input').value],{type:'text/plain;charset=utf-8'}));a.download='Carneteo-cle-privee.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}

async function linkDevice(){
 const r=await post('/link',{}).catch(()=>null)
 if(!r?.ok)return alert(r?.status===429?'Trop de codes demandés. Réessayez dans une heure.':'Code indisponible. Vérifiez la connexion.')
 const {code}=await r.json()
 popup('Connecter un autre appareil','<p>Sur l’autre appareil, ouvrez <b>'+e(location.host)+'</b>, choisissez Connexion, puis entrez :</p><p>E-mail<br><b>'+e(state.email)+'</b></p><p>Code<br><b class="linkCode">'+code.slice(0,4)+' '+code.slice(4)+'</b></p><small>Valable 10 minutes, une seule fois. Ne le communiquez à personne.</small>')
}
function account(){popup(e(state.name),'<p>'+e(state.demo?'Démonstration · '+(state.space==='tiles'?'Espace commun à cet ordinateur':'Votre copie personnelle'):state.email+' · '+state.trade)+'</p>'+btn('Paramètres','settings()','wide')+(state.demo?'':btn('Bibliothèque de prix','prices()','link'))+(state.demo?'':btn('Connecter un autre appareil','linkDevice()','link'))+btn('Répertoire clients','dialog.close();clients()','link')+btn('Exporter mon espace JSON','backup()','link')+(state.demo&&state.space!=='tiles'?btn('Remettre la démo à zéro','resetDemo()','link'):'')+btn(state.demo?'Quitter la démo':'Me déconnecter','logout()','link'))}
function dateKey(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}

function dashboard(){
 let drafts=sum(jobs.map(j=>j.docs.length))
 const first=true, j=jobs.at(-1), done=j?.docs.length
 render(title('Aujourd’hui',day(),btn(icons[0]+'Ajouter','menu()','pill'))+`<div class="grid"><div><h2>${first?'Bienvenue chez '+e(state.name):'À poursuivre'}</h2><section><article class="hero guide"><div><time>${first?'01 · Votre premier chantier':e(j.client)}</time><strong>${first?'Créer un dossier':e(j.title)}</strong><small>${first?'Commencez par un nom, un client et une adresse.':done?'Votre devis est enregistré.':j.dims.length?'Vos cotes sont prêtes pour le devis.':'Ajoutez vos premières mesures.'}</small>${btn((first?'Créer mon chantier':'Voir le chantier')+' '+icons[1],first?'newJob()':'openJob(jobs.length-1)','btn')}</div>${tiles}</article></section>
 ${first?`<section class="edit"><b>02 · Relever les cotes</b><p>Entrez la longueur et la largeur. Carnetéo calcule les surfaces.</p><b>03 · Préparer le devis</b><p>Reprenez les mesures et ajustez vos prix avant de générer le PDF.</p></section>`:quick(true)+agendaLive(true)}</div>
 <div>${first?`<h2>Vos prix · ${e(state.trade)}</h2><section><article>${state.details.prices?'Vos prix personnalisés':'Exemples à modifier selon vos tarifs'}</article>${library().map(x=>'<article><div>'+e(x.name)+'</div><b>'+money(x.rate*100)+' / '+e(x.unit)+'</b></article>').join('')}${btn('Modifier mes prix','prices()','link')}</section>`:`<h2>Chantiers en cours <span>${jobs.length}</span></h2>${list(i=>'openJob('+i+')')}<h2>Documents</h2><section>${row(drafts+' devis en brouillon','Voir les PDF','docs()')}</section><h2>À relancer</h2><aside><section>Devis en attente<strong>0</strong></section><section>Impayés<strong>0 €</strong></section></aside><small>Les envois et paiements ne sont pas suivis dans cette version.</small>`}</div></div>`,0)
}

async function resetDemo(){
 if(busy||!confirm('Effacer vos essais et retrouver la démo d’origine ?'))return
 busy=true
 try{const r=await post('/reset',{});if(!r.ok)throw 0;queue=[];await localData('delete').catch(()=>{});location.hash='#/accueil';location.reload()}
 catch{alert('Remise à zéro impossible. Vérifiez la connexion.')}
 finally{busy=false}
}
async function storeSettings(data,next){
 const r=await post('/settings',data).catch(()=>null)
 if(!r?.ok)return alert('Enregistrement impossible. Vérifiez la connexion et la taille du logo.')
 state.details=data;remember().catch(()=>{});dialog.close();next()
}
function prices(){
 popup('Bibliothèque de prix',`<small>${e(state.trade)} · ${state.details.prices?'Tarifs personnels':'Exemples à modifier'} · HT</small><form id="prices">${library().map((x,i)=>input(x.name+' · €/'+x.unit,'p'+i,x.rate,'number','min="0.01" max="99999" step="0.01" required')).join('')}<small>Les devis de surfaces utilisent les lignes au m².</small><button class="wide">Enregistrer mes prix</button></form>`)
 $('#prices').onsubmit=ev=>{ev.preventDefault();const prices=library().map((x,i)=>({...x,rate:Number(ev.target.elements['p'+i].value)}));storeSettings({...state.details,prices},home)}
}
const tilesBrand='data:image/png;base64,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'
const isLogo=src=>typeof src==='string'&&/^data:image\/(?:png|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/.test(src)
function merchantLogo(d=state.details,name=state.name,demo=state.demo){
 const src=isLogo(d.logo)?d.logo:(demo?tilesBrand:'')
 return src?'<img class="merchantLogo" alt="Logo de '+e(name)+'" src="'+src+'">':'<b class="merchantName">'+e(name)+'</b>'
}
function settings(){
 dialog.close()
 linkTo('parametres')
 const d=state.details
 render(title('Paramètres',e(state.name+' · '+state.trade))+
 `<form id="settings"><div class="grid orgGrid"><div>
 <h2>Logo de l’entreprise</h2>
 <section class="orgBlock">
 <div class="orgPreview"><div id="brandSample">${merchantLogo()}</div><small>SIMULATION</small></div>
 <p>En-tête des devis et factures, à l’écran et en PDF.</p>
 <div class="orgButtons"><button type="button" class="primary" onclick="document.getElementById('logoFile').click()">${icons[4]}${d.logo||state.demo?'Remplacer le logo':'Choisir un logo'}</button>
 <button type="button" class="plain" id="resetLogo" ${!d.logo?'hidden':''}>${state.demo?'Rétablir Tiles Concept':'Retirer le logo'}</button></div>
 <input id="logoFile" type="file" accept="image/png,image/jpeg" hidden>
 <small>PNG ou JPEG · 400 Ko maximum · Proportions conservées</small>
 <p id="fileStatus" role="status"></p></section>
 <h2>Compte</h2><section class="orgBlock"><b>${e(state.name)}</b><small>${e(state.email)}</small>
 ${state.demo?'<p>Démonstration : utilisez des informations fictives.</p>':'<button type="button" class="link" onclick="prices()">Bibliothèque de prix</button>'}
 </section></div><div>
 <h2>Informations des documents</h2><section class="orgBlock">
 ${[['Adresse professionnelle','address'],['SIRET','siret'],['Assurance · assureur et référence','insurance'],['IBAN pour le règlement','iban']].map(([l,k])=>input(l,k,d[k],'text',k==='siret'?'pattern="[0-9]{14}" maxlength="14" title="14 chiffres"':'maxlength="120"')).join('')}
 <label>TVA par défaut<select name="tax">${vatOptions(d.tax??20)}</select></label>
 <small>Ces réglages s’appliquent aux devis et aux prochaines factures. Une facture validée garde les informations du jour de sa validation.</small>
 </section></div></div>
 <div class="settingsFoot"><button class="wide" type="submit">${icons[10]}Enregistrer les paramètres</button><span role="status" id="saveStatus"></span></div></form>`,5)
 const form=$('#settings'),file=$('#logoFile'),ok=form.querySelector('button[type=submit]'),result=$('#saveStatus')
 let logo=d.logo||'',seq=0
 function previewLogo(src,message){
 logo=src;$('#brandSample').innerHTML=merchantLogo({logo});$('#resetLogo').hidden=!src
 $('#fileStatus').textContent=message;result.textContent=''
 }
 form.oninput=()=>result.textContent=''
 $('#resetLogo').onclick=()=>{seq++;ok.disabled=false;file.value='';previewLogo('','Modification à enregistrer.')}
 file.onchange=async()=>{
 const f=file.files[0];if(!f)return
 const id=++seq
 ok.disabled=true
 try{
 if(f.size>400000||!['image/png','image/jpeg'].includes(f.type))throw Error()
 const url=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(f)})
 const image=await photoSource(url)
 if(!image.naturalWidth||!isLogo(url))throw Error()
 if(id===seq&&form.isConnected)previewLogo(url,f.name+' · '+image.naturalWidth+' × '+image.naturalHeight+' px · À enregistrer')
 }catch{if(form.isConnected)$('#fileStatus').textContent='Fichier refusé. Choisissez une image PNG ou JPEG valide de 400 Ko maximum.'}
 finally{if(seq===id){ok.disabled=false;file.value=''}}
 }
 form.onsubmit=async ev=>{
 ev.preventDefault();if(ok.disabled)return
 const data={...state.details,...Object.fromEntries(new FormData(form)),logo}
 if(d.logo&&!logo&&!confirm('Retirer le logo personnalisé des documents ?'))return
 ok.disabled=true
 try{await storeSettings(data,()=>{result.textContent='Paramètres enregistrés.';$('#fileStatus').textContent='';form.querySelector('.orgButtons .primary').innerHTML=icons[4]+(logo||state.demo?'Remplacer le logo':'Choisir un logo')})}
 catch{result.textContent='Enregistrement impossible. Vérifiez la connexion et le stockage local.'}
 finally{ok.disabled=false}
 }
}
function companyInfo(d=state.details){
 return ['address','siret','insurance','iban'].map((k,i)=>d[k]?'<small>'+['','SIRET ','Assurance ','IBAN '][i]+e(d[k])+'</small>':'').join('')
}

let version
setInterval(async()=>{
 try{const current=await (await fetch('/version',{cache:'no-store'})).json()
 if(version&&current!==version&&!$('#undos button')&&!busy&&!dialog.open&&!$("canvas")&&!$('form'))location.reload()
 version??=current
 }catch{}
},ONLINE?300000:2000)


const monthNow=()=>dateKey().slice(0,7)
function shiftMonth(m,n){let [y,k]=m.split('-').map(Number),d=new Date(y,k-1+n,1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}
const labelMonth=(m,short=false)=>new Date(m+'-01T12:00:00').toLocaleDateString('fr-FR',short?{month:'short'}:{month:'long',year:'numeric'})
function movements(){
 const rows=jobs.flatMap((j,i)=>(j.cash||[]).map((v,k)=>({...v,i,k})))

 return rows.sort((a,b)=>b.date.localeCompare(a.date))
}
function stats(rows){
 const paid=rows.filter(v=>v.val>0),inc=sum(paid.map(v=>v.val)),net=sum(rows.map(v=>v.val))
 return {inc,out:inc-net,net,avg:paid.length?money(Math.round(inc/paid.length)):'—'}
}
const monthly=(m,i=-1)=>movements().filter(v=>v.date.startsWith(m)&&(i<0||i===v.i))
function strip(s){return '<div class="cashstrip">'+['Encaissé','Dépensé','Solde du mois'].map((l,i)=>'<div><small>'+l+'</small><b>'+money([s.inc,s.out,s.net][i])+'</b></div>').join('')+'</div>'}
function finance(m=monthNow(),i=-1){
 if(!/^\d{4}-(0[1-9]|1[012])$/.test(m)||+m.slice(0,4)<1001||m>monthNow())m=monthNow()
 linkTo('finances/'+m+(i<0?'':'/'+(i+1)));const rows=monthly(m,i),s=stats(rows)
 const hist=Array.from({length:6},(_,k)=>{let key=shiftMonth(m,k-5);return {key,...stats(monthly(key,i))}})
 const max=Math.max(1,...hist.flatMap(h=>[h.inc,h.out]))
 const opts=jobs.map((j,k)=>'<option value="'+k+'" '+(i===k?'selected':'')+'>'+e(j.client+' · '+j.title)+'</option>').join('')
 const selected=()=>finance($('#period').value,+$('#scope').value)
 render(title('Finances',state.demo?'Démo · Données fictives':'Suivi des règlements et des dépenses',btn(icons[0]+'Ajouter',jobs.length?'cashForm()':'newJob()','pill'))+`
 <div class="filters"><label>Période<input id="period" type="month" min="1001-01" max="${monthNow()}" value="${m}"></label><label>Chantier<select id="scope"><option value="-1">Tous les chantiers</option>${opts}</select></label></div>
 <div class="grid"><div><h2>Flux du mois <span>${labelMonth(m)}</span></h2><section>${strip(s)}<article><div>Encaissement moyen<small>Par versement reçu ce mois</small></div><b>${s.avg}</b></article><article><div>Moyenne mensuelle encaissée<small>6 mois, mois affiché et mois à zéro inclus</small></div><b>${money(Math.round(sum(hist.map(h=>h.inc))/6))}</b></article></section>
 <h2>Évolution sur 6 mois</h2><section class="trend"><small><i></i> Encaissé　<i></i> Dépensé</small>${hist.map(h=>`<button onclick="finance('${h.key}',${i})" title="${money(h.out)} de dépenses"><span>${labelMonth(h.key,true)}</span><div><u style="width:${100*h.inc/max}%"></u><u style="width:${100*h.out/max}%"></u></div><b>${money(h.inc)}</b></button>`).join('')}</section></div>
 <div><h2>Mouvements <span>${rows.length} opération${rows.length>1?'s':''}</span></h2><section>${rows.map((r,n)=>`<article><div><b>${e(r.text)}</b><small>${r.date.split('-').reverse().join('/')} · ${e(jobs[r.i].client)}</small></div><b style="color:${r.val>0?'#007569':'#ae4028'}">${money(r.val)}</b>${r.k===undefined?'':btn(icons[11],'removeCash('+r.i+','+r.k+')','plain')}</article>`).join('')||'<article>Aucun mouvement enregistré ce mois.</article>'}</section><p class="hint">Le solde correspond aux encaissements moins les dépenses enregistrées. Les devis et les impayés sont exclus. Ce montant ne représente pas le bénéfice net.</p>${extraFinance(m,i)}</div></div>`,4)
 $('#period').onchange=$('#scope').onchange=selected
}
function removeCash(i,k){
 const m=$('#period').value,s=+$('#scope').value
 if(confirm('Supprimer ce mouvement ?'))save(()=>jobs[i].cash.splice(k,1),()=>finance(m,s))
}
function cashForm(){
 const m=$('#period').value,i=+$('#scope').value
 popup('Ajouter un mouvement',`<form id="cash"><label>Chantier<select required name="job">${$('#scope').innerHTML.replace(/<option[^>]*>Tous les chantiers<\/option>/,'<option value="">Choisir un chantier</option>')}</select></label><label>Opération<select name="kind"><option value="1">Encaissement</option><option value="-1">Dépense</option></select></label><label>Catégorie<select name="cat"><option>Autres</option><option>Matériaux</option><option>Transport</option><option>Outillage</option><option>Sous-traitance</option></select></label>${input('Libellé','text','','text','required maxlength="60" placeholder="Acompte, matériaux…"')}${input('Montant en euros','val','','text','inputmode="decimal" required')}${input('Date','date',m===monthNow()?dateKey():m+'-01','date','required min="1001-01-01" max="'+dateKey()+'"')}<button class="wide">Enregistrer</button></form>`)
 $('#cash').onsubmit=ev=>{
 ev.preventDefault();const d=Object.fromEntries(new FormData(ev.target)),val=Math.round(Number(d.val.replace(',','.'))*100)*Number(d.kind)
 if(!/^\d{1,8}([.,]\d{1,2})?$/.test(d.val)||!val||!d.text.trim())return alert('Indiquez un libellé et un montant positif avec deux décimales au maximum.')
 save(()=>{if(state.demo)jobs[0].exampleDate??=dateKey();(jobs[d.job].cash??=[]).push({text:d.text,cat:d.cat,date:d.date,val})},()=>finance(d.date.slice(0,7),i===+d.job?i:-1))
 }
}
$('nav').insertAdjacentHTML('beforeend','<div tabindex="0" role="button" onclick="finance()"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 3v18h18M8 16v-4m5 4V5m5 11V9"/></svg>Finances</div><div class="settingsNav" tabindex="0" role="button" onclick="settings()"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M10 2h4l.7 2.6 2 .9 2.4-1.1 2 3.5-1.9 1.9v4.4l1.9 1.9-2 3.5-2.4-1.1-2 .9L14 22h-4l-.7-2.6-2-.9-2.4 1.1-2-3.5 1.9-1.9V9.8L2.9 7.9l2-3.5 2.4 1.1 2-.9Z"/><circle cx="12" cy="12" r="3.5"/></svg>Paramètres</div>')


const plainDate=s=>s.split('-').reverse().join('/')
const afterDays=(n,d=dateKey())=>{const x=new Date(d+'T12:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)}
function formBox(name,content,submit,fn){
 popup(name,'<form id="formBox">'+content+'<button class="wide">'+submit+'</button></form>')
 $('#formBox').onsubmit=ev=>{ev.preventDefault();fn(Object.fromEntries(new FormData(ev.target)))}
}
const options=(items,selected)=>items.map((s,i)=>'<option value="'+i+'" '+(selected===i?'selected':'')+'>'+e(s)+'</option>').join('')
function chooseJob(fn){if(!jobs.length)return newJob();popup('Choisir un chantier',list(i=>'dialog.close();select('+i+');'+fn+'()'))}
function jobForm(i=-1,clientIndex=-1,thenAction=-1){
 const j=jobs[i]||{},c=jobs[clientIndex]||j
 const entry=(k,t,v,req=true)=>input(t,k,v||'','text','maxlength="110" '+(req?'required':''))
 formBox(i<0?'Nouveau chantier':'Modifier le chantier',entry('title','Chantier',j.title)+entry('client','Client',c.client)+entry('address','Adresse du chantier',j.address)+
 '<div class="pair">'+entry('phone','Téléphone',c.phone,false)+input('E-mail','email',c.email,'email','maxlength="120"')+'</div>'+entry('source','Origine du contact',c.source,false)+entry('vatId','N° de TVA du client (professionnel)',c.vatId,false)+input('Avancement (%)','percent',j.percent||0,'number','required min="0" max="100"'),i<0?'Créer le chantier':'Enregistrer',v=>{
 if(['client','title','address'].some(k=>!v[k].trim()))return alert('Indiquez un chantier, un client et une adresse.')
 v.percent=Number(v.percent)
 const uid=i<0?crypto.randomUUID():j.uid
 save(()=>{if(i<0)jobs.push({...v,uid,clientId:c.clientId||crypto.randomUUID(),notes:[],photos:[],dims:[],docs:[]});else Object.assign(j,v)},()=>{const target=jobs.findIndex(x=>x.uid===uid);if(thenAction<0)return openJob(target);select(target);if(thenAction<3)sheet();action(thenAction)})
 })
}
function clients(){linkTo('clients');

 const groups=new Map()
 jobs.forEach((j,i)=>{let k=j.clientId||String(i);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(i)})
 render(back('Chantiers','allJobs()')+title('Clients',groups.size+' fiches liées aux chantiers',btn(icons[0]+'Créer un chantier','newJob()'))+'<input type="search" placeholder="Rechercher un client…" id="search"><div class="clientgrid">'+Array.from(groups.values()).map(ids=>{
 const i=ids[0],j=jobs[i]
 return '<section class="edit"><b>'+e(j.client)+'</b><p>'+e([j.phone,j.email,j.source].filter(Boolean).join(' · '))+'</p>'+ids.map(k=>row(e(jobs[k].title),e(jobs[k].address),'openJob('+k+')')).join('')+btn('Coordonnées','contact('+i+')','link')+btn('+ Autre chantier','jobForm(-1,'+i+')','link')+'</section>'
 }).join('')+'</div>')
 $('#search').oninput=ev=>document.querySelectorAll('.clientgrid section').forEach(el=>el.hidden=!el.textContent.toLowerCase().includes(ev.target.value.toLowerCase()))
}
function contact(i){
 const c=jobs[i]
 formBox('Coordonnées',input('Client','client',c.client,'text','required')+input('Téléphone','phone',c.phone,'tel')+input('E-mail','email',c.email,'email')+input('Origine du contact','source',c.source),'Enregistrer',v=>save(()=>jobs.filter(j=>j===c||c.clientId&&j.clientId===c.clientId).forEach(j=>Object.assign(j,v)),clients))
}
function visits(){
 return jobs.flatMap((j,i)=>[...(j.when?[{when:j.when,task:j.task}]:j.time&&state.demo&&!j.visits?[{when:dateKey()+'T'+j.time,task:j.task}]:[]),...(j.visits||[])].map((v,k)=>({...v,i,k}))).sort((a,b)=>a.when.localeCompare(b.when))
}
function visitForm(i=idx,k=-1,date=dateKey()){
 if(!jobs.length)return newJob()
 const j=jobs[i]||jobs[0],v=visits().find(x=>x.i===i&&x.k===k)
 formBox(v?'Modifier la visite':'Nouveau rendez-vous','<label>Chantier<select name="i" '+(v?'disabled':'')+'>'+options(jobs.map(x=>x.client+' · '+x.title),i)+'</select></label>'+input('Objet','task',v?.task||'Relevé de cotes','text','required maxlength="90"')+input('Date et heure','when',v?.when||date+'T09:00','datetime-local','required')+(v?btn('Retirer ce rendez-vous','event.preventDefault();cancelVisit('+i+','+k+')','link'):''),'Enregistrer',data=>{
 const a=Number(data.i??i)
 save(()=>{const h=jobs[a],items=visits().filter(x=>x.i===a).sort((a,b)=>a.k-b.k).map(({task,when,uid})=>({task,when,uid}));items[k<0?items.length:k]={task:data.task,when:data.when,uid:v?.uid};h.visits=items;delete h.when},()=>calendar(data.when.slice(0,10)))
 })
}
function cancelVisit(i,k){if(confirm('Retirer ce rendez-vous ?'))save(()=>{const j=jobs[i];j.visits=visits().filter(v=>v.i===i&&v.k!==k).map(({task,when,uid})=>({task,when,uid}));delete j.when},calendar)}
function calendar(daySelected=dateKey()){
 linkTo('agenda/'+daySelected)
 const m=daySelected.slice(0,7),first=m+'-01',n=(new Date(first+'T12:00:00').getDay()+6)%7,days=new Date(Number(m.slice(0,4)),Number(m.slice(5)),0).getDate(),events=visits()
 const selected=events.filter(x=>x.when.startsWith(daySelected)),today=dateKey()
 const dateText=d=>new Date(d+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})
 const monthEvents=events.filter(v=>v.when.startsWith(m))
 let cells='<span></span>'.repeat(n)
 for(let z=1;z<=days;z++){
 const d=m+'-'+String(z).padStart(2,'0'),amount=monthEvents.filter(v=>v.when.startsWith(d)).length
 cells+=`<button aria-label="${dateText(d)}, ${amount} rendez-vous" aria-pressed="${daySelected===d}" class="${daySelected===d?'picked ':today===d?'current ':''}${amount?'marked':''}" onclick="calendar('${d}')">${z}</button>`
 }
 const visitsToday=selected.map(v=>{
 const j=jobs[v.i]
 return `<div class="visitItem"><button class="visitInfo" aria-label="Modifier le rendez-vous de ${e(v.when.slice(11))} · ${e(v.task)}" onclick="visitForm(${v.i},${v.k})"><time>${e(v.when.slice(11))}</time><span class="visitText"><b>${e(v.task)}</b><span>${e(j.client)} · ${e(j.title)}</span><small>${icons[9]}${e(j.address)}</small></span></button>
 <div class="visitActions">${btn('Ouvrir le chantier '+icons[1],'openJob('+v.i+')','openVisit')}<button class="editVisit" aria-label="Modifier la visite" title="Modifier la visite" onclick="visitForm(${v.i},${v.k})">${icons[3]}</button></div></div>`
 }).join('')
 render(`<div class="agendaView">${title('Agenda',monthEvents.length+' rendez-vous ce mois-ci',btn(icons[0]+'<span><span class="visitVerb">Ajouter un </span>rendez-vous</span>',"visitForm(0,-1,'"+daySelected+"')"))}
 <div class="agendaGrid"><section class="monthCard"><div class="row"><button aria-label="Mois précédent" onclick="calendar('${shiftMonth(m,-1)}-01')">${icons[2]}</button><b>${labelMonth(m)}</b><button aria-label="Mois suivant" onclick="calendar('${shiftMonth(m,1)}-01')">${icons[2]}</button></div>
 <div class="cal">${['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'].map(x=>'<small>'+x+'</small>').join('')+cells}</div>
 <div class="monthFoot"><small>Jour avec rendez-vous</small>${btn('Aujourd’hui','calendar()','plain')}</div></section>
 <section class="visitList"><div class="visitHeader"><h2>${dateText(daySelected)}</h2><span class="badge">${selected.length} rendez-vous</span></div>
 ${visitsToday||'<article>Aucun rendez-vous prévu ce jour.</article>'}</section></div></div>`,2)
}


function todayList(){
 const arr=visits().filter(v=>v.when.startsWith(dateKey()))
 return '<h2>Rendez-vous <span>'+arr.length+' prévus</span></h2><section>'+ (arr.map((v,k)=>{let j=jobs[v.i],open='openJob('+v.i+')',sub=e(j.client+' · '+j.address.split(', ').at(-1))
 return k?row(e(v.when.slice(11)+' · '+v.task),sub,open):'<article class="hero guide"><div><time>'+v.when.slice(11)+'</time><strong>'+e(v.task)+'</strong><small>'+sub+'</small>'+btn('Voir le chantier '+icons[1],open,'btn')+'</div>'+tiles+'</article>'}).join('')||btn('Planifier une visite','visitForm(0)','link'))+'</section>'
}
function overview(){
 if(!state)return welcome()
 if(!jobs.length)return dashboard()
 let active=jobs.map((j,i)=>({j,i})).filter(({j})=>j.percent<100&&(!j.prospect||j.percent>0)&&(j.percent>0||!j.docs.length||j.docs.some(q=>q.invoice||q.status==='Accepté'||!q.status||q.status==='Brouillon')))
 render(title('Aujourd’hui',day(),btn(icons[0]+'Ajouter','menu()','pill'))+'<div class="grid"><div>'+todayList()+quick(true)+'</div><div><h2>Chantiers en cours <span>'+active.length+(active.length>1?' actifs':' actif')+'</span></h2><section>'+(active.map(({j,i})=>'<article role="button" tabindex="0" onclick="openJob('+i+')"><div><div class="row"><b>'+e(j.title)+' · '+short(j)+'</b><small>'+j.percent+' %</small></div><progress max="100" value="'+j.percent+'"></progress></div>'+icons[2]+'</article>').join('')||'<article>Tout est terminé</article>')+'</section>'+reminders()+'</div></div>',0)
}
function entries(){return jobs.flatMap((j,i)=>j.docs.map((q,k)=>({q,i,k,j})))}
const paidOn=Core.paidOn
function docState(j,q){
 if(!q.invoice)return q.status||'Brouillon'
 if(q.draft)return 'Brouillon'
 if(q.kind==='avoir')return 'Émis'
 const left=Core.left(j,q),credited=Core.credits(j,q).length>0
 if(left<0)return 'À rembourser'
 if(credited&&Core.netOf(j,q)===0)return 'Annulée'
 if(left>0)return q.due<dateKey()?'En retard':'À encaisser'
 return Core.held(j,q)?'Retenue en cours':'Réglée'
}
function reminders(){
 const pending=entries().filter(({q})=>q.status==='Envoyé'),late=entries().filter(({j,q})=>docState(j,q)==='En retard')
 const tile=(a,label,urgent)=>'<section class="'+(urgent&&a.length?'late':'neutral')+'" role="button" tabindex="0" onclick="docs(\''+(urgent?'factures':'devis')+'\')">'+label+'<strong>'+a.length+'</strong><small>'+e(a.map(x=>x.j.client).join(', ')||'Tout est à jour')+'</small></section>'
 return '<h2>À relancer</h2><aside>'+tile(pending,'Devis en attente')+tile(late,'Factures en retard',true)+'</aside>'
}
function documents(j,i){
 return j.docs.map((q,k)=>row(docName(q)+' '+e(q.id)+' · '+money(q.total),e(j.client+' · '+q.date+' · '+docState(j,q)),'manageDoc('+i+','+k+')')).reverse().join('')
}

// Prépare un brouillon calculé par les règles partagées, avec un aperçu du montant.
function prepare(i,name,intro,content,make){
 const j=jobs[i]
 const read=()=>{const d=make(Object.fromEntries(new FormData($('#formBox')))),made=Core.build(j,d);return Object.assign(d,made,{retention:Core.retentionOf(made.total,d.retention)})}
 formBox(name,intro+content+'<output class="billPreview" role="status"></output>','Préparer le brouillon',()=>{
  let d;try{d=read()}catch(err){return alert(err.message)}
  d.history=[{date:d.date,text:'Création du brouillon'}]
  save(()=>jobs[i].docs.push(d),()=>openDoc(d.uid))
 })
 const out=$('.billPreview'),show=()=>{
  const kind=$('#formBox [name=kind]').value;$('#percentBox').hidden=!['acompte','situation','avoir'].includes(kind)
  try{const d=read();out.textContent=money(d.total)+' TTC · '+money(d.ht)+' HT'+(d.retention?' · Net à payer '+money(d.total-d.retention.amount):'')}catch(err){out.textContent=err.message}
 }
 $('#formBox').oninput=show;show()
}
const newBill=(j,o)=>({uid:crypto.randomUUID(),id:draftNumber(),invoice:true,draft:true,status:'Brouillon',date:plainDate(dateKey()),client:j.client,address:j.address,...o})
const percentInput=v=>'<div id="percentBox">'+input('Pourcentage','value',v,'number','min="0.01" max="100" step="0.01" required')+'</div>'
function invoice(i,k){
 const j=jobs[i],q=j.docs[k],p=Core.progress(j,q)
 if(!['Accepté','Facturé'].includes(q.status))return
 const kinds=p.billed?[['solde','Solde · tout ce qui reste'],['situation','Situation · avancement cumulé des travaux'],['acompte','Acompte · % du devis']]:[['totale','Facture totale'],['acompte','Acompte · % du devis'],['situation','Situation · avancement des travaux']]
 prepare(i,'Créer une facture','<p>'+e(q.id)+' · Reste à facturer '+money(p.rest)+'</p>','<label>Type de facture<select name="kind">'+kinds.map(([v,t])=>'<option value="'+v+'">'+t+'</option>').join('')+'</select></label>'+percentInput(30)+input('Date limite de paiement','due',afterDays(30),'date','required min="'+dateKey()+'"')+'<label>Retenue de garantie<select name="retention"><option value="0">Aucune</option><option value="5">5 %</option></select></label>',
 d=>newBill(j,{kind:d.kind,quote:q.uid,source:q.id,service:q.service,reverse:Boolean(q.reverse),due:d.due,retention:Number(d.retention),...(['acompte','situation'].includes(d.kind)?{value:Number(d.value)}:{})}))
}
function creditNote(i,k){
 const j=jobs[i],q=j.docs[k]
 prepare(i,'Créer un avoir','<p>Corrige la facture '+e(q.id)+' sans la modifier. 100 % annule tout ce qui reste.</p>','<input type="hidden" name="kind" value="avoir">'+percentInput(100),
 d=>newBill(j,{kind:'avoir',creditOf:q.uid,source:q.id,service:q.service,reverse:Boolean(q.reverse),value:Number(d.value)}))
}
function releaseHeld(i,k){
 const q=jobs[i].docs[k]
 if(confirm('Réclamer la retenue de garantie de '+money(q.retention.amount)+' ?'))save(()=>(jobs[i].released??=[]).push({invoice:q.uid,date:dateKey()}),()=>openDoc(q.uid))
}
function pay(i,k){
 const j=jobs[i],q=j.docs[k],left=Core.left(j,q)
 formBox('Saisir un règlement',input('Montant reçu (€)','amount',left/100,'number','min="0.01" step="0.01" max="'+left/100+'" required')+input('Date','date',dateKey(),'date','required max="'+dateKey()+'"'),'Enregistrer',d=>{
 const val=Math.round(100*Number(d.amount));if(val<=0||val>left)return
 save(()=>(jobs[i].cash??=[]).push({text:'Règlement '+q.id,invoice:q.id,date:d.date,val}),()=>openDoc(q.uid))
 })
}

function toolsBox(){
 return '<h2>Outils du chantier</h2><section>'+row('Croquis et annotations','Dessiner ou annoter une photo','sketch()')+row('Matériaux et achats','Estimer les quantités et préparer la liste','materials()')+row('Temps passé',num(sum((job.hours||[]).map(x=>x.h)))+' h enregistrées','hours()')+row('Studio avant / après','Créer un visuel à télécharger','studio()')+'</section>'
}
function hours(){
 formBox('Temps de travail',(job.hours||[]).map(x=>'<p>'+plainDate(x.date)+' · '+num(x.h)+' h</p>').join('')+input('Jour','date',dateKey(),'date','required')+input('Durée (heures)','h','','number','required step="0.01" min="0.01" max="24"'),'Ajouter',d=>save(()=>(job.hours??=[]).push({...d,h:Number(d.h)}),sheet))
}
function materials(){linkTo('chantiers/'+(idx+1)+'/materiaux');

 const t=total(job.dims),items=job.items||[]
 render(back('Chantier','sheet()')+title('Matériaux',e(job.title)+' · '+num(t)+' m²')+`<div class="grid"><section class="edit"><label>Calcul<select id="type"><option>Carrelage</option><option>Peinture</option><option>Conditionnement au m²</option></select></label><div id="variables"></div><output id="result"></output>${btn('Ajouter à la liste','addItem()','wide')}<small>Valeurs indicatives à adapter aux produits et aux découpes.</small></section><div><h2>Liste d’achats</h2><section>${items.map((x,k)=>row((x.ok?'✓ ':'')+e(x.name),x.ok?'Acheté':'À acheter','toggleItem('+k+')')).join('')}${btn('+ Article libre','freeItem()','link')}</section></div></div>`)
 const fields=[[['Longueur du carreau (cm)',60],['Largeur (cm)',60],['Carreaux par boîte',4],['Pertes (%)',10]],[['Rendement (m²/L)',10],['Couches',2],['Litres par pot',5]],[['Surface par paquet (m²)',2],['Pertes (%)',10]]]
 const calc=()=>{
 let [s,a,b,c,d]=Array.from(document.querySelectorAll('#variables input'),x=>Number(x.value))
 const type=$('#type').selectedIndex
 const ok=[...document.querySelectorAll('#variables input')].every(x=>x.value&&x.validity.valid)
 let n=Math.ceil(s*(100+(d||0))*100/(a*b)-1e-10)
 $('#result').textContent=!ok?'':type===0?n+' carreaux · '+Math.ceil(n/c)+' boîtes':type===1?num(Math.ceil(s*b/a*100)/100)+' L · '+Math.ceil(s*b/a/c-1e-10)+' pots':Math.ceil(s*(1+b/100)/a-1e-10)+' paquets'
 }
 $('#type').onchange=()=>{let type=$('#type').selectedIndex
 $('#variables').innerHTML=[['Surface (m²)',t],...fields[type]].map(([l,x])=>input(l,'v',x,'number','required min="'+(l.includes('Pertes')?0:/Couches|boîte/.test(l)?1:0.0001)+'" step="'+(/Couches|boîte/.test(l)?1:'any')+'"')).join('');calc()}
 $('#variables').oninput=calc;$('#type').selectedIndex=state.trade==='Peintre'?1:0;$('#type').onchange()
}
function addItem(){let value=$('#result').textContent;if(value)save(()=>(job.items??=[]).push({name:$('#type').value+' · '+value}),materials)}
function toggleItem(i){save(()=>job.items[i].ok=!job.items[i].ok,materials)}
function freeItem(){formBox('Article',input('Article et quantité','name','','text','required'),'Ajouter',d=>save(()=>(job.items??=[]).push(d),materials))}
function photoSource(src){return new Promise((ok,fail)=>{let im=new Image();im.onload=()=>ok(im);im.onerror=fail;im.src=src})}
function imageDownload(c,name){let a=document.createElement('a');a.href=c.toDataURL('image/jpeg',.92);a.download=name+'.jpg';a.click()}
async function sketch(i=-1){linkTo('chantiers/'+(idx+1)+'/croquis'+(i<0?'':'/'+(i+1)));

 dialog.close()
 render(back('Chantier','sheet()')+title('Croquis',e(job.title)+' · Dessin libre ou cote annotée')+`<div class="drawing"><div class="row"><select id="tool"><option>Trait libre</option><option>Droite</option><option>Rectangle</option><option>Texte / cote</option></select><input aria-label="Couleur" id="ink" type="color" value="${i<0?'#0c2442':'#ff5426'}">${btn('Annuler','undoDraw()','plain')}</div><input id="label" placeholder="Texte à placer, ex. 3,50 m" hidden><canvas></canvas>${btn('Enregistrer une copie dans Photos','saveDraw()','wide')}${btn('Télécharger le JPEG',"imageDownload($('canvas'),'Croquis')",'link')}</div>`)
 const c=$('canvas'),ctx=c.getContext('2d'),im=i>=0?await photoSource(job.photos[i]):null
 c.width=1100;c.height=im?Math.round(c.width*im.height/im.width):940
 ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height)
 if(im)ctx.drawImage(im,0,0,c.width,c.height)
 else{ctx.fillStyle='#cedbe5';for(let x=20;x<c.width;x+=36)for(let y=20;y<c.height;y+=36)ctx.fillRect(x,y,3,3)}
 const history=[];let start
 window.undoDraw=()=>{if(history.length)ctx.putImageData(history.pop(),0,0)}
 window.saveDraw=()=>save(()=>job.photos.unshift(c.toDataURL('image/jpeg',.87)),sheet)
 $('#tool').onchange=()=>$('#label').hidden=$('#tool').selectedIndex!==3
 const point=ev=>[ev.offsetX*c.width/c.clientWidth,ev.offsetY*c.height/c.clientHeight]
 c.onpointerdown=ev=>{
 if(start)return
 c.setPointerCapture(ev.pointerId);history.push(ctx.getImageData(0,0,c.width,c.height));if(history.length>8)history.shift()
 ctx.lineWidth=6;ctx.strokeStyle=ctx.fillStyle=$('#ink').value;ctx.lineCap='round'
 start=point(ev);ctx.beginPath();ctx.moveTo(...start)
 if($('#tool').selectedIndex===3){ctx.font='bold 44px Arial';ctx.fillText($('#label').value,...start);start=null}
 }
 c.onpointermove=ev=>{
 if(!start)return
 const mode=$('#tool').selectedIndex,[x,y]=point(ev)
 if(mode){ctx.putImageData(history.at(-1),0,0);ctx.beginPath();ctx.moveTo(...start)}
 if(mode===2)ctx.strokeRect(...start,x-start[0],y-start[1]);else{ctx.lineTo(x,y);ctx.stroke()}
 }
 c.onpointerup=c.onpointercancel=()=>start=null
}
async function studio(){
 if(job.photos.length<2)return popup('Avant / après','<p>Ajoutez deux photos au chantier pour préparer votre publication.</p>'+btn('Ajouter une photo','photo()','wide'))
 linkTo('chantiers/'+(idx+1)+'/studio');const opts=options(job.photos.map((_,k)=>'Photo '+(k+1)),-1)
 render(back('Fiche chantier','sheet()')+title('Studio','Montage carré · 1 080 × 1 080 px')+`<div class="grid"><div><div class="pair"><label>Avant<select id="before">${opts}</select></label><label>Après<select id="after">${opts}</select></label></div><label>Texte de publication<textarea rows="4">${e('Avant / après · '+job.title+'\nUne réalisation '+state.name+'. Contactez-nous pour votre projet.')}</textarea></label>${btn('Copier le texte',"navigator.clipboard.writeText($('textarea').value)",'link')}${btn('Télécharger le montage',"imageDownload($('canvas'),'Carneteo-avant-apres')",'wide')}<small>Vérifiez les autorisations et les informations visibles avant de publier.</small></div><canvas width="1080" height="1080"></canvas></div>`)
 const c=$('canvas'),ctx=c.getContext('2d')
 async function draw(){
 ctx.fillStyle='#0d2949';ctx.fillRect(0,0,1080,1080)
 for(let [k,id] of ['#before','#after'].entries()){
 let im=await photoSource(job.photos[$(id).value]),s=Math.max(536/im.width,928/im.height)
 ctx.drawImage(im,(im.width-536/s)/2,(im.height-928/s)/2,536/s,928/s,k*544,0,536,928)
 ctx.fillStyle='#0d2949';ctx.fillRect(24+k*544,24,185,67);ctx.fillStyle='white';ctx.font='bold 36px Arial';ctx.fillText(k?'APRÈS':'AVANT',50+k*544,70)
 }
 ctx.font='bold 58px Arial';ctx.fillText(state.name,40,1022,1000)
 }
 $('#before').selectedIndex=1;$('#before').onchange=$('#after').onchange=draw;await draw()
}
function extraFinance(m,i){
 const hist=movements().filter(v=>v.date.startsWith(m)&&(i===-1||i===v.i))
 const cats=new Map()
 for(const v of hist.filter(v=>v.val<0)){let name=v.cat||'Autres';cats.set(name,(cats.get(name)||0)-v.val)}
 const s=stats(hist),last=stats(monthly(shiftMonth(m,-12),i)),goal=Number(state.details.goal||0)
 return '<h2>Analyse mensuelle</h2><section><article><div>Encaissé un an plus tôt<small>'+labelMonth(shiftMonth(m,-12))+'</small></div>'+money(last.inc)+'</article>'+
 (i<0&&!state.demo?'<article><div>Objectif mensuel<small>'+(goal?money(goal)+' · '+Math.round(s.inc*100/goal)+' %':'À définir')+'</small></div>'+btn('Modifier','goalForm()','plain')+'</article>':'')+
 [...cats].map(([k,v])=>'<article><div>'+e(k)+'</div>'+money(v)+'</article>').join('')+'</section>'+btn('Exporter les mouvements CSV','exportCash()','link')+
 (i>=0?btn('Estimer le coût du temps','estimate()','link'):'')+'<h2>Par chantier · toutes dates</h2><section>'+jobs.map((j,k)=>{if(i!==-1&&k!==i)return '';let h=sum((j.hours||[]).map(x=>x.h)),a=stats(movements().filter(v=>v.i===k));return row(e(j.client)+' · '+money(a.net),num(h)+' h · '+(h?money(Math.round(a.net/h))+' de solde/h':'Temps non renseigné'),'openJob('+k+')')}).join('')+'</section>'
}
function goalForm(){let m=$('#period').value;formBox('Objectif mensuel',input('Encaissements visés (€)','value',Number(state.details.goal||0)/100,'number','min="0" step=".01" required'),'Enregistrer',v=>storeSettings({...state.details,goal:Math.round(Number(v.value)*100)},()=>finance(m)))}
function exportCash(){
 const m=$('#period').value,rows=monthly(m,Number($('#scope').value))
 const safe=x=>'"'+String(x).replace(/^[\s]*[=+@-]/,"'$&").replaceAll('"','""')+'"'
 const csv=['Date;Client;Chantier;Libellé;Catégorie;Montant EUR',...rows.map(r=>[r.date,safe(jobs[r.i].client),safe(jobs[r.i].title),safe(r.text),safe(r.cat||''),(r.val/100).toFixed(2).replace('.',',')].join(';'))].join('\r\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));a.download='Mouvements-'+m+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}


// Chaque modification part dans une file conservée sur l'appareil, puis vers le serveur.
let queue=[],base=[],offline=false,expired=false
async function localData(method,data){
 const id='space-'+localStorage.ctSpace
 return new Promise((ok,fail)=>{
 const r=indexedDB.open('carneteo-field',1)
 r.onupgradeneeded=()=>r.result.createObjectStore('spaces')
 r.onerror=()=>fail(r.error)
 r.onsuccess=()=>{const db=r.result,tx=db.transaction('spaces','readwrite'),store=tx.objectStore('spaces')
 const q=method==='put'?store.put(data,id):store[method](id)
 tx.oncomplete=()=>{ok(q.result);db.close()};tx.onabort=()=>{fail(tx.error);db.close()}}
 })
}
function statusBar(message){
 const todo=(jobs||[]).findIndex(j=>j.conflicts?.length)
 let el=$('#sync')
 if(!el){el=document.createElement('div');el.id='sync';main.before(el)}
 el.textContent=message||(expired?'Session expirée · Vos modifications sont conservées sur cet appareil. ':offline?'Hors ligne · '+(queue.length?'Modifications conservées sur cet appareil. Envoi à la reconnexion.':'Copie locale de vos dossiers.'):todo>=0?'Une information a été modifiée sur deux appareils. ':'')
 el.hidden=!el.textContent
 if(!message&&expired)el.insertAdjacentHTML('beforeend',btn('Me reconnecter','signAgain()','link'))
 else if(!message&&!offline&&todo>=0)el.insertAdjacentHTML('beforeend',btn('Vérifier','openJob('+todo+')','link'))
}
function signAgain(){localStorage.removeItem('ct');location.hash='#/connexion';location.reload()}
function backup(){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.download='Carneteo-'+dateKey()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
async function remember(){await localData('put',{state,queue})}
// Reprend le dossier du serveur en gardant l'écran et le document ouverts.
function adopt(remote){
 const [page,id]=location.hash.slice(2).split('/'),doc=['devis','factures'].includes(page)?entries().find(x=>x.q.id===id&&Boolean(x.q.invoice)===(page==='factures'))?.q.uid:null
 const current=job?.uid
 state.jobs=jobs=Core.arrange(jobs,remote);base=structuredClone(jobs)
 const n=jobs.findIndex(j=>j.uid===current);if(n>=0)idx=n;job=jobs[idx]
 const now=doc&&entries().find(x=>x.q.uid===doc)?.q
 if(now&&now.id!==id)history.replaceState(null,'',location.hash.replace('/'+id,'/'+now.id))
}
// Vrai si le serveur a renvoyé une version différente.
async function flush(){
 if(!queue.length)return false
 let r
 try{r=await post('/sync',{revision:state.revision,batches:queue})}catch{}
 if(!r||r.status>=500){offline=true;statusBar();return false}
 offline=false
 if(r.status===401){expired=true;statusBar();return false}
 if(!r.ok)throw Error(r.status===413?'Espace plein : réduisez le nombre de photos ou de mémos.':'Enregistrement refusé par le serveur.')
 const d=await r.json().catch(()=>null)
 if(!d){offline=true;statusBar();return false}
 queue=[];state.revision=d.revision;if(d.jobs)adopt(d.jobs)
 await remember().catch(()=>{});statusBar()
 return Boolean(d.jobs)
}
async function persist(){
 Core.stamp(jobs,()=>crypto.randomUUID())
 const ops=Core.diff(base,jobs);if(!ops.length)return
 const before=base,lot={id:crypto.randomUUID(),ops}
 const undo=async()=>{queue=queue.filter(x=>x!==lot);base=before;state.jobs=structuredClone(before);await remember().catch(()=>{})}
 queue.push(lot);base=structuredClone(jobs)
 const kept=await remember().then(()=>true,()=>false)
 try{await flush()}catch(err){await undo();throw err}
 if(queue.length&&!kept){await undo();throw Error('Hors ligne et stockage de l’appareil indisponible : modification non enregistrée.')}
}
// Envoie ce qui attend et récupère les changements des autres appareils, jamais pendant une saisie.
async function refresh(){
 if(busy||expired||!state||!routeReady||document.hidden||dialog.open||$('form')||$('canvas')||$('#undos button'))return
 busy=true
 let changed=false
 try{
  if(queue.length)changed=await flush()
  else{
   const get=url=>fetch(API+url,{headers:{authorization:localStorage.ct}}),was=offline
   const r=await get('/rev').catch(()=>null)
   if(!r||r.status>=500)offline=true
   else if(r.status===401){offline=false;expired=true}
   else{
    offline=false
    if((await r.json()).revision!==state.revision){
     const full=await get('/data')
     if(full.ok){const d=await full.json();state.revision=d.revision;state.details=d.details;adopt(d.jobs);await remember().catch(()=>{});changed=true}
    }
   }
   if(was!==offline||expired||changed)statusBar()
  }
 }catch{}
 finally{busy=false}
 if(changed&&!dialog.open&&!$('form'))dispatch()
}
setInterval(refresh,8000)
window.addEventListener('online',refresh)
document.addEventListener('visibilitychange',refresh)
async function loadSpace(){
 if(!localStorage.ct){routeReady=true;return welcome(location.hash&&location.hash!=='#/inscription'?'login':'signup')}
 const r=await fetch(API+'/data',{headers:{authorization:localStorage.ct}}).catch(()=>null)
 if(r?.status===401){routeReady=true;localStorage.removeItem('ct');return welcome('login')}
 const server=r?.ok?await r.json():null
 if(server)localStorage.ctSpace=server.space
 const saved=await localData('get').catch(()=>null)
 if(!server&&!saved)throw Error('Serveur inaccessible')
 offline=!server;expired=false;queue=saved?.queue||[]
 state=server||saved.state
 if(queue.length){state.jobs=saved.state.jobs;state.revision=saved.state.revision}
 jobs=state.jobs;base=structuredClone(jobs)
 if(server&&state.space==='tiles'&&localStorage['ct.tiles.preview']){
  if(!Object.keys(state.details).length)try{const d=JSON.parse(localStorage['ct.tiles.preview']);if((await post('/settings',d)).ok)state.details=d}catch{}
  localStorage.removeItem('ct.tiles.preview')
 }
 if(server&&!queue.length)await remember().catch(()=>{})
 document.body.className='';$('#company').textContent=state.name+(state.demo?' · Démo':'')
 $('.user').textContent=state.demo?'RC':state.name.slice(0,2).toUpperCase()
 routeReady=true;statusBar();dispatch();if(server)setTimeout(refresh,10)
}
async function logout(){
 if(queue.length||busy)return alert('Attendez la synchronisation avant de quitter.')
 try{await post('/logout',{})}catch{return alert('Reconnectez-vous au serveur pour quitter.')}
 await localData('delete').catch(()=>{});localStorage.removeItem('ct');sessionStorage.removeItem('ct');history.replaceState(null,'','/');location.reload()
}


function docText(i,k){
 const j=jobs[i],q=j.docs[k]
 popup('Préparer une relance','<p>Message à vérifier et à envoyer vous-même.</p><textarea rows="7">'+e('Bonjour '+j.client+',\n'+(q.invoice?'Je vous contacte pour la facture '+q.id+' dont le solde restant est de '+money(Core.left(j,q))+' (échéance du '+plainDate(q.due)+').':'Avez-vous pu consulter le devis '+q.id+' pour '+j.title+' ? Je reste disponible pour vos questions.')+'\nMerci,\n'+state.name)+'</textarea>'+btn('Copier le message',"navigator.clipboard.writeText($('dialog textarea').value).then(()=>dialog.close())",'wide'))
}
function signature(i,k){
 const q=jobs[i].docs[k]
 popup('Accord · simulation','<p>'+e(q.id)+' · '+money(q.total)+' TTC</p><p>Bon pour accord · Tracer la signature ici</p><canvas width="640" height="270"></canvas>'+btn('Effacer','signature('+i+','+k+')','link')+btn('Enregistrer l’accord','signNow()','wide'))
 const c=$('dialog canvas'),ctx=c.getContext('2d')
 let down=false,ink=false;ctx.strokeStyle='#0c2442';ctx.lineWidth=3
 c.onpointerdown=v=>{down=true;ctx.beginPath();ctx.moveTo(v.offsetX*640/c.clientWidth,v.offsetY*270/c.clientHeight)}
 c.onpointermove=v=>{if(down){ink=true;ctx.lineTo(v.offsetX*640/c.clientWidth,v.offsetY*270/c.clientHeight);ctx.stroke()}}
 c.onpointerup=c.onpointercancel=c.onpointerleave=()=>down=false
 window.signNow=()=>{if(!ink)return alert('Tracez la signature.');save(()=>{q.sign=c.toDataURL();q.status='Accepté';q.agreed=plainDate(dateKey());record(q,'Signature de démonstration')},()=>{manageDoc(i,k)})}
}
function recordNote(index=-1){
 if(!navigator.mediaDevices||!window.MediaRecorder)return alert('Microphone non disponible dans ce navigateur.')
 popup('Mémo vocal','<p>Le son sera conservé avec le chantier, sans transcription.</p>'+btn('Démarrer','startMic()','wide'))
 const target=job,dialogButton=$('dialog .wide')
 window.startMic=async()=>{
 let stream
 try{
 stream=await navigator.mediaDevices.getUserMedia({audio:true})
 if(!dialog.open||!dialogButton.isConnected){stream.getTracks().forEach(t=>t.stop());return}
 const rec=new MediaRecorder(stream),parts=[];let keep=false
 const stop=()=>{dialogButton.disabled=true;if(rec.state!=='inactive')rec.stop();stream.getTracks().forEach(t=>t.stop())}
 rec.ondataavailable=ev=>parts.push(ev.data)
 rec.onstop=()=>{clearTimeout(timer);if(!keep)return;const reader=new FileReader()
 reader.onload=()=>{
 if(!dialog.open||!dialogButton.isConnected||job!==target)return
 if(index>=0&&!confirm('Remplacer cet enregistrement ?')){dialog.close();return}
 save(()=>{if(index<0)(target.memos??=[]).push(reader.result);else target.memos[index]=reader.result},sheet)
 }
 reader.readAsDataURL(new Blob(parts,{type:rec.mimeType}))}
 rec.start();const timer=setTimeout(()=>{if(rec.state!=='inactive'){keep=true;stop()}},60000)
 dialog.addEventListener('close',stop,{once:true})
 $('dialog .wide').textContent='Arrêter et sauvegarder · 60 s maximum'
 $('dialog .wide').onclick=()=>{keep=true;stop()}
 }catch{stream?.getTracks().forEach(t=>t.stop());alert('Accès au microphone indisponible.')}
 }
}
function estimate(){
 const j=jobs[Number($('#scope').value)],h=sum((j.hours||[]).map(x=>x.h)),s=stats(movements().filter(v=>v.i===jobs.indexOf(j)))
 formBox('Estimer le coût du temps','<p>'+e(j.client)+' · '+num(h)+' h sur ce chantier</p>'+input('Coût d’une heure (€)','rate','','number','step=".01" min="0" required')+'<small>Estimation sur toutes les dates. Évitez de compter deux fois une dépense déjà saisie.</small>','Calculer',d=>popup('Solde après coût du temps','<p>Solde de trésorerie · '+money(s.net)+'</p><p>Temps estimé · '+money(Math.round(d.rate*h*100))+'</p><strong>'+money(s.net-Math.round(d.rate*h*100))+'</strong><small>Estimation avant les autres charges et taxes.</small>'))
}

const LABELS={title:'Nom du chantier',client:'Client',address:'Adresse',phone:'Téléphone',email:'E-mail',source:'Origine du contact',percent:'Avancement (%)',vatId:'N° de TVA',name:'Désignation',l:'Longueur',w:'Largeur',task:'Objet du rendez-vous',when:'Date du rendez-vous',h:'Heures',val:'Montant',text:'Libellé',date:'Date',ok:'Achat'}
const shown=(f,v)=>v==null||v===''?'vide':f==='val'?money(v):f==='ok'?(v?'acheté':'à acheter'):f==='when'?plainDate(v.slice(0,10))+' '+v.slice(11):typeof v==='object'?'autre version':String(v)
function conflictBox(j){
 return (j.conflicts||[]).length?'<section class="edit conflicts" role="status"><b>Modifié sur deux appareils</b><p>Les deux valeurs sont conservées. Choisissez la bonne.</p>'+j.conflicts.map((c,n)=>'<div class="conflict"><small>'+e(LABELS[c.field]||c.field)+'</small>'+btn('Garder « '+e(shown(c.field,c.kept))+' »','settle('+n+',false)','secondary')+btn('Reprendre « '+e(shown(c.field,c.other))+' »','settle('+n+',true)','secondary')+'</div>').join('')+'</section>':''
}
function settle(n,other){
 save(()=>{
  const c=job.conflicts[n],target=c.list?(job[c.list]||[]).find(x=>x.uid===c.item):job
  if(other&&target){if(c.other==null)delete target[c.field];else target[c.field]=c.other}
  job.conflicts.splice(n,1)
 },()=>{statusBar();sheet()})
}
const jobStatus=j=>j.percent>=100?'Terminé':j.percent>0?'En cours':'À démarrer'
const badge=t=>'<span class="badge '+(t==='En retard'?'urgent':['Accepté','Réglée','Terminé'].includes(t)?'good':'')+'">'+e(t)+'</span>'
function sheet(){
 linkTo('chantiers/'+(idx+1))
 const j=job,phone=(j.phone||'').replace(/[^+0-9]/g,'')
 render(back('Chantiers','allJobs()')+title(e(j.title),e(j.client),btn(icons[3]+'Modifier','jobForm(idx)'))+conflictBox(j)+`
 <div class="grid"><div><section class="edit jobcard"><div class="row">${badge(jobStatus(j))}<b>${j.percent} %</b></div>
 <progress max="100" value="${j.percent}"></progress><p>${e(j.address)}</p>
 <div class="contactbar">${phone?'<a href="tel:'+phone+'">'+e(j.phone)+'</a>':btn('Ajouter le téléphone','jobForm(idx)','plain')}<a target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(j.address)}">Itinéraire ↗</a></div>
 <div class="actions">${btn('Rendez-vous','visitForm(idx)','secondary')}${btn('Finances','finance(monthNow(),idx)','secondary')}</div></section>
 ${quick(false)}<h2>Notes <span>${j.notes.length}</span></h2><section>${j.notes.map((n,k)=>'<article class="editableNote"><div class="note">'+e(n)+'</div>'+editButtons('notes',k)+'</article>').join('')||'<article>Aucune note</article>'}${btn('Mémo vocal','recordNote()','link')}${(j.memos||[]).map((x,k)=>'<article class="editableMemo"><audio controls style="width:100%" src="'+e(x)+'"></audio>'+editButtons('memos',k)+'</article>').join('')}</section>
 <h2>Photos <span>${j.photos.length}</span></h2><section>${j.photos.length?'<div class="pics">'+j.photos.map((src,i)=>'<button onclick="preview('+i+')"><img alt="Photo du chantier" src="'+e(src)+'"></button>').join('')+'</div>':'<article>Aucune photo</article>'}</section></div>
 <div><h2>Cotes <span>${num(total(j.dims))} m²</span></h2><section>${j.dims.map(d=>row(e(d.name),num(d.l)+' × '+num(d.w)+' m · '+num(area(d))+' m²','measure()')).join('')||'<article>Aucune surface relevée</article>'}</section>
 <h2>Documents</h2><section>${documents(j,idx)||'<article>Aucun document</article>'}</section>${toolsBox()}</div></div>`)
}
function allJobs(){registry(false)}
function docs(tab="tous"){registry(true,tab)}
function registry(isDoc,tab='tous'){
 if(!['tous','devis','factures'].includes(tab))tab='tous'
 linkTo(isDoc?'documents'+(tab==='tous'?'':'/'+tab):'chantiers')
 const data=isDoc?entries().filter(({q})=>tab==='tous'||Boolean(q.invoice)===(tab==='factures')).map(({q,j,i,k})=>({name:docName(q)+' '+q.id,client:j.client,detail:j.title,status:docState(j,q),sum:q.total,sub:q.date,open:'manageDoc('+i+','+k+')'})):
 jobs.map((j,i)=>({name:j.title,client:j.client,detail:j.address,status:jobStatus(j),sub:j.percent+' %',sum:sum(j.docs.filter(x=>x.invoice&&!x.draft).map(x=>x.total)),open:'openJob('+i+')'}))
 const headers=[isDoc?'Document':'Chantier','Client',isDoc?'Chantier':'Adresse',isDoc?'Émis le':'Avancement','Statut',isDoc?'Total TTC':'Facturé TTC']
 render(title(isDoc?'Documents':'Chantiers',isDoc?'Devis et factures de simulation':jobs.length+' dossiers',isDoc?creationTabs():btn(icons[0]+'Créer un chantier','newJob()'))+(isDoc?docHeading(tab):'')+
 '<div class="controls"><input type="search" aria-label="Recherche" placeholder="Rechercher…" id="query"><select id="filter" aria-label="Statut"><option value="">Tous les statuts</option>'+[...new Set(data.map(r=>r.status))].map(s=>'<option>'+e(s)+'</option>').join('')+'</select><select id="sort" aria-label="Tri"><option value="">Trier par…</option>'+headers.map((h,n)=>'<option value="'+n+'">'+h+' ↑</option><option value="-'+(n+1)+'">'+h+' ↓</option>').join('')+'</select>'+(isDoc?'':btn('Répertoire clients','clients()','plain'))+'</div><section id="registry"></section>',isDoc?3:1)
 function draw(){
 const search=$('#query').value.toLocaleLowerCase().trim(),filter=$('#filter').value,key=$('#sort').value,n=Number(key),k=n<0?-n-1:n
 const parts=r=>[r.name,r.client,r.detail,r.sub,r.status,r.sum]
 const rows=data.filter(r=>(!filter||r.status===filter)&&parts(r).join(' ').toLowerCase().includes(search))
 const value=r=>k===3&&isDoc?r.sub.split('/').reverse().map(v=>v.padStart(2,'0')).join(''):parts(r)[k]
 if(key!=='')rows.sort((a,b)=>(n<0?-1:1)*(k===5?value(a)-value(b):String(value(a)).localeCompare(String(value(b)),'fr',{numeric:true})))
 $('#registry').innerHTML='<div class="regrow headings">'+headers.map(h=>'<span>'+h+'</span>').join('')+'</div>'+ (rows.map(r=>'<button class="regrow" onclick="'+r.open+'"><b>'+e(r.name)+'</b><span>'+e(r.client)+'</span><span>'+e(r.detail)+'</span><span>'+e(r.sub)+'</span><span>'+badge(r.status)+'</span><b>'+money(r.sum)+'</b></button>').join('')||'<article>Aucun résultat</article>')
 }
 if(isDoc)$('#sort').value='-4'
 $('#query').oninput=$('#filter').onchange=$('#sort').onchange=draw;draw()
}

const editable=q=>!q.invoice&&!q.sign&&!q.ref&&!jobs.some(j=>billsOf(j,q).length)&&!['Facturé','Accepté'].includes(q.status)
function nextNumber(invoice){
 const prefix=invoice?'F-':'D-'
 let n=state.demo&&!invoice?23:1
 while(entries().some(({q})=>q.id===prefix+String(n).padStart(3,'0')))n++
 return prefix+String(n).padStart(3,'0')
}
function record(q,text){(q.history??=[{date:q.date,text:'Création'}]).push({date:plainDate(dateKey()),text})}
const quantity=d=>d.qty??area(d)
const vatOptions=x=>[0,5.5,10,20].map(v=>'<option value="'+v+'" '+(v===Number(x)?'selected':'')+'>'+num(v)+' %</option>').join('')
const amounts=Core.amounts
function totals(q){
 const line=(a,b)=>'<p class="row"><span>'+a+'</span><b>'+b+'</b></p>'
 return '<div class="row"><b>Total HT</b><b>'+money(q.ht)+'</b></div>'+(q.reverse?line('TVA · autoliquidation',money(0)):Core.taxesOf(q).map(t=>line('TVA '+num(t.rate)+' % sur '+money(t.base),money(t.value))).join(''))+'<div class="row total"><b>Total TTC</b><strong>'+money(q.total)+'</strong></div>'+
 (q.retention?line('Retenue de garantie '+num(q.retention.rate)+' %',money(-q.retention.amount))+line('Net à payer',money(q.total-q.retention.amount)):'')
}
function quote(direct=false,k=-1,bill=false){
 const old=job.docs[k]
 if(old&&!editable(old)&&!(bill&&old.invoice&&old.draft&&(old.kind||'directe')==='directe'))return manageDoc(idx,k)
 
 linkTo(old?(bill?'factures/':'devis/')+old.id+'/modifier':'chantiers/'+(idx+1)+(bill?'/facture':'/devis'))
 const vat=Number(state.details.tax??20)
 const make=()=>({name:'',rate:0,qty:1,unit:'unité',vat})
 lines=old?structuredClone(old.lines).map(d=>({...d,vat:d.vat??old.rate??vat})):bill?[]:job.dims.map(d=>({...d,rate:catalog()[0].rate,vat}))
 if(!lines.length)lines.push(make())
 render(back(old?(bill?'Facture ':'Devis ')+old.id:'Fiche chantier',old?'manageDoc('+idx+','+k+')':'sheet()')+title(old?'Modifier '+old.id:bill?'Nouvelle facture':'Nouveau devis',e(job.client+' · '+job.title))+
 '<form id="quote"><div class="grid"><div><section class="edit">'+(bill?'<b>Facturation directe</b>'+input('Échéance','due',old?.due||afterDays(30),'date','required'):'')+'<label>Prestation<input required id="service" maxlength="160" value="'+e(old?.service||(!bill&&job.dims.length?catalog()[0].name:'Prestations'))+'"></label><label>Bibliothèque · prix indicatifs<select id="serviceChoice"><option value="">Choisir une prestation</option>'+options(library().map(x=>x.name+' · '+money(x.rate*100)+' / '+x.unit),-1)+'</select></label><label class="check"><input type="checkbox" name="reverse" '+(old?.reverse?'checked':'')+'> Sous-traitance · autoliquidation de la TVA</label><small>'+(bill?'Sélectionnez un tarif ou saisissez la désignation et le prix ci-dessous.':'Les prix au m² s’appliquent aux surfaces relevées. Les autres prestations ajoutent une ligne.')+'</small></section><div id="lineList"></div>'+btn(icons[0]+'Ajouter une ligne','event.preventDefault();appendLine()','link')+'</div><div><section class="summary" id="amount"></section><button class="wide">'+icons[10]+(bill?'Enregistrer le brouillon':'Enregistrer le devis')+'</button><small>Simulation · TVA à vérifier pour chaque ligne.</small></div></div></form>')
 function draw(){
 $('#lineList').innerHTML=lines.map((l,i)=>`<section class="edit lineEditor" data-index="${i}"><div class="row"><b>Ligne ${i+1}</b>${btn(icons[11],'event.preventDefault();dropLine('+i+')','plain')}</div>
 <label>Désignation<input data-key="name" maxlength="260" required value="${e(l.name)}"></label>
 <div class="pair"><label>Quantité<input data-key="qty" type="number" step=".0001" min=".0001" max="99999" required value="${quantity(l)||''}"></label>
 <label>Unité<select data-key="unit">${['m²','h','ml','m³','unité','forfait'].map(u=>'<option '+(u===(l.unit||'m²')?'selected':'')+'>'+u+'</option>').join('')}</select></label>
 <label>Prix unitaire HT<input data-key="rate" type="number" step=".01" min=".01" max="99999" required value="${l.rate||''}"></label>
 <label>TVA<select data-key="vat">${vatOptions(l.vat)}</select></label></div><output></output></section>`).join('')
 recalc()
 }
 function recalc(){
 document.querySelectorAll('#lineList output').forEach((o,i)=>o.textContent=money(cents(lines[i]))+' HT')
 const reverse=$('#quote [name=reverse]').checked;$('#amount').innerHTML=totals({...amounts(lines,reverse),reverse})
 }
 window.appendLine=()=>{lines.push(make());draw();$('#lineList').lastElementChild.querySelector('input').focus()}
 window.dropLine=i=>{lines.splice(i,1);draw()}
 $('#lineList').oninput=ev=>{
 const el=ev.target,key=el.dataset.key,l=lines[el.closest('section').dataset.index]
 if(!key)return
 l[key]=['name','unit'].includes(key)?el.value:Number(el.value)
 if(key==='unit'&&l.qty==null)l.qty=area(l)
 recalc()
 }
 $('#quote [name=reverse]').onchange=recalc
 $('#serviceChoice').onchange=ev=>{
 if(!ev.target.value)return
 const x=library()[ev.target.value]
 if(x.unit==='m²'&&lines.some(l=>l.qty==null)){$('#service').value=x.name;lines.filter(l=>l.qty==null).forEach(l=>l.rate=x.rate)}
 else {if(lines.length===1&&!lines[0].name)lines=[];lines.push({...make(),...x})}
 ev.target.value='';draw()
 }
 draw()
 $('#quote').onsubmit=ev=>{
 ev.preventDefault();if(!lines.length||lines.some(l=>!l.name.trim()||!(cents(l)>0)))return alert('Vérifiez les lignes du devis.')
 const reverse=$('#quote [name=reverse]').checked,q={...old,uid:old?.uid||crypto.randomUUID(),reverse,client:job.client,address:job.address,...amounts(lines,reverse),lines:structuredClone(lines),service:$('#service').value,date:old?.date||plainDate(dateKey()),id:old?.id||(bill?draftNumber():nextNumber(false)),status:'Brouillon'}
 if(bill)Object.assign(q,{invoice:true,draft:true,kind:'directe',due:$('#quote [name=due]').value})
 q.history=old?structuredClone(old.history||[{date:old.date,text:'Création'}]):[]
 record(q,old?'Modification · retour en brouillon':bill?'Création directe du brouillon':'Création du devis')
 save(()=>{if(old)job.docs[k]=q;else job.docs.push(q)},()=>openDoc(q.uid))
 }
}
function manageDoc(i,k){
 const j=jobs[i],q=j.docs[k],left=Core.left(j,q),id=i+','+k,blocked=queue.length||offline
 select(i);linkTo((q.invoice?'factures/':'devis/')+q.id)
 const action=(text,fn)=>btn(text,fn,'link')
 let actions=btn(icons[6]+'Télécharger le PDF','downloadPDF('+id+')','wide')+(blocked?'<small>PDF disponible après la reconnexion.</small>':'')
 if(q.invoice&&q.draft){
 actions=btn(icons[10]+(q.kind==='avoir'?'Valider l’avoir':'Valider la facture'),'issueDoc('+id+')','wide')+((q.kind||'directe')==='directe'?action('Modifier','quote(true,'+k+',true)'):'')+action('Supprimer le brouillon','deleteDraft('+id+')')+actions+'<small>Simulation uniquement · Un brouillon ne compte pas dans les sommes à encaisser.</small>'
 }else if(q.kind==='avoir'){
 const f=j.docs.find(d=>d.uid===q.creditOf);if(f)actions+=action('Voir la facture '+e(f.id),'manageDoc('+i+','+j.docs.indexOf(f)+')')
 }else if(q.invoice){
 actions+='<p>Échéance '+plainDate(q.due)+' · '+(left<0?'À rembourser '+money(-left):'Reste '+money(left))+'</p>'
 if(left>0)actions+=action('Saisir un règlement','pay('+id+')')+action('Préparer une relance','docText('+id+')')
 if(Core.held(j,q))actions+='<p>Retenue de garantie '+money(q.retention.amount)+'</p>'+action('Réclamer la retenue','releaseHeld('+id+')')
 if(Core.netOf(j,q)>0)actions+=action('Créer un avoir','creditNote('+id+')')
 }else{
 if(isDraft(q))actions+=action('Supprimer le brouillon','deleteDraft('+id+')')
 if(editable(q))actions+=action('Modifier','quote(true,'+k+')')
 actions+=action('Dupliquer','duplicateDoc('+id+')')
 if(editable(q))actions+='<label>Statut<select id="statusSelect" onchange="changeStatus('+id+',this.value)">'+['Brouillon','Envoyé','Accepté','Refusé'].map(s=>'<option '+(s===docState(j,q)?'selected':'')+'>'+s+'</option>').join('')+'</select></label>'
 if(!q.sign&&!q.ref&&!billsOf(j,q).length&&q.status!=='Refusé')actions+=action('Signer le devis','signature('+id+')')
 const p=Core.progress(j,q)
 if(['Accepté','Facturé'].includes(q.status)&&p.rest>0)actions=btn(receiptIcon+'Créer une facture','invoice('+id+')','wide')+actions
 else if(!['Accepté','Facturé'].includes(q.status))actions+='<small>La conversion en facture est disponible après acceptation.</small>'
 if(p.billed||billsOf(j,q).length)actions='<div class="progressBill">'+[['Total du devis',p.total],['Déjà facturé',p.billed],['Reste à facturer',p.rest],['Déjà encaissé',p.paid]].map(([t,v])=>'<div><small>'+t+'</small><b>'+money(v)+'</b></div>').join('')+'</div>'+actions+billsOf(j,q).flatMap(d=>[d,...j.docs.filter(x=>x.creditOf===d.uid)]).map(d=>action(docName(d)+' '+e(d.id)+' · '+money(d.total),'manageDoc('+i+','+j.docs.indexOf(d)+')')).join('')
 if(q.status==='Envoyé')actions+=action('Préparer une relance','docText('+id+')')
 }
 const hist=q.history||[{date:q.date,text:'Création'}]
 const payments=q.invoice?(j.cash||[]).filter(v=>v.invoice===q.id).map(v=>({date:plainDate(v.date),text:'Règlement · '+money(v.val)})):[]
 render(back(q.invoice?'Factures':'Devis',q.invoice?"docs('factures')":"docs('devis')")+title(docName(q)+' <span class="nowrap">'+e(q.id)+'</span>',e(j.title),badge(docState(j,q)))+'<div class="detailgrid"><section class="preview">'+paper(j,q)+'</section><div class="rail"><section class="edit"><h2>Actions</h2>'+actions+action('Voir le chantier','openJob('+i+')')+action('Logo et paramètres','settings()')+'</section><section class="edit"><h2>Historique</h2>'+[...hist,...payments].reverse().map(v=>'<p><small>'+e(v.date)+'</small>'+e(v.text)+'</p>').join('')+'</section></div></div>',3)
}
function changeStatus(i,k,s){const q=jobs[i].docs[k];save(()=>{q.status=s;record(q,'Statut · '+s)},()=>manageDoc(i,k))}
function duplicateDoc(i,k){
 const j=jobs[i],q=structuredClone(j.docs[k]),origin=q.id
 delete q.ref;delete q.sign;delete q.agreed;q.uid=crypto.randomUUID()
 Object.assign(q,{status:'Brouillon',date:plainDate(dateKey()),id:nextNumber(false),history:[]})
 record(q,'Copie de '+origin)
 save(()=>j.docs.push(q),()=>openDoc(q.uid))
}
function paper(j,q){
 const by=q.issuer||{...state.details,name:state.name,trade:state.trade,email:state.email,demo:state.demo}
 return `<div class="paper"><div class="row">${merchantLogo(by,by.name,by.demo)}<small>SIMULATION</small></div>
 <hr><h1>${docName(q)} ${e(q.id)}</h1><p>${q.draft?'Brouillon du':q.invoice&&q.kind!=='avoir'?'Émise le':'Émis le'} ${e(q.date)} · ${q.kind==='avoir'?'Facture d’origine '+e(q.source):q.invoice?'Échéance '+plainDate(q.due)+(q.source?' · Devis '+e(q.source):' · Facture directe'):'Validité 60 jours'}</p>
 <div class="pair"><div><small>ENTREPRISE</small><h2>${e(by.name)}</h2>${e(by.trade)}<small>${e(by.email)}</small>${companyInfo(by)}</div>
 <div><small>CLIENT ET CHANTIER</small><h2>${e(q.client||j.client)}</h2>${e(q.address||j.address)}${q.clientVat?'<small>TVA '+e(q.clientVat)+'</small>':''}</div></div>
 <h2>${e(q.title||j.title)} · ${e(q.service)}</h2>
 <table><thead><tr><th>Désignation</th><th>Qté</th><th>PU HT</th><th>TVA</th><th>Total HT</th></tr></thead><tbody>${q.lines.map(d=>`<tr><td>${e(d.name)}${d.qty==null?'<small>'+num(d.l)+' × '+num(d.w)+' m</small>':''}</td><td>${num(quantity(d))} ${e(d.unit||'m²')}</td><td>${money(Math.round(d.rate*100))}</td><td>${q.reverse?'—':num(Number(d.vat??q.rate??0))+' %'}</td><td>${money(cents(d))}</td></tr>`).join('')}</tbody></table>
 <footer>${totals(q)}</footer>${q.reverse?'<p>Autoliquidation de la TVA : taxe due par le preneur.</p>':''}
 ${!q.invoice&&/^data:image\/png;base64,[a-zA-Z0-9+\/=]+$/.test(q.sign)?'<div>Bon pour accord · '+e(q.agreed)+'<br><img width="160" src="'+q.sign+'"></div>':''}
 <hr><small>Document de test · Prix et TVA indicatifs · Ne pas envoyer au client.</small></div>`
}

let routing=false,routeReady=false
function linkTo(path,replace=false){
 if(routing)return
 const target='#/'+path
 if(location.hash!==target)history[replace||!location.hash?'replaceState':'pushState'](null,'',target)
}
function dispatch(){
 if(!routeReady)return
 dialog.close()
 const [page,id,sub,extra]=location.hash.slice(2).split('/')
 if(!state)return welcome(page==='inscription'?'signup':'login')
 routing=true
 let valid=true
 try{
 const i=Number(id)-1
 switch(page){
 case 'accueil':home();break
 case 'parametres':settings();break
 case 'clients':clients();break
 case 'chantiers':
 if(!id){allJobs();break}
 if(!Number.isInteger(i)||!jobs[i]){valid=false;break}
 select(i)
 if(!sub)sheet()
 else if(sub==='cotes')measure(extra==='devis')
 else if(sub==='materiaux')materials()
 else if(sub==='studio'){sheet();studio()}
 else if(sub==='croquis')sketch(extra&&job.photos[Number(extra)-1]?Number(extra)-1:-1)
 else if(sub==='devis')quote(true)
 else if(sub==='facture')startBill()
 else valid=false
 break
 case 'documents':if(['creer-facture','creer-devis'].includes(id))createPage(id.slice(6));else docs(id);break
 case 'devis':case 'factures':{
 const hit=entries().find(x=>x.q.id===id&&Boolean(x.q.invoice)===(page==='factures'))
 if(!hit){valid=false;break}
 select(hit.i)
 if(sub==='modifier'&&(editable(hit.q)||hit.q.invoice&&hit.q.draft))quote(true,hit.k,!!hit.q.invoice)
 else manageDoc(hit.i,hit.k)
 break}
 case 'agenda':calendar(/^\d{4}-\d\d-\d\d$/.test(id)?id:dateKey());break
 case 'finances':finance(id||monthNow(),sub&&jobs[Number(sub)-1]?Number(sub)-1:-1);break
 default:valid=false
 }
 }finally{routing=false}
 if(!valid){linkTo('accueil',true);home()}
}
window.addEventListener('popstate',dispatch)
async function setupSW(){
 try{
 if(!navigator.serviceWorker)throw Error('API indisponible dans ce navigateur')
 const reg=await navigator.serviceWorker.register('/sw.js',{scope:'/',updateViaCache:'none'})
 const worker=reg.installing
 if(worker)worker.addEventListener('statechange',()=>{if(worker.state==='redundant'&&!reg.active){console.error('Carnetéo /sw.js',worker.state);statusBar('Mode hors ligne indisponible. Réessayez dans Chrome.')}})
 }catch(err){
 console.error('Carnetéo /sw.js',err)
 if(!queue.length)statusBar('Mode hors ligne indisponible. Réessayez dans Chrome.')
 }
}
setupSW()
loadSpace().catch(err=>{main.textContent='Ouverture impossible · '+err.message})

