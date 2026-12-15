/* plugins/multivendorx-kit/tab-scroller/main.js */
// document.addEventListener('DOMContentLoaded', () => {
// 	const sections = document.querySelectorAll('.wp-block-brand-tab');
// 	const tabs = document.querySelectorAll('.section-item');

// 	let isClickScrolling = false;

// 	// Highlight tab on scroll
// 	const handleScroll = () => {
// 		if (isClickScrolling) return;

// 		let currentIndex = -1;
// 		const offset = window.innerHeight * 0.3;

// 		sections.forEach((section, idx) => {
// 			const rect = section.getBoundingClientRect();
// 			if (rect.top <= offset && rect.bottom >= offset) {
// 				currentIndex = idx;
// 			}
// 		});

// 		if (currentIndex !== -1) {
// 			tabs.forEach((tab, idx) => {
// 				tab.classList.toggle('active', idx === currentIndex);
// 			});
// 		}

// 		// Scroll transform effects
// 		const maxScroll = 1080;
// 		const scrollPosition = window.scrollY;
// 		let opacity = Math.min(scrollPosition / maxScroll, 1);

// 		sections.forEach((section, index) => {
// 			const nextSection = sections[index + 1];
// 			if (nextSection) {
// 				const nextTop = nextSection.getBoundingClientRect().top;
// 				const windowHeight = window.innerHeight;
// 				if (nextTop <= windowHeight) {
// 					const ratio = (windowHeight - nextTop) / windowHeight;
// 					const rotateX = -8.34568 * ratio;
// 					const scale = 0.81454 + (1 - 0.81454) * (1 - ratio);
// 					const translateY = 27.9226 * ratio;
// 					section.style.transform = `rotateX(${rotateX}deg) scale(${scale}) translateY(${translateY}px)`;
// 				} else {
// 					section.style.transform = 'none';
// 				}
// 			}
// 		});
// 	};

// 	// Scroll to section on tab click
// 	tabs.forEach((tab, idx) => {
// 		tab.addEventListener('click', () => {
// 			const target = sections[idx];
// 			if (!target) return;

// 			isClickScrolling = true;
// 			const getHeaderHeight = () => {
// 			  const header = document.querySelector('.heading-section');
// 			  return header ? header.offsetHeight : 0;
// 			};
			
			
// 			window.scrollTo({
// // 			  top: target.offsetTop - getHeaderHeight(),
// 			  top: target.getBoundingClientRect().top + window.scrollY - getHeaderHeight(),
// 			  behavior: 'smooth'
// 			});

// 			// Highlight tab immediately
// 			tabs.forEach((t, i) => {
// 				t.classList.toggle('active', i === idx);
// 			});

// 			// Allow scroll-based highlighting after delay
// 			setTimeout(() => {
// 				isClickScrolling = false;
// 			}, 600);
// 		});
// 	});

// 	// Initial highlight
// 	handleScroll();

// 	window.addEventListener('scroll', handleScroll);
// });

