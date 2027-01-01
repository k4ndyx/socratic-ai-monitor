import {L} from '../data/lessons.js';
import {store,seed} from '../state.js';
import {save} from '../storage.js';
export function newSession(k){
 const s={id:Date.now(),lesson:k,level:0,hints:0,blocked:0,ended:false,msgs:[['ai',L[k].q[0][0]]]};
 store.S.sessions.unshift(s);store.S.cur=s.id;save();return s;}
export function resumeOrCreate(k){
 const s=store.S.sessions.find(x=>x.lesson===k&&!x.ended&&x.level<5);
 if(s){store.S.cur=s.id;save()}else newSession(k);}
export function deleteSession(id){
 store.S.sessions=store.S.sessions.filter(s=>s.id!=id);
 if(!store.S.sessions.length)newSession('vonhat');
 if(!store.S.sessions.some(s=>s.id===store.S.cur))store.S.cur=store.S.sessions[0].id;}
export function resetDemo(){store.S={sessions:seed(),cur:1,prefs:store.S.prefs};save();}
