import {store} from './state.js';
const KEY='socramind-v2';
export function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.sessions)store.S=d}catch(e){}}
export const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(store.S))}catch(e){}};
