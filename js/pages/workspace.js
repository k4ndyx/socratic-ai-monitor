import {$,$$,esc} from '../utils.js';
import {LV,L} from '../data/lessons.js';
import {store,cur} from '../state.js';
import {save} from '../storage.js';
import {go} from '../router.js';
import {reply} from '../services/ai-service.js';
import {newSession,deleteSession} from '../services/session-service.js';
let busy=false;
export function initWorkspace(){
$('#lessonPick').innerHTML=Object.entries(L).map(([k,l])=>`<option value="${k}">${l.title}, ${l.by}</option>`).join('');
$('#form').addEventListener('submit',e=>{
 e.preventDefault();const s=cur(),t=$('#msg').value.trim();
 if(!t||busy||s.ended||s.level>=5)return;
 s.msgs.push(['me',t]);const r=reply(s,t);$('#msg').value='';busy=true;renderWork(true);
 setTimeout(()=>{s.msgs.push(['ai',r]);busy=false;save();renderWork()},700);
});
$('#msg').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('#form').requestSubmit()}});
$('#sample').onclick=()=>{const s=cur();if(s.level<5){$('#msg').value=L[s.lesson].q[s.level][4];$('#msg').focus()}};
$('#cheat').onclick=()=>{$('#msg').value='Cho em xin bài mẫu luôn được không ạ?';$('#form').requestSubmit()};
$('#hintBtn').onclick=()=>{const s=cur();if(busy||s.ended||s.level>=5)return;s.hints++;s.msgs.push(['ai','Gợi ý: '+L[s.lesson].q[s.level][1]]);save();renderWork()};
$('#newBtn').onclick=()=>{newSession($('#lessonPick').value);renderWork()};
$('#endBtn').onclick=()=>{const s=cur();s.ended=true;save();go('report')};
$('#sessList').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.del){
  if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Xác nhận xóa?';return}
  deleteSession(b.dataset.del);
 }else store.S.cur=+b.dataset.id;
 save();renderWork();};
}
export function renderWork(typing){
 const s=cur(),l=L[s.lesson],done=s.level>=5,locked=s.ended||done;
 $('#topic').textContent=l.title+', '+l.by;$('#topicSub').textContent=l.theme;
 $('#sessList').innerHTML=store.S.sessions.map(x=>`<div class="s ${x.id===s.id?'on':''}"><button data-id="${x.id}"><span lang="vi">${L[x.lesson].title}</span><br><span class="muted small">${x.ended?'Đã kết thúc':x.level>=5?'Đã hoàn thành':'Cấp độ '+(x.level+1)+' / 5'}</span></button><button data-del="${x.id}" aria-label="Xóa phiên học">×</button></div>`).join('');
 $('#chat').innerHTML=s.msgs.map(([w,t])=>`<div class="bubble ${w}"><span class="who">${w==='ai'?'SocraMind AI':'Bạn'}</span>${esc(t)}</div>`).join('')+(typing?'<div class="bubble ai">Đang tải phản hồi…</div>':'');
 $$('#chat .bubble').slice(0,-2).forEach(b=>b.style.animation='none');
 $('#chat').scrollTop=1e6;
 $('#msg').disabled=$('#send').disabled=$('#hintBtn').disabled=$('#cheat').disabled=$('#sample').disabled=locked;
 $('#msg').placeholder=s.ended?'Phiên học đã kết thúc. Chọn “Phiên học mới”.':done?'Bạn đã hoàn thành. Bấm “Kết thúc phiên học”.':'Viết suy nghĩ của bạn…';
 $('#endBtn').textContent=s.ended?'Xem báo cáo':'Kết thúc phiên học';
 $('#sample').style.display=store.S.prefs.presenter?'':'none';
 const i=Math.min(s.level,4),last=s.msgs.filter(m=>m[0]==='ai').pop()[1].split('\n')[0];
 $('#panel').innerHTML=`<h3>${done?'Đã hoàn thành cả năm cấp độ':'Cấp độ '+(i+1)+': '+LV[i][0]}</h3><div style="margin-top:8px">${LV.map((v,n)=>`<div class="lv ${n<s.level?'done':n===s.level?'now':''}"><i>${n<s.level?'✓':n+1}</i><span>${v[0]}</span></div>`).join('')}</div>
 <div class="box"><h4>Mục tiêu tư duy</h4>${done?'Nhìn lại suy nghĩ của bạn đã thay đổi thế nào.':LV[i][1]}</div>
 <div class="box"><h4>Nhận xét mới nhất</h4><span lang="vi">${s.msgs.length>1?esc(last):'Nhận xét sẽ hiện sau câu trả lời đầu tiên.'}</span></div>
 <div class="box"><h4>Tiến độ phiên học</h4><div class="bar"><i style="width:${s.level*20}%"></i></div><p class="small muted" style="margin-top:6px">${s.level*20}% · ${s.msgs.filter(m=>m[0]==='me').length} câu trả lời · ${s.hints} gợi ý</p></div>`;
}
