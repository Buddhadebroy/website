/* themes/vulomail-astra-child/assets/js/vendor/lenis.min.js */
(function(){var e=`1.3.26`;function t(e,t,n){return Math.max(e,Math.min(t,n))}function n(e,t,n){return(1-n)*e+n*t}function r(e,t,r,i){return n(e,t,1-Math.exp(-r*i))}function i(e,t){return(e%t+t)%t}var a=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(e){if(!this.isRunning)return;let n=!1;if(this.duration&&this.easing){this.currentTime+=e;let r=t(0,this.currentTime/this.duration,1);n=r>=1;let i=n?1:this.easing(r);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=r(this.value,this.to,this.lerp*60,e),Math.round(this.value)===Math.round(this.to)&&(this.value=this.to,n=!0)):(this.value=this.to,n=!0);n&&this.stop(),this.onUpdate?.(this.value,n)}stop(){this.isRunning=!1}fromTo(e,t,{lerp:n,duration:r,easing:i,onStart:a,onUpdate:o}){this.from=this.value=e,this.to=t,this.lerp=n,this.duration=r,this.easing=i,this.currentTime=0,this.isRunning=!0,a?.(),this.onUpdate=o}};function o(e,t){let n;return function(...r){clearTimeout(n),n=setTimeout(()=>{n=void 0,e.apply(this,r)},t)}}var s=class{width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(e,t,{autoResize:n=!0,debounce:r=250}={}){this.wrapper=e,this.content=t,n&&(this.debouncedResize=o(this.resize,r),this.wrapper instanceof Window?window.addEventListener(`resize`,this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener(`resize`,this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},c=class{events={};emit(e,...t){let n=this.events[e]||[];for(let e=0,r=n.length;e<r;e++)n[e]?.(...t)}on(e,t){return this.events[e]?this.events[e].push(t):this.events[e]=[t],()=>{this.events[e]=this.events[e]?.filter(e=>t!==e)}}off(e,t){this.events[e]=this.events[e]?.filter(e=>t!==e)}destroy(){this.events={}}};let l={passive:!1};function u(e,t){return e===1?16.666666666666668:e===2?t:1}var d=class{touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new c;constructor(e,t={wheelMultiplier:1,touchMultiplier:1}){this.element=e,this.options=t,window.addEventListener(`resize`,this.onWindowResize),this.onWindowResize(),this.element.addEventListener(`wheel`,this.onWheel,l),this.element.addEventListener(`touchstart`,this.onTouchStart,l),this.element.addEventListener(`touchmove`,this.onTouchMove,l),this.element.addEventListener(`touchend`,this.onTouchEnd,l)}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener(`resize`,this.onWindowResize),this.element.removeEventListener(`wheel`,this.onWheel,l),this.element.removeEventListener(`touchstart`,this.onTouchStart,l),this.element.removeEventListener(`touchmove`,this.onTouchMove,l),this.element.removeEventListener(`touchend`,this.onTouchEnd,l)}onTouchStart=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit(`scroll`,{deltaX:0,deltaY:0,event:e})};onTouchMove=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e,r=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:r,y:i},this.emitter.emit(`scroll`,{deltaX:r,deltaY:i,event:e})};onTouchEnd=e=>{this.emitter.emit(`scroll`,{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:e})};onWheel=e=>{let{deltaX:t,deltaY:n,deltaMode:r}=e,i=u(r,this.window.width),a=u(r,this.window.height);t*=i,n*=a,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit(`scroll`,{deltaX:t,deltaY:n,event:e})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}};let f=e=>Math.min(1,1.001-2**(-10*e));var p=class{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;reducedMotionMediaQuery=window.matchMedia(`(prefers-reduced-motion: reduce)`);isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new a;emitter=new c;dimensions;virtualScroll;constructor({wrapper:t=window,content:n=document.documentElement,eventsTarget:r=t,smoothWheel:i=!0,syncTouch:a=!1,syncTouchLerp:o=.075,touchInertiaExponent:c=1.7,duration:l,easing:u,lerp:p=.1,infinite:m=!1,orientation:h=`vertical`,gestureOrientation:g=h===`horizontal`?`both`:`vertical`,touchMultiplier:_=1,wheelMultiplier:v=1,autoResize:y=!0,prevent:b,virtualScroll:x,overscroll:S=!0,autoRaf:C=!1,anchors:w=!1,autoToggle:T=!1,allowNestedScroll:E=!1,__experimental__naiveDimensions:D=!1,naiveDimensions:O=D,stopInertiaOnNavigate:k=!1,respectReducedMotion:A=!0}={}){window.lenisVersion=e,window.lenis||(window.lenis={}),window.lenis.version=e,h===`horizontal`&&(window.lenis.horizontal=!0),a===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l==`number`&&typeof u!=`function`?u=f:typeof u==`function`&&typeof l!=`number`&&(l=1),this.options={wrapper:t,content:n,eventsTarget:r,smoothWheel:i,syncTouch:a,syncTouchLerp:o,touchInertiaExponent:c,duration:l,easing:u,lerp:p,infinite:m,gestureOrientation:g,orientation:h,touchMultiplier:_,wheelMultiplier:v,autoResize:y,prevent:b,virtualScroll:x,overscroll:S,autoRaf:C,anchors:w,autoToggle:T,allowNestedScroll:E,naiveDimensions:O,stopInertiaOnNavigate:k,respectReducedMotion:A},this.dimensions=new s(t,n,{autoResize:y}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.addEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener(`click`,this.onClick),this.options.wrapper.addEventListener(`pointerdown`,this.onPointerDown),this.virtualScroll=new d(r,{touchMultiplier:_,wheelMultiplier:v}),this.virtualScroll.on(`scroll`,this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener(`transitionend`,this.onTransitionEnd)),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.removeEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener(`pointerdown`,this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener(`click`,this.onClick),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling===`smooth`||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent(`scrollend`,{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?`overflow-x`:`overflow-y`;return getComputedStyle(this.rootElement)[e]}checkOverflow(){[`hidden`,`clip`].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes(`overflow`)&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:`instant`}):this.options.wrapper.scrollTo({top:e,behavior:`instant`})}onClick=e=>{let t=e.composedPath().filter(e=>e instanceof HTMLAnchorElement&&e.href).map(e=>new URL(e.href)),n=new URL(window.location.href);if(this.options.anchors){let e=t.find(e=>n.host===e.host&&n.pathname===e.pathname&&e.hash);if(e){let t=typeof this.options.anchors==`object`&&this.options.anchors?this.options.anchors:void 0,n=decodeURIComponent(e.hash);this.scrollTo(n,t);return}}if(this.options.stopInertiaOnNavigate&&t.some(e=>n.host===e.host&&n.pathname!==e.pathname)){this.reset();return}};onPointerDown=e=>{e.button===1&&this.reset()};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;let i=r[0],a=r[r.length-1],o=Math.hypot(n.clientX-i.left,n.clientY-i.top)<=40,s=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=40;return o||s}onVirtualScroll=e=>{if(typeof this.options.virtualScroll==`function`&&this.options.virtualScroll(e)===!1)return;let{deltaX:t,deltaY:n,event:r}=e;if(this.emitter.emit(`virtual-scroll`,{deltaX:t,deltaY:n,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let i=r.type.includes(`touch`),a=r.type.includes(`wheel`);if(i&&this.isIos&&(r.type===`touchstart`&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type===`touchend`&&(this._isDraggingSelection=!1);return}this.isTouching=r.type===`touchstart`||r.type===`touchmove`;let o=t===0&&n===0;if(this.options.syncTouch&&i&&r.type===`touchstart`&&o&&!this.isStopped&&!this.isLocked){this.reset();return}let s=this.options.gestureOrientation===`vertical`&&n===0||this.options.gestureOrientation===`horizontal`&&t===0;if(o||s)return;let c=r.composedPath();c=c.slice(0,c.indexOf(this.rootElement));let l=this.options.prevent,u=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`;if(c.find(e=>e instanceof HTMLElement&&(typeof l==`function`&&l?.(e)||e.hasAttribute?.(`data-lenis-prevent`)||u===`vertical`&&e.hasAttribute?.(`data-lenis-prevent-vertical`)||u===`horizontal`&&e.hasAttribute?.(`data-lenis-prevent-horizontal`)||i&&e.hasAttribute?.(`data-lenis-prevent-touch`)||a&&e.hasAttribute?.(`data-lenis-prevent-wheel`)||this.options.allowNestedScroll&&this.hasNestedScroll(e,{deltaX:t,deltaY:n}))))return;if(this.isStopped||this.isLocked){r.cancelable&&r.preventDefault();return}if(!(this.options.syncTouch&&i||this.options.smoothWheel&&a)){this.isScrolling=`native`,this.animate.stop(),r.lenisStopPropagation=!0;return}let d=n;this.options.gestureOrientation===`both`?d=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation===`horizontal`&&(d=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&n>0||this.animatedScroll===this.limit&&n<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let f=i&&this.options.syncTouch,p=i&&r.type===`touchend`;p&&(d=Math.sign(d)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+d,{programmatic:!1,...f?{lerp:p?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit(`scroll`,this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling===`native`){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling=`native`),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}};reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty(`overflow`);return}this.internalStart()}}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty(`overflow`,`clip`);return}this.internalStop()}}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}raf=e=>{let t=e-(this.time||e);this.time=e,this.animate.advance(t*.001),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))};scrollTo(e,{offset:n=0,immediate:r=!1,lock:i=!1,programmatic:a=!0,lerp:o=a?this.options.lerp:void 0,duration:s=a?this.options.duration:void 0,easing:c=a?this.options.easing:void 0,onStart:l,onComplete:u,force:d=!1,userData:p}={}){if(this.prefersReducedMotion&&(a?r=!0:(o=1,s=void 0,c=void 0)),(this.isStopped||this.isLocked)&&!d)return;let m=e,h=n;if(typeof m==`string`&&[`top`,`left`,`start`,`#`].includes(m))m=0;else if(typeof m==`string`&&[`bottom`,`right`,`end`].includes(m))m=this.limit;else{let e=null;if(typeof m==`string`?(e=m.startsWith(`#`)?document.getElementById(m.slice(1)):document.querySelector(m),e||(m===`#top`?m=0:console.warn(`Lenis: Target not found`,m))):m instanceof HTMLElement&&m?.nodeType&&(e=m),e){if(this.options.wrapper!==window){let e=this.rootElement.getBoundingClientRect();h-=this.isHorizontal?e.left:e.top}let t=e.getBoundingClientRect(),n=getComputedStyle(e),r=this.isHorizontal?Number.parseFloat(n.scrollMarginLeft):Number.parseFloat(n.scrollMarginTop),i=getComputedStyle(this.rootElement),a=this.isHorizontal?Number.parseFloat(i.scrollPaddingLeft):Number.parseFloat(i.scrollPaddingTop);m=(this.isHorizontal?t.left:t.top)+this.animatedScroll-(Number.isNaN(r)?0:r)-(Number.isNaN(a)?0:a)}}if(typeof m==`number`){if(m+=h,this.options.infinite){if(a){this.targetScroll=this.animatedScroll=this.scroll;let e=m-this.animatedScroll;e>this.limit/2?m-=this.limit:e<-this.limit/2&&(m+=this.limit)}}else m=t(0,m,this.limit);if(m===this.targetScroll){l?.(this),u?.(this);return}if(this.userData=p??{},r){this.animatedScroll=this.targetScroll=m,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}a||(this.targetScroll=m),typeof s==`number`&&typeof c!=`function`?c=f:typeof c==`function`&&typeof s!=`number`&&(s=1),this.animate.fromTo(this.animatedScroll,m,{duration:s,easing:c,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling=`smooth`,l?.(this)},onUpdate:(e,t)=>{this.isScrolling=`smooth`,this.lastVelocity=this.velocity,this.velocity=e-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=e,this.setScroll(this.scroll),a&&(this.targetScroll=e),t||this.emit(),t&&(this.reset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}hasNestedScroll(e,{deltaX:t,deltaY:n}){let r=Date.now();e._lenis||={};let i=e._lenis,a,o,s,c,l,u,d,f,p,m;if(r-(i.time??0)>2e3){i.time=Date.now();let t=window.getComputedStyle(e);if(i.computedStyle=t,a=[`auto`,`overlay`,`scroll`].includes(t.overflowX),o=[`auto`,`overlay`,`scroll`].includes(t.overflowY),l=[`auto`].includes(t.overscrollBehaviorX),u=[`auto`].includes(t.overscrollBehaviorY),i.hasOverflowX=a,i.hasOverflowY=o,!(a||o))return!1;d=e.scrollWidth,f=e.scrollHeight,p=e.clientWidth,m=e.clientHeight,s=d>p,c=f>m,i.isScrollableX=s,i.isScrollableY=c,i.scrollWidth=d,i.scrollHeight=f,i.clientWidth=p,i.clientHeight=m,i.hasOverscrollBehaviorX=l,i.hasOverscrollBehaviorY=u}else s=i.isScrollableX,c=i.isScrollableY,a=i.hasOverflowX,o=i.hasOverflowY,d=i.scrollWidth,f=i.scrollHeight,p=i.clientWidth,m=i.clientHeight,l=i.hasOverscrollBehaviorX,u=i.hasOverscrollBehaviorY;if(!(a&&s||o&&c))return!1;let h=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`,g,_,v,y,b,x;if(h===`horizontal`)g=Math.round(e.scrollLeft),_=d-p,v=t,y=a,b=s,x=l;else if(h===`vertical`)g=Math.round(e.scrollTop),_=f-m,v=n,y=o,b=c,x=u;else return!1;return!x&&(g>=_||g<=0)?!0:(v>0?g<_:g>0)&&y&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?`x`:`y`]}get isHorizontal(){return this.options.orientation===`horizontal`}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?i(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling===`smooth`}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e=`lenis`;return this.options.autoToggle&&(e+=` lenis-autoToggle`),this.isStopped&&(e+=` lenis-stopped`),this.isLocked&&(e+=` lenis-locked`),this.isScrolling&&(e+=` lenis-scrolling`),this.isScrolling===`smooth`&&(e+=` lenis-smooth`),e}updateClassName(){this.cleanUpClassName(),this.className.split(` `).forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e===`lenis`||e.startsWith(`lenis-`))&&this.rootElement.classList.remove(e)}};globalThis.Lenis=p,globalThis.Lenis.prototype=p.prototype})();
;
/* themes/vulomail-astra-child/assets/js/vm-effects.js */
/*!
 * VuloMail theme effects. Re-implements the original site's Motion (Framer Motion) primitives with the same
 * numbers: Reveal, Stagger, SplitWords, Parallax, Magnetic, Tilt, CountUp, ScrollProgress, the header's
 * scroll behaviour and Lenis smooth scrolling. Values are taken from src/components/motion.tsx & header.tsx.
 *
 * Kadence blocks opt in with classes (Advanced → Additional CSS class):
 *   vm-rv            reveal on scroll (0.9s, y 28px, blur 8px, -60px margin)
 *   vm-rv-now        …on load instead of on scroll
 *   vm-rv-d12        delay 0.12s (any number = hundredths of a second)
 *   vm-rv-y10        distance 10px
 *   vm-stagger       on a Row Layout: its columns with vm-st rise in one after another (0.08s apart)
 *   vm-split         split a heading into words that rise in (0.06s apart)
 *   vm-split-15-30   delays (hundredths) for the 2nd, 3rd … line/em of the heading
 *   vm-tilt          3D tilt toward the pointer (max 6°; vm-tilt-3 for 3°)
 *   vm-magnetic      leans toward the pointer (Kadence buttons with vm-btn get it automatically)
 *   vm-countup       on a <span data-to="18" data-prefix="$">: counts up when seen (1.6s)
 */
(function () {
	'use strict';

	var doc = document.documentElement;
	doc.classList.add('vm-js');
	var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	var EASE = [0.22, 1, 0.36, 1];
	var EASE_CSS = 'cubic-bezier(0.22, 1, 0.36, 1)';

	/* ---------------------------------------------------------------- tiny animation kit */

	function bezier(p1x, p1y, p2x, p2y) {
		function a(a1, a2) { return 1 - 3 * a2 + 3 * a1; }
		function b(a1, a2) { return 3 * a2 - 6 * a1; }
		function c(a1) { return 3 * a1; }
		function calc(t, a1, a2) { return ((a(a1, a2) * t + b(a1, a2)) * t + c(a1)) * t; }
		function slope(t, a1, a2) { return 3 * a(a1, a2) * t * t + 2 * b(a1, a2) * t + c(a1); }
		return function (x) {
			if (x <= 0) return 0;
			if (x >= 1) return 1;
			var t = x;
			for (var i = 0; i < 8; i++) {
				var s = slope(t, p1x, p2x);
				if (Math.abs(s) < 1e-6) break;
				t -= (calc(t, p1x, p2x) - x) / s;
			}
			var lo = 0, hi = 1;
			for (var k = 0; k < 20 && Math.abs(calc(t, p1x, p2x) - x) > 1e-7; k++) {
				if (calc(t, p1x, p2x) < x) lo = t; else hi = t;
				t = (lo + hi) / 2;
			}
			return calc(t, p1y, p2y);
		};
	}
	var ease = bezier(EASE[0], EASE[1], EASE[2], EASE[3]);

	/** Tween 0→1 over `duration` s after `delay` s, calling step(eased). */
	function tween(duration, delay, step, done, easing) {
		var fn = easing || ease;
		var start = null;
		function frame(now) {
			if (start === null) start = now + delay * 1000;
			var t = Math.min(1, Math.max(0, (now - start) / (duration * 1000)));
			if (now >= start) step(fn(t));
			if (t < 1) requestAnimationFrame(frame); else if (done) done();
		}
		requestAnimationFrame(frame);
	}

	/** Damped spring that follows a target, like Motion's useSpring(stiffness, damping, mass). */
	function Spring(value, stiffness, damping, mass, onUpdate) {
		this.v = value; this.target = value; this.vel = 0;
		this.k = stiffness; this.c = damping; this.m = mass || 1;
		this.cb = onUpdate; this.running = false;
	}
	Spring.prototype.set = function (target) {
		this.target = target;
		if (!this.running) { this.running = true; this.last = null; loop.add(this); }
	};
	Spring.prototype.jump = function (v) { this.v = this.target = v; this.vel = 0; this.cb(v); };
	Spring.prototype.tick = function (now) {
		if (this.last === null) { this.last = now; return true; }
		var dt = Math.min(0.064, (now - this.last) / 1000);
		this.last = now;
		var steps = Math.ceil(dt / 0.002), h = dt / steps;
		for (var i = 0; i < steps; i++) {
			var f = -this.k * (this.v - this.target) - this.c * this.vel;
			this.vel += (f / this.m) * h;
			this.v += this.vel * h;
		}
		var rest = Math.abs(this.vel) < 0.05 && Math.abs(this.v - this.target) < 0.005;
		if (rest) { this.v = this.target; this.vel = 0; }
		this.cb(this.v);
		if (rest) { this.running = false; return false; }
		return true;
	};
	var loop = {
		items: [], on: false,
		add: function (s) { if (this.items.indexOf(s) < 0) this.items.push(s); if (!this.on) { this.on = true; requestAnimationFrame(this.run); } },
		run: function (now) {
			loop.items = loop.items.filter(function (s) { return s.tick(now); });
			if (loop.items.length) requestAnimationFrame(loop.run); else loop.on = false;
		}
	};

	/** Untransformed page offset (what Motion's useScroll measures). */
	function pageTop(el) {
		var y = 0;
		while (el) { y += el.offsetTop; el = el.offsetParent; }
		return y;
	}

	var scrollFns = [];
	function onScroll(fn) { scrollFns.push(fn); fn(window.scrollY); }
	var ticking = false;
	function runScroll() { ticking = false; var y = window.scrollY; for (var i = 0; i < scrollFns.length; i++) scrollFns[i](y); }
	window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(runScroll); } }, { passive: true });
	window.addEventListener('resize', function () { requestAnimationFrame(runScroll); });

	function inView(el, cb, margin, once) {
		if (!('IntersectionObserver' in window)) { cb(true); return; }
		var io = new IntersectionObserver(function (entries) {
			entries.forEach(function (e) {
				if (e.isIntersecting) { cb(true); if (once !== false) io.disconnect(); }
				else if (once === false) cb(false);
			});
		}, { rootMargin: margin || '0px', threshold: 0 });
		io.observe(el);
	}

	function num(cls, prefix, el) {
		var m = (el.className.baseVal !== undefined ? el.className.baseVal : el.className).match(new RegExp('(?:^|\\s)' + prefix + '(-?\\d+)(?:\\s|$)'));
		return m ? parseInt(m[1], 10) : null;
	}

	window.vmFx = { tween: tween, Spring: Spring, ease: ease, bezier: bezier, inView: inView, onScroll: onScroll, pageTop: pageTop, reduce: reduce, EASE_CSS: EASE_CSS };

	/* ---------------------------------------------------------------- Reveal (vm-rv, data-vm-reveal) */

	function reveal(el, delay, y, duration, immediate) {
		if (reduce) { el.classList.add('vm-rv-ready', 'vm-in'); return; }
		el.style.setProperty('--vm-rv-y', y + 'px');
		el.style.setProperty('--vm-rv-blur', (el.dataset.blur || 8) + 'px');
		el.classList.add('vm-rv-ready');
		function show() {
			el.style.transition = 'opacity ' + duration + 's ' + EASE_CSS + ' ' + delay + 's, transform ' + duration + 's ' + EASE_CSS + ' ' + delay + 's, filter ' + duration + 's ' + EASE_CSS + ' ' + delay + 's';
			el.classList.add('vm-in');
		}
		if (immediate) requestAnimationFrame(function () { requestAnimationFrame(show); });
		else inView(el, show, '-60px');
	}
	document.querySelectorAll('.vm-rv').forEach(function (el) {
		var d = num(el.className, 'vm-rv-d', el), y = num(el.className, 'vm-rv-y', el);
		reveal(el, d ? d / 100 : 0, y === null ? 28 : y, 0.9, el.classList.contains('vm-rv-now'));
	});
	document.querySelectorAll('[data-vm-reveal]').forEach(function (el) {
		reveal(el, parseFloat(el.dataset.delay || 0), el.dataset.y ? parseFloat(el.dataset.y) : 28, 0.9, el.hasAttribute('data-now'));
	});

	/* ---------------------------------------------------------------- Stagger (vm-stagger > vm-st, data-vm-stagger > data-vm-st) */

	function stagger(container, items, gap) {
		items.forEach(function (it) {
			it.style.setProperty('--vm-rv-y', '24px');
			it.style.setProperty('--vm-rv-blur', '6px');
			it.classList.add('vm-rv-ready'); if (reduce) it.classList.add('vm-in');
		});
		if (reduce) return;
		inView(container, function () {
			items.forEach(function (it, i) {
				var d = i * gap;
				it.style.transition = 'opacity .8s ' + EASE_CSS + ' ' + d + 's, transform .8s ' + EASE_CSS + ' ' + d + 's, filter .8s ' + EASE_CSS + ' ' + d + 's';
				it.classList.add('vm-in');
			});
		}, '-60px');
	}
	document.querySelectorAll('.vm-stagger').forEach(function (c) {
		stagger(c, Array.prototype.slice.call(c.querySelectorAll('.vm-st')).filter(function (x) { return x.closest('.vm-stagger') === c; }), 0.08);
	});
	document.querySelectorAll('[data-vm-stagger]').forEach(function (c) {
		stagger(c, Array.prototype.slice.call(c.querySelectorAll('[data-vm-st]')).filter(function (x) { return x.closest('[data-vm-stagger]') === c; }), parseFloat(c.dataset.vmStagger || 0.08));
	});

	/* ---------------------------------------------------------------- SplitWords (vm-split) */

	function splitText(text, delay, out) {
		var words = text.trim().split(/\s+/).filter(Boolean);
		var outer = document.createElement('span');
		outer.setAttribute('aria-label', text.trim());
		words.forEach(function (w, i) {
			var wrap = document.createElement('span');
			wrap.setAttribute('aria-hidden', 'true');
			wrap.className = 'vm-word';
			var inner = document.createElement('span');
			inner.className = 'vm-word-in';
			// Same nodes React renders ({w}{"\u00a0"} → "w", <!-- -->, NBSP): the comment keeps the trailing space measurable.
			inner.appendChild(document.createTextNode(w));
			if (i < words.length - 1) { inner.appendChild(document.createComment('')); inner.appendChild(document.createTextNode('\u00a0')); }
			inner.style.transitionDelay = (delay + i * 0.06) + 's';
			wrap.appendChild(inner);
			outer.appendChild(wrap);
		});
		out.appendChild(outer);
	}
	document.querySelectorAll('.vm-split').forEach(function (h) {
		var seq = (h.className.match(/vm-split-([\d-]+)/) || [0, ''])[1].split('-').filter(Boolean).map(function (n) { return parseInt(n, 10) / 100; });
		seq.unshift(0);
		var seg = 0;
		var nodes = Array.prototype.slice.call(h.childNodes);
		var frag = document.createDocumentFragment();
		nodes.forEach(function (n) {
			if (n.nodeType === 3) {
				var t = n.textContent;
				if (t.trim()) {
					if (/^\s/.test(t)) frag.appendChild(document.createTextNode(' '));
					splitText(t, seq[Math.min(seg, seq.length - 1)], frag);
					if (/\s$/.test(t)) frag.appendChild(document.createTextNode(' '));
					seg++;
				} else if (t.length) frag.appendChild(document.createTextNode(' '));
			} else if (n.nodeName === 'BR') {
				frag.appendChild(n);
			} else {
				var d = seq[Math.min(seg, seq.length - 1)];
				var text = n.textContent;
				n.textContent = '';
				splitText(text, d, n);
				if (n.classList && n.classList.contains('vm-draw')) {
					n.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 300 20" class="vm-draw-svg" aria-hidden="true"><path d="M2 14 C 80 4, 200 4, 298 12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path></svg>');
				}
				frag.appendChild(n);
				seg++;
			}
		});
		h.textContent = '';
		h.appendChild(frag);
		h.classList.add('vm-split-ready');
		if (reduce) { h.classList.add('vm-in'); return; }
		requestAnimationFrame(function () { requestAnimationFrame(function () { h.classList.add('vm-in'); }); });
	});

	/* ---------------------------------------------------------------- data-vm-enter (one-off entrance on load) */

	document.querySelectorAll('[data-vm-enter]').forEach(function (el) {
		var o;
		try { o = JSON.parse(el.getAttribute('data-vm-enter')); } catch (e) { return; }
		function tf(s) { return 'translateY(' + (s.y || 0) + 'px)' + (s.rotate !== undefined ? ' rotate(' + s.rotate + 'deg)' : '') + (s.scale !== undefined ? ' scale(' + s.scale + ')' : ''); }
		if (reduce) { el.style.opacity = o.to.opacity; el.style.transform = tf(o.to); return; }
		// Final state goes inline first; the animation only fills backwards, so nothing is left on the element afterwards.
		el.style.opacity = o.to.opacity;
		el.style.transform = tf(o.to);
		el.animate([{ opacity: o.from.opacity, transform: tf(o.from) }, { opacity: o.to.opacity, transform: tf(o.to) }], { duration: o.duration * 1000, delay: (o.delay || 0) * 1000, easing: EASE_CSS, fill: 'backwards' });
	});

	/* ---------------------------------------------------------------- Parallax (data-vm-parallax="speed", data-vm-rotate) */

	document.querySelectorAll('[data-vm-parallax]').forEach(function (el) {
		if (reduce) return;
		var speed = parseFloat(el.dataset.vmParallax) || 0.2;
		var rot = parseFloat(el.dataset.vmRotate || 0);
		var range = 300 * speed;
		var y = 0, r = 0;
		function apply() { el.style.transform = 'translateY(' + y + 'px)' + (rot ? ' rotate(' + r + 'deg)' : ''); }
		var spring = new Spring(0, 120, 30, 0.4, function (v) { y = v; apply(); });
		var first = true;
		onScroll(function (sy) {
			var top = pageTop(el), h = el.offsetHeight, vh = window.innerHeight;
			var p = Math.min(1, Math.max(0, (sy + vh - top) / (vh + h)));
			var target = range + (-range - range) * p;
			r = -rot + 2 * rot * p;
			if (first) { first = false; spring.jump(target); } else { spring.set(target); apply(); }
		});
	});

	/* ---------------------------------------------------------------- Magnetic (vm-btn primary/ghost/light, vm-magnetic, data-vm-magnetic) */

	document.querySelectorAll('.vm-btn-primary, .vm-btn-ghost, .vm-btn-light, .vm-magnetic, [data-vm-magnetic]').forEach(function (el) {
		var strength = parseFloat(el.dataset.vmMagnetic || 0.25);
		var x = 0, y = 0;
		function apply() { el.style.translate = (Math.abs(x) < 0.01 && Math.abs(y) < 0.01) ? '' : x + 'px ' + y + 'px'; }
		var sx = new Spring(0, 220, 16, 0.3, function (v) { x = v; apply(); });
		var syy = new Spring(0, 220, 16, 0.3, function (v) { y = v; apply(); });
		el.addEventListener('pointermove', function (e) {
			if (reduce || e.pointerType !== 'mouse') return;
			var r = el.getBoundingClientRect();
			sx.set((e.clientX - r.left - r.width / 2) * strength);
			syy.set((e.clientY - r.top - r.height / 2) * strength);
		});
		el.addEventListener('pointerleave', function () { sx.set(0); syy.set(0); });
	});

	/* ---------------------------------------------------------------- Tilt (vm-tilt, data-vm-tilt="max") */

	document.querySelectorAll('.vm-tilt, [data-vm-tilt]').forEach(function (el) {
		var max = parseFloat(el.dataset.vmTilt || num(el.className, 'vm-tilt-', el) || 6);
		el.classList.add('vm-tilt-ready');
		var glow = document.createElement('div');
		glow.className = 'vm-tilt-glow';
		glow.setAttribute('aria-hidden', 'true');
		el.appendChild(glow);
		var rx = 0, ry = 0, px = 0.5, py = 0.5;
		function apply() {
			el.style.transform = (Math.abs(rx) < 0.001 && Math.abs(ry) < 0.001) ? '' : 'perspective(900px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
			glow.style.background = 'radial-gradient(420px circle at ' + px * 100 + '% ' + py * 100 + '%, color-mix(in srgb, var(--surface) 75%, transparent), transparent 45%)';
		}
		var sX = new Spring(0, 200, 20, 1, function (v) { rx = v; apply(); });
		var sY = new Spring(0, 200, 20, 1, function (v) { ry = v; apply(); });
		apply();
		el.addEventListener('pointermove', function (e) {
			if (e.pointerType !== 'mouse') return;
			var r = el.getBoundingClientRect();
			px = (e.clientX - r.left) / r.width; py = (e.clientY - r.top) / r.height;
			if (!reduce) { sX.set(max + (-2 * max) * py); sY.set(-max + 2 * max * px); }
			apply();
		});
		el.addEventListener('pointerleave', function () { px = 0.5; py = 0.5; sX.set(0); sY.set(0); apply(); });
	});

	/* ---------------------------------------------------------------- CountUp */

	document.querySelectorAll('.vm-countup[data-to]').forEach(function (el) {
		var to = parseFloat(el.dataset.to), prefix = el.dataset.prefix || '', suffix = el.dataset.suffix || '';
		el.textContent = prefix + '0' + suffix;
		inView(el, function () {
			if (reduce) { el.textContent = prefix + to + suffix; return; }
			tween(1.6, 0, function (t) { el.textContent = prefix + Math.round(to * t) + suffix; });
		});
	});

	/* ---------------------------------------------------------------- Scroll progress bar */

	var bar = document.querySelector('.vm-progress');
	if (bar) {
		var sp = new Spring(0, 140, 30, 1, function (v) { bar.style.transform = 'scaleX(' + v + ')'; });
		var firstP = true;
		onScroll(function (y) {
			var max = Math.max(1, doc.scrollHeight - window.innerHeight);
			var p = Math.min(1, Math.max(0, y / max));
			if (firstP) { firstP = false; sp.jump(p); } else sp.set(p);
		});
	}

	/* ---------------------------------------------------------------- Header: scrolled state + hide on scroll down */

	var header = document.querySelector('.vm-header');
	var hideHeader = !!(window.vmConfig || {}).hideHeader; // Customize → VuloMail; off by default, so the header always stays
	if (header) {
		var prev = window.scrollY;
		header.style.transition = 'transform .45s ' + EASE_CSS;
		onScroll(function (y) {
			var open = document.body.classList.contains('vm-menu-open') || !!header.querySelector('[data-vm-dropdown].is-open');
			header.classList.toggle('vm-scrolled', y > 24);
			var hide = hideHeader && y > 320 && y > prev && !open;
			// -110px like the original, plus the WordPress admin bar when it is shown, so nothing peeks out.
			header.style.transform = hide ? 'translateY(calc(-110px - var(--wp-admin--admin-bar--height, 0px)))' : '';
			prev = y;
		});
	}

	/* ---------------------------------------------------------------- position: sticky needs ancestors without overflow: hidden */

	function unclip(el) {
		var p = el.parentElement;
		while (p && p !== document.body && p !== doc) {
			var cs = getComputedStyle(p);
			if (cs.overflowX === 'hidden' || cs.overflowY === 'hidden') { p.style.overflow = 'clip'; }
			p = p.parentElement;
		}
	}
	document.querySelectorAll('[data-vm-pipeline], [data-vm-track], .vm-pipeline, .vm-principles, .vm-sticky').forEach(unclip);

	/* ---------------------------------------------------------------- Lenis smooth scroll */

	var cfg = window.vmConfig || {};
	if (cfg.smooth && !reduce && window.Lenis && !doc.classList.contains('vm-editor')) {
		var lenis = new window.Lenis({ lerp: 0.11, wheelMultiplier: 0.95, anchors: true });
		window.vmLenis = lenis;
		requestAnimationFrame(function raf(t) { lenis.raf(t); requestAnimationFrame(raf); });
	}
})();

;
/* themes/vulomail-astra-child/assets/js/vm-site.js */
/*!
 * VuloMail theme: interactive parts (menus, live log, scroll stories, demos, explorers).
 * Mirrors src/components/{header,home,interactive,visuals}.tsx of the original site, with the same timings.
 */

(function () {
	'use strict';
	var fx = window.vmFx;
	if (!fx) return;
	var EASE = fx.EASE_CSS, reduce = fx.reduce, Spring = fx.Spring;
	function $(s, c) { return (c || document).querySelector(s); }
	function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
	function animate(el, frames, opts) { return el.animate(frames, Object.assign({ fill: 'forwards', easing: EASE }, opts)); }
	/** Value of a design token (Customize → VuloMail → Design tokens). */
	function tok(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
	// Ticks pause while the tab is hidden: animations don't run there, so nodes waiting for onfinish would pile up.
	function ticker(len, ms, fn) { if (reduce) return; var i = 0; setInterval(function () { if (document.hidden) return; i = (i + 1) % len; fn(i); }, ms); }

	/* ================================================================ header dropdowns */

	$$('[data-vm-nav]').forEach(function (nav) {
		var drops = $$('[data-vm-dropdown]', nav);
		function close(d) {
			if (!d.classList.contains('is-open')) return;
			d.classList.remove('is-open');
			var btn = $('button', d), panel = $('.vm-dropdown', d), chev = $('.lucide-chevron-down', d);
			btn.setAttribute('aria-expanded', 'false');
			chev.classList.remove('vm:rotate-180');
			// Each open/close replaces the previous animation: a finished close (fill: forwards) left in place kept
			// the panel at opacity 0 and blurred the next time it opened.
			if (panel._vmAnim) panel._vmAnim.cancel();
			var a = panel._vmAnim = animate(panel, [{ opacity: 1, transform: 'translateY(0) scale(1)', filter: 'blur(0px)' }, { opacity: 0, transform: 'translateY(6px) scale(0.98)', filter: 'blur(4px)' }], { duration: 300 });
			a.onfinish = function () { if (!d.classList.contains('is-open')) { panel.hidden = true; } a.cancel(); };
		}
		function open(d) {
			drops.forEach(function (o) { if (o !== d) close(o); });
			if (d.classList.contains('is-open')) return;
			d.classList.add('is-open');
			var btn = $('button', d), panel = $('.vm-dropdown', d), chev = $('.lucide-chevron-down', d);
			btn.setAttribute('aria-expanded', 'true');
			chev.classList.add('vm:rotate-180');
			panel.hidden = false;
			if (panel._vmAnim) panel._vmAnim.cancel();
			panel._vmAnim = animate(panel, [{ opacity: 0, transform: 'translateY(10px) scale(0.97)', filter: 'blur(6px)' }, { opacity: 1, transform: 'translateY(0) scale(1)', filter: 'blur(0px)' }], { duration: 300, fill: 'none' });
		}
		drops.forEach(function (d) {
			d.addEventListener('mouseenter', function () { open(d); });
			$('button', d).addEventListener('click', function () { d.classList.contains('is-open') ? close(d) : open(d); });
		});
		$$('[data-vm-plain]', nav).forEach(function (a) { a.addEventListener('mouseenter', function () { drops.forEach(close); }); });
		nav.addEventListener('mouseleave', function () { drops.forEach(close); });
		document.addEventListener('keydown', function (e) { if (e.key === 'Escape') drops.forEach(close); });
	});

	/* ================================================================ mobile menu (circle reveal from the button) */
	const accessibleText = document.createElement('span');
accessibleText.className = 'screen-reader-text';
accessibleText.textContent = originalText;

const animatedText = document.createElement('span');
animatedText.setAttribute('aria-hidden', 'true');

// Append your animated word elements to animatedText.

// Replace the original heading content.
heading.replaceChildren(accessibleText, animatedText);
	var toggle = $('[data-vm-menu-toggle]'), menu = $('[data-vm-mobile-menu]');
	if (toggle && menu) {
		// The full-screen menu lives directly in <body>: never inside the header (blur / transform would trap it).
		document.body.appendChild(menu);
		// The phone menu's button is a copy of the header button, so editing one in Kadence edits both.
		var hb = document.querySelector('.vm-header .vm-btn-header');
		if (hb && !menu.querySelector('.vm-btn-mobile')) {
			var copy = hb.cloneNode(true);
			copy.classList.add('vm-btn-mobile');
			var wrap = document.createElement('div');
			wrap.setAttribute('data-vm-mm', 'rise');
			wrap.appendChild(copy);
			menu.querySelector('.vm\\:space-y-8').appendChild(wrap);
		}
		var openM = false, items = $$('[data-vm-mm]', menu);
		var circle0 = 'circle(0% at calc(100% - 44px) 44px)', circle1 = 'circle(150% at calc(100% - 44px) 44px)';
		toggle.addEventListener('click', function () {
			openM = !openM;
			toggle.setAttribute('aria-expanded', String(openM));
			toggle.setAttribute('aria-label', openM ? 'Close menu' : 'Open menu');
			document.body.classList.toggle('vm-menu-open', openM);
			document.documentElement.style.overflow = openM ? 'hidden' : '';
			var show = $(openM ? '.vm-menu-close' : '.vm-menu-open', toggle), hide = $(openM ? '.vm-menu-open' : '.vm-menu-close', toggle);
			animate(hide, [{ transform: 'rotate(0)', opacity: 1 }, { transform: 'rotate(90deg)', opacity: 0 }], { duration: 200 }).onfinish = function () {
				hide.hidden = true; show.hidden = false;
				animate(show, [{ transform: 'rotate(-90deg)', opacity: 0 }, { transform: 'rotate(0)', opacity: 1 }], { duration: 200 });
			};
			if (openM) {
				menu.hidden = false;
				animate(menu, [{ clipPath: circle0 }, { clipPath: circle1 }], { duration: 600 });
				items.forEach(function (it, i) {
					var d = 150 + i * 40;
					if (it.dataset.vmMm === 'fade') animate(it, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: d, fill: 'both' });
					else animate(it, [{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: d, fill: 'both' });
				});
			} else {
				animate(menu, [{ clipPath: circle1 }, { clipPath: circle0 }], { duration: 600 }).onfinish = function () { if (!openM) menu.hidden = true; };
			}
		});
	}

	/* ================================================================ Live delivery log (new entry every 2.4 s) */

	$$('[data-vm-livelog]').forEach(function (box) {
		var rows = parseInt(box.dataset.vmLivelog, 10) || 4;
		var ul = $('ul', box), tpl = $('template', box);
		var feed = $$('li', tpl.content);
		var tick = 0;
		ticker(1000, 2400, function () {
			// Drop rows left over from a fade-out that never finished (e.g. a background tab).
			$$('li', ul).forEach(function (li, i) { if (i >= rows || li.style.position === 'absolute') li.remove(); });
			tick++;
			var lis = $$('li', ul);
			var before = lis.map(function (li) { return li.offsetTop; });
			var last = lis[lis.length - 1];
			var fresh = feed[((tick % feed.length) + feed.length) % feed.length].cloneNode(true);
			ul.insertBefore(fresh, ul.firstChild);
			if (lis.length >= rows && last) {
				var top = before[before.length - 1];
				last.style.position = 'absolute';
				last.style.top = top + 'px';
				last.style.left = '0';
				last.style.right = '0';
				animate(last, [{ opacity: 1 }, { opacity: 0 }], { duration: 200 }).onfinish = function () { last.remove(); };
			}
			lis.forEach(function (li, i) {
				if (li === last && lis.length >= rows) return;
				var dy = before[i] - li.offsetTop;
				if (dy) animate(li, [{ transform: 'translateY(' + dy + 'px)' }, { transform: 'none' }], { duration: 600 });
			});
			animate(fresh, [{ opacity: 0, transform: 'translateY(-16px)', backgroundColor: tok('--log-highlight') }, { opacity: 1, transform: 'none', backgroundColor: 'transparent' }], { duration: 600 });
		});
	});

	/* ================================================================ Hero visual layers (pointer + scroll depth) */

	var layers = $$('[data-vm-layer]');
	if (layers.length && !reduce) {
		var mx = 0, my = 0, sy = 0;
		var small = window.matchMedia('(max-width: 639px)');
		function apply() {
			layers.forEach(function (l) {
				var d = parseFloat(l.dataset.vmLayer);
				var scr = Math.min(1, Math.max(0, sy / 800)) * -d * (small.matches ? 30 : 160);
				l.style.transform = 'translateX(' + mx * d * 30 + 'px) translateY(' + (my * d * 30 + scr) + 'px)';
			});
		}
		var sX = new Spring(0, 60, 18, 1, function (v) { mx = v; apply(); });
		var sY = new Spring(0, 60, 18, 1, function (v) { my = v; apply(); });
		window.addEventListener('pointermove', function (e) { sX.set(e.clientX / window.innerWidth - 0.5); sY.set(e.clientY / window.innerHeight - 0.5); });
		fx.onScroll(function (y) { sy = y; apply(); });
	}

	/* ================================================================ Pipeline story (sticky, 5 steps) */

	$$('[data-vm-pipeline], .vm-pipeline.kb-row-layout-wrap').forEach(function (sec) {
		var steps = $$('[data-vm-step], .vm-pipe-step', sec), bars = $$('[data-vm-bar]', sec), env = $('[data-vm-envelope]', sec);
		var nodes = {};
		$$('[data-vm-node]', sec).forEach(function (n) { nodes[n.dataset.vmNode] = n; });
		var tpl = $('[data-vm-logentry-tpl]', sec);
		if (!tpl || !env || !steps.length) return;
		steps.forEach(function (st, i) { if (i) st.hidden = true; });
		var entry = tpl.content.firstElementChild.cloneNode(true);
		entry.hidden = true;
		var n = steps.length, active = 0, shown = 0, busy = false;
				var ringVar = { idle: 'var(--line)', on: 'var(--ink)', fail: 'var(--red)', ok: 'var(--green)' };
		var bg = { idle: 'var(--surface)', on: 'var(--surface)', fail: 'var(--red-soft)', ok: 'var(--green-soft)' };
		var nodeSprings = {};
		Object.keys(nodes).forEach(function (k) {
			var el = nodes[k], st = { y: 0, o: 0.55 };
			function ap() { el.style.transform = st.y ? 'translateY(' + st.y + 'px)' : ''; el.style.opacity = st.o; }
			nodeSprings[k] = { y: new Spring(0, 260, 20, 1, function (v) { st.y = v; ap(); }), o: new Spring(0.55, 260, 20, 1, function (v) { st.o = v; ap(); }), state: 'idle' };
		});
		function pill(el, on) {
			if (on && el.hidden) { el.hidden = false; new Spring(0, 500, 25, 1, function (v) { el.style.transform = 'scale(' + v + ')'; }).set(1); }
			else if (!on && !el.hidden) { var s = new Spring(1, 500, 25, 1, function (v) { el.style.transform = 'scale(' + Math.max(0, v) + ')'; if (v < 0.02) el.hidden = true; }); s.set(0); }
		}
		function setNode(k, state) {
			var ns = nodeSprings[k], el = nodes[k];
			if (ns.state === state) return;
			ns.state = state;
			el.style.borderColor = ringVar[state];
			el.style.backgroundColor = bg[state];
			ns.y.set(state === 'idle' ? 0 : -2);
			ns.o.set(state === 'idle' ? 0.55 : 1);
			pill($('.vm-node-fail', el), state === 'fail');
			pill($('.vm-node-ok', el), state === 'ok');
		}
		function render() {
			setNode('wp', 'on');
			setNode('vm', active >= 1 ? 'on' : 'idle');
			setNode('primary', active >= 2 ? (active >= 3 ? 'fail' : 'on') : 'idle');
			setNode('backup', active >= 3 ? 'ok' : 'idle');
			bars.forEach(function (b, i) { var on = i <= active; if (b.dataset.on !== String(on)) { b.dataset.on = String(on); animate(b, [{ transform: getComputedStyle(b).transform }, { transform: 'scaleX(' + (on ? 1 : 0) + ')' }], { duration: 500 }); } });
			var wantEntry = active >= 4;
			if (wantEntry && entry.hidden) {
				tpl.previousElementSibling.appendChild(entry);
				entry.hidden = false;
				var h = entry.scrollHeight;
				animate(entry, [{ opacity: 0, transform: 'translateY(20px)', height: '0px' }, { opacity: 1, transform: 'none', height: h + 'px' }], { duration: 500 }).onfinish = function () { entry.style.height = 'auto'; entry.style.opacity = 1; entry.getAnimations().forEach(function (a) { a.cancel(); }); };
			} else if (!wantEntry && !entry.hidden && !entry.dataset.closing) {
				entry.dataset.closing = '1';
				animate(entry, [{ opacity: 1, height: entry.offsetHeight + 'px' }, { opacity: 0, height: '0px' }], { duration: 500 }).onfinish = function () { delete entry.dataset.closing; if (active < 4) { entry.hidden = true; entry.getAnimations().forEach(function (a) { a.cancel(); }); entry.remove(); } };
			}
			swap();
		}
		function swap() {
			if (busy || shown === active) return;
			busy = true;
			var out = steps[shown];
			animate(out, [{ opacity: 1, transform: 'none', filter: 'blur(0px)' }, { opacity: 0, transform: 'translateY(-20px)', filter: 'blur(6px)' }], { duration: 500 }).onfinish = function () {
				out.hidden = true; out.getAnimations().forEach(function (a) { a.cancel(); });
				shown = active;
				var inn = steps[shown];
				inn.hidden = false;
				animate(inn, [{ opacity: 0, transform: 'translateY(30px)', filter: 'blur(8px)' }, { opacity: 1, transform: 'none', filter: 'blur(0px)' }], { duration: 500 }).onfinish = function () { busy = false; inn.getAnimations().forEach(function (a) { a.cancel(); }); swap(); };
			};
		}
		var stops = [0, 0.2, 0.4, 0.6, 0.8, 1], tops = [0, 20, 40, 62, 84, 92];
		var envSpring = new Spring(0, 120, 30, 1, function (p) {
			var i = 0; while (i < stops.length - 2 && p > stops[i + 1]) i++;
			var t = (p - stops[i]) / (stops[i + 1] - stops[i]);
			t = Math.min(1, Math.max(0, t));
			env.style.top = (tops[i] + (tops[i + 1] - tops[i]) * t) + '%';
		});
		var first = true;
		fx.onScroll(function (y) {
			var top = fx.pageTop(sec), h = sec.offsetHeight, vh = window.innerHeight;
			var p = Math.min(1, Math.max(0, (y - top) / Math.max(1, h - vh)));
			var a = Math.min(n - 1, Math.floor(p * n));
			if (first) { first = false; envSpring.jump(p); } else envSpring.set(p);
			if (a !== active) { active = a; }
			render();
		});
	});

	/* ================================================================ Principles track (sticky, horizontal) */

	$$('[data-vm-track], .vm-principles.kb-row-layout-wrap').forEach(function (sec) {
		var row = $('[data-vm-track-x], .vm-track-x > .kt-row-column-wrap', sec);
		if (!row) return;
		var s = new Spring(0, 90, 24, 1, function (v) { row.style.transform = v ? 'translateX(' + v + '%)' : ''; });
		var first = true;
		fx.onScroll(function (y) {
			var top = fx.pageTop(sec), h = sec.offsetHeight, vh = window.innerHeight;
			var p = Math.min(1, Math.max(0, (y - top) / Math.max(1, h - vh)));
			if (reduce) return;
			if (first) { first = false; s.jump(-62 * p); } else s.set(-62 * p);
		});
	});

	/* ================================================================ Footer wordmark (scroll-linked) */

	$$('[data-vm-wordmark]').forEach(function (p) {
		var footer = p.closest('footer') || p.parentElement;
		fx.onScroll(function (y) {
			var top = fx.pageTop(footer), h = footer.offsetHeight, vh = window.innerHeight;
			var t = Math.min(1, Math.max(0, (y + vh - top) / Math.max(1, h)));
			var o = t < 0.6 ? (t / 0.6) * 0.4 : 0.4 + ((t - 0.6) / 0.4) * 0.6;
			p.style.transform = 'translateX(' + (-18 + 18 * t) + '%)';
			p.style.opacity = o;
		});
	});

	/* ================================================================ Bento demos */

	$$('[data-vm-failover]').forEach(function (box) {
		var cells = $$('[data-vm-fo]', box);
		function paint(tick) {
			cells.forEach(function (c, i) {
				var state = i < tick ? 'fail' : i === tick ? 'ok' : 'idle';
				c.style.transition = 'background-color .4s, border-color .4s, transform .4s';
				c.style.backgroundColor = state === 'fail' ? 'var(--red-soft)' : state === 'ok' ? 'var(--green-soft)' : 'var(--surface)';
				c.style.borderColor = state === 'fail' ? 'var(--red)' : state === 'ok' ? 'var(--green)' : 'var(--line)';
				c.style.transform = 'translateY(' + (state === 'ok' ? -4 : 0) + 'px)';
				$('span', c).textContent = state === 'fail' ? 'failed' : state === 'ok' ? 'delivered' : 'standby';
			});
		}
		ticker(3, 1600, paint);
	});

	$$('[data-vm-diag]').forEach(function (ul) {
		fx.inView(ul, function () {
			$$('[data-vm-diag-i]', ul).forEach(function (li, i) {
				animate(li, [{ opacity: 0, transform: 'translateX(-12px)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: 150 + i * 180 });
			});
		}, '-80px');
	});

	$$('[data-vm-secret]').forEach(function (box) {
		var label = $('[data-vm-secret-label]', box), out = $('[data-vm-secret-text]', box);
		var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz0123456789•';
		var id = null;
		function run(hover) {
			label.textContent = hover ? 'What the browser sees' : 'What the database holds';
			var target = hover ? '••••••••word' : 'vm1:Qm9nYXNzZWNyZXQ…';
			var frame = 0;
			clearInterval(id);
			id = setInterval(function () {
				frame++;
				out.textContent = target.split('').map(function (c, i) { return i < frame / 1.5 ? c : chars[Math.floor(Math.random() * chars.length)]; }).join('');
				if (frame / 1.5 > target.length) clearInterval(id);
			}, 28);
		}
		run(false);
		box.addEventListener('mouseenter', function () { run(true); });
		box.addEventListener('mouseleave', function () { run(false); });
	});

	/* Toggles: knob springs left↔right (stiffness 500, damping 30) */
	function bindToggle(btn, onChange) {
		var knob = $('.vm-knob', btn);
		var on = btn.getAttribute('aria-pressed') === 'true' || btn.getAttribute('aria-checked') === 'true';
		var onCls = btn.dataset.on || 'vm:bg-ink';
		var s = new Spring(on ? 24 : 4, 500, 30, 1, function (v) { knob.style.left = v + 'px'; });
		btn.addEventListener('click', function (e) {
			e.preventDefault();
			e.stopPropagation();
			on = !on;
			btn.setAttribute(btn.hasAttribute('aria-checked') ? 'aria-checked' : 'aria-pressed', String(on));
			btn.classList.toggle(onCls, on);
			btn.classList.toggle('vm:bg-line-strong', !on);
			s.set(on ? 24 : 4);
			if (onChange) onChange(on);
			btn.dispatchEvent(new CustomEvent('vm-toggle', { bubbles: true, detail: on }));
		});
	}
	window.vmBindToggle = bindToggle;
	$$('[data-vm-toggle]').forEach(function (b) { if (!b.dataset.vmBound) { b.dataset.vmBound = '1'; bindToggle(b); } });

	$$('[data-vm-sources]').forEach(function (box) {
		var list = JSON.parse(box.dataset.vmSources);
		ticker(list.length, 1400, function (i) {
			var old = box.firstElementChild;
			var fresh = document.createElement('span');
			fresh.textContent = list[i];
			box.appendChild(fresh);
			old.style.position = 'absolute';
			old.style.left = '0.75rem';
			animate(old, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-24px)', opacity: 0 }], { duration: 400 }).onfinish = function () { old.remove(); };
			animate(fresh, [{ transform: 'translateY(24px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 400 });
		});
	});

	/* ================================================================ Phone: messages pop in, then the typing dots loop */

	$$('[data-vm-phone]').forEach(function (ph) {
		var msgs = $$('[data-vm-msg]', ph), typing = $('[data-vm-typing]', ph);
		fx.inView(ph, function () {
			msgs.forEach(function (m, i) {
				var st = { o: 0, y: 20, s: 0.9 };
				function ap() { m.style.opacity = Math.max(0, Math.min(1, st.o)); m.style.transform = 'translateY(' + st.y + 'px) scale(' + st.s + ')'; }
				setTimeout(function () {
					new Spring(0, 260, 22, 1, function (v) { st.o = v; ap(); }).set(1);
					new Spring(20, 260, 22, 1, function (v) { st.y = v; ap(); }).set(0);
					new Spring(0.9, 260, 22, 1, function (v) { st.s = v; ap(); }).set(1);
				}, reduce ? 0 : (400 + i * 700));
			});
			if (typing && !reduce) {
				typing.animate([{ opacity: 0, offset: 0 }, { opacity: 1, offset: 0.2353 }, { opacity: 1, offset: 0.4706 }, { opacity: 0, offset: 0.7059 }, { opacity: 0, offset: 1 }],
					{ duration: 3400, delay: 400 + msgs.length * 700, iterations: Infinity, easing: 'ease-in-out' });
			}
		}, '-120px');
	});

	/* ================================================================ FAQ: question / answer pairs (instant open, like <details>) */

	document.querySelectorAll('.vm-faq-item').forEach(function (item) {
		var q = item.querySelector('.vm-faq-q');
		if (!q) return;
		q.setAttribute('role', 'button');
		q.setAttribute('tabindex', '0');
		q.setAttribute('aria-expanded', 'false');
		function toggle() {
			var open = !item.classList.contains('vm-open');
			item.classList.toggle('vm-open', open);
			q.setAttribute('aria-expanded', String(open));
		}
		q.addEventListener('click', toggle);
		q.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
	});


	/* ================================================================ segmented pill (moving ink background) */

	function segment(buttons, active, cls) {
		buttons.forEach(function (b) {
			var on = b === active;
			var bg = $('.vm-seg-bg', b);
			if (on && !bg) { bg = document.createElement('span'); bg.className = 'vm-seg-bg vm:absolute vm:inset-0 ' + (cls || 'vm:rounded-full vm:bg-ink'); b.insertBefore(bg, b.firstChild); }
			if (!on && bg) bg.remove();
			b.classList.toggle(b.closest('[data-vm-codetabs]') ? 'vm:text-white' : 'vm:text-paper', on);
			b.classList.toggle(b.closest('[data-vm-codetabs]') ? 'vm:text-white/45' : 'vm:text-ink-soft', !on);
		});
	}

	/* ================================================================ On this page (scroll spy) */

	$$('[data-vm-spy]').forEach(function (nav) {
		var links = $$('[data-vm-spy-link]', nav), bar = $('.vm-spy-bar', nav), cur = null;
		var sp = { y: new Spring(0, 400, 34, 1, function (v) { bar.style.top = v + 'px'; }), h: new Spring(0, 400, 34, 1, function (v) { bar.style.height = v + 'px'; }) };
		function set(id) {
			if (id === cur) return;
			cur = id;
			links.forEach(function (a) {
				var on = a.dataset.vmSpyLink === id;
				a.classList.toggle('vm:font-medium', on); a.classList.toggle('vm:text-ink', on);
				a.classList.toggle('vm:text-ink-mute', !on); a.classList.toggle('vm:hover:text-ink', !on);
				if (on) { var li = a.parentElement; sp.y.set(li.offsetTop); sp.h.set(li.offsetHeight); }
			});
		}
		var first = links[0] && links[0].parentElement;
		if (first) { sp.y.jump(first.offsetTop); sp.h.jump(first.offsetHeight); cur = links[0].dataset.vmSpyLink; }
		var io = new IntersectionObserver(function (entries) {
			var vis = entries.filter(function (e) { return e.isIntersecting; }).sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top; });
			if (vis[0]) set(vis[0].target.id);
		}, { rootMargin: '-35% 0px -55% 0px' });
		links.forEach(function (a) { var t = document.getElementById(a.dataset.vmSpyLink); if (t) io.observe(t); });
	});

	/* ================================================================ Failover simulator */

	$$('[data-vm-failsim]').forEach(function (box) {
		var icons = $('[data-vm-icons]', box).innerHTML.split('|');
		var chain = $('[data-vm-chain]', box), result = $('[data-vm-result]', box), status = $('[data-vm-status]', box), att = $('[data-vm-attempts]', box);
		function val(k) { return $('[data-vm-sim="' + k + '"]', box).getAttribute('aria-checked') === 'true'; }
		function render() {
			var p = val('primary'), has = val('has'), b = val('backup'), last = val('last');
			var steps = [{ name: 'Primary · Mailgun', ok: p }];
			if (!p && has) steps.push({ name: 'Backup · SMTP', ok: b });
			if (!p && (!has || !b) && last) steps.push({ name: 'WordPress default mailer', ok: true });
			var delivered = steps[steps.length - 1].ok;
			var st = !delivered ? 'Failed' : steps.length === 1 ? 'Sent' : 'Sent via backup';
			var tone = !delivered ? 'vm:bg-red-soft vm:text-red' : steps.length === 1 ? 'vm:bg-green-soft vm:text-green' : 'vm:bg-blue-soft vm:text-blue';
			chain.innerHTML = steps.map(function (s) {
				return '<div data-vm-chain-step><div class="vm:flex vm:justify-center vm:py-1.5 vm:text-ink-mute">' + icons[0] + '</div><div class="vm:flex vm:items-center vm:justify-between vm:rounded-2xl vm:border-2 vm:px-4 vm:py-3 ' + (s.ok ? 'vm:border-green vm:bg-green-soft' : 'vm:border-red vm:bg-red-soft') + '"><span class="vm:text-sm vm:font-medium">' + s.name + '</span><span class="vm-sim-dot vm:grid vm:h-6 vm:w-6 vm:place-items-center vm:rounded-full ' + (s.ok ? 'vm:bg-green' : 'vm:bg-red') + ' vm:text-white">' + (s.ok ? icons[1] : icons[2]) + '</span></div></div>';
			}).join('');
			$$('[data-vm-chain-step]', chain).forEach(function (el, i) {
				animate(el, [{ opacity: 0, transform: 'translateY(-10px)' }, { opacity: 1, transform: 'none' }], { duration: 400, delay: i * 450, fill: 'both' });
				var dot = $('.vm-sim-dot', el); dot.style.transform = 'scale(0)';
				setTimeout(function () { new Spring(0, 400, 10, 1, function (v) { dot.style.transform = 'scale(' + v + ')'; }).set(1); }, i * 450 + 300);
			});
			status.className = 'vm:rounded-full vm:px-2.5 vm:py-1 vm:text-xs vm:font-medium ' + tone;
			status.textContent = st;
			animate(result, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 400, delay: steps.length * 450, fill: 'both', easing: 'ease' });
			att.textContent = steps.length + (steps.length === 1 ? ' attempt' : ' attempts') + ' recorded on one row.' + (!delivered ? ' An “email failed” SMS alert would fire, at most once every 15 minutes.' : '');
		}
		box.addEventListener('vm-toggle', render);
	});

	/* ================================================================ Dashboard bars */

	$$('[data-vm-dash]').forEach(function (box) {
		var bars = $('[data-vm-bars]', box), btns = $$('[data-vm-days]', box), days = 7, seen = false;
		function seed(n) { var x = Math.sin(n * 9301 + 49297) * 233280; return x - Math.floor(x); }
		function draw() {
			var n = days === 7 ? 7 : days === 30 ? 15 : 18, h = '';
			for (var i = 0; i < n; i++) {
				var s = 0.35 + seed(i + days) * 0.6, f = seed(i * 3 + days) > 0.75 ? 0.05 + seed(i) * 0.08 : 0;
				h += '<div class="vm:flex vm:h-full vm:flex-1 vm:flex-col vm:justify-end vm:gap-0.5"><div class="vm:origin-bottom vm:rounded-sm vm:bg-red" style="height:' + f * 100 + '%;transform:scaleY(0)"></div><div class="vm:origin-bottom vm:rounded-t-md vm:bg-ink/85" style="height:' + s * 100 + '%;transform:scaleY(0)"></div></div>';
			}
			bars.innerHTML = h;
			if (seen) grow();
		}
		function grow() { $$('[data-vm-bars] > div', box).forEach(function (c, i) { $$('div', c).forEach(function (b) { animate(b, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 600, delay: i * 30, fill: 'both' }); }); }); }
		btns.forEach(function (b) { b.addEventListener('click', function () { days = +b.dataset.vmDays; btns.forEach(function (x) { x.classList.toggle('vm:bg-ink', x === b); x.classList.toggle('vm:text-paper', x === b); x.classList.toggle('vm:text-ink-soft', x !== b); }); draw(); }); });
		draw();
		fx.inView(box, function () { seen = true; grow(); }, '-80px');
	});

	/* ================================================================ Diagnostics list (replays every time it comes into view) */

	$$('[data-vm-diaglist]').forEach(function (box) {
		var vis = false;
		function play() { $$('li', box).forEach(function (li, i) { animate(li, [{ opacity: 0, transform: 'translateX(-10px)' }, { opacity: 1, transform: 'none' }], { duration: 400, delay: i * 80, fill: 'both' }); }); }
		function hide() { $$('li', box).forEach(function (li) { li.getAnimations().forEach(function (a) { a.cancel(); }); }); }
		fx.inView(box, function (on) { vis = on; if (on) play(); else hide(); }, '-100px', false);
		$('[data-vm-rerun]', box).addEventListener('click', function () { hide(); if (vis) play(); });
	});

	/* ================================================================ Key diagram (sequenced) */

	$$('[data-vm-keydiag]').forEach(function (box) {
		var el = function (k) { return $('[data-vm-k="' + k + '"]', box); };
		fx.inView(box, function () {
			animate(el(0), [{ opacity: 0, transform: 'translateX(-30px)' }, { opacity: 1, transform: 'none' }], { duration: 700, fill: 'both' });
			animate(el(1), [{ opacity: 0, transform: 'translateX(30px)' }, { opacity: 1, transform: 'none' }], { duration: 700, fill: 'both' });
			animate(el(2), [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 500, delay: 600, fill: 'both', easing: 'ease-out' });
			setTimeout(function () { var st = { o: 0, s: 0.8 }; function ap() { el(3).style.opacity = Math.min(1, st.o); el(3).style.transform = 'scale(' + st.s + ')'; } new Spring(0, 260, 20, 1, function (v) { st.o = v; ap(); }).set(1); new Spring(0.8, 260, 20, 1, function (v) { st.s = v; ap(); }).set(1); }, 900);
			animate(el(4), [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 500, delay: 1200, fill: 'both', easing: 'ease-out' });
			animate(el(5), [{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: 1500, fill: 'both' });
			animate(el(6), [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 1900, fill: 'both', easing: 'ease-out' });
		}, '-100px');
	});

	/* ================================================================ Provider explorer */

	$$('[data-vm-providers]').forEach(function (box) {
		var filter = 'all', q = '', btns = $$('[data-vm-filter]', box), cards = $$('[data-vm-cards] > button', box), empty = $('[data-vm-empty]', box), input = $('[data-vm-search]', box);
		function apply() {
			var n = 0;
			cards.forEach(function (c) {
				var k = c.dataset.kind;
				var ok = (filter === 'all' || (filter === 'smtp' ? (k === 'smtp' || k === 'preset') : k === filter)) && (!q || c.dataset.name.indexOf(q) >= 0);
				if (ok && c.hidden) { c.hidden = false; animate(c, [{ opacity: 0, transform: 'scale(0.94) translateY(20px)' }, { opacity: 1, transform: 'none' }], { duration: 450 }); }
				if (!ok) c.hidden = true;
				if (ok) n++;
			});
			empty.hidden = n > 0;
			$('span', empty).textContent = input.value;
		}
		btns.forEach(function (b) { b.addEventListener('click', function () { filter = b.dataset.vmFilter; segment(btns, b); apply(); }); });
		input.addEventListener('input', function () { q = input.value.trim().toLowerCase(); filter = 'all'; segment(btns, btns[0]); apply(); });
		cards.forEach(function (c) {
			c.addEventListener('click', function () {
				var open = c.getAttribute('aria-expanded') !== 'true';
				cards.forEach(function (o) { if (o !== c && o.getAttribute('aria-expanded') === 'true') toggleCard(o, false); });
				toggleCard(c, open);
			});
		});
		function toggleCard(c, open) {
			var more = $('.vm-prov-more', c);
			c.setAttribute('aria-expanded', String(open));
			$('.lucide-plus', c).classList.toggle('vm:rotate-45', open);
			$('.vm-prov-label', c).textContent = open ? 'Hide details' : 'Details';
			if (open) { more.hidden = false; var h = more.scrollHeight; animate(more, [{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], { duration: 400 }).onfinish = function () { more.getAnimations().forEach(function (a) { a.cancel(); }); }; }
			else { animate(more, [{ height: more.offsetHeight + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 400 }).onfinish = function () { more.hidden = true; more.getAnimations().forEach(function (a) { a.cancel(); }); }; }
		}
		cards.forEach(function (c) { c.addEventListener('mouseenter', function () { c.style.transition = 'transform .3s'; c.style.transform = 'translateY(-4px)'; }); c.addEventListener('mouseleave', function () { c.style.transform = ''; }); });
	});

	/* ================================================================ SMS alert explorer */

	$$('[data-vm-alerts]').forEach(function (box) {
		var data = JSON.parse(box.dataset.vmAlerts), groups = data.groups, enabled = data.enabled, edits = {};
		var gi = 0, sel = groups[0].alerts[0].id;
		var list = $('[data-vm-alert-list]', box), to = $('[data-vm-to]', box), tpl = $('[data-vm-tpl]', box), ph = $('[data-vm-ph]', box);
		var gbtns = $$('[data-vm-group]', box), lockHtml = $('[data-vm-lock]', box).innerHTML;
		function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
		function fill(t) { return t.replace(/\{(\w+)\}/g, function (m, k) { return data.samples[k] !== undefined ? data.samples[k] : m; }); }
		function segs(t) { var len = Array.from(t).length, basic = /^[\x20-\x7E\n\r]*$/.test(t), single = basic ? 160 : 70, multi = basic ? 153 : 67; return { len: len, basic: basic, count: len === 0 ? 0 : len <= single ? 1 : Math.ceil(len / multi) }; }
		function alert() { var g = groups[gi]; return g.alerts.filter(function (a) { return a.id === sel; })[0] || g.alerts[0]; }
		function drawList(anim) {
			var g = groups[gi];
			to.innerHTML = 'Sent to: <b class="vm:font-medium vm:text-ink-soft">' + esc(g.to) + '</b>' + (g.requires ? lockHtml.replace('Requires </span>', 'Requires ' + esc(g.requires) + '</span>') : '');
			list.innerHTML = g.alerts.map(function (a) {
				var on = !!enabled[a.id];
				return '<li><div role="button" tabindex="0" data-id="' + a.id + '" class="vm:flex vm:cursor-pointer vm:items-center vm:gap-4 vm:rounded-2xl vm:px-4 vm:py-3 vm:transition-colors ' + (a.id === sel ? 'vm:bg-paper' : 'vm:hover:bg-paper/60') + '"><span class="vm:min-w-0 vm:flex-1"><span class="vm:block vm:text-sm vm:font-medium">' + esc(a.label) + '</span><span class="vm:block vm:text-xs vm:text-ink-mute">' + esc(a.when) + '</span></span>' +
					'<button type="button" aria-label="Switch ' + esc(a.label) + ' ' + (on ? 'off' : 'on') + '" aria-pressed="' + on + '" data-vm-toggle data-on="vm:bg-green" class="vm:relative vm:h-6 vm:w-11 vm:shrink-0 vm:rounded-full vm:transition-colors vm:duration-300 ' + (on ? 'vm:bg-green' : 'vm:bg-line-strong') + '"><span class="vm-knob vm:absolute vm:top-1 vm:h-4 vm:w-4 vm:rounded-full vm:bg-white vm:shadow" style="left:' + (on ? 24 : 4) + 'px"></span></button></div></li>';
			}).join('');
			$$('[data-vm-toggle]', list).forEach(function (b) {
				var id = b.closest('[data-id]').dataset.id;
				bindToggle(b, function (on) { enabled[id] = on; sel = id; drawList(false); drawCard(); });
			});
			$$('[data-id]', list).forEach(function (r) {
				r.addEventListener('click', function () { sel = r.dataset.id; drawList(false); drawCard(); });
				r.addEventListener('keydown', function (e) { if (e.key === 'Enter') { sel = r.dataset.id; drawList(false); drawCard(); } });
			});
			if (anim) animate(list, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 300 });
		}
		var lastId = null;
		function drawCard() {
			var a = alert(), on = !!enabled[a.id], text = edits[a.id] !== undefined ? edits[a.id] : a.template;
			var st = $('[data-vm-state]', box);
			st.className = 'vm:rounded-full vm:px-2.5 vm:py-1 vm:text-xs vm:font-medium ' + (on ? 'vm:bg-green-soft vm:text-green' : 'vm:bg-paper-deep vm:text-ink-mute');
			st.textContent = on ? 'On' : 'Off by default';
			$('[data-vm-title]', box).textContent = a.label;
			if (document.activeElement !== tpl) tpl.value = text;
			ph.innerHTML = a.placeholders.map(function (p) { return '<button type="button" data-ph="' + p + '" class="vm:rounded-md vm:bg-blue-soft vm:px-2 vm:py-1 vm:font-mono vm:text-[0.7rem] vm:text-blue vm:transition-colors vm:hover:bg-blue vm:hover:text-white">{' + p + '}</button>'; }).join('');
			$$('[data-ph]', ph).forEach(function (b) { b.addEventListener('click', function () { edits[a.id] = (edits[a.id] !== undefined ? edits[a.id] : a.template) + ' {' + b.dataset.ph + '}'; tpl.value = edits[a.id]; animate(b, [{ transform: 'scale(0.92)' }, { transform: 'none' }], { duration: 200 }); drawCard(); }); });
			var prev = fill(text), s = segs(prev), pv = $('[data-vm-preview]', box);
			pv.innerHTML = prev ? esc(prev) : '<span class="vm:text-paper/40">Empty template uses the default.</span>';
			if (lastId !== a.id) { lastId = a.id; animate(pv, [{ opacity: 0, transform: 'translateY(8px) scale(0.98)' }, { opacity: 1, transform: 'none' }], { duration: 300 }); }
			$('[data-vm-chars]', box).textContent = s.len + ' chars · ' + (s.basic ? 'basic Latin' : 'Unicode');
			var sg = $('[data-vm-segs]', box), txt = s.count + (s.count === 1 ? ' segment' : ' segments');
			if (sg.textContent !== txt) { sg.textContent = txt; sg.style.display = 'inline-block'; animate(sg, [{ transform: 'scale(1.3)', color: tok('--red') }, { transform: 'scale(1)', color: tok('--ink-mute') }], { duration: 400 }); }
		}
		tpl.addEventListener('input', function () { edits[alert().id] = tpl.value; drawCard(); });
		gbtns.forEach(function (b, i) { b.addEventListener('click', function () { gi = i; sel = groups[i].alerts[0].id; segment(gbtns, b); drawList(true); drawCard(); }); });
		drawList(false); drawCard();
	});

	/* ================================================================ FAQ explorer */

	$$('[data-vm-faqx]').forEach(function (box) {
		var cat = 'All', q = '', cbtns = $$('[data-vm-cat]', box), items = $$('li[data-cat]', box), none = $('[data-vm-none-tpl]', box).content.firstElementChild.cloneNode(true), input = $('[data-vm-q]', box);
		function apply() {
			var n = 0;
			items.forEach(function (li) { var ok = (cat === 'All' || li.dataset.cat === cat) && li.dataset.text.indexOf(q) >= 0; if (ok && li.hidden) animate(li, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 }); li.hidden = !ok; if (ok) n++; });
			if (n > 0) { if (none.parentNode) none.parentNode.removeChild(none); } else { items[0].parentNode.appendChild(none); } $('span', none).textContent = input.value;
		}
		cbtns.forEach(function (b) { b.addEventListener('click', function () { cat = b.dataset.vmCat; segment(cbtns, b); apply(); }); });
		input.addEventListener('input', function () { q = input.value.toLowerCase(); apply(); });
		items.forEach(function (li) {
			var btn = $('button', li), panel = btn.nextElementSibling, plus = $('.vm-faq-plus', li);
			btn.addEventListener('click', function () {
				var open = btn.getAttribute('aria-expanded') !== 'true';
				items.forEach(function (o) { if (o !== li && $('button', o).getAttribute('aria-expanded') === 'true') set(o, false); });
				set(li, open);
			});
		});
		function set(li, open) {
			var btn = $('button', li), panel = btn.nextElementSibling, plus = $('.vm-faq-plus', li);
			btn.setAttribute('aria-expanded', String(open));
			plus.style.transition = 'transform .3s, background-color .3s, color .3s';
			plus.style.transform = open ? 'rotate(45deg)' : 'none';
			plus.style.backgroundColor = open ? 'var(--ink)' : 'var(--surface)';
			plus.style.color = open ? 'var(--paper)' : 'var(--ink)';
			if (open) { panel.hidden = false; var h = panel.scrollHeight; animate(panel, [{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], { duration: 400 }).onfinish = function () { panel.getAnimations().forEach(function (a) { a.cancel(); }); }; }
			else { animate(panel, [{ height: panel.offsetHeight + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 400 }).onfinish = function () { panel.hidden = true; panel.getAnimations().forEach(function (a) { a.cancel(); }); }; }
		}
	});

	/* ================================================================ Code tabs */

	$$('[data-vm-codetabs]').forEach(function (box) {
		var tabs = $$('[data-vm-tab]', box), panels = $$('[data-vm-panel]', box), cur = 0, copy = $('[data-vm-copy]', box), check = $('[data-vm-check]', box).innerHTML;
		tabs.forEach(function (t, i) {
			t.addEventListener('click', function () {
				if (i === cur) return;
				segment(tabs, t, 'vm:rounded-xl vm:bg-white/10');
				var out = panels[cur]; cur = i;
				animate(out, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-6px)' }], { duration: 300 }).onfinish = function () {
					out.hidden = true; out.getAnimations().forEach(function (a) { a.cancel(); });
					panels[i].hidden = false;
					animate(panels[i], [{ opacity: 0, transform: 'translateY(10px)', filter: 'blur(4px)' }, { opacity: 1, transform: 'none', filter: 'blur(0px)' }], { duration: 300 });
				};
				$('[data-vm-file]', box).textContent = t.dataset.file;
			});
		});
		copy.addEventListener('click', function () {
			var code = $('code', panels[cur]).textContent;
			if (navigator.clipboard) navigator.clipboard.writeText(code);
			copy.innerHTML = '<span class="vm:flex vm:items-center vm:gap-1">' + check + ' Copied</span>';
			setTimeout(function () { copy.innerHTML = '<span class="vm:flex vm:items-center vm:gap-1">Copy</span>'; }, 1400);
		});
	});
})();

;