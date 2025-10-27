// script.js

// ===== Scroll suave para links internos =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ===== Menu responsivo (mobile) =====
const menuBtn = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav ul');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
    menuBtn.classList.toggle('open');
  });
}
/* === Accessibility v5 script (appended) === */
(function(){

// helper to read css custom property, returning numeric value and unit
function getVarValue(name){ var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim(); if(!v) return {value:100, unit:'%'}; if(v.endsWith('%')) return {value: parseFloat(v), unit: '%'}; if(v.endsWith('px')) return {value: parseFloat(v), unit: 'px'}; var num = parseFloat(v); if(isNaN(num)) return {value:100, unit:'%'}; return {value: num, unit: '%'} }
function setVarValue(name, value, unit){ if(unit==='px') document.documentElement.style.setProperty(name, String(value)+'px'); else document.documentElement.style.setProperty(name, String(value)+'%'); }

  if(window.__ap_v5_inited) return;
  window.__ap_v5_inited = true;
  function qs(s,r=document){return r.querySelector(s);} function qsa(s,r=document){return Array.from((r||document).querySelectorAll(s));}
  function announce(msg){ const a=qs('#ap-announcer'); if(a) a.textContent = msg; }

  const KEY='ap_v5_settings'; let settings = JSON.parse(localStorage.getItem(KEY)||'{}');
  if(typeof settings.fontSize==='undefined') settings.fontSize='100%'; if(typeof settings.lineHeight==='undefined') settings.lineHeight='1.5';
  function save(){ localStorage.setItem(KEY, JSON.stringify(settings)); }

  function injectPanel(){
    if(qs('#acess-panel')) return;
    const panelHTML = `
      <button id="acess-btn" aria-haspopup="true" aria-expanded="false" aria-controls="acess-panel"><span class="ap-ico" aria-hidden="true">♿</span><span>Acessibilidade</span></button>
      <aside id="acess-panel" aria-hidden="true" role="dialog" aria-label="Painel de acessibilidade">
        <div id="ap-announcer" role="status" aria-live="polite" style="position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden;"></div>
        <div class="ap-header"><h2>Acessibilidade</h2><button id="ap-close" aria-label="Fechar painel">✕</button></div>
        <div class="ap-body">
          <div class="section"><h3>Tipos de acessibilidade</h3><div class="stack" id="types-stack">
            <button class="ap-btn" data-action="toggle" data-key="lowVision" aria-pressed="false"><svg class="ap-svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12 5c-7 0-11 7-11 7s4 7 11 7 11-7 11-7-4-7-11-7zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"/></svg><div><span class="label">Baixa visão</span><div class="desc">Aumenta tamanho geral e contraste</div></div></button>
            <button class="ap-btn" data-action="toggle" data-key="colorBlind" aria-pressed="false"><svg class="ap-svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A3.5,3.5 0 0,0 15.5,17.5C16.88,17.5 18,16.38 18,15A3,3 0 0,0 15,12A3,3 0 0,1 12,9A3,3 0 0,1 9,12A3,3 0 0,0 12,15A3.5,3.5 0 0,0 15.5,18C18.985,18 22,15 22,12A9,9 0 0,0 12,3Z"/></svg><div><span class="label">Daltonismo</span><div class="desc">Usa paleta amigável para cores</div></div></button>
            <button class="ap-btn" data-action="toggle" data-key="epilepsy" aria-pressed="false"><svg class="ap-svg" viewBox="0 0 24 24"><path fill="currentColor" d="M13 2L3 14h7l-1 8 10-12h-7z"/></svg><div><span class="label">Epilepsia</span><div class="desc">Remove animações e flashes</div></div></button>
            <button class="ap-btn" data-action="toggle" data-key="dyslexia" aria-pressed="false"><svg class="ap-svg" viewBox="0 0 24 24"><path fill="currentColor" d="M3 4v3h3l3.6 8 3.6-8H21V4H3z"/></svg><div><span class="label">Dislexia</span><div class="desc">Fonte amigável e espaçamento</div></div></button>
          </div></div>

          <div class="section"><h3>Ajustes de texto</h3><div class="stack"><div class="font-controls"><button class="small-btn" id="font-up">A+</button><button class="small-btn" id="font-down">A-</button><button class="small-btn" id="lh-up">Esp+</button><button class="small-btn" id="lh-down">Esp-</button><button class="small-btn" id="toggle-dyslexia">Fonte Disléxica</button></div></div></div>


          <div class="section"><h3>Navegação e Conteúdo</h3><div class="stack">
            <button class="ap-btn" id="cursor-black" data-action="cursor" data-key="black" aria-pressed="false"><svg class="ap-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="6" fill="currentColor"/></svg><div><span class="label">Cursor Preto</span><div class="desc">Cursor de alto contraste</div></div></button>
            <button class="ap-btn" id="cursor-white" data-action="cursor" data-key="white" aria-pressed="false"><svg class="ap-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="6" fill="white" stroke="black" stroke-width="1"/></svg><div><span class="label">Cursor Branco</span><div class="desc">Cursor claro com contorno</div></div></button>
            <button class="ap-btn" id="highlight-text" data-action="highlight"><svg class="ap-svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12 17.3L7.24 20l1.24-5.18L4.5 10.9l5.3-.46L12 5l2.2 5.44 5.3.46-4 3.92L16.76 20z"/></svg><div><span class="label">Destacar texto</span><div class="desc">Aplica destaque amarelo à seleção</div></div></button>
            <button class="ap-btn" id="hide-images" data-action="hide-images" aria-pressed="false"><svg class="ap-svg" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="14" rx="2" ry="2" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/></svg><div><span class="label">Esconder imagens</span><div class="desc">Remove imagens da visualização</div></div></button>
          </div></div>

          <div class="section"><h3>Resetar</h3><div class="stack">
            
            <button class="ap-btn" id="reset-btn" data-action="reset"><svg class="ap-svg" viewBox="0 0 24 24"><path fill="currentColor" d="M21 12l-3-3v2H8.5L12 4l-6 12h2l1.5-3H18v2l3-3z"/></svg><div><span class="label">Restaurar padrões</span><div class="desc">Volta às configurações iniciais</div></div></button>
          </div></div>

        </div></aside><div id="virtual-keyboard" aria-hidden="true"><div class="vk-row" id="vk-row-1"></div><div class="vk-row" id="vk-row-2"></div><div class="vk-row" id="vk-row-3"></div><div style="display:flex; gap:6px; justify-content:space-between;"><div class="vk-key" data-key=" " style="flex:1">Espaço</div><div class="vk-key" data-key="Backspace">Del</div><div class="vk-key" data-key="Enter">Enter</div></div></div>
    `;
    const main = document.querySelector('main');
    if(main) main.insertAdjacentHTML('beforeend', panelHTML); else document.body.insertAdjacentHTML('beforeend', panelHTML);
  }

  injectPanel();

  // references and handlers (abbreviated)
  const panel = qs('#acess-panel'); const acessBtn = qs('#acess-btn'); const closeBtn = qs('#ap-close');
  acessBtn.addEventListener('click', ()=>{ const open = panel.classList.toggle('open'); acessBtn.setAttribute('aria-expanded', open); panel.setAttribute('aria-hidden', !open); });
  closeBtn.addEventListener('click', ()=>{ panel.classList.remove('open'); acessBtn.setAttribute('aria-expanded','false'); panel.setAttribute('aria-hidden','true'); });

  function applySettings(){
    document.body.classList.toggle('ap-low-vision', !!settings.lowVision);
    if(settings.colorBlind){ document.documentElement.style.setProperty('--ap-rose','#ffd166'); document.documentElement.style.setProperty('--ap-purple','#2b6cb0'); } else { document.documentElement.style.setProperty('--ap-rose','#ff6fb5'); document.documentElement.style.setProperty('--ap-purple','#6c5ce7'); }
    document.body.classList.toggle('ap-no-animations', !!settings.epilepsy);
    document.body.classList.toggle('ap-tdah', !!settings.tdah);
    document.body.classList.toggle('ap-dyslexia-font', !!settings.dyslexia);
    document.body.classList.toggle('ap-high-contrast', !!settings.highContrast);
    document.body.classList.toggle('ap-invert', !!settings.invert);
    document.body.classList.toggle('ap-desaturate', !!settings.desaturate);
    document.body.classList.toggle('ap-hide-images', !!settings.hideImages);
    document.documentElement.style.setProperty('--ap-font-size', settings.fontSize || '100%');
    document.documentElement.style.setProperty('--ap-line-height', settings.lineHeight || '1.5');
    // cursor
    if(settings.cursor==='black'){ const blob=new Blob(['<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><circle cx="16" cy="16" r="6" fill="black"/></svg>'],{type:'image/svg+xml'}); const url=URL.createObjectURL(blob); document.documentElement.style.cursor='url('+url+') 16 16, auto'; setTimeout(()=>URL.revokeObjectURL(url),60000); }
    else if(settings.cursor==='white'){ const blob=new Blob(['<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><circle cx="16" cy="16" r="6" fill="white" stroke="black" stroke-width="1"/></svg>'],{type:'image/svg+xml'}); const url=URL.createObjectURL(blob); document.documentElement.style.cursor='url('+url+') 16 16, auto'; setTimeout(()=>URL.revokeObjectURL(url),60000); }
    else { document.documentElement.style.cursor=''; }
    // update buttons
    ['lowVision','colorBlind','epilepsy','tdah','dyslexia','highContrast','invert','desaturate','hideImages'].forEach(k=>{ const el=qs('[data-key="'+k+'"]'); if(el){ const a=!!settings[k]; el.classList.toggle('active',a); el.setAttribute('aria-pressed', a?'true':'false'); } });
    const cb=qs('#cursor-black'); const cw=qs('#cursor-white'); if(cb) setButtonActive(cb, settings.cursor==='black'); if(cw) setButtonActive(cw, settings.cursor==='white');
  }

  function setButtonActive(btn, active){ if(!btn) return; if(active){ btn.classList.add('active'); btn.setAttribute('aria-pressed','true'); } else { btn.classList.remove('active'); btn.setAttribute('aria-pressed','false'); } }
  if(typeof settings.fontSize==='undefined') settings.fontSize='100%'; if(typeof settings.lineHeight==='undefined') settings.lineHeight='1.5';
  applySettings();

  qsa('[data-action="toggle"]').forEach(btn=>{ btn.addEventListener('click', ()=>{ const key=btn.dataset.key; settings[key]=!settings[key]; save(); applySettings(); announce((settings[key]?'Ativado: ':'Desativado: ')+btn.querySelector('.label').textContent); }); });

  qs('#font-up').addEventListener('click', ()=>{
    var cur = getVarValue('--ap-font-size');
    var nv = Math.min(200, (cur.value * 1.10)).toFixed(2);
    setVarValue('--ap-font-size', nv, cur.unit);
    settings.fontSize = nv + cur.unit;
    save(); applySettings(); announce('Tamanho do texto aumentado');
  });
  qs('#font-down').addEventListener('click', ()=>{
    var cur = getVarValue('--ap-font-size');
    var nv = Math.max(60, (cur.value / 1.10)).toFixed(2);
    setVarValue('--ap-font-size', nv, cur.unit);
    settings.fontSize = nv + cur.unit;
    save(); applySettings(); announce('Tamanho do texto reduzido');
  });
  qs('#lh-up').addEventListener('click', ()=>{
    var cur = getVarValue('--ap-line-height');
    var nv = (parseFloat(cur.value) + 0.1).toFixed(2);
    setVarValue('--ap-line-height', nv, cur.unit);
    settings.lineHeight = nv; save(); applySettings(); announce('Espaçamento aumentado');
  });
  qs('#lh-down').addEventListener('click', ()=>{
    var cur = getVarValue('--ap-line-height');
    var nv = Math.max(1, (parseFloat(cur.value) - 0.1)).toFixed(2);
    setVarValue('--ap-line-height', nv, cur.unit);
    settings.lineHeight = nv; save(); applySettings(); announce('Espaçamento reduzido');
  });
  qs('#toggle-dyslexia').addEventListener('click', ()=>{ settings.dyslexia=!settings.dyslexia; save(); applySettings(); announce('Fonte disléxica '+(settings.dyslexia?'ativada':'desativada')); });

  qsa('[data-action="style-toggle"]').forEach(btn=>{ btn.addEventListener('click', ()=>{ const key=btn.dataset.key; settings[key]=!settings[key]; save(); applySettings(); announce((settings[key]?'Ativado: ':'Desativado: ')+btn.querySelector('.label').textContent); }); });

  qs('#cursor-black').addEventListener('click', ()=>{ settings.cursor = settings.cursor==='black'? null : 'black'; save(); applySettings(); announce('Cursor preto '+(settings.cursor==='black'?'ativado':'desativado')); });
  qs('#cursor-white').addEventListener('click', ()=>{ settings.cursor = settings.cursor==='white'? null : 'white'; save(); applySettings(); announce('Cursor branco '+(settings.cursor==='white'?'ativado':'desativado')); });

  qs('#highlight-text').addEventListener('click', ()=>{
    const sel = window.getSelection();
    if(!sel || !sel.rangeCount){ alert('Selecione o texto que deseja destacar primeiro.'); return; }
    const range = sel.getRangeAt(0);
    if(range.collapsed || !range.toString().trim()){ alert('Selecione o texto que deseja destacar primeiro.'); return; }
    try{
      const wrapper = document.createElement('span'); wrapper.className='ap-highlighted';
      const frag = range.extractContents(); wrapper.appendChild(frag); range.insertNode(wrapper); sel.removeAllRanges(); announce('Texto destacado');
    } catch(e){ try{ document.execCommand('hiliteColor', false, '#ffd166'); announce('Texto destacado (fallback)'); } catch(err){ alert('Não foi possível destacar esse texto.'); } }
  });

  qs('#hide-images').addEventListener('click', ()=>{ settings.hideImages = !settings.hideImages; save(); applySettings(); announce(settings.hideImages ? 'Imagens escondidas' : 'Imagens exibidas'); });

  (function(){ const vk = null; const vkBtn = null; const rows=['qwertyuiop','asdfghjkl','zxcvbnm']; rows.forEach((r,i)=>{ const c = qs('#vk-row-'+(i+1)); if(!c) return; r.split('').forEach(ch=>{ const k = document.createElement('div'); k.className='vk-key'; k.textContent=ch; k.dataset.key=ch; c.appendChild(k); }); }); vk.addEventListener('click',(ev)=>{ const keyEl = ev.target.closest('.vk-key'); if(!keyEl) return; const key = keyEl.dataset.key; const active = document.activeElement; if(active && (active.tagName==='INPUT' || active.tagName==='TEXTAREA' || active.isContentEditable)){ if(key==='Backspace'){ const start=active.selectionStart||0; const end=active.selectionEnd||0; const val=active.value||''; if(start>0){ active.value = val.slice(0,start-1)+val.slice(end); active.selectionStart=active.selectionEnd=start-1; active.dispatchEvent(new Event('input',{bubbles:true})); } } else if(key==='Enter'){ if(active.tagName==='INPUT' || active.tagName==='TEXTAREA'){ active.value=(active.value||'')+'\\n'; active.dispatchEvent(new Event('input',{bubbles:true})); } else { document.execCommand('insertText', false, '\\n'); } } else if(key===' '){ const start=active.selectionStart||0; const end=active.selectionEnd||0; const val=active.value||''; active.value = val.slice(0,start)+' '+val.slice(end); active.selectionStart=active.selectionEnd=start+1; active.dispatchEvent(new Event('input',{bubbles:true})); } else { const start=active.selectionStart||0; const end=active.selectionEnd||0; const val=active.value||''; active.value = val.slice(0,start)+key+val.slice(end); active.selectionStart=active.selectionEnd=start+1; active.dispatchEvent(new Event('input',{bubbles:true})); } } else { document.execCommand('insertText', false, key); } }); vkBtn.addEventListener('click', ()=>{ const isOpen = vk.style.display==='block'; if(isOpen){ vk.style.display='none'; setButtonActive(vkBtn,false); announce('Teclado virtual fechado'); } else { vk.style.display='block'; setButtonActive(vkBtn,true); announce('Teclado virtual aberto'); } }); })();

  function ensureVlibrasAndTrigger(){ const VL_SCRIPT='https://vlibras.gov.br/app/vlibras-plugin.js'; function tryClick(){ const selectors=['[title*=\"VLibras\"]','[aria-label*=\"VLibras\"]','#vlibras-button button','.vlibras-plugin','.vlibras_trigger','.vlibrasLauncher','#vlibras-plugin']; for(const s of selectors){ const el=document.querySelector(s); if(el){ try{ el.click(); return true; } catch(e){ console.warn('vlibras click', e); } } } return false; } if(tryClick()) return; if(!document.querySelector('script[src*=\"vlibras-plugin\"]')){ const s=document.createElement('script'); s.src=VL_SCRIPT; s.defer=true; s.onload=()=> setTimeout(()=>tryClick(),1200); s.onerror=()=> alert('Erro ao carregar VLibras (verifique bloqueadores).'); document.head.appendChild(s); } let observed=false; const obs=new MutationObserver((m,o)=>{ if(tryClick()){ observed=true; o.disconnect(); } }); obs.observe(document.body,{childList:true,subtree:true}); setTimeout(()=>{ if(!observed) obs.disconnect(); },10000); }
  qs('#vlibras-trigger').addEventListener('click', ()=>{ ensureVlibrasAndTrigger(); announce('VLibras acionado'); });

  qs('#reset-btn').addEventListener('click', ()=>{ settings={}; save(); applySettings(); announce('Configurações restauradas'); alert('Configurações restauradas. Recarregue a página se necessário.'); });
  document.addEventListener('keydown',(e)=>{ if(e.altKey && e.key.toLowerCase()==='a'){ panel.classList.toggle('open'); } });
  window.addEventListener('beforeunload', save);

})();
// bind outside VLibras button
var vOutside = qs('#vlibras-outside'); if(vOutside){ vOutside.addEventListener('click', function(){ ensureVlibrasAndTrigger(); announce('VLibras acionado'); }); }
