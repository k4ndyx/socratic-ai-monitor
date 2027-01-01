import {$$} from './utils.js';
import {setActiveTab} from './components/navbar.js';
import {renderDash} from './pages/dashboard.js';
import {renderWork} from './pages/workspace.js';
import {renderReport} from './pages/thinking-report.js';
import {renderTeacher} from './pages/teacher-dashboard.js';
const DASH=['dashboard','lessons','history','progress','preferences'];
export function render(){
 let h=location.hash.slice(1);if(![...DASH,'home','workspace','report','teacher'].includes(h))h='home';
 const view=DASH.includes(h)?'dashboard':h;
 $$('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+view));
 setActiveTab(view);
 if(view==='dashboard')renderDash(h);
 if(view==='workspace')renderWork();
 if(view==='report')renderReport();
 if(view==='teacher')renderTeacher();
 window.scrollTo({top:0,behavior:'instant'});
}
export function go(h){if(location.hash==='#'+h)render();else location.hash=h}
