const lab={"n":12,"axis":"Quarter","unit":"M","series":["Gross profit","Operating income"],"slug":"openbb-rattle","start":1};
const $ = id=>document.getElementById(id);
const inputs=[...document.querySelectorAll('input')];
const params=new URLSearchParams(location.search);
for (const input of inputs) if(params.has(input.id))input.value=params.get(input.id);
let engine, csv;
function draw(){
  const [a,b]=inputs.map(input=>{ $(input.id+'v').textContent=input.value+' '+input.dataset.unit;return +input.value;});
  const lines=[0,1].map(side=>Array.from({length:lab.n},(_,i)=>engine.sample_at(i,a,b,side)));
  const min=Math.min(...lines.flat()),max=Math.max(...lines.flat());
  const w=Math.max(260,$('plot').clientWidth), h=w<500?225:284;
  const x=i=>14+i*(w-28)/(lab.n-1);
  const y=v=>max===min?h/2:24+(max-v)/(max-min)*(h-64);
  let svg='<svg role="img" aria-label="Two series, see full results in the table below" width="100%" viewBox="0 0 '+w+' '+h+'">';
  for(let j=0;j<5;j++)svg+='<path d="M14 '+(24+(h-64)*j/4)+'H'+(w-14)+'" stroke="#315452" stroke-dasharray="3 6"/>';
  for (const s of [1,0]) {
    const line=lines[s],color=s?'#ffa588':'#bbf868';
    $('end'+s).textContent=line.at(-1).toFixed(2)+lab.unit;
    svg+='<path fill="none" stroke-width="'+(s?5:3)+'" stroke="'+color+'" stroke-linejoin="round" d="M'+line.map((v,i)=>x(i)+' '+y(v)).join(' L')+'"/>';
    line.forEach((v,i)=>{svg+='<circle cx="'+x(i)+'" cy="'+y(v)+'" r="'+(s?4:3)+'" fill="'+color+'"><title>'+lab.axis+' '+(i+lab.start)+' · '+lab.series[s]+' '+v.toFixed(2)+lab.unit+'</title></circle>'});
  }
  svg+='<g fill="#b2cec7" font-size="12" font-family="monospace"><text x="12" y="'+(h-6)+'">'+lab.axis+' '+lab.start+'</text><text x="'+(w-12)+'" text-anchor="end" y="'+(h-6)+'">'+lab.axis+' '+(lab.n-1+lab.start)+'</text></g></svg>';
  $('plot').innerHTML=svg;
  csv=[lab.axis,...lab.series].join(',')+'\n';
  $('rows').innerHTML=lines[0].map((v,i)=>{
    const row=[i+lab.start,v.toFixed(2),lines[1][i].toFixed(2)];
    csv+=row.join(',')+'\n';
    return '<tr>'+row.map(n=>'<td>'+n+'</td>').join('')+'</tr>';
  }).join('');
  $('status').textContent='';
}
async function start(){
  const response=await fetch('model.wasm');
  engine=(await WebAssembly.instantiate(await response.arrayBuffer())).instance.exports;
  draw();
  inputs.forEach(i=>i.oninput=draw);
  window.addEventListener('resize',draw);
  $('reset').onclick=()=>{inputs.forEach(i=>i.value=i.defaultValue);draw()};
  $('share').onclick=async()=>{
    const url=location.origin+location.pathname+'?'+new URLSearchParams(inputs.map(i=>[i.id,i.value]));
    try{await navigator.clipboard.writeText(url);$('status').textContent='Link copied.'}catch{$('status').textContent=url}
  };
  $('csv').onclick=()=>{
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download=lab.slug+'.csv';a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  };
}
start().catch(()=>{$('status').textContent='Enable WebAssembly and reload the page to run this lab.'});
