/* Small native DOM renderer. No framework or runtime dependencies. */
const Fragment = Symbol('fragment');
const slots = []; let cursor=0, scheduled=false; const effects=[];
function useState(initial){const i=cursor++;if(!(i in slots))slots[i]=typeof initial==='function'?initial():initial;return [slots[i],value=>{const next=typeof value==='function'?value(slots[i]):value;if(Object.is(next,slots[i]))return;slots[i]=next;queueRender();}];}
function useRef(initial){const i=cursor++;return slots[i]||(slots[i]={current:initial});}
function useEffect(fn,deps){const i=cursor++;const prev=slots[i];if(!prev||!deps||deps.some((d,j)=>!Object.is(d,prev.deps[j]))){slots[i]={deps,cleanup:prev?.cleanup};effects.push(()=>{slots[i].cleanup?.();slots[i].cleanup=fn();});}}
function queueRender(){if(scheduled)return;scheduled=true;queueMicrotask(()=>{scheduled=false;render();});}
function h(tag,props,...children){props=props||{};if(typeof tag==='function')return tag({...props,children});if(tag===Fragment)return children.flat(Infinity);return {tag,props,children:children.flat(Infinity).filter(c=>c!==null&&c!==undefined&&c!==false&&c!==true)};}
const motion=new Proxy({}, {get:(_,tag)=>(p)=>h(tag,p,...p.children)});
function AnimatePresence(p){return p.children;}
function Link(p){return h('a',p,...p.children);}
const ignored=new Set(['children','key','ref','initial','animate','exit','transition','viewport','whileHover','whileTap','whileInView','iconMarkup']);
function attrs(el,p,old={}){
 for(const k of Object.keys(old)){if(!(k in p)&&!ignored.has(k)&&!k.startsWith('on'))el.removeAttribute(k==='className'?'class':k);}
 for(const [k,v] of Object.entries(p)){
  if(ignored.has(k))continue;
  if(k.startsWith('on')){const type=k==='onChange'?'input':k.slice(2).toLowerCase();if(el['_'+type])el.removeEventListener(type,el['_'+type]);const fn=e=>{if(!e.nativeEvent)Object.defineProperty(e,'nativeEvent',{value:e});v(e);};el['_'+type]=fn;el.addEventListener(type,fn);continue;}
  if(k==='style'){el.removeAttribute('style');for(const [a,b]of Object.entries(v||{}))el.style[a]=typeof b==='number'&&!['opacity','zIndex','fontWeight','flex','flexGrow','flexShrink'].includes(a)?b+'px':b;continue;}
  if(['value','checked','selected'].includes(k)){if(el[k]!==v)el[k]=v;continue;}
  if(v===false||v==null)el.removeAttribute(k);else el.setAttribute(k==='className'?'class':k==='htmlFor'?'for':k,v===true?'':String(v));
 }
 if(p.animate?.width)el.style.width=p.animate.width;
 if(p.ref)p.ref.current=el;
}
function patch(parent,list,svg=false){list=list.flat(Infinity).filter(v=>v!==null&&v!==undefined&&typeof v!=='boolean');list.forEach((v,i)=>{let el=parent.childNodes[i];const text=typeof v!=='object';const ns=svg||v.tag==='svg';if(!el||(text?el.nodeType!==3:el.nodeType!==1||el.localName!==v.tag)){const n=text?document.createTextNode(String(v)):ns?document.createElementNS('http://www.w3.org/2000/svg',v.tag):document.createElement(v.tag);if(el)parent.replaceChild(n,el);else parent.appendChild(n);el=n;}
 if(text){if(el.textContent!==String(v))el.textContent=String(v);return;}attrs(el,v.props,el._props);el._props=v.props;if(v.props.iconMarkup){if(el._icon!==v.props.iconMarkup){el.innerHTML=v.props.iconMarkup.replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>[\s\S]*$/,'');el._icon=v.props.iconMarkup;}}else patch(el,v.children,ns);
 // Apply select values after options are available.
 if(v.props.value!==undefined&&el.value!==String(v.props.value))el.value=v.props.value;
 });while(parent.childNodes.length>list.length)parent.lastChild.remove();}
function render(){cursor=0;const tree=EpoxyDemoPage();patch(document.getElementById('app'),[tree]);effects.splice(0).forEach(fn=>fn());}

