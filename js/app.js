import {load} from './storage.js';
import {render} from './router.js';
import {initNavigation} from './navigation.js';
import {initHome} from './pages/home.js';
import {initWorkspace} from './pages/workspace.js';
import {initParticles} from './components/particles.js';

const PAGES=['home','dashboard','workspace','thinking-report','teacher-dashboard'];
async function loadPages(){
 const html=await Promise.all(PAGES.map(async n=>{
  const r=await fetch(new URL(`../pages/${n}.html`,import.meta.url));
  if(!r.ok)throw new Error(`${n}: ${r.status}`);
  return r.text();}));
 document.querySelector('main').innerHTML=html.join('');
}
try{
 await loadPages();load();initHome();initWorkspace();initNavigation();render();initParticles();
}catch(e){
 console.error(e);
 document.querySelector('main').textContent='Không tải được trang. Vui lòng tải lại.';
}
