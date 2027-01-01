import {L} from './data/lessons.js';
export const seed=()=>[
 {id:2,lesson:'chipheo',level:3,hints:1,blocked:0,ended:false,msgs:[['ai',L.chipheo.q[0][0]],['me',L.chipheo.q[0][4]],['ai',L.chipheo.q[0][3]+'\n\n'+L.chipheo.q[1][0]],['me',L.chipheo.q[1][4]],['ai',L.chipheo.q[1][3]+'\n\n'+L.chipheo.q[2][0]],['me',L.chipheo.q[2][4]],['ai',L.chipheo.q[2][3]+'\n\n'+L.chipheo.q[3][0]]]},
 {id:1,lesson:'vonhat',level:0,hints:0,blocked:0,ended:false,msgs:[['ai',L.vonhat.q[0][0]]]}];
export const store={S:{sessions:seed(),cur:1,prefs:{motion:true,presenter:true}}};
export const cur=()=>store.S.sessions.find(s=>s.id===store.S.cur)||store.S.sessions[0];
