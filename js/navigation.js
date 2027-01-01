import {store} from './state.js';
import {save} from './storage.js';
import {go,render} from './router.js';
import {resumeOrCreate} from './services/session-service.js';
export function initNavigation(){
addEventListener('hashchange',render);
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-go],[data-start],[data-report]');if(!b)return;
 if(b.dataset.go)go(b.dataset.go);
 else if(b.dataset.start){resumeOrCreate(b.dataset.start);go('workspace')}
 else{store.S.cur=+b.dataset.report;save();go('report')}
});
}
