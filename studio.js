const explorer=document.querySelector('.explore'),tabs=explorer.querySelector('.switch')
const steps=Array.from(document.querySelectorAll('.step'))
steps.forEach((section,i)=>{
 const parent=section.parentElement
 explorer.append(section)
 if(parent.classList.contains('sand')&&!parent.children.length)parent.remove()
 const control=document.createElement('button')
 control.textContent=['Cotes','Devis','Factures','Finances','Agenda'][i]
 control.onclick=()=>steps.forEach((s,j)=>{
  s.hidden=i!==j
  tabs.children[j].setAttribute('aria-pressed',i===j)
 })
 tabs.append(control)
})
tabs.firstChild.click()
const shots=[...document.querySelectorAll('.device img,.step .show img')]
const gallery=document.querySelector('#gallery'),viewer=gallery.querySelector('.viewer'),large=viewer.querySelector('img'),zoom=gallery.querySelector('#zoom')
let current=0
function magnify(on){
 viewer.classList.toggle('zoomed',on)
 zoom.textContent=on?'−':'+'
 zoom.setAttribute('aria-label',on?'Réduire':'Zoomer')
 viewer.scrollTo(0,0)
}
function displayShot(index){
 current=(index+shots.length)%shots.length
 large.src=shots[current].src
 large.alt=shots[current].alt
 gallery.querySelector('strong').textContent=current?tabs.children[current-1].textContent:'Accueil'
 gallery.querySelector('span').textContent=(current+1)+' / '+shots.length
 magnify(false)
}
shots.forEach((img,i)=>{
 const parent=img.closest('.show,.device')
 const open=document.createElement('button')
 open.className='enlarge'
 open.setAttribute('aria-label','Agrandir · '+img.alt)
 open.innerHTML='<span aria-hidden="true">⤢</span>'
 open.onclick=()=>{displayShot(i);gallery.showModal()}
 parent.append(open)
})
zoom.onclick=large.onclick=()=>magnify(!viewer.classList.contains('zoomed'))
gallery.querySelector('#prev').onclick=()=>displayShot(current-1)
gallery.querySelector('#next').onclick=()=>displayShot(current+1)
gallery.querySelector('#closeGallery').onclick=()=>gallery.close()
gallery.onclick=e=>{if(e.target===gallery||e.target===viewer)gallery.close()}
gallery.onkeydown=e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();displayShot(current+(e.key==='ArrowRight'?1:-1))}
}

const followPointer=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
for(const panel of document.querySelectorAll('.device,.explore .show,.artisan')){
 panel.addEventListener('pointermove',ev=>{
  if(!followPointer.matches||ev.pointerType!=='mouse')return
  const rect=panel.getBoundingClientRect()
  panel.style.setProperty('--tiltX',((.5-(ev.clientY-rect.top)/rect.height)*5)+'deg')
  panel.style.setProperty('--tiltY',(((ev.clientX-rect.left)/rect.width-.5)*7)+'deg')
 })
 panel.addEventListener('pointerleave',()=>{
  panel.style.removeProperty('--tiltX')
  panel.style.removeProperty('--tiltY')
 })
}
const example=document.querySelector('#simulation')
function recalc(){
 const [l,w]=Array.from(example.querySelectorAll('input'),x=>/^\d{1,4}([.,]\d{1,2})?$/.test(x.value.trim())?Math.round(Number(x.value.replace(',','.'))*100):0)
 const area=l*w/10000,ht=Math.round(l*w*Number(example.querySelector('select').value)/100)
 const euro=n=>(n/100).toLocaleString('fr-FR',{style:'currency',currency:'EUR'})
 example.querySelector('#result').innerHTML=area?'Devis · '+area.toLocaleString('fr-FR',{maximumFractionDigits:4})+' m²<br>'+euro(ht)+' HT · TVA 20 %<b>'+euro(ht+Math.round(ht*.2))+' TTC</b>':'Saisissez deux mesures positives au centimètre près.'
}
example.oninput=recalc
document.querySelectorAll('a[href="#simulation"]').forEach(a=>a.onclick=ev=>{ev.preventDefault();recalc();example.showModal()})
