import {$,$$} from '../utils.js';
import {LV} from '../data/lessons.js';
export function initHome(){
$('#explore').onclick=()=>$('#problem').scrollIntoView({behavior:'smooth'});
$('#ladder').innerHTML=LV.map((v,i)=>`<button class="rung" aria-pressed="false" data-i="${i}"><b>${i+1}</b><strong>${v[0]}</strong><span>${v[1]}</span></button>`).join('');
function pick(i){$$('.rung').forEach((r,n)=>r.setAttribute('aria-pressed',n===i));$('#rungQ').textContent=LV[i][2]}
$('#ladder').onclick=e=>{const b=e.target.closest('.rung');if(b)pick(+b.dataset.i)};
pick(0);
}
