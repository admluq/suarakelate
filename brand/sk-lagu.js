/* Skrin pembukaan dan pemain lagu SuaraKelate, untuk semua halaman.
   Muatkan dengan <script src=".../brand/sk-lagu.js"></script> terus selepas <body>.
   - Skrin pembukaan muncul sekali bagi setiap lawatan (sessionStorage).
   - Jika pelawat pilih lagu, pemain muncul semula di halaman seterusnya.
     Pelayar mungkin tidak benarkan lagu bermula sendiri selepas tukar halaman; tekan main pada pemain.
   - "Tutup lagu" menghentikan lagu untuk baki lawatan.
   Tanpa JavaScript, laman dibuka seperti biasa. */
(() => {
const KEY = 'sk-lagu'; // '' = belum masuk, 'on' = masuk dengan lagu, 'off' = masuk tanpa lagu / lagu ditutup
const SRC = 'https://www.youtube.com/embed/OiTZq3lIZNw?autoplay=1&playsinline=1';
const LOGO = new URL('stacked-dark.svg', document.currentScript.src).href;
const root = document.documentElement;
const get = () => { try { return sessionStorage.getItem(KEY) || ''; } catch (e) { return ''; } };
const set = v => { try { sessionStorage.setItem(KEY, v); } catch (e) {} };

const css = `
.sk-open{position:fixed;inset:0;z-index:50;display:grid;place-items:center;padding:24px;background:radial-gradient(120% 90% at 70% 10%,#1f6f8b 0,#0e3a4d 45%,#071525 100%);color:#fff;text-align:center}
.sk-on body{overflow:hidden}
.sk-open .sk-in{display:grid;justify-items:center;gap:26px;max-width:520px}
.sk-open img{width:min(240px,60vw);height:auto}
.sk-open p{margin:0;font:400 clamp(17px,1.5vw,20px)/1.6 var(--f-body);color:#d5e8ee}
.sk-open .btn{min-height:58px;padding:0 36px;font-size:17px}
.sk-open .sk-skip{background:none;border:0;color:#aab6c2;font:500 14px var(--f-body);text-decoration:underline;text-underline-offset:3px;cursor:pointer;padding:8px}
.sk-player{position:fixed;z-index:40;left:max(12px,env(safe-area-inset-left,0px));bottom:max(12px,env(safe-area-inset-bottom,0px));width:200px;display:grid;gap:8px;filter:drop-shadow(0 14px 30px rgba(0,0,0,.35));transition:transform .4s ease}
.sk-player iframe{display:block;width:200px;height:200px;border:0;border-radius:12px;background:#000}
.sk-player .sk-close{min-height:44px;border:0;border-radius:10px;background:var(--navy);color:#fff;font:700 14px var(--f-btn);cursor:pointer}
.sk-player .sk-tab{position:absolute;right:-48px;bottom:0;width:44px;height:44px;border:0;border-radius:0 12px 12px 0;background:color-mix(in srgb,var(--navy) 80%,transparent);color:#fff;font:600 20px/1 var(--f-head);cursor:pointer;opacity:0;pointer-events:none;transition:opacity .4s}
.sk-player.sk-hide{transform:translateX(calc(-100% - max(12px,env(safe-area-inset-left,0px))));filter:none}
.sk-player.sk-hide .sk-tab{opacity:.75;pointer-events:auto}
.sk-player.sk-hide .sk-tab:hover{opacity:1}
.sk-player button:focus-visible,.sk-open button:focus-visible{outline:3px solid #ffd23f;outline-offset:2px}
.sk-play body{padding-bottom:calc(64px + env(safe-area-inset-bottom,0px))}
@media(prefers-reduced-motion:reduce){.sk-player,.sk-player .sk-tab{transition:none}}
`;
document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);

const player = () => {
 const w = document.createElement('div');
 w.className = 'sk-player';
 w.innerHTML = `<iframe src="${SRC}" title="Lagu SuaraKelate" allow="autoplay; encrypted-media" allowfullscreen></iframe><button class="sk-close" type="button">Tutup lagu</button><button class="sk-tab" type="button" aria-label="Tunjuk pemain lagu">&#9835;</button>`;
 let t;
 const hide = ms => { clearTimeout(t); t = setTimeout(() => w.classList.add('sk-hide'), ms); };
 const show = () => { clearTimeout(t); w.classList.remove('sk-hide'); };
 // Hover dengan tetikus sahaja; sentuhan telefon tidak dikira sebagai hover.
 w.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(); });
 w.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hide(700); });
 w.addEventListener('focusin', show);
 w.addEventListener('focusout', () => hide(2500));
 // Telefon tiada hover: tekan tab untuk tunjuk, menyorok semula selepas 6 saat.
 w.querySelector('.sk-tab').addEventListener('click', () => { show(); hide(6000); });
 w.querySelector('.sk-close').addEventListener('click', () => { clearTimeout(t); w.remove(); root.classList.remove('sk-play'); set('off'); });
 document.body.appendChild(w);
 root.classList.add('sk-play');
 hide(3000);
};

const state = get();
if (state === 'on') { player(); return; }
if (state === 'off') return;

root.classList.add('sk-on');
document.body.insertAdjacentHTML('afterbegin', `<div class="sk-open" id="sk-open" role="dialog" aria-modal="true" aria-labelledby="sk-t">
<div class="sk-in">
<img src="${LOGO}" alt="SuaraKelate" width="260" height="183">
<p id="sk-t">Suara rakyat Kelantan.</p>
<button class="btn fill" type="button" id="sk-go">Masuk SuaraKelate &#9835;</button>
<button class="sk-skip" type="button" id="sk-skip">Masuk tanpa lagu</button>
</div>
</div>`);
const enter = music => {
 root.classList.remove('sk-on');
 document.getElementById('sk-open').remove();
 set(music ? 'on' : 'off');
 if (music) player();
};
document.getElementById('sk-go').addEventListener('click', () => enter(true));
document.getElementById('sk-skip').addEventListener('click', () => enter(false));
document.getElementById('sk-go').focus({focusVisible: false});
})();
