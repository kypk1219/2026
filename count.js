// 누적 방문자와 작품별 도장 수. 숫자는 Supabase에 저장된다. 연결이 안 되면 아무것도 표시하지 않는다.
{
const API='https://hpruemrxukpquwscamsn.supabase.co/rest/v1/rpc/',KEY='sb_publishable__AGDS9p_ylVfns5BW_tj7Q_HMTgrtoH';
const call=(f,b)=>fetch(API+f,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(b||{})}).then(r=>r.ok?r.json():Promise.reject(r.status));
let id=null;
try{id=localStorage.getItem('onz-id');if(!id){const n=crypto.randomUUID();localStorage.setItem('onz-id',n);id=localStorage.getItem('onz-id')}}catch{id=null}
document.head.insertAdjacentHTML('beforeend','<style>#cnt{margin:18px 0 0;font-size:22px;line-height:1.4}#pk button[data-n]::before{content:attr(data-n);position:absolute;left:14px;bottom:10px;font:22px/1 "Instrument Serif",serif;color:var(--red)}</style>');
const pk=document.getElementById('pk'),bs=[...pk.children],picked=()=>bs.filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.textContent);
const line=document.createElement('p');line.id='cnt';line.hidden=true;document.getElementById('top').append(line);
const draw=s=>{line.textContent=`지금까지 ${s.visits.toLocaleString()}명이 다녀갔어요.`;line.hidden=!s.visits;
 bs.forEach(b=>{const n=s.picks[b.textContent];if(n)b.dataset.n=n.toLocaleString();else delete b.dataset.n})};
let turn=0,timer;
const run=(f,b)=>{const t=++turn;call(f,b).then(s=>{if(t===turn)draw(s)}).catch(()=>{})};
const had=picked();
if(!id)run('stats');else if(had.length)run('set_picks',{v:id,w:had});else run('visit',{v:id});
if(id)pk.addEventListener('click',()=>{clearTimeout(timer);timer=setTimeout(()=>run('set_picks',{v:id,w:picked()}),400)});
}
