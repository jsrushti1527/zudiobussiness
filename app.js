const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
document.documentElement.classList.add('js');
$('#menu').onclick=e=>e.target.setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
const list=$('.check');
if(list){const key='sop-'+list.dataset.key,boxes=$$('.check input');let saved=[];
try{saved=JSON.parse(localStorage.getItem(key))||[]}catch(e){}
const update=()=>{$('.status').textContent=boxes.filter(b=>b.checked).length+' of '+boxes.length+' steps done';
try{localStorage.setItem(key,JSON.stringify(boxes.map(b=>b.checked)))}catch(e){}};
boxes.forEach((b,i)=>{b.checked=!!saved[i];b.onchange=update});
$('.reset').onclick=()=>{boxes.forEach(b=>b.checked=false);update()};update()}
const q=$('#q');
if(q)q.oninput=()=>{let n=0;$$('.index li').forEach(li=>{li.hidden=!li.dataset.find.includes(q.value.toLowerCase().trim());if(!li.hidden)n++});$('#none').hidden=n>0};