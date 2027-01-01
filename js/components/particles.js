import {$} from '../utils.js';
import {store} from '../state.js';
export function initParticles(){
const cv=$('#dust'),cx=cv.getContext('2d');let P=[];
function size(){cv.width=innerWidth;cv.height=innerHeight;P=Array.from({length:Math.min(70,innerWidth/18|0)},()=>[Math.random()*cv.width,Math.random()*cv.height,Math.random()*1.6+.4,Math.random()*.18+.04])}
function draw(move){cx.clearRect(0,0,cv.width,cv.height);cx.fillStyle='rgba(175,185,255,.45)';for(const p of P){if(move){p[1]-=p[3];if(p[1]<0)p[1]=cv.height}cx.beginPath();cx.arc(p[0],p[1],p[2],0,7);cx.fill()}}
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
addEventListener('resize',()=>{size();draw()});size();draw();
(function tick(){if(!still&&store.S.prefs.motion)draw(true);requestAnimationFrame(tick)})();
}
