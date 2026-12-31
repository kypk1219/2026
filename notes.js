// 편지 아래 익명 한마디. 저장소에 연결되지 않으면 칸을 아예 보여주지 않는다.
{
const API='https://hpruemrxukpquwscamsn.supabase.co/rest/v1/rpc/',KEY='sb_publishable__AGDS9p_ylVfns5BW_tj7Q_HMTgrtoH';
const call=(f,b)=>fetch(API+f,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(b||{})}).then(r=>r.ok?r.json():Promise.reject(r.status));
let id;try{id=localStorage.getItem('onz-id')}catch{}
id=id||crypto.randomUUID();
document.head.insertAdjacentHTML('beforeend',`<style>
#nt{margin-top:clamp(72px,12vw,120px)}
#nt h2{font-size:clamp(28px,5.4vw,42px);line-height:1.35;text-align:center;text-wrap:balance}
#nt form{margin-top:30px;padding:18px 20px 20px;rotate:-.6deg}
#nt textarea{display:block;width:100%;min-height:112px;resize:vertical;border:0;border-bottom:1px solid var(--ink);border-radius:0;padding:4px 0 10px;background:none;color:var(--ink);color-scheme:light;font:18px/1.7 "Instrument Serif","Gowun Batang",serif;outline-offset:6px}
#nt textarea::placeholder{color:#0d0d0d99}
#nt form div{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:14px;font-size:16px}
#nt form button{flex:none;min-width:104px;height:48px;background:var(--red);color:#fff;font-size:18px}
#nt form button:disabled{opacity:.5}
#nt ul{list-style:none;margin:40px 0 0;padding:0;display:grid;gap:12px}
#nt li{width:fit-content;max-width:86%;padding:14px 18px 12px;rotate:-.9deg;overflow-wrap:anywhere}
#nt li:nth-child(even){justify-self:end;rotate:.8deg}
#nt li p{margin:0;font-size:18px;line-height:1.6;white-space:pre-line}
#nt li small{display:block;margin-top:4px;font-size:14px}
#nt .more[hidden]{display:none}
#nt .more:not([hidden]){display:block}
#nt .more{margin:26px auto 0;min-width:120px;height:46px;border:1px solid #777;border-radius:23px;font-size:17px}
</style>`);
const box=document.createElement('div');box.id='nt';box.hidden=true;
box.innerHTML=`<h2>기다리는 작품이나 보고싶은 영필을 남겨주세요</h2>
<form class="p"><textarea maxlength="200" aria-label="익명으로 한마디 남기기" placeholder="익명으로 남겨져요."></textarea>
<div><span aria-live="polite">0 / 200</span><button type="submit">남기기</button></div></form><ul></ul><button type="button" class="more" hidden>더 보기</button>`;
document.getElementById('mail').append(box);
const [form,ta,say,go,ul,more]=['form','textarea','form span','form button','ul','.more'].map(q=>box.querySelector(q));
let all=[],n=15;
const day=new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',month:'numeric',day:'numeric'});
const draw=()=>{ul.replaceChildren(...all.slice(0,n).map(x=>{const li=document.createElement('li'),p=document.createElement('p'),s=document.createElement('small');li.className='p';p.textContent=x.body;s.textContent=day.format(new Date(x.at));li.append(p,s);return li}));more.hidden=all.length<=n};
const why={len:'한 글자 이상, 200자까지 쓸 수 있어요.',link:'링크는 남길 수 없어요.',slow:'잠시 뒤에 다시 남겨주세요.'};
ta.addEventListener('input',()=>{say.textContent=ta.value.length+' / 200'});
more.addEventListener('click',()=>{n+=15;draw()});
form.addEventListener('submit',e=>{e.preventDefault();if(!ta.value.trim()){say.textContent='내용을 적어주세요.';return}
 go.disabled=true;call('add_note',{v:id,t:ta.value}).then(r=>{if(r.err){say.textContent=why[r.err]||'남기지 못했어요.';return}
 all=r;draw();ta.value='';say.textContent='남겼어요.'},()=>{say.textContent='연결이 안 돼서 못 남겼어요. 다시 눌러주세요.'}).finally(()=>{go.disabled=false})});
call('get_notes').then(r=>{all=r;draw();box.hidden=false},()=>{});
}
