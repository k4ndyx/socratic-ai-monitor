import {$,$$} from '../utils.js';
export function setActiveSide(v){
$$('#dashNav button').forEach(b=>b.toggleAttribute('aria-current',false));
 $(`#dashNav [data-go="${v}"]`).setAttribute('aria-current','page');
}
