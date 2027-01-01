import {$,esc} from '../utils.js';
import {LV,L} from '../data/lessons.js';
import {store,cur} from '../state.js';
import {bars} from '../components/charts.js';
const CLASS=[['Trần Minh Anh',4,2,0],['Lê Hoàng Nam',3,5,3],['Phạm Thu Hà',5,1,0],['Nguyễn Gia Bảo',2,6,4],['Võ Khánh Linh',4,3,1],['Đặng Quốc Huy',3,2,0]];
export function renderTeacher(){
 const pct=f=>Math.round(CLASS.filter(f).length/CLASS.length*100);
 const rate=(lv,min)=>lv>min?'Tốt':lv===min?'Đạt':'Cần hỗ trợ';
 $('#teacherBody').innerHTML=`<div><h2>Tổng quan lớp học: 11A1, <span>Vợ nhặt</span></h2><p class="muted">Dữ liệu minh họa với tên giả định, cho thấy những gì giáo viên có thể xem sau tiết học.</p></div>
 <div class="split"><div class="card"><h3>Quá trình tư duy: học sinh dừng ở cấp độ nào</h3>${bars(LV.map((v,i)=>['Cấp độ '+(i+1)+': '+v[0],pct(c=>c[1]===i+1)]))}</div>
 <div class="card"><h3>Đánh giá quá trình học tập</h3>${bars([['Mức độ hiểu văn bản',pct(c=>c[1]>=2)],['Năng lực lập luận',pct(c=>c[1]>=3)],['Khả năng phản biện',pct(c=>c[1]>=4)]])}<p class="small muted" style="margin-top:10px">Tỉ lệ học sinh đạt cấp độ 2, 3 và 4 trở lên.</p></div></div>
 <div class="card"><h3>Nhận xét của giáo viên</h3><p style="margin-top:10px">Một số học sinh còn dừng ở Cấp độ 3 trở xuống. Tiết sau nên mở đầu bằng một cuộc tranh luận ngắn: người vợ nhặt theo Tràng có phải chỉ vì miếng ăn? Mỗi bên cần nêu hai chi tiết trong văn bản.</p></div>
 <div class="card" style="overflow-x:auto"><h3>Danh sách học sinh</h3><table style="width:100%;border-collapse:collapse;margin-top:10px;min-width:860px;text-align:left"><tr class="muted small">${['Học sinh','Cấp độ đạt được','Hiểu văn bản','Lập luận','Phản biện','Gợi ý','Xin đáp án','Theo dõi'].map(h=>'<th>'+h+'</th>').join('')}</tr>${CLASS.map(c=>{const help=c[3]>2||c[1]<3;return `<tr style="border-top:1px solid var(--line)"><td style="padding:12px 0">${c[0]}</td><td>${c[1]} / 5</td><td>${rate(c[1],2)}</td><td>${rate(c[1],3)}</td><td>${rate(c[1],4)}</td><td>${c[2]}</td><td>${c[3]}</td><td><span class="chip ${help?'warm':'ok'}">${help?'Cần trao đổi':'Đúng tiến độ'}</span></td></tr>`}).join('')}</table></div>`;
}
