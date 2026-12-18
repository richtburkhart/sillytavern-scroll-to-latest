// Read-only UI: no imports, network, timers, or account-setting writes.
function installLatest() {
(() => {
 if (window.stLabRemoveLatest) return;
 const chat=document.querySelector('#chat'); if(!chat)return;
 const button=document.createElement('button');
 Object.assign(button,{id:'st-lab-latest',type:'button',textContent:'↓',title:'Jump to latest message',hidden:true});
 button.setAttribute('aria-label','Jump to latest message');
 const style=document.createElement('style');
 style.textContent='#st-lab-latest{position:fixed;z-index:9;width:44px;height:44px;border-radius:50%;border:1px solid #cfc7d4;background:#2a2630;color:white;font:22px system-ui;box-shadow:0 1px 6px #0008} #st-lab-latest[hidden],body.waifuMode #st-lab-latest{display:none!important}';
 document.head.append(style);document.documentElement.append(button);
 const vv=window.visualViewport;
 function layout(){
  const rect=chat.getBoundingClientRect();
  const vx=vv?.offsetLeft??0, vy=vv?.offsetTop??0;
  const vr=vx+(vv?.width??innerWidth), vb=vy+(vv?.height??innerHeight);
  const left=Math.min(vr,rect.right)-56, top=Math.min(vb,rect.bottom)-56;
  const wasVisible=!button.hidden;
  button.hidden=document.body.classList.contains('waifuMode')||rect.height<90||chat.scrollHeight-chat.scrollTop-chat.clientHeight<120||vb-vy<300||left<Math.max(vx,rect.left)||top<Math.max(vy,rect.top);
  if(button.hidden&&wasVisible&&document.activeElement===button)chat.focus({preventScroll:true});
  Object.assign(button.style,{left:left+'px',top:top+'px',right:'auto',bottom:'auto'});
 }
 button.onclick=()=>{chat.scrollTo({top:chat.scrollHeight-chat.clientHeight,behavior:'instant'});layout()};
 const mo=new MutationObserver(layout); mo.observe(chat,{childList:true,subtree:true});mo.observe(document.body,{attributes:true,attributeFilter:['class']});
 const ro=new ResizeObserver(layout);ro.observe(chat);
 chat.addEventListener('scroll',layout,{passive:true});vv?.addEventListener('resize',layout);vv?.addEventListener('scroll',layout);
 window.stLabRemoveLatest=()=>{mo.disconnect();ro.disconnect();chat.removeEventListener('scroll',layout);vv?.removeEventListener('resize',layout);vv?.removeEventListener('scroll',layout);button.remove();style.remove();delete window.stLabRemoveLatest};
 layout();
})();
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', installLatest, { once: true });
} else {
  installLatest();
}
