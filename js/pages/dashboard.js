import {$,esc} from '../utils.js';
import {LV,L} from '../data/lessons.js';
import {store,cur} from '../state.js';
import {save} from '../storage.js';
import {go} from '../router.js';
import {lineChart,bars} from '../components/charts.js';
import {setActiveSide} from '../components/sidebar.js';
import {resetDemo} from '../services/session-service.js';
const answered=()=>118+store.S.sessions.reduce((a,s)=>a+s.level,0);
const weeks=[1,2,3,4,5,6].map(n=>'Tuần '+n);
const skills=()=>LV.map((v,i)=>[v[0],[88,76,64,47,39][i]]);
const topicCards=()=>Object.entries(L).map(([k,l])=>{const s=store.S.sessions.find(x=>x.lesson===k),p=s?s.level*20:0;return `<div class="card"><span class="chip">${s?(p===100?'Đã hoàn thành':'Đang học'):'Chưa bắt đầu'}</span><h3 lang="vi">${l.title}</h3><p class="muted small" lang="vi">${l.by} · ${l.theme}</p><div class="bar" style="width:100%"><i style="width:${p}%"></i></div><button class="btn sm" data-start="${k}">${p&&p<100?'Học tiếp':'Bắt đầu'}</button></div>`}).join('');
const history=n=>store.S.sessions.slice(0,n).map(s=>`<div class="item"><div><strong lang="vi">${L[s.lesson].title}</strong><p class="muted small">Đạt ${s.level}/5 cấp độ · ${s.msgs.filter(m=>m[0]==='me').length} câu trả lời · ${s.hints} gợi ý</p></div><button class="btn sm" data-report="${s.id}">Xem quá trình tư duy</button></div>`).join('');
export function renderDash(v){
 const c=cur(),l=L[c.lesson];
 const head=(h,p)=>`<div><h2>${h}</h2><p class="muted">${p}</p></div>`;
 const chart=`<div class="card"><h3>Cấp độ trung bình đạt được mỗi phiên</h3>${lineChart([1.8,2.3,2.6,3.1,3.4,3.9],weeks,5,'Cấp độ trung bình')}</div>`;
 let h='';
 if(v==='dashboard')h=head('Chào Minh Anh, hôm nay bạn muốn hỏi điều gì?','Lớp 11A1 · Hồ sơ học sinh minh họa')+
 `<div class="stats">${[['Tổng số phiên học',22+store.S.sessions.length],['Câu hỏi đã trả lời',answered()],['Tiến trình tư duy','78%'],['Bài học đã hoàn thành',8+store.S.sessions.filter(s=>s.level>=5).length]].map(a=>`<div class="card"><span class="muted small">${a[0]}</span><b>${a[1]}</b></div>`).join('')}</div>
 <div class="card"><div class="row" style="justify-content:space-between"><div><h3>Tiếp tục hành trình học tập</h3><p class="muted" lang="vi">${l.title}, ${l.by}: ${c.level>=5?'đã hoàn thành':'cấp độ '+(c.level+1)+', '+LV[c.level][0].toLowerCase()}</p></div><button class="btn primary" data-go="workspace">Học tiếp</button></div></div>
 <div class="split">${chart}<div class="card"><h3>Hoạt động học tập gần đây</h3><div style="margin-top:10px">${history(3)}</div></div></div>
 <h3>Chủ đề Ngữ văn gợi ý</h3><div class="topics">${topicCards()}</div>`;
 if(v==='lessons')h=head('Bài học của tôi','Chọn một tác phẩm và bắt đầu đặt câu hỏi.')+`<div class="topics">${topicCards()}</div>`;
 if(v==='history')h=head('Lịch sử tư duy','Mỗi phiên học lưu lại cả con đường suy nghĩ, không chỉ kết luận.')+`<div class="card">${history(99)}</div>`;
 if(v==='progress')h=head('Tiến trình học tập','Dữ liệu minh họa trong sáu tuần gần nhất.')+`<div class="split">${chart}<div class="card"><h3>Mức độ thành thạo từng cấp độ</h3>${bars(skills())}</div></div><div class="card"><h3>Số câu hỏi đã trả lời mỗi tuần</h3>${lineChart([9,14,17,21,26,31],weeks,40,'Số câu hỏi')}</div>`;
 if(v==='preferences')h=head('Cài đặt','Chỉ lưu trên trình duyệt này.')+`<div class="card"><label class="opt">Hiệu ứng nền chuyển động<input type="checkbox" id="pMotion" ${store.S.prefs.motion?'checked':''}></label><label class="opt">Công cụ thuyết trình (nút điền câu trả lời mẫu)<input type="checkbox" id="pPresenter" ${store.S.prefs.presenter?'checked':''}></label><div class="row" style="margin-top:14px"><button class="btn sm" id="reset">Khôi phục dữ liệu minh họa</button></div></div>`;
 $('#dashBody').innerHTML=h;
 setActiveSide(v);
 if(v==='preferences'){
  $('#pMotion').onchange=e=>{store.S.prefs.motion=e.target.checked;save()};
  $('#pPresenter').onchange=e=>{store.S.prefs.presenter=e.target.checked;save()};
  $('#reset').onclick=e=>{if(!e.target.dataset.sure){e.target.dataset.sure=1;e.target.textContent='Xác nhận khôi phục? Các phiên học của bạn sẽ bị xóa.';return}resetDemo();go('dashboard')};
 }
}
