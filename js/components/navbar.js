import {$$} from '../utils.js';
export function setActiveTab(view){$$('.tabs button').forEach(b=>b.dataset.go===view?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));}
