/* js/inline-get-a-quote-f3a1.js */
(function(){var f=document.getElementById('quote');if(!f||!f.elements)return;
var LAB={"Custom LMS development": {"who": "Who learns", "connect": "Connect it to", "size": "How many learners"}, "AI learning platform": {"platform": "Your platform", "jobs": "What it should do", "who": "Who uses it"}, "LMS branding and UI design": {"platform": "Your platform", "areas": "What needs work", "assets": "Your brand"}, "Theme development for Moodle": {"start": "Start from", "pages": "Pages to design", "version": "Your Moodle"}, "Plugin development for Moodle": {"does": "What it should do", "who": "Who uses it", "version": "Your Moodle"}, "LMS migration and upgrades": {"from": "Moving from", "to": "Moving to", "keep": "What must come across"}, "Commerce integrations": {"store": "Your store", "what": "What you sell", "gateway": "Your gateway"}, "API development and integrations": {"lms": "Your LMS", "systems": "Connect it to", "what": "What should happen"}, "Technical consulting": {"need": "What you need", "platform": "Where you are", "size": "How many learners"}, "Payment gateway integration": {"platform": "Your platform", "gateway": "Your gateway", "pricing": "How you charge"}},PAGE={"Custom LMS development": "custom-lms-development.html", "AI learning platform": "ai-learning-platform.html", "LMS branding and UI design": "lms-branding-ui-design.html", "Theme development for Moodle": "theme-development-for-moodle.html", "Plugin development for Moodle": "plugin-development-for-moodle.html", "LMS migration and upgrades": "lms-migration-upgrades.html", "Commerce integrations": "commerce-integrations.html", "API development and integrations": "api-development-integrations.html", "Technical consulting": "technical-consulting.html", "Payment gateway integration": "payment-gateway-integration.html"},E=f.elements;
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function list(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1]}
function picked(g){return [].map.call(f.querySelectorAll('[data-g="'+g+'"] [aria-pressed="true"]'),function(b){return b.dataset.v})}
function fill(dl,rows){dl.textContent='';rows.forEach(function(r){var t=document.createElement('dt'),d=document.createElement('dd');t.textContent=r[0];d.textContent=r[1];dl.appendChild(t);dl.appendChild(d)})}
/* A plan carried over from a service page: ?service=...&key=value */
var P=new URLSearchParams(location.search),svc=(P.get('service')||'').trim(),rows=[];
if(!svc&&(P.get('gateway')||P.get('pricing')))svc='Payment gateway integration';
var KNOWN=LAB[svc];
P.forEach(function(v,k){v=(v||'').trim();if(k==='service'||!v)return;
 if(KNOWN){if(!KNOWN[k])return}else if(/^(utm_|gclid$|fbclid$|msclkid$|ref$|_ga)/.test(k))return;
 rows.push([KNOWN?KNOWN[k]:cap(k.replace(/_/g,' ')),cap(v)])});
if(svc||rows.length){
 document.getElementById('qf-plan').hidden=false;
 document.getElementById('qf-plan-svc').textContent=svc||'Your plan';
 fill(document.getElementById('qf-plan-rows'),rows);
 var ed=document.getElementById('qf-plan-edit');if(PAGE[svc])ed.href=PAGE[svc]+'#plan';else ed.hidden=true;
 E.plan.value=(svc?'Service: '+svc+'\n':'')+rows.map(function(r){return r[0]+': '+r[1]}).join('\n');
 document.getElementById('qf-dl').textContent='Anything else we should know?';E.details.placeholder='Deadlines, systems we haven’t covered, or anything else.';
 [].forEach.call(f.querySelectorAll('[data-g="services"] button'),function(b){if(b.dataset.v.toLowerCase()===svc.toLowerCase()){b.setAttribute('aria-pressed','true');
  var i=b.querySelector('svg,.qf-ec');if(i)document.getElementById('qf-plan-ic').appendChild(i.cloneNode(true))}});
 if(!document.getElementById('qf-plan-ic').firstChild)document.getElementById('qf-plan-ic').style.display='none';
}
function err(id,on,el){var p=document.getElementById('err-'+id);if(p)p.hidden=!on;if(el)el.setAttribute('aria-invalid',on?'true':'false')}
f.addEventListener('click',function(e){var b=e.target.closest('button[data-v]');if(!b)return;var g=b.closest('[data-g]');
 if(g.hasAttribute('data-single')){[].forEach.call(g.querySelectorAll('button[data-v]'),function(x){x.setAttribute('aria-pressed',x===b&&x.getAttribute('aria-pressed')!=='true'?'true':'false')})}
 else b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');
 if(g.dataset.g==='services')err('svc',false)});
function emailOk(){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(E.email.value.trim())}
E.first_name.addEventListener('input',function(){if(this.value.trim())err('first',false,this)});
E.email.addEventListener('input',function(){if(emailOk())err('email',false,this)});
E.details.addEventListener('input',function(){if(this.value.trim())err('det',false,this)});
f.addEventListener('submit',function(e){e.preventDefault();if(E.website.value)return;
 var s=picked('services'),first=null;
 function chk(id,el,bad,focus){err(id,bad,el);if(bad&&!first)first=focus||el}
 chk('svc',null,!s.length,f.querySelector('[data-g="services"] button'));
 chk('det',E.details,s.length===1&&s[0]==='Something else'&&!E.details.value.trim());
 chk('first',E.first_name,!E.first_name.value.trim());
 chk('email',E.email,!emailOk());
 if(first){first.focus();return}
 E.services.value=s.join(', ');E.start.value=picked('start').join('');E.budget.value=picked('budget').join('');
 if(f.dataset.endpoint){f.action=f.dataset.endpoint;f.submit();return}
 var out=[['Services',list(s)]].concat(rows);
 if(E.start.value)out.push(['Start',E.start.value]);if(E.budget.value)out.push(['Budget',E.budget.value]);
 fill(document.getElementById('qf-done-rows'),out);
 document.getElementById('qf-done-h').textContent='Thanks, '+E.first_name.value.trim()+'. Your brief is with our team.';
 f.classList.add('is-sent');var d=document.getElementById('qf-done');d.hidden=false;d.focus();
 if(f.getBoundingClientRect().top<0)f.scrollIntoView({block:'start'})});
})();

;