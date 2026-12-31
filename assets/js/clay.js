/* مظهر الطين: لوحات الألوان ومُبدّلها ورسم الواحة. اللون يتغير وحده، ولا يمس المحتوى ولا المحفوظات. */
import {$,$$,get,put,sheet,icon} from './core.js';
export const THEMES=[['emerald','زمردي','#216c58'],['navy','كحلي','#315f95'],['petrol','بترولي','#176476'],['saudi','أخضر سعودي','#006c35'],['turquoise','تركواز','#23c6c4'],['royal-blue','أزرق ملكي','#315dcc'],['olive','زيتوني','#687b37'],['burgundy','عنابي','#913b56'],['dusty-rose','وردي مطفأ','#af7188'],['copper','نحاسي','#a4573e'],['yellow','أصفر','#ffdf00'],['beige','بيج رملي','#d5b78c'],['beige-light','بيج كريمي','#f4e3c7'],['greige','بيج حجري','#c8bbab'],['ivory','عاجي','#ece8dc'],['ivory-light','عاجي فاتح','#fffdf6'],['milk-white','أبيض حليبي','#ffffff']];
export const theme=()=>{const t=get('clay','emerald');return THEMES.some(x=>x[0]===t)?t:'emerald'};
export function applyTheme(t){document.documentElement.dataset.theme=t;$$('[data-clay]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.clay===t));$('meta[name=theme-color]').content=getComputedStyle(document.documentElement).getPropertyValue('--bar-color')||'#e7eeea'}
export const swatches=()=>`<div class="swatches" role="group" aria-label="لون التطبيق">${THEMES.map(([k,n,c])=>`<button data-clay="${k}" aria-pressed="${k===theme()}"><i style="background-color:${c}"></i><span>${n}</span></button>`).join('')}</div>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-clay]');if(b){put('clay',b.dataset.clay);applyTheme(b.dataset.clay)}});
export const pick=()=>sheet('لون التطبيق',swatches());

/* واحة من طين: نخلة تنبت من كتاب مفتوح، وهو شعار التطبيق مجسّمًا */
const leaf=(d,c,w=17)=>`<path d="${d}" fill="none" stroke="var(${c})" stroke-width="${w}" stroke-linecap="round"/>`;
export const oasis=()=>`<svg class="oasis" viewBox="0 0 260 232" aria-hidden="true"><defs>
<filter id="puff" x="-20%" y="-20%" width="140%" height="150%" color-interpolation-filters="sRGB">
<feComponentTransfer in="SourceAlpha" result="out"><feFuncA type="table" tableValues="1 0"/></feComponentTransfer>
<feGaussianBlur in="out" stdDeviation="3.4"/><feOffset dx="3.5" dy="4.500"/><feComposite in2="SourceAlpha" operator="in" result="a"/><feFlood flood-color="#fff" flood-opacity=".62"/><feComposite in2="a" operator="in" result="hi"/>
<feGaussianBlur in="out" stdDeviation="4.400"/><feOffset dx="-4.500" dy="-6"/><feComposite in2="SourceAlpha" operator="in" result="b"/><feFlood flood-color="#10261f" flood-opacity=".4"/><feComposite in2="b" operator="in" result="lo"/>
<feGaussianBlur in="SourceAlpha" stdDeviation="4"/><feOffset dx="4" dy="6" result="c"/><feFlood flood-color="#0b1f19" flood-opacity=".26"/><feComposite in2="c" operator="in" result="sh"/>
<feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/><feMergeNode in="lo"/><feMergeNode in="hi"/></feMerge></filter></defs>
<g filter="url(#puff)"><path fill="var(--artFace2)" d="M20 186c0-19 49-32 110-32s110 13 110 32v8c0 19-49 32-110 32S20 213 20 194Z"/></g>
<ellipse cx="130" cy="184" rx="108" ry="29" fill="var(--art2)"/>
<g><ellipse cx="62" cy="186" rx="29" ry="9.500" fill="var(--artFace3)"/><ellipse cx="64" cy="187.500" rx="26.500" ry="7.800" fill="var(--art3)"/></g>
<g filter="url(#puff)"><path fill="var(--artFace1)" d="M136 201c-14-10-32-13-50-10-4 .7-7-2-7-6v-30c0-4 2-6 6-7 20-3 38 0 51 11 13-11 31-14 51-11 4 1 6 3 6 7v30c0 4-3 6.700-7 6-18-3-36 0-50 10Z"/></g>
<g filter="url(#puff)"><path fill="var(--art1)" d="M133 190c-13-9-28-12-43-10v-32c16-3 32 0 43 10ZM139 190c13-9 28-12 43-10v-32c-16-3-32 0-43 10Z"/></g>
<g stroke="var(--artFace1)" stroke-width="3" stroke-linecap="round" fill="none" opacity=".75"><path d="M99 157c9-.8 17 .800 25 5M99 167c9-.8 17 .800 25 5M173 157c-9-.8-17 .800-25 5M173 167c-9-.8-17 .800-25 5"/></g>
<g filter="url(#puff)" fill="var(--artFace2)"><rect x="126" y="138" width="22" height="20" rx="8"/><rect x="125.500" y="122" width="20.500" height="20" rx="8"/><rect x="124" y="106" width="19.500" height="20" rx="8"/><rect x="122" y="90" width="18.500" height="20" rx="8"/><rect x="120" y="75" width="17.500" height="20" rx="8"/></g>
<g filter="url(#puff)">${leaf('M128 72C140 44 164 34 188 50','--leaf2')}${leaf('M128 72C116 44 92 34 68 50','--leaf2')}</g>
<g filter="url(#puff)">${leaf('M128 72C126 50 134 34 152 22','--leaf1',16)}${leaf('M128 72C122 52 112 34 96 25','--leaf1',16)}</g>
<g filter="url(#puff)">${leaf('M129 74C148 62 172 68 184 92','--leaf1')}${leaf('M127 74C108 62 84 68 72 92','--leaf1')}</g>
<g filter="url(#puff)" fill="var(--warning)"><circle cx="117" cy="86" r="8"/><circle cx="139" cy="87" r="8"/><circle cx="128" cy="92" r="8.500"/></g></svg>`;
