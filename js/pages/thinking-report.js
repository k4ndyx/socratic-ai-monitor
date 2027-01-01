import {$,esc} from '../utils.js';
import {LV,L} from '../data/lessons.js';
import {store,cur} from '../state.js';
export function renderReport(){
 const s=cur(),l=L[s.lesson];
 const pairs=[];let lv=0;
 // rebuild accepted replies: a reply is accepted when the next tutor turn carries that level's praise
 s.msgs.forEach((m,i)=>{const n=s.msgs[i+1];if(m[0]==='me'&&n&&lv<5&&n[1].startsWith(l.q[lv][3])){pairs.push(m[1]);lv++}});
 $('#reportBody').innerHTML=`<div><h2>Báo cáo tư duy: <span lang="vi">${l.title}</span></h2><p class="muted">Quá trình tư duy của học sinh, bằng chính lời của mình, qua từng bước.</p></div>
 <div class="stats">${[['Cấp độ đã đạt',s.level+' / 5'],['Câu trả lời đã viết',s.msgs.filter(m=>m[0]==='me').length],['Gợi ý đã dùng',s.hints],['Lần xin đáp án được chuyển hướng',s.blocked]].map(a=>`<div class="card"><span class="muted small">${a[0]}</span><b>${a[1]}</b></div>`).join('')}</div>
 <div class="card"><h3>Quá trình tư duy</h3>${LV.map((v,i)=>`<div class="item" style="justify-content:flex-start;align-items:flex-start"><span class="chip ${pairs[i]?'ok':''}">${i+1}. ${v[0]}</span><p class="serif ${pairs[i]?'':'muted'}" lang="vi">${pairs[i]?esc(pairs[i]):'Chưa đạt tới tầng này.'}</p></div>`).join('')}</div>
 <div class="row"><button class="btn primary" data-start="${s.lesson}">${s.level<5&&!s.ended?'Tiếp tục phiên học':'Phiên học mới'}</button><button class="btn" data-go="dashboard">Về trang tổng quan</button></div>`;
}
