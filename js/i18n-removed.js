export const translations={
 en:{language:'العربية',home:'Home',about:'About me',vision:'Vision',projects:'Projects',contact:'Contact',creative:'Creative developer',theme:'Switch theme',layout:'Layout',email:'Email Ameer',ask:'Ask Prince',intro:'Welcome to my portfolio'},
 ar:{language:'English',home:'الرئيسية',about:'نبذة عني',vision:'رؤيتي',projects:'المشاريع',contact:'تواصل',creative:'مطور إبداعي',theme:'تبديل المظهر',layout:'التخطيط',email:'راسل أمير',ask:'اسأل برنس',intro:'مرحباً بك في معرض أعمالي'}
};
const textMap={Home:'home','About me':'about','Vision':'vision','Projects':'projects','Contact':'contact','Creative developer':'creative','Layout':'layout','Ask Prince':'ask','Welcome to my portfolio':'intro'};
function value(key,lang){return translations[lang]?.[key]||translations.en[key]||key}
export function setLanguage(lang){
 const next=lang==='ar'?'ar':'en'; document.documentElement.lang=next;document.documentElement.dir=next==='ar'?'rtl':'ltr';
 try{localStorage.setItem('ameer-language',next)}catch{}
 document.querySelectorAll('[data-lang-toggle]').forEach(b=>{b.textContent=value('language',next);b.setAttribute('aria-label',value('language',next));});
 document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;el.textContent=value(k,next)});
 document.querySelectorAll('[data-i18n-aria]').forEach(el=>el.setAttribute('aria-label',value(el.dataset.i18nAria,next)));
 document.querySelectorAll('[data-i18n-title]').forEach(el=>el.setAttribute('title',value(el.dataset.i18nTitle,next)));
 document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>el.setAttribute('placeholder',value(el.dataset.i18nPlaceholder,next)));
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(n=>{const key=textMap[n.nodeValue.trim()];if(key&&n.nodeValue.trim()===n.nodeValue)n.nodeValue=value(key,next)});
}
export function initLanguage(){const saved=localStorage.getItem('ameer-language')||'en';setLanguage(saved);document.querySelectorAll('[data-lang-toggle]').forEach(b=>b.addEventListener('click',()=>setLanguage(document.documentElement.lang==='ar'?'en':'ar')))}