const iconMarkup={"GripVertical":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-grip-vertical\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <circle cx=\"9\" cy=\"12\" r=\"1\" />\n  <circle cx=\"9\" cy=\"5\" r=\"1\" />\n  <circle cx=\"9\" cy=\"19\" r=\"1\" />\n  <circle cx=\"15\" cy=\"12\" r=\"1\" />\n  <circle cx=\"15\" cy=\"5\" r=\"1\" />\n  <circle cx=\"15\" cy=\"19\" r=\"1\" />\n</svg>\n","Car":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-car\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\" />\n  <circle cx=\"7\" cy=\"17\" r=\"2\" />\n  <path d=\"M9 17h6\" />\n  <circle cx=\"17\" cy=\"17\" r=\"2\" />\n</svg>\n","Lock":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-lock\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" />\n  <path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />\n</svg>\n","Check":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-check\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M20 6 9 17l-5-5\" />\n</svg>\n","Phone":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-phone\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\" />\n</svg>\n","Square":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-square\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />\n</svg>\n","Disc":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-disc\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <circle cx=\"12\" cy=\"12\" r=\"2\" />\n</svg>\n","Layers":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-layers\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" />\n  <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" />\n  <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />\n</svg>\n","Star":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-star\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\" />\n</svg>\n","Heart":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-heart\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\" />\n</svg>\n","X":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-x\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M18 6 6 18\" />\n  <path d=\"m6 6 12 12\" />\n</svg>\n","Shield":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-shield\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" />\n</svg>\n","Layout":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-panels-top-left\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />\n  <path d=\"M3 9h18\" />\n  <path d=\"M9 21V9\" />\n</svg>\n","Settings":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-settings\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\" />\n  <circle cx=\"12\" cy=\"12\" r=\"3\" />\n</svg>\n","Droplet":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-droplet\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z\" />\n</svg>\n","TrendingUp":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-trending-up\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <polyline points=\"22 7 13.5 15.5 8.5 10.5 2 17\" />\n  <polyline points=\"16 7 22 7 22 13\" />\n</svg>\n","ArrowRight":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-arrow-right\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M5 12h14\" />\n  <path d=\"m12 5 7 7-7 7\" />\n</svg>\n","Users":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-users\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" />\n  <circle cx=\"9\" cy=\"7\" r=\"4\" />\n  <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" />\n  <path d=\"M16 3.13a4 4 0 0 1 0 7.75\" />\n</svg>\n","FileText":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-file-text\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" />\n  <path d=\"M14 2v4a2 2 0 0 0 2 2h4\" />\n  <path d=\"M10 9H8\" />\n  <path d=\"M16 13H8\" />\n  <path d=\"M16 17H8\" />\n</svg>\n","MessageSquare":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-message-square\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\" />\n</svg>\n","DollarSign":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-dollar-sign\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <line x1=\"12\" x2=\"12\" y1=\"2\" y2=\"22\" />\n  <path d=\"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6\" />\n</svg>\n","Calendar":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-calendar\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M8 2v4\" />\n  <path d=\"M16 2v4\" />\n  <rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" />\n  <path d=\"M3 10h18\" />\n</svg>\n","Briefcase":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-briefcase\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\" />\n  <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />\n</svg>\n","ArrowLeft":"<!-- @license lucide-static v0.468.0 - ISC -->\n<svg\n  class=\"lucide lucide-arrow-left\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m12 19-7-7 7-7\" />\n  <path d=\"M19 12H5\" />\n</svg>\n"};
function GripVertical(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.GripVertical});}
function Car(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.Car});}
function Lock(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.Lock});}
function Check(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.Check});}
function Phone(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.Phone});}
function Square(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.Square});}
function Disc(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.Disc});}
function Layers(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.Layers});}
function Star(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.Star});}
function Heart(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.Heart});}
function X(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.X});}
function Shield(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.Shield});}
function Layout(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.Layout});}
function Settings(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.Settings});}
function Droplet(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.Droplet});}
function TrendingUp(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.TrendingUp});}
function ArrowRight(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.ArrowRight});}
function Users(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.Users});}
function FileText(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.FileText});}
function MessageSquare(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.MessageSquare});}
function DollarSign(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.DollarSign});}
function Calendar(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.Calendar});}
function Briefcase(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.Briefcase});}
function ArrowLeft(p){return h('svg',{...p,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',iconMarkup:iconMarkup.ArrowLeft});}
// Dynamic Star Rating Component
function StarRating({ rating, size = 'w-4 h-4', className = '' }) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    return (h("div", { className: `flex items-center gap-0.5 ${className}` },
        [...Array(fullStars)].map((_, i) => (h(Star, { key: i, className: `${size} text-[#0EA5E9] fill-[#0EA5E9]` }))),
        hasHalfStar && (h("div", { className: "relative" },
            h(Star, { className: `${size} text-slate-600 absolute` }),
            h("div", { className: "absolute overflow-hidden", style: { width: '50%' } },
                h(Star, { className: `${size} text-[#0EA5E9] fill-[#0EA5E9]` })))),
        [...Array(emptyStars)].map((_, i) => (h(Star, { key: i + fullStars + (hasHalfStar ? 1 : 0), className: `${size} text-slate-600` })))));
}
function EpoxyDemoPage() {
    // Client Hub state
    const [showClientHub, setShowClientHub] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userType, setUserType] = useState(null);
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [loginError, setLoginError] = useState(false);
    // Business OS state - CRM Data Architecture
    const [smsMessage, setSmsMessage] = useState("Our team is on their way! Please ensure the garage is clear. Estimated arrival: 15 mins.");
    const [smsSent, setSmsSent] = useState(false);
    // Modal states
    const [showAddLeadModal, setShowAddLeadModal] = useState(false);
    const [showEstimateModal, setShowEstimateModal] = useState(false);
    // Add Lead form state
    const [newLeadForm, setNewLeadForm] = useState({
        name: '',
        phone: '',
        location: '',
        service: '',
        colorPreference: ''
    });
    // Estimate form state
    const [estimateForm, setEstimateForm] = useState({
        customer: '',
        service: '',
        sqFt: 1000,
        finish: '',
        colorPreference: ''
    });
    const [leads, setLeads] = useState([
        { id: 1, name: 'John D.', phone: '[YOUR PHONE]', location: '[Neighborhood]', service: '3-Car Garage', colorPreference: 'Tuxedo Flake', timestamp: '2 hours ago', status: 'inquiry' },
        { id: 2, name: 'Sarah M.', phone: '[YOUR PHONE]', location: '[Neighborhood]', service: 'Pool Deck', colorPreference: 'Textured Finish', timestamp: '5 hours ago', status: 'inquiry' },
        { id: 3, name: 'Mike T.', phone: '[YOUR PHONE]', location: '[Neighborhood]', service: '2-Car Garage', colorPreference: 'Metallic Finish', timestamp: '1 day ago', status: 'inquiry' }
    ]);
    const [projects, setProjects] = useState([
        { id: 1, project: '[Neighborhood] Garage', service: 'Flake Installation', progress: 65, status: 'in_progress', curingWindow: null, customer: 'John D.', colorPreference: 'Tuxedo Flake', curingEndTime: null },
        { id: 2, project: '[Neighborhood] Pool Deck', service: 'Textured Overlay', progress: 40, status: 'in_progress', curingWindow: null, customer: 'Sarah M.', colorPreference: 'Textured Finish', curingEndTime: null },
        { id: 3, project: '[Neighborhood] Office Space', service: 'Custom Metallic', progress: 85, status: 'in_progress', curingWindow: 'active', customer: 'Mike T.', colorPreference: 'Metallic Finish', curingEndTime: Date.now() + (24 * 60 * 60 * 1000) }
    ]);
    const [completedProjects, setCompletedProjects] = useState([
        { id: 1, project: '[Neighborhood] Garage', service: 'Tuxedo Flake', amount: '$2,100', date: 'Dec 5', customer: 'John D.', hasWarranty: true, hasContract: true },
        { id: 2, project: '[Neighborhood] Patio', service: 'Solid Color Finish', amount: '$1,800', date: 'Dec 3', customer: 'Sarah M.', hasWarranty: true, hasContract: true },
        { id: 3, project: '[Neighborhood] Pool Deck', service: 'Textured Finish', amount: '$3,200', date: 'Nov 28', customer: 'Mike T.', hasWarranty: true, hasContract: true }
    ]);
    // SMS notifications state
    const [clientNotifications, setClientNotifications] = useState([]);
    const [reviews, setReviews] = useState([
        {
            id: 1,
            author: 'John D.',
            location: '[Neighborhood]',
            rating: 5,
            quote: 'The team transformed my garage into something incredible. The Tuxedo Flake design is exactly what I wanted. Professional, on-time, and the quality is outstanding. Highly recommend!',
            date: '2 days ago',
            service: '3-Car Garage - Tuxedo Flake',
            source: 'google'
        },
        {
            id: 2,
            author: 'Mike T.',
            location: '[Neighborhood]',
            rating: 5,
            quote: 'Best decision we made for our office space. The Metallic finish looks professional and the installation was flawless. The team are true craftsmen.',
            date: '5 days ago',
            service: 'Office Space - Metallic Finish',
            source: 'google'
        },
        {
            id: 3,
            author: 'Sarah M.',
            location: '[Neighborhood]',
            rating: 5,
            quote: 'Our pool deck looks brand new! The Textured finish is beautiful and slip-resistant. Perfect for the kids. The team was professional from start to finish.',
            date: '1 week ago',
            service: 'Pool Deck - Textured Finish',
            source: 'google'
        }
    ]);
    const [showReviewRequestSent, setShowReviewRequestSent] = useState(false);
    // Slider states
    const [sliderPosition, setSliderPosition] = useState(50);
    const [patioSliderPosition, setPatioSliderPosition] = useState(50);
    // Visualizer state
    const [selectedColor, setSelectedColor] = useState('blue');
    const visualizerHeadingRef = useRef(null);
    const featuredImageRef = useRef(null);
    const designControlsRef = useRef(null);
    // Design picker estimator flow
    const [showDesignFlow, setShowDesignFlow] = useState(false);
    const [designFlowStep, setDesignFlowStep] = useState(2); // 2: location, 3: sqft, 4: add-ons, 5: contact
    const [showSuccessState, setShowSuccessState] = useState(false);
    const [submittedQuote, setSubmittedQuote] = useState(null);
    // Smart Quote wizard state
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        surface: '',
        sqFt: 1000,
        name: '',
        phone: '',
        email: '',
        timeline: '',
        colorPreference: null
    });
    // Add-ons state (e-commerce style)
    const [addOns, setAddOns] = useState({
        nonSlipTopcoat: false,
        stemWallCoating: false
    });
    // Slider handlers
    const getX = (e) => {
        if ('touches' in e && e.touches[0]) {
            return e.touches[0].clientX;
        }
        return e.clientX;
    };
    const createSliderHandlers = (currentPos, setPos) => {
        let isDragging = false;
        const handleStart = (e) => {
            e.preventDefault();
            isDragging = true;
            const container = e.currentTarget;
            const rect = container.getBoundingClientRect();
            const startX = getX(e.nativeEvent);
            const startPos = currentPos;
            const handleMove = (moveEvent) => {
                if (!isDragging)
                    return;
                moveEvent.preventDefault();
                const currentX = getX(moveEvent);
                const deltaX = currentX - startX;
                const percentage = (deltaX / rect.width) * 100;
                const newPos = Math.max(0, Math.min(100, startPos + percentage));
                setPos(newPos);
            };
            const handleEnd = () => {
                isDragging = false;
                document.removeEventListener('mousemove', handleMove);
                document.removeEventListener('mouseup', handleEnd);
                document.removeEventListener('touchmove', handleMove);
                document.removeEventListener('touchend', handleEnd);
                document.removeEventListener('touchcancel', handleEnd);
                document.removeEventListener('selectstart', preventSelect);
            };
            const preventSelect = (e) => {
                e.preventDefault();
            };
            document.addEventListener('mousemove', handleMove);
            document.addEventListener('mouseup', handleEnd);
            document.addEventListener('touchmove', handleMove, { passive: false });
            document.addEventListener('touchend', handleEnd);
            document.addEventListener('touchcancel', handleEnd);
            document.addEventListener('selectstart', preventSelect);
        };
        return {
            onMouseDown: (e) => handleStart(e),
            onTouchStart: (e) => handleStart(e),
        };
    };
    // Color options for visualizer - Unified Engine Design List
    const colorOptions = { blue: { name: "Cerulean Blue Dream", description: "Original close-up finish sample. Select this swatch to inspect its material texture.", image: "assets/panels/panel-blue-1c6ca391-ca92-4ae2-93eb-026c3226efff.png", panelImage: "assets/panels/panel-blue-1c6ca391-ca92-4ae2-93eb-026c3226efff.png", bg: "bg-slate-500", text: "text-white", type: "flake" },
        brown: { name: "Sublime Copper Swirl", description: "Original close-up finish sample. Select this swatch to inspect its material texture.", image: "assets/panels/panel-brown-173f9388-c60d-4ea2-9a41-b352d89f1aa7.png", panelImage: "assets/panels/panel-brown-173f9388-c60d-4ea2-9a41-b352d89f1aa7.png", bg: "bg-slate-500", text: "text-white", type: "flake" },
        dolphin: { name: "Dolphin", description: "Original close-up finish sample. Select this swatch to inspect its material texture.", image: "assets/panels/panel-dolphin-950a065f-233e-46f6-b674-4920b950c04d.png", panelImage: "assets/panels/panel-dolphin-950a065f-233e-46f6-b674-4920b950c04d.png", bg: "bg-slate-500", text: "text-white", type: "flake" },
        midnight: { name: "Charleston Slate", description: "Original close-up finish sample. Select this swatch to inspect its material texture.", image: "assets/panels/panel-grey-381c610f-c0c6-4ed8-9919-e86399a72ca2.png", panelImage: "assets/panels/panel-grey-381c610f-c0c6-4ed8-9919-e86399a72ca2.png", bg: "bg-slate-500", text: "text-white", type: "flake" },
        lightGrey: { name: "Light Grey", description: "Original close-up finish sample. Select this swatch to inspect its material texture.", image: "assets/panels/panel-light-grey-90ddbb63-0f8e-44ac-9171-518826758e00.png", panelImage: "assets/panels/panel-light-grey-90ddbb63-0f8e-44ac-9171-518826758e00.png", bg: "bg-slate-500", text: "text-white", type: "flake" },
        mediumTan: { name: "Medium Tan", description: "Original close-up finish sample. Select this swatch to inspect its material texture.", image: "assets/panels/panel-medium-tan-f2ad82b4-b731-4d28-a8f9-1ebcc012be65.png", panelImage: "assets/panels/panel-medium-tan-f2ad82b4-b731-4d28-a8f9-1ebcc012be65.png", bg: "bg-slate-500", text: "text-white", type: "flake" },
        saddle: { name: "Saddle Tan", description: "Original close-up finish sample. Select this swatch to inspect its material texture.", image: "assets/panels/panel-saddle-tan-36c8e760-9a1d-4bf5-bb71-ec2fcb4d42e7.png", panelImage: "assets/panels/panel-saddle-tan-36c8e760-9a1d-4bf5-bb71-ec2fcb4d42e7.png", bg: "bg-slate-500", text: "text-white", type: "flake" },
        santana: { name: "Santana", description: "Original close-up finish sample. Select this swatch to inspect its material texture.", image: "assets/panels/panel-santana-d84f5ce7-a96b-4eec-b606-9bf7a621f2e4.png", panelImage: "assets/panels/panel-santana-d84f5ce7-a96b-4eec-b606-9bf7a621f2e4.png", bg: "bg-slate-500", text: "text-white", type: "flake" },
        tuxedoFlake: {
            name: 'Tuxedo Flake',
            description: 'A sophisticated, high-contrast architectural blend. Our signature aesthetic for modern garage transformations.',
            bg: 'bg-slate-800',
            text: 'text-white',
            image: 'assets/img/epoxy-demo/showroom/epoxy-design-tuxedo-flake.webp',
            panelImage: 'assets/img/epoxy-demo/showroom/epoxy-design-tuxedo-flake.webp',
            type: 'flake'
        },
        harborMist: {
            name: 'Harbor Mist Flake',
            description: 'An airy, light-reflective palette designed to illuminate and open up enclosed spaces.',
            bg: 'bg-slate-400',
            text: 'text-slate-900',
            image: 'assets/img/epoxy-demo/showroom/epoxy-design-harbor-mist-flake.webp',
            panelImage: 'assets/img/epoxy-demo/showroom/epoxy-design-harbor-mist-flake.webp',
            type: 'flake'
        },
        dolphinGrey: {
            name: 'Dolphin Grey Flake',
            description: 'The ultimate balance of form and function. A resilient mid-tone engineered to mask daily wear while maintaining a sleek look.',
            bg: 'bg-slate-500',
            text: 'text-white',
            image: 'assets/img/epoxy-demo/showroom/epoxy-design-dolphin-grey-flake.webp',
            panelImage: 'assets/img/epoxy-demo/showroom/epoxy-design-dolphin-grey-flake.webp',
            type: 'flake'
        },
        oysterShell: {
            name: 'Oyster Shell Flake',
            description: 'A refined coastal neutral. Expertly curated for thermal comfort and a seamless, high-end patio finish.',
            bg: 'bg-amber-200',
            text: 'text-amber-900',
            image: 'assets/img/epoxy-demo/showroom/epoxy-design-oyster-shell-flake.webp',
            panelImage: 'assets/img/epoxy-demo/showroom/epoxy-design-oyster-shell-flake.webp',
            type: 'flake'
        },
        palmettoPlatinum: {
            name: 'Palmetto Platinum Metallic',
            description: 'High-end molten silver with bronze depth. Delivers a three-dimensional, high-gloss finish for luxury interiors.',
            bg: 'bg-slate-300',
            text: 'text-slate-900',
            image: 'assets/img/epoxy-demo/showroom/epoxy-design-palmetto-platinum-metallic.webp',
            panelImage: 'assets/img/epoxy-demo/showroom/epoxy-design-palmetto-platinum-metallic.webp',
            type: 'metallic'
        },
        arcticWhite: {
            name: 'Arctic White Solid',
            description: 'A clinical, ultra-pure minimalist finish. Ideal for modern galleries and high-precision workspaces.',
            bg: 'bg-white',
            text: 'text-slate-900',
            image: 'assets/img/epoxy-demo/showroom/epoxy-design-arctic-white-solid.webp',
            panelImage: 'assets/img/epoxy-demo/showroom/epoxy-design-arctic-white-solid.webp',
            type: 'solid'
        },
        follyKnockdown: {
            name: 'Folly Knockdown Texture',
            description: 'A technical, slip-resistant texture. Engineered for safety and "cool-foot" comfort on premium pool decks.',
            bg: 'bg-slate-600',
            text: 'text-white',
            image: 'assets/img/epoxy-demo/showroom/epoxy-design-folly-knockdown-texture.webp',
            panelImage: 'assets/img/epoxy-demo/showroom/epoxy-design-folly-knockdown-texture.webp',
            type: 'texture'
        },
        siennaSunset: {
            name: 'Sienna Sunset Solid',
            description: 'Deep, organic copper and coffee tones. Designed to bring rustic warmth to outdoor living spaces.',
            bg: 'bg-amber-700',
            text: 'text-amber-100',
            image: 'assets/img/epoxy-demo/showroom/epoxy-design-sienna-sunset-solid.webp',
            panelImage: 'assets/img/epoxy-demo/showroom/epoxy-design-sienna-sunset-solid.webp',
            type: 'solid'
        },
        carolinaSurge: {
            name: 'Carolina Surge Metallic',
            description: 'An artistic, deep-sea oceanic pour. A bold, custom-engineered showstopper for creative showrooms.',
            bg: 'bg-blue-600',
            text: 'text-white',
            image: 'assets/img/epoxy-demo/showroom/epoxy-design-carolina-surge-metallic.webp',
            panelImage: 'assets/img/epoxy-demo/showroom/epoxy-design-carolina-surge-metallic.webp',
            type: 'metallic'
        },
        kiawahGold: {
            name: 'Kiawah Gold Metallic',
            description: 'A rich, amber-gold status-symbol finish. Mimics the depth of precious metals with industrial durability.',
            bg: 'bg-amber-500',
            text: 'text-amber-900',
            image: 'assets/img/epoxy-demo/showroom/epoxy-design-kiawah-gold-metallic.webp',
            panelImage: 'assets/img/epoxy-demo/showroom/epoxy-design-kiawah-gold-metallic.webp',
            type: 'metallic'
        },
        biancoMarble: {
            name: 'Bianco Marble Metallic',
            description: 'The timeless elegance of natural stone. A multi-tonal metallic that replicates Italian marble veining.',
            bg: 'bg-slate-200',
            text: 'text-slate-900',
            image: 'assets/img/epoxy-demo/showroom/epoxy-design-bianco-marble-metallic.webp',
            panelImage: 'assets/img/epoxy-demo/showroom/epoxy-design-bianco-marble-metallic.webp',
            type: 'metallic'
        },
        magnoliaShimmer: {
            name: 'Magnolia Shimmer Metallic',
            description: 'A smoky, iridescent charcoal. The perfect architectural backdrop for modern "Man Caves" and studios.',
            bg: 'bg-purple-400',
            text: 'text-purple-900',
            image: 'assets/img/epoxy-demo/showroom/epoxy-design-magnolia-shimmer-metallic.webp',
            panelImage: 'assets/img/epoxy-demo/showroom/epoxy-design-magnolia-shimmer-metallic.webp',
            type: 'metallic'
        }
    };
    const handleNextStep = () => {
        if (currentStep < 3) {
            setCurrentStep(currentStep + 1);
        }
    };
    const handleSurfaceSelect = (surface) => {
        setFormData({ ...formData, surface });
        setTimeout(() => handleNextStep(), 300);
    };
    const handleColorSelect = (colorKey) => {
        // #region agent log
        // #endregion
        setSelectedColor(colorKey);
        // Save color preference to form data for CRM integration
        setFormData({ ...formData, colorPreference: colorKey });
        // Scroll to "Pick-a-Flake or Design" heading when design is selected - position heading 1/4 down the viewport
        setTimeout(() => {
            if (visualizerHeadingRef.current) {
                const element = visualizerHeadingRef.current;
                const rect = element.getBoundingClientRect();
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                // Position heading slightly down from top (about 1 inch / 15% from top)
                const viewportOffset = window.innerHeight * 0.15;
                const targetY = scrollTop + rect.top - viewportOffset;
                window.scrollTo({
                    top: targetY,
                    behavior: 'smooth'
                });
                // #region agent log
                // #endregion
            }
        }, 100);
        // #region agent log
        // #endregion
    };
    const handleStartDesignFlow = () => {
        // #region agent log
        // #endregion
        // Start design flow at location step (skip preview)
        setShowDesignFlow(true);
        setDesignFlowStep(2);
        // Scroll to the estimator/design picker area
        setTimeout(() => {
            if (designControlsRef.current) {
                const element = designControlsRef.current;
                const rect = element.getBoundingClientRect();
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                const viewportOffset = window.innerHeight * 0.15;
                const targetY = scrollTop + rect.top - viewportOffset;
                window.scrollTo({
                    top: targetY,
                    behavior: 'smooth'
                });
            }
        }, 100);
        // #region agent log
        // #endregion
    };
    const handleScrollToDesigns = () => {
        // Scroll to the design picker heading
        if (visualizerHeadingRef.current) {
            const element = visualizerHeadingRef.current;
            const rect = element.getBoundingClientRect();
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const viewportOffset = window.innerHeight * 0.15;
            const targetY = scrollTop + rect.top - viewportOffset;
            window.scrollTo({
                top: targetY,
                behavior: 'smooth'
            });
        }
    };
    const handleDesignFlowNext = () => {
        if (designFlowStep < 5) {
            setDesignFlowStep(designFlowStep + 1);
        }
    };
    const handleDesignFlowBack = () => {
        if (designFlowStep > 2) {
            setDesignFlowStep(designFlowStep - 1);
        }
        else {
            setShowDesignFlow(false);
            setDesignFlowStep(2);
        }
    };
    // CRM Functions
    const handleFormSubmit = async (e) => {
        e.preventDefault();
        if (formData.name && formData.phone && formData.surface) {
            const colorName = selectedColor ? colorOptions[selectedColor].name : null;
            const price = calculatePrice();
            // Prepare form data for Netlify Forms
            const formDataToSubmit = new FormData();
            formDataToSubmit.append('form-name', 'quote-request');
            formDataToSubmit.append('name', formData.name);
            formDataToSubmit.append('phone', formData.phone);
            if (formData.email)
                formDataToSubmit.append('email', formData.email);
            if (formData.timeline)
                formDataToSubmit.append('timeline', formData.timeline);
            formDataToSubmit.append('surface', formData.surface);
            formDataToSubmit.append('sqFt', formData.sqFt.toString());
            if (colorName)
                formDataToSubmit.append('design', colorName);
            formDataToSubmit.append('nonSlipTopcoat', addOns.nonSlipTopcoat ? 'Yes' : 'No');
            formDataToSubmit.append('stemWallCoating', addOns.stemWallCoating ? 'Yes' : 'No');
            formDataToSubmit.append('basePrice', price.base.toFixed(2));
            formDataToSubmit.append('addOnPrice', price.addOns.toFixed(2));
            formDataToSubmit.append('totalPrice', price.total.toFixed(2));
            try {
                // Submit to Netlify Forms
                // Standalone demo: keep the quote in memory; no network submission.
                // Store quote data for success state
                setSubmittedQuote({
                    name: formData.name,
                    design: colorName,
                    sqFt: formData.sqFt,
                    surface: formData.surface,
                    addOns: {
                        nonSlipTopcoat: addOns.nonSlipTopcoat,
                        stemWallCoating: addOns.stemWallCoating
                    },
                    price: price
                });
                setShowSuccessState(true);
            }
            catch (error) {
                console.error('Form submission error:', error);
                // Still show success state for better UX
                setSubmittedQuote({
                    name: formData.name,
                    design: colorName,
                    sqFt: formData.sqFt,
                    surface: formData.surface,
                    addOns: {
                        nonSlipTopcoat: addOns.nonSlipTopcoat,
                        stemWallCoating: addOns.stemWallCoating
                    },
                    price: price
                });
                setShowSuccessState(true);
            }
        }
        else {
            alert('Please fill in all required fields.');
        }
    };
    const handleStartOver = () => {
        setShowSuccessState(false);
        setSubmittedQuote(null);
        setCurrentStep(1);
        setShowDesignFlow(false);
        setDesignFlowStep(2);
        setFormData({
            surface: '',
            sqFt: 1000,
            name: '',
            phone: '',
            email: '',
            timeline: '',
            colorPreference: null
        });
        setAddOns({
            nonSlipTopcoat: false,
            stemWallCoating: false
        });
        setSelectedColor('blue');
    };
    const exportDatabase = () => {
        const data = {
            leads,
            projects,
            completedProjects,
            exportedAt: new Date().toISOString()
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `crm-export-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };
    const moveToInProgress = (leadId) => {
        const lead = leads.find(l => l.id === leadId);
        if (lead) {
            const newProject = {
                id: projects.length + 1,
                project: `${lead.location} - ${lead.service}`,
                service: lead.service,
                progress: 0,
                status: 'in_progress',
                curingWindow: null,
                customer: lead.name,
                colorPreference: lead.colorPreference,
                curingEndTime: null
            };
            setProjects([...projects, newProject]);
            setLeads(leads.filter(l => l.id !== leadId));
            // Send welcome SMS to client
            const welcomeNotification = {
                id: Date.now(),
                message: `Your ${lead.service} project has started! Track progress in your portal.`,
                timestamp: Date.now()
            };
            setClientNotifications([welcomeNotification, ...clientNotifications]);
        }
    };
    const activateCuringWindow = (projectId) => {
        const project = projects.find(p => p.id === projectId);
        if (project) {
            setProjects(projects.map(p => p.id === projectId
                ? { ...p, curingWindow: 'active', curingEndTime: Date.now() + (24 * 60 * 60 * 1000), progress: Math.max(p.progress, 85) }
                : p));
            // Send SMS notification to client about curing phase
            const curingNotification = {
                id: Date.now(),
                message: `⚠️ Your ${project.service} is now in the curing phase. Please do not walk on the surface for 24 hours.`,
                timestamp: Date.now()
            };
            setClientNotifications([curingNotification, ...clientNotifications]);
        }
    };
    // Auto-trigger curing when progress reaches 85%
    useEffect(() => {
        const projectsNeedingCuring = projects.filter(p => p.progress >= 85 && !p.curingWindow && p.status === 'in_progress');
        if (projectsNeedingCuring.length > 0) {
            setProjects(prevProjects => prevProjects.map(p => {
                if (p.progress >= 85 && !p.curingWindow && p.status === 'in_progress') {
                    // Send curing notification
                    const curingNotification = {
                        id: Date.now() + p.id,
                        message: `⚠️ Your ${p.service} is now in the curing phase. Please do not walk on the surface for 24 hours.`,
                        timestamp: Date.now()
                    };
                    setClientNotifications(prev => [curingNotification, ...prev]);
                    return { ...p, curingWindow: 'active', curingEndTime: Date.now() + (24 * 60 * 60 * 1000) };
                }
                return p;
            }));
        }
    }, [projects.map(p => `${p.id}-${p.progress}-${p.curingWindow}`).join(',')]);
    const markProjectComplete = (projectId) => {
        const project = projects.find(p => p.id === projectId);
        if (project) {
            const completed = {
                id: completedProjects.length + 1,
                project: project.project,
                service: project.service,
                amount: `$${Math.floor(Math.random() * 2000) + 1500}`,
                date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                customer: project.customer || 'Customer',
                hasWarranty: true,
                hasContract: true
            };
            setCompletedProjects([completed, ...completedProjects]);
            setProjects(projects.filter(p => p.id !== projectId));
            // Send review request SMS to client
            const reviewNotification = {
                id: Date.now(),
                message: `Your ${project.service} project is complete! We'd love your feedback. Please leave a review: https://g.page/r/your-review-link`,
                timestamp: Date.now()
            };
            setClientNotifications([reviewNotification, ...clientNotifications]);
            // Show review request confirmation
            setShowReviewRequestSent(true);
            setTimeout(() => setShowReviewRequestSent(false), 3000);
        }
    };
    // Add New Lead Handler
    const handleAddLead = (e) => {
        e.preventDefault();
        if (newLeadForm.name && newLeadForm.phone && newLeadForm.service) {
            const newLead = {
                id: leads.length + completedProjects.length + projects.length + 1,
                name: newLeadForm.name,
                phone: newLeadForm.phone,
                location: newLeadForm.location || 'Local Area',
                service: newLeadForm.service,
                colorPreference: newLeadForm.colorPreference || null,
                timestamp: 'Just now',
                status: 'inquiry'
            };
            setLeads([newLead, ...leads]);
            setShowAddLeadModal(false);
            setNewLeadForm({
                name: '',
                phone: '',
                location: '',
                service: '',
                colorPreference: ''
            });
        }
    };
    // Calculate Estimate Price
    const calculateEstimate = (sqFt, finish) => {
        const basePrice = 1500; // Base installation price
        const pricePerSqFt = {
            'Signature Flake': 2.5,
            'Commercial Quartz': 3.0,
            'Metallic Flow': 4.0,
            'Solid Color Industrial': 2.0,
            'Custom Overlays': 3.5,
            'Diamond Polished': 3.0,
            'Stained Concrete': 2.5
        };
        const sqFtPrice = pricePerSqFt[finish] || 2.5;
        const total = basePrice + (sqFt * sqFtPrice);
        return Math.round(total);
    };
    // Create Estimate Handler
    const handleCreateEstimate = (e) => {
        e.preventDefault();
        if (estimateForm.customer && estimateForm.service && estimateForm.finish) {
            const price = calculateEstimate(estimateForm.sqFt, estimateForm.finish);
            // Create lead from estimate
            const newLead = {
                id: leads.length + completedProjects.length + projects.length + 1,
                name: estimateForm.customer,
                phone: '[YOUR PHONE]', // Business number
                location: 'Local Area',
                service: `${estimateForm.service} - ${estimateForm.finish}`,
                colorPreference: estimateForm.colorPreference || null,
                timestamp: 'Just now',
                status: 'inquiry'
            };
            setLeads([newLead, ...leads]);
            setShowEstimateModal(false);
            setEstimateForm({
                customer: '',
                service: '',
                sqFt: 1000,
                finish: '',
                colorPreference: ''
            });
            alert(`Estimate created: $${price.toLocaleString()} for ${estimateForm.sqFt} sq ft of ${estimateForm.finish}`);
        }
    };
    // Calculate curing time remaining
    const getCuringTimeRemaining = (curingEndTime) => {
        if (!curingEndTime)
            return null;
        const remaining = curingEndTime - Date.now();
        if (remaining <= 0)
            return 'Complete';
        const hours = Math.floor(remaining / (1000 * 60 * 60));
        const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
        return `${hours}h ${minutes}m`;
    };
    // Login handler
    const handleLogin = (e) => {
        e.preventDefault();
        const email = loginEmail.toLowerCase();
        if (email === 'admin' && loginPassword === '123') {
            // Admin login
            setIsLoggedIn(true);
            setUserType('admin');
            setLoginError(false);
            setLoginEmail('');
            setLoginPassword('');
        }
        else if (email === 'client' && loginPassword === '123') {
            // Client login
            setIsLoggedIn(true);
            setUserType('client');
            setLoginError(false);
            setLoginEmail('');
            setLoginPassword('');
        }
        else {
            setLoginError(true);
            setTimeout(() => setLoginError(false), 2000);
        }
    };
    const handleLogout = () => {
        setIsLoggedIn(false);
        setUserType(null);
        setShowClientHub(false);
        setLoginEmail('');
        setLoginPassword('');
        setLoginError(false);
        setSmsSent(false);
    };
    const handleSendSMS = () => {
        setSmsSent(true);
        // Add notification to client hub
        const notification = {
            id: Date.now(),
            message: smsMessage,
            timestamp: Date.now()
        };
        setClientNotifications([notification, ...clientNotifications]);
        setTimeout(() => setSmsSent(false), 3000);
    };
    // Calculate available build slots (max 2 per week)
    const availableSlots = Math.max(0, 2 - projects.length);
    // Calculate build slots remaining for current month (January example)
    const getCurrentMonth = () => {
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        return months[new Date().getMonth()];
    };
    const buildSlotsRemaining = Math.max(0, 8 - projects.length); // 8 slots per month example
    // Price calculation with add-ons (e-commerce style)
    const calculatePrice = () => {
        const basePricePerSqFt = 3.50; // $3.50 per sq ft base
        const basePrice = formData.sqFt * basePricePerSqFt;
        let addOnPrice = 0;
        if (addOns.nonSlipTopcoat) {
            addOnPrice += formData.sqFt * 0.75; // $0.75 per sq ft for non-slip
        }
        if (addOns.stemWallCoating) {
            addOnPrice += 250; // Flat $250 for stem wall coating
        }
        return {
            base: basePrice,
            addOns: addOnPrice,
            total: Math.max(1500, basePrice + addOnPrice) // Minimum $1,500
        };
    };
    // Real-time updates for curing countdown
    const [, forceUpdate] = useState(0);
    useEffect(() => {
        const interval = setInterval(() => {
            forceUpdate(prev => prev + 1);
        }, 60000); // Update every minute
        return () => clearInterval(interval);
    }, []);
    return (h("div", { className: "min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0C4A6E] via-[#0F172A] to-black text-white" },
        isLoggedIn && userType === 'admin' ? (h("div", { className: "min-h-screen pt-8 pb-24 px-4 sm:px-6 lg:px-8" },
            h("div", { className: "max-w-7xl mx-auto" },
                h("div", { className: "mb-8 flex items-center justify-between flex-wrap gap-4" },
                    h("div", null,
                        h("h1", { className: "text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-[#0EA5E9] to-white tracking-tighter mb-2" }, "Business OS v1.0"),
                        h("p", { className: "text-slate-400 text-sm sm:text-base" }, "Private Management Suite - Local Demo Data")),
                    h("div", { className: "flex items-center gap-3" },
                        h("button", { "aria-label": "Export Database", onClick: exportDatabase, className: "flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-700/70 text-slate-300 rounded-lg transition-colors text-sm font-semibold" },
                            h(FileText, { className: "w-4 h-4" }),
                            h("span", { className: "hidden sm:inline" }, "Export Database")),
                        h("button", { "aria-label": "Logout", onClick: handleLogout, className: "flex items-center gap-2 px-4 py-2 text-slate-400 hover:text-[#0EA5E9] transition-colors" },
                            h(ArrowLeft, { className: "w-5 h-5" }),
                            h("span", { className: "hidden sm:inline" }, "Logout")))),
                h("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8" },
                    h(motion.button, { onClick: () => setShowAddLeadModal(true), whileHover: { scale: 1.02 }, whileTap: { scale: 0.98 }, className: "backdrop-blur-md bg-gradient-to-br from-white/5 via-white/5 to-transparent rounded-xl p-6 border border-slate-800/50 shadow-2xl hover:border-[#0EA5E9]/50 transition-all text-left" },
                        h("div", { className: "flex items-center gap-3 mb-2" },
                            h("div", { className: "p-2 rounded-lg bg-[#0EA5E9]/20" },
                                h(Users, { className: "w-5 h-5 text-[#0EA5E9]" })),
                            h("h3", { className: "text-lg font-bold text-white" }, "Add New Lead")),
                        h("p", { className: "text-slate-400 text-sm" }, "Capture inquiry from website")),
                    h(motion.button, { onClick: () => setShowEstimateModal(true), whileHover: { scale: 1.02 }, whileTap: { scale: 0.98 }, className: "backdrop-blur-md bg-gradient-to-br from-white/5 via-white/5 to-transparent rounded-xl p-6 border border-slate-800/50 shadow-2xl hover:border-amber-500/50 transition-all text-left" },
                        h("div", { className: "flex items-center gap-3 mb-2" },
                            h("div", { className: "p-2 rounded-lg bg-amber-500/20" },
                                h(FileText, { className: "w-5 h-5 text-amber-400" })),
                            h("h3", { className: "text-lg font-bold text-white" }, "Create Estimate")),
                        h("p", { className: "text-slate-400 text-sm" }, "Generate quote for client")),
                    h(motion.button, { onClick: () => {
                            const firstProject = projects[0];
                            if (firstProject) {
                                markProjectComplete(firstProject.id);
                            }
                            else {
                                alert('No projects in progress to complete');
                            }
                        }, whileHover: { scale: 1.02 }, whileTap: { scale: 0.98 }, className: "backdrop-blur-md bg-gradient-to-br from-white/5 via-white/5 to-transparent rounded-xl p-6 border border-slate-800/50 shadow-2xl hover:border-[#0EA5E9]/50 transition-all text-left" },
                        h("div", { className: "flex items-center gap-3 mb-2" },
                            h("div", { className: "p-2 rounded-lg bg-[#0EA5E9]/20" },
                                h(Check, { className: "w-5 h-5 text-[#0EA5E9]" })),
                            h("h3", { className: "text-lg font-bold text-white" }, "Mark Project Complete")),
                        h("p", { className: "text-slate-400 text-sm" }, "Move to finished status"))),
                showAddLeadModal && (h(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, className: "fixed inset-0 z-[100] backdrop-blur-xl bg-black/50 flex items-center justify-center p-4", onClick: () => setShowAddLeadModal(false) },
                    h(motion.div, { initial: { scale: 0.9, opacity: 0 }, animate: { scale: 1, opacity: 1 }, onClick: (e) => e.stopPropagation(), className: "backdrop-blur-md bg-gradient-to-br from-white/10 via-white/5 to-transparent rounded-2xl p-8 max-w-md w-full border border-[#0EA5E9]/30 shadow-2xl shadow-[#0EA5E9]/20" },
                        h("h2", { className: "text-2xl font-bold text-white mb-6" }, "Add New Lead"),
                        h("form", { onSubmit: handleAddLead, className: "space-y-4" },
                            h("div", null,
                                h("label", { className: "block text-sm font-medium text-slate-300 mb-2" }, "Name *"),
                                h("input", { type: "text", value: newLeadForm.name, onChange: (e) => setNewLeadForm({ ...newLeadForm, name: e.target.value }), className: "w-full px-4 py-3 bg-white/5 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:border-[#0EA5E9]/50 transition-all", required: true })),
                            h("div", null,
                                h("label", { className: "block text-sm font-medium text-slate-300 mb-2" }, "Phone *"),
                                h("input", { type: "tel", value: newLeadForm.phone, onChange: (e) => setNewLeadForm({ ...newLeadForm, phone: e.target.value }), className: "w-full px-4 py-3 bg-white/5 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:border-[#0EA5E9]/50 transition-all", placeholder: "[YOUR PHONE]", required: true })),
                            h("div", null,
                                h("label", { className: "block text-sm font-medium text-slate-300 mb-2" }, "Location"),
                                h("input", { type: "text", value: newLeadForm.location, onChange: (e) => setNewLeadForm({ ...newLeadForm, location: e.target.value }), className: "w-full px-4 py-3 bg-white/5 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:border-[#0EA5E9]/50 transition-all", placeholder: "e.g., Northside, Downtown" })),
                            h("div", null,
                                h("label", { className: "block text-sm font-medium text-slate-300 mb-2" }, "Service *"),
                                h("select", { value: newLeadForm.service, onChange: (e) => setNewLeadForm({ ...newLeadForm, service: e.target.value }), className: "w-full px-4 py-3 bg-white/5 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:border-[#0EA5E9]/50 transition-all", required: true },
                                    h("option", { value: "" }, "Select service"),
                                    h("option", { value: "3-Car Garage" }, "3-Car Garage"),
                                    h("option", { value: "2-Car Garage" }, "2-Car Garage"),
                                    h("option", { value: "Pool Deck" }, "Pool Deck"),
                                    h("option", { value: "Patio Overlay" }, "Patio Overlay"),
                                    h("option", { value: "Office Space" }, "Office Space"))),
                            h("div", null,
                                h("label", { className: "block text-sm font-medium text-slate-300 mb-2" }, "Color Preference"),
                                h("select", { value: newLeadForm.colorPreference, onChange: (e) => setNewLeadForm({ ...newLeadForm, colorPreference: e.target.value }), className: "w-full px-4 py-3 bg-white/5 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:border-[#0EA5E9]/50 transition-all" },
                                    h("option", { value: "" }, "No preference"),
                                    h("option", { value: "Tuxedo Flake" }, "Tuxedo Flake"),
                                    h("option", { value: "Harbor Mist Flake" }, "Harbor Mist Flake"),
                                    h("option", { value: "Oyster Shell Flake" }, "Oyster Shell Flake"),
                                    h("option", { value: "Dolphin Grey Flake" }, "Dolphin Grey Flake"),
                                    h("option", { value: "Palmetto Platinum Metallic" }, "Palmetto Platinum Metallic"),
                                    h("option", { value: "Arctic White Solid" }, "Arctic White Solid"),
                                    h("option", { value: "Folly Knockdown Texture" }, "Folly Knockdown Texture"),
                                    h("option", { value: "Sienna Sunset Solid" }, "Sienna Sunset Solid"),
                                    h("option", { value: "Carolina Surge Metallic" }, "Carolina Surge Metallic"),
                                    h("option", { value: "Kiawah Gold Metallic" }, "Kiawah Gold Metallic"),
                                    h("option", { value: "Bianco Marble Metallic" }, "Bianco Marble Metallic"),
                                    h("option", { value: "Magnolia Shimmer Metallic" }, "Magnolia Shimmer Metallic"))),
                            h("div", { className: "flex gap-3" },
                                h("button", { type: "submit", className: "flex-1 px-6 py-3 bg-[#0EA5E9] hover:bg-[#0EA5E9]/90 text-[#0C4A6E] font-bold rounded-lg transition-all shadow-2xl shadow-[#0EA5E9]/50" }, "Add Lead"),
                                h("button", { type: "button", onClick: () => setShowAddLeadModal(false), className: "px-6 py-3 bg-slate-700/50 hover:bg-slate-700/70 text-white rounded-lg transition-all" }, "Cancel")))))),
                showEstimateModal && (h(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, className: "fixed inset-0 z-[100] backdrop-blur-xl bg-black/50 flex items-center justify-center p-4", onClick: () => setShowEstimateModal(false) },
                    h(motion.div, { initial: { scale: 0.9, opacity: 0 }, animate: { scale: 1, opacity: 1 }, onClick: (e) => e.stopPropagation(), className: "backdrop-blur-md bg-gradient-to-br from-white/10 via-white/5 to-transparent rounded-2xl p-8 max-w-md w-full border border-amber-500/30 shadow-2xl shadow-amber-500/20" },
                        h("h2", { className: "text-2xl font-bold text-white mb-6" }, "Create Estimate"),
                        h("form", { onSubmit: handleCreateEstimate, className: "space-y-4" },
                            h("div", null,
                                h("label", { className: "block text-sm font-medium text-slate-300 mb-2" }, "Customer Name *"),
                                h("input", { type: "text", value: estimateForm.customer, onChange: (e) => setEstimateForm({ ...estimateForm, customer: e.target.value }), className: "w-full px-4 py-3 bg-white/5 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:border-amber-500/50 transition-all", required: true })),
                            h("div", null,
                                h("label", { className: "block text-sm font-medium text-slate-300 mb-2" }, "Service Type *"),
                                h("select", { value: estimateForm.service, onChange: (e) => setEstimateForm({ ...estimateForm, service: e.target.value }), className: "w-full px-4 py-3 bg-white/5 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:border-amber-500/50 transition-all", required: true },
                                    h("option", { value: "" }, "Select service"),
                                    h("option", { value: "Garage" }, "Garage"),
                                    h("option", { value: "Pool Deck" }, "Pool Deck"),
                                    h("option", { value: "Patio" }, "Patio"),
                                    h("option", { value: "Office" }, "Office"))),
                            h("div", null,
                                h("label", { className: "block text-sm font-medium text-slate-300 mb-2" }, "Square Footage *"),
                                h("input", { type: "number", value: estimateForm.sqFt, onChange: (e) => setEstimateForm({ ...estimateForm, sqFt: parseInt(e.target.value) || 1000 }), className: "w-full px-4 py-3 bg-white/5 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:border-amber-500/50 transition-all", min: "100", step: "100", required: true })),
                            h("div", null,
                                h("label", { className: "block text-sm font-medium text-slate-300 mb-2" }, "Finish Type *"),
                                h("select", { value: estimateForm.finish, onChange: (e) => setEstimateForm({ ...estimateForm, finish: e.target.value }), className: "w-full px-4 py-3 bg-white/5 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:border-amber-500/50 transition-all", required: true },
                                    h("option", { value: "" }, "Select finish"),
                                    h("option", { value: "Signature Flake" }, "Signature Flake"),
                                    h("option", { value: "Commercial Quartz" }, "Commercial Quartz"),
                                    h("option", { value: "Metallic Flow" }, "Metallic Flow"),
                                    h("option", { value: "Solid Color Industrial" }, "Solid Color Industrial"),
                                    h("option", { value: "Custom Overlays" }, "Custom Overlays"),
                                    h("option", { value: "Diamond Polished" }, "Diamond Polished"),
                                    h("option", { value: "Stained Concrete" }, "Stained Concrete"))),
                            h("div", null,
                                h("label", { className: "block text-sm font-medium text-slate-300 mb-2" }, "Color Preference"),
                                h("select", { value: estimateForm.colorPreference, onChange: (e) => setEstimateForm({ ...estimateForm, colorPreference: e.target.value }), className: "w-full px-4 py-3 bg-white/5 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:border-amber-500/50 transition-all" },
                                    h("option", { value: "" }, "No preference"),
                                    h("option", { value: "Tuxedo Flake" }, "Tuxedo Flake"),
                                    h("option", { value: "Harbor Mist Flake" }, "Harbor Mist Flake"),
                                    h("option", { value: "Oyster Shell Flake" }, "Oyster Shell Flake"),
                                    h("option", { value: "Dolphin Grey Flake" }, "Dolphin Grey Flake"),
                                    h("option", { value: "Palmetto Platinum Metallic" }, "Palmetto Platinum Metallic"),
                                    h("option", { value: "Arctic White Solid" }, "Arctic White Solid"),
                                    h("option", { value: "Folly Knockdown Texture" }, "Folly Knockdown Texture"),
                                    h("option", { value: "Sienna Sunset Solid" }, "Sienna Sunset Solid"),
                                    h("option", { value: "Carolina Surge Metallic" }, "Carolina Surge Metallic"),
                                    h("option", { value: "Kiawah Gold Metallic" }, "Kiawah Gold Metallic"),
                                    h("option", { value: "Bianco Marble Metallic" }, "Bianco Marble Metallic"),
                                    h("option", { value: "Magnolia Shimmer Metallic" }, "Magnolia Shimmer Metallic"))),
                            estimateForm.finish && estimateForm.sqFt && (h("div", { className: "p-4 bg-amber-500/20 border border-amber-500/30 rounded-lg" },
                                h("p", { className: "text-amber-400 text-sm mb-1" }, "Estimated Price:"),
                                h("p", { className: "text-amber-200 text-2xl font-bold" },
                                    "$",
                                    calculateEstimate(estimateForm.sqFt, estimateForm.finish).toLocaleString()))),
                            h("div", { className: "flex gap-3" },
                                h("button", { type: "submit", className: "flex-1 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-white font-bold rounded-lg transition-all shadow-2xl shadow-amber-500/50" }, "Create Estimate"),
                                h("button", { type: "button", onClick: () => setShowEstimateModal(false), className: "px-6 py-3 bg-slate-700/50 hover:bg-slate-700/70 text-white rounded-lg transition-all" }, "Cancel")))))),
                h("div", { className: "mb-8" },
                    h("h2", { className: "text-2xl sm:text-3xl font-bold text-white mb-6 tracking-tighter" }, "Project Pipeline"),
                    h("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6" },
                        h(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, className: "backdrop-blur-md bg-gradient-to-br from-white/5 via-white/5 to-transparent rounded-xl p-6 border border-slate-800/50 shadow-2xl" },
                            h("div", { className: "flex items-center gap-2 mb-4 pb-4 border-b border-slate-700/50" },
                                h("div", { className: "w-3 h-3 rounded-full bg-amber-500" }),
                                h("h3", { className: "text-lg font-bold text-white" }, "INQUIRIES"),
                                h("span", { className: "ml-auto px-2 py-1 bg-amber-500/20 text-amber-400 text-xs font-bold rounded-full" }, leads.length)),
                            h("div", { className: "space-y-3 max-h-[500px] overflow-y-auto pr-2" }, leads.map((lead) => (h(motion.div, { key: lead.id, initial: { opacity: 0, x: -10 }, animate: { opacity: 1, x: 0 }, className: "p-4 rounded-lg bg-white/5 border border-slate-700/30 hover:border-amber-500/50 transition-colors" },
                                h("p", { className: "text-white font-semibold text-sm mb-1" }, lead.name),
                                h("div", { className: "flex items-center gap-2 mb-2" },
                                    h("a", { href: `tel:${lead.phone.replace(/\D/g, '')}`, className: "flex items-center gap-1 px-2 py-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 text-xs font-semibold rounded transition-colors" },
                                        h(Phone, { className: "w-3 h-3" }),
                                        "Call"),
                                    h("a", { href: `mailto:[your@email.com]?subject=Quote Request from ${lead.name}&body=Hi ${lead.name},%0D%0A%0D%0AThank you for your interest in [Your Company]!%0D%0A%0D%0AWe'd love to discuss your ${lead.service} project. Please reply with your preferred contact time.%0D%0A%0D%0ABest regards,%0D%0AThe Team%0D%0A[Your Company]%0D%0A[YOUR PHONE]`, className: "flex items-center gap-1 px-2 py-1 bg-green-500/20 hover:bg-green-500/30 text-green-400 text-xs font-semibold rounded transition-colors" },
                                        h(MessageSquare, { className: "w-3 h-3" }),
                                        "Email")),
                                h("p", { className: "text-slate-400 text-xs mb-1" }, lead.phone),
                                h("p", { className: "text-amber-400 text-xs font-medium mb-2" }, lead.location),
                                lead.colorPreference && (h("p", { className: "text-[#0EA5E9] text-xs mb-2" },
                                    "Color: ",
                                    lead.colorPreference)),
                                h("button", { onClick: () => moveToInProgress(lead.id), className: "w-full mt-2 px-3 py-1.5 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 text-xs font-semibold rounded-lg transition-colors" }, "Move to In Progress")))))),
                        h(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.1 }, className: "backdrop-blur-md bg-gradient-to-br from-white/5 via-white/5 to-transparent rounded-xl p-6 border border-slate-800/50 shadow-2xl" },
                            h("div", { className: "flex items-center gap-2 mb-4 pb-4 border-b border-slate-700/50" },
                                h("div", { className: "w-3 h-3 rounded-full bg-blue-500" }),
                                h("h3", { className: "text-lg font-bold text-white" }, "IN PROGRESS"),
                                h("span", { className: "ml-auto px-2 py-1 bg-blue-500/20 text-blue-400 text-xs font-bold rounded-full" }, projects.length)),
                            h("div", { className: "space-y-3 max-h-[500px] overflow-y-auto pr-2" }, projects.map((project) => (h(motion.div, { key: project.id, initial: { opacity: 0, x: -10 }, animate: { opacity: 1, x: 0 }, className: "p-4 rounded-lg bg-white/5 border border-slate-700/30 hover:border-blue-500/50 transition-colors" },
                                h("p", { className: "text-white font-semibold text-sm mb-1" }, project.project),
                                h("p", { className: "text-slate-400 text-xs mb-2" }, project.service),
                                project.curingWindow === 'active' && project.curingEndTime && (h("div", { className: "mb-2 px-2 py-1 bg-red-500/20 border border-red-500/30 rounded text-red-400 text-xs font-semibold" },
                                    "\u26A0\uFE0F Curing - Do Not Walk",
                                    h("br", null),
                                    h("span", { className: "text-red-300" },
                                        "Time Remaining: ",
                                        getCuringTimeRemaining(project.curingEndTime)))),
                                project.colorPreference && (h("p", { className: "text-[#0EA5E9] text-xs mb-2" },
                                    "Color: ",
                                    project.colorPreference)),
                                h("div", { className: "space-y-1 mb-2" },
                                    h("div", { className: "flex justify-between text-xs" },
                                        h("span", { className: "text-slate-400" }, "Progress"),
                                        h("span", { className: "text-blue-400 font-semibold" },
                                            project.progress,
                                            "%")),
                                    h("div", { className: "w-full h-2 bg-slate-700/50 rounded-full overflow-hidden" },
                                        h(motion.div, { initial: { width: 0 }, animate: { width: `${project.progress}%` }, transition: { duration: 0.8 }, className: "h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full" }))),
                                h("div", { className: "flex gap-1 mb-2" },
                                    h("button", { onClick: () => setProjects(projects.map(p => p.id === project.id ? { ...p, progress: Math.min(100, p.progress + 10) } : p)), className: "flex-1 px-2 py-1 bg-slate-700/50 hover:bg-slate-700/70 text-slate-300 text-xs font-semibold rounded transition-colors", disabled: project.progress >= 100 }, "+10%"),
                                    h("button", { onClick: () => setProjects(projects.map(p => p.id === project.id ? { ...p, progress: Math.max(0, p.progress - 10) } : p)), className: "flex-1 px-2 py-1 bg-slate-700/50 hover:bg-slate-700/70 text-slate-300 text-xs font-semibold rounded transition-colors", disabled: project.progress <= 0 }, "-10%")),
                                h("div", { className: "flex gap-2 mt-2" },
                                    project.progress >= 70 && !project.curingWindow && (h("button", { onClick: () => activateCuringWindow(project.id), className: "flex-1 px-3 py-1.5 bg-orange-500/20 hover:bg-orange-500/30 text-orange-400 text-xs font-semibold rounded-lg transition-colors cursor-pointer" }, "Start Curing")),
                                    h("button", { onClick: () => markProjectComplete(project.id), className: "flex-1 px-3 py-1.5 bg-[#0EA5E9]/20 hover:bg-[#0EA5E9]/30 text-[#0EA5E9] text-xs font-semibold rounded-lg transition-colors" }, "Mark Complete"))))))),
                        h(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.2 }, className: "backdrop-blur-md bg-gradient-to-br from-white/5 via-white/5 to-transparent rounded-xl p-6 border border-slate-800/50 shadow-2xl" },
                            h("div", { className: "flex items-center gap-2 mb-4 pb-4 border-b border-slate-700/50" },
                                h("div", { className: "w-3 h-3 rounded-full bg-[#0EA5E9]" }),
                                h("h3", { className: "text-lg font-bold text-white" }, "PAID/FINISHED"),
                                h("span", { className: "ml-auto px-2 py-1 bg-[#0EA5E9]/20 text-[#0EA5E9] text-xs font-bold rounded-full" }, completedProjects.length)),
                            h("div", { className: "space-y-3 max-h-[500px] overflow-y-auto pr-2" }, completedProjects.map((project) => (h(motion.div, { key: project.id, initial: { opacity: 0, x: -10 }, animate: { opacity: 1, x: 0 }, className: "p-4 rounded-lg bg-white/5 border border-slate-700/30 hover:border-[#0EA5E9]/50 transition-colors" },
                                h("p", { className: "text-white font-semibold text-sm mb-1" }, project.project),
                                h("p", { className: "text-slate-400 text-xs mb-1" }, project.service),
                                h("p", { className: "text-slate-500 text-xs mb-2" }, project.customer),
                                h("div", { className: "flex justify-between items-center mb-2" },
                                    h("span", { className: "text-[#0EA5E9] font-bold text-sm" }, project.amount),
                                    h("span", { className: "text-slate-500 text-xs" }, project.date)),
                                h("div", { className: "flex gap-2 mt-2" },
                                    project.hasWarranty && (h("span", { className: "px-2 py-1 bg-[#0EA5E9]/20 text-[#0EA5E9] text-xs font-semibold rounded" }, "Warranty Active")),
                                    project.hasContract && (h("span", { className: "px-2 py-1 bg-blue-500/20 text-blue-400 text-xs font-semibold rounded" }, "Contract Signed")))))))))),
                h("div", { className: "grid md:grid-cols-2 gap-6 sm:gap-8 mb-8" },
                    h(motion.div, { initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.6 }, className: "backdrop-blur-md bg-gradient-to-br from-white/5 via-white/5 to-transparent rounded-xl p-6 sm:p-8 border border-slate-800/50 shadow-2xl" },
                        h("h2", { className: "text-xl sm:text-2xl font-bold text-white mb-6 tracking-tighter flex items-center gap-2" },
                            h(MessageSquare, { className: "w-6 h-6 text-[#0EA5E9]" }),
                            "Customer Notification"),
                        h("div", { className: "space-y-4" },
                            h("div", null,
                                h("label", { className: "block text-sm font-medium text-slate-300 mb-2" }, "SMS Message"),
                                h("textarea", { value: smsMessage, onChange: (e) => setSmsMessage(e.target.value), rows: 4, className: "w-full px-4 py-3 bg-white/5 border border-slate-700/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-[#0EA5E9]/50 focus:ring-2 focus:ring-[#0EA5E9]/20 transition-all resize-none", placeholder: "Enter your message..." })),
                            h("button", { onClick: handleSendSMS, disabled: smsSent, className: "w-full px-6 py-3 bg-[#0EA5E9] hover:bg-[#0EA5E9]/90 disabled:bg-[#0EA5E9]/50 text-[#0C4A6E] font-bold rounded-lg transition-all shadow-2xl shadow-[#0EA5E9]/50 flex items-center justify-center gap-2" }, smsSent ? (h(Fragment, null,
                                h(Check, { className: "w-5 h-5" }),
                                "SMS Sent Successfully")) : (h(Fragment, null,
                                h(MessageSquare, { className: "w-5 h-5" }),
                                "Send SMS"))),
                            smsSent && (h(motion.p, { initial: { opacity: 0, y: -10 }, animate: { opacity: 1, y: 0 }, className: "text-[#0EA5E9] text-sm text-center" }, "\u2705 Message delivered to customer")))),
                    h(motion.div, { initial: { opacity: 0, x: 20 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.6 }, className: "backdrop-blur-md bg-gradient-to-br from-white/5 via-white/5 to-transparent rounded-xl p-6 sm:p-8 border border-slate-800/50 shadow-2xl" },
                        h("h2", { className: "text-xl sm:text-2xl font-bold text-white mb-6 tracking-tighter flex items-center gap-2" },
                            h(Users, { className: "w-6 h-6 text-[#0EA5E9]" }),
                            "Recent Web Leads"),
                        h("div", { className: "overflow-x-auto" },
                            h("table", { className: "w-full" },
                                h("thead", null,
                                    h("tr", { className: "border-b border-slate-700/50" },
                                        h("th", { className: "text-left py-3 px-2 text-xs sm:text-sm font-semibold text-slate-400" }, "Name"),
                                        h("th", { className: "text-left py-3 px-2 text-xs sm:text-sm font-semibold text-slate-400" }, "Service"),
                                        h("th", { className: "text-left py-3 px-2 text-xs sm:text-sm font-semibold text-slate-400" }, "Location"),
                                        h("th", { className: "text-left py-3 px-2 text-xs sm:text-sm font-semibold text-slate-400" }, "Color Preference"),
                                        h("th", { className: "text-left py-3 px-2 text-xs sm:text-sm font-semibold text-slate-400" }, "Timestamp"))),
                                h("tbody", null, leads.map((lead, index) => (h(motion.tr, { key: lead.id, initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.1 * index }, className: "border-b border-slate-700/30 hover:bg-white/5 transition-colors" },
                                    h("td", { className: "py-3 px-2 text-sm text-white font-medium" }, lead.name),
                                    h("td", { className: "py-3 px-2 text-sm text-slate-300" }, lead.service),
                                    h("td", { className: "py-3 px-2 text-sm text-slate-400" }, lead.location),
                                    h("td", { className: "py-3 px-2 text-sm text-[#0EA5E9] font-medium" }, lead.colorPreference || '—'),
                                    h("td", { className: "py-3 px-2 text-sm text-slate-500" }, lead.timestamp))))))))),
                h(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.3 }, className: "backdrop-blur-md bg-gradient-to-br from-white/5 via-white/5 to-transparent rounded-xl p-6 sm:p-8 border border-slate-800/50 shadow-2xl mb-8" },
                    h("div", { className: "flex items-center justify-between mb-6 flex-wrap gap-4" },
                        h("div", null,
                            h("h2", { className: "text-xl sm:text-2xl font-bold text-white tracking-tighter flex items-center gap-2" },
                                h(Star, { className: "w-6 h-6 text-[#0EA5E9]" }),
                                "Reputation Management"),
                            h("p", { className: "text-slate-400 text-xs mt-1" }, "Sample Review Feed")),
                        h("div", { className: "flex items-center gap-2" },
                            h(StarRating, { rating: 5.0, size: "w-4 h-4" }),
                            h("span", { className: "text-white font-bold text-lg" }, "5.0"),
                            h("span", { className: "text-slate-400 text-sm" }, "(reviews)"),
                            h("div", { className: "flex items-center gap-1 px-2 py-1 bg-[#0EA5E9]/10 rounded-full" },
                                h("div", { className: "w-2 h-2 bg-[#0EA5E9] rounded-full animate-pulse" }),
                                h("span", { className: "text-[#0EA5E9] text-xs font-semibold" }, "Demo")))),
                    h("div", { className: "grid md:grid-cols-2 gap-4 mb-6" },
                        h("div", { className: "p-4 rounded-lg bg-white/5 border border-slate-700/30" },
                            h("p", { className: "text-slate-400 text-sm mb-1" }, "Average Rating"),
                            h("p", { className: "text-[#0EA5E9] text-3xl font-bold" }, "5.0"),
                            h("p", { className: "text-slate-500 text-xs mt-1" }, "Google Business Profile")),
                        h("div", { className: "p-4 rounded-lg bg-white/5 border border-slate-700/30" },
                            h("p", { className: "text-slate-400 text-sm mb-1" }, "Review Requests Sent"),
                            h("p", { className: "text-white text-3xl font-bold" }, completedProjects.length),
                            h("p", { className: "text-slate-500 text-xs mt-1" }, "Auto-sent on completion"))),
                    h("div", { className: "space-y-4 max-h-[400px] overflow-y-auto pr-2" },
                        h("h3", { className: "text-lg font-semibold text-white mb-4" }, "Sample Review Feed"),
                        reviews.map((review) => (h(motion.div, { key: review.id, initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, className: "p-4 rounded-lg bg-white/5 border border-slate-700/30 hover:border-[#0EA5E9]/30 transition-colors" },
                            h("div", { className: "flex items-start justify-between mb-2" },
                                h("div", null,
                                    h("p", { className: "text-white font-semibold text-sm" }, review.author),
                                    h("p", { className: "text-slate-400 text-xs" }, review.location)),
                                h(StarRating, { rating: review.rating, size: "w-3 h-3" })),
                            h("p", { className: "text-slate-300 text-sm mb-2 italic" },
                                "\"",
                                review.quote,
                                "\""),
                            h("div", { className: "flex items-center justify-between" },
                                h("p", { className: "text-slate-500 text-xs" }, review.service),
                                h("div", { className: "flex items-center gap-2" },
                                    review.source === 'google' && (h("span", { className: "px-2 py-0.5 bg-blue-500/20 text-blue-400 text-xs font-semibold rounded" }, "Google")),
                                    h("p", { className: "text-slate-500 text-xs" }, review.date))))))),
                    h("div", { className: "mt-6 pt-6 border-t border-slate-700/50" },
                        h("p", { className: "text-slate-400 text-sm text-center" },
                            h("span", { className: "text-[#0EA5E9] font-semibold" }, "Standalone Demo"),
                            " - Zero monthly fees. Sample reviews included for demonstration."))),
                showReviewRequestSent && (h(motion.div, { initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.9 }, className: "fixed bottom-6 right-6 z-[100] backdrop-blur-md bg-gradient-to-br from-[#0EA5E9]/20 via-[#0EA5E9]/10 to-transparent rounded-xl p-4 border border-[#0EA5E9]/30 shadow-2xl shadow-[#0EA5E9]/20 max-w-sm" },
                    h("div", { className: "flex items-center gap-3" },
                        h("div", { className: "p-2 rounded-lg bg-[#0EA5E9]/20" },
                            h(Check, { className: "w-5 h-5 text-[#0EA5E9]" })),
                        h("div", null,
                            h("p", { className: "text-white font-semibold text-sm" }, "Review Request Sent"),
                            h("p", { className: "text-slate-400 text-xs" }, "Demo notification added to client portal"))))),
                h("div", { className: "border-t border-slate-800/50 pt-6 mt-8 text-center" },
                    h("p", { className: "text-slate-400 text-sm mb-2" },
                        h("span", { className: "text-white font-semibold" }, "[Your Company]"),
                        " - [Your City]"),
                    h("p", { className: "text-slate-500 text-xs" },
                        h("a", { href: "tel:0000000000", className: "text-[#0EA5E9] hover:underline" }, "[YOUR PHONE]"),
                        ' • ',
                        h("a", { href: "mailto:[your@email.com]", className: "text-[#0EA5E9] hover:underline" }, "[your@email.com]"),
                        ' • ',
                        h("a", { href: "[Your Google Business Profile]", target: "_blank", rel: "noopener noreferrer", className: "text-[#0EA5E9] hover:underline" }, "Google Maps")))))) : isLoggedIn && userType === 'client' ? (
        /* Client Portal Dashboard */
        h("div", { className: "min-h-screen pt-8 pb-24 px-4 sm:px-6 lg:px-8" },
            h("div", { className: "max-w-7xl mx-auto" },
                h("div", { className: "mb-8 flex items-center justify-between flex-wrap gap-4" },
                    h("div", null,
                        h("h1", { className: "text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-[#0EA5E9] to-white tracking-tighter mb-2" }, "My Project Portal"),
                        h("p", { className: "text-slate-400 text-sm sm:text-base" }, "Track your floor transformation")),
                    h("button", { "aria-label": "Logout", onClick: handleLogout, className: "flex items-center gap-2 px-4 py-2 text-slate-400 hover:text-[#0EA5E9] transition-colors" },
                        h(ArrowLeft, { className: "w-5 h-5" }),
                        h("span", { className: "hidden sm:inline" }, "Logout"))),
                (() => {
                    const clientProject = projects.find(p => p.customer === 'John D.'); // Default to [Client Name] for client login
                    const clientCompleted = completedProjects.filter(p => p.customer === 'John D.');
                    return (h(Fragment, null,
                        h("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 mb-8" },
                            h(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, className: "backdrop-blur-md bg-gradient-to-br from-white/5 via-white/5 to-transparent rounded-xl p-6 border border-slate-800/50 shadow-2xl" },
                                h("h2", { className: "text-xl font-bold text-white mb-4 flex items-center gap-2" },
                                    h(Briefcase, { className: "w-5 h-5 text-[#0EA5E9]" }),
                                    "My Current Project"),
                                clientProject ? (h("div", { className: "space-y-3" },
                                    h("div", null,
                                        h("p", { className: "text-white font-semibold text-lg mb-1" }, clientProject.project),
                                        h("p", { className: "text-slate-400 text-sm mb-2" }, clientProject.service),
                                        clientProject.colorPreference && (h("p", { className: "text-[#0EA5E9] text-sm font-medium" },
                                            "Color: ",
                                            clientProject.colorPreference))),
                                    h("div", { className: "space-y-2" },
                                        h("div", { className: "flex justify-between text-sm" },
                                            h("span", { className: "text-slate-400" }, "Progress"),
                                            h("span", { className: "text-[#0EA5E9] font-semibold" },
                                                clientProject.progress,
                                                "%")),
                                        h("div", { className: "w-full h-3 bg-slate-700/50 rounded-full overflow-hidden" },
                                            h(motion.div, { initial: { width: 0 }, animate: { width: `${clientProject.progress}%` }, transition: { duration: 1 }, className: "h-full bg-gradient-to-r from-[#0EA5E9] to-emerald-400 rounded-full" }))),
                                    clientProject.curingWindow === 'active' && clientProject.curingEndTime && (h("div", { className: "px-4 py-2 bg-red-500/20 border border-red-500/30 rounded-lg space-y-2" },
                                        h("p", { className: "text-red-400 text-sm font-semibold" }, "\u26A0\uFE0F Curing in Progress - Do Not Walk"),
                                        h("p", { className: "text-red-300 text-xs" },
                                            "Time Remaining: ",
                                            getCuringTimeRemaining(clientProject.curingEndTime)))))) : (h("p", { className: "text-slate-400 text-sm" }, "No active projects"))),
                            h(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.1 }, className: "backdrop-blur-md bg-gradient-to-br from-white/5 via-white/5 to-transparent rounded-xl p-6 border border-slate-800/50 shadow-2xl" },
                                h("h2", { className: "text-xl font-bold text-white mb-4 flex items-center gap-2" },
                                    h(Check, { className: "w-5 h-5 text-[#0EA5E9]" }),
                                    "My Completed Projects"),
                                h("div", { className: "space-y-3 max-h-[200px] overflow-y-auto" }, clientCompleted.length > 0 ? (clientCompleted.map((project) => (h("div", { key: project.id, className: "p-3 rounded-lg bg-white/5 border border-slate-700/30" },
                                    h("p", { className: "text-white font-semibold text-sm mb-1" }, project.project),
                                    h("p", { className: "text-slate-400 text-xs mb-2" }, project.service),
                                    h("div", { className: "flex justify-between items-center mb-2" },
                                        h("span", { className: "text-[#0EA5E9] font-bold text-sm" }, project.amount),
                                        h("span", { className: "text-slate-500 text-xs" }, project.date)),
                                    h("div", { className: "flex gap-2 mt-2" },
                                        project.hasWarranty && (h("button", { className: "px-3 py-1.5 bg-[#0EA5E9]/20 hover:bg-[#0EA5E9]/30 text-[#0EA5E9] text-xs font-semibold rounded-lg transition-colors" }, "Download Warranty")),
                                        project.hasContract && (h("button", { className: "px-3 py-1.5 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 text-xs font-semibold rounded-lg transition-colors" }, "View Contract"))))))) : (h("p", { className: "text-slate-400 text-sm" }, "No completed projects yet"))))),
                        clientNotifications.length > 0 && (h(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, className: "backdrop-blur-md bg-gradient-to-br from-white/5 via-white/5 to-transparent rounded-xl p-6 border border-[#0EA5E9]/30 shadow-2xl mb-8" },
                            h("h2", { className: "text-xl font-bold text-white mb-4 flex items-center gap-2" },
                                h(MessageSquare, { className: "w-5 h-5 text-[#0EA5E9]" }),
                                "Messages from Team"),
                            h("div", { className: "space-y-3" }, clientNotifications.slice(0, 3).map((notif) => (h("div", { key: notif.id, className: "p-4 rounded-lg bg-[#0EA5E9]/10 border border-[#0EA5E9]/30" },
                                h("p", { className: "text-white text-sm mb-1" }, notif.message),
                                h("p", { className: "text-slate-400 text-xs" }, new Date(notif.timestamp).toLocaleTimeString())))))))));
                })(),
                (() => {
                    const clientProject = projects.find(p => p.customer === 'John D.');
                    if (!clientProject)
                        return null;
                    const getTimelineSteps = () => {
                        const steps = [
                            { step: 'Estimate Approved', progress: 0, icon: Check },
                            { step: 'Site Preparation', progress: 20, icon: Check },
                            { step: 'Base Coat Applied', progress: 40, icon: Check },
                            { step: 'Top Coat Applied', progress: 70, icon: Settings },
                            { step: 'Curing Phase', progress: 85, icon: Settings },
                            { step: 'Final Inspection', progress: 100, icon: Calendar }
                        ];
                        return steps.map(step => {
                            let status;
                            if (clientProject.progress >= step.progress) {
                                status = 'complete';
                            }
                            else if (clientProject.progress >= step.progress - 15) {
                                status = 'active';
                            }
                            else {
                                status = 'pending';
                            }
                            // Special handling for curing
                            if (step.step === 'Curing Phase' && clientProject.curingWindow === 'active') {
                                status = 'active';
                            }
                            return { ...step, status, date: 'In Progress' };
                        });
                    };
                    return (h(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.2 }, className: "backdrop-blur-md bg-gradient-to-br from-white/5 via-white/5 to-transparent rounded-xl p-6 sm:p-8 border border-slate-800/50 shadow-2xl mb-8" },
                        h("h2", { className: "text-xl sm:text-2xl font-bold text-white mb-6 tracking-tighter flex items-center gap-2" },
                            h(Calendar, { className: "w-6 h-6 text-[#0EA5E9]" }),
                            "Project Timeline"),
                        h("div", { className: "space-y-4" }, getTimelineSteps().map((item, index) => (h("div", { key: index, className: "flex items-start gap-4" },
                            h("div", { className: `p-2 rounded-lg ${item.status === 'complete' ? 'bg-[#0EA5E9]/20' :
                                    item.status === 'active' ? 'bg-blue-500/20' :
                                        'bg-slate-700/30'}` },
                                h(item.icon, { className: `w-5 h-5 ${item.status === 'complete' ? 'text-[#0EA5E9]' :
                                        item.status === 'active' ? 'text-blue-400' :
                                            'text-slate-500'}` })),
                            h("div", { className: "flex-1" },
                                h("p", { className: `font-semibold ${item.status === 'complete' ? 'text-white' :
                                        item.status === 'active' ? 'text-blue-400' :
                                            'text-slate-400'}` }, item.step),
                                h("p", { className: "text-slate-500 text-sm" }, item.date),
                                item.step === 'Curing Phase' && clientProject.curingWindow === 'active' && clientProject.curingEndTime && (h("p", { className: "text-red-400 text-xs mt-1" },
                                    "\u26A0\uFE0F Time Remaining: ",
                                    getCuringTimeRemaining(clientProject.curingEndTime))))))))));
                })(),
                h(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.3 }, className: "backdrop-blur-md bg-gradient-to-br from-white/5 via-white/5 to-transparent rounded-xl p-6 sm:p-8 border border-slate-800/50 shadow-2xl" },
                    h("h2", { className: "text-xl sm:text-2xl font-bold text-white mb-4 tracking-tighter flex items-center gap-2" },
                        h(Phone, { className: "w-6 h-6 text-[#0EA5E9]" }),
                        "Need Help?"),
                    h("p", { className: "text-slate-400 mb-4" }, "Contact our team directly for any questions about your project."),
                    h("a", { href: "tel:0000000000", className: "inline-flex items-center gap-2 px-6 py-3 bg-[#0EA5E9] hover:bg-[#0EA5E9]/90 text-[#0C4A6E] font-bold rounded-lg transition-all shadow-2xl shadow-[#0EA5E9]/50" },
                        h(Phone, { className: "w-5 h-5" }),
                        "Call [YOUR PHONE]"))))) : (h(Fragment, null, showClientHub && (h("div", { className: "min-h-screen relative" }, !isLoggedIn && (h(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, className: "fixed inset-0 z-[100] backdrop-blur-xl bg-black/50 flex items-center justify-center p-4" },
            h(motion.div, { initial: { scale: 0.9, opacity: 0 }, animate: { scale: loginError ? [1, 1.02, 1] : 1, opacity: 1 }, transition: {
                    delay: 0.2,
                    type: loginError ? 'spring' : 'tween',
                    stiffness: 300,
                    damping: 20
                }, className: "backdrop-blur-md bg-gradient-to-br from-white/10 via-white/5 to-transparent rounded-2xl p-8 sm:p-12 max-w-md w-full border border-[#0EA5E9]/30 shadow-2xl shadow-[#0EA5E9]/20" },
                h("form", { onSubmit: handleLogin, className: "space-y-6" },
                    h("div", { className: "text-center" },
                        h("div", { className: "inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#0EA5E9]/20 border-2 border-[#0EA5E9] mb-4" },
                            h(Lock, { className: "w-8 h-8 text-[#0EA5E9]" })),
                        h("h2", { className: "text-3xl sm:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-[#0EA5E9] to-white tracking-tighter mb-2" }, "Portal Access"),
                        h("p", { className: "text-slate-400 text-sm sm:text-base" }, "Enter your credentials to access your portal"),
                        h("p", { className: "text-xs text-slate-500 mt-2" }, "Admin: admin / Client: client")),
                    h("div", { className: "space-y-4" },
                        h("div", null,
                            h("label", { htmlFor: "email", className: "block text-sm font-medium text-slate-300 mb-2" }, "Email"),
                            h("input", { id: "email", type: "text", value: loginEmail, onChange: (e) => setLoginEmail(e.target.value), className: "w-full px-4 py-3 bg-white/5 border border-slate-700/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-[#0EA5E9]/50 focus:ring-2 focus:ring-[#0EA5E9]/20 transition-all", placeholder: "Enter email", autoComplete: "off" })),
                        h("div", null,
                            h("label", { htmlFor: "password", className: "block text-sm font-medium text-slate-300 mb-2" }, "Password"),
                            h("input", { id: "password", type: "password", value: loginPassword, onChange: (e) => setLoginPassword(e.target.value), className: "w-full px-4 py-3 bg-white/5 border border-slate-700/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-[#0EA5E9]/50 focus:ring-2 focus:ring-[#0EA5E9]/20 transition-all", placeholder: "Enter password", autoComplete: "off" })),
                        loginError && (h(motion.p, { initial: { opacity: 0, y: -10 }, animate: { opacity: 1, y: 0 }, className: "text-red-400 text-sm text-center" }, "Invalid Credentials"))),
                    h("div", { className: "flex flex-col gap-3" },
                        h("button", { type: "submit", className: "w-full px-6 py-3 bg-[#0EA5E9] hover:bg-[#0EA5E9]/90 text-[#0C4A6E] font-bold rounded-lg transition-all shadow-2xl shadow-[#0EA5E9]/50" }, "Sign In"),
                        h("button", { type: "button", onClick: () => {
                                setShowClientHub(false);
                                setLoginEmail('');
                                setLoginPassword('');
                                setLoginError(false);
                            }, className: "w-full px-6 py-3 text-slate-400 hover:text-white transition-colors flex items-center justify-center gap-2" },
                            h(ArrowLeft, { className: "w-4 h-4" }),
                            "Back to Website")))))))))),
        !showClientHub && !isLoggedIn && (h(Fragment, null,
            h(motion.div, { initial: { opacity: 0, y: -100 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, delay: 0.5 }, className: "fixed top-0 left-0 right-0 z-[60] w-full h-[44px] md:h-[48px]" },
                h("div", { className: "bg-gradient-to-r from-amber-500/20 via-[#0F172A] to-[#0F172A] border-b border-amber-500/30 w-full h-full py-2.5 px-4 flex items-center backdrop-blur-sm" },
                    h("div", { className: "max-w-7xl mx-auto flex items-center justify-center gap-3 w-full" },
                        h("span", { className: "px-2 py-1 bg-amber-500/20 border border-amber-500/30 rounded text-amber-300 text-xs font-semibold tracking-wider uppercase whitespace-nowrap" }, "DEMO"),
                        h("p", { className: "text-white text-xs md:text-sm font-medium hidden md:block" },
                            "Interactive epoxy website demo. ",
                            availableSlots > 0 ? `${availableSlots} build slot${availableSlots > 1 ? 's' : ''} available this week.` : 'Build slots full this week.'),
                        h("p", { className: "text-white text-xs font-medium md:hidden" }, availableSlots > 0 ? `${availableSlots} slot${availableSlots > 1 ? 's' : ''} available.` : 'Build Slots full this week.'),
                        h(Link, { href: "#visualizer", className: "px-4 py-1.5 md:px-6 md:py-2 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-full transition-all duration-200 text-xs md:text-sm whitespace-nowrap" }, availableSlots > 0 ? `Secure Your Build Slot (${availableSlots} left)` : 'Join Waitlist')))),
            h(motion.nav, { initial: { y: -100, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { duration: 0.5 }, className: "fixed top-[44px] md:top-[48px] left-0 right-0 z-50 backdrop-blur-md bg-[#0F172A]/95 border-b border-slate-800/50" },
                h("div", { className: "max-w-7xl mx-auto px-3 sm:px-6 lg:px-8" },
                    h("div", { className: "flex items-center justify-between h-14 md:h-20" },
                        h("div", { className: "text-lg sm:text-2xl md:text-3xl font-bold tracking-tighter" },
                            h("span", { className: "text-white" }, "[YOUR COMPANY]"),
                            ' ',
                            h("span", { className: "text-[#0EA5E9]" }, "EPOXY")),
                        h("div", { className: "flex items-center gap-2 sm:gap-4 md:gap-6" },
                            h("a", { href: "tel:0000000000", className: "hidden md:flex items-center gap-2 text-slate-400 hover:text-[#0EA5E9] transition-colors" },
                                h(Phone, { className: "w-5 h-5" }),
                                h("span", { className: "font-semibold" }, "[YOUR PHONE]")),
                            h("a", { href: "mailto:[your@email.com]", className: "hidden md:flex items-center gap-2 text-slate-400 hover:text-[#0EA5E9] transition-colors" },
                                h(MessageSquare, { className: "w-5 h-5" }),
                                h("span", { className: "text-sm" }, "Email")),
                            h(Link, { href: "#visualizer", className: "px-3 py-1.5 sm:px-4 sm:py-2 text-sm sm:text-base bg-[#0EA5E9] hover:bg-[#0EA5E9]/90 text-[#0C4A6E] font-semibold rounded-lg transition-all shadow-2xl shadow-[#0EA5E9]/50" }, "Design Your Floor"),
                            h("button", { onClick: () => setShowClientHub(true), "aria-label": "Client Hub", className: "flex items-center gap-1 sm:gap-2 text-slate-500 hover:text-[#0EA5E9] transition-colors" },
                                h(Lock, { className: "w-4 h-4" }),
                                h("span", { className: "hidden md:inline text-sm" }, "Client Hub")))))),
            h("section", { className: "relative pt-32 sm:pt-36 md:pt-40 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 min-h-[60vh] sm:min-h-[70vh] md:min-h-[80vh] flex items-center" },
                h("div", { className: "absolute inset-0 z-0" },
                    h("img", { src: "assets/img/epoxy-demo/epoxy-hero-image.webp", alt: "Epoxy Floor Showcase", className: "w-full h-full object-cover" }),
                    h("div", { className: "absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" })),
                h("div", { className: "relative z-10 max-w-7xl mx-auto text-center w-full" },
                    h(motion.h1, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, className: "text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#0EA5E9] via-white to-[#0EA5E9] mb-2 sm:mb-3 tracking-tighter" }, "Floors That Last Forever."),
                    h(motion.p, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.05 }, className: "text-sm sm:text-base md:text-lg text-slate-400 mb-4 sm:mb-6" }),
                    h(motion.p, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.1 }, className: "text-base sm:text-lg md:text-xl lg:text-2xl text-slate-300 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed px-2" }, "We turn ugly concrete into a masterpiece! Your neighborhood's choice for beautiful, easy-to-clean floors that last a lifetime."),
                    h(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.2 }, className: "relative flex flex-col items-center gap-3" },
                        h("a", { href: "#visualizer", className: "inline-block px-6 py-3 sm:px-8 sm:py-4 bg-[#0EA5E9] hover:bg-[#0EA5E9]/90 text-[#0C4A6E] font-bold text-base sm:text-lg rounded-lg transition-all shadow-2xl shadow-[#0EA5E9]/50" }, "Design Your Custom Surface"),
                        h("p", { className: "text-sm sm:text-base text-[#0EA5E9] font-semibold" }, "Lifetime Warranty Included on all Residential Projects"),
                        h(motion.div, { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.3 }, className: "text-center" },
                            h("div", { className: "backdrop-blur-md bg-[#0EA5E9]/30 border border-[#0EA5E9]/60 rounded-full px-4 py-2 sm:px-6 sm:py-3 text-sm sm:text-base font-bold text-[#0EA5E9] shadow-2xl shadow-[#0EA5E9]/40" }, "Full Installations Starting at $1,500")),
                        h(motion.div, { initial: { opacity: 0, scale: 0.8 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.6, delay: 0.4 }, className: "w-full sm:w-auto" },
                            h("div", { className: "backdrop-blur-md bg-[#F97316]/20 border border-[#F97316]/50 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold text-orange-200 shadow-2xl shadow-[#F97316]/30 text-center" },
                                "\uD83C\uDF89 FREE ESTIMATE: Call Today to get on the schedule: ",
                                h("a", { href: "tel:0000000000", className: "font-bold underline" }, "[YOUR PHONE]")))))),
            h("section", { id: "visualizer", className: "py-8 sm:py-12 md:py-16 pb-24 md:pb-16 px-4 sm:px-6 lg:px-8" },
                h("div", { className: "max-w-7xl mx-auto" },
                    h(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 }, className: "text-center mb-8 sm:mb-12" },
                        h("h2", { ref: visualizerHeadingRef, className: "text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-[#0EA5E9] to-white mb-2 sm:mb-4 tracking-tighter" }, "Floor Design Studio"),
                        h("p", { className: "text-slate-400 text-sm sm:text-base mt-2" }, "Curate your palette, define your dimensions, and receive your custom engineering estimate.")),
                    h("div", { className: "grid md:grid-cols-5 gap-4 sm:gap-6 md:gap-8" },
                        h("div", { className: "md:col-span-3 flex flex-col gap-4" },
                            h("div", { ref: featuredImageRef, className: "relative aspect-[4/3] max-h-[500px] sm:max-h-[550px] md:max-h-[400px] rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl" },
                                h(AnimatePresence, { mode: "wait" },
                                    h(motion.img, { key: selectedColor, src: colorOptions[selectedColor].image, alt: colorOptions[selectedColor].name, initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.5 }, className: "absolute inset-0 w-full h-full object-cover" })),
                                h("div", { className: "absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent pointer-events-none" })),
                            h("div", { className: "md:hidden backdrop-blur-md bg-gradient-to-br from-white/5 via-white/5 to-slate-900/20 rounded-xl sm:rounded-2xl border border-slate-800/50 p-4 sm:p-6 relative overflow-hidden" },
                                h("div", { className: "absolute inset-0 bg-gradient-to-br from-[#0EA5E9]/5 via-transparent to-transparent pointer-events-none" }),
                                h("div", { className: "relative z-10" },
                                    h(AnimatePresence, { mode: "wait" },
                                        h(motion.div, { key: selectedColor, initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -10 }, transition: { duration: 0.3 } },
                                            h("h3", { className: "text-xl sm:text-2xl font-bold text-[#0EA5E9] mb-2 text-center" }, colorOptions[selectedColor].name),
                                            h("p", { className: "text-slate-300 text-sm sm:text-base text-center leading-relaxed" }, colorOptions[selectedColor].description))))),
                            h("div", { className: "hidden md:grid grid-cols-4 lg:grid-cols-6 gap-3" }, Object.entries(colorOptions).map(([key, option]) => (h("button", { key: key, onClick: () => handleColorSelect(key), className: `p-2 rounded-xl transition-all flex flex-col items-center gap-1 group cursor-pointer ${selectedColor === key
                                    ? 'bg-[#0EA5E9]/10 ring-1 ring-[#0EA5E9]'
                                    : 'bg-white/5 hover:bg-white/10'}` },
                                h("div", { className: `w-14 h-14 lg:w-16 lg:h-16 rounded-full overflow-hidden transition-all group-hover:scale-105 ${selectedColor === key
                                        ? 'ring-2 ring-[#0EA5E9]'
                                        : 'ring-1 ring-slate-700'}` },
                                    h("img", { src: option.panelImage, alt: option.name, className: "w-full h-full object-cover" })),
                                h("span", { className: `text-xs font-medium text-center transition-colors ${selectedColor === key
                                        ? 'text-[#0EA5E9]'
                                        : 'text-white'}` }, option.name)))))),
                        h("div", { ref: designControlsRef, "data-design-controls": true, className: "md:col-span-2 md:sticky md:top-24 md:self-start relative rounded-xl sm:rounded-2xl overflow-hidden" },
                            h("div", { className: "absolute inset-0 z-0" },
                                h(AnimatePresence, { mode: "wait" },
                                    h(motion.img, { key: selectedColor, src: colorOptions[selectedColor].image, alt: "Background", initial: { opacity: 0 }, animate: { opacity: 0.4 }, exit: { opacity: 0 }, transition: { duration: 0.5 }, className: "w-full h-full object-cover blur-3xl scale-110" })),
                                h("div", { className: "absolute inset-0 bg-slate-950/40" })),
                            h("div", { className: "relative z-10" },
                                h(AnimatePresence, { mode: "wait" },
                                    !showDesignFlow && (h(Fragment, null,
                                        h(motion.div, { key: "picker-mobile", initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, className: "md:hidden" },
                                            h("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6" },
                                                h("h3", { className: "text-lg sm:text-xl md:text-2xl font-bold text-white tracking-tighter" }, "Floor Design Studio"),
                                                selectedColor && (h(motion.button, { initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 }, onClick: (e) => {
                                                        // #region agent log
                                                        // #endregion
                                                        handleStartDesignFlow();
                                                    }, className: "px-4 py-2 bg-[#0EA5E9] hover:bg-[#0EA5E9]/90 text-[#0C4A6E] font-semibold rounded-lg transition-all shadow-lg shadow-[#0EA5E9]/30 text-sm sm:text-base cursor-pointer" },
                                                    h("span", { className: "whitespace-nowrap" }, "Continue with:"),
                                                    ' ',
                                                    h("span", { className: "sm:whitespace-nowrap" },
                                                        colorOptions[selectedColor].name,
                                                        " Design")))),
                                            h("div", { className: "grid grid-cols-3 gap-3 sm:gap-4 md:hidden" }, Object.entries(colorOptions).map(([key, option]) => (h(motion.button, { key: key, onClick: () => handleColorSelect(key), className: `p-3 sm:p-4 rounded-xl sm:rounded-2xl transition-all flex flex-col items-center gap-2 sm:gap-3 cursor-pointer ${selectedColor === key
                                                    ? 'bg-gradient-to-br from-[#0EA5E9]/20 via-[#0EA5E9]/10 to-transparent backdrop-blur-md shadow-2xl shadow-[#0EA5E9]/20'
                                                    : 'backdrop-blur-md bg-white/5 hover:bg-white/10'}`, whileHover: { scale: 1.05, y: -2 }, whileTap: { scale: 0.98 } },
                                                h("div", { className: `w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full overflow-hidden shadow-lg transition-all ${selectedColor === key
                                                        ? 'ring-2 ring-[#0EA5E9] shadow-2xl shadow-[#0EA5E9]/30'
                                                        : 'ring-2 ring-slate-800/50'}` },
                                                    h("img", { src: option.panelImage, alt: option.name, className: "w-full h-full object-cover" })),
                                                h("div", { className: `text-xs sm:text-sm md:text-base font-semibold text-center ${selectedColor === key ? 'text-[#0EA5E9]' : 'text-white'}` }, option.name)))))),
                                        h(motion.div, { key: "picker-desktop", initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, className: "hidden md:block p-6 backdrop-blur-md bg-gradient-to-br from-white/5 via-white/5 to-slate-900/20 rounded-2xl border border-slate-800/50 relative overflow-hidden" },
                                            h("div", { className: "absolute inset-0 bg-gradient-to-br from-[#0EA5E9]/5 via-transparent to-transparent pointer-events-none" }),
                                            h("div", { className: "relative z-10" },
                                                h("h3", { className: "text-2xl font-bold text-white mb-4" }, "Floor Design Studio"),
                                                h("div", { className: "w-36 h-36 mx-auto rounded-full overflow-hidden ring-2 ring-[#0EA5E9] shadow-2xl shadow-[#0EA5E9]/20 mb-4" },
                                                    h("img", { src: colorOptions[selectedColor].panelImage, alt: colorOptions[selectedColor].name, className: "w-full h-full object-cover" })),
                                                h("h4", { className: "text-xl text-[#0EA5E9] text-center font-semibold mb-2" }, colorOptions[selectedColor].name),
                                                h("p", { className: "text-slate-400 text-center text-sm mb-6" }, colorOptions[selectedColor].description),
                                                h("button", { onClick: handleStartDesignFlow, className: "w-full py-4 bg-[#0EA5E9] hover:bg-[#0EA5E9]/90 text-black font-bold rounded-xl transition-all shadow-lg shadow-[#0EA5E9]/30 cursor-pointer" },
                                                    h("span", { className: "whitespace-nowrap" }, "Continue with:"),
                                                    ' ',
                                                    h("span", { className: "sm:whitespace-nowrap" }, colorOptions[selectedColor].name)),
                                                h("div", { className: "mt-6 pt-6 border-t border-slate-700/50 space-y-2" },
                                                    h("div", { className: "flex items-center gap-2 text-sm text-slate-400" },
                                                        h(Check, { className: "w-4 h-4 text-[#0EA5E9]" }),
                                                        h("span", null, "Lifetime Warranty")),
                                                    h("div", { className: "flex items-center gap-2 text-sm text-slate-400" },
                                                        h(Check, { className: "w-4 h-4 text-[#0EA5E9]" }),
                                                        h("span", null, "Starting at $3.50/sq ft")),
                                                    h("div", { className: "flex items-center gap-2 text-sm text-slate-400" },
                                                        h(Check, { className: "w-4 h-4 text-[#0EA5E9]" }),
                                                        h("span", null, "Free estimate in 24 hours")),
                                                    h("div", { className: "flex items-center gap-2 text-sm text-slate-400" },
                                                        h(Check, { className: "w-4 h-4 text-[#0EA5E9]" }),
                                                        h("span", null, "Owner-operated, not a franchise")),
                                                    h("div", { className: "flex items-center gap-2 text-sm text-slate-400" },
                                                        h(Check, { className: "w-4 h-4 text-[#0EA5E9]" }),
                                                        h("span", null, "Industrial-Grade Multi-Step Chemistry"))))))),
                                    showDesignFlow && designFlowStep === 2 && (h(motion.div, { key: "location", initial: { opacity: 0, x: 20 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -20 }, transition: { duration: 0.3 }, className: "p-4 sm:p-6" },
                                        h("h3", { className: "text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 tracking-tighter" }, "Where is this for?"),
                                        h("div", { className: "grid grid-cols-2 gap-3 sm:gap-4 mb-6" }, [
                                            { icon: Car, label: 'Garage', value: 'garage' },
                                            { icon: Square, label: 'Patio', value: 'patio' },
                                            { icon: Layout, label: 'Interior', value: 'interior' },
                                            { icon: Droplet, label: 'Pool Deck', value: 'pool' }
                                        ].map(({ icon: Icon, label, value }) => (h(motion.button, { key: value, onClick: () => {
                                                setFormData({ ...formData, surface: value });
                                                setTimeout(() => handleDesignFlowNext(), 300);
                                            }, className: `p-4 sm:p-6 rounded-xl sm:rounded-2xl transition-all backdrop-blur-md cursor-pointer ${formData.surface === value
                                                ? 'bg-gradient-to-br from-[#0EA5E9]/20 via-[#0EA5E9]/10 to-transparent shadow-2xl shadow-[#0EA5E9]/20'
                                                : 'bg-white/5 hover:bg-white/10'}`, whileHover: { scale: 1.02, y: -2 }, whileTap: { scale: 0.98 } },
                                            h(Icon, { className: "w-8 h-8 sm:w-10 sm:h-10 text-[#0EA5E9] mx-auto mb-2 sm:mb-3" }),
                                            h("div", { className: "text-white font-semibold text-sm sm:text-base" }, label))))),
                                        h("button", { onClick: handleDesignFlowBack, className: "w-full py-3 bg-slate-700/50 hover:bg-slate-700/70 text-white rounded-lg transition-all cursor-pointer" }, "Back"))),
                                    showDesignFlow && designFlowStep === 3 && (h(motion.div, { key: "sqft", initial: { opacity: 0, x: 20 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -20 }, transition: { duration: 0.3 }, className: "p-4 sm:p-6" },
                                        h("h3", { className: "text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 tracking-tighter" }, "Approx Sq Ft"),
                                        h("div", { className: "space-y-4 sm:space-y-6" },
                                            h("div", { className: "text-center" },
                                                h("div", { className: "text-4xl sm:text-5xl font-bold text-[#0EA5E9] mb-2" }, formData.sqFt.toLocaleString()),
                                                h("div", { className: "text-sm sm:text-base text-slate-400" }, "square feet")),
                                            h("div", { className: "text-center p-4 rounded-xl backdrop-blur-md bg-gradient-to-br from-[#0EA5E9]/10 via-transparent to-transparent border border-[#0EA5E9]/30" },
                                                h("div", { className: "text-sm sm:text-base text-slate-400 mb-1" }, "Estimated:"),
                                                h("div", { className: "text-2xl sm:text-3xl font-bold text-[#0EA5E9]" },
                                                    "$",
                                                    (formData.sqFt * 3.50).toFixed(0),
                                                    " \u2013 $",
                                                    ((formData.sqFt * 3.50) + (formData.sqFt * 0.75) + 250).toFixed(0))),
                                            h("input", { type: "range", min: "100", max: "5000", step: "50", value: formData.sqFt, onChange: (e) => setFormData({ ...formData, sqFt: parseInt(e.target.value) }), className: "w-full h-2 appearance-none bg-slate-800/50 rounded-lg cursor-pointer accent-[#0EA5E9] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-[#0EA5E9] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:bg-[#0EA5E9] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:border-0" }),
                                            h("div", { className: "flex justify-between text-sm text-slate-400" },
                                                h("span", null, "100 sq ft"),
                                                h("span", null, "5,000 sq ft")),
                                            h("div", { className: "flex gap-3" },
                                                h("button", { onClick: handleDesignFlowNext, className: "flex-1 py-3 bg-[#0EA5E9] hover:bg-[#0EA5E9]/90 text-[#0C4A6E] font-semibold rounded-lg transition-all shadow-2xl shadow-[#0EA5E9]/20 cursor-pointer" }, "Continue"),
                                                h("button", { onClick: handleDesignFlowBack, className: "px-4 py-3 bg-slate-700/50 hover:bg-slate-700/70 text-white rounded-lg transition-all cursor-pointer" }, "Back"))))),
                                    showDesignFlow && designFlowStep === 4 && (h(motion.div, { key: "addons", initial: { opacity: 0, x: 20 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -20 }, transition: { duration: 0.3 }, className: "p-4 sm:p-6" },
                                        h("h3", { className: "text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 tracking-tighter" }, "Customize Your Installation"),
                                        h("div", { className: "mb-6 sm:mb-8" },
                                            h("h4", { className: "text-lg font-semibold text-white mb-4" }, "Popular Add-Ons"),
                                            h("div", { className: "space-y-3" },
                                                h(motion.label, { whileHover: { scale: 1.02 }, className: "flex items-start gap-3 p-4 rounded-xl backdrop-blur-md bg-white/5 border border-slate-700/50 hover:border-[#0EA5E9]/50 cursor-pointer transition-all" },
                                                    h("input", { type: "checkbox", checked: addOns.nonSlipTopcoat, onChange: (e) => setAddOns({ ...addOns, nonSlipTopcoat: e.target.checked }), className: "mt-1 w-5 h-5 rounded border-slate-600 bg-slate-800 text-[#0EA5E9] focus:ring-[#0EA5E9] focus:ring-offset-0 cursor-pointer" }),
                                                    h("div", { className: "flex-1" },
                                                        h("div", { className: "flex items-center justify-between mb-1" },
                                                            h("span", { className: "text-white font-semibold" }, "Non-Slip Safety Topcoat"),
                                                            h("span", { className: "text-[#0EA5E9] font-bold" },
                                                                "+$",
                                                                (formData.sqFt * 0.75).toFixed(0))),
                                                        h("p", { className: "text-sm text-slate-400" }, "Essential for pool decks and high-traffic areas. Prevents slips and falls."))),
                                                h(motion.label, { whileHover: { scale: 1.02 }, className: "flex items-start gap-3 p-4 rounded-xl backdrop-blur-md bg-white/5 border border-slate-700/50 hover:border-[#0EA5E9]/50 cursor-pointer transition-all" },
                                                    h("input", { type: "checkbox", checked: addOns.stemWallCoating, onChange: (e) => setAddOns({ ...addOns, stemWallCoating: e.target.checked }), className: "mt-1 w-5 h-5 rounded border-slate-600 bg-slate-800 text-[#0EA5E9] focus:ring-[#0EA5E9] focus:ring-offset-0 cursor-pointer" }),
                                                    h("div", { className: "flex-1" },
                                                        h("div", { className: "flex items-center justify-between mb-1" },
                                                            h("span", { className: "text-white font-semibold" }, "Stem Wall Coating"),
                                                            h("span", { className: "text-[#0EA5E9] font-bold" }, "+$250")),
                                                        h("p", { className: "text-sm text-slate-400" }, "Protects foundation walls from moisture and adds a finished look."))))),
                                        h("div", { className: "mb-6 p-4 rounded-xl backdrop-blur-md bg-gradient-to-br from-[#0EA5E9]/10 via-transparent to-transparent border border-[#0EA5E9]/30" },
                                            h("div", { className: "flex items-center justify-between mb-2" },
                                                h("span", { className: "text-slate-400" },
                                                    "Base Installation (",
                                                    formData.sqFt.toLocaleString(),
                                                    " sq ft)"),
                                                h("span", { className: "text-white font-semibold" },
                                                    "$",
                                                    calculatePrice().base.toFixed(0))),
                                            addOns.nonSlipTopcoat && (h("div", { className: "flex items-center justify-between mb-2 text-sm" },
                                                h("span", { className: "text-slate-400" }, "Non-Slip Safety Topcoat"),
                                                h("span", { className: "text-[#0EA5E9]" },
                                                    "+$",
                                                    (formData.sqFt * 0.75).toFixed(0)))),
                                            addOns.stemWallCoating && (h("div", { className: "flex items-center justify-between mb-2 text-sm" },
                                                h("span", { className: "text-slate-400" }, "Stem Wall Coating"),
                                                h("span", { className: "text-[#0EA5E9]" }, "+$250"))),
                                            h("div", { className: "border-t border-slate-700/50 pt-2 mt-2 flex items-center justify-between" },
                                                h("span", { className: "text-white font-bold text-lg" }, "Total Estimate"),
                                                h("span", { className: "text-[#0EA5E9] font-bold text-2xl" },
                                                    "$",
                                                    calculatePrice().total.toFixed(0)))),
                                        h("div", { className: "flex gap-3" },
                                            h("button", { onClick: handleDesignFlowNext, className: "flex-1 py-3 bg-[#0EA5E9] hover:bg-[#0EA5E9]/90 text-[#0C4A6E] font-semibold rounded-lg transition-all shadow-2xl shadow-[#0EA5E9]/20 cursor-pointer" }, "Continue"),
                                            h("button", { onClick: handleDesignFlowBack, className: "px-4 py-3 bg-slate-700/50 hover:bg-slate-700/70 text-white rounded-lg transition-all cursor-pointer" }, "Back")))),
                                    showDesignFlow && designFlowStep === 5 && !showSuccessState && (h(motion.div, { key: "contact", initial: { opacity: 0, x: 20 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -20 }, transition: { duration: 0.3 }, className: "p-4 sm:p-6" },
                                        h("h3", { className: "text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 tracking-tighter" }, "Finalize Your Design"),
                                        h("div", { className: "mb-6 p-4 rounded-xl backdrop-blur-md bg-gradient-to-br from-[#0EA5E9]/10 via-transparent to-transparent border border-[#0EA5E9]/30" },
                                            h("div", { className: "text-center mb-2" },
                                                h("div", { className: "text-sm sm:text-base text-slate-400 mb-1" }, "Your Total Estimate"),
                                                h("div", { className: "text-3xl sm:text-4xl font-bold text-[#0EA5E9]" },
                                                    "$",
                                                    calculatePrice().total.toFixed(0))),
                                            h("div", { className: "text-xs sm:text-sm text-slate-400 text-center mt-2" },
                                                formData.sqFt.toLocaleString(),
                                                " sq ft \u2022 ",
                                                colorOptions[selectedColor]?.name || 'Selected Design')),
                                        h("div", { className: "grid grid-cols-3 gap-2 sm:gap-3 mb-6" },
                                            h("div", { className: "flex items-center gap-2 p-3 rounded-lg backdrop-blur-md bg-white/5 border border-slate-700/50" },
                                                h(Shield, { className: "w-5 h-5 text-[#0EA5E9] flex-shrink-0" }),
                                                h("div", null,
                                                    h("p", { className: "text-xs text-slate-400" }, "Lifetime Warranty"),
                                                    h("p", { className: "text-xs text-white font-semibold" }, "In Writing"))),
                                            h("div", { className: "flex items-center gap-2 p-3 rounded-lg backdrop-blur-md bg-white/5 border border-slate-700/50" },
                                                h(Heart, { className: "w-5 h-5 text-[#0EA5E9] flex-shrink-0" }),
                                                h("div", null,
                                                    h("p", { className: "text-xs text-slate-400" }, "Owner-Operator"),
                                                    h("p", { className: "text-xs text-white font-semibold" }, "[Owner Name]"))),
                                            h("div", { className: "flex items-center gap-2 p-3 rounded-lg backdrop-blur-md bg-white/5 border border-slate-700/50" },
                                                h(Droplet, { className: "w-5 h-5 text-[#0EA5E9] flex-shrink-0" }),
                                                h("div", null,
                                                    h("p", { className: "text-xs text-slate-400" }, "Moisture Barrier"),
                                                    h("p", { className: "text-xs text-white font-semibold" }, "Locally Tested")))),
                                        h("div", { className: "mb-6 p-3 rounded-lg backdrop-blur-md bg-white/5 border border-[#0EA5E9]/30 text-center" },
                                            h("p", { className: "text-sm sm:text-base text-[#0EA5E9] font-semibold" }, "Industrial-Grade Resins, not franchise poly")),
                                        h("form", { name: "quote-request", "data-netlify": "true", onSubmit: handleFormSubmit, className: "space-y-4 sm:space-y-6" },
                                            h("input", { type: "hidden", name: "form-name", value: "quote-request" }),
                                            h("div", null,
                                                h("label", { className: "block text-slate-400 mb-2 cursor-pointer" }, "Name"),
                                                h("input", { type: "text", name: "name", value: formData.name, onChange: (e) => setFormData({ ...formData, name: e.target.value }), className: "w-full px-3 py-3 bg-transparent border-0 border-b-2 border-slate-700 text-white focus:outline-none focus:border-[#0EA5E9] transition-colors cursor-pointer", placeholder: "Your name", required: true })),
                                            h("div", null,
                                                h("label", { className: "block text-slate-400 mb-2 cursor-pointer" }, "Phone"),
                                                h("input", { type: "tel", name: "phone", value: formData.phone, onChange: (e) => setFormData({ ...formData, phone: e.target.value }), className: "w-full px-3 py-3 bg-transparent border-0 border-b-2 border-slate-700 text-white focus:outline-none focus:border-[#0EA5E9] transition-colors cursor-pointer", placeholder: "[YOUR PHONE]", required: true })),
                                            h("div", null,
                                                h("label", { className: "block text-slate-400 mb-2 cursor-pointer" },
                                                    "Email ",
                                                    h("span", { className: "text-slate-500" }, "(optional)")),
                                                h("input", { type: "email", name: "email", value: formData.email, onChange: (e) => setFormData({ ...formData, email: e.target.value }), className: "w-full px-3 py-3 bg-transparent border-0 border-b-2 border-slate-700 text-white focus:outline-none focus:border-[#0EA5E9] transition-colors cursor-pointer", placeholder: "your@email.com" })),
                                            h("div", null,
                                                h("label", { className: "block text-slate-400 mb-2 cursor-pointer" },
                                                    "How soon do you need this done? ",
                                                    h("span", { className: "text-slate-500" }, "(optional)")),
                                                h("select", { name: "timeline", value: formData.timeline, onChange: (e) => setFormData({ ...formData, timeline: e.target.value }), className: "w-full px-3 py-3 bg-transparent border-0 border-b-2 border-slate-700 text-white focus:outline-none focus:border-[#0EA5E9] transition-colors cursor-pointer" },
                                                    h("option", { value: "" }, "Select timeline..."),
                                                    h("option", { value: "ASAP / Within 2 weeks" }, "ASAP / Within 2 weeks"),
                                                    h("option", { value: "This month" }, "This month"),
                                                    h("option", { value: "Next few months" }, "Next few months"),
                                                    h("option", { value: "Just getting prices" }, "Just getting prices"))),
                                            selectedColor && (h("div", { className: "flex items-center justify-center gap-3 p-3 rounded-lg backdrop-blur-md bg-white/5 border border-slate-700/50" },
                                                h("div", { className: "w-12 h-12 rounded-full overflow-hidden shadow-lg ring-2 ring-[#0EA5E9]" },
                                                    h("img", { src: colorOptions[selectedColor].panelImage, alt: colorOptions[selectedColor].name, className: "w-full h-full object-cover" })),
                                                h("div", null,
                                                    h("p", { className: "text-sm text-slate-400 mb-1" }, "Selected Design:"),
                                                    h("p", { className: "text-[#0EA5E9] font-semibold" }, colorOptions[selectedColor].name)))),
                                            h("div", { className: "flex gap-3" },
                                                h("button", { type: "submit", className: "flex-1 py-4 bg-gradient-to-r from-[#0EA5E9] to-[#00CC00] hover:from-[#0EA5E9]/90 hover:to-[#00CC00]/90 text-[#0C4A6E] font-bold text-lg rounded-lg transition-all shadow-2xl shadow-[#0EA5E9]/30 cursor-pointer" }, "Submit"),
                                                h("button", { type: "button", onClick: handleDesignFlowBack, className: "px-4 py-3 bg-slate-700/50 hover:bg-slate-700/70 text-white rounded-lg transition-all cursor-pointer" }, "Back"))))),
                                    showDesignFlow && designFlowStep === 5 && showSuccessState && submittedQuote && (h(motion.div, { key: "success", initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.3 }, className: "p-4 sm:p-6" },
                                        h("div", { className: "text-center mb-6" },
                                            h("div", { className: "w-16 h-16 bg-[#0EA5E9] rounded-full flex items-center justify-center mx-auto mb-4" },
                                                h(Check, { className: "w-8 h-8 text-[#0C4A6E]" })),
                                            h("h3", { className: "text-2xl sm:text-3xl font-bold text-white mb-2" }, "Demo Quote Created!"),
                                            h("p", { className: "text-slate-400" }, "Preview only \u2014 no request has been sent.")),
                                        h("div", { className: "mb-6 p-4 rounded-xl backdrop-blur-md bg-gradient-to-br from-[#0EA5E9]/10 via-transparent to-transparent border border-[#0EA5E9]/30" },
                                            h("h4", { className: "text-lg font-semibold text-white mb-4" }, "Your Quote Summary"),
                                            h("div", { className: "space-y-2 text-sm" },
                                                h("div", { className: "flex justify-between" },
                                                    h("span", { className: "text-slate-400" }, "Design:"),
                                                    h("span", { className: "text-white" }, submittedQuote.design)),
                                                h("div", { className: "flex justify-between" },
                                                    h("span", { className: "text-slate-400" }, "Surface:"),
                                                    h("span", { className: "text-white capitalize" }, submittedQuote.surface)),
                                                h("div", { className: "flex justify-between" },
                                                    h("span", { className: "text-slate-400" }, "Square Feet:"),
                                                    h("span", { className: "text-white" }, submittedQuote.sqFt.toLocaleString())),
                                                submittedQuote.addOns.nonSlipTopcoat && (h("div", { className: "flex justify-between" },
                                                    h("span", { className: "text-slate-400" }, "Non-Slip Topcoat:"),
                                                    h("span", { className: "text-[#0EA5E9]" }, "Included"))),
                                                submittedQuote.addOns.stemWallCoating && (h("div", { className: "flex justify-between" },
                                                    h("span", { className: "text-slate-400" }, "Stem Wall Coating:"),
                                                    h("span", { className: "text-[#0EA5E9]" }, "Included"))),
                                                h("div", { className: "border-t border-slate-700/50 pt-2 mt-2 flex justify-between" },
                                                    h("span", { className: "text-white font-bold" }, "Total:"),
                                                    h("span", { className: "text-[#0EA5E9] font-bold text-xl" },
                                                        "$",
                                                        submittedQuote.price.total.toFixed(0))))),
                                        h("div", { className: "mb-6 p-4 rounded-xl backdrop-blur-md bg-white/5 border border-slate-700/50 text-center" },
                                            h("p", { className: "text-slate-400 mb-2" }, "Want faster?"),
                                            h("a", { href: "tel:0000000000", className: "text-2xl sm:text-3xl font-bold text-[#0EA5E9] hover:text-[#0EA5E9]/80 transition-colors cursor-pointer" }, "Call now: [YOUR PHONE]")),
                                        h("button", { onClick: handleStartOver, className: "w-full py-3 bg-slate-700/50 hover:bg-slate-700/70 text-white rounded-lg transition-all cursor-pointer" }, "Start Over")))))))),
                !showDesignFlow && (h("div", { className: "md:hidden fixed bottom-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-t border-slate-700/50 px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]" }, selectedColor ? (h("div", { className: "flex items-center gap-3" },
                    h("div", { className: "w-12 h-12 rounded-full overflow-hidden ring-2 ring-[#0EA5E9] flex-shrink-0" },
                        h("img", { src: colorOptions[selectedColor].panelImage, alt: colorOptions[selectedColor].name, className: "w-full h-full object-cover" })),
                    h("div", { className: "flex-1 min-w-0" },
                        h("p", { className: "text-xs text-[#0EA5E9]" }, "Selected Design:"),
                        h("p", { className: "text-sm font-semibold text-white truncate" }, colorOptions[selectedColor].name)),
                    h("button", { onClick: handleStartDesignFlow, className: "flex-shrink-0 px-4 py-2 bg-[#0EA5E9] hover:bg-[#0EA5E9]/90 text-black font-bold text-sm rounded-lg transition-all cursor-pointer" }, "Continue"))) : (h("div", { className: "flex items-center justify-center" },
                    h("button", { onClick: handleScrollToDesigns, className: "w-full px-4 py-3 bg-[#0EA5E9] hover:bg-[#0EA5E9]/90 text-black font-bold text-sm rounded-lg transition-all cursor-pointer" }, "View Designs")))))),
            h("section", { className: "py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8" },
                h("div", { className: "max-w-6xl mx-auto" },
                    h(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 }, className: "text-center mb-8 sm:mb-12" },
                        h("h2", { className: "text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-[#0EA5E9] to-white mb-2 sm:mb-4 tracking-tighter" }, "See the Transformation"),
                        h("p", { className: "text-slate-400 text-sm sm:text-base md:text-lg" }, "Drag to Transform")),
                    h("div", { className: "relative w-full h-[300px] sm:h-[400px] md:h-[600px] overflow-hidden rounded-xl sm:rounded-2xl select-none touch-none cursor-ew-resize bg-slate-900 shadow-2xl", ...createSliderHandlers(sliderPosition, setSliderPosition) },
                        h("img", { src: "assets/img/epoxy-demo/sliders/epoxy-slider-1a.webp", alt: "Finished Epoxy Floor - After", className: "absolute inset-0 w-full h-full object-cover object-top pointer-events-none select-none", draggable: false }),
                        h("div", { className: "absolute top-4 right-4 backdrop-blur-md bg-slate-950/60 bg-gradient-to-br from-slate-900/80 to-slate-950/80 text-[#0EA5E9] px-4 py-2 text-sm font-bold rounded-lg z-10 pointer-events-none shadow-2xl shadow-[#0EA5E9]/20" }, "AFTER"),
                        h("div", { className: "absolute inset-0 overflow-hidden", style: { clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` } },
                            h("img", { src: "assets/img/epoxy-demo/sliders/epoxy-slider-1b.webp", alt: "Unfinished Concrete Floor - Before", className: "w-full h-full object-cover object-[50%_25%] pointer-events-none select-none", draggable: false })),
                        h("div", { className: "absolute top-4 left-4 backdrop-blur-md bg-slate-950/60 bg-gradient-to-br from-slate-900/80 to-slate-950/80 text-slate-400 px-4 py-2 text-sm font-bold rounded-lg z-10 pointer-events-none shadow-2xl" }, "BEFORE"),
                        h("div", { className: "absolute top-0 bottom-0 z-10 pointer-events-none", style: { left: `${sliderPosition}%`, transform: 'translateX(-50%)' } },
                            h("div", { className: "absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-1 bg-gradient-to-b from-[#0EA5E9] via-[#0EA5E9] to-[#0C4A6E] shadow-2xl shadow-[#0EA5E9]/50" }),
                            h("div", { className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-slate-950 rounded-full shadow-2xl flex items-center justify-center border-2 border-[#0EA5E9]" },
                                h(GripVertical, { className: "w-6 h-6 text-[#0EA5E9]" })))))),
            h("section", { className: "py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8" },
                h("div", { className: "max-w-6xl mx-auto" },
                    h(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 }, className: "text-center mb-8 sm:mb-12" },
                        h("h2", { className: "text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-[#0EA5E9] to-white mb-2 sm:mb-4 tracking-tighter" }, "What Our Clients Say"),
                        h("div", { className: "flex items-center justify-center gap-2 mb-4" },
                            h(StarRating, { rating: 5.0, size: "w-5 h-5" }),
                            h("span", { className: "text-white font-bold text-xl" }, "5.0"),
                            h("span", { className: "text-slate-400" }, "sample reviews"),
                            h("div", { className: "flex items-center gap-1 px-2 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full" },
                                h("div", { className: "w-2 h-2 bg-blue-400 rounded-full animate-pulse" }),
                                h("span", { className: "text-blue-400 text-xs font-semibold" }, "Demo")))),
                    h("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6" }, reviews.slice(0, 3).map((review) => (h(motion.div, { key: review.id, initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: review.id * 0.1 }, className: "backdrop-blur-md bg-gradient-to-br from-white/5 via-white/5 to-transparent rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-2xl border border-slate-800/50" },
                        h("div", { className: "flex items-center justify-between mb-4" },
                            h(StarRating, { rating: review.rating, size: "w-4 h-4" }),
                            review.source === 'google' && (h("div", { className: "flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-blue-600/20 border border-blue-500/40 rounded-lg backdrop-blur-sm" },
                                h("svg", { className: "w-5 h-5", viewBox: "0 0 24 24", fill: "none" },
                                    h("path", { d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z", fill: "#4285F4" }),
                                    h("path", { d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z", fill: "#34A853" }),
                                    h("path", { d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z", fill: "#FBBC05" }),
                                    h("path", { d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z", fill: "#EA4335" })),
                                h("span", { className: "text-blue-300 text-xs font-bold" }, "Sample Review")))),
                        h("p", { className: "text-slate-200 mb-4 italic text-sm sm:text-base md:text-lg leading-relaxed" },
                            "\"",
                            review.quote,
                            "\""),
                        h("div", { className: "border-t border-slate-800/50 pt-4" },
                            h("div", { className: "flex items-center justify-between mb-2" },
                                review.reviewUrl ? (h("a", { href: review.reviewUrl, target: "_blank", rel: "noopener noreferrer", className: "text-white font-semibold hover:text-[#0EA5E9] transition-colors cursor-pointer" }, review.author)) : (h("p", { className: "text-white font-semibold" }, review.author)),
                                h("p", { className: "text-slate-500 text-xs" }, review.date)),
                            h("p", { className: "text-[#0EA5E9] text-sm font-medium mb-1" }, review.location),
                            h("p", { className: "text-slate-500 text-xs" }, review.service)))))),
                    h(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6, delay: 0.4 }, className: "text-center mt-8" },
                        h("a", { href: "[Your Google Business Profile]", target: "_blank", rel: "noopener noreferrer", className: "inline-flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-slate-700/50 rounded-lg text-white transition-all" },
                            h(Star, { className: "w-5 h-5 text-[#0EA5E9] fill-[#0EA5E9]" }),
                            h("span", null, "View All Reviews on Google Maps"),
                            h(ArrowRight, { className: "w-4 h-4" }))))),
            h("section", { className: "py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8" },
                h("div", { className: "max-w-6xl mx-auto" },
                    h(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 }, className: "text-center mb-8 sm:mb-12" },
                        h("h2", { className: "text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-[#0EA5E9] to-white mb-2 sm:mb-4 tracking-tighter" }, "Patio Transformation"),
                        h("p", { className: "text-slate-400 text-sm sm:text-base md:text-lg" }, "Drag to Transform")),
                    h("div", { className: "relative w-full h-[300px] sm:h-[400px] md:h-[600px] overflow-hidden rounded-xl sm:rounded-2xl select-none touch-none cursor-ew-resize bg-slate-900 shadow-2xl", ...createSliderHandlers(patioSliderPosition, setPatioSliderPosition) },
                        h("img", { src: "assets/img/epoxy-demo/sliders/epoxy-slider-2a.webp", alt: "Finished Patio - After", className: "absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none", draggable: false }),
                        h("div", { className: "absolute top-4 right-4 backdrop-blur-md bg-slate-950/60 bg-gradient-to-br from-slate-900/80 to-slate-950/80 text-[#0EA5E9] px-4 py-2 text-sm font-bold rounded-lg z-10 pointer-events-none shadow-2xl shadow-[#0EA5E9]/20" }, "AFTER"),
                        h("div", { className: "absolute inset-0 overflow-hidden", style: { clipPath: `inset(0 ${100 - patioSliderPosition}% 0 0)` } },
                            h("img", { src: "assets/img/epoxy-demo/sliders/epoxy-slider-2b.webp", alt: "Stained Concrete Patio - Before", className: "w-full h-full object-cover object-center pointer-events-none select-none", draggable: false })),
                        h("div", { className: "absolute top-4 left-4 backdrop-blur-md bg-slate-950/60 bg-gradient-to-br from-slate-900/80 to-slate-950/80 text-slate-400 px-4 py-2 text-sm font-bold rounded-lg z-10 pointer-events-none shadow-2xl" }, "BEFORE"),
                        h("div", { className: "absolute top-0 bottom-0 z-10 pointer-events-none", style: { left: `${patioSliderPosition}%`, transform: 'translateX(-50%)' } },
                            h("div", { className: "absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-1 bg-gradient-to-b from-[#0EA5E9] via-[#0EA5E9] to-[#0C4A6E] shadow-2xl shadow-[#0EA5E9]/50" }),
                            h("div", { className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-slate-950 rounded-full shadow-2xl flex items-center justify-center border-2 border-[#0EA5E9]" },
                                h(GripVertical, { className: "w-6 h-6 text-[#0EA5E9]" })))))),
            h("section", { className: "py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8" },
                h("div", { className: "max-w-5xl mx-auto" },
                    h(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 }, className: "text-center mb-8 sm:mb-12" },
                        h("h2", { className: "text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-[#0EA5E9] to-white mb-2 sm:mb-4 tracking-tighter px-2" }, "Industrial-Grade Multi-Step Chemistry vs. Generic Franchise Poly.")),
                    h("div", { className: "backdrop-blur-md bg-gradient-to-br from-slate-900/80 via-slate-950/80 to-black/80 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl border border-slate-800/50" },
                        h("div", { className: "grid grid-cols-3 gap-2 sm:gap-4 p-3 sm:p-4 md:p-6 text-xs sm:text-sm md:text-base" },
                            h("div", { className: "font-bold text-slate-300" }, "Feature"),
                            h("div", { className: "font-bold text-slate-500 text-center" }, "Franchise"),
                            h("div", { className: "font-bold text-[#0EA5E9] text-center" }, "[Your Company]")),
                        [
                            { feature: 'Warranty', franchise: 'Limited/Voided', company: 'LIFETIME (In Writing)' },
                            { feature: 'Maintenance', franchise: 'Hard to Sweep', company: 'Easy to Clean & Pristine' },
                            { feature: 'Local Service', franchise: 'Call Centers', company: 'Owner-Operator ([Your Name])' }
                        ].map((row, index) => (h(motion.div, { key: row.feature, initial: { opacity: 0, x: -20 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: index * 0.1 }, className: "grid grid-cols-3 gap-2 sm:gap-4 p-3 sm:p-4 md:p-6 border-t border-slate-800/30 last:border-b-0 text-xs sm:text-sm md:text-base" },
                            h("div", { className: "text-slate-300 font-medium" }, row.feature),
                            h("div", { className: "flex items-center justify-center gap-1 sm:gap-2 text-slate-500" },
                                h(X, { className: "w-4 h-4 sm:w-5 sm:h-5 opacity-50 flex-shrink-0" }),
                                h("span", { className: "break-words" }, row.franchise)),
                            h("div", { className: "flex items-center justify-center gap-1 sm:gap-2 text-[#0EA5E9]" },
                                h(Check, { className: "w-4 h-4 sm:w-5 sm:h-5 text-[#0EA5E9] drop-shadow-[0_0_8px_rgba(0,255,0,0.6)] flex-shrink-0" }),
                                h("span", { className: "font-semibold break-words" }, row.company)))))))),
            h("section", { className: "py-12 md:py-16 px-4 sm:px-6 lg:px-8" },
                h("div", { className: "max-w-6xl mx-auto" },
                    h(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 }, className: "text-center mb-12" },
                        h("h2", { className: "text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-[#0EA5E9] to-white mb-4 tracking-tighter" }, "We Don't Rush. We Engineer.")),
                    h("div", { className: "relative" },
                        h("div", { className: "hidden md:block absolute top-12 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#0EA5E9]/50 to-transparent shadow-[0_0_20px_rgba(0,255,0,0.5)]" }),
                        h("div", { className: "grid grid-cols-2 md:grid-cols-5 gap-4 sm:gap-6 relative" }, [
                            { title: 'Diamond Grind Prep', desc: 'Surface Preparation', icon: Disc },
                            { title: 'Moisture Vapor Testing', desc: 'Local Humidity Check', icon: Droplet },
                            { title: "Deep-Bond Moisture Barrier Primer", desc: 'Prevents Peeling & Delamination', icon: Layers },
                            { title: 'Metallic/Flake Art Coat', desc: 'Design Layer', icon: Shield },
                            { title: 'High-Gloss Polyaspartic Topcoat', desc: 'UV-Stable Finish', icon: Check }
                        ].map((step, index) => {
                            const Icon = step.icon;
                            return (h(motion.div, { key: step.title, initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: index * 0.1 }, className: "text-center relative" },
                                h("div", { className: "relative z-10 bg-gradient-to-br from-slate-950 to-black rounded-full w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto mb-2 sm:mb-4 flex items-center justify-center border-2 border-[#0EA5E9] shadow-2xl shadow-[#0EA5E9]/30" },
                                    h(motion.div, { animate: {
                                            scale: [1, 1.1, 1],
                                            opacity: [0.8, 1, 0.8]
                                        }, transition: {
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: "easeInOut"
                                        } },
                                        h(Icon, { className: "w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-[#0EA5E9] drop-shadow-[0_0_12px_rgba(0,255,0,0.8)]" }))),
                                h("div", { className: "text-white font-semibold text-sm sm:text-base md:text-lg lg:text-xl mb-1 tracking-tighter" }, step.title),
                                h("div", { className: "text-slate-400 text-xs sm:text-sm" }, step.desc)));
                        }))))),
            h("section", { className: "py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8" },
                h("div", { className: "max-w-7xl mx-auto" },
                    h(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 }, className: "text-center mb-8 sm:mb-12" },
                        h("h2", { className: "text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-[#0EA5E9] to-white mb-2 sm:mb-4 tracking-tighter" }, "Recent Projects."),
                        h("p", { className: "text-slate-500 text-xs sm:text-sm text-center mt-2" }, "[Your Project Photos Here]")),
                    h("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-12" }, [
                        { tag: 'Garage Floor with Flake Finish', image: 'assets/img/epoxy-demo/projects/epoxy-project-garage-floor.webp' },
                        { tag: 'Commercial Epoxy Installation', image: 'assets/img/epoxy-demo/projects/epoxy-project-commercial-installation.webp' },
                        { tag: 'Outdoor Patio Flake System', image: 'assets/img/epoxy-demo/projects/epoxy-project-outdoor-patio.webp' },
                        { tag: 'Living Room Epoxy Finish', image: 'assets/img/epoxy-demo/projects/epoxy-project-living-room.webp' },
                        { tag: 'Kitchen Epoxy Flooring', image: 'assets/img/epoxy-demo/projects/epoxy-project-kitchen.webp' },
                        { tag: 'Pool Deck Finish', image: 'assets/img/epoxy-demo/projects/epoxy-project-pool.webp', cropTop: true }
                    ].map((project, index) => (h(motion.div, { key: index, initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: index * 0.1 }, className: "relative aspect-square rounded-lg sm:rounded-xl overflow-hidden shadow-lg" },
                        h("img", { src: project.image, alt: project.tag, className: `w-full h-full ${project.cropTop ? 'object-cover object-top' : 'object-contain'} bg-slate-900` }),
                        h("div", { className: "absolute bottom-0 left-0 right-0 p-2 sm:p-3" },
                            h("div", { className: "backdrop-blur-md bg-gradient-to-br from-slate-950/90 to-black/90 px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg shadow-xl" },
                                h("span", { className: "text-[#0EA5E9] font-semibold text-xs sm:text-sm leading-tight block" }, project.tag))))))),
                    h("div", { className: "flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-6 lg:gap-8" },
                        h("div", { className: "flex items-center gap-2 sm:gap-3 backdrop-blur-md bg-white/5 rounded-lg sm:rounded-xl px-3 py-2 sm:px-4 sm:py-3 shadow-2xl" },
                            h(Star, { className: "w-5 h-5 sm:w-6 sm:h-6 text-[#0EA5E9] fill-[#0EA5E9] drop-shadow-[0_0_8px_rgba(0,255,0,0.6)] flex-shrink-0" }),
                            h("div", null,
                                h("p", { className: "text-xs sm:text-sm font-medium text-slate-400 uppercase tracking-wider" }, "5.0 Stars"),
                                h("p", { className: "text-xs text-slate-500" }, "HomeAdvisor"))),
                        h("div", { className: "flex items-center gap-2 sm:gap-3 backdrop-blur-md bg-white/5 rounded-lg sm:rounded-xl px-3 py-2 sm:px-4 sm:py-3 shadow-2xl" },
                            h(Shield, { className: "w-5 h-5 sm:w-6 sm:h-6 text-[#0EA5E9] drop-shadow-[0_0_8px_rgba(0,255,0,0.6)] flex-shrink-0" }),
                            h("p", { className: "text-xs sm:text-sm font-medium text-slate-400 uppercase tracking-wider" }, "Licensed & Insured")),
                        h("div", { className: "flex items-center gap-2 sm:gap-3 backdrop-blur-md bg-white/5 rounded-lg sm:rounded-xl px-3 py-2 sm:px-4 sm:py-3 shadow-2xl" },
                            h(Heart, { className: "w-5 h-5 sm:w-6 sm:h-6 text-[#0EA5E9] fill-[#0EA5E9] drop-shadow-[0_0_8px_rgba(0,255,0,0.6)] flex-shrink-0" }),
                            h("div", null,
                                h("p", { className: "text-xs sm:text-sm font-medium text-slate-400 uppercase tracking-wider" }, "Artisan Owner-Operator"),
                                h("p", { className: "text-xs text-[#0EA5E9]" }, "[Owner Name]"))),
                        h("div", { className: "flex items-center gap-2 sm:gap-3 backdrop-blur-md bg-white/5 rounded-lg sm:rounded-xl px-3 py-2 sm:px-4 sm:py-3 shadow-2xl" },
                            h(Check, { className: "w-5 h-5 sm:w-6 sm:h-6 text-[#10B981] drop-shadow-[0_0_8px_rgba(16,185,129,0.6)] flex-shrink-0" }),
                            h("p", { className: "text-xs sm:text-sm font-medium text-slate-400 uppercase tracking-wider" }, "[Your Certification]"))))),
            h("section", { className: "py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8" },
                h("div", { className: "max-w-7xl mx-auto" },
                    h(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 }, className: "text-center mb-8 sm:mb-12" },
                        h("h2", { className: "text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-[#0EA5E9] to-white mb-2 sm:mb-4 tracking-tighter" }, "Outdoor & Living Spaces")),
                    h("div", { className: "grid md:grid-cols-3 gap-6 sm:gap-8" },
                        h(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 }, className: "backdrop-blur-md bg-gradient-to-br from-white/5 via-white/5 to-transparent rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-800/50" },
                            h("h3", { className: "text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-[#0EA5E9] to-white mb-4 tracking-tighter" }, "Knockdown Pool Decks"),
                            h("p", { className: "text-slate-400 text-sm sm:text-base" }, "Slip-resistant, textured, cool underfoot. Perfect for local pools.")),
                        h(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6, delay: 0.1 }, className: "backdrop-blur-md bg-gradient-to-br from-white/5 via-white/5 to-transparent rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-800/50" },
                            h("h3", { className: "text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-[#0EA5E9] to-white mb-4 tracking-tighter" }, "Artisan Overlays"),
                            h("p", { className: "text-slate-400 text-sm sm:text-base" }, "Custom-tailored surfacing for the discerning homeowner. We bridge the gap between industrial strength and interior-design elegance, giving your patios and interior floors a unique, monolithic character.")),
                        h(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6, delay: 0.2 }, className: "backdrop-blur-md bg-gradient-to-br from-white/5 via-white/5 to-transparent rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-800/50" },
                            h("h3", { className: "text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-[#0EA5E9] to-white mb-4 tracking-tighter" }, "Garage Transformations"),
                            h("p", { className: "text-slate-400 text-sm sm:text-base" }, "From classic granite aesthetics to high-contrast modern blends. We engineer multi-layered flake systems that withstand hot-tire pickup and chemical spills while maintaining a flawless gallery finish. Turn your garage into the highlight of your home."))))),
            h("footer", { className: "py-12 sm:py-16 px-4 sm:px-6 lg:px-8 backdrop-blur-md bg-gradient-to-br from-[#0F172A]/80 to-black/80 border-t border-slate-800/50" },
                h("div", { className: "max-w-7xl mx-auto" },
                    h("div", { className: "mb-8 sm:mb-12" },
                        h("h3", { className: "text-xl sm:text-2xl font-bold text-[#0EA5E9] mb-4 sm:mb-6 tracking-tighter" }, "Serving [Your Region]"),
                        h("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" },
                            h(Link, { href: "#", className: "text-sm sm:text-base text-slate-400 hover:text-[#0EA5E9] transition-all" }, "[City 1] Epoxy Flooring"),
                            h(Link, { href: "#", className: "text-sm sm:text-base text-slate-400 hover:text-[#0EA5E9] transition-all" }, "[City 2] Garage Coatings"),
                            h(Link, { href: "#", className: "text-sm sm:text-base text-slate-400 hover:text-[#0EA5E9] transition-all" }, "[City 3] Luxury Finishes"),
                            h(Link, { href: "#", className: "text-sm sm:text-base text-slate-400 hover:text-[#0EA5E9] transition-all" }, "[City 4] Concrete Repair"),
                            h(Link, { href: "#", className: "text-sm sm:text-base text-slate-400 hover:text-[#0EA5E9] transition-all" }, "[City 5] Epoxy Flooring"),
                            h(Link, { href: "#", className: "text-sm sm:text-base text-slate-400 hover:text-[#0EA5E9] transition-all" }, "[City 6] Pool Decks"),
                            h(Link, { href: "#", className: "text-sm sm:text-base text-slate-400 hover:text-[#0EA5E9] transition-all" }, "[City 7] Cool Deck Systems"),
                            h(Link, { href: "#", className: "text-sm sm:text-base text-slate-400 hover:text-[#0EA5E9] transition-all" }, "[City 8] Garage Coatings"))),
                    h("div", { className: "border-t border-slate-800/50 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-4" },
                        h("div", { className: "text-slate-400 text-sm" },
                            h("p", { className: "font-semibold text-white mb-2" }, "[Your Company]"),
                            h("p", { className: "mb-1" },
                                h("a", { href: "tel:0000000000", className: "hover:text-[#0EA5E9] transition-colors" }, "[YOUR PHONE]"),
                                ' • ',
                                h("a", { href: "mailto:[your@email.com]", className: "hover:text-[#0EA5E9] transition-colors" }, "[your@email.com]")),
                            h("p", { className: "mb-2" }, "[Your City]"),
                            h("p", { className: "text-xs mb-2" }, "[Your Service Areas]"),
                            h("a", { href: "[Your Google Business Profile]", target: "_blank", rel: "noopener noreferrer", className: "text-[#0EA5E9] hover:underline text-xs inline-block" }, "View on Google Maps \u2192")),
                        h("div", { className: "text-slate-500 text-sm flex flex-col items-start md:items-end gap-2 text-left md:text-right" },
                            h("p", null,
                                "\u00A9 ",
                                new Date().getFullYear(),
                                " [Your Company]. All rights reserved."),
                            h("p", { className: "text-slate-600 text-xs" },
                                "Built by ",
                                h("a", { href: "https://tempostudio.design", target: "_blank", rel: "noopener noreferrer", className: "text-[#0EA5E9] hover:underline" }, "Tempo Studio"),
                                " \u2014 ",
                                h("a", { href: "#visualizer", className: "text-[#0EA5E9] hover:underline" }, "Want this for your business?"))))))))));
}

render();
