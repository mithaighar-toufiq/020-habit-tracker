'use strict';
var KEY='tousi-020-habit-tracker-v1';
var habits=[],editingId=null; // {id,name,cat,target,checks:{'YYYY-MM-DD':true}}
function $(id){return document.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function addDays(d,n){var x=new Date(d);x.setDate(x.getDate()+n);return x}
function today(){var d=new Date();d.setHours(0,0,0,0);return d}
function last7(){var t=today(),out=[];for(var i=6;i>=0;i--)out.push(addDays(t,-i));return out}
function save(){try{localStorage.setItem(KEY,JSON.stringify(habits))}catch(e){show('Could not save: storage unavailable.','err')}}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));habits=Array.isArray(s)?s:[]}catch(e){habits=[]}}
function show(t,c){var m=$('msg');m.textContent=t;m.className=c||''}
function currentStreak(h){
 var d=today();
 if(!h.checks[iso(d)])d=addDays(d,-1); // streak survives until end of today
 var streak=0;
 while(h.checks[iso(d)]){streak++;d=addDays(d,-1)}
 return streak;
}
function bestStreak(h){
 var dates=Object.keys(h.checks).filter(function(k){return h.checks[k]}).sort();
 var best=0,run=0,prev=null;
 dates.forEach(function(k){
  var d=new Date(k+'T00:00:00');
  run=(prev&&Math.round((d-prev)/86400000)===1)?run+1:1;
  best=Math.max(best,run);prev=d;
 });
 return best;
}
function weekCount(h){return last7().filter(function(d){return h.checks[iso(d)]}).length}
function drawChart(){
 var canvas=$('chart'),ctx=canvas.getContext('2d');if(!ctx)return;
 var W=canvas.width,H=canvas.height,pad=38;ctx.clearRect(0,0,W,H);
 var days=last7(),counts=days.map(function(d){return habits.filter(function(h){return h.checks[iso(d)]}).length});
 var max=Math.max(1,habits.length);
 ctx.font='11px Verdana';ctx.fillStyle='#8a6f5c';ctx.strokeStyle='#ecd3b8';
 for(var g=0;g<=max;g++){var y=H-pad-(g/max)*(H-pad-18);ctx.beginPath();ctx.moveTo(pad,y);ctx.lineTo(W-10,y);ctx.stroke();ctx.fillText(String(g),18,y+4)}
 var bw=(W-pad-20)/7;
 counts.forEach(function(c,i){
  var h=(c/max)*(H-pad-18),x=pad+8+i*bw;
  ctx.fillStyle=i===6?'#d97b36':'#2d8a4e';ctx.fillRect(x,H-pad-h,bw-18,Math.max(h,2));
  ctx.fillStyle='#33241a';ctx.fillText(String(c),x+8,H-pad-h-6);
  ctx.fillStyle='#8a6f5c';ctx.fillText(days[i].toLocaleDateString('en-IN',{weekday:'short'}),x,H-pad+16);
 });
}
function render(){
 var t=today();
 $('todayLabel').textContent='— today is '+t.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'short',year:'numeric'});
 var doneToday=habits.filter(function(h){return h.checks[iso(t)]}).length;
 var bestCurrent=habits.length?Math.max.apply(null,habits.map(currentStreak)):0;
 var totalChecks=habits.reduce(function(a,h){return a+Object.keys(h.checks).filter(function(k){return h.checks[k]}).length},0);
 $('stats').innerHTML=[[habits.length,'Active habits'],[doneToday+' / '+habits.length,'Done today'],[bestCurrent+' days','Best current streak'],[totalChecks,'Total check-ins']]
  .map(function(s){return '<div class="stat"><b>'+s[0]+'</b><span>'+s[1]+'</span></div>'}).join('');
 if(!habits.length){
  $('habits').innerHTML='<div class="empty"><h3>No habits yet</h3><p>Add your first habit using the form, or load the sample habits to see streaks and the weekly chart.</p></div>';
 }else{
  $('habits').innerHTML=habits.map(function(h){
   var wc=weekCount(h),pct=Math.min(100,Math.round(wc/h.target*100));
   var days=last7().map(function(d){
    var key=iso(d),done=!!h.checks[key],isToday=key===iso(t);
    return '<div class="day"><button class="'+(done?'done':'')+(isToday?' today':'')+'" data-toggle="'+h.id+'" data-date="'+key+'" aria-pressed="'+done+'" aria-label="Toggle '+esc(h.name)+' on '+key+'">'+(done?'<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true" style="vertical-align:-2px"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>':d.getDate())+'</button><span>'+d.toLocaleDateString('en-IN',{weekday:'short'})+'</span></div>';
   }).join('');
   return '<article class="habit"><h3>'+esc(h.name)+'</h3><div class="meta">'+esc(h.cat)+' · target '+h.target+'x/week · current streak <strong>'+currentStreak(h)+' days</strong> · best streak '+bestStreak(h)+' days</div>'+
   '<div class="week">'+days+'</div>'+
   '<div class="meta">This week: '+wc+' of '+h.target+' target days ('+pct+'%)</div><div class="progress"><i style="width:'+pct+'%"></i></div>'+
   '<button class="small ghost" data-edit="'+h.id+'">Edit</button><button class="small ghost" data-del="'+h.id+'">Delete</button></article>';
  }).join('');
 }
 drawChart();
}
function resetForm(){editingId=null;$('habitForm').reset();$('hTarget').value=5;$('formTitle').textContent='Add a habit';$('saveBtn').textContent='Add habit';$('cancelBtn').hidden=true}
$('habitForm').addEventListener('submit',function(e){
 e.preventDefault();
 var name=$('hName').value.trim(),cat=$('hCat').value,target=Number($('hTarget').value);
 if(!name)return show('Error: habit name is required.','err');
 if(name.length>60)return show('Error: habit name must be 60 characters or less.','err');
 if(!Number.isInteger(target)||target<1||target>7)return show('Error: target must be a whole number from 1 to 7 days per week.','err');
 var dup=habits.some(function(h){return h.name.toLowerCase()===name.toLowerCase()&&h.id!==editingId});
 if(dup)return show('Error: a habit named "'+name+'" already exists.','err');
 if(editingId){var h=habits.find(function(x){return x.id===editingId});h.name=name;h.cat=cat;h.target=target;show('Habit updated.','ok')}
 else{habits.push({id:Date.now()+'-'+Math.random().toString(36).slice(2,7),name:name,cat:cat,target:target,checks:{}});show('Habit added. Tap today’s circle when you do it.','ok')}
 save();resetForm();render();
});
$('cancelBtn').addEventListener('click',function(){resetForm();show('','')});
$('habits').addEventListener('click',function(e){
 var tgl=e.target.closest('button[data-toggle]'),ed=e.target.closest('button[data-edit]'),del=e.target.closest('button[data-del]');
 if(tgl){
  var h=habits.find(function(x){return x.id===tgl.dataset.toggle});if(!h)return;
  if(h.checks[tgl.dataset.date])delete h.checks[tgl.dataset.date];else h.checks[tgl.dataset.date]=true;
  save();render();return;
 }
 if(ed){
  var h2=habits.find(function(x){return x.id===ed.dataset.edit});if(!h2)return;
  editingId=h2.id;$('hName').value=h2.name;$('hCat').value=h2.cat;$('hTarget').value=h2.target;
  $('formTitle').textContent='Edit habit';$('saveBtn').textContent='Save changes';$('cancelBtn').hidden=false;show('Editing '+h2.name,'ok');return;
 }
 if(del){
  var h3=habits.find(function(x){return x.id===del.dataset.del});if(!h3)return;
  if(!confirm('Delete habit "'+h3.name+'" and its check-ins?'))return;
  habits=habits.filter(function(x){return x.id!==h3.id});if(editingId===h3.id)resetForm();
  save();render();show('Habit deleted.','ok');
 }
});
$('seedBtn').addEventListener('click',function(){
 var t=today();
 function checksFor(offsets){var c={};offsets.forEach(function(o){c[iso(addDays(t,-o))]=true});return c}
 habits=[
  {id:'seed1',name:'Morning walk 20 min',cat:'Health',target:5,checks:checksFor([0,1,2,3,5,6,7,8])},
  {id:'seed2',name:'Read 20 minutes',cat:'Learning',target:6,checks:checksFor([1,2,4,5,6])},
  {id:'seed3',name:'No phone after 10 pm',cat:'Mind',target:4,checks:checksFor([0,2,3])}];
 save();resetForm();render();show('Sample habits loaded (demo data with recent check-ins).','ok');
});
$('clearBtn').addEventListener('click',function(){
 if(!habits.length)return show('Nothing to clear.','err');
 if(!confirm('Clear all habits and check-ins?'))return;
 habits=[];save();resetForm();render();show('All habits cleared.','ok');
});
load();render();
