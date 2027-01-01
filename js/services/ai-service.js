// Scripted tutor. No AI model or external API is called.
import {L} from '../data/lessons.js';
const wantsAnswer=t=>/đáp án|bài mẫu|viết (hộ|giúp|thay|cho)|làm (hộ|giúp|bài)|cho (em|mình).{0,25}(bài|câu trả lời|phân tích)|trả lời (hộ|giúp)/i.test(t);
export function reply(s,text){
 const q=L[s.lesson].q[s.level], low=text.toLowerCase();
 if(wantsAnswer(low)){s.blocked++;return 'Mình sẽ không viết câu trả lời thay em, vì phần suy nghĩ mới là phần của em. Mình gợi ý nhé: '+q[1]}
 const words=low.trim().split(/\s+/).length, hit=q[2].some(k=>low.includes(k));
 if(words<6){return 'Em đã bắt đầu rồi. Em viết rõ hơn thành một hai câu, kèm lý do hoặc chi tiết trong truyện nhé?'}
 if(!hit){s.hints++;return 'Mình chưa thấy ý của em gắn với câu hỏi. Gợi ý: '+q[1]+' Em thử lại nhé.'}
 s.level++;
 if(s.level===5)return q[3]+'\n\nEm đã đi hết năm cấp độ tư duy. Bấm “Kết thúc phiên học” để xem báo cáo hành trình của mình.';
 return q[3]+'\n\n'+L[s.lesson].q[s.level][0];
}
