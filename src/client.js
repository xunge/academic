(()=>{
 document.documentElement.classList.add('js');
 const root=document.documentElement, theme=document.querySelector('#theme');
 const system=()=>matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
 const getTheme=()=>root.dataset.theme||system();
 function updateTheme(){theme?.setAttribute('aria-pressed',String(getTheme()==='dark'));if(theme)theme.title=getTheme()==='dark'?theme.dataset.light:theme.dataset.dark;}
 theme?.addEventListener('click',()=>{root.dataset.theme=getTheme()==='dark'?'light':'dark';try{localStorage.setItem('academic-theme',root.dataset.theme)}catch{}updateTheme()});updateTheme();
 matchMedia('(prefers-color-scheme: dark)').addEventListener('change',updateTheme);
 const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');menu?.addEventListener('click',()=>{const open=nav.dataset.open!=='true';nav.dataset.open=String(open);menu.setAttribute('aria-expanded',String(open))});
 const search=document.querySelector('#search'),year=document.querySelector('#year'),topic=document.querySelector('#topic'),type=document.querySelector('#type'),count=document.querySelector('#count'),empty=document.querySelector('#empty');
 if(search){const cards=[...document.querySelectorAll('[data-publication]')];function filter(){let n=0;const q=search.value.trim().toLowerCase();for(const card of cards){const visible=(!q||card.dataset.search.includes(q))&&(!year.value||card.dataset.year===year.value)&&(!topic.value||card.dataset.topic===topic.value)&&(!type.value||card.dataset.type===type.value);card.hidden=!visible;if(visible)n++}count.textContent=`${n} / ${cards.length} ${count.dataset.label}`;empty.hidden=n!==0}for(const el of [search,year,topic,type])el.addEventListener(el===search?'input':'change',filter);filter()}
 document.querySelectorAll('[data-copy]').forEach(btn=>btn.addEventListener('click',async()=>{const pre=document.getElementById(btn.dataset.copy);try{await navigator.clipboard.writeText(pre.textContent);btn.textContent=btn.dataset.done}catch{const range=document.createRange();range.selectNodeContents(pre);const details=pre.closest('details');if(details)details.open=true;const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);btn.textContent=btn.dataset.manual}setTimeout(()=>btn.textContent='BibTeX',1800)}));
})();