document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.wp-block-brand-tab');
  const tabs = document.querySelectorAll('.section-item');

  let isClickScrolling = false;

  // Get header height dynamically
  const getHeaderHeight = () => {
    const header = document.querySelector('.heading-section');
    return header ? header.offsetHeight : 0;
  };

  // Highlight tab on scroll
  const handleScroll = () => {
    if (isClickScrolling) return;

    let currentIndex = -1;
    const offset = window.innerHeight * 0.3;

    sections.forEach((section, idx) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom >= offset) {
        currentIndex = idx;
      }
    });

    if (currentIndex !== -1) {
      tabs.forEach((tab, idx) => {
        tab.classList.toggle('active', idx === currentIndex);
      });
    }

    // Scroll transform effects
    const maxScroll = 1080;
    const scrollPosition = window.scrollY;
    let opacity = Math.min(scrollPosition / maxScroll, 1);

    sections.forEach((section, index) => {
      const nextSection = sections[index + 1];
      if (nextSection) {
        const nextTop = nextSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (nextTop <= windowHeight) {
          const ratio = (windowHeight - nextTop) / windowHeight;
          const rotateX = -8.34568 * ratio;
          const scale = 0.81454 + (1 - 0.81454) * (1 - ratio);
          const translateY = 27.9226 * ratio;
          section.style.transform = `rotateX(${rotateX}deg) scale(${scale}) translateY(${translateY}px)`;
        } else {
          section.style.transform = 'none';
        }
      } else {
        section.style.transform = 'none';
      }
    });
  };

  // Scroll to section on tab click
  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      const target = sections[idx];
      if (!target) return;

      isClickScrolling = true;

      // Reset transform on the target section to ensure it's fully visible
      target.style.transform = 'none';

      // Calculate scroll position
      const headerHeight = getHeaderHeight();
      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });

      // Highlight tab immediately
      tabs.forEach((t, i) => {
        t.classList.toggle('active', i === idx);
      });

      // Allow scroll-based highlighting after scroll completes
      setTimeout(() => {
        isClickScrolling = false;
        handleScroll(); // Force re-evaluation of active tab after scroll
      }, 800); // Increased to ensure smooth scroll completes
    });
  });

  // Initial highlight and scroll effects
  handleScroll();

  window.addEventListener('scroll', handleScroll);
});
;
/* wp-includes/js/jquery/jquery-migrate.min.js */
/*! jQuery Migrate v3.6.0 | (c) OpenJS Foundation and other contributors | jquery.com/license */
"undefined"==typeof jQuery.migrateMute&&(jQuery.migrateMute=!0),function(t){"use strict";"function"==typeof define&&define.amd?define(["jquery"],function(e){return t(e,window)}):"object"==typeof module&&module.exports?module.exports=t(require("jquery"),window):t(jQuery,window)}(function(s,a){"use strict";function e(e){return 0<=function(e,t){for(var r=/^(\d+)\.(\d+)\.(\d+)/,a=r.exec(e)||[],n=r.exec(t)||[],o=1;o<=3;o++){if(+n[o]<+a[o])return 1;if(+a[o]<+n[o])return-1}return 0}(s.fn.jquery,e)}s.migrateVersion="3.6.0";var t=Object.create(null);s.migrateDisablePatches=function(){for(var e=0;e<arguments.length;e++)t[arguments[e]]=!0},s.migrateEnablePatches=function(){for(var e=0;e<arguments.length;e++)delete t[arguments[e]]},s.migrateIsPatchEnabled=function(e){return!t[e]},a.console&&a.console.log&&(s&&e("3.0.0")&&!e("4.0.0")||a.console.log("JQMIGRATE: jQuery 3.x REQUIRED"),s.migrateWarnings&&a.console.log("JQMIGRATE: Migrate plugin loaded multiple times"),a.console.log("JQMIGRATE: Migrate is installed"+(s.migrateMute?"":" with logging active")+", version "+s.migrateVersion));var n={};function f(e,t){var r=a.console;!s.migrateIsPatchEnabled(e)||s.migrateDeduplicateWarnings&&n[t]||(n[t]=!0,s.migrateWarnings.push(t+" ["+e+"]"),r&&r.warn&&!s.migrateMute&&(r.warn("JQMIGRATE: "+t),s.migrateTrace&&r.trace&&r.trace()))}function r(e,t,r,a,n){Object.defineProperty(e,t,{configurable:!0,enumerable:!0,get:function(){return f(a,n),r},set:function(e){f(a,n),r=e}})}function o(e,t,r,a,n){var o=e[t];e[t]=function(){return n&&f(a,n),(s.migrateIsPatchEnabled(a)?r:o||s.noop).apply(this,arguments)}}function c(e,t,r,a,n){if(!n)throw new Error("No warning message provided");return o(e,t,r,a,n),0}function i(e,t,r,a){return o(e,t,r,a),0}s.migrateDeduplicateWarnings=!0,s.migrateWarnings=[],void 0===s.migrateTrace&&(s.migrateTrace=!0),s.migrateReset=function(){n={},s.migrateWarnings.length=0},"BackCompat"===a.document.compatMode&&f("quirks","jQuery is not compatible with Quirks Mode");var d=[],u=d.push,l=d.sort,p=d.splice,m={},y=/^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g;c(s.fn,"size",function(){return this.length},"size","jQuery.fn.size() is deprecated and removed; use the .length property"),c(s,"parseJSON",function(){return JSON.parse.apply(null,arguments)},"parseJSON","jQuery.parseJSON is deprecated; use JSON.parse"),c(s,"holdReady",s.holdReady,"holdReady","jQuery.holdReady is deprecated"),c(s,"unique",s.uniqueSort,"unique","jQuery.unique is deprecated; use jQuery.uniqueSort"),e("3.1.1")&&c(s,"trim",function(e){return null==e?"":(e+"").replace(y,"$1")},"trim","jQuery.trim is deprecated; use String.prototype.trim"),e("3.2.0")&&(c(s,"nodeName",function(e,t){return e.nodeName&&e.nodeName.toLowerCase()===t.toLowerCase()},"nodeName","jQuery.nodeName is deprecated"),c(s,"isArray",Array.isArray,"isArray","jQuery.isArray is deprecated; use Array.isArray")),e("3.3.0")&&(c(s,"isNumeric",function(e){var t=typeof e;return("number"==t||"string"==t)&&!isNaN(e-parseFloat(e))},"isNumeric","jQuery.isNumeric() is deprecated"),s.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),function(e,t){m["[object "+t+"]"]=t.toLowerCase()}),c(s,"type",function(e){return null==e?e+"":"object"==typeof e||"function"==typeof e?m[Object.prototype.toString.call(e)]||"object":typeof e},"type","jQuery.type is deprecated"),c(s,"isFunction",function(e){return"function"==typeof(t=e)&&"number"!=typeof t.nodeType&&"function"!=typeof t.item;var t},"isFunction","jQuery.isFunction() is deprecated"),c(s,"isWindow",function(e){return null!=e&&e===e.window},"isWindow","jQuery.isWindow() is deprecated"),c(s,"now",Date.now,"now","jQuery.now() is deprecated; use Date.now()"),c(s,"camelCase",s.camelCase,"camelCase","jQuery.camelCase() is deprecated"),c(s,"proxy",s.proxy,"proxy","DEPRECATED: jQuery.proxy()")),e("3.7.0")&&(c(s.fn,"push",u,"push","jQuery.fn.push() is deprecated; use .add() or convert to an array"),c(s.fn,"sort",l,"sort","jQuery.fn.sort() is deprecated; convert to an array before sorting"),c(s.fn,"splice",p,"splice","jQuery.fn.splice() is deprecated; use .slice() or .not() with .eq()"));var h,g,v,j,b,w,x=s.fn.init,Q=s.find,P=/\[(\s*[-\w]+\s*)([~|^$*]?=)\s*([-\w#]*?#[-\w#]*)\s*\]/,A=/\[(\s*[-\w]+\s*)([~|^$*]?=)\s*([-\w#]*?#[-\w#]*)\s*\]/g;for(h in i(s.fn,"init",function(e){var t=Array.prototype.slice.call(arguments);return s.migrateIsPatchEnabled("selector-empty-id")&&"string"==typeof e&&"#"===e&&(f("selector-empty-id","jQuery( '#' ) is not a valid selector"),t[0]=[]),x.apply(this,t)},"selector-empty-id"),s.fn.init.prototype=s.fn,i(s,"find",function(t){var r=Array.prototype.slice.call(arguments);if("string"==typeof t&&P.test(t))try{a.document.querySelector(t)}catch(e){t=t.replace(A,function(e,t,r,a){return"["+t+r+'"'+a+'"]'});try{a.document.querySelector(t),f("selector-hash","Attribute selector with '#' must be quoted: "+r[0]),r[0]=t}catch(e){f("selector-hash","Attribute selector with '#' was not fixed: "+r[0])}}return Q.apply(this,r)},"selector-hash"),Q)Object.prototype.hasOwnProperty.call(Q,h)&&(s.find[h]=Q[h]);r(s.expr,"filters",s.expr.pseudos,"expr-pre-pseudos","jQuery.expr.filters is deprecated; use jQuery.expr.pseudos"),r(s.expr,":",s.expr.pseudos,"expr-pre-pseudos","jQuery.expr[':'] is deprecated; use jQuery.expr.pseudos"),e("3.7.0")&&(i(s.expr.filter,"PSEUDO",function(e,o){var t,r,i=s.expr.pseudos[e]||s.expr.setFilters[e.toLowerCase()]||s.error("Syntax error, unrecognized expression: unsupported pseudo: "+e);return i[s.expando]?i(o):1<i.length?(f("legacy-custom-pseudos","Pseudos with multiple arguments are deprecated; use jQuery.expr.createPseudo()"),t=[e,e,"",o],s.expr.setFilters.hasOwnProperty(e.toLowerCase())?((r=function(e,t){var r,a=i(e,o),n=a.length;while(n--)e[r=Array.prototype.indexOf.call(e,a[n])]=!(t[r]=a[n])})[s.expando]=!0,r):function(e){return i(e,0,t)}):i},"legacy-custom-pseudos"),"undefined"!=typeof Proxy&&s.each(["pseudos","setFilters"],function(e,t){s.expr[t]=new Proxy(s.expr[t],{set:function(e,t,r){return"function"==typeof r&&!r[s.expando]&&1<r.length&&f("legacy-custom-pseudos","Pseudos with multiple arguments are deprecated; use jQuery.expr.createPseudo()"),Reflect.set.apply(this,arguments)}})})),s.ajax&&(g=s.ajax,v=[],j="migrate-"+Date.now(),b=s.ajaxSettings.jsonpCallback,w=/(=)\?(?=&|$)|\?\?/,i(s,"ajax",function(){var e=g.apply(this,arguments);return e.promise&&(c(e,"success",e.done,"jqXHR-methods","jQXHR.success is deprecated and removed"),c(e,"error",e.fail,"jqXHR-methods","jQXHR.error is deprecated and removed"),c(e,"complete",e.always,"jqXHR-methods","jQXHR.complete is deprecated and removed")),e},"jqXHR-methods"),s.ajaxSetup({jsonpCallback:function(){if(s.migrateIsPatchEnabled("jsonp-promotion")){var e=v.pop()||s.expando+"_"+j++;return this[e]=!0,e}return b.apply(this,arguments)}}),s.ajaxPrefilter("+json",function(e){s.migrateIsPatchEnabled("jsonp-promotion")&&!1!==e.jsonp&&(w.test(e.url)||"string"==typeof e.data&&0===(e.contentType||"").indexOf("application/x-www-form-urlencoded")&&w.test(e.data))&&f("jsonp-promotion","JSON-to-JSONP auto-promotion is deprecated")}));var _=s.fn.removeAttr,k=s.attr,C=s.fn.toggleClass,E="checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",S=new RegExp("^(?:"+E+")$","i"),D=/\S+/g,O={hidden:["until-found"]};function H(e){return e.replace(/-([a-z])/g,function(e,t){return t.toUpperCase()})}function I(e,t){if(!Object.setPrototypeOf)return e;for(var r=t.warningId,a=t.apiName,n=["__proto__","__defineGetter__","__defineSetter__","__lookupGetter__","__lookupSetter__","hasOwnProperty","isPrototypeOf","propertyIsEnumerable","toLocaleString","toString","valueOf"],o=Object.create(null),i=0;i<n.length;i++)!function(t){Object.defineProperty(o,t,{get:function(){return f(r,"Accessing properties from "+a+" inherited from Object.prototype is deprecated"),t+"__cache"in o?o[t+"__cache"]:Object.prototype[t]},set:function(e){f(r,"Setting properties from "+a+" inherited from Object.prototype is deprecated"),o[t+"__cache"]=e}})}(n[i]);return Object.setPrototypeOf(o,Object.prototype),Object.setPrototypeOf(e,o),e}s.each(E.split("|"),function(e,r){var t=s.attrHooks[r]||{};s.attrHooks[r]={get:t.get||function(e){var t;return s.migrateIsPatchEnabled("boolean-attributes")&&(t=e.getAttribute(r))!==r&&null!=t&&-1===(O[r]||[]).indexOf(String(t).toLowerCase())&&f("boolean-attributes","Boolean attribute '"+r+"' value is different from its lowercased name"),null},set:t.set||function(e,t,r){return s.migrateIsPatchEnabled("boolean-attributes")?t!==r&&-1===(O[r]||[]).indexOf(String(t).toLowerCase())?(!1!==t&&f("boolean-attributes","Boolean attribute '"+r+"' is not set to its lowercased name"),!1===t?s.removeAttr(e,r):e.setAttribute(r,r),r):void 0:(!1===t?s.removeAttr(e,r):e.setAttribute(r,r),r)}}}),i(s,"attr",function(e,t,r){var a=e.nodeType;return 3===a||8===a||2===a||"undefined"==typeof e.getAttribute||!1!==r||0===t.toLowerCase().indexOf("aria-")||S.test(t)?k.apply(this,arguments):(f("attr-false","Setting the non-ARIA non-boolean attribute '"+t+"' to false"),void s.attr(e,t,"false"))},"attr-false"),i(s.fn,"removeAttr",function(e){var r=this,a=!1;return s.each(e.match(D),function(e,t){S.test(t)&&r.each(function(){if(!1!==s(this).prop(t))return!(a=!0)}),a&&(f("removeAttr-bool","jQuery.fn.removeAttr no longer sets boolean properties: "+t),r.prop(t,!1))}),_.apply(this,arguments)},"removeAttr-bool"),i(s.fn,"toggleClass",function(t){return void 0!==t&&"boolean"!=typeof t?C.apply(this,arguments):(f("toggleClass-bool","jQuery.fn.toggleClass( boolean ) is deprecated"),this.each(function(){var e=this.getAttribute&&this.getAttribute("class")||"";e&&s.data(this,"__className__",e),this.setAttribute&&this.setAttribute("class",!e&&!1!==t&&s.data(this,"__className__")||"")}))},"toggleClass-bool");var N,M=!1,R=/^[a-z]/,q=/^(?:Border(?:Top|Right|Bottom|Left)?(?:Width|)|(?:Margin|Padding)?(?:Top|Right|Bottom|Left)?|(?:Min|Max)?(?:Width|Height))$/;s.swap&&s.each(["height","width","reliableMarginRight"],function(e,t){var r=s.cssHooks[t]&&s.cssHooks[t].get;r&&(s.cssHooks[t].get=function(){var e;return M=!0,e=r.apply(this,arguments),M=!1,e})}),i(s,"swap",function(e,t,r,a){var n,o,i={};for(o in M||f("swap","jQuery.swap() is undocumented and deprecated"),t)i[o]=e.style[o],e.style[o]=t[o];for(o in n=r.apply(e,a||[]),t)e.style[o]=i[o];return n},"swap"),e("3.4.0")&&"undefined"!=typeof Proxy&&(s.cssProps=new Proxy(s.cssProps||{},{set:function(){return f("cssProps","jQuery.cssProps is deprecated"),Reflect.set.apply(this,arguments)}})),N=s.fn.css,i(s.fn,"css",function(e,t){var r,a,n=this;return e&&"object"==typeof e&&!Array.isArray(e)?(s.each(e,function(e,t){s.fn.css.call(n,e,t)}),this):("number"==typeof t&&(r=H(e),a=r,R.test(a)&&q.test(a[0].toUpperCase()+a.slice(1))||s.cssNumber[r]||f("css-number",'Number-typed values are deprecated for jQuery.fn.css( "'+e+'", value )')),N.apply(this,arguments))},"css-number");var T,F,L,W,$=/[A-Z]/g,J=/[^\x20\t\r\n\f]+/g,B=s.data,z=s._data;function X(e){return e.replace($,"-$&").toLowerCase()}function G(s,e){var c=e.apiName,t=e.isPrivateData,d=e.isInstanceMethod,u=t?z:B;function l(e,t){var r,a;if(e){for(a in r=u(e),t)a!==H(a)&&(f("data-camelCase",c+" always sets/gets camelCased names: "+a),r[a]=t[a]);return d?s.call(this,t):s.call(this,e,t),t}}function p(e,t,r){var a;if(e)return(a=u(e))&&t in a&&(f("data-camelCase",c+" always sets/gets camelCased names: "+t),a[t]=r),u(e,t,r),void 0!==r?r:t}return function(e,t,r){var a,n=this,o=Array.prototype.slice.call(arguments),i=o.length;return d&&(r=t,t=e,e=n[0],i++),t&&"object"==typeof t&&2===i?d?n.each(function(){l.call(n,this,t)}):l.call(n,e,t):t&&"string"==typeof t&&t!==H(t)&&2<i?d?n.each(function(){p.call(n,this,t,r)}):p.call(n,e,t,r):e&&t&&"string"==typeof t&&t!==H(t)&&2===i&&(a=u(e))&&t in a?(f("data-camelCase",c+" always sets/gets camelCased names: "+t),a[t]):s.apply(this,o)}}function U(i,e){var t=e.isPrivateData,s=e.isInstanceMethod,c=t?z:B;function r(e,t){var r,a,n,o=c(e);if(void 0!==t){Array.isArray(t)||(t=t in o?[t]:t.match(J)||[]),n=t.map(X),r=t.length;while(r--)(a=t[r])!==H(a)&&a in o&&f("data-camelCase","jQuery"+(s?".fn":"")+".data() always sets/gets camelCased names: "+a),delete o[a];r=n.length;while(r--)delete o[n[r]];i(e,t)}else i(e)}return function(e,t){if(s)return t=e,this.each(function(){r(this,t)});r(e,t)}}function V(t,e){var r=e.warningId,a=e.apiName,n=e.isInstanceMethod;return function(){var e=t.apply(this,arguments);return arguments.length!==(n?0:1)||void 0===e||I(e,{warningId:r,apiName:a}),e}}i(s,"data",G(s.data,{apiName:"jQuery.data()",isPrivateData:!1,isInstanceMethod:!1}),"data-camelCase"),i(s,"_data",G(s._data,{apiName:"jQuery._data()",isPrivateData:!0,isInstanceMethod:!1}),"data-camelCase"),i(s.fn,"data",G(s.fn.data,{apiName:"jQuery.fn.data()",isPrivateData:!1,isInstanceMethod:!0}),"data-camelCase"),i(s,"removeData",U(s.removeData,{isPrivateData:!1,isInstanceMethod:!1}),"data-camelCase"),i(s,"_removeData",U(s._removeData,{isPrivateData:!0,isInstanceMethod:!1}),"data-camelCase"),i(s.fn,"removeData",U(s.removeData,{isPrivateData:!1,isInstanceMethod:!0}),"data-camelCase"),i(s,"data",V(s.data,{warningId:"data-null-proto",apiName:"jQuery.data()",isInstanceMethod:!1}),"data-null-proto"),i(s,"_data",V(s._data,{warningId:"data-null-proto",apiName:"jQuery._data()",isInstanceMethod:!1}),"data-null-proto"),i(s.fn,"data",V(s.fn.data,{warningId:"data-null-proto",apiName:"jQuery.fn.data()",isInstanceMethod:!0}),"data-null-proto"),s.fx&&(L=s.Tween.prototype.run,W=function(e){return e},i(s.Tween.prototype,"run",function(){1<s.easing[this.easing].length&&(f("easing-one-arg","'jQuery.easing."+this.easing.toString()+"' should use only one argument"),s.easing[this.easing]=W),L.apply(this,arguments)},"easing-one-arg"),T=s.fx.interval,F="jQuery.fx.interval is deprecated",a.requestAnimationFrame&&Object.defineProperty(s.fx,"interval",{configurable:!0,enumerable:!0,get:function(){return a.document.hidden||f("fx-interval",F),s.migrateIsPatchEnabled("fx-interval")&&void 0===T?13:T},set:function(e){f("fx-interval",F),T=e}}));var Z=s.fn.load,K=s.event.add,Y=s.event.fix;s.event.props=[],s.event.fixHooks={},r(s.event.props,"concat",s.event.props.concat,"event-old-patch","jQuery.event.props.concat() is deprecated and removed"),i(s.event,"fix",function(e){var t,r=e.type,a=this.fixHooks[r],n=s.event.props;if(n.length){f("event-old-patch","jQuery.event.props are deprecated and removed: "+n.join());while(n.length)s.event.addProp(n.pop())}if(a&&!a._migrated_&&(a._migrated_=!0,f("event-old-patch","jQuery.event.fixHooks are deprecated and removed: "+r),(n=a.props)&&n.length))while(n.length)s.event.addProp(n.pop());return t=Y.call(this,e),a&&a.filter?a.filter(t,e):t},"event-old-patch"),i(s.event,"add",function(e,t){return e===a&&"load"===t&&"complete"===a.document.readyState&&f("load-after-event","jQuery(window).on('load'...) called after load event occurred"),K.apply(this,arguments)},"load-after-event"),s.each(["load","unload","error"],function(e,t){i(s.fn,t,function(){var e=Array.prototype.slice.call(arguments,0);return"load"===t&&"string"==typeof e[0]?Z.apply(this,e):(f("shorthand-removed-v3","jQuery.fn."+t+"() is deprecated"),e.splice(0,0,t),arguments.length?this.on.apply(this,e):(this.triggerHandler.apply(this,e),this))},"shorthand-removed-v3")}),s.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),function(e,t){c(s.fn,t,s.fn[t],"shorthand-deprecated-v3","DEPRECATED: jQuery.fn."+t+"() event shorthand")}),s(function(){s(a.document).triggerHandler("ready")}),s.event.special.ready={setup:function(){this===a.document&&f("ready-event","'ready' event is deprecated")}},c(s.fn,"bind",function(e,t,r){return this.on(e,null,t,r)},"pre-on-methods","jQuery.fn.bind() is deprecated"),c(s.fn,"unbind",function(e,t){return this.off(e,null,t)},"pre-on-methods","jQuery.fn.unbind() is deprecated"),c(s.fn,"delegate",function(e,t,r,a){return this.on(t,e,r,a)},"pre-on-methods","jQuery.fn.delegate() is deprecated"),c(s.fn,"undelegate",function(e,t,r){return 1===arguments.length?this.off(e,"**"):this.off(t,e||"**",r)},"pre-on-methods","jQuery.fn.undelegate() is deprecated"),c(s.fn,"hover",function(e,t){return this.on("mouseenter",e).on("mouseleave",t||e)},"pre-on-methods","jQuery.fn.hover() is deprecated"),I(s.event.special,{warningId:"event-special-null-proto",apiName:"jQuery.event.special"});function ee(e){var t=a.document.implementation.createHTMLDocument("");return t.body.innerHTML=e,t.body&&t.body.innerHTML}var te=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi;c(s,"UNSAFE_restoreLegacyHtmlPrefilter",function(){s.migrateEnablePatches("self-closed-tags")},"legacy-self-closed-tags",'jQuery.UNSAFE_restoreLegacyHtmlPrefilter deprecated; use `jQuery.migrateEnablePatches( "self-closed-tags" )`'),i(s,"htmlPrefilter",function(e){var t,r;return(r=(t=e).replace(te,"<$1></$2>"))!==t&&ee(t)!==ee(r)&&f("self-closed-tags","HTML tags must be properly nested and closed: "+t),e.replace(te,"<$1></$2>")},"self-closed-tags"),s.migrateDisablePatches("self-closed-tags");var re,ae,ne,oe,ie=s.fn.offset;return i(s.fn,"offset",function(){var e=this[0];return!e||e.nodeType&&e.getBoundingClientRect?ie.apply(this,arguments):(f("offset-valid-elem","jQuery.fn.offset() requires a valid DOM element"),arguments.length?this:void 0)},"offset-valid-elem"),s.ajax&&(re=s.param,i(s,"param",function(e,t){var r=s.ajaxSettings&&s.ajaxSettings.traditional;return void 0===t&&r&&(f("param-ajax-traditional","jQuery.param() no longer uses jQuery.ajaxSettings.traditional"),t=r),re.call(this,e,t)},"param-ajax-traditional")),c(s.fn,"andSelf",s.fn.addBack,"andSelf","jQuery.fn.andSelf() is deprecated and removed, use jQuery.fn.addBack()"),s.Deferred&&(ne=s.Deferred,oe=[["resolve","done",s.Callbacks("once memory"),s.Callbacks("once memory"),"resolved"],["reject","fail",s.Callbacks("once memory"),s.Callbacks("once memory"),"rejected"],["notify","progress",s.Callbacks("memory"),s.Callbacks("memory")]],i(s,"Deferred",function(e){var o=ne(),i=o.promise();function t(){var n=arguments;return s.Deferred(function(a){s.each(oe,function(e,t){var r="function"==typeof n[e]&&n[e];o[t[1]](function(){var e=r&&r.apply(this,arguments);e&&"function"==typeof e.promise?e.promise().done(a.resolve).fail(a.reject).progress(a.notify):a[t[0]+"With"](this===i?a.promise():this,r?[e]:arguments)})}),n=null}).promise()}return c(o,"pipe",t,"deferred-pipe","deferred.pipe() is deprecated"),c(i,"pipe",t,"deferred-pipe","deferred.pipe() is deprecated"),e&&e.call(o,o),o},"deferred-pipe"),s.Deferred.exceptionHook=ne.exceptionHook,s.Deferred.getErrorHook=ne.getErrorHook,Object.defineProperty(s.Deferred,"getStackHook",{configurable:!0,enumerable:!0,get:function(){return s.migrateIsPatchEnabled("deferred-getStackHook")?s.Deferred.getErrorHook:ae},set:function(e){s.migrateIsPatchEnabled("deferred-getStackHook")?s.Deferred.getErrorHook!==e&&(f("deferred-getStackHook","jQuery.Deferred.getStackHook is deprecated; use jQuery.Deferred.getErrorHook"),s.Deferred.getErrorHook=e):ae=e}})),s});

;
/* plugins/multivendorx-kit/mega-menu-plugin/js/scripts.js */
jQuery(document).ready(function($) {
    // console.log('Mega Menu script loaded.');

    // Ensure the mega menu displays on hover
    $('.mega-menu-enabled').hover(
        function() {
            // console.log('Hover in: ' + $(this).attr('id'));
            $(this).children('.mega-menu-content').stop(true, true).slideDown();
        },
        function() {
            // console.log('Hover out: ' + $(this).attr('id'));
            $(this).children('.mega-menu-content').stop(true, true).slideUp();
        }
    );
});

;
/* themes/vulopilot-astra-child/assets/js/vp-site.js */
/*!
 * VuloPilot site script - plain JavaScript, no jQuery, no dependencies.
 *
 * CONTENTS (search for the number, e.g. "7. Image slider")
 *   0. Shared helpers      $, $$, reduce-motion flag
 *   1. Header              mega menu, hover intent, mobile menu, scroll progress line
 *   2. Consultation popup  open/close, exit intent, form submit
 *   3. Scroll reveal       classes vp-reveal, vp-reveal-left/right/zoom/fade/down, vp-stagger
 *   4. Image zoom + frame  classes vp-zoom, vp-frame
 *   5. Count-up numbers    class vp-count
 *   6. Kadence TOC         highlights the current heading in .kb-table-of-content-nav
 *   7. Image slider        .image-slider-wrapper > .image-slider (styles in style.css, section 18)
 *   8. Boot                runs everything; window.VP_REFRESH(scope) re-runs it for AJAX content
 */
(function () {
	'use strict';

	/* ------------------------------------------------------------------ *
	 * 0. Shared helpers
	 * ------------------------------------------------------------------ */
	var doc = document,
		root = doc.documentElement;
	var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	var $ = function (s, c) {
		return (c || doc).querySelector(s);
	};
	var $$ = function (s, c) {
		return Array.prototype.slice.call((c || doc).querySelectorAll(s));
	};

	window.VP_REVEAL_READY = true; // tells the <head> fallback that animations are handled

	/* ------------------------------------------------------------------ *
	 * 1. Header
	 * ------------------------------------------------------------------ */
	function initHeader(header) {
		if (header.dataset.vpReady) return;
		header.dataset.vpReady = '1';
		var links = $('.vp-nav-links', header);
		var pill = $('.vp-nav-pill', header);
		var pops = $('.vp-pops', header);
		var current = null;

		function placePill(btn) {
			if (!pill || !links) return;
			if (!btn) {
				pill.classList.remove('is-on');
				return;
			}
			var first = !pill.classList.contains('is-on');
			if (first) pill.style.transition = 'none';
			pill.style.transform = 'translate(' + btn.offsetLeft + 'px,' + btn.offsetTop + 'px)';
			pill.style.width = btn.offsetWidth + 'px';
			pill.style.height = btn.offsetHeight + 'px';
			if (first) {
				void pill.offsetWidth;
				pill.style.transition = '';
			}
			pill.classList.add('is-on');
		}

		// Hover intent: a short wait before opening and a longer one before closing, so the
		// menu does not flicker when the pointer crosses the bar or the gap below it.
		var openTimer = 0,
			closeTimer = 0;
		var OPEN_DELAY = 70,
			CLOSE_DELAY = 260;

		function later(id) {
			clearTimeout(closeTimer);
			clearTimeout(openTimer);
			if (id === null) {
				closeTimer = setTimeout(function () {
					open(null);
				}, CLOSE_DELAY);
				return;
			}
			// Already open: switch at once (smooth cross-fade). Closed: wait a moment.
			if (current) open(id);
			else
				openTimer = setTimeout(function () {
					open(id);
				}, OPEN_DELAY);
		}

		function stay() {
			clearTimeout(closeTimer);
		}

		function open(id) {
			clearTimeout(openTimer);
			clearTimeout(closeTimer);
			if (current === id) return;
			var switching = !!(current && id);
			if (pops) pops.classList.toggle('is-switching', switching);
			$$('[data-vp-open]', header).forEach(function (b) {
				var on = b.getAttribute('data-vp-open') === id;
				b.classList.toggle('is-open', on);
				b.setAttribute('aria-expanded', on ? 'true' : 'false');
				if (on) placePill(b);
			});
			$$('.vp-pop', header).forEach(function (p) {
				var on = p.getAttribute('data-vp-pop') === id;
				if (on && !p.classList.contains('is-open')) {
					if (!switching) {
						p.classList.add('is-entering');
						void p.offsetWidth;
						p.classList.remove('is-entering');
						// Rows slide in only when the menu first opens, not on every switch.
						p.classList.add('is-fresh');
						clearTimeout(p._vpFresh);
						p._vpFresh = setTimeout(function () {
							p.classList.remove('is-fresh');
						}, 450);
					}
					p.classList.add('is-open');
					var active = $('.vp-rail-btn.is-on', p);
					if (active) railTo(p, active, true);
				} else if (!on) {
					p.classList.remove('is-open');
					clearRows(p);
				}
			});
			if (pops) pops.classList.toggle('has-open', !!id);
			if (!id) placePill(null);
			current = id;
		}
		header._vpClose = function () {
			open(null);
		};
		$$('[data-vp-open]', header).forEach(function (b) {
			var id = b.getAttribute('data-vp-open');
			b.addEventListener('mouseenter', function () {
				later(id);
			});
			b.addEventListener('mouseleave', function () {
				clearTimeout(openTimer);
			});
			b.addEventListener('click', function () {
				open(current === id ? null : id);
			});
		});
		$$('.vp-nav-link:not([data-vp-open])', header).forEach(function (a) {
			a.addEventListener('mouseenter', function () {
				later(null);
			});
		});
		header.addEventListener('mouseenter', stay);
		header.addEventListener('mouseleave', function () {
			later(null);
		});
		if (pops) pops.addEventListener('mouseenter', stay);
		doc.addEventListener('keydown', function (e) {
			if (e.key === 'Escape') open(null);
		});
		doc.addEventListener('click', function (e) {
			if (current && !header.contains(e.target)) open(null);
		});

		// Rail (left column) + category panels.
		function railTo(pop, btn, instant) {
			var railPill = $('.vp-rail-pill', pop);
			$$('.vp-rail-btn', pop).forEach(function (b) {
				b.classList.toggle('is-on', b === btn);
			});
			if (railPill) {
				if (instant || !railPill.classList.contains('is-on')) {
					railPill.style.transition = 'none';
				}
				railPill.style.transform = 'translateY(' + btn.parentNode.offsetTop + 'px)';
				railPill.style.height = btn.offsetHeight + 'px';
				void railPill.offsetWidth;
				railPill.style.transition = '';
				railPill.classList.add('is-on');
			}
			var id = btn.getAttribute('data-vp-cat');
			$$('.vp-cat', pop).forEach(function (c) {
				var on = c.getAttribute('data-vp-panel') === id;
				if (on !== c.classList.contains('is-active')) {
					c.classList.toggle('is-active', on);
				}
			});
			clearRows(pop);
		}
		$$('.vp-pop', header).forEach(function (pop) {
			$$('.vp-rail-btn', pop).forEach(function (btn) {
				var go = function () {
					clearTimeout(pop._vpRail);
					if (!btn.classList.contains('is-on')) railTo(pop, btn);
				};
				// Small hover delay, so moving the pointer diagonally to a link does not flip categories.
				var soon = function () {
					clearTimeout(pop._vpRail);
					pop._vpRail = setTimeout(go, 90);
				};
				btn.addEventListener('mouseenter', soon);
				btn.addEventListener('mouseleave', function () {
					clearTimeout(pop._vpRail);
				});
				btn.addEventListener('focus', go);
				btn.addEventListener('click', go);
			});

			// Moving highlight behind the hovered link.
			$$('.vp-rows', pop).forEach(function (ul) {
				var hl = $('.vp-row-hl', ul);
				$$('.vp-row', ul).forEach(function (a) {
					var on = function () {
						$$('.vp-row.is-on', pop).forEach(function (x) {
							if (x !== a) x.classList.remove('is-on');
						});
						a.classList.add('is-on');
						var li = a.parentNode;
						var first = !hl.classList.contains('is-on');
						if (first) hl.style.transition = 'none';
						hl.style.transform = 'translate(' + li.offsetLeft + 'px,' + li.offsetTop + 'px)';
						hl.style.width = li.offsetWidth + 'px';
						hl.style.height = li.offsetHeight + 'px';
						if (first) {
							void hl.offsetWidth;
							hl.style.transition = '';
						}
						hl.classList.add('is-on');
					};
					a.addEventListener('mouseenter', on);
					a.addEventListener('focus', on);
				});
			});
			pop.addEventListener('mouseleave', function () {
				clearRows(pop);
			});
			$$('.vp-cats a', pop).forEach(function (a) {
				a.addEventListener('click', function () {
					open(null);
				});
			});
		});

		function clearRows(pop) {
			$$('.vp-row.is-on', pop).forEach(function (x) {
				x.classList.remove('is-on');
			});
			$$('.vp-row-hl', pop).forEach(function (x) {
				x.classList.remove('is-on');
			});
		}

		// Mobile.
		var burger = $('[data-vp-burger]', header);
		var mobile = $('[data-vp-mobile]', header);
		if (burger && mobile) {
			burger.addEventListener('click', function () {
				var on = !mobile.classList.contains('is-open');
				mobile.classList.toggle('is-open', on);
				burger.setAttribute('aria-expanded', on ? 'true' : 'false');
			});
			$$('a', mobile).forEach(function (a) {
				a.addEventListener('click', function () {
					mobile.classList.remove('is-open');
					burger.setAttribute('aria-expanded', 'false');
				});
			});
		}

		// Scroll progress line.
		var bar = $('.vp-progress', header);
		if (bar) {
			var cur = 0,
				target = 0,
				raf = 0;

			var measure = function () {
				var max = Math.max(1, root.scrollHeight - window.innerHeight);
				target = Math.min(1, Math.max(0, window.pageYOffset / max));
				if (!raf) raf = requestAnimationFrame(step);
			};

			var step = function () {
				cur += (target - cur) * (reduce ? 1 : 0.14);
				if (Math.abs(target - cur) < 0.0005) cur = target;
				bar.style.transform = 'scaleX(' + cur.toFixed(4) + ')';
				raf = cur === target ? 0 : requestAnimationFrame(step);
			};

			window.addEventListener('scroll', measure, { passive: true });
			window.addEventListener('resize', measure);
			measure();
		}
	}

	/* ------------------------------------------------------------------ *
	 * 2. Consultation popup
	 * ------------------------------------------------------------------ */
	function initConsult() {
		var box = $('[data-vp-consult]');
		if (!box) return;
		var cfg = window.VP_SITE || {};
		var KEY = 'vp-consult-dismissed';
		var store = {
			get: function () {
				try {
					return Number(localStorage.getItem(KEY) || 0);
				} catch (e) {
					return 0;
				}
			},
			set: function () {
				try {
					localStorage.setItem(KEY, String(Date.now()));
				} catch (e) {}
			},
		};
		var form = $('.vp-consult-form', box);
		var err = $('.vp-consult-err', box);
		var label = $('.vp-consult-label', box);
		var lastFocus = null;

		function open(fresh) {
			if (fresh) {
				box.classList.remove('is-sent');
				if (err) err.classList.remove('is-on');
			}
			lastFocus = doc.activeElement;
			box.classList.add('is-open');
			box.setAttribute('aria-hidden', 'false');
			root.classList.add('vp-lock');
			setTimeout(function () {
				var f = $('input[name="name"]', box);
				if (f && !box.classList.contains('is-sent')) f.focus();
			}, 250);
		}

		function close() {
			box.classList.remove('is-open');
			box.setAttribute('aria-hidden', 'true');
			root.classList.remove('vp-lock');
			store.set();
			if (lastFocus && lastFocus.focus) lastFocus.focus();
		}

		window.VP_OPEN_CONSULT = function () {
			open(true);
		};

		window.addEventListener('vp:consult', function () {
			open(true);
		});
		doc.addEventListener('click', function (e) {
			var t = e.target.closest ? e.target.closest('.vp-open-consult, a[href="#consult"], a[href$="#consult"]') : null;
			if (t) {
				e.preventDefault();
				open(true);
			}
		});
		$$('[data-vp-close]', box).forEach(function (b) {
			b.addEventListener('click', close);
		});
		doc.addEventListener('keydown', function (e) {
			if (e.key === 'Escape' && box.classList.contains('is-open')) close();
		});

		// Exit intent (desktop) and a late offer on touch screens.
		if (cfg.exit) {
			var recent = Date.now() - store.get() < 7 * 24 * 3600 * 1000;
			var armed = false;
			setTimeout(function () {
				armed = true;
			}, 6000);
			doc.addEventListener('mouseleave', function (e) {
				if (armed && !recent && e.clientY <= 0) {
					armed = false;
					open(true);
				}
			});
			if (!recent && window.matchMedia('(pointer: coarse)').matches) {
				setTimeout(function () {
					if (!box.classList.contains('is-open')) open(true);
				}, 45000);
			}
		}
		if (!form || !err || !label) return;
		form.addEventListener('submit', function (e) {
			e.preventDefault();
			if (!form.reportValidity()) return;
			var btn = $('button[type="submit"]', form);
			var text = label.textContent;
			btn.disabled = true;
			label.textContent = 'Sending…';
			err.classList.remove('is-on');
			var fd = new FormData(form);
			var req;
			if (cfg.endpoint) {
				var data = {};
				fd.forEach(function (v, k) {
					data[k] = v;
				});
				data.source = 'exit-popup';
				req = fetch(cfg.endpoint, {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify(data),
				}).then(function (r) {
					if (!r.ok) throw new Error('failed');
				});
			} else {
				fd.append('action', 'vp_consult');
				fd.append('nonce', cfg.nonce);
				req = fetch(cfg.ajax, {
					method: 'POST',
					body: fd,
					credentials: 'same-origin',
				})
					.then(function (r) {
						return r.json();
					})
					.then(function (j) {
						if (!j || !j.success) {
							throw new Error((j && j.data && j.data.message) || 'failed');
						}
					});
			}
			req
				.then(function () {
					box.classList.add('is-sent');
					store.set();
					form.reset();
				})
				.catch(function (x) {
					err.textContent =
						x && x.message && x.message !== 'failed'
							? x.message
							: 'Something went wrong. Please try again, or email us directly.';
					err.classList.add('is-on');
				})
				.then(function () {
					btn.disabled = false;
					label.textContent = text;
				});
		});
	}

	/* ------------------------------------------------------------------ *
	 * 3. Scroll reveal
	 * ------------------------------------------------------------------ */
	var REVEAL = '.vp-reveal, .vp-reveal-left, .vp-reveal-right, .vp-reveal-zoom, .vp-reveal-fade, .vp-reveal-down';

	function staggerItems(el) {
		var marked = $$('.vp-reveal-item', el);
		if (marked.length) return marked;
		var c = el,
			guard = 0;
		while (c.children.length === 1 && guard++ < 6) {
			c = c.children[0];
		}
		return Array.prototype.slice.call(c.children).filter(function (x) {
			return (
				!/^(STYLE|SCRIPT|LINK)$/.test(x.tagName) &&
				!x.classList.contains('kt-row-layout-overlay') &&
				!x.classList.contains('kb-blocks-bg-video-container')
			);
		});
	}

	function show(el) {
		el.classList.add('vp-in');
		var d = parseFloat(getComputedStyle(el).transitionDelay) || 0;
		var dur = parseFloat(getComputedStyle(el).transitionDuration) || 0.8;
		if (el.classList.contains('vp-reveal-repeat')) return;
		setTimeout(
			function () {
				el.classList.add('vp-done');
			},
			(d + dur) * 1000 + 50,
		);
	}

	function hide(el) {
		el.classList.remove('vp-in', 'vp-done');
	}

	function initReveal(scope) {
		var step = 0.1;
		$$('.vp-stagger', scope).forEach(function (wrap) {
			if (wrap.dataset.vpStagger) return;
			wrap.dataset.vpStagger = '1';
			var s = wrap.classList.contains('vp-stagger-fast')
				? 0.06
				: wrap.classList.contains('vp-stagger-slow')
					? 0.18
					: step;
			staggerItems(wrap).forEach(function (item, i) {
				if (!item.matches(REVEAL)) item.classList.add('vp-reveal-item');
				if (!item.style.getPropertyValue('--vp-delay')) {
					item.style.setProperty('--vp-delay', (i * s).toFixed(2) + 's');
				}
				if (wrap.classList.contains('vp-reveal-repeat')) {
					item.classList.add('vp-reveal-repeat');
				}
			});
		});
		var targets = $$(REVEAL + ', .vp-stagger', scope).filter(function (el) {
			return !el.dataset.vpWatch;
		});
		if (!('IntersectionObserver' in window) || reduce) {
			targets.forEach(function (el) {
				el.classList.add('vp-in', 'vp-done');
				$$('.vp-reveal-item', el).forEach(function (i) {
					i.classList.add('vp-in', 'vp-done');
				});
			});
			return;
		}
		var io = new IntersectionObserver(
			function (entries) {
				entries.forEach(function (en) {
					var el = en.target;
					var items = el.classList.contains('vp-stagger') ? $$('.vp-reveal-item', el) : [];
					if (en.isIntersecting) {
						if (el.matches(REVEAL)) show(el);
						el.classList.add('vp-in');
						items.forEach(show);
						if (!el.classList.contains('vp-reveal-repeat')) {
							io.unobserve(el);
						}
					} else if (el.classList.contains('vp-reveal-repeat') && en.boundingClientRect.top > 0) {
						hide(el);
						items.forEach(hide);
					}
				});
			},
			{
				rootMargin: '0px 0px -40px 0px',
				threshold: 0,
			},
		);
		targets.forEach(function (el) {
			el.dataset.vpWatch = '1';
			io.observe(el);
		});
	}

	/* ------------------------------------------------------------------ *
	 * 4. Image zoom + frame
	 * ------------------------------------------------------------------ */
	var ICON_MAX =
		'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/><path d="M9 21H3v-6"/></svg>';
	var ICON_X =
		'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

	function imagesOf(el) {
		return el.tagName === 'IMG' ? [el] : $$('img', el);
	}

	function fullSrc(img) {
		var a = img.closest('a');
		if (a && /\.(jpe?g|png|gif|webp|avif|svg)(\?.*)?$/i.test(a.getAttribute('href') || '')) {
			return a.href;
		}
		if (img.dataset.fullUrl) return img.dataset.fullUrl;
		var best = img.currentSrc || img.src;
		var w = 0;
		(img.getAttribute('srcset') || '').split(',').forEach(function (p) {
			var m = p.trim().split(/\s+/);
			var n = parseInt(m[1], 10) || 0;
			if (n > w) {
				w = n;
				best = m[0];
			}
		});
		return best;
	}

	function lightbox(img) {
		var lb = doc.createElement('div');
		lb.className = 'vp-lightbox';
		lb.setAttribute('role', 'dialog');
		lb.setAttribute('aria-modal', 'true');
		lb.setAttribute('aria-label', img.alt || 'Image');
		lb.innerHTML = '<button type="button" class="vp-lightbox-close" aria-label="Close">' + ICON_X + '</button>';
		var big = doc.createElement('img');
		big.src = fullSrc(img);
		big.alt = img.alt || '';
		if (img.naturalWidth) {
			big.width = img.naturalWidth;
			big.height = img.naturalHeight;
		}
		lb.appendChild(big);
		var fig = img.closest('figure');
		var cap = fig && $('figcaption', fig);
		if (cap) {
			var c = doc.createElement('p');
			c.className = 'vp-lightbox-cap';
			c.textContent = cap.textContent;
			lb.appendChild(c);
		}
		var prev = doc.activeElement;

		var close = function () {
			lb.classList.remove('is-open');
			root.classList.remove('vp-lock');
			doc.removeEventListener('keydown', key);
			setTimeout(function () {
				lb.remove();
			}, 200);
			if (prev && prev.focus) prev.focus();
		};

		var key = function (e) {
			if (e.key === 'Escape') close();
		};
		lb.addEventListener('click', close);
		big.addEventListener('click', function (e) {
			e.stopPropagation();
		});
		doc.addEventListener('keydown', key);
		doc.body.appendChild(lb);
		root.classList.add('vp-lock');
		requestAnimationFrame(function () {
			lb.classList.add('is-open');
			$('.vp-lightbox-close', lb).focus();
		});
	}

	function frame(img, host) {
		if (img.closest('.vp-frame-box')) return;
		var node = img.parentNode.tagName === 'A' ? img.parentNode : img;
		var box = doc.createElement('div');
		box.className = 'vp-frame-box';
		var url = host.getAttribute('data-url') || img.getAttribute('title') || 'wp-admin / VuloPilot';
		box.innerHTML = '<div class="vp-frame-bar" aria-hidden="true"><i></i><i></i><i></i><span></span></div>';
		$('span', box).textContent = url;
		node.parentNode.insertBefore(box, node);
		box.appendChild(node);
	}

	function zoomable(img) {
		if (img.dataset.vpZoom) return;
		img.dataset.vpZoom = '1';
		var host = img.parentNode.tagName === 'A' ? img.parentNode : img;
		var wrap = doc.createElement('span');
		wrap.className = 'vp-zoom-target';
		wrap.setAttribute('role', 'button');
		wrap.setAttribute('tabindex', '0');
		wrap.setAttribute('aria-label', 'Enlarge image' + (img.alt ? ': ' + img.alt : ''));
		host.parentNode.insertBefore(wrap, host);
		wrap.appendChild(host);
		var btn = doc.createElement('span');
		btn.className = 'vp-zoom-btn';
		btn.innerHTML = ICON_MAX;
		wrap.appendChild(btn);

		var go = function (e) {
			e.preventDefault();
			lightbox(img);
		};
		wrap.addEventListener('click', go);
		wrap.addEventListener('keydown', function (e) {
			if (e.key === 'Enter' || e.key === ' ') go(e);
		});
	}

	function initImages(scope) {
		$$('.vp-frame', scope).forEach(function (el) {
			imagesOf(el).forEach(function (img) {
				frame(img, el);
			});
		});
		$$('.vp-zoom', scope).forEach(function (el) {
			imagesOf(el).forEach(zoomable);
		});
	}

	/* ------------------------------------------------------------------ *
	 * 5. Count-up numbers
	 * ------------------------------------------------------------------ */
	function initCount(scope) {
		var els = $$('.vp-count', scope).filter(function (el) {
			return !el.dataset.vpCount;
		});
		if (!els.length) return;

		var run = function (el) {
			var walker = doc.createTreeWalker(el, NodeFilter.SHOW_TEXT);
			var node;
			while ((node = walker.nextNode())) {
				if (/\d/.test(node.nodeValue)) break;
			}
			if (!node) return;
			var m = node.nodeValue.match(/(\d[\d,]*\.?\d*)/);
			var raw = m[1];
			var to = parseFloat(raw.replace(/,/g, ''));
			var dec = (raw.split('.')[1] || '').length;
			var comma = raw.indexOf(',') > -1;
			var before = node.nodeValue.slice(0, m.index);
			var after = node.nodeValue.slice(m.index + raw.length);
			var dur = (parseFloat(el.getAttribute('data-duration')) || 1.6) * 1000;
			var t0 = null;

			var fmt = function (v) {
				var s = v.toFixed(dec);
				return comma
					? Number(s).toLocaleString('en-US', {
							minimumFractionDigits: dec,
							maximumFractionDigits: dec,
						})
					: s;
			};

			var tick = function (t) {
				if (!t0) t0 = t;
				var p = Math.min(1, (t - t0) / dur);
				var e = 1 - Math.pow(1 - p, 3);
				node.nodeValue = before + fmt(to * e) + after;
				if (p < 1) requestAnimationFrame(tick);
			};
			node.nodeValue = before + fmt(0) + after;
			requestAnimationFrame(tick);
		};
		if (reduce || !('IntersectionObserver' in window)) return;
		var io = new IntersectionObserver(
			function (en) {
				en.forEach(function (x) {
					if (x.isIntersecting) {
						io.unobserve(x.target);
						run(x.target);
					}
				});
			},
			{
				threshold: 0.4,
			},
		);
		els.forEach(function (el) {
			el.dataset.vpCount = '1';
			io.observe(el);
		});
	}

	/* ------------------------------------------------------------------ *
	 * 6. Kadence table of contents auto-scroll
	 *
	 * Uses only:
	 * .kb-table-of-content-nav
	 * .kb-table-of-content-list
	 *
	 * The scrollable element is the existing UL/list.
	 * No jQuery and no additional dependencies.
	 * ------------------------------------------------------------------ */
	function initTableOfContents() {
		var navs = $$('.kb-table-of-content-nav');
		if (!navs.length) return;
		navs.forEach(function (nav) {
			if (nav.dataset.vpTocReady) return;
			var list = $('.kb-table-of-content-list', nav);

			// Support the existing list class or the UL inside the nav.
			if (!list) list = $('ul', nav);
			if (!list) return;
			nav.dataset.vpTocReady = '1';
			var links = $$('a[href*="#"]', list);
			var items = [];
			var activeItem = null;
			var ticking = false;
			var scrollFrame = 0;
			links.forEach(function (link) {
				var href = link.getAttribute('href');
				if (!href) return;
				var hashIndex = href.indexOf('#');
				if (hashIndex === -1 || hashIndex === href.length - 1) return;
				var id;
				try {
					id = decodeURIComponent(href.slice(hashIndex + 1));
				} catch (e) {
					id = href.slice(hashIndex + 1);
				}
				var section = doc.getElementById(id);
				if (!section) return;
				var item = link.closest('li');
				if (!item) return;
				items.push({
					link: link,
					item: item,
					section: section,
				});
			});
			if (!items.length) return;

			// Keep the currently active TOC item visible in the right-side list.
			function keepItemVisible(item) {
				if (!item) return;
				var listRect = list.getBoundingClientRect();
				var itemRect = item.getBoundingClientRect();
				var above = itemRect.top < listRect.top;
				var below = itemRect.bottom > listRect.bottom;
				if (!above && !below) return;
				var targetTop = list.scrollTop + itemRect.top - listRect.top - list.clientHeight / 2 + itemRect.height / 2;
				var maxScroll = Math.max(0, list.scrollHeight - list.clientHeight);
				targetTop = Math.max(0, Math.min(targetTop, maxScroll));
				if (Math.abs(list.scrollTop - targetTop) < 2) return;
				if (scrollFrame) cancelAnimationFrame(scrollFrame);
				if (reduce) {
					list.scrollTop = targetTop;
					return;
				}

				// Animate only when the active item leaves the visible list.
				var start = list.scrollTop;
				var distance = targetTop - start;
				var startTime = null;
				var duration = 180;

				function animate(time) {
					if (startTime === null) startTime = time;
					var progress = Math.min(1, (time - startTime) / duration);
					var eased = 1 - Math.pow(1 - progress, 3);
					list.scrollTop = start + distance * eased;
					if (progress < 1) {
						scrollFrame = requestAnimationFrame(animate);
					} else {
						scrollFrame = 0;
					}
				}
				scrollFrame = requestAnimationFrame(animate);
			}

			function updateActiveItem() {
				ticking = false;
				var threshold = Math.min(180, window.innerHeight * 0.25);
				var current = null;
				items.forEach(function (entry) {
					if (entry.section.getBoundingClientRect().top <= threshold) {
						current = entry;
					}
				});

				// Before the first heading reaches the threshold, select the first item.
				if (!current) {
					var firstSectionTop = items[0].section.getBoundingClientRect().top;
					if (firstSectionTop > threshold) {
						current = items[0];
					}
				}
				if (!current || current.item === activeItem) return;
				activeItem = current.item;
				items.forEach(function (entry) {
					entry.item.classList.toggle('active', entry.item === activeItem);
				});
				keepItemVisible(activeItem);
			}

			function requestUpdate() {
				if (ticking) return;
				ticking = true;
				window.requestAnimationFrame(updateActiveItem);
			}

			// Track article scrolling and viewport changes.
			window.addEventListener('scroll', requestUpdate, { passive: true });
			window.addEventListener('resize', requestUpdate);

			// Update immediately on TOC link clicks.
			links.forEach(function (link) {
				link.addEventListener('click', function () {
					window.setTimeout(requestUpdate, 100);
				});
			});

			// Initialize the current active item.
			requestUpdate();
		});
	}

	/* ------------------------------------------------------------------ *
	 * 7. Image slider
	 * Kadence row "image-slider-wrapper" > columns "image-slider" > image +
	 * caption heading "image-slider-title". Adds arrows, dots, a counter,
	 * keyboard arrows and swipe.
	 * ------------------------------------------------------------------ */
	var ICON_PREV =
		'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
	var ICON_NEXT =
		'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

	function initSlider(wrapper, sliderIndex) {
		if (wrapper.classList.contains('vp-slider-ready')) {
			return;
		}
		var slides = $$('.image-slider', wrapper);
		if (slides.length < 2) {
			return;
		}

		// Remove any old per-slide arrows left in the page (older layout).
		$$('.image-slider-previous, .image-slider-next', wrapper).forEach(function (el) {
			var col = el.closest('.wp-block-kadence-column');
			(col || el).remove();
		});
		var track = slides[0].parentElement;
		var count = slides.length;
		var current = 0;
		var id = 'vp-slider-' + sliderIndex;

		// Viewport clips the track so only one slide shows.
		var viewport = document.createElement('div');
		viewport.className = 'vp-slider-viewport';
		track.parentNode.insertBefore(viewport, track);
		viewport.appendChild(track);
		track.classList.add('vp-slider-track');
		track.id = id + '-track';
		wrapper.setAttribute('role', 'region');
		wrapper.setAttribute('aria-roledescription', 'carousel');
		if (!wrapper.getAttribute('aria-label')) {
			wrapper.setAttribute('aria-label', 'VuloPilot dashboard screenshots');
		}
		var captions = slides.map(function (slide, i) {
			slide.classList.add('vp-slide');
			slide.setAttribute('role', 'group');
			slide.setAttribute('aria-roledescription', 'slide');
			slide.setAttribute('aria-label', i + 1 + ' of ' + count);
			var title = slide.querySelector('.image-slider-title');
			return title ? title.textContent.trim() : '';
		});

		// Controls bar.
		var controls = document.createElement('div');
		controls.className = 'vp-slider-controls';
		var prev = document.createElement('button');
		prev.type = 'button';
		prev.className = 'vp-slider-btn vp-slider-prev';
		prev.setAttribute('aria-label', 'Previous screenshot');
		prev.setAttribute('aria-controls', track.id);
		prev.innerHTML = ICON_PREV;
		var next = document.createElement('button');
		next.type = 'button';
		next.className = 'vp-slider-btn vp-slider-next';
		next.setAttribute('aria-label', 'Next screenshot');
		next.setAttribute('aria-controls', track.id);
		next.innerHTML = ICON_NEXT;
		var meta = document.createElement('div');
		meta.className = 'vp-slider-meta';
		var caption = document.createElement('p');
		caption.className = 'vp-slider-caption';
		caption.setAttribute('aria-live', 'polite');
		var bottom = document.createElement('div');
		bottom.className = 'vp-slider-bottom';
		var dots = document.createElement('div');
		dots.className = 'vp-slider-dots';
		var dotButtons = slides.map(function (slide, i) {
			var dot = document.createElement('button');
			dot.type = 'button';
			dot.className = 'vp-slider-dot';
			dot.setAttribute('aria-label', 'Show screenshot ' + (i + 1) + (captions[i] ? ': ' + captions[i] : ''));
			dot.setAttribute('aria-controls', track.id);
			dot.addEventListener('click', function () {
				goTo(i);
			});
			dots.appendChild(dot);
			return dot;
		});
		var counter = document.createElement('span');
		counter.className = 'vp-slider-counter';
		counter.setAttribute('aria-hidden', 'true');
		bottom.appendChild(dots);
		bottom.appendChild(counter);
		meta.appendChild(caption);
		meta.appendChild(bottom);
		controls.appendChild(prev);
		controls.appendChild(meta);
		controls.appendChild(next);
		viewport.parentNode.insertBefore(controls, viewport.nextSibling);

		function goTo(index) {
			current = (index + count) % count;
			track.style.transform = 'translate3d(' + -current * 100 + '%, 0, 0)';
			slides.forEach(function (slide, i) {
				var active = i === current;
				slide.classList.toggle('is-active', active);
				slide.setAttribute('aria-hidden', active ? 'false' : 'true');
				if ('inert' in slide) {
					slide.inert = !active;
				}
			});
			dotButtons.forEach(function (dot, i) {
				var active = i === current;
				dot.classList.toggle('is-active', active);
				if (active) {
					dot.setAttribute('aria-current', 'true');
				} else {
					dot.removeAttribute('aria-current');
				}
			});
			caption.textContent = captions[current];
			counter.textContent = current + 1 + ' / ' + count;
		}
		prev.addEventListener('click', function () {
			goTo(current - 1);
		});
		next.addEventListener('click', function () {
			goTo(current + 1);
		});

		// Keyboard: left / right arrows while focus is inside the slider.
		wrapper.addEventListener('keydown', function (e) {
			if (e.key === 'ArrowLeft') {
				e.preventDefault();
				goTo(current - 1);
			} else if (e.key === 'ArrowRight') {
				e.preventDefault();
				goTo(current + 1);
			}
		});

		// Swipe on touch screens.
		var startX = null;
		var startY = null;
		viewport.addEventListener(
			'touchstart',
			function (e) {
				startX = e.touches[0].clientX;
				startY = e.touches[0].clientY;
			},
			{ passive: true },
		);
		viewport.addEventListener('touchend', function (e) {
			if (startX === null) {
				return;
			}
			var dx = e.changedTouches[0].clientX - startX;
			var dy = e.changedTouches[0].clientY - startY;
			if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
				goTo(current + (dx < 0 ? 1 : -1));
			}
			startX = null;
		});
		wrapper.classList.add('vp-slider-ready');
		goTo(0);
	}

	function initSliders() {
		$$('.image-slider-wrapper').forEach(initSlider);
	}

	/* ------------------------------------------------------------------ *
	 * 8. Boot
	 * ------------------------------------------------------------------ */
	function boot() {
		initSliders(); // first, so the reveal script sees the finished slider markup
		$$('[data-vp-header]').forEach(initHeader);
		initConsult();
		initReveal(doc);
		initImages(doc);
		initCount(doc);
		initTableOfContents();
	}

	// Re-run for content injected later (e.g. AJAX-loaded sections).
	window.VP_REFRESH = function (scope) {
		scope = scope || doc;
		initReveal(scope);
		initImages(scope);
		initCount(scope);
		$$('[data-vp-header]', scope).forEach(initHeader);

		// TOC navigation may be inserted dynamically.
		initTableOfContents();
	};
	if (doc.readyState === 'loading') {
		doc.addEventListener('DOMContentLoaded', boot);
	} else {
		boot();
	}
})();
;
/* themes/vulopilot-astra-child/assets/js/vp-motion.js */
/*!
 * VuloPilot motion (no dependencies, no React).
 * Animates the PHP sections in /template-parts:
 *   1. Engine     – data-m enter animations, score rings, counters, typing / swap / sort effects
 *   2. Widgets    – rotating words, mouse tilt, hero scanner, noise slider, how-it-works stepper,
 *                   dashboard demo, product tour, tabs, plan billing switch, table column hover,
 *                   FAQ accordion, screenshot lightbox
 * Each widget looks for data-vp="name". Call window.VP_MOTION(element) after adding markup with AJAX.
 */
(function () {
	'use strict';

	var doc = document;
	var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	var $ = function (s, c) { return (c || doc).querySelector(s); };
	var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
	var clamp = function (v) { return Math.min(1, Math.max(0, v)); };
	var reflow = function (el) { return el.offsetWidth; };
	window.VP_REVEAL_READY = true;

	/* ------------------------------------------------------------------ *
	 * Easing
	 * ------------------------------------------------------------------ */
	function bezier(x1, y1, x2, y2) {
		function a(p1, p2) { return 1 - 3 * p2 + 3 * p1; }
		function b(p1, p2) { return 3 * p2 - 6 * p1; }
		function c(p1) { return 3 * p1; }
		function calc(t, p1, p2) { return ((a(p1, p2) * t + b(p1, p2)) * t + c(p1)) * t; }
		function slope(t, p1, p2) { return 3 * a(p1, p2) * t * t + 2 * b(p1, p2) * t + c(p1); }
		return function (x) {
			if (x <= 0) return 0;
			if (x >= 1) return 1;
			var t = x;
			for (var i = 0; i < 8; i++) {
				var s = slope(t, x1, x2);
				if (Math.abs(s) < 1e-6) break;
				t -= (calc(t, x1, x2) - x) / s;
			}
			return calc(t, y1, y2);
		};
	}
	var EASE = {
		out: function (t) { return 1 - Math.pow(1 - t, 3); },
		vp: bezier(0.22, 1, 0.36, 1),
		inout: bezier(0.65, 0, 0.35, 1)
	};

	/** Tween a number. Returns a stop function. */
	function tween(from, to, ms, ease, onUpdate, onDone) {
		var t0 = null, raf = 0, stopped = false;
		if (reduce || ms <= 0) { onUpdate(to); if (onDone) onDone(); return function () {}; }
		function step(t) {
			if (stopped) return;
			if (t0 === null) t0 = t;
			var p = Math.min(1, (t - t0) / ms);
			onUpdate(from + (to - from) * (ease || EASE.out)(p));
			if (p < 1) raf = requestAnimationFrame(step); else if (onDone) onDone();
		}
		raf = requestAnimationFrame(step);
		return function () { stopped = true; cancelAnimationFrame(raf); };
	}

	/* ------------------------------------------------------------------ *
	 * 1. Engine: units = [data-m], .vp-ring, [data-fx]
	 * ------------------------------------------------------------------ */
	var UNITS = '[data-m], .vp-ring, [data-fx]';

	function num(el, to, ms, suffix) {
		if (el._vpStop) el._vpStop();
		suffix = suffix || '';
		el._vpStop = tween(0, to, ms, EASE.out, function (v) { el.textContent = Math.round(v) + suffix; });
	}

	function setInitial(el) {
		if (el.classList.contains('vp-ring')) {
			var arc = $('.vp-ring-arc', el), n = $('.vp-ring-num', el);
			if (arc) arc.style.strokeDashoffset = '100';
			if (n) { if (n._vpStop) n._vpStop(); n.textContent = '0'; }
			return;
		}
		if (el.hasAttribute('data-fx')) { fxReset(el); }
		if (!el.hasAttribute('data-m')) return;
		if (el.dataset.mW) el.style.width = '0';
		if (el.dataset.mH) el.style.height = '0';
		if (el.dataset.mPath) {
			el.setAttribute('pathLength', '1');
			el.style.strokeDasharray = '1';
			el.style.strokeDashoffset = '1';
		}
		if (el.dataset.mN) {
			if (el._vpStop) el._vpStop();
			el.textContent = '0';
		}
	}

	function play(el) {
		if (el.classList.contains('vp-ring')) {
			var arc = $('.vp-ring-arc', el), n = $('.vp-ring-num', el), v = parseFloat(arc ? arc.dataset.value : 0) || 0;
			if (arc) arc.style.strokeDashoffset = String(100 - v);
			if (n) num(n, Math.round(v), 1600);
			return;
		}
		if (el.hasAttribute('data-fx')) fxStart(el);
		if (!el.hasAttribute('data-m')) return;
		el.classList.add('m-in');
		if (el.dataset.mW) el.style.width = el.dataset.mW;
		if (el.dataset.mH) el.style.height = el.dataset.mH;
		if (el.dataset.mPath) el.style.strokeDashoffset = '0';
		var cs = getComputedStyle(el);
		var d = parseFloat(cs.getPropertyValue('--md')) || 0, t = parseFloat(cs.getPropertyValue('--mt')) || 0.6;
		if (el.dataset.mN) {
			var to = parseFloat(el.dataset.mN) || 0;
			setTimeout(function () { num(el, to, t * 1000); }, d * 1000);
		}
		clearTimeout(el._vpDone);
		el._vpDone = setTimeout(function () { el.classList.add('m-done'); }, (d + t) * 1000 + 60);
	}

	function reset(el) {
		clearTimeout(el._vpDone);
		el.classList.add('m-reset');
		var arc = el.classList.contains('vp-ring') ? $('.vp-ring-arc', el) : null;
		if (arc) arc.classList.add('m-reset');
		el.classList.remove('m-in', 'm-done');
		setInitial(el);
		reflow(el);
		el.classList.remove('m-reset');
		if (arc) { reflow(arc); arc.classList.remove('m-reset'); }
	}

	var io = null;
	/* Zero-size units (bars that grow from 0) are watched through their parent. */
	function observe(el) {
		if (!io) { play(el); return; }
		var target = (el.dataset.mW || el.dataset.mH) && el.parentElement ? el.parentElement : el;
		var list = target._vpWatch || (target._vpWatch = []);
		if (list.indexOf(el) < 0) list.push(el);
		io.unobserve(target);
		io.observe(target);
	}
	if ('IntersectionObserver' in window && !reduce) {
		io = new IntersectionObserver(function (entries) {
			entries.forEach(function (en) {
				if (!en.isIntersecting) return;
				var t = en.target, list = t._vpWatch || [];
				io.unobserve(t);
				t._vpWatch = [];
				list.forEach(play);
			});
		}, { rootMargin: '0px 0px -40px 0px', threshold: 0 });
	}

	/** Units inside scope (and scope itself). */
	function unitsOf(scope) {
		var list = $$(UNITS, scope);
		if (scope.matches && scope.matches(UNITS)) list.unshift(scope);
		return list;
	}

	/** Restart every animation inside scope (used when a tab / step / screen is shown again). */
	function replay(scope) {
		unitsOf(scope).forEach(function (el) { reset(el); observe(el); });
	}

	function initEngine(scope) {
		var loads = [];
		unitsOf(scope).forEach(function (el) {
			if (el._vpUnit) return;
			el._vpUnit = true;
			if (el.hasAttribute('data-fx')) fxInit(el);
			el.classList.add('m-reset');
			setInitial(el);
			if (el.getAttribute('data-m') === 'load') loads.push(el); else observe(el);
		});
		reflow(doc.body);
		unitsOf(scope).forEach(function (el) { el.classList.remove('m-reset'); });
		requestAnimationFrame(function () { requestAnimationFrame(function () { loads.forEach(play); }); });
	}

	/* Effects: type (typewriter), swap (before → after after N s), sort (rank list after N s) */
	function fxInit(el) {
		var kind = el.getAttribute('data-fx');
		if (kind === 'type') el._vpText = el.textContent.replace(/\s+/g, ' ').trim();
		if (kind === 'sort') {
			var ul = $('ul', el);
			el._vpOrder = ul ? $$(':scope > li', ul) : [];
		}
	}

	function setSwapped(el, on) {
		el.classList.toggle('is-swapped', on);
		$$('[data-when]', el).forEach(function (w) {
			if (w.closest('[data-fx]') !== el) return;
			var show = (w.getAttribute('data-when') === 'after') === on;
			if (show && w.hidden) { w.hidden = false; replay(w); } else if (!show) w.hidden = true;
		});
	}

	function sortList(el, sorted) {
		var ul = $('ul', el);
		if (!ul) return;
		var items = el._vpOrder.slice();
		var first = items.map(function (li) { return li.getBoundingClientRect().top; });
		var next = sorted ? items.slice().sort(function (a, b) { return a.dataset.rank - b.dataset.rank; }) : items;
		next.forEach(function (li) { ul.appendChild(li); });
		items.forEach(function (li, i) {
			var badge = $('[data-rank-badge]', li);
			if (badge) {
				badge.textContent = sorted ? String(parseInt(li.dataset.rank, 10) + 1) : '·';
				badge.style.background = sorted ? li.dataset.color : 'var(--line)';
				badge.style.color = sorted ? '#fff' : 'var(--muted)';
			}
			if (!sorted || reduce) { li.style.transform = ''; return; }
			var dy = first[i] - li.getBoundingClientRect().top;
			li.style.transition = 'none';
			li.style.transform = 'translateY(' + dy + 'px)';
			reflow(li);
			li.style.transition = '';
			li.style.transform = '';
		});
	}

	function fxReset(el) {
		clearTimeout(el._vpT);
		clearInterval(el._vpI);
		var kind = el.getAttribute('data-fx');
		if (kind === 'type' && el._vpText !== undefined) el.textContent = '';
		if (kind === 'swap' || kind === 'sort') setSwapped(el, false);
		if (kind === 'sort' && el._vpOrder) sortList(el, false);
	}

	function fxStart(el) {
		fxReset(el);
		var kind = el.getAttribute('data-fx');
		var after = (parseFloat(el.getAttribute('data-after')) || 0) * 1000;
		if (kind === 'type') {
			var text = el._vpText || '', i = 0, step = parseInt(el.getAttribute('data-step'), 10) || 2, ms = parseInt(el.getAttribute('data-ms'), 10) || 40;
			var node = doc.createTextNode(''), caret = doc.createElement('span');
			caret.className = 'caret';
			caret.textContent = '▍';
			el.textContent = '';
			el.appendChild(node);
			el.appendChild(caret);
			if (reduce) { node.nodeValue = text; caret.remove(); return; }
			el._vpI = setInterval(function () {
				i = Math.min(text.length, i + step);
				node.nodeValue = text.slice(0, i);
				if (i >= text.length) { clearInterval(el._vpI); caret.remove(); }
			}, ms);
		}
		if (kind === 'swap') el._vpT = setTimeout(function () { setSwapped(el, true); }, after);
		if (kind === 'sort') el._vpT = setTimeout(function () { setSwapped(el, true); sortList(el, true); }, after);
	}

	/* ------------------------------------------------------------------ *
	 * Helpers for widgets
	 * ------------------------------------------------------------------ */
	function swapClasses(el, on, onCls, offCls) {
		if (!el) return;
		(onCls || '').split(/\s+/).forEach(function (c) { if (c) el.classList.toggle(c, on); });
		(offCls || '').split(/\s+/).forEach(function (c) { if (c) el.classList.toggle(c, !on); });
	}

	/** Moving highlight behind the active button of a [data-pill-group]. */
	function placePill(group, btn, instant) {
		var pill = $(':scope > .vp-pill', group);
		if (!pill || !btn) return;
		if (instant || !pill.classList.contains('is-on')) pill.classList.add('no-anim');
		pill.style.transform = 'translate(' + btn.offsetLeft + 'px,' + btn.offsetTop + 'px)';
		pill.style.width = btn.offsetWidth + 'px';
		pill.style.height = btn.offsetHeight + 'px';
		reflow(pill);
		pill.classList.remove('no-anim');
		pill.classList.add('is-on');
	}
	function pillWatch(group, getActive) {
		var go = function () { placePill(group, getActive(), true); };
		go();
		window.addEventListener('resize', go);
		if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(go);
		if ('IntersectionObserver' in window) {
			var o = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { go(); o.disconnect(); } });
			o.observe(group);
		}
	}

	/** Show one panel of a set, hide the rest, and replay its animations. */
	function showPanel(panels, match) {
		panels.forEach(function (p) {
			var on = match(p);
			if (on && p.hidden) { replay(p); p.hidden = false; } else if (!on) p.hidden = true;
		});
	}

	/* ------------------------------------------------------------------ *
	 * 2. Widgets
	 * ------------------------------------------------------------------ */
	var W = {};

	/* Rotating words in the hero heading */
	W.rotator = function (el) {
		var items = $$('[data-rot-item]', el), i = 0, ms = parseInt(el.dataset.interval, 10) || 2600;
		if (items.length < 2) return;
		setInterval(function () {
			items[i].classList.remove('is-on');
			i = (i + 1) % items.length;
			items[i].classList.add('is-on');
		}, ms);
	};

	/* Mouse tilt / parallax. data-tilt="x:-30:30 rx:6:-6 ry:-8:8" on children. data-tilt-local = relative to the element. */
	W.tilt = function (el) {
		if (reduce || window.matchMedia('(hover: none)').matches) return;
		var local = el.hasAttribute('data-tilt-local');
		var targets = $$('[data-tilt]', el).map(function (t) {
			var spec = {};
			t.getAttribute('data-tilt').split(/\s+/).forEach(function (p) {
				var a = p.split(':');
				if (a.length === 3) spec[a[0]] = [parseFloat(a[1]), parseFloat(a[2])];
			});
			var m = (t.getAttribute('style') || '').match(/perspective\((\d+)px\)/);
			return { el: t, spec: spec, persp: m ? m[1] : 0 };
		});
		var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
		var map = function (v, r) { return r[0] + (v + 1) / 2 * (r[1] - r[0]); };
		function frame() {
			cx += (tx - cx) * 0.08;
			cy += (ty - cy) * 0.08;
			if (Math.abs(tx - cx) < 0.001 && Math.abs(ty - cy) < 0.001) { cx = tx; cy = ty; raf = 0; } else raf = requestAnimationFrame(frame);
			targets.forEach(function (t) {
				var s = t.spec, tr = '';
				if (t.persp) tr += 'perspective(' + t.persp + 'px) ';
				if (s.x) tr += 'translateX(' + map(cx, s.x).toFixed(2) + 'px) ';
				if (s.rx) tr += 'rotateX(' + map(cy, s.rx).toFixed(2) + 'deg) ';
				if (s.ry) tr += 'rotateY(' + map(cx, s.ry).toFixed(2) + 'deg)';
				t.el.style.transform = tr.trim();
			});
		}
		var kick = function () { if (!raf) raf = requestAnimationFrame(frame); };
		el.addEventListener('mousemove', function (e) {
			if (local) {
				var r = el.getBoundingClientRect();
				tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
				ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
			} else {
				tx = (e.clientX / window.innerWidth - 0.5) * 2;
				ty = (e.clientY / window.innerHeight - 0.5) * 2;
			}
			kick();
		});
		if (local) el.addEventListener('mouseleave', function () { tx = 0; ty = 0; kick(); });
	};

	/* Hero graphic: problems turn into ticks one by one, the score rises, then it starts over */
	W.scanner = function (el) {
		var marks = $$('[data-mark]', el), score = $('[data-score]', el), bar = $('[data-scorebar]', el);
		var start = parseInt(el.dataset.start, 10) || 58, step = parseInt(el.dataset.step, 10) || 9, t = 0;
		function render() {
			var o = Math.min(t, marks.length), s = start + o * step;
			marks.forEach(function (m, i) {
				var done = i < o;
				$('[data-ping]', m).hidden = done;
				$('[data-num]', m).hidden = done;
				$('[data-tick]', m).hidden = !done;
				swapClasses($('[data-badge]', m), done, 'bg-sage', 'bg-rose');
			});
			if (score) score.textContent = s;
			if (bar) bar.style.height = s + '%';
		}
		if (reduce) { t = marks.length; render(); return; }
		setInterval(function () { t = t >= marks.length + 2 ? 0 : t + 1; render(); }, 1100);
	};

	/* Problem section: drag from noise to signal */
	W.noise = function (el) {
		var chips = $$('[data-chip]', el), rows = $$('[data-row]', el), rowsBox = $('[data-rows]', el);
		var range = $('[data-range]', el), hint = $('[data-hint]', el), n = $('[data-n]', el), label = $('[data-n-label]', el);
		var btn = $('[data-replay]', el), icPlay = $('[data-ic-play]', el), icReplay = $('[data-ic-replay]', el);
		var signal = parseInt(el.dataset.signalCount, 10) || rows.length, stop = null, a = 0;
		function render(v) {
			a = v;
			var cnt = Math.round(100 * (1 - clamp((a - 0.05) / 0.8))), r = clamp((a - 0.5) / 0.4);
			chips.forEach(function (c, u) {
				var d = clamp((a - u * 0.012) / 0.55), x = +c.dataset.x, y = +c.dataset.y, rot = +c.dataset.r;
				c.style.left = (x + (42 - x) * d) + '%';
				c.style.top = (y + (46 - y) * d) + '%';
				c.style.opacity = 1 - d;
				c.style.transform = 'rotate(' + (rot * (1 - d)) + 'deg) scale(' + (1 - d * 0.6) + ')';
				c.style.filter = 'blur(' + (d * 4) + 'px)';
			});
			rows.forEach(function (row, u) {
				var d = clamp((r - u * 0.18) / 0.5);
				row.style.opacity = d;
				row.style.transform = 'translateY(' + ((1 - d) * 24) + 'px) scale(' + (0.94 + d * 0.06) + ')';
			});
			if (rowsBox) rowsBox.style.pointerEvents = r > 0.8 ? 'auto' : 'none';
			if (hint) hint.style.opacity = 1 - r;
			n.textContent = cnt > 0 ? cnt : signal;
			n.style.color = cnt > 0 ? 'var(--rose)' : 'var(--sage)';
			label.textContent = cnt > 0 ? label.dataset.noise : label.dataset.signal;
			range.value = Math.round(a * 100);
			range.style.background = 'linear-gradient(90deg, var(--sage) ' + (a * 100) + '%, var(--line) ' + (a * 100) + '%)';
			icPlay.hidden = a >= 1;
			icReplay.hidden = a < 1;
		}
		function run() {
			if (stop) stop();
			render(0);
			var timer = setTimeout(function () { stop = tween(0, 1, 4200, EASE.inout, render); }, 500);
			stop = function () { clearTimeout(timer); };
		}
		range.addEventListener('input', function () { if (stop) stop(); render(range.value / 100); });
		btn.addEventListener('click', run);
		render(0);
		if ('IntersectionObserver' in window) {
			var o = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { o.disconnect(); run(); } }, { threshold: 0.4 });
			o.observe(el);
		} else run();
	};

	/* How it works: five steps that play by themselves (paused while hovered) */
	W.stepper = function (el) {
		var btns = $$('[data-step-btn]', el), panels = $$('[data-panel]', el), bar = $('[data-bar]', el), next = $('[data-next]', el);
		var status = $('[data-status]', el), ms = parseInt(el.dataset.interval, 10) || 5600, last = btns.length - 1;
		var cur = 0, paused = false, timer = 0;
		var CUR = 'border-sage bg-sage text-white shadow-[0_10px_30px_-8px_rgba(0,41,145,.6)]',
			DONE = 'border-sage bg-sage-soft text-sage',
			TODO = 'border-line bg-surface text-muted group-hover:border-sage/50';
		function schedule() {
			clearTimeout(timer);
			if (!paused) timer = setTimeout(function () { go((cur + 1) % btns.length); }, ms);
			if (next) {
				var show = cur < last && !paused;
				next.hidden = !show;
				if (show) {
					next.style.left = (cur / last * 100) + '%';
					next.classList.remove('vp-step-next');
					reflow(next);
					next.classList.add('vp-step-next');
				}
			}
			if (status) status.textContent = paused ? status.dataset.pause : status.dataset.play;
		}
		function go(i) {
			cur = i;
			if (bar) bar.style.width = (last ? cur / last * 100 : 0) + '%';
			btns.forEach(function (b, l) {
				var isCur = l === cur, done = l < cur, ic = $('[data-step-ic]', b);
				b.setAttribute('aria-current', isCur ? 'true' : 'false');
				[CUR, DONE, TODO].forEach(function (s) { s.split(' ').forEach(function (c) { ic.classList.remove(c); }); });
				(isCur ? CUR : done ? DONE : TODO).split(' ').forEach(function (c) { ic.classList.add(c); });
				$('[data-ic-step]', b).hidden = done;
				$('[data-ic-done]', b).hidden = !done;
				$('[data-halo]', b).hidden = !isCur;
				swapClasses($('[data-step-num]', b), isCur, 'text-sage', 'text-muted');
				swapClasses($('[data-step-label]', b), isCur, 'text-ink', 'text-muted');
			});
			showPanel(panels, function (p) { return +p.getAttribute('data-panel') === cur; });
			schedule();
		}
		btns.forEach(function (b, i) { b.addEventListener('click', function () { go(i); }); });
		$('[data-prev]', el).addEventListener('click', function () { go((cur + last) % (last + 1)); });
		$('[data-next-btn]', el).addEventListener('click', function () { go((cur + 1) % (last + 1)); });
		el.addEventListener('mouseenter', function () { paused = true; schedule(); });
		el.addEventListener('mouseleave', function () { paused = false; schedule(); });
		if (bar) bar.classList.add('vp-step-bar');
		go(0);
	};

	/* Dashboard demo */
	W.dash = function (el) {
		var data = JSON.parse(el.getAttribute('data-vp-data') || '{}'), tabsData = data.tabs || {}, txt = data.text || {};
		var tabs = $$('[data-tab]', el), group = $('[data-pill-group]', el);
		var ring = $('.vp-ring', el), good = $('[data-good]', el), sub = $('[data-sub]', el), chart = $('[data-chart]', el);
		var vals = $$('[data-tile-val]', el), bars = $$('[data-tile-bar]', el), open = $('[data-open]', el);
		var tasks = $$('[data-task]', el), scanBtn = $('[data-scan]', el), layer = $('[data-scan-layer]', el);
		var tab = tabs.length ? tabs[0].dataset.tab : '', approved = [], scanning = false;

		function chartSvg(pts, key) {
			var n = pts.length, xy = pts.map(function (v, i) { return [n > 1 ? i / (n - 1) * 520 : 0, 150 - (v - 20) / 80 * 134 - 8]; });
			var d = xy.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
			var h = '<svg viewBox="0 0 520 150" class="h-40 w-full" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="g-' + key + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sage)" stop-opacity=".28"></stop><stop offset="1" stop-color="var(--sage)" stop-opacity="0"></stop></linearGradient></defs>';
			for (var l = 0; l < 4; l++) { var y = 150 / 4 * l + 8; h += '<line x1="0" x2="520" y1="' + y + '" y2="' + y + '" stroke="var(--line)" stroke-dasharray="3 5"></line>'; }
			h += '<path d="' + d + ' L520,150 L0,150 Z" fill="url(#g-' + key + ')" data-m="view" style="--fo:0;--md:.5s;--mt:.8s"></path>';
			h += '<path d="' + d + '" fill="none" stroke="var(--sage)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" data-m="view" data-m-path="1" style="--mt:1.2s;--me:ease-out"></path>';
			xy.forEach(function (p, i) { h += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i === n - 1 ? 5 : 3) + '" fill="var(--surface)" stroke="var(--sage)" stroke-width="2" data-m="view" style="--fs:0;--md:' + (0.3 + i * 0.1).toFixed(2) + 's"></circle>'; });
			return h + '</svg>';
		}
		function setRing(v) {
			var arc = $('.vp-ring-arc', ring), n = $('.vp-ring-num', ring);
			arc.dataset.value = v;
			n.dataset.n = v;
			replay(ring);
		}
		function render(tabChanged) {
			var d = tabsData[tab], r = approved.length * 3;
			if (!d) return;
			var overall = Math.min(100, d.overall + r);
			setRing(overall);
			good.textContent = overall >= 80 ? txt.good : txt.needs;
			sub.textContent = (txt.sub || '%s').replace('%s', tab);
			if (tabChanged) {
				chart.innerHTML = chartSvg(d.line, tab.replace(/\s/g, ''));
				initEngine(chart);
			}
			vals.forEach(function (v, i) {
				var x = Math.min(100, d.tiles[i] + (i === 0 ? r : 0));
				if (v.textContent !== String(x)) { v.textContent = x; replay(v); }
				var b = bars[i];
				if (b && b.dataset.mW !== x + '%') { b.dataset.mW = x + '%'; replay(b); }
			});
			open.textContent = tasks.length - approved.length;
		}
		tabs.forEach(function (b) {
			b.addEventListener('click', function () {
				if (tab === b.dataset.tab) return;
				tab = b.dataset.tab;
				tabs.forEach(function (x) {
					var on = x === b;
					x.setAttribute('aria-pressed', on ? 'true' : 'false');
					swapClasses($('span', x), on, 'text-bg', 'text-muted hover:text-ink');
				});
				placePill(group, b);
				render(true);
			});
		});
		if (group) pillWatch(group, function () { return $('[data-tab][aria-pressed="true"]', el); });
		tasks.forEach(function (li, i) {
			var btn = $('[data-approve]', li), dot = $('[data-dot]', li), text = $('[data-task-text]', li);
			btn.addEventListener('click', function () {
				var on = approved.indexOf(i) < 0;
				approved = on ? approved.concat(i) : approved.filter(function (x) { return x !== i; });
				dot.style.background = on ? 'var(--sage)' : dot.dataset.color;
				swapClasses(text, on, 'text-muted line-through', '');
				swapClasses(btn, on, 'bg-sage-soft text-sage', 'bg-ink text-bg hover:bg-sage');
				$('[data-when="before"]', btn).hidden = on;
				$('[data-when="after"]', btn).hidden = !on;
				render(false);
			});
		});
		if (scanBtn) scanBtn.addEventListener('click', function () {
			if (scanning) return;
			scanning = true;
			var label = $('[data-scan-label]', scanBtn);
			$('[data-when="before"]', scanBtn).hidden = true;
			$('[data-when="after"]', scanBtn).hidden = false;
			label.textContent = txt.scanning;
			var line = doc.createElement('div');
			line.className = 'vp-scan-once pointer-events-none absolute inset-x-0 z-10 h-16 -translate-y-1/2 bg-gradient-to-b from-transparent via-sage/15 to-transparent';
			layer.appendChild(line);
			setTimeout(function () {
				scanning = false;
				line.remove();
				$('[data-when="before"]', scanBtn).hidden = false;
				$('[data-when="after"]', scanBtn).hidden = true;
				label.textContent = txt.scan;
			}, 2200);
		});
	};

	/* Product tour: groups, screens and numbered hotspots */
	W.tour = function (el) {
		var order = (el.dataset.order || '').split(','), ms = parseInt(el.dataset.interval, 10) || 4200;
		var screens = $$('[data-screen]', el), titles = $$('[data-screen-title]', el), lists = $$('[data-screen-list]', el);
		var groups = $$('[data-group]', el), mobiles = $$('[data-mobile-group]', el), pos = $('[data-pos]', el);
		var hoverBox = $('[data-tilt-local]', el) || el;
		var key = order[0], hs = 0, paused = false, timer = 0;

		function hotspotsCount() {
			var p = screens.filter(function (s) { return s.dataset.screen === key; })[0];
			return p ? $$('[data-hs-wrap]', p).length : 0;
		}
		function setHs(i) {
			hs = i;
			var p = screens.filter(function (s) { return s.dataset.screen === key; })[0];
			var list = lists.filter(function (l) { return l.dataset.screenList === key; })[0];
			if (p) $$('[data-hs-wrap]', p).forEach(function (w, j) {
				var on = j === hs, tip = $('[data-hs-tip]', w);
				$('[data-hs-ping]', w).hidden = !on;
				swapClasses($('[data-hs-dot]', w), on, 'bg-flare', 'bg-sage');
				if (on && tip.hidden) { replay(tip); tip.hidden = false; } else if (!on) tip.hidden = true;
			});
			if (list) $$('[data-hs-card]', list).forEach(function (c, j) {
				var on = j === hs;
				swapClasses(c, on, 'border-sage/40 bg-surface shadow-[0_16px_36px_-26px_rgba(0,41,145,.6)]', 'border-line bg-surface/50 hover:bg-surface');
				swapClasses($('[data-hs-dot]', c), on, 'bg-flare', 'bg-sage');
			});
		}
		function restart() {
			clearInterval(timer);
			timer = setInterval(function () {
				var n = hotspotsCount();
				if (!paused && n > 1) setHs((hs + 1) % n);
			}, ms);
		}
		function go(k) {
			key = k;
			showPanel(screens, function (p) { return p.dataset.screen === k; });
			titles.forEach(function (t) { t.hidden = t.dataset.screenTitle !== k; });
			lists.forEach(function (l) { l.hidden = l.dataset.screenList !== k; });
			groups.forEach(function (g) {
				var on = g.dataset.group.split(',').indexOf(k) > -1, btn = $('button', g), chev = $('svg.lucide-chevron-right', btn);
				swapClasses(g, on, 'is-active border-sage/30 bg-surface shadow-[0_18px_40px_-28px_rgba(0,41,145,.5)]', 'border-transparent hover:bg-surface/70');
				swapClasses($('[data-group-ic]', g), on, 'bg-sage text-white', 'bg-sage-soft text-sage');
				if (chev) swapClasses(chev, on, 'rotate-90 text-sage', '');
				$$('[data-sub]', g).forEach(function (s) {
					var sel = s.dataset.sub === k;
					swapClasses($('[data-sub-bg]', s), !sel, 'opacity-0', '');
					swapClasses($('[data-sub-dot]', s), sel, 'bg-sage', 'bg-line');
					swapClasses($('[data-sub-label]', s), sel, 'font-semibold text-sage', 'text-muted');
				});
			});
			mobiles.forEach(function (m) {
				m.hidden = m.dataset.mobileGroup.split(',').indexOf(k) < 0;
				$$('[data-chip]', m).forEach(function (c) { swapClasses(c, c.dataset.chip === k, 'bg-ink text-bg', 'border border-line text-muted'); });
			});
			if (pos) pos.textContent = order.indexOf(k) + 1;
			setHs(0);
			restart();
		}
		el.addEventListener('click', function (e) {
			var t = e.target.closest('[data-go], [data-hs], [data-prev], [data-next-btn]');
			if (!t || !el.contains(t)) return;
			if (t.hasAttribute('data-go')) go(t.getAttribute('data-go'));
			else if (t.hasAttribute('data-hs')) setHs(parseInt(t.getAttribute('data-hs'), 10));
			else {
				var i = order.indexOf(key) + (t.hasAttribute('data-prev') ? -1 : 1);
				go(order[(i + order.length) % order.length]);
			}
		});
		hoverBox.addEventListener('mouseenter', function () { paused = true; });
		hoverBox.addEventListener('mouseleave', function () { paused = false; });
		restart();
	};

	/* Tabs with a moving highlight: [data-tab] buttons + [data-panel] panels (Features section) */
	W.tabs = function (el) {
		var group = $('[data-pill-group]', el), btns = $$('[data-tab]', el), panels = $$('[data-panel]', el);
		btns.forEach(function (b) {
			b.addEventListener('click', function () {
				btns.forEach(function (x) {
					var on = x === b;
					x.setAttribute('aria-pressed', on ? 'true' : 'false');
					swapClasses(x, on, x.dataset.on, x.dataset.off);
				});
				placePill(group, b);
				showPanel(panels, function (p) { return p.getAttribute('data-panel') === b.getAttribute('data-tab'); });
			});
		});
		if (group) pillWatch(group, function () { return $('[data-tab][aria-pressed="true"]', el); });
	};

	/* Plans: Monthly / Yearly */
	W.billing = function (el) {
		var group = $('[data-pill-group]', el), btns = $$('[data-tab]', el), prices = $$('[data-price]', el), ctas = $$('[data-plan-cta]', el), yearly = false;
		function setCtas() {
			ctas.forEach(function (a) {
				var href = yearly ? a.dataset.hrefYearly : a.dataset.hrefMonthly;
				if (href) a.setAttribute('href', href);
			});
		}
		setCtas();
		btns.forEach(function (b) {
			b.addEventListener('click', function () {
				var y = b.dataset.tab === 'yearly';
				if (y === yearly) return;
				yearly = y;
				btns.forEach(function (x) {
					var on = x === b;
					x.setAttribute('aria-pressed', on ? 'true' : 'false');
					swapClasses($('span', x), on, 'text-bg', 'text-muted');
				});
				placePill(group, b);
				$$('[data-when]', el).forEach(function (w) { w.hidden = (w.getAttribute('data-when') === 'after') !== yearly; });
				prices.forEach(function (p) {
					if (p._vpStop) p._vpStop();
					var from = parseFloat(p.textContent) || 0, to = parseFloat(yearly ? p.dataset.yearly : p.dataset.monthly);
					p._vpStop = tween(from, to, 450, EASE.vp, function (v) { p.textContent = Math.round(v); });
				});
				setCtas();
			});
		});
		if (group) pillWatch(group, function () { return $('[data-tab][aria-pressed="true"]', el); });
	};

	/* Comparison table: highlight a column on hover */
	W.colhover = function (el) {
		var cells = $$('[data-col][data-hl]', el), cur = null;
		function set(col) {
			if (col === cur) return;
			cells.forEach(function (c) {
				var on = c.dataset.col === col;
				c.dataset.hl.split(' ').forEach(function (k) { c.classList.toggle(k, on); });
			});
			cur = col;
		}
		cells.forEach(function (c) {
			c.addEventListener('mouseenter', function () { set(c.dataset.col); });
			c.addEventListener('mouseleave', function () { set(null); });
		});
	};

	/* FAQ accordion: one answer open at a time */
	function initAccordion(acc) {
		if (acc._vpReady) return;
		acc._vpReady = true;
		var ease = 'cubic-bezier(.22,1,.36,1)';
		function toggle(btn, open) {
			var body = btn.closest('h3').nextElementSibling, ic = $('svg', btn);
			btn.setAttribute('aria-expanded', open ? 'true' : 'false');
			if (ic) ic.classList.toggle('rotate-45', open);
			body.style.transition = 'none';
			if (open) {
				body.hidden = false;
				body.style.height = '0px';
				body.style.opacity = '0';
				var h = body.scrollHeight;
				reflow(body);
				body.style.transition = 'height .3s ' + ease + ', opacity .3s ' + ease;
				body.style.height = h + 'px';
				body.style.opacity = '1';
				setTimeout(function () { if (btn.getAttribute('aria-expanded') === 'true') { body.style.transition = 'none'; body.style.height = ''; } }, 320);
			} else {
				body.style.height = body.scrollHeight + 'px';
				reflow(body);
				body.style.transition = 'height .3s ' + ease + ', opacity .3s ' + ease;
				body.style.height = '0px';
				body.style.opacity = '0';
				setTimeout(function () { if (btn.getAttribute('aria-expanded') === 'false') body.hidden = true; }, 320);
			}
		}
		var btns = $$('[data-vp-acc-btn]', acc);
		btns.forEach(function (b) {
			b.addEventListener('click', function () {
				var open = b.getAttribute('aria-expanded') !== 'true';
				btns.forEach(function (x) { if (x !== b && x.getAttribute('aria-expanded') === 'true') toggle(x, false); });
				toggle(b, open);
			});
		});
	}

	/* Screenshot lightbox */
	function initLightbox() {
		if (doc._vpLightbox) return;
		doc._vpLightbox = true;
		doc.addEventListener('click', function (e) {
			var btn = e.target.closest ? e.target.closest('[data-vp-lightbox]') : null;
			if (!btn) return;
			var img = $('img', btn);
			if (!img) return;
			e.preventDefault();
			var lb = doc.createElement('div'), prev = doc.activeElement;
			lb.className = 'vp-shot-lb';
			lb.setAttribute('role', 'dialog');
			lb.setAttribute('aria-modal', 'true');
			lb.setAttribute('aria-label', img.alt || 'Screenshot');
			lb.innerHTML = '<button type="button" aria-label="Close"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>';
			var big = doc.createElement('img');
			big.src = img.currentSrc || img.src;
			big.alt = img.alt;
			big.width = img.width;
			big.height = img.height;
			lb.appendChild(big);
			var close = function () {
				lb.classList.remove('is-open');
				doc.body.style.overflow = '';
				doc.removeEventListener('keydown', key);
				setTimeout(function () { lb.remove(); }, 250);
				if (prev && prev.focus) prev.focus();
			};
			var key = function (ev) { if (ev.key === 'Escape') close(); };
			lb.addEventListener('click', close);
			big.addEventListener('click', function (ev) { ev.stopPropagation(); });
			doc.addEventListener('keydown', key);
			doc.body.appendChild(lb);
			doc.body.style.overflow = 'hidden';
			requestAnimationFrame(function () { lb.classList.add('is-open'); $('button', lb).focus(); });
		});
	}

	/* ------------------------------------------------------------------ *
	 * Boot
	 * ------------------------------------------------------------------ */
	function init(scope) {
		scope = scope || doc;
		$$('[data-vp]', scope).forEach(function (el) {
			var name = el.getAttribute('data-vp');
			if (!W[name] || el._vpWidget) return;
			el._vpWidget = true;
			try { W[name](el); } catch (err) { if (window.console) console.warn('[vp-motion ' + name + ']', err); }
		});
		$$('[data-vp-accordion]', scope).forEach(initAccordion);
		initEngine(scope === doc ? doc.body : scope);
		initLightbox();
	}
	window.VP_MOTION = init;
	window.VP_MOTION_REPLAY = replay;

	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', function () { init(); });
	else init();
})();

