function topics(pool){
 if(!skills[0].attempts)return [0,...pool.filter(n=>n!==0)]
 return pool
}
function banner(){return `<div class="mast"><div><small>${"EQUITY RESEARCH   /   FUNDAMENTALS"}</small><h1>${lang==='cn'&&run()?.deck[run().idx]%6===0?"成本涨了，毛利率会少几个点？":t('subtitle')}</h1></div>${button(t('library')+' ↗','special','dark')}</div>`}
function custom(v){
 return '<div class="ledger" dir="ltr">'+['A','B'].map((x,j)=>'<div>'+x+'<strong>'+(j?v.b:v.a)+'</strong><progress max="'+Math.max(v.a,v.b)+'" value="'+(j?v.b:v.a)+'"></progress></div>').join('')+'</div>'
}
function widget(){return '<h3>Gross margin</h3><div id="model">'+t('axes').split(' / ').map((k,j)=>'<label>'+k+' <b id="n'+j+'"></b><input type="range" min="1" max="200" value="'+(j?55:100)+'"></label>').join('')+'<output></output></div>'}
function after(){return ''}
function activate(){
 const f=()=>{const [a,b]=Array.from(document.querySelectorAll('#model input'),(x,j)=>Number($('#n'+j).textContent=x.value));$('#model output').textContent=((a-b)/a*100).toFixed(1)+'%'}
 $('#model').oninput=f;f()
}