;
/* themes/vulopilot-astra-child/graphic/js/vp-graphics.js */
/*!
 * VuloPilot graphics (2.1) – plain JavaScript, no dependencies.
 * Widgets for the graphics in graphic/parts, found by data-vpg="name":
 *   scan  – the features-hub scan list (rows finish one by one, then it starts again)
 *   flip  – two views that swap on their own; clicking a tab keeps it
 *   tabs  – tabs that move to the next one on their own; hover pauses, click picks
 *   loop  – plays the animations inside again every few seconds while visible
 * Enter animations, typing and before/after swaps come from vp-motion.js (window.VP_MOTION_REPLAY).
 * Call window.VP_GRAPHICS(element) after adding markup with AJAX.
 */
(function () {
	'use strict';

	var doc = document;
	var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	var $ = function (s, c) { return (c || doc).querySelector(s); };
	var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
	var replay = function (el) { if (window.VP_MOTION_REPLAY) window.VP_MOTION_REPLAY(el); };

	/** Run fn(true) when el scrolls into view and fn(false) when it leaves. */
	function whenVisible(el, fn) {
		if (!('IntersectionObserver' in window)) { fn(true); return; }
		var io = new IntersectionObserver(function (entries) {
			entries.forEach(function (e) { fn(e.isIntersecting); });
		}, { threshold: 0.15 });
		io.observe(el);
	}

	var W = {};

	/* Features hub: scan rows one after another, hold the result, start again. */
	W.scan = function (el) {
		var rows = $$('[data-row]', el), bar = $('[data-bar]', el), shown = $('[data-shown]', el);
		var total = $('[data-total]', el), status = $('[data-status]', el);
		var step = parseInt(el.dataset.step, 10) || 450, hold = parseInt(el.dataset.hold, 10) || 8;
		var n = rows.length, done = 0, timer = 0;
		function render() {
			var s = Math.min(done, n), sum = 0;
			rows.forEach(function (r, i) {
				r.classList.toggle('is-ready', i < s);
				if (i < s) sum += parseInt(r.dataset.n, 10) || 0;
			});
			if (bar) bar.style.width = (s / n * 100) + '%';
			if (shown) shown.textContent = s;
			if (total) total.textContent = sum;
			var finished = s === n;
			el.classList.toggle('is-running', !finished);
			if (status) status.textContent = finished ? el.dataset.done : el.dataset.scanning;
		}
		if (reduce) return;
		whenVisible(el, function (on) {
			clearInterval(timer);
			if (!on) return;
			timer = setInterval(function () { done = done >= n + hold ? 0 : done + 1; render(); }, step);
		});
		done = 0;
		render();
	};

	/* Two (or more) views that swap on their own. */
	W.flip = function (el) {
		var tabs = $$('[data-flip-tab]', el), panels = $$('[data-flip-panel]', el);
		var ms = parseInt(el.dataset.interval, 10) || 4200, cur = 0, held = false, timer = 0;
		function go(i) {
			cur = i;
			tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
			panels.forEach(function (p, k) {
				var on = k === i;
				if (on && !p.classList.contains('is-on')) { p.classList.add('is-on'); replay(p); } else if (!on) p.classList.remove('is-on');
			});
		}
		tabs.forEach(function (t, i) { t.addEventListener('click', function () { held = true; clearInterval(timer); go(i); }); });
		if (reduce) return;
		whenVisible(el, function (on) {
			clearInterval(timer);
			if (on && !held) timer = setInterval(function () { go((cur + 1) % panels.length); }, ms);
		});
	};

	/* Tabs that advance on their own. */
	W.tabs = function (el) {
		var tabs = $$('[data-vpg-tab]', el), panels = $$('[data-vpg-panel]', el);
		var ms = parseInt(el.dataset.interval, 10) || 4000, cur = 0, held = false, hover = false, visible = false, timer = 0;
		el.style.setProperty('--vpg-ms', ms / 1000 + 's');
		function playing() { return visible && !held && !hover && !reduce; }
		function schedule() {
			clearTimeout(timer);
			var on = playing();
			el.classList.remove('is-playing');
			if (!on) return;
			void el.offsetWidth; // restart the progress line
			el.classList.add('is-playing');
			timer = setTimeout(function () { go((cur + 1) % tabs.length); }, ms);
		}
		function go(i) {
			cur = i;
			tabs.forEach(function (t, k) { t.classList.toggle('is-on', k === i); t.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
			panels.forEach(function (p, k) {
				var on = k === i;
				if (on && !p.classList.contains('is-on')) { p.classList.add('is-on'); replay(p); } else if (!on) p.classList.remove('is-on');
			});
			schedule();
		}
		tabs.forEach(function (t, i) { t.addEventListener('click', function () { held = true; go(i); }); });
		el.addEventListener('mouseenter', function () { hover = true; schedule(); });
		el.addEventListener('mouseleave', function () { hover = false; schedule(); });
		whenVisible(el, function (on) { visible = on; schedule(); });
	};

	/* Play the animations inside again every few seconds while the graphic is on screen. */
	W.loop = function (el) {
		var ms = parseInt(el.dataset.every, 10) || 10000, timer = 0, hover = false;
		if (reduce) return;
		el.addEventListener('mouseenter', function () { hover = true; });
		el.addEventListener('mouseleave', function () { hover = false; });
		whenVisible(el, function (on) {
			clearInterval(timer);
			if (on) timer = setInterval(function () { if (!hover && !doc.hidden) replay(el); }, ms);
		});
	};

	function init(scope) {
		scope = scope || doc;
		var list = $$('[data-vpg]', scope);
		if (scope.getAttribute && scope.getAttribute('data-vpg')) list.unshift(scope);
		list.forEach(function (el) {
			var name = el.getAttribute('data-vpg');
			if (!W[name] || el._vpgWidget) return;
			el._vpgWidget = true;
			try { W[name](el); } catch (err) { if (window.console) console.warn('[vp-graphics ' + name + ']', err); }
		});
	}
	window.VP_GRAPHICS = init;

	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', function () { init(); });
	else init();
})();

;
/* wp-includes/js/comment-reply.min.js */
/*! This file is auto-generated */
window.addComment=function(v){var I,C,h,E=v.document,b={commentReplyClass:"comment-reply-link",commentReplyTitleId:"reply-title",cancelReplyId:"cancel-comment-reply-link",commentFormId:"commentform",temporaryFormId:"wp-temp-form-div",parentIdFieldId:"comment_parent",postIdFieldId:"comment_post_ID"},e=v.MutationObserver||v.WebKitMutationObserver||v.MozMutationObserver,i="querySelector"in E&&"addEventListener"in v,n=!!E.documentElement.dataset;function t(){o(),e&&new e(d).observe(E.body,{childList:!0,subtree:!0})}function o(e){if(i&&(I=g(b.cancelReplyId),C=g(b.commentFormId),I)){I.addEventListener("click",l);function t(e){if((e.metaKey||e.ctrlKey)&&13===e.keyCode&&"a"!==E.activeElement.tagName.toLowerCase())return C.removeEventListener("keydown",t),e.preventDefault(),C.submit.click(),!1}C&&C.addEventListener("keydown",t);for(var n=function(e){var t=b.commentReplyClass;e&&e.childNodes||(e=E);e=E.getElementsByClassName?e.getElementsByClassName(t):e.querySelectorAll("."+t);return e}(e),o=0,d=n.length;o<d;o++)n[o].addEventListener("click",r)}}function l(e){var t,n,o=g(b.temporaryFormId);o&&h&&(g(b.parentIdFieldId).value="0",t=o.textContent,o.parentNode.replaceChild(h,o),this.style.display="none",n=(o=(o=g(b.commentReplyTitleId))&&o.firstChild)&&o.nextSibling,o&&o.nodeType===Node.TEXT_NODE&&t&&(n&&"A"===n.nodeName&&n.id!==b.cancelReplyId&&(n.style.display=""),o.textContent=t),e.preventDefault())}function r(e){var t=g(b.commentReplyTitleId),t=t&&t.firstChild.textContent,n=this,o=a(n,"belowelement"),d=a(n,"commentid"),i=a(n,"respondelement"),l=a(n,"postid"),n=a(n,"replyto")||t;o&&d&&i&&l&&!1===v.addComment.moveForm(o,d,i,l,n)&&e.preventDefault()}function d(e){for(var t=e.length;t--;)if(e[t].addedNodes.length)return void o()}function a(e,t){return n?e.dataset[t]:e.getAttribute("data-"+t)}function g(e){return E.getElementById(e)}return i&&"loading"!==E.readyState?t():i&&v.addEventListener("DOMContentLoaded",t,!1),{init:o,moveForm:function(e,t,n,o,d){var i,l,r,a,m,c,s,e=g(e),n=(h=g(n),g(b.parentIdFieldId)),y=g(b.postIdFieldId),p=g(b.commentReplyTitleId),u=(p=p&&p.firstChild)&&p.nextSibling;if(e&&h&&n){void 0===d&&(d=p&&p.textContent),a=h,m=b.temporaryFormId,c=g(m),s=(s=g(b.commentReplyTitleId))?s.firstChild.textContent:"",c||((c=E.createElement("div")).id=m,c.style.display="none",c.textContent=s,a.parentNode.insertBefore(c,a)),o&&y&&(y.value=o),n.value=t,I.style.display="",e.parentNode.insertBefore(h,e.nextSibling),p&&p.nodeType===Node.TEXT_NODE&&(u&&"A"===u.nodeName&&u.id!==b.cancelReplyId&&(u.style.display="none"),p.textContent=d),I.onclick=function(){return!1};try{for(var f=0;f<C.elements.length;f++)if(i=C.elements[f],l=!1,"getComputedStyle"in v?r=v.getComputedStyle(i):E.documentElement.currentStyle&&(r=i.currentStyle),(i.offsetWidth<=0&&i.offsetHeight<=0||"hidden"===r.visibility)&&(l=!0),"hidden"!==i.type&&!i.disabled&&!l){i.focus();break}}catch(e){}return!1}}}}(window);
;
/* plugins/kadence-blocks/includes/assets/js/kb-table-of-contents.min.js */
!function(){"use strict";function a(){function b(a,b){this.scrollLeft=a,this.scrollTop=b}function g(a){if(null===a||"object"!=typeof a||void 0===a.behavior||"auto"===a.behavior||"instant"===a.behavior)return!0;if("object"==typeof a&&"smooth"===a.behavior)return!1;throw new TypeError("behavior member of ScrollOptions "+a.behavior+" is not a valid value for enumeration ScrollBehavior.")}function f(a,b){return"Y"===b?a.clientHeight+e<a.scrollHeight:"X"===b?a.clientWidth+e<a.scrollWidth:void 0}function j(a,b){const c=d.getComputedStyle(a,null)["overflow"+b];return"auto"===c||"scroll"===c}function k(a){let b,f,g,h,j=(u()-a.startTime)/o;h=j=1<j?1:j,b=.5*(1-Math.cos(Math.PI*h)),f=a.startX+(a.x-a.startX)*b,g=a.startY+(a.y-a.startY)*b,a.method.call(a.scrollable,f,g),f===a.x&&g===a.y||d.requestAnimationFrame(k.bind(d,a))}function a(g,i,e){let j,l,n,o;const r=u();g===m.body?(j=d,l=d.scrollX||d.pageXOffset,n=d.scrollY||d.pageYOffset,o=q.scroll):(j=g,l=g.scrollLeft,n=g.scrollTop,o=b),k({scrollable:j,method:o,startTime:r,startX:l,startY:n,x:i,y:e})}const d=window,m=document;if(!("scrollBehavior"in m.documentElement.style&&!0!==d.__forceSmoothScrollPolyfill__)){var h,n=d.HTMLElement||d.Element,o=468,q={scroll:d.scroll||d.scrollTo,scrollBy:d.scrollBy,elementScroll:n.prototype.scroll||b,scrollIntoView:n.prototype.scrollIntoView},u=d.performance&&d.performance.now?d.performance.now.bind(d.performance):Date.now,e=(h=d.navigator.userAgent,new RegExp("MSIE |Trident/|Edge/").test(h)?1:0);d.scroll=d.scrollTo=function(){void 0!==arguments[0]&&(!0===g(arguments[0])?q.scroll.call(d,void 0===arguments[0].left?"object"==typeof arguments[0]?d.scrollX||d.pageXOffset:arguments[0]:arguments[0].left,void 0===arguments[0].top?void 0===arguments[1]?d.scrollY||d.pageYOffset:arguments[1]:arguments[0].top):a.call(d,m.body,void 0===arguments[0].left?d.scrollX||d.pageXOffset:~~arguments[0].left,void 0===arguments[0].top?d.scrollY||d.pageYOffset:~~arguments[0].top))},d.scrollBy=function(){void 0!==arguments[0]&&(g(arguments[0])?q.scrollBy.call(d,void 0===arguments[0].left?"object"==typeof arguments[0]?0:arguments[0]:arguments[0].left,void 0===arguments[0].top?void 0===arguments[1]?0:arguments[1]:arguments[0].top):a.call(d,m.body,~~arguments[0].left+(d.scrollX||d.pageXOffset),~~arguments[0].top+(d.scrollY||d.pageYOffset)))},n.prototype.scroll=n.prototype.scrollTo=function(){if(void 0!==arguments[0])if(!0!==g(arguments[0])){const b=arguments[0].left,c=arguments[0].top;a.call(this,this,void 0===b?this.scrollLeft:~~b,void 0===c?this.scrollTop:~~c)}else{if("number"==typeof arguments[0]&&void 0===arguments[1])throw new SyntaxError("Value could not be converted");q.elementScroll.call(this,void 0===arguments[0].left?"object"==typeof arguments[0]?this.scrollLeft:~~arguments[0]:~~arguments[0].left,void 0===arguments[0].top?void 0===arguments[1]?this.scrollTop:~~arguments[1]:~~arguments[0].top)}},n.prototype.scrollBy=function(){void 0!==arguments[0]&&(!0===g(arguments[0])?q.elementScroll.call(this,void 0===arguments[0].left?~~arguments[0]+this.scrollLeft:~~arguments[0].left+this.scrollLeft,void 0===arguments[0].top?~~arguments[1]+this.scrollTop:~~arguments[0].top+this.scrollTop):this.scroll({left:~~arguments[0].left+this.scrollLeft,top:~~arguments[0].top+this.scrollTop,behavior:arguments[0].behavior}))},n.prototype.scrollIntoView=function(){if(!0!==g(arguments[0])){const b=function(a){for(;a!==m.body&&!1===(c=f(b=a,"Y")&&j(b,"Y"),d=f(b,"X")&&j(b,"X"),c||d);)a=a.parentNode||a.host;let b,c,d;return a}(this),c=b.getBoundingClientRect(),e=this.getBoundingClientRect();b===m.body?d.scrollBy({left:e.left,top:e.top,behavior:"smooth"}):(a.call(this,b,b.scrollLeft+e.left-c.left,b.scrollTop+e.top-c.top),"fixed"!==d.getComputedStyle(b).position&&d.scrollBy({left:c.left,top:c.top,behavior:"smooth"}))}else q.scrollIntoView.call(this,void 0===arguments[0]||arguments[0])}}}"object"==typeof exports&&"undefined"!=typeof module?module.exports={polyfill:a}:a()}(),function(){"use strict";window.kadenceTOC={initAddAnchors(){const a=JSON.parse(kadence_blocks_toc.headings);for(let b=0;b<a.length;b++){const c=document.querySelectorAll("h"+a[b].level);if(!c.length)return;const d=encodeURIComponent(a[b].content).toString().normalize().replace(/[^\w\s]/gi,"");for(let e,f=0;f<c.length;f++){e=c[f].textContent.replace(/×/g,"x").replace(/–/g,"-").replace(/—/g,"-").replace(/…/g,"...").replace(/′/g,"'").replace(/’/g,"'").replace(/‘/g,"'").replace(/“/g,"\"").replace(/”/g,"\""),e=encodeURIComponent(e).toString().normalize().replace(/[^\w\s]/gi,"");const g=encodeURIComponent(c[f].getAttribute("data-alt-title")).toString().normalize().replace(/[^\w\s]/gi,"");if((d===e||d===g)&&!c[f].getAttribute("id")){c[f].setAttribute("id",a[b].anchor);break}}}},toggleAttribute(a,b,c,d){c===void 0&&(c=!0),d===void 0&&(d=!1),a.getAttribute(b)===c?a.setAttribute(b,d):a.setAttribute(b,c)},toggleClass(a,b,c){b===void 0&&(b="active"),c===void 0&&(c="hidden"),a.classList.contains(b)?(a.classList.remove(b),a.classList.add(c)):(a.classList.add(b),a.classList.remove(c))},initCollapse(){const a=document.querySelectorAll(".kb-collapsible-toc");if(a.length)for(let c=0;c<a.length;c++){var b=a[c].querySelector(".kb-table-of-contents-toggle");b.onclick=()=>{window.kadenceTOC.toggleAttribute(b,"aria-expanded","true","false"),window.kadenceTOC.toggleAttribute(b,"aria-label",kadence_blocks_toc.collapseText,kadence_blocks_toc.expandText),window.kadenceTOC.toggleClass(a[c],"kb-toc-toggle-active","kb-toc-toggle-hidden")}}},scrollToElement(a,b,c=!0){const d=Math.floor(a.getBoundingClientRect().top)-b;window.scrollBy({top:d,left:0,behavior:"smooth"}),a.tabIndex="-1",a.focus({preventScroll:!0}),c&&window.history.pushState("","","#"+a.id)},initScroll(){const a=document.querySelectorAll(".kb-toc-smooth-scroll");if(a.length)for(let c=0;c<a.length;c++){var b=parseInt(a[c].getAttribute("data-scroll-offset"));const d=a[c].querySelectorAll("a.kb-table-of-contents__entry");for(let a=0;a<d.length;a++)d[a].onclick=a=>{if(a.target.getAttribute("href"))var c=a.target;else{var c=a.target.closest("a");if(!c)return;if(!c.getAttribute("href"))return}const d=c.getAttribute("href").substring(c.getAttribute("href").indexOf("#")),e=document.getElementById(d.replace("#",""));e&&(a.preventDefault(),window.kadenceTOC.scrollToElement(e,b))}}},initScrollSpy(){if("function"==typeof Gumshoe){const b=document.querySelectorAll(".wp-block-kadence-tableofcontents[data-scroll-spy=\"true\"]");if(!b.length)return;const c=[];for(let d=0;d<b.length;d++){var a=parseInt(b[d].getAttribute("data-scroll-offset"));c[d]=new Gumshoe("."+b[d].classList[2]+" .kb-table-of-content-list a",{nested:!0,nestedClass:"active-parent",offset(){return a?a:0}})}}},init(){window.kadenceTOC.initAddAnchors(),window.kadenceTOC.initCollapse(),window.kadenceTOC.initScroll(),window.kadenceTOC.initScrollSpy()}},"loading"===document.readyState?document.addEventListener("DOMContentLoaded",window.kadenceTOC.init):window.kadenceTOC.init()}();
;
/* plugins/kadence-blocks/includes/assets/js/gumshoe.min.js */
/*!
 * gumshoejs v5.1.2
 * A simple, framework-agnostic scrollspy script.
 * (c) 2019 Chris Ferdinandi
 * MIT License
 * http://github.com/cferdinandi/gumshoe
 */(function(a,b){"function"==typeof define&&define.amd?define([],function(){return b(a)}):"object"==typeof exports?module.exports=b(a):a.Gumshoe=b(a)})("undefined"==typeof global?"undefined"==typeof window?this:window:global,function(a){"use strict";const b={navClass:"active",contentClass:"active",nested:!1,nestedClass:"active",offset:0,reflow:!1,events:!0},c=function(){const a={};return Array.prototype.forEach.call(arguments,function(b){for(const c in b){if(!b.hasOwnProperty(c))return;a[c]=b[c]}}),a},d=function(a,b,c){if(c.settings.events){const d=new CustomEvent(a,{bubbles:!0,cancelable:!0,detail:c});b.dispatchEvent(d)}},e=function(a){let b=0;if(a.offsetParent)for(;a;)b+=a.offsetTop,a=a.offsetParent;return 0<=b?b:0},f=function(a){a&&a.sort(function(a,b){const c=e(a.content),d=e(b.content);return c<d?-1:1})},g=function(a){return"function"==typeof a.offset?parseFloat(a.offset()):parseFloat(a.offset)},h=function(){return Math.max(document.body.scrollHeight,document.documentElement.scrollHeight,document.body.offsetHeight,document.documentElement.offsetHeight,document.body.clientHeight,document.documentElement.clientHeight)},j=function(b,c,d){const e=b.getBoundingClientRect();if(d)return parseInt(e.bottom,10)<(a.innerHeight||document.documentElement.clientHeight);const f=g(c);return parseInt(e.top,10)<=f},k=function(){return!!(a.innerHeight+a.pageYOffset>=h())},l=function(a,b){return!!(k()&&j(a.content,b,!0))},m=function(a,b){const c=a[a.length-1];if(l(c,b))return c;for(let c=a.length-1;0<=c;c--)if(j(a[c].content,b))return a[c]};var n=function(a,b){if(b.nested&&a.parentNode){const c=a.parentNode.closest("li");c&&(c.classList.remove(b.nestedClass),n(c,b))}};const o=function(a,b){if(a){const c=a.nav.closest("li");c&&(c.classList.remove(b.navClass),a.content.classList.remove(b.contentClass),n(c,b),d("gumshoeDeactivate",c,{link:a.nav,content:a.content,settings:b}))}};var p=function(a,b){if(b.nested){const c=a.parentNode.closest("li");c&&(c.classList.add(b.nestedClass),p(c,b))}};const q=function(a,b){if(a){const c=a.nav.closest("li");c&&(c.classList.add(b.navClass),a.content.classList.add(b.contentClass),p(c,b),d("gumshoeActivate",c,{link:a.nav,content:a.content,settings:b}))}};return function(d,e){const g={};let h,i,j,k,l;g.setup=function(){h=document.querySelectorAll(d),i=[],Array.prototype.forEach.call(h,function(a){const b=document.getElementById(decodeURIComponent(a.hash.substr(1)));b&&i.push({nav:a,content:b})}),f(i)},g.detect=function(){const a=m(i,l);return a?void(j&&a.content===j.content||(o(j,l),q(a,l),j=a)):void(j&&(o(j,l),j=null))};const n=function(b){k&&a.cancelAnimationFrame(k),k=a.requestAnimationFrame(g.detect)},p=function(b){k&&a.cancelAnimationFrame(k),k=a.requestAnimationFrame(function(){f(i),g.detect()})};g.destroy=function(){j&&o(j,l),a.removeEventListener("scroll",n,!1),l.reflow&&a.removeEventListener("resize",p,!1),i=null,h=null,j=null,k=null,l=null};return function(){l=c(b,e||{}),g.setup(),g.detect(),a.addEventListener("scroll",n,!1),l.reflow&&a.addEventListener("resize",p,!1)}(),g}});
;
/* themes/vulopilot-astra-child/blocks/checklist/view.js */
/* Interactive checklist block: progress saved in localStorage under "chk:<id>" (same key as the Next.js site). */
(function () {
	var ON = ['border-sage/40', 'bg-sage-soft/60'], OFF = ['border-line', 'bg-surface', 'hover:border-ink/30'];
	var BOX_ON = ['border-sage', 'bg-sage', 'text-white'], BOX_OFF = ['border-line'];
	function swap(el, add, rem) { rem.forEach(function (c) { el.classList.remove(c); }); add.forEach(function (c) { el.classList.add(c); }); }
	function init(root) {
		if (root.dataset.vpReady) return;
		root.dataset.vpReady = '1';
		var key = 'chk:' + root.getAttribute('data-vp-chk');
		var items = [].slice.call(root.querySelectorAll('[data-vp-chk-item]'));
		var ring = root.querySelector('[data-vp-chk-ring]');
		var pctEl = root.querySelector('[data-vp-chk-pct]');
		var countEl = root.querySelector('[data-vp-chk-count]');
		var msgEl = root.querySelector('[data-vp-chk-msg]');
		var C = parseFloat(ring.getAttribute('stroke-dasharray'));
		var done = [];
		try { done = JSON.parse(localStorage.getItem(key) || '[]') || []; } catch (e) {}
		var seen = false, raf = 0;

		function animateRing(pct) {
			// Same as <Ring key={pct}>: restart from 0 and run for 1.6s with ease-out.
			cancelAnimationFrame(raf);
			ring.style.transition = 'none';
			ring.setAttribute('stroke-dashoffset', C);
			var t0 = null, dur = 1600;
			var step = function (t) {
				if (!t0) t0 = t;
				var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 2);
				ring.setAttribute('stroke-dashoffset', C * (1 - (pct / 100) * e));
				pctEl.textContent = Math.round(pct * e);
				if (p < 1) raf = requestAnimationFrame(step);
			};
			raf = requestAnimationFrame(step);
		}
		function render(anim) {
			var total = items.length, n = 0;
			items.forEach(function (b) {
				var on = done.indexOf(b.getAttribute('data-vp-chk-item')) > -1;
				if (on) n++;
				b.setAttribute('aria-pressed', on ? 'true' : 'false');
				swap(b, on ? ON : OFF, on ? OFF : ON);
				swap(b.querySelector('.vp-chk-box'), on ? BOX_ON : BOX_OFF, on ? BOX_OFF : BOX_ON);
				b.querySelector('.vp-chk-tick').hidden = !on;
				var t = b.querySelector('.vp-chk-text');
				t.classList.toggle('line-through', on); t.classList.toggle('text-muted', on);
			});
			var pct = total ? Math.round((n / total) * 100) : 0;
			countEl.textContent = root.dataset.count.replace('{done}', n).replace('{total}', total);
			msgEl.textContent = pct === 100 ? root.dataset.complete : root.dataset.progress;
			if (anim) animateRing(pct);
		}
		function save() { try { localStorage.setItem(key, JSON.stringify(done)); } catch (e) {} }
		items.forEach(function (b) {
			b.addEventListener('click', function () {
				var v = b.getAttribute('data-vp-chk-item'), i = done.indexOf(v);
				if (i > -1) done.splice(i, 1); else done.push(v);
				save(); render(true);
			});
		});
		var reset = root.querySelector('[data-vp-chk-reset]');
		if (reset) reset.addEventListener('click', function () { done = []; save(); render(true); });
		// Download: a plain-text copy of the checklist with the visitor's ticks ([x] done, [ ] to do).
		var dlBtn = root.querySelector('[data-vp-chk-download]');
		if (dlBtn) dlBtn.addEventListener('click', function () {
			var title = root.dataset.title || document.title, n = 0, lines = [];
			[].forEach.call(root.querySelectorAll('[data-vp-chk-group]'), function (g) {
				var name = g.getAttribute('data-vp-chk-group');
				if (name) lines.push('', name.toUpperCase());
				[].forEach.call(g.querySelectorAll('[data-vp-chk-item]'), function (b) {
					var v = b.getAttribute('data-vp-chk-item'), on = done.indexOf(v) > -1;
					if (on) n++;
					lines.push((on ? '[x] ' : '[ ] ') + v);
				});
			});
			var text = [title, n + ' of ' + items.length + ' done', location.href.split('#')[0]].concat(lines).join('\r\n') + '\r\n';
			var url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
			var a = document.createElement('a');
			a.href = url; a.download = root.getAttribute('data-vp-chk') + '.txt';
			document.body.appendChild(a); a.click(); a.remove();
			setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
		});
		render(false);
		// First ring animation when it scrolls into view (whileInView, once).
		if ('IntersectionObserver' in window) {
			var io = new IntersectionObserver(function (en) {
				if (en[0].isIntersecting && !seen) { seen = true; io.disconnect(); render(true); }
			});
			io.observe(ring.closest('svg'));
		} else render(true);
	}
	function boot() { [].forEach.call(document.querySelectorAll('[data-vp-chk]'), init); }
	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

;