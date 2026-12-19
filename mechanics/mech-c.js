/* Mechanics course, module C: lessons 9-12 (electrics, hybrid & EV, diagnosis, final project) */
window.XL=window.XL||[];
(function(){
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=(k,txt)=>`<button class="t" data-k="${k}">${txt}</button>`;
const saveS=()=>{try{localStorage.setItem('mechcourse-v1',JSON.stringify(window.__S()))}catch(e){}};
const rot=(el,deg,cx,cy)=>el&&el.setAttribute('transform',`rotate(${deg.toFixed(1)} ${cx} ${cy})`);

/* ======================= Lesson 9: electrics ======================= */
XL.push({n:9,
 intro:`<p>לפני שהמנוע מסתובב אפילו פעם אחת, הכול מתחיל ב${T('c_bat','מצבר')}: קופסה של ${T('c_volt','12 וולט')} עם שישה תאים של עופרת וחומצה, כל אחד כ-2.1 וולט. כשמסובבים מפתח או לוחצים על START, ה${T('c_sol','סולנואיד')} סוגר מגע עבה ושולח זרם עצום, מאות ${T('c_amp','אמפר')}, ל${T('c_starter','מתנע')}: מנוע חשמלי קטן וחזק שגלגל שיניים שלו נכנס לגלגל התנופה ומסובב את המנוע עד שהוא נדלק. בגלל הזרם הזה, יכולת ההתנעה של מצבר נמדדת ב${T('c_cca','CCA')}.</p>
 <p>מרגע שהמנוע פועל, התפקיד עובר ל${T('c_alt','אלטרנטור')}. הוא מסתובב בעזרת רצועה מגל הארכובה, מייצר חשמל לכל הרכב (פנסים, מזגן, מחשבים) ובמקביל טוען בחזרה את המצבר. לכן במנוע פועל המתח במצבר עולה ל-13.8 עד 14.7 וולט. אם האלטרנטור מפסיק לטעון, הרכב ממשיך לנסוע על המצבר בלבד, עד שהוא מתרוקן ונכבה באמצע הדרך.</p>
 <p>כל הצרכנים מחוברים דרך ${T('c_fuse','נתיכים')}, שנשרפים בכוונה כשיש קצר ומגינים על החוטים מפני שריפה, ודרך ${T('c_relay','ממסרים')}, מתגים חשמליים שמאפשרים לזרם קטן מהמתג בלוח להפעיל זרם גדול למאוורר או לצופר. הכלי הכי חשוב לאבחון כל זה זול ופשוט: ${T('c_mm','מולטימטר')}.</p>`,
 simTitle:'מעבדת המולטימטר',
 simText:`<p>המולטימטר מחובר להדקי המצבר. בחר רכב, סובב מפתח, כבה, והדלק צרכנים, ועקוב אחרי המתח במסך ובגרף. כשתבין את שלושת המצבים (כבוי, התנעה, פועל), עבור ל״רכב מסתורי״: מדוד, ואבחן מה הבעיה. אבחן נכון שני רכבים מסתוריים כדי לסמן את השלב.</p>`,
 simLabel:'אבחנתי רכבים במולטימטר',
 sim(el,done){
  const SC={good:{n:'רכב תקין',off:12.62,crank:10.4,run:14.2},weak:{n:'מצבר חלש',off:12.05,crank:8.6,run:14.55},alt:{n:'אלטרנטור לא טוען',off:12.55,crank:10.3,run:null},dead:{n:'מצבר מת',off:11.3,crank:6.4,run:undefined}};
  const CARS=[['good','תקין'],['weak','מצבר חלש'],['alt','אלטרנטור לא טוען'],['myst','רכב מסתורי ?']];
  const DX=[['good','הכול תקין'],['weak','מצבר חלש'],['alt','אלטרנטור לא טוען'],['dead','מצבר מת']];
  const WHY={good:'מנוח 12.6 וולט, התנעה שלא יורדת מתחת ל-9.6 וטעינה של כ-14.2 במנוע פועל: מערכת חשמל בריאה.',
   weak:'במנוח רק כ-12 וולט, ובהתנעה המתח צונח מתחת ל-9.6. המצבר לא מחזיק עומס. האלטרנטור דווקא טוען חזק, כי הוא מנסה למלא מצבר רעב.',
   alt:'המצבר מלא והתנעה תקינה, אבל במנוע פועל המתח לא עולה מעל 12.5 ואף יורד, ונורית המצבר בלוח דולקת. האלטרנטור לא טוען.',
   dead:'11.3 וולט במנוח זה מצבר ריק לגמרי, ובניסיון התנעה המתח קורס והסולנואיד רק מקליק. המנוע לא מגיע למצב ״פועל״ בכלל.'};
  el.innerHTML=`<div class="simgrid"><div class="stage">
   <svg viewBox="0 0 400 250" aria-label="מצבר, מולטימטר ומנוע">
    <rect x="230" y="150" width="155" height="92" rx="10" fill="#2a2f37"/>
    <path d="M254 166 L338 175 M254 196 L338 217" stroke="#6b7280" stroke-width="4"/>
    <g id="m9alt"><circle cx="262" cy="181" r="16" fill="#3a3f47" stroke="#9aa3ad" stroke-width="3"/><path d="M262 167v28M248 181h28" stroke="#9aa3ad" stroke-width="3"/></g>
    <g id="m9crk"><circle cx="340" cy="196" r="22" fill="#3a3f47" stroke="#9aa3ad" stroke-width="3"/><path d="M340 176v40M320 196h40" stroke="#9aa3ad" stroke-width="3"/></g>
    <g id="m9str"><circle cx="300" cy="226" r="10" fill="#3a3f47" stroke="#ffb347" stroke-width="3" stroke-dasharray="4 3"/></g>
    <text x="262" y="214" text-anchor="middle" fill="#aeb5be" font-size="12">אלטרנטור</text>
    <text x="300" y="168" text-anchor="middle" fill="#aeb5be" font-size="12">מנוע</text>
    <text x="268" y="238" text-anchor="middle" fill="#ffb347" font-size="12">מתנע</text>
    <path d="M62 120 C62 150 200 150 290 222" fill="none" stroke="#c0392b" stroke-width="6" opacity=".7"/>
    <path d="M158 120 C170 140 210 150 232 160" fill="none" stroke="#4a505a" stroke-width="6"/>
    <rect x="30" y="118" width="160" height="104" rx="10" fill="#3a3f47"/><rect x="30" y="118" width="160" height="18" rx="6" fill="#4a505a"/>
    <rect x="50" y="104" width="24" height="16" rx="3" fill="#d23b3b"/><rect x="146" y="104" width="24" height="16" rx="3" fill="#8a919b"/>
    <text x="62" y="98" text-anchor="middle" fill="#ff6b6b" font-size="18" font-weight="700">+</text><text x="158" y="98" text-anchor="middle" fill="#c9ced6" font-size="18" font-weight="700">−</text>
    <text x="110" y="182" text-anchor="middle" fill="#eceef1" font-size="28" font-weight="700">12V</text>
    <text x="110" y="206" text-anchor="middle" fill="#aeb5be" font-size="13">מצבר</text>
    <rect x="252" y="8" width="132" height="122" rx="14" fill="#e8b928"/>
    <rect x="264" y="20" width="108" height="46" rx="6" fill="#c7d3ad"/>
    <text id="m9disp" x="318" y="54" text-anchor="middle" fill="#15181d" font-size="28" font-weight="700" font-family="monospace">12.62</text>
    <text x="318" y="82" text-anchor="middle" fill="#3a2f05" font-size="13" font-weight="700">V DC</text>
    <circle cx="318" cy="106" r="15" fill="#2a2f37"/><path d="M318 106l-7-9" stroke="#e8b928" stroke-width="3"/>
    <path d="M290 130 C290 168 62 52 62 102" fill="none" stroke="#ff4d4d" stroke-width="3"/>
    <path d="M346 130 C346 172 158 52 158 102" fill="none" stroke="#9aa3ad" stroke-width="3"/>
    <g id="m9lamp"><rect x="190" y="22" width="34" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><rect x="195" y="17" width="6" height="5" fill="currentColor"/><rect x="213" y="17" width="6" height="5" fill="currentColor"/><path d="M196 33h7M199.5 29.5v7M211 33h7" stroke="currentColor" stroke-width="2.2"/></g>
    <text x="207" y="62" text-anchor="middle" fill="#aeb5be" font-size="11">נורית טעינה</text>
   </svg>
   <svg viewBox="0 0 400 100" aria-label="גרף מתח לאורך זמן" style="margin-top:8px;border-radius:8px;background:#101317">
    <g id="m9ref"></g><polyline id="m9trace" fill="none" stroke="#ff5c85" stroke-width="2.5" stroke-linejoin="round"/>
   </svg>
   <p style="margin:6px 0 0;color:#aeb5be;font-size:13px">גרף המתח של 6 השניות האחרונות</p>
  </div>
  <div class="panel">
   <b>איזה רכב בודקים?</b><div class="seg" id="m9car"></div>
   <div class="big" id="m9v" style="margin-top:14px">12.62 וולט</div>
   <p class="gstat" id="m9st">מנוע כבוי</p>
   <div class="row"><button class="btn ruby" id="m9key">סובב מפתח</button><button class="btn ghost" id="m9off">כבה מנוע</button></div>
   <label class="tog" style="margin-top:6px"><input type="checkbox" id="m9load"> פנסים, מזגן ומאוורר דולקים</label>
   <p id="m9msg" aria-live="polite" style="margin:10px 0 0"></p>
   <div id="m9diag" hidden style="margin-top:12px;padding-top:12px;border-top:1px solid var(--line)"><b>מה האבחנה שלך?</b><div class="seg" id="m9dx">${DX.map(d=>`<button data-v="${d[0]}">${d[1]}</button>`).join('')}</div><div id="m9res" aria-live="polite"></div></div>
   <p class="gstat" id="m9score" style="margin-top:8px"></p>
   <p class="note">מנוע כבוי: 12.6 מלא · 12.2 חצי · מתחת ל-12 ריק. התנעה: לא מתחת לכ-9.6. מנוע פועל: 13.8 עד 14.7.</p>
  </div></div>`;
  const yv=v=>(92-(v-6)/10*84).toFixed(1);
  $('#m9ref').innerHTML=[[14.4,'14.4 טעינה','#6ee7a0'],[12.6,'12.6 מלא','#8fb0ff'],[9.6,'9.6 מינימום בהתנעה','#ffb347']].map(([v,t,c])=>`<line x1="0" x2="400" y1="${yv(v)}" y2="${yv(v)}" stroke="${c}" stroke-width="1" stroke-dasharray="4 4" opacity=".7"/><text x="4" y="${yv(v)-3}" fill="${c}" font-size="11">${t}</text>`).join('');
  let car='good',hid='good',eng='off',ct=0,V=12.62,altV=12.4,load=false,acc=0,hist=[],solved=0,lastHid='',ang=0,sang=0,measured=new Set();
  const sc=()=>SC[car=='myst'?hid:car];
  function segCars(){$('#m9car').innerHTML=CARS.map(c=>`<button data-v="${c[0]}" class="${car==c[0]?'on':''}">${c[1]}</button>`).join('');}
  function newMyst(){const ks=Object.keys(SC).filter(k=>k!=lastHid); hid=ks[Math.floor(Math.random()*ks.length)]; lastHid=hid; measured.clear(); $('#m9res').innerHTML=''; $('#m9dx').querySelectorAll('button').forEach(b=>{b.disabled=false;b.className='';});}
  function setCar(c){car=c; eng='off'; segCars(); $('#m9diag').hidden=car!='myst'; if(car=='myst')newMyst(); noteT=0; upd();}
  function score(){$('#m9score').textContent=solved?`אבחנת נכון ${solved} רכבים מסתוריים`+(solved<2?'. עוד אחד!':'. מצוין.'):'';}
  function interp(){
   if(car=='myst') return 'מה המספר הזה אומר לך?';
   if(eng=='off') return V>=12.5?'מצבר מלא במנוח.':V>=12.3?'מצבר טעון בערך ב-75%.':V>=12.1?'מצבר טעון רק בערך בחצי.':V>=11.9?'מצבר כמעט ריק.':'מצבר ריק.';
   if(eng=='crank') return V>=9.6?'בזמן התנעה המתח יורד, כי המתנע מושך מאות אמפר. ירידה עד כ-10 וולט תקינה.':'המתח צונח מתחת ל-9.6 וולט: המצבר לא מחזיק את העומס.';
   return V>=13.6?'האלטרנטור טוען: המתח גבוה מזה של מצבר מלא, ולכן זרם נכנס אליו.':'אין טעינה! במנוע פועל צריך לראות 13.8 עד 14.7 וולט, והמתח רק יורד.';
  }
  function upd(){$('#m9st').textContent={off:'מנוע כבוי',crank:'מתניע... (המתנע מסתובב)',run:'מנוע פועל'}[eng]; $('#m9key').disabled=eng!='off'; $('#m9off').disabled=eng=='off'; $('#m9key').style.opacity=eng!='off'?.45:1; $('#m9off').style.opacity=eng=='off'?.45:1;}
  $('#m9car').addEventListener('click',e=>{const b=e.target.closest('button'); if(b)setCar(b.dataset.v);});
  $('#m9key').onclick=()=>{if(eng!='off')return; eng='crank'; ct=0; upd();};
  $('#m9off').onclick=()=>{eng='off'; upd();};
  $('#m9load').onchange=e=>{load=e.target.checked;};
  $('#m9dx').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b||b.disabled)return; const ok=b.dataset.v==hid;
   const few=measured.size<2?' טיפ: מכונאי טוב מודד גם במנוע כבוי, גם בהתנעה וגם במנוע פועל לפני שהוא קובע.':'';
   if(ok){solved++; b.className='on'; $('#m9dx').querySelectorAll('button').forEach(x=>x.disabled=true);
    $('#m9res').innerHTML=`<div class="expl"><b>נכון: ${SC[hid].n}.</b> ${WHY[hid]}${few}</div><button class="btn ruby" id="m9next">רכב מסתורי חדש</button>`;
    $('#m9next').onclick=()=>{eng='off'; upd(); newMyst();};
    score(); if(solved>=2)done();}
   else{b.disabled=true; b.style.opacity=.5; $('#m9res').innerHTML=`<div class="expl"><b>לא זה.</b> ${b.dataset.v=='good'?'משהו במספרים חורג מהטווח התקין. בדוק שוב כל מצב.':'השווה את המספרים לטווחים שבתחתית.'}${few}</div>`;}
  });
  segCars(); upd(); score();
  const disp=$('#m9disp'),big=$('#m9v'),msg=$('#m9msg'),tr=$('#m9trace'),lamp=$('#m9lamp'),altG=$('#m9alt'),crk=$('#m9crk'),str=$('#m9str');
  let lastMsg='',tx=0,note='',noteT=0;
  window.__loop(el,(dt,t)=>{
   const s=sc(); let target, rip=0;
   if(eng=='off'){target=s.off-(load?.18:0); altV=s.off-.12;}
   else if(eng=='crank'){ct+=dt; target=s.crank; rip=Math.sin(t*38)*.3;
    if(ct>2){ if(s.run===undefined){eng='off'; upd(); note='קליק... קליק... המתנע לא הצליח לסובב את המנוע.'; noteT=3.5;} else {eng='run'; upd();} }}
   else { if(s.run===null){altV=Math.max(10.8,altV-dt*(load?.05:.015)); target=altV;} else target=s.run-(load?.25:0); rip=Math.sin(t*90)*.03; }
   V+=(target-V)*Math.min(1,dt*7); const shown=V+rip;
   measured.add(eng); if(noteT>0)noteT-=dt;
   tx+=dt; if(tx>.05){tx=0; hist.push(shown); if(hist.length>120)hist.shift(); tr.setAttribute('points',hist.map((v,i)=>`${(i*400/119).toFixed(1)},${yv(Math.max(6,Math.min(16,v)))}`).join(' '));}
   disp.textContent=shown.toFixed(2); big.textContent=shown.toFixed(2)+' וולט';
   const lampOn=eng=='crank'||(eng=='run'&&s.run===null); lamp.style.color=lampOn?'#ff4d4d':'#3a3f47';
   if(eng=='crank'){sang+=dt*(s.crank<9?500:1100);} if(eng!='off'){ang+=dt*(eng=='run'?900:(s.crank<9?120:260));}
   rot(str,sang,300,226); rot(crk,ang,340,196); rot(altG,ang*2.6,262,181);
   const m=noteT>0?note:(car=='myst'?'רכב מסתורי: מדוד במנוע כבוי, בהתנעה ובמנוע פועל, ואז קבע אבחנה.':interp());
   if(m!==lastMsg){msg.textContent=m; lastMsg=m;}
  });
 },
 extra:`<h2>מה המספרים אומרים</h2>
 <div class="nums">
  <div><strong>12.6V</strong><span>מצבר מלא במנוח, אחרי כמה שעות שהרכב עמד.</span></div>
  <div><strong>12.2V</strong><span>בערך חצי. נשמע קרוב, אבל ההפרש בין מלא לריק הוא פחות מוולט אחד.</span></div>
  <div><strong>9.6V</strong><span>הגבול התחתון המקובל בזמן התנעה. מתחתיו המצבר חלש.</span></div>
  <div><strong>14.4V</strong><span>מתח טעינה טיפוסי במנוע פועל. הטווח התקין: 13.8 עד 14.7.</span></div>
 </div>
 <h3 style="margin-top:28px">מתח במנוח ומצב הטעינה</h3>
 <div class="hbars">
  <div><span>12.6 וולט ומעלה</span><i style="width:100%"></i><b>כ-100%</b></div>
  <div><span>12.4 וולט</span><i style="width:75%"></i><b>כ-75%</b></div>
  <div><span>12.2 וולט</span><i style="width:50%"></i><b>כ-50%</b></div>
  <div><span>12.0 וולט</span><i style="width:25%"></i><b>כ-25%</b></div>
  <div><span>11.9 וולט ומטה</span><i style="width:3%"></i><b>ריק, וכנראה כבר נפגע</b></div>
 </div>
 <p class="note">טבלה מקובלת למצבר עופרת-חומצה רגיל בכ-25 מעלות, אחרי מנוחה. במצבר AGM המספרים מעט גבוהים יותר.</p>
 <div class="two" style="margin-top:24px">
  <div class="card2"><h3>CCA וזרמים</h3><p>מצבר טיפוסי לרכב משפחתי הוא 60 אמפר-שעה ו-500 עד 600 CCA. המתנע מושך בהתנעה כ-150 עד 250 אמפר (בדיזל יותר), והאלטרנטור מספק בדרך כלל 90 עד 150 אמפר. מצבר מחזיק בדרך כלל 3 עד 5 שנים, ובחום של קיץ ישראלי לעיתים פחות.</p></div>
  <div class="card2"><h3>בטיחות</h3><p>מצבר טעון יכול לפלוט מימן, גז דליק. לכן את החיבור האחרון בהתנעה בכבלים עושים על מתכת חשופה במנוע, נקודת ${T('c_ground','הארקה')}, רחוק מהמצבר, כדי שניצוץ קטן לא יהיה ליד הגז. ולעולם לא נוגעים עם כלי מתכת בשני ההדקים ביחד.</p></div>
 </div>`,
 gameTitle:'משחק בנייה: התנעה בכבלים',gameLabel:'סידרתי התנעה בכבלים',
 gameText:'המצבר שלך מת, ושכן עם רכב תקין בא לעזור. סדר את השלבים בסדר הבטוח.',
 game:{type:'order',done:'ובסוף מנתקים בדיוק בסדר ההפוך: קודם השחור מהמנוע, ואחרון האדום מהרכב המת.',cards:[
  {k:'c_park',t:'מקרבים ומכבים',d:'שני הרכבים כבויים, בלם יד'},
  {k:'c_redd',t:'אדום לפלוס המת',d:'הדק + של המצבר הריק'},
  {k:'c_redg',t:'אדום לפלוס התקין',d:'הדק + של הרכב העוזר'},
  {k:'c_blkg',t:'שחור למינוס התקין',d:'הדק − של הרכב העוזר'},
  {k:'c_blkd',t:'שחור למתכת במנוע המת',d:'הארקה, רחוק מהמצבר'},
  {k:'c_start',t:'מניעים',d:'קודם העוזר, אחר כך המת'}],
  hints:['לפני שנוגעים בכבלים, מה עושים עם שני הרכבים?','הכבל האדום מתחבר קודם, ומתחילים מהרכב שצריך עזרה.','הקצה השני של הכבל האדום הולך לאותו הדק ברכב התקין.','עכשיו הכבל השחור, וקודם לרכב שיש בו מצבר טוב.','החיבור האחרון יוצר ניצוץ קטן. איפה בטוח שהוא יקרה?','הכול מחובר. מי מניע ראשון?'],
  goods:['','האדום מחובר לרכב המת.','שני הקצוות של האדום מחוברים.','השחור מחובר לרכב התקין.','החיבור האחרון רחוק מגזי המצבר.']},
 icons:{c_park:'<rect x="4" y="14" width="13" height="9" rx="3" fill="#9aa3ad"/><rect x="19" y="14" width="13" height="9" rx="3" fill="#9aa3ad"/><circle cx="8" cy="25" r="2.5" fill="#5a6068"/><circle cx="14" cy="25" r="2.5" fill="#5a6068"/><circle cx="23" cy="25" r="2.5" fill="#5a6068"/><circle cx="29" cy="25" r="2.5" fill="#5a6068"/>',
  c_redd:'<rect x="5" y="14" width="22" height="16" rx="2" fill="#4a505a"/><rect x="8" y="10" width="5" height="4" fill="#d23b3b"/><path d="M10 10 Q14 2 30 6" fill="none" stroke="#d23b3b" stroke-width="3"/><text x="16" y="26" text-anchor="middle" font-size="9" fill="#fff">מת</text>',
  c_redg:'<rect x="9" y="14" width="22" height="16" rx="2" fill="#4a505a"/><rect x="12" y="10" width="5" height="4" fill="#d23b3b"/><path d="M14 10 Q10 2 2 6" fill="none" stroke="#d23b3b" stroke-width="3"/><path d="M15 22h10M20 17v10" stroke="#6ee7a0" stroke-width="2"/>',
  c_blkg:'<rect x="9" y="14" width="22" height="16" rx="2" fill="#4a505a"/><rect x="23" y="10" width="5" height="4" fill="#9aa3ad"/><path d="M25 10 Q20 2 2 6" fill="none" stroke="#121417" stroke-width="3"/><path d="M15 22h10" stroke="#6ee7a0" stroke-width="2"/>',
  c_blkd:'<path d="M5 30h26l-3-12H8z" fill="#5a6068"/><circle cx="18" cy="22" r="3" fill="#c9ced6"/><path d="M18 19 Q22 6 34 4" fill="none" stroke="#121417" stroke-width="3"/><path d="M12 14l2 3M24 14l-2 3" stroke="#ffb347" stroke-width="2"/>',
  c_start:'<circle cx="18" cy="18" r="13" fill="none" stroke="#d23b3b" stroke-width="3"/><text x="18" y="22" text-anchor="middle" font-size="9" font-weight="700" fill="#d23b3b">START</text>'},
 quiz:[
  {q:'מה המתח של מצבר מלא כשהרכב עומד כבוי כמה שעות?',o:['כ-6 וולט','כ-12.6 וולט','כ-14.4 וולט','כ-24 וולט'],a:1,e:'שישה תאים של כ-2.1 וולט נותנים כ-12.6 וולט. 14.4 הוא מתח הטעינה במנוע פועל.'},
  {q:'מדדת 12.2 וולט במנוע כבוי. מה זה אומר?',o:['המצבר מלא','המצבר טעון בערך בחצי','האלטרנטור טוען','המצבר מת לגמרי'],a:1,e:'כל המרחק בין מלא לריק הוא פחות מוולט אחד, ו-12.2 הוא בערך חצי.'},
  {q:'במנוע פועל המולטימטר מראה 12.3 וולט ויורד. מה החשוד העיקרי?',o:['המתנע','האלטרנטור לא טוען','המצבר מלא מדי','נתיך של הרדיו'],a:1,e:'אלטרנטור תקין מעלה את המתח ל-13.8 עד 14.7. מתח של מצבר בלבד שהולך ויורד אומר שאין טעינה.'},
  {q:'מה עושה הסולנואיד?',o:['מטעין את המצבר','סוגר מגע עבה שמעביר זרם גדול למתנע ודוחף את גלגל השיניים שלו','מקרר את המצבר','מודד את המתח'],a:1,e:'הסולנואיד הוא מעין ממסר חזק על המתנע. כשהמצבר חלש מאוד שומעים אותו מקליק בלי שהמתנע מסתובב.'},
  {q:'מה מודד הנתון CCA על המצבר?',o:['כמה זמן הוא מחזיק','כמה זרם הוא יכול לספק בקור, לצורך התנעה','את המשקל שלו','את מתח הטעינה'],a:1,e:'Cold Cranking Amps: כמה אמפר המצבר נותן ב-18 מעלות מתחת לאפס במשך 30 שניות, בלי שהמתח יצנח מתחת לסף.'},
  {q:'בהתנעה בכבלים, לאן מחברים את הקצה האחרון של הכבל השחור?',o:['להדק המינוס של המצבר המת','למתכת חשופה במנוע של הרכב המת, רחוק מהמצבר','להדק הפלוס של הרכב התקין','לא משנה'],a:1,e:'החיבור האחרון עלול ליצור ניצוץ. עדיף שיקרה רחוק מהמצבר, שיכול לפלוט מימן דליק.'},
  {q:'למה יש נתיך בכל מעגל חשמלי ברכב?',o:['כדי שהמצבר יחזיק יותר','כדי שבקצר הוא יישרף ויפסיק את הזרם לפני שהחוטים יתחממו ויתלקחו','כדי להגביר את הזרם','כדי להדליק את נורות הלוח'],a:1,e:'הנתיך הוא חוליה חלשה בכוונה. אם נתיך נשרף שוב ושוב, יש קצר שצריך למצוא, ולא מחליפים לנתיך חזק יותר.'},
  {q:'בזמן התנעה המתח ירד ל-10.3 וולט והרכב הניע. זה...',o:['תקין: המתנע מושך זרם גדול והמתח יורד זמנית','סימן שהמצבר מת','סימן שהאלטרנטור שרוף','סכנה מיידית'],a:0,e:'ירידה זמנית לכ-10 וולט בזמן התנעה נורמלית. רק ירידה מתחת לכ-9.6 מעידה על מצבר חלש.'}],
 pass:6,
 gl:{c_bat:['מצבר','Lead-acid battery','קופסה עם שישה תאים של עופרת וחומצה גופרתית, שאוגרת חשמל ונותנת 12 וולט להתנעה ולמערכות הרכב כשהמנוע כבוי.'],
  c_volt:['מתח, וולט','Voltage, Volt','״הלחץ״ של החשמל. ברכב רגיל המערכת היא של 12 וולט, ומודדים אותה במולטימטר.'],
  c_amp:['אמפר','Ampere','יחידה של זרם: כמה חשמל זורם. נורה קטנה צורכת אמפר אחד, מתנע מאות אמפר.'],
  c_cca:['CCA','Cold Cranking Amps','זרם ההתנעה בקור: כמה אמפר המצבר מספק ב-18 מעלות מתחת לאפס במשך 30 שניות. ככל שהמספר גבוה יותר, ההתנעה חזקה יותר.'],
  c_sol:['סולנואיד','Starter solenoid','אלקטרומגנט על המתנע. הוא דוחף את גלגל השיניים של המתנע לגלגל התנופה וסוגר את המגע שמעביר אליו את הזרם הגדול.'],
  c_starter:['מתנע','Starter motor','מנוע חשמלי קטן וחזק שמסובב את מנוע הרכב בשניות הראשונות, עד שהוא נדלק לבד.'],
  c_alt:['אלטרנטור','Alternator','גנרטור שמסתובב ברצועה מהמנוע. הוא מספק את החשמל של הרכב בזמן נסיעה וטוען את המצבר.'],
  c_fuse:['נתיך','Fuse','חוט דק בתוך פלסטיק צבעוני שנשרף כשעובר בו זרם גדול מדי, וכך מגן על החיווט מפני התחממות ושריפה.'],
  c_relay:['ממסר','Relay','מתג שמופעל בחשמל: זרם קטן מהמתג בלוח מפעיל אלקטרומגנט, שסוגר מגע לזרם גדול, למשל למאוורר או לצופר.'],
  c_mm:['מולטימטר','Multimeter','מכשיר מדידה זול שמודד מתח, זרם והתנגדות. הכלי הראשון לאבחון חשמל ברכב.'],
  c_ground:['הארקה, מסה','Ground','החיבור של מינוס המצבר לשלדה ולמנוע. כל גוף הרכב משמש כ״חוט החוזר״ של החשמל.']},
 glossKeys:['c_bat','c_volt','c_amp','c_cca','c_sol','c_starter','c_alt','c_fuse','c_relay','c_mm','c_ground']
});

/* ======================= Lesson 10: hybrid & EV ======================= */
XL.push({n:10,
 intro:`<p>יש שלוש משפחות של רכב ״מחושמל״. ב${T('c_hev','היברידי רגיל')} יש מנוע בנזין, מנוע חשמלי קטן וסוללה קטנה. לא מחברים אותו לשקע: הסוללה נטענת מהמנוע ומהבלימה, והמנוע החשמלי עוזר בעיקר ביציאה מהמקום ובעיר. ב${T('c_phev','פלאג-אין')} הסוללה גדולה פי עשרה ויותר, מטעינים אותה מהשקע, ונוסעים עשרות קילומטרים על חשמל לפני שהבנזין נכנס לתמונה. וב${T('c_bev','רכב חשמלי מלא')} אין בכלל מנוע בנזין, אין מכל דלק ואין אגזוז.</p>
 <p>מנוע חשמלי נותן את כל ה${T('c_torque','מומנט')} שלו כבר מאפס סיבובים, ולכן רכב חשמלי מזנק בשקט ובלי השהיה. הוא מסתובב עד יותר מ-15,000 סיבובים בדקה, אז אין צורך בתיבת הילוכים: מספיקה ${T('c_red','ממסרה יחידה')}. האנרגיה יושבת ב${T('c_hvbat','סוללת מתח גבוה')} של כ-400 וולט, ובחלק מהדגמים 800, שהקיבולת שלה נמדדת ב${T('c_kwh','קוט״ש')}. הסוללה נותנת זרם ישר, והמנוע צריך זרם חילופין, ולכן ביניהם יושב ${T('c_inv','ממיר')}.</p>
 <p>הטריק הכי יפה של כולם הוא ${T('c_regen','בלימה רגנרטיבית')}: כשמרימים רגל מהדוושה או בולמים, הגלגלים מסובבים את המנוע החשמלי, והוא הופך לגנרטור שמחזיר חשמל לסוללה במקום לבזבז את התנועה על חום ברפידות. ברכבים חשמליים רבים אפשר לבחור ${T('c_onepedal','נהיגה בדוושה אחת')}.</p>`,
 simTitle:'זרימת האנרגיה בזמן נסיעה',simDark:true,
 simText:`<p>בחר סוג רכב ונהג: האץ, שייט, בלום ועצור. החיצים מראים לאן זורמת האנרגיה: <b style="color:#ffb347">כתום</b> מהבנזין, <b style="color:#4cc3ff">כחול</b> חשמל מהסוללה, <b style="color:#6ee7a0">ירוק</b> חשמל שחוזר לסוללה. נסה את כל ארבעת המצבים ותפוס בלימה רגנרטיבית בפעולה.</p>`,
 simLabel:'נהגתי בהיברידי וראיתי רגנרציה',
 sim(el,done){
  el.innerHTML=`<div class="simgrid"><div class="stage">
   <svg viewBox="0 0 400 262" aria-label="תרשים זרימת אנרגיה ברכב">
    <path d="M140 48 H350 V84" fill="none" stroke="#2a2f37" stroke-width="9"/>
    <path d="M108 80 L182 112" stroke="#2a2f37" stroke-width="9"/>
    <path d="M108 182 L182 150" stroke="#2a2f37" stroke-width="9"/>
    <path d="M244 131 H328" stroke="#2a2f37" stroke-width="9"/>
    <path id="m10L1" d="M140 48 H350 V84" fill="none" stroke-width="5" stroke-dasharray="10 12" stroke-linecap="round"/>
    <path id="m10L2" d="M108 80 L182 112" fill="none" stroke-width="5" stroke-dasharray="10 12" stroke-linecap="round"/>
    <path id="m10L3" d="M108 182 L182 150" fill="none" stroke-width="5" stroke-dasharray="10 12" stroke-linecap="round"/>
    <path id="m10L4" d="M244 131 H328" fill="none" stroke-width="5" stroke-dasharray="10 12" stroke-linecap="round"/>
    <g id="m10eng"><rect x="16" y="16" width="124" height="64" rx="12" stroke-width="3"/><text id="m10engt" x="78" y="54" text-anchor="middle" font-size="16" font-weight="700">מנוע בנזין</text></g>
    <rect x="16" y="182" width="124" height="66" rx="12" fill="#1b2430" stroke="#4cc3ff" stroke-width="3"/>
    <text x="78" y="205" text-anchor="middle" fill="#eceef1" font-size="15" font-weight="700">סוללה</text>
    <rect x="26" y="220" width="104" height="16" rx="4" fill="#2a2f37"/><rect id="m10socbar" x="26" y="220" width="60" height="16" rx="4" fill="#4cc3ff"/>
    <text id="m10soct" x="78" y="233" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">55%</text>
    <rect x="128" y="150" width="40" height="22" rx="5" fill="#2a2f37" stroke="#8fb0ff" stroke-width="1.5"/><text x="148" y="166" text-anchor="middle" fill="#c9ced6" font-size="11">ממיר</text>
    <circle id="m10mot" cx="212" cy="131" r="33" fill="#1b2430" stroke="#4cc3ff" stroke-width="3"/>
    <text x="212" y="127" text-anchor="middle" fill="#eceef1" font-size="13" font-weight="700">מנוע</text><text x="212" y="144" text-anchor="middle" fill="#eceef1" font-size="13" font-weight="700">חשמלי</text>
    <g id="m10w1"><circle cx="352" cy="108" r="22" fill="#121417" stroke="#9aa3ad" stroke-width="5"/><path d="M352 90v36M334 108h36" stroke="#5a6068" stroke-width="3"/></g>
    <g id="m10w2"><circle cx="352" cy="160" r="22" fill="#121417" stroke="#9aa3ad" stroke-width="5"/><path d="M352 142v36M334 160h36" stroke="#5a6068" stroke-width="3"/></g>
    <text x="352" y="202" text-anchor="middle" fill="#aeb5be" font-size="13">גלגלים</text>
    <text id="m10fric" x="352" y="222" text-anchor="middle" fill="#ff5c85" font-size="13" font-weight="700" opacity="0">בלמים רגילים</text>
    <text id="m10spd" x="286" y="252" text-anchor="middle" fill="#eceef1" font-size="22" font-weight="700">0 קמ״ש</text>
   </svg></div>
   <div class="card2">
    <b>סוג הרכב</b><div class="seg" id="m10type"><button data-v="hev" class="on">היברידי (HEV)</button><button data-v="bev">חשמלי מלא (BEV)</button></div>
    <b style="display:block;margin-top:14px">נהיגה</b>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px" id="m10modes">
     <button class="btn ruby" data-m="acc">האצה</button><button class="btn ghost" data-m="cru" style="color:#eceef1;border-color:#3a3f47">שיוט</button>
     <button class="btn ghost" data-m="brk" style="color:#eceef1;border-color:#3a3f47">בלימה</button><button class="btn ghost" data-m="stop" style="color:#eceef1;border-color:#3a3f47">עצירה ברמזור</button>
    </div>
    <button class="btn" id="m10chg" hidden style="margin-top:8px;width:100%">חבר לעמדת טעינה מהירה</button>
    <p id="m10msg" aria-live="polite" style="margin:14px 0 0;min-height:78px"></p>
    <p id="m10got" style="color:#aeb5be;font-size:14px;margin:0"></p>
   </div></div>`;
  let type='hev',mode='stop',spd=0,soc=55,charging=false,used=new Set(),regen=false,fin=false,wang=0;
  const off={L1:0,L2:0,L3:0,L4:0}, P={}; ['L1','L2','L3','L4'].forEach(k=>P[k]=$('#m10'+k));
  const NM={acc:'האצה',cru:'שיוט',brk:'בלימה',stop:'עצירה'};
  function paintModes(){$('#m10modes').querySelectorAll('button').forEach(b=>{const on=b.dataset.m==mode; b.className='btn '+(on?'ruby':'ghost'); b.style.color=on?'':'#eceef1'; b.style.borderColor=on?'':'#3a3f47';});
   $('#m10chg').hidden=!(type=='bev'&&mode=='stop'); $('#m10chg').textContent=charging?'נתק מהמטען':'חבר לעמדת טעינה מהירה';}
  function got(){const l=[...used].map(m=>NM[m]).join(', '); $('#m10got').textContent=`ניסית: ${l||'עדיין כלום'}${regen?' · ראית רגנרציה ✓':''}`; if(!fin&&used.size>=4&&regen){fin=true; done();}}
  $('#m10modes').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b)return; mode=b.dataset.m; if(mode!='stop')charging=false; used.add(mode); paintModes(); got();});
  $('#m10type').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b)return; type=b.dataset.v; $('#m10type').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==b)); soc=type=='bev'?60:55; spd=0; mode='stop'; charging=false; paintModes();});
  $('#m10chg').onclick=()=>{charging=!charging; paintModes();};
  paintModes(); got();
  const eng=$('#m10eng'),engR=eng.querySelector('rect'),engT=$('#m10engt'),bar=$('#m10socbar'),soct=$('#m10soct'),sp=$('#m10spd'),fr=$('#m10fric'),ms=$('#m10msg'),w1=$('#m10w1'),w2=$('#m10w2');
  window.__loop(el,(dt,t)=>{
   const ev=type=='bev', fl={L1:0,L2:0,L3:0,L4:0}; let msg='',fric=false,engOn=false;
   if(mode=='acc'){
    if(ev){ if(soc>1){spd=Math.min(130,spd+14*dt); soc-=1.0*dt; fl.L3=1; fl.L4=1; msg='כל הכוח מהסוללה, דרך הממיר, אל המנוע החשמלי. מומנט מלא כבר מאפס סיבובים, ובלי החלפת הילוכים.';} else msg='הסוללה ריקה. צריך לעצור ולטעון.'; }
    else { spd=Math.min(130,spd+12*dt);
     if(spd<25&&soc>30){fl.L3=1; fl.L4=1; soc-=1.2*dt; msg='יציאה מהמקום על חשמל בלבד: שקט, חלק וחסכוני. מנוע הבנזין עדיין כבוי.';}
     else {engOn=true; fl.L1=1; if(soc>20){fl.L3=1; fl.L4=1; soc-=1.5*dt; msg='האצה חזקה: מנוע הבנזין והמנוע החשמלי דוחפים את הגלגלים ביחד.';} else msg='הסוללה נמוכה, אז רק מנוע הבנזין דוחף.';} }
   } else if(mode=='cru'){
    spd+=(70-spd)*Math.min(1,dt*1.2);
    if(ev){ if(soc>1){fl.L3=1; fl.L4=1; soc-=.35*dt; msg='שיוט: הסוללה מספקת זרם קטן ויציב. רוב האנרגיה הולכת על התנגדות האוויר והצמיגים.';} else msg='הסוללה ריקה.'; }
    else if(spd<45&&soc>40){fl.L3=1; fl.L4=1; soc-=.5*dt; msg='נסיעה איטית על חשמל בלבד.';}
    else {engOn=true; fl.L1=1; if(soc<60){fl.L2=1; fl.L3=-1; soc+=.6*dt; msg='מנוע הבנזין מניע את הגלגלים, ועודף קטן מהכוח שלו מסובב את הגנרטור וטוען את הסוללה.';} else msg='מנוע הבנזין עובד באזור הסיבובים היעיל שלו ומניע את הגלגלים לבד.';}
   } else if(spd>.5){
    spd=Math.max(0,spd-(mode=='brk'?16:24)*dt);
    const cap=ev?100:80;
    if(spd>6&&soc<cap){fl.L4=-1; fl.L3=-1; soc+=(ev?1.6:2.2)*dt; regen=true; msg='בלימה רגנרטיבית: הגלגלים מסובבים את המנוע החשמלי, הוא הופך לגנרטור ומחזיר אנרגיה לסוללה.';}
    else {fric=true; msg=spd<=6?'במהירות נמוכה מאוד הבלמים הרגילים משלימים את העצירה.':'הסוללה מלאה, אז הבלמים הרגילים עושים את העבודה והאנרגיה הולכת לאיבוד כחום.';}
   } else {
    spd=0;
    if(!ev&&soc<25){engOn=true; fl.L2=1; fl.L3=-1; soc+=.8*dt; msg='עומדים, אבל הסוללה נמוכה: מנוע הבנזין פועל רק כדי לטעון אותה.';}
    else if(ev&&charging){ if(soc<100){soc+=5*dt; fl.L3=-1; msg=soc<80?'טעינה מהירה DC: זרם ישר נכנס ישר לסוללה, בעוקף המטען שבתוך הרכב.':'מעל 80% הטעינה מאטה בכוונה, כדי לשמור על הסוללה.'; if(soc>80)soc-=3.5*dt;} else msg='מלא!'; }
    else msg=ev?'עומדים: המנוע החשמלי לא מסתובב ולא צורך כמעט כלום.':(mode=='brk'?'הרכב עומד.':'עומדים ברמזור: מנוע הבנזין כבוי לגמרי. אין סרק ואין צריכת דלק.');
   }
   soc=Math.max(0,Math.min(100,soc));
   const colr=(k,v)=>{P[k].style.stroke=v==0?'transparent':(v<0?'#6ee7a0':(k=='L1'||k=='L2'?'#ffb347':'#4cc3ff')); off[k]-=v*dt*45; P[k].style.strokeDashoffset=off[k].toFixed(1);};
   for(const k in fl)colr(k,fl[k]);
   engR.setAttribute('fill',ev?'#15181d':engOn?'#3a2a14':'#22262d'); engR.setAttribute('stroke',ev?'#2a2f37':engOn?'#ffb347':'#3a3f47');
   engT.textContent=ev?'אין מנוע בנזין':engOn?'מנוע בנזין פועל':'מנוע בנזין כבוי'; engT.setAttribute('fill',ev?'#5a6068':engOn?'#ffd8a0':'#8a919b');
   if(engOn)eng.setAttribute('transform',`translate(${(Math.sin(t*60)*.8).toFixed(2)} 0)`); else eng.removeAttribute('transform');
   bar.setAttribute('width',(104*soc/100).toFixed(1)); bar.setAttribute('fill',soc<20?'#ff5c85':'#4cc3ff'); soct.textContent=Math.round(soc)+'%';
   sp.textContent=Math.round(spd)+' קמ״ש'; fr.setAttribute('opacity',fric?(.6+.4*Math.sin(t*12)).toFixed(2):0);
   wang+=spd*dt*12; rot(w1,wang,352,108); rot(w2,wang,352,160);
   if(ms.textContent!==msg)ms.textContent=msg;
   got.t=(got.t||0)+dt; if(got.t>.3){got.t=0; got();}
  });
 },
 extra:`<h2>שלוש משפחות, במספרים</h2>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px">
  <div class="card2"><h3>היברידי (HEV)</h3><p class="big" style="margin:4px 0">כ-1.5 קוט״ש</p><p>סוללה קטנה בכ-200 עד 300 וולט. לא מחברים לשקע. נוסע על חשמל בלבד רק מרחק קצר ובמהירות נמוכה. החיסכון מגיע בעיקר בעיר: כיבוי ברמזורים, עזרה בהאצה ורגנרציה.</p></div>
  <div class="card2"><h3>פלאג-אין (PHEV)</h3><p class="big" style="margin:4px 0">10 עד 25 קוט״ש</p><p>כ-40 עד 100 ק״מ על חשמל לפי תקן המדידה, ואז הוא ממשיך כהיברידי רגיל. משתלם למי שמטעין כל לילה ונוסע מרחקים קצרים. בלי טעינה הוא סוחב סוללה כבדה סתם.</p></div>
  <div class="card2"><h3>חשמלי (BEV)</h3><p class="big" style="margin:4px 0">50 עד 100 קוט״ש</p><p>צריכה טיפוסית של 15 עד 20 קוט״ש ל-100 ק״מ, כלומר טווח של כ-300 עד 550 ק״מ. מעט חלקים נעים: אין שמן מנוע, אין מצתים, אין מצמד ואין רצועת תזמון.</p></div>
 </div>
 <h3 style="margin-top:28px">טעינה: AC מול DC</h3>
 <div class="nums">
  <div><strong>7 עד 11 קו״ט</strong><span>עמדה ביתית ב${T('c_ac','זרם חילופין')}. סוללה של 60 קוט״ש מתמלאת בלילה, כ-6 עד 9 שעות.</span></div>
  <div><strong>50 עד 350 קו״ט</strong><span>${T('c_dc','טעינה מהירה DC')} בדרכים. מ-10% ל-80% בכ-20 עד 40 דקות, לפי הרכב.</span></div>
  <div><strong>80%</strong><span>מעל הנקודה הזו הטעינה מאטה בכוונה, כדי לשמור על הסוללה.</span></div>
  <div><strong>עד 70%</strong><span>בערך החלק המרבי של אנרגיית התנועה שרגנרציה יכולה להחזיר בבלימה, בתנאים טובים.</span></div>
 </div>
 <h3 style="margin-top:28px">מה מקצר את ה${T('c_range','טווח')}</h3>
 <div class="hbars">
  <div><span>קור וחימום התא</span><i style="width:85%"></i><b>בחורף קר הטווח יכול לרדת ב-20% עד 30% ויותר</b></div>
  <div><span>נסיעה מהירה בכביש</span><i style="width:70%"></i><b>ב-120 קמ״ש התנגדות האוויר גדולה בהרבה מאשר ב-90</b></div>
  <div><span>מזגן בקיץ</span><i style="width:30%"></i><b>השפעה קטנה יותר מחימום, אבל מורגשת בנסיעות קצרות</b></div>
  <div><span>צמיגים חסרי אוויר</span><i style="width:20%"></i><b>יותר התנגדות לגלגול</b></div>
 </div>
 <p class="note">מספרים טיפוסיים ומעוגלים לרכבים נפוצים. בהדמיה היברידי מצויר עם מנוע חשמלי אחד; ברבים מהם יש שניים, אחד שמשמש בעיקר כגנרטור ואחד שמניע את הגלגלים.</p>
 <div class="card2" style="margin-top:20px;border-inline-start:4px solid #ff8a00"><h3>בטיחות: מתח גבוה</h3><p style="margin:0">כבלים כתומים ברכב היברידי או חשמלי נושאים מאות וולט בזרם ישר, מספיק כדי להרוג. לא נוגעים, לא חותכים ולא פותחים. עבודה על מערכת המתח הגבוה נעשית רק בידי טכנאי שהוסמך לכך, אחרי ניתוק המערכת. מצבר ה-12 וולט הרגיל קיים גם ברכב חשמלי, והוא מפעיל את המחשבים והאורות.</p></div>`,
 gameTitle:'משחק התאמה: מי מה?',gameLabel:'התאמתי תכונות לסוגי הנעה',
 gameText:'לכל תכונה, איזה סוג רכב מתאים? חלק מהתכונות נכונות לכולם.',
 game:{type:'sort',how:'הקש על תכונה, ואז על סוג הרכב שהיא מתארת.',done:'עכשיו תוכל להסביר לכל קונה בסוכנות מה ההבדל.',
  buckets:['היברידי רגיל (HEV)','פלאג-אין (PHEV)','חשמלי מלא (BEV)','בכל השלושה'],
  items:[
   {t:'לא מחברים אותו לשקע אף פעם',b:0,e:'הסוללה נטענת מהמנוע ומהבלימה בלבד.',h:'מי מהם נטען רק מעצמו?'},
   {t:'סוללה של כקוט״ש וחצי',b:0,e:'קטנה מאוד, בשביל עזרה קצרה ורגנרציה.',h:'סוללה כל כך קטנה מספיקה רק לעזרה קצרה.'},
   {t:'50 עד 80 ק״מ על חשמל, ואז בנזין',b:1,e:'בדיוק הרעיון של פלאג-אין.',h:'יש לו גם טווח חשמלי וגם מכל דלק.'},
   {t:'יש לו גם שקע טעינה וגם מכל דלק',b:1,h:'מי מחבר את שני העולמות?'},
   {t:'אין אגזוז ואין שמן מנוע',b:2,e:'בלי מנוע בעירה אין מה לשמן ואין מה לפלוט.',h:'רק לרכב אחד אין מנוע בעירה בכלל.'},
   {t:'סוללה של 60 עד 80 קוט״ש',b:2,h:'זו סוללה ענקית, לכל הנסיעה.'},
   {t:'בלימה רגנרטיבית',b:3,e:'לכל רכב עם מנוע חשמלי וסוללה יש רגנרציה.',h:'לכל מי שיש לו מנוע חשמלי וסוללה יש את זה.'},
   {t:'מנוע חשמלי שעוזר להניע את הגלגלים',b:3,h:'זה משותף לכל המשפחה.'}]},
 quiz:[
  {q:'מה ההבדל העיקרי בין היברידי רגיל לפלאג-אין?',o:['בפלאג-אין אין מנוע בנזין','בפלאג-אין יש סוללה גדולה שמטעינים מהשקע, ואפשר לנסוע עשרות ק״מ על חשמל','היברידי רגיל מהיר יותר','אין הבדל'],a:1,e:'היברידי רגיל נטען רק מעצמו. פלאג-אין מחברים לשקע, והוא נוסע על חשמל עד שהסוללה מתרוקנת.'},
  {q:'למה לרכב חשמלי בדרך כלל אין תיבת הילוכים רגילה?',o:['כדי לחסוך משקל בלבד','כי מנוע חשמלי נותן מומנט מאפס סיבובים ומסתובב מהר מאוד, אז יחס אחד מספיק','כי אסור על פי חוק','כי הוא נוסע רק לאט'],a:1,e:'לטווח הסיבובים הרחב של מנוע חשמלי מספיקה ממסרה יחידה, לרוב ביחס של כ-9 ל-1.'},
  {q:'מה קורה בבלימה רגנרטיבית?',o:['הרפידות נטענות בחשמל','המנוע החשמלי הופך לגנרטור ומחזיר אנרגיה לסוללה','מנוע הבנזין מאט','הסוללה מתקררת'],a:1,e:'אנרגיית התנועה הופכת לחשמל במקום לחום ברפידות. לכן ברכבים מחושמלים הרפידות מחזיקות הרבה יותר זמן.'},
  {q:'מה תפקיד הממיר (אינוורטר)?',o:['להמיר זרם ישר מהסוללה לזרם חילופין למנוע, ולהפך ברגנרציה','לקרר את הסוללה','להחליף הילוכים','למדוד את הטווח'],a:0,e:'הסוללה נותנת DC, ורוב המנועים החשמליים ברכב פועלים ב-AC תלת-פאזי. הממיר גם שולט במהירות ובמומנט.'},
  {q:'סוללה של 60 קוט״ש וצריכה של 15 קוט״ש ל-100 ק״מ. מה הטווח בערך?',o:['כ-150 ק״מ','כ-400 ק״מ','כ-900 ק״מ','כ-60 ק״מ'],a:1,e:'60 חלקי 15 זה 4, כלומר 4 פעמים 100 ק״מ: כ-400 ק״מ. בפועל קצת פחות, כי לא מרוקנים את הסוללה עד אפס.'},
  {q:'מה ההבדל בין טעינת AC בבית לטעינת DC מהירה?',o:['אין הבדל','ב-AC המטען שבתוך הרכב ממיר את הזרם ולכן ההספק מוגבל; ב-DC העמדה ממירה וזרם ישר נכנס ישר לסוללה, הרבה יותר מהר','DC מיועד רק לאופניים','AC מהיר יותר'],a:1,e:'בבית טוענים ב-7 עד 11 קו״ט. עמדה מהירה נותנת 50 עד 350 קו״ט, לפי מה שהרכב מסוגל לקבל.'},
  {q:'מה מקצר את הטווח של רכב חשמלי הכי הרבה, מבין אלה?',o:['רדיו דולק','קור וחימום התא, ונסיעה מהירה','צבע הרכב','נסיעה איטית בעיר'],a:1,e:'בעיר דווקא יש רגנרציה ומהירות נמוכה. קור, חימום ומהירות גבוהה הם אויבי הטווח.'},
  {q:'מה הכלל לגבי הכבלים הכתומים ברכב חשמלי?',o:['אפשר לנתק אותם כדי לחסוך חשמל','הם נושאים מתח גבוה מסוכן; לא נוגעים, ורק טכנאי מוסמך עובד עליהם','הם של הרדיו','הם מסמנים את הצמיגים'],a:1,e:'כתום הוא צבע אזהרה למתח גבוה, מאות וולט בזרם ישר. זה לא תחום לעבודה עצמית.'}],
 pass:6,
 gl:{c_hev:['היברידי רגיל','HEV, Hybrid Electric Vehicle','רכב עם מנוע בנזין, מנוע חשמלי וסוללה קטנה שנטענת מהמנוע ומהבלימה. לא מחברים אותו לחשמל.'],
  c_phev:['פלאג-אין','PHEV, Plug-in Hybrid','היברידי עם סוללה גדולה שמטעינים מהשקע. נוסע עשרות ק״מ על חשמל, ואז ממשיך כהיברידי.'],
  c_bev:['רכב חשמלי מלא','BEV, Battery Electric Vehicle','רכב שמונע רק בחשמל מסוללה גדולה. אין מנוע בעירה, אין מכל דלק ואין אגזוז.'],
  c_torque:['מומנט','Torque','כוח הסיבוב שהמנוע מפעיל על הגלגלים. מנוע חשמלי נותן מומנט מלא כבר מאפס סיבובים.'],
  c_red:['ממסרה יחידה','Single-speed reduction gear','זוג גלגלי שיניים קבוע שמוריד את הסיבובים המהירים של המנוע החשמלי למהירות הגלגלים, בלי החלפת הילוכים.'],
  c_hvbat:['סוללת מתח גבוה','High-voltage battery','סוללת ליתיום גדולה של מאות וולט (לרוב כ-400, בחלק מהדגמים 800) שמניעה את המנוע החשמלי.'],
  c_kwh:['קוט״ש','kWh, kilowatt-hour','יחידה של כמות אנרגיה, כמו ליטרים במכל. סוללה של 60 קוט״ש יכולה לספק 60 קילוואט במשך שעה.'],
  c_inv:['ממיר, אינוורטר','Inverter','רכיב אלקטרוני שהופך זרם ישר מהסוללה לזרם חילופין למנוע, שולט במהירות ובמומנט, ומחזיר זרם לסוללה ברגנרציה.'],
  c_regen:['בלימה רגנרטיבית','Regenerative braking','בלימה שבה המנוע החשמלי פועל כגנרטור והופך את תנועת הרכב לחשמל שנכנס לסוללה.'],
  c_onepedal:['נהיגה בדוושה אחת','One-pedal driving','מצב שבו הרמת הרגל מדוושת ההאצה מפעילה רגנרציה חזקה, עד עצירה כמעט מלאה, כמעט בלי לגעת בבלם.'],
  c_ac:['טעינת AC','AC charging','טעינה מזרם חילופין, בבית או בעמדה רגילה. מטען שבתוך הרכב ממיר את הזרם, ולכן ההספק מוגבל, לרוב 7 עד 11 קו״ט.'],
  c_dc:['טעינה מהירה DC','DC fast charging','עמדה חזקה שממירה את הזרם בעצמה ומזרימה זרם ישר ישר לסוללה, 50 עד 350 קו״ט.'],
  c_range:['טווח','Range','כמה קילומטרים הרכב נוסע על סוללה מלאה. תלוי בקיבולת הסוללה ובצריכה.']},
 glossKeys:['c_hev','c_phev','c_bev','c_torque','c_red','c_hvbat','c_kwh','c_inv','c_regen','c_onepedal','c_ac','c_dc','c_range']
});

/* ======================= Lesson 11: lights, noises, diagnosis ======================= */
const ICONS11={
 oil:'<path d="M4 25h17l8-7 7 1-1 2-5-.5-6 10H4z" fill="currentColor"/><path d="M8 25v-5h9v5" stroke="currentColor" stroke-width="2.5" fill="none"/><path d="M36 28c0 2-1 3-2 3s-2-1-2-3 2-4 2-4 2 2 2 4z" fill="currentColor"/>',
 temp:'<path d="M20 4v19" stroke="currentColor" stroke-width="3.5"/><circle cx="20" cy="25" r="4.5" fill="currentColor"/><path d="M20 8h6M20 13h6M20 18h6" stroke="currentColor" stroke-width="2"/><path d="M3 35q4-3 8.5 0t8.5 0 8.5 0 8.5 0" stroke="currentColor" stroke-width="2.5" fill="none"/>',
 brake:'<circle cx="20" cy="20" r="10" fill="none" stroke="currentColor" stroke-width="3"/><path d="M8 9a15 15 0 0 0 0 22M32 9a15 15 0 0 1 0 22" fill="none" stroke="currentColor" stroke-width="3"/><path d="M20 13v9" stroke="currentColor" stroke-width="3.5"/><circle cx="20" cy="26.5" r="2" fill="currentColor"/>',
 batt:'<rect x="4" y="12" width="32" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="3"/><rect x="8" y="8" width="7" height="4" fill="currentColor"/><rect x="25" y="8" width="7" height="4" fill="currentColor"/><path d="M8 22h8M12 18v8M24 22h8" stroke="currentColor" stroke-width="2.5"/>',
 belt:'<circle cx="20" cy="7" r="4.5" fill="currentColor"/><path d="M11 37V21q0-7 9-7t9 7v16" fill="none" stroke="currentColor" stroke-width="3"/><path d="M12 15l16 20" stroke="currentColor" stroke-width="4"/>',
 eng:'<path d="M5 17h5v-4h6v-3h10v3h4l3 4h3v11h-3l-3 4H12l-3-4H5z" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round"/>',
 abs:'<circle cx="20" cy="20" r="11" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M7 9a15 15 0 0 0 0 22M33 9a15 15 0 0 1 0 22" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="20" y="24" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor" font-family="Arial,sans-serif">ABS</text>',
 tpms:'<path d="M11 6q-6 7-4 18 1 6 5 8h16q4-2 5-8 2-11-4-18" fill="none" stroke="currentColor" stroke-width="3"/><path d="M7 36h4M14 36h4M22 36h4M29 36h4" stroke="currentColor" stroke-width="2.5"/><path d="M20 11v10" stroke="currentColor" stroke-width="3.5"/><circle cx="20" cy="26" r="2" fill="currentColor"/>',
 bag:'<circle cx="11" cy="8" r="4" fill="currentColor"/><path d="M11 15v11h10l4 9" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/><circle cx="27" cy="16" r="8" fill="currentColor"/>',
 esp:'<path d="M8 22l3-8h18l3 8v6H8z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M6 36q3-3 6 0t6 0M22 36q3-3 6 0t6 0" fill="none" stroke="currentColor" stroke-width="2.4"/>',
 fuel:'<rect x="7" y="7" width="15" height="27" rx="2" fill="none" stroke="currentColor" stroke-width="3"/><rect x="10" y="10" width="9" height="7" fill="currentColor"/><path d="M22 13h5l4 5v12q0 4 3 4" fill="none" stroke="currentColor" stroke-width="2.6"/>',
 low:'<path d="M23 8q12 0 12 12t-12 12z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M4 12l14 4M4 19l14 4M4 26l14 4" stroke="currentColor" stroke-width="3"/>',
 high:'<path d="M23 8q12 0 12 12t-12 12z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M4 12h15M4 18h15M4 24h15M4 30h15" stroke="currentColor" stroke-width="3"/>',
 turn:'<path d="M2 20l9-9v6h7v6h-7v6zM38 20l-9-9v6h-7v6h7v6z" fill="currentColor"/>'
};
XL.push({n:11,
 intro:`<p>לוח המחוונים מדבר בשפה של צבעים, כמו רמזור. נורה <b style="color:#e5484d">אדומה</b> אומרת: עצור בהקדם הבטוח וכבה את המנוע, למשל לחץ שמן, חום מנוע או תקלת בלמים. נורה <b style="color:#d68a00">כתומה</b> אומרת: משהו לא תקין, אפשר להמשיך בזהירות אבל צריך לבדוק בקרוב, כמו ${T('c_mil','נורת בדיקת מנוע')}, ${T('c_abs','ABS')}, ${T('c_esp','בקרת יציבות')} או ${T('c_tpms','חיישן לחץ אוויר')}. <b style="color:#2f9e5b">ירוק</b> ו<b style="color:#3b6fe0">כחול</b> הם רק מידע: איתות, אורות נמוכים, אורות גבוהים.</p>
 <p>כשנורה כתומה של מנוע נדלקת, המחשב של המנוע, ה${T('c_ecu','ECU')}, כבר רשם ${T('c_dtc','קוד תקלה')}. כל רכב בנזין שנמכר באירופה מ-2001 (ובארה״ב מ-1996) מחויב לשקע ${T('c_obd','OBD-II')} תקני, בדרך כלל מתחת להגה. מחברים אליו סורק, לעיתים זול מאוד, וקוראים קוד כמו P0300, ${T('c_misfire','החמצת הצתה')} אקראית.</p>
 <p>אבל מכונאי טוב משתמש גם באוזניים ובאף. צפצוף בהתנעה רומז על ${T('c_belt','רצועת אביזרים')}, נקישות בפנייה חדה על ${T('c_cv','מפרק הומוקינטי')}, וריח של ביצים סרוחות על ${T('c_cat','ממיר קטליטי')}. בשיעור הזה תלמד לקרוא את כל הסימנים האלה.</p>`,
 simTitle:'לוח המחוונים ומפענח הקודים',simDark:true,
 simText:`<p>הקש על כל נורה כדי לגלות מה היא אומרת ומה עושים. לחצן ״בדיקת נורות״ מדליק את כולן לרגע, כמו שקורה כשמסובבים מפתח. אחר כך פענח קוד OBD אחד לפחות. כדי לסמן את השלב: גלה 6 נורות ופענח קוד.</p>`,
 simLabel:'גיליתי נורות ופענחתי קוד',
 sim(el,done){
  const C={r:['#ff4d4d','אדומה: עצור בהקדם הבטוח'],a:['#ffb020','כתומה: לבדוק בקרוב'],g:['#3ddc84','ירוקה: מידע'],b:['#5b9bff','כחולה: מידע']};
  const L=[
   ['oil','r','לחץ שמן','לחץ השמן במנוע ירד, ובלי לחץ השמן לא מגיע לחלקים הנעים. כמה דקות כאלה יכולות להרוס מנוע.','עצור מיד במקום בטוח וכבה את המנוע. בדוק מפלס שמן במדיד. אם המפלס תקין והנורה דולקת, לא ממשיכים לנסוע: גרירה.'],
   ['temp','r','חום מנוע','המנוע חם מדי: חסר נוזל קירור, מאוורר תקול, משאבה או תרמוסטט.','עצור, כבה מנוע ותן לו להתקרר. לעולם אל תפתח מכסה רדיאטור חם: הנוזל בלחץ ובחום של מעל 100 מעלות ועלול לכוות.'],
   ['brake','r','מערכת בלמים','בלם יד מורם, או מפלס נוזל בלמים נמוך, או תקלה במערכת.','בדוק שבלם היד משוחרר. אם הנורה ממשיכה לדלוק, בדוק נוזל בלמים ואל תמשיך לנסוע עם בלמים חשודים.'],
   ['batt','r','טעינה','המערכת לא נטענת: בדרך כלל אלטרנטור תקול או רצועה קרועה. הרכב נוסע על המצבר בלבד.','כבה צרכנים מיותרים וסע ישר למוסך הקרוב. בעוד זמן קצר המצבר יתרוקן והרכב ייכבה. אם קרעה רצועה, ייתכן שגם משאבת המים לא עובדת: שים עין על מד החום.'],
   ['belt','r','חגורת בטיחות','מישהו לא חגור.','לחגור. פשוט.'],
   ['eng','a','בדיקת מנוע','המחשב זיהה תקלה במנוע או בבקרת הפליטה, ורשם קוד. זה יכול להיות מכסה דלק פתוח ויכול להיות החמצת הצתה.','אם היא דולקת קבוע: לסרוק את הקוד בקרוב. אם היא מהבהבת: החמצת הצתה חמורה, להאט ולהגיע למוסך מיד, כי דלק לא שרוף יכול להרוס את הממיר הקטליטי.'],
   ['abs','a','ABS','מערכת ה-ABS מנותקת, בדרך כלל בגלל חיישן מהירות גלגל.','הבלמים הרגילים ממשיכים לעבוד, אבל בבלימת חירום הגלגלים עלולים להינעל. סע בזהירות ובדוק בקרוב.'],
   ['tpms','a','לחץ אוויר בצמיגים','באחד הצמיגים או יותר הלחץ נמוך ממה שצריך.','בדוק לחץ בכל הצמיגים בתחנת הדלק הקרובה ונפח. אם צמיג מתרוקן שוב, יש תקר.'],
   ['bag','a','כרית אוויר','תקלה במערכת כריות האוויר. ייתכן שהן לא ייפתחו בתאונה. בחלק מהרכבים הנורה אדומה.','לא מסוכן לנהיגה עצמה, אבל זו מערכת הצלת חיים: לבדוק במוסך בהקדם.'],
   ['esp','a','בקרת יציבות','אם היא מהבהבת בזמן נסיעה, המערכת עובדת עכשיו ומונעת החלקה. אם דולקת קבוע, המערכת כבויה או תקולה.','מהבהבת: להוריד רגל מהגז, הכביש חלק. דולקת קבוע: לבדוק אם כובתה בטעות בלחצן, אחרת למוסך.'],
   ['fuel','a','דלק נמוך','נשארו בערך 50 עד 80 ק״מ, תלוי ברכב.','לתדלק. לנסוע על אדים חם למשאבת הדלק, כי הדלק עצמו מקרר אותה.'],
   ['low','g','אורות נמוכים','הפנסים הראשיים דולקים במצב רגיל.','מידע בלבד.'],
   ['turn','g','איתות','האיתות פועל. אם הוא מהבהב מהר מהרגיל, נורה באחד הפנסים שרופה.','מידע. הבהוב מהיר = להחליף נורה.'],
   ['high','b','אורות גבוהים','אורות גבוהים דולקים.','להוריד כשמולך רכב או כשאתה מאחורי רכב, כדי לא לסנוור.']];
  const W=56, cols=7, x0=(400-cols*W)/2;
  const cells=L.map((l,i)=>{const r=Math.floor(i/cols),c=i%cols,x=x0+c*W,y=150+r*62; return `<g class="m11l" data-i="${i}" role="button" tabindex="0" aria-label="${l[2]}" style="cursor:pointer;color:#3a3f47"><rect x="${x+2}" y="${y}" width="${W-4}" height="56" rx="10" fill="#0b0d10" stroke="#23272e" stroke-width="2"/><g transform="translate(${x+W/2-17} ${y+11}) scale(.85)">${ICONS11[l[0]]}</g></g>`;}).join('');
  let tk=''; const gauge=(cx,lab,max,id)=>{let s=`<path d="M${cx-62} 118 A70 70 0 1 1 ${cx+62} 118" fill="none" stroke="#2a2f37" stroke-width="6"/>`; for(let i=0;i<=10;i++){const a=(-130+i*26)*Math.PI/180; s+=`<line x1="${(cx+58*Math.sin(a)).toFixed(1)}" y1="${(84-58*Math.cos(a)).toFixed(1)}" x2="${(cx+66*Math.sin(a)).toFixed(1)}" y2="${(84-66*Math.cos(a)).toFixed(1)}" stroke="#8a919b" stroke-width="${i%2?1.5:3}"/>`;}
   return s+`<line id="${id}" x1="${cx}" y1="84" x2="${cx}" y2="30" stroke="#ff5c85" stroke-width="3" stroke-linecap="round"/><circle cx="${cx}" cy="84" r="5" fill="#ff5c85"/><text x="${cx}" y="122" text-anchor="middle" fill="#aeb5be" font-size="12">${lab}</text>`;};
  el.innerHTML=`<div class="simgrid"><div class="stage" style="padding:12px">
   <svg viewBox="0 0 400 278" aria-label="לוח מחוונים עם נורות אזהרה">
    <rect x="2" y="2" width="396" height="274" rx="22" fill="#0f1114" stroke="#2a2f37" stroke-width="3"/>
    ${gauge(110,'סל״ד ×1000',8,'m11rpm')}${gauge(290,'קמ״ש',220,'m11spd')}
    <text x="200" y="70" text-anchor="middle" fill="#6ee7a0" font-size="20" font-weight="700" font-family="monospace" id="m11odo">D</text>
    ${cells}
   </svg>
   <div class="row" style="margin-top:8px"><button class="btn" id="m11chk" style="background:#eceef1;color:#121417">בדיקת נורות</button><span id="m11cnt" style="color:#aeb5be;font-size:14px"></span></div>
  </div>
  <div class="card2" id="m11info" aria-live="polite"><h3>הקש על נורה</h3><p style="color:#aeb5be">כל נורה בלוח מסמנת מערכת אחרת. הצבע אומר כמה דחוף.</p></div></div>
  <div class="card2" style="margin-top:20px">
   <h3>מפענח קודי OBD-II</h3>
   <p style="color:#aeb5be;margin-bottom:8px">הקלד קוד של אות ו-4 ספרות, או בחר אחד מהקודים הנפוצים.</p>
   <div class="row"><input id="m11code" maxlength="5" value="P0300" aria-label="קוד תקלה" dir="ltr" style="min-height:44px;width:130px;border-radius:10px;border:1.5px solid #3a3f47;background:#15181d;color:#eceef1;padding:8px 12px;font:700 20px monospace;letter-spacing:2px;text-transform:uppercase"><button class="btn ruby" id="m11go">פענח</button></div>
   <div class="seg" id="m11chips" style="margin-top:10px"></div>
   <div id="m11out" style="margin-top:14px" aria-live="polite"></div>
  </div>`;
  const KNOWN={P0300:'החמצת הצתה אקראית בכמה צילינדרים',P0301:'החמצת הצתה בצילינדר 1',P0302:'החמצת הצתה בצילינדר 2',P0171:'תערובת דלה מדי (יותר מדי אוויר), גדה 1. לעיתים קרובות דליפת ואקום או חיישן זרימת אוויר מלוכלך',P0420:'יעילות הממיר הקטליטי מתחת לסף, גדה 1',P0128:'נוזל הקירור לא מגיע לטמפרטורת עבודה. לרוב תרמוסטט תקוע פתוח',P0442:'דליפה קטנה במערכת אדי הדלק. לפעמים פשוט מכסה מכל דלק לא סגור',P0480:'תקלה במעגל הבקרה של מאוורר הקירור 1',C0035:'תקלה במעגל חיישן מהירות הגלגל הקדמי השמאלי (ABS)',U0100:'אבד הקשר עם מחשב המנוע'};
  const SYS={P:'Powertrain: מנוע, תיבת הילוכים ופליטה',C:'Chassis: שלדה, כלומר בלמים, ABS, היגוי ומתלים',B:'Body: מרכב, כלומר כריות אוויר, מיזוג, נעילה וחלונות',U:'Network: תקשורת בין המחשבים של הרכב'};
  const SUB={'0':'מדידת אוויר ודלק ובקרת פליטה','1':'מדידת אוויר ודלק','2':'מדידת דלק: מזרקים ומעגלים שלהם','3':'מערכת הצתה והחמצות הצתה','4':'בקרת פליטה נוספת: ממיר קטליטי, EGR, אדי דלק','5':'מהירות הרכב, סרק וכניסות עזר','6':'מחשב המנוע ומעגלי היציאה שלו','7':'תיבת הילוכים','8':'תיבת הילוכים','9':'תיבת הילוכים','A':'הנעה היברידית','B':'הנעה היברידית','C':'הנעה היברידית'};
  $('#m11chips').innerHTML=Object.keys(KNOWN).map(k=>`<button data-c="${k}" dir="ltr">${k}</button>`).join('');
  const seen=new Set(); let decoded=false,fin=false,chk=0,T0=0;
  const nodes=[...el.querySelectorAll('.m11l')];
  function paint(){nodes.forEach((g,i)=>{const lit=seen.has(i)||chk>0; g.style.color=lit?C[L[i][1]][0]:'#3a3f47'; g.querySelector('rect').setAttribute('stroke',g.classList.contains('sel')?'#eceef1':'#23272e');});
   $('#m11cnt').textContent=`גילית ${seen.size} מתוך ${L.length} נורות${decoded?' · פענחת קוד ✓':''}`;}
  function check(){if(!fin&&seen.size>=6&&decoded){fin=true; done();}}
  function pick(i){const l=L[i]; seen.add(i); nodes.forEach((g,j)=>g.classList.toggle('sel',j==i));
   $('#m11info').innerHTML=`<div style="display:flex;gap:14px;align-items:center"><svg width="56" height="56" viewBox="0 0 40 40" style="color:${C[l[1]][0]};flex:none">${ICONS11[l[0]]}</svg><div><h3 style="margin:0">${l[2]}</h3><span style="color:${C[l[1]][0]};font-weight:700">${C[l[1]][1]}</span></div></div><p style="margin-top:12px"><b>מה זה אומר:</b> ${l[3]}</p><p style="margin:0"><b>מה עושים:</b> ${l[4]}</p>`;
   paint(); check();}
  el.querySelector('svg').addEventListener('click',e=>{const g=e.target.closest('.m11l'); if(g)pick(+g.dataset.i);});
  el.querySelector('svg').addEventListener('keydown',e=>{const g=e.target.closest('.m11l'); if(g&&(e.key=='Enter'||e.key==' ')){e.preventDefault(); pick(+g.dataset.i);}});
  $('#m11chk').onclick=()=>{chk=2; paint();};
  function decode(){const raw=$('#m11code').value.trim().toUpperCase(), out=$('#m11out');
   if(!/^[PCBU][0-3][0-9A-F]{3}$/.test(raw)){out.innerHTML=`<p style="color:#ff8fab">קוד OBD בנוי מאות אחת (P, C, B או U), ספרה 0 עד 3, ועוד שלושה תווים. למשל P0301.</p>`; return;}
   const c=raw.split(''), gen=(c[1]=='0'||c[1]=='2');
   const rows=[[c[0],SYS[c[0]]],[c[1],gen?'קוד כללי: אותה משמעות בכל רכב, לפי תקן':'קוד של היצרן: המשמעות תלויה ביצרן הרכב'],[c[2],c[0]=='P'?SUB[c[2]]:'תת-מערכת בתוך הקבוצה'],[c[3]+c[4],c[0]=='P'&&c[2]=='3'&&c[1]=='0'&&c[3]=='0'?(c[4]=='0'?'00: החמצה אקראית, לא בצילינדר מסוים':`צילינדר מספר ${+(c[3]+c[4])}`):'התקלה המסוימת בתוך התת-מערכת']];
   out.innerHTML=rows.map(r=>`<div style="display:grid;grid-template-columns:56px minmax(0,1fr);gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid #2a2f37"><span dir="ltr" style="font:700 24px monospace;color:#ff8fab;text-align:center">${esc(r[0])}</span><span>${r[1]}</span></div>`).join('')+
    `<p style="margin-top:12px"><b dir="ltr">${esc(raw)}</b>: ${KNOWN[raw]?KNOWN[raw]:'הקוד הזה לא ברשימה שלנו. המבנה שלמעלה אומר לך באיזו מערכת לחפש, ואת הפירוט המדויק מוצאים ברשימת הקודים של התקן או של היצרן.'}</p>`;
   decoded=true; paint(); check();}
  $('#m11go').onclick=decode; $('#m11code').addEventListener('keydown',e=>{if(e.key=='Enter')decode();});
  $('#m11chips').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b)return; $('#m11code').value=b.dataset.c; decode();});
  paint();
  const rpm=$('#m11rpm'),spd=$('#m11spd');
  window.__loop(el,(dt,t)=>{T0+=dt; if(chk>0){chk-=dt; if(chk<=0){chk=0; paint();}}
   const r=chk>0?0:(0.85+0.04*Math.sin(t*3)), s=0; rot(rpm,-130+r/8*260,110,84); rot(spd,-130+s,290,84);});
 },
 extra:`<h2>האוזן והאף של המכונאי</h2>
 <div class="two">
  <div class="card2"><h3>קולות</h3>
   <p><b>צפצוף חד בהתנעה או בסיבוב הגה</b><br>רצועת אביזרים שחוקה או רפויה שמחליקה על הגלגלות.</p>
   <p><b>צפצוף גבוה בבלימה</b><br>לשונית ההתרעה ברפידות נוגעת בדיסק: הרפידות כמעט גמורות.</p>
   <p><b>חריקה של מתכת בבלימה</b><br>הרפידות נגמרו לגמרי, ומתכת משפשפת מתכת. מסוכן, והדיסק נהרס.</p>
   <p><b>נקישות קצובות בפנייה חדה</b><br>מפרק הומוקינטי שחוק, לרוב אחרי שהגומייה שמגינה עליו נקרעה.</p>
   <p><b>זמזום שגובר עם המהירות</b><br>מיסב גלגל שחוק.</p>
   <p style="margin:0"><b>דפיקות עמוקות מתוך המנוע</b><br>בעיה רצינית בחלקים הפנימיים, לעיתים בגלל חוסר שמן. לעצור ולבדוק.</p></div>
  <div class="card2"><h3>ריחות</h3>
   <p><b>ריח מתקתק, כמו סירופ</b><br>נוזל קירור דולף. אם הוא בתוך התא, ייתכן שרדיאטור החימום דולף.</p>
   <p><b>ריח של שמן שרוף</b><br>שמן דולף על האגזוז החם.</p>
   <p><b>ביצים סרוחות</b><br>גופרית מהדלק שהממיר הקטליטי לא מטפל בה כמו שצריך, לרוב כשהוא מתחמם יתר על המידה או נכשל.</p>
   <p><b>ריח של בנזין</b><br>דליפת דלק. לא מעשנים, לא מניעים, ובודקים מיד.</p>
   <p style="margin:0"><b>ריח פלסטיק או חשמל שרוף</b><br>קצר חשמלי או חוט מתחמם. לכבות ולבדוק.</p></div>
 </div>
 <p class="note">אלה הסיבות הנפוצות, לא היחידות. קול או ריח הם רמז ראשון, ואחריו באה בדיקה.</p>
 <h3 style="margin-top:24px">איך בנוי קוד תקלה</h3>
 <div class="nums">
  <div><strong dir="ltr">P</strong><span>המערכת: P מנוע ותיבה, C שלדה, B מרכב, U תקשורת.</span></div>
  <div><strong>0</strong><span>0 או 2: קוד כללי לפי תקן. 1 או 3: קוד של היצרן.</span></div>
  <div><strong>3</strong><span>תת-מערכת. בקודי P, הספרה 3 היא מערכת ההצתה.</span></div>
  <div><strong>01</strong><span>התקלה המסוימת. ב-P030X זה מספר הצילינדר.</span></div>
 </div>`,
 gameTitle:'משחק התאמה: מה הרעש או הריח מסגיר',gameLabel:'התאמתי קולות וריחות',
 gameText:'לקוח מתאר סימן. התאם אותו לחלק שכנראה אשם.',
 game:{type:'sort',how:'הקש על סימן, ואז על החלק החשוד.',done:'עכשיו אתה מאבחן גם עם האוזניים והאף.',
  buckets:['רצועת אביזרים','רפידות בלמים','מפרק הומוקינטי','מערכת קירור','ממיר קטליטי','דליפת שמן','מיסב גלגל'],
  items:[
   {t:'צפצוף חד בבוקר, רגע אחרי ההתנעה',b:0,e:'הרצועה קרה ומחליקה על הגלגלות.',h:'מה מסתובב מהמנוע ויכול להחליק?'},
   {t:'צפצוף גבוה רק כשלוחצים על הבלם',b:1,e:'לשונית ההתרעה ברפידה נוגעת בדיסק.',h:'מה פועל רק בזמן בלימה?'},
   {t:'נקישות קצובות בפנייה חדה בחניון',b:2,e:'המפרק נשחק, והנקישות גוברות כשהזווית גדולה.',h:'איזה חלק עובד בזווית כשההגה מסובב עד הסוף?'},
   {t:'ריח מתקתק וטיפות ירוקות או ורודות מתחת לרכב',b:3,e:'נוזל קירור הוא מתוק, וצבוע.',h:'איזה נוזל ברכב צבעוני ומתוק?'},
   {t:'ריח של ביצים סרוחות מהאגזוז',b:4,e:'גופרית שלא טופלה כמו שצריך בממיר.',h:'מה מנקה את גזי הפליטה?'},
   {t:'ריח שרוף ועשן דק מתחת למכסה המנוע אחרי נסיעה',b:5,e:'שמן שנוטף על סעפת הפליטה החמה.',h:'איזה נוזל נשרף כשהוא נוגע באגזוז חם?'},
   {t:'זמזום שהולך וגובר עם המהירות',b:6,e:'מיסב שחוק מזמזם יותר ככל שהגלגל מהיר יותר.',h:'מה מסתובב עם הגלגל כל הזמן?'}]},
 quiz:[
  {q:'נדלקה נורה אדומה של לחץ שמן בזמן נסיעה. מה עושים?',o:['ממשיכים עד הבית','עוצרים בהקדם הבטוח, מכבים מנוע ובודקים שמן','מגבירים את הרדיו','מוסיפים מים לרדיאטור'],a:1,e:'בלי לחץ שמן המנוע יכול להיהרס תוך דקות. אדום = לעצור.'},
  {q:'מה ההבדל בין נורת בדיקת מנוע דולקת קבוע לבין מהבהבת?',o:['אין הבדל','קבוע: לבדוק בקרוב. מהבהבת: החמצת הצתה חמורה, להאט ולהגיע מיד למוסך','מהבהבת זה רק תקלה בנורה','קבוע זה יותר מסוכן'],a:1,e:'הבהוב אומר שדלק לא שרוף נכנס לאגזוז ועלול להרוס את הממיר הקטליטי.'},
  {q:'מה מציינת האות P בקוד P0420?',o:['Parking, חניה','Powertrain, מנוע ותיבה','Pressure, לחץ אוויר','Police'],a:1,e:'P למנוע ותיבה, C לשלדה, B למרכב, U לתקשורת בין מחשבים.'},
  {q:'קוד P0304 אומר...',o:['החמצת הצתה בצילינדר 4','מצבר חלש','תקלה בתיבה','צמיג 4 חסר אוויר'],a:0,e:'P03 זו מערכת ההצתה, ו-04 בסוף הוא מספר הצילינדר.'},
  {q:'איפה בדרך כלל נמצא שקע ה-OBD-II?',o:['בתא המטען','מתחת ללוח המחוונים, בצד הנהג','על המנוע','מתחת לרכב'],a:1,e:'התקן דורש שהוא יהיה קרוב לנהג. לרוב מתחת להגה, ליד הברכיים.'},
  {q:'נקישות קצובות כשמסובבים את ההגה עד הסוף ונוסעים. החשוד הוא...',o:['המצבר','מפרק הומוקינטי','המצתים','רצועת התזמון'],a:1,e:'המפרק מעביר כוח לגלגל הקדמי גם כשהוא מסובב בזווית. כשהוא שחוק הוא נוקש בפניות חדות.'},
  {q:'נורת ABS כתומה דולקת. האם יש בלמים?',o:['לא, אסור לנסוע בכלל','כן, הבלמים הרגילים עובדים, אבל בלי ההגנה מנעילת גלגלים','רק בלם יד','רק בירידות'],a:1,e:'ABS הוא שכבה נוספת מעל הבלמים. אם נדלקת גם נורת הבלמים האדומה, זה כבר סיפור אחר.'},
  {q:'ריח מתקתק בתוך התא ואדים על השמשה. מה החשד?',o:['דליפת נוזל קירור מרדיאטור החימום','שמן שרוף','בנזין','רפידות'],a:0,e:'נוזל קירור מתוק. רדיאטור החימום יושב מאחורי הלוח, ודליפה בו מורגשת בתוך התא.'}],
 pass:6,
 gl:{c_mil:['נורת בדיקת מנוע','Check engine light, MIL','נורה כתומה בצורת מנוע. נדלקת כשהמחשב מזהה תקלה במנוע או בבקרת הפליטה ושומר קוד.'],
  c_abs:['ABS','Anti-lock Braking System','מערכת שמונעת מהגלגלים להינעל בבלימה חזקה, כדי שאפשר יהיה להמשיך לנווט.'],
  c_tpms:['חיישן לחץ אוויר','TPMS, Tyre Pressure Monitoring System','מערכת שמתריעה כשהלחץ באחד הצמיגים נמוך.'],
  c_ecu:['מחשב מנוע','ECU, Engine Control Unit','המחשב שמנהל את ההזרקה וההצתה, קורא את כל החיישנים ושומר קודי תקלה.'],
  c_dtc:['קוד תקלה','DTC, Diagnostic Trouble Code','קוד של אות וארבע ספרות שהמחשב שומר כשהוא מזהה בעיה, כמו P0301.'],
  c_obd:['OBD-II','On-Board Diagnostics','תקן לאבחון עצמי של הרכב, עם שקע אחיד שאליו מחברים סורק וקוראים קודי תקלה ונתונים חיים.'],
  c_misfire:['החמצת הצתה','Misfire','מצב שבו התערובת בצילינדר לא נשרפת כמו שצריך. המנוע רועד ומאבד כוח. הסיבות: מצת, סליל הצתה, מזרק או דליפת אוויר.'],
  c_belt:['רצועת אביזרים','Serpentine / accessory belt','רצועה שמסובבת מגל הארכובה את האלטרנטור, מדחס המזגן ולעיתים משאבת המים.'],
  c_cv:['מפרק הומוקינטי','CV joint','מפרק בקצה גל ההינע שמעביר כוח לגלגל הקדמי גם כשהוא מסובב ועולה ויורד.'],
  c_cat:['ממיר קטליטי','Catalytic converter','קופסה במערכת הפליטה עם מתכות יקרות, שהופכת גזים רעילים לפחות מזיקים.'],
  c_esp:['בקרת יציבות','ESP / ESC','מערכת שבולמת גלגל בודד ומפחיתה כוח מנוע כדי למנוע החלקה. מבוססת על חיישני ה-ABS.']},
 glossKeys:['c_mil','c_abs','c_tpms','c_esp','c_ecu','c_dtc','c_obd','c_misfire','c_belt','c_cv','c_cat']
});

/* ======================= Lesson 12: final project, your garage ======================= */
XL.push({n:12,
 intro:`<p>ברוך הבא למוסך שלך. שבעה רכבים מחכים בחוץ, ולכל אחד תיק עם תלונה של הלקוח. אתה יכול לשאול שאלות ולהריץ בדיקות, אבל כל בדיקה לוקחת זמן, והלקוח משלם עליו. כשאתה חושב שאתה יודע מה הבעיה, קבע ${T('c_diag','אבחנה')}.</p>
 <p>כאן נפגש כל מה שלמדת: מנוע והצתה, קירור, בלמים, מתלים וצמיגים, חשמל, רכב חשמלי וקודי OBD. מכונאי טוב לא מחליף חלקים עד שזה עובד. הוא מתחיל מהבדיקה הזולה והמהירה, משתמש ב${T('c_swap','בדיקת החלפה')} כשאפשר, וזוכר שהתקלה הנפוצה ביותר היא בדרך כלל האשמה.</p>`,
 simTitle:'המוסך: שבעה תיקים פתוחים',simDark:true,
 simText:`<p>בחר תיק, הרץ בדיקות וקבע אבחנה. כל דקה במוסך מורידה קצת מהציון, ואבחנה שגויה מורידה הרבה. ניחוש בלי אף בדיקה יקבל לכל היותר חצי מהניקוד. פתור לפחות 4 תיקים כדי לסמן את השלב.</p>`,
 simLabel:'פתרתי 4 תיקים במוסך',
 sim(el,done,st){
  const CASES=[
   {id:'c1',t:'קליק בבוקר',car:'סדאן משפחתית, בת 6',z:'bat',q:'״בבוקר אני מסובב מפתח ושומע רק קליק-קליק-קליק. אתמול זה עוד הניע, אבל לאט.״',
    tests:[['שאל את הלקוח על המצבר והנסיעות',5,'המצבר הוחלף לפני 5 שנים. הוא נוסע בעיקר 5 דקות לעבודה ובחזרה.',1,'bat'],['מדוד מתח מצבר, מנוע כבוי',5,'12.0 וולט אחרי לילה. המצבר כמעט ריק.',1,'bat'],['מדוד מתח בזמן ניסיון התנעה',5,'המתח צונח ל-7.8 וולט והמתנע רק מקליק. מצבר תקין לא יורד מתחת לכ-9.6.',1,'bat'],['התנע בכבלים ומדוד טעינה',15,'עם כבלים הרכב מניע מיד. במנוע פועל: 14.3 וולט, האלטרנטור טוען.',1,'eng'],['סריקת OBD',10,'אין קודי תקלה שמורים.',0,'dash'],['בדוק כמה דלק יש',2,'חצי מכל.',0,'dash']],
    dx:[['bat','מצבר חלש שצריך להחליף'],['alt','אלטרנטור שלא טוען'],['str','מתנע תקול'],['fuel','משאבת דלק תקולה']],ans:'bat',
    why:{alt:'אלטרנטור תקול היה מראה פחות מ-13 וולט במנוע פועל, ובדרך כלל גם נורית טעינה אדומה בנסיעה.',str:'מתנע תקול לא היה מוריד את מתח המצבר במנוח, ועם כבלים הרכב עדיין לא היה מניע.',fuel:'בבעיית דלק המתנע מסובב את המנוע יפה, והוא פשוט לא נדלק. כאן המתנע בכלל לא מסתובב.'},
    ex:'מצבר בן 5, נסיעות קצרות שלא מספיקות לטעון אותו, ו-12.0 וולט במנוח. בהתנעה הוא קורס ל-7.8 וולט, והסולנואיד מקליק בלי כוח לסובב את המתנע. האלטרנטור תקין, אז מחליפים מצבר.'},
   {id:'c2',t:'מתחמם בפקקים',car:'האצ׳בק, בן 9',z:'cool',q:'״בכביש מהיר הכול תקין. אבל בפקק מחוג החום עולה לאדום.״',
    tests:[['בדוק מפלס נוזל קירור (מנוע קר!)',5,'המפלס במיכל העודף בין MIN ל-MAX. אין סימני נזילה.',1,'cool'],['הנע, חכה שיתחמם וצפה במאוורר',15,'המחוג עולה מעל האמצע, והמאוורר שמאחורי הרדיאטור לא מסתובב בכלל.',1,'cool'],['בדוק נתיך וממסר של המאוורר',10,'הנתיך והממסר תקינים. גם כשמחברים את המאוורר ישירות ל-12 וולט הוא לא זז: המנוע החשמלי שלו שרוף.',1,'cool'],['נסיעת מבחן בכביש פתוח',20,'ב-90 קמ״ש המחוג באמצע, יציב. האוויר מהנסיעה מקרר את הרדיאטור.',0,'eng'],['סריקת OBD',10,'קוד P0480: תקלה במעגל הבקרה של מאוורר הקירור 1.',1,'dash'],['בדוק שמן מנוע',5,'השמן במפלס תקין וצבעו ענבר. לא קשור.',0,'eng']],
    dx:[['fan','מאוורר קירור תקול'],['thermo','תרמוסטט תקוע סגור'],['pump','משאבת מים תקולה'],['gasket','אטם ראש שרוף']],ans:'fan',
    why:{thermo:'תרמוסטט סגור חוסם את הזרימה לרדיאטור, והמנוע היה מתחמם גם בכביש מהיר.',pump:'משאבה מתה גורמת להתחממות בכל מהירות, לא רק בעמידה.',gasket:'אטם ראש שרוף מאבד נוזל קירור, לעיתים עם עשן לבן ומתוק מהאגזוז. כאן המפלס תקין.'},
    ex:'בנסיעה מהירה האוויר זורם דרך הרדיאטור לבד. בעמידה רק המאוורר מזרים אוויר, וכשהוא שרוף המנוע מתחמם בדיוק בפקקים. מחליפים מאוורר. ותזכורת: לא פותחים מכסה רדיאטור חם, הנוזל בלחץ ויכול לכוות.'},
   {id:'c3',t:'צפצוף בבלימה',car:'קרוסאובר, בן 4, 70,000 ק״מ',z:'whf',q:'״כל פעם שאני בולם יש צפצוף גבוה וחד. כשאני משחרר את הבלם זה נעלם.״',
    tests:[['נסיעת מבחן עם בלימות',15,'צפצוף מתכתי גבוה רק בזמן לחיצה על הבלם. אין רעידה בהגה.',1,'whf'],['הסתכל על הרפידות דרך החישורים',10,'בגלגלים הקדמיים נשארו כ-2 מ״מ חומר חיכוך (חדשה: כ-10 עד 12 מ״מ). לשונית ההתרעה כבר נוגעת בדיסק.',1,'whf'],['בדוק מפלס נוזל בלמים',5,'קצת מעל MIN. צפוי כשהרפידות שחוקות, כי הבוכנות בקליפר יצאו החוצה.',0,'eng'],['מדוד עובי דיסקים',15,'הדיסקים חלקים ובעובי תקין.',0,'whf'],['בדוק רצועת אביזרים',5,'הרצועה במצב טוב, בלי סדקים.',0,'eng']],
    dx:[['pads','רפידות בלמים שחוקות'],['belt','רצועת אביזרים מחליקה'],['bearing','מיסב גלגל שחוק'],['abs','תקלה במערכת ABS']],ans:'pads',
    why:{belt:'רצועה מחליקה מצפצפת בהתנעה או בסיבוב הגה, לא דווקא בבלימה.',bearing:'מיסב שחוק מזמזם וגובר עם המהירות, גם בלי לבלום.',abs:'תקלת ABS מדליקה נורה כתומה בלוח. היא לא מצפצפת.'},
    ex:'ברפידות רבות יש לשונית מתכת שנוגעת בדיסק כשנשארים כ-2 עד 3 מ״מ, והיא מצפצפת בכוונה. מחליפים רפידות עכשיו, לפני שמתכת תשרוט את הדיסק.'},
   {id:'c4',t:'רעידות ב-100',car:'סדאן, בת 3',z:'whf',q:'״החלפתי צמיגים לפני שבועיים. מאז, בסביבות 100 קמ״ש ההגה רועד לי בידיים.״',
    tests:[['נסיעת מבחן במהירויות שונות',20,'רעידה בהגה בין 90 ל-110 קמ״ש. מעל 120 היא כמעט נעלמת, וב-50 אין כלום.',1,'whf'],['בלימה חזקה מ-100 קמ״ש',10,'בבלימה אין רעידה מיוחדת בדוושה או בהגה. הדיסקים כנראה ישרים.',1,'whf'],['בדוק לחץ אוויר',5,'כל הצמיגים על 32 PSI, לפי המלצת היצרן.',0,'whr'],['הרם את הרכב ובדוק גלגלים',15,'בגלגל הקדמי השמאלי יש סימן דבק במקום שבו הייתה משקולת איזון, והמשקולת חסרה.',1,'whf'],['מדוד כיוון פרונט',30,'הזוויות בטווח של היצרן. הרכב לא מושך לצד.',0,'whf']],
    dx:[['bal','איזון גלגלים'],['align','כיוון פרונט'],['disc','דיסקים עקומים'],['gear','תקלה בתיבת ההילוכים']],ans:'bal',
    why:{align:'פרונט לא מכוון גורם למשיכה לצד ולשחיקה לא אחידה של צמיגים, לא לרעידה בטווח מהירות.',disc:'דיסק עקום רועד בזמן בלימה. כאן הבלימה חלקה.',gear:'תקלה בתיבה מורגשת בהחלפת הילוכים או בהילוך מסוים, לא ברעידה בהגה סביב מהירות אחת.'},
    ex:'גלגל לא מאוזן רועד בטווח מהירויות מסוים, לרוב 80 עד 120 קמ״ש, ואם הוא מקדימה מרגישים את זה בהגה. משקולת קטנה נפלה. מאזנים מחדש במכונת איזון, עבודה של דקות.'},
   {id:'c5',t:'נורת מנוע ורעידות בסרק',car:'סטיישן, בן 8, 4 צילינדרים',z:'eng',q:'״נדלקה לי נורה כתומה של מנוע. ברמזור הרכב רועד, ובעלייה הוא חלש.״',
    tests:[['סריקת OBD',10,'קוד P0302: החמצת הצתה בצילינדר 2.',1,'dash'],['החלף בין סלילי ההצתה של צילינדר 2 ו-3',15,'אחרי ההחלפה הקוד הוא P0303. התקלה עברה לצילינדר 3 יחד עם הסליל!',1,'eng'],['פרק ובדוק את המצת של צילינדר 2',20,'המצת בצבע חום-אפור ובמרווח תקין, כמו שאר המצתים.',0,'eng'],['מדוד מתח מצבר',5,'12.6 וולט בכבוי, 14.1 בפועל. תקין.',0,'bat'],['בדוק לחץ דלק',20,'לחץ הדלק בטווח של היצרן.',0,'eng']],
    dx:[['coil','סליל הצתה תקול בצילינדר 2'],['plug','מצת שחוק בצילינדר 2'],['o2','חיישן חמצן תקול'],['pump','משאבת דלק חלשה']],ans:'coil',
    why:{plug:'אילו המצת היה אשם, ההחמצה הייתה נשארת בצילינדר 2 גם אחרי שהעברנו את הסליל לצילינדר אחר.',o2:'חיישן חמצן תקול נותן קודים מסדרת P013x, לא החמצת הצתה בצילינדר אחד.',pump:'משאבה חלשה פוגעת בכל הצילינדרים ביחד, לא בצילינדר אחד.'},
    ex:'P0302 אומר שבצילינדר 2 התערובת לא נשרפת. בבדיקת ההחלפה התקלה ״עברה״ עם הסליל, ולכן הסליל אשם ולא המצת. מחליפים סליל אחד, ולא את כל המערכת.'},
   {id:'c6',t:'מושך ימינה',car:'מיני-ואן, בן 5',z:'whf',q:'״בכביש ישר אני צריך להחזיק את ההגה קצת שמאלה כל הזמן, אחרת הרכב בורח ימינה.״',
    tests:[['בדוק לחץ אוויר',5,'קדמי ימני: 22 PSI. כל השאר: 33 PSI. בצמיג תקוע בורג קטן.',1,'whf'],['נסיעת מבחן',15,'הרכב מושך ימינה כל הזמן, גם בלי לבלום. בבלימה המשיכה לא מתחזקת.',1,'whf'],['מדוד כיוון פרונט',30,'הזוויות בטווח של היצרן.',0,'whf'],['בדוק חום בגלגלים אחרי נסיעה',10,'כל הגלגלים בחום דומה. אין בלם תפוס.',0,'whr'],['בדוק מתלים והיגוי',20,'אין משחקים חריגים, הבולמים יבשים.',0,'whf']],
    dx:[['tyre','תקר איטי בצמיג הקדמי הימני'],['align','כיוון פרונט'],['brake','קליפר בלם תפוס'],['susp','זרוע מתלה כפופה']],ans:'tyre',
    why:{align:'פרונט יכול לגרום למשיכה, אבל צמיג חסר אוויר בצד אחד נפוץ וזול יותר, ותמיד בודקים אותו קודם.',brake:'בלם תפוס מחמם גלגל אחד, והמשיכה מתחזקת בבלימה.',susp:'זרוע כפופה מגיעה בדרך כלל אחרי מכה, ומשנה את זוויות הפרונט.'},
    ex:'צמיג עם פחות אוויר נמעך יותר, ההתנגדות שלו לגלגול גדלה והרכב נגרר לצד שלו. בורג קטן גרם לתקר איטי. מתקנים, מנפחים ובודקים שוב: המשיכה נעלמת.'},
   {id:'c7',t:'הטווח של החשמלית צנח',car:'רכב חשמלי, בן 2, סוללה 64 קוט״ש',z:'bat',q:'״בקיץ הייתי עושה 400 ק״מ על טעינה. עכשיו בחורף, בגולן, אני בקושי מגיע ל-300.״',
    tests:[['קרא דוח בריאות סוללה (SOH)',10,'בריאות הסוללה 97%. סוללה כמעט חדשה.',1,'bat'],['שאל על הרגלי הנהיגה',5,'נוסע בבקרים ב-3 מעלות, חימום על 24, הרבה כביש מהיר ב-110.',1,'dash'],['בדוק צריכה במחשב הנסיעה',5,'צריכה ממוצעת: 21 קוט״ש ל-100 ק״מ. בקיץ זה היה כ-15.',1,'dash'],['בדוק לחץ אוויר',5,'כל הצמיגים 2 PSI מתחת להמלצה, כי הקור מוריד לחץ. ניפחנו.',0,'whr'],['סריקה במחשב אבחון',15,'אין קודי תקלה במערכת המתח הגבוה.',0,'dash']],
    dx:[['normal','אין תקלה: קור, חימום ומהירות'],['battery','הסוללה התבלתה וצריך להחליף'],['motor','מנוע חשמלי תקול'],['regen','הבלימה הרגנרטיבית לא עובדת']],ans:'normal',
    why:{battery:'בריאות של 97% אומרת שהסוללה כמעט חדשה. סוללה בלויה הייתה מקצרת את הטווח גם בקיץ.',motor:'מנוע תקול מדליק נורות, משמיע רעשים או מגביל הספק. הוא לא רק מקצר טווח.',regen:'בקור הרגנרציה מוגבלת מעט כשהסוללה קרה, אבל זה חלק מהתופעה הרגילה ולא תקלה.'},
    ex:'64 קוט״ש חלקי 21 קוט״ש ל-100 ק״מ זה כ-300 ק״מ. בקיץ, ב-15, יוצא כ-420. בקור הסוללה פחות יעילה, חימום התא צורך אנרגיה, ובמהירות גבוהה התנגדות האוויר גדלה. זה טבעי. חימום מראש כשהרכב עוד בטעינה וניפוח צמיגים עוזרים.'}];
  const Z={eng:[118,78],bat:[150,70],cool:[70,92],whf:[92,138],whr:[300,138],dash:[205,70]};
  const o=st(); o.garage=o.garage||{};
  let cur=null,ran=new Set(),wrong=0,mins=0,solvedNow=false,pulse=null,pt=0;
  el.innerHTML=`<div class="simgrid"><div class="stage">
    <svg viewBox="0 0 380 170" aria-label="רכב במוסך">
     <rect x="0" y="158" width="380" height="8" fill="#2a2f37"/>
     <path d="M20 128 L28 96 Q34 84 52 82 L110 76 L150 46 Q160 38 176 38 L262 38 Q278 38 290 50 L318 78 L346 84 Q362 88 362 104 L362 128 Z" fill="#2c3a55" stroke="#5b7fd6" stroke-width="3"/>
     <path d="M160 48 L178 46 L178 76 L124 78 Z M190 46 L256 46 Q268 46 276 56 L294 78 L190 78 Z" fill="#9fc0e8" opacity=".55"/>
     <circle cx="92" cy="138" r="22" fill="#121417" stroke="#9aa3ad" stroke-width="5"/><circle cx="300" cy="138" r="22" fill="#121417" stroke="#9aa3ad" stroke-width="5"/>
     <circle cx="92" cy="138" r="7" fill="#5a6068"/><circle cx="300" cy="138" r="7" fill="#5a6068"/>
     <rect x="24" y="96" width="14" height="8" rx="3" fill="#ffd84a"/>
     <circle id="m12ring" cx="0" cy="0" r="18" fill="none" stroke="#ff5c85" stroke-width="4" opacity="0"/>
    </svg>
    <div id="m12case"></div>
    <ol id="m12log" style="list-style:none;padding:0;margin:12px 0 0;display:grid;gap:8px"></ol>
   </div>
   <div class="card2">
    <b>תיקים</b><div class="seg" id="m12cases"></div>
    <p id="m12meter" style="color:#aeb5be;margin:12px 0 0"></p>
    <div id="m12work" hidden>
     <b style="display:block;margin-top:12px">בדיקות</b><div class="seg" id="m12tests" style="flex-direction:column;align-items:stretch"></div>
     <b style="display:block;margin-top:12px">אבחנה</b><div class="seg" id="m12dx" style="flex-direction:column;align-items:stretch"></div>
    </div>
    <div id="m12fb" aria-live="polite"></div>
   </div></div>
   <div class="card2" id="m12total" style="margin-top:20px"></div>`;
  const ring=$('#m12ring');
  function score(){let s=Math.round(100-mins*.5-wrong*25); if(!ran.size)s=Math.min(s,50); return Math.max(10,s);}
  function solvedCount(){return CASES.filter(c=>o.garage[c.id]).length;}
  function total(){const n=solvedCount(), sum=CASES.reduce((a,c)=>a+(o.garage[c.id]||0),0);
   const rank=n<3?'שוליה':n<5?'מכונאי מתחיל':sum>=560?'ראש מוסך':'מכונאי מוסמך';
   $('#m12total').innerHTML=`<h3>הציון של המוסך שלך</h3><p class="big" style="margin:4px 0">${sum} מתוך ${CASES.length*100}</p><p style="color:#aeb5be;margin:0">פתרת ${n} מתוך ${CASES.length} תיקים · הדרגה שלך: <b style="color:#ff8fab">${rank}</b>${n<4?` · עוד ${4-n} כדי לסיים את השלב`:''}</p>`;
   if(n>=4)done();}
  function cases(){$('#m12cases').innerHTML=CASES.map((c,i)=>`<button data-i="${i}" class="${cur===c?'on':''}">${o.garage[c.id]?'✓ ':''}${i+1}. ${c.t}</button>`).join('');}
  function meter(){if(!cur){$('#m12meter').textContent='בחר תיק כדי להתחיל.';return;} $('#m12meter').textContent=`זמן במוסך: ${mins} דק׳ · אבחנות שגויות: ${wrong} · ציון אפשרי עכשיו: ${score()}`;}
  function rdTests(){ $('#m12tests').innerHTML=cur.tests.map((x,j)=>`<button data-j="${j}" style="text-align:start" ${ran.has(j)||solvedNow?'disabled':''}>${ran.has(j)?'✓ ':''}${x[0]} <span style="opacity:.7">· ${x[1]} דק׳</span></button>`).join('');
   $('#m12dx').innerHTML=cur.dx.map(d=>`<button data-v="${d[0]}" style="text-align:start" ${solvedNow?'disabled':''}>${d[1]}</button>`).join('');}
  function open(i){cur=CASES[i]; ran=new Set(); wrong=0; mins=0; solvedNow=false; pulse=null;
   $('#m12case').innerHTML=`<p style="color:#aeb5be;margin:8px 0 2px">תיק ${i+1} · ${cur.car}</p><h3 style="color:#fff;margin:0 0 6px">${cur.t}</h3><p style="margin:0;font-size:17px">${cur.q}</p>`;
   $('#m12log').innerHTML=''; $('#m12fb').innerHTML=o.garage[cur.id]?`<p style="color:#aeb5be;margin-top:10px">כבר פתרת את התיק הזה עם ${o.garage[cur.id]} נקודות. אפשר לפתור שוב ולשפר.</p>`:'';
   $('#m12work').hidden=false; cases(); rdTests(); meter();}
  $('#m12cases').addEventListener('click',e=>{const b=e.target.closest('button'); if(b)open(+b.dataset.i);});
  $('#m12tests').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b||b.disabled)return; const j=+b.dataset.j,x=cur.tests[j]; ran.add(j); mins+=x[1];
   $('#m12log').insertAdjacentHTML('beforeend',`<li style="background:#1f232a;border-radius:10px;padding:10px 12px;border-inline-start:3px solid ${x[3]?'#ff5c85':'#3a3f47'}"><b>${x[0]}</b><br><span style="color:#c9ced6">${x[2]}</span></li>`);
   pulse=Z[x[4]]; pt=0; rdTests(); meter();});
  $('#m12dx').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b||b.disabled)return; const v=b.dataset.v;
   if(v==cur.ans){solvedNow=true; const s=score(); if(!o.garage[cur.id]||s>o.garage[cur.id])o.garage[cur.id]=s; saveS();
    const keys=cur.tests.filter(x=>x[3]).map(x=>x[0]);
    $('#m12fb').innerHTML=`<div class="expl" style="background:#15181d;margin-top:12px"><b style="color:#6ee7a0">נכון! ${s} נקודות.</b> ${cur.ex}<br><span style="color:#aeb5be">הבדיקות שהכריעו: ${keys.join(' · ')}${!ran.size?'. ניחשת בלי לבדוק, ולכן הציון מוגבל לחצי.':''}</span></div>${CASES.some(c=>!o.garage[c.id])?'<button class="btn ruby" id="m12nx">לתיק הבא</button>':''}`;
    const nx=$('#m12nx'); if(nx)nx.onclick=()=>{const i=CASES.findIndex(c=>!o.garage[c.id]); if(i>=0)open(i);};
    pulse=Z[cur.z]; pt=0; rdTests(); cases(); meter(); total();}
   else{wrong++; b.disabled=true; b.style.opacity=.5; $('#m12fb').innerHTML=`<div class="expl" style="background:#15181d;margin-top:12px"><b style="color:#ff8fab">לא זה, מינוס 25.</b> ${cur.why[v]}</div>`; meter();}
  });
  cases(); meter(); total();
  window.__loop(el,(dt)=>{if(!pulse){ring.setAttribute('opacity',0);return;} pt+=dt; const k=(pt%1.2)/1.2; ring.setAttribute('cx',pulse[0]); ring.setAttribute('cy',pulse[1]); ring.setAttribute('r',(12+k*22).toFixed(1)); ring.setAttribute('opacity',(1-k).toFixed(2)); if(pt>4.8)pulse=null;});
 },
 extra:`<h2>שיטת העבודה של מכונאי טוב</h2>
 <ol class="steps s4">
  <li><div><span class="sn">1</span><strong>הקשב ללקוח</strong><small>מתי זה קורה? קר או חם, מהר או לאט, בבלימה או בפנייה? חצי מהאבחנה נמצאת בתשובות.</small></div></li>
  <li><div><span class="sn">2</span><strong>שחזר את התקלה</strong><small>נסיעת מבחן או מדידה שמראה את הבעיה בעיניים שלך.</small></div></li>
  <li><div><span class="sn">3</span><strong>מהזול אל היקר</strong><small>לחץ אוויר, מפלסים, נתיכים וקודי OBD לפני שמפרקים משהו.</small></div></li>
  <li><div><span class="sn">4</span><strong>אמת לפני שמחליפים</strong><small>בדיקת החלפה או מדידה שמוכיחה מי אשם, ובדיקה שוב אחרי התיקון.</small></div></li>
 </ol>
 <p style="margin-top:20px">בתיקים תפגוש כמה מושגים מעשיים: ${T('c_coil','סליל הצתה')} שאפשר להחליף בין צילינדרים, ${T('c_wear','לשונית התרעה')} שמצפצפת ברפידה, ${T('c_fan','מאוורר קירור')}, ${T('c_bal','איזון גלגלים')} מול ${T('c_align','כיוון פרונט')}, ובריאות סוללה, ${T('c_soh','SOH')}, ברכב חשמלי.</p>
 <h3 style="margin-top:28px">מה אפשר לבדוק לבד, ומתי</h3>
 <ul class="tl tl2">
  <li><b>כל חודש</b><span>לחץ אוויר בצמיגים (כשהם קרים), כולל רזרבי, ועומק חריצים.</span></li>
  <li><b>כל כמה שבועות</b><span>מפלס שמן במדיד, נוזל קירור במיכל העודף (מנוע קר), נוזל שמשות.</span></li>
  <li><b>כל 10,000 עד 15,000 ק״מ</b><span>החלפת שמן ומסנן, או פעם בשנה. לפי ספר הרכב.</span></li>
  <li><b>כל שנתיים בערך</b><span>החלפת נוזל בלמים, שסופג לחות עם הזמן.</span></li>
  <li><b>אחרי 3 שנים</b><span>בדיקת מצבר במוסך לפני החורף או הקיץ.</span></li>
 </ul>
 <p class="note">מרווחי טיפול משתנים מרכב לרכב. המקור הקובע הוא תמיד ספר הרכב של היצרן.</p>`,
 gameTitle:'משחק התאמה: איזו מערכת אשמה?',gameLabel:'מיינתי תסמינים למערכות',
 gameText:'סיכום של כל הקורס: לכל תסמין, באיזו מערכת מתחילים לחפש?',
 game:{type:'sort',how:'הקש על תסמין, ואז על המערכת שבה תתחיל לחפש.',done:'עברת את כל הרכב, מהבוכנה ועד הסוללה. אתה מוכן למוסך.',
  buckets:['מנוע, דלק והצתה','קירור','הנעה ותיבה','בלמים','מתלים, היגוי וצמיגים','חשמל','חשמלי והיברידי'],
  items:[
   {t:'נורת מנוע מהבהבת והמנוע רועד',b:0,e:'החמצת הצתה: מצת, סליל או מזרק.',h:'רעידות ונורת מנוע מובילות להצתה.'},
   {t:'עשן כחול מהאגזוז',b:0,e:'שמן נשרף בתוך הצילינדרים.',h:'עשן כחול = שמן שנשרף בתוך המנוע.'},
   {t:'מחוג החום עולה ויש שלולית ורודה',b:1,h:'שלולית צבעונית ומתוקה וחום עולה.'},
   {t:'המנוע מסתובב מהר אבל הרכב כמעט לא מאיץ',b:2,e:'קלאץ׳ שמחליק: הכוח לא עובר לגלגלים.',h:'הכוח מהמנוע לא מגיע לגלגלים. מה מחבר ביניהם?'},
   {t:'נקישות בפנייה חדה',b:2,e:'מפרק הומוקינטי הוא חלק ממערכת ההנעה.',h:'החלק שמעביר כוח לגלגל המסובב.'},
   {t:'הדוושה שוקעת עמוק ורכה',b:3,e:'אוויר או דליפה במערכת ההידראולית.',h:'איזו דוושה מרגישה ״ספוגית״?'},
   {t:'הרכב ממשיך לקפץ אחרי מהמורה',b:4,e:'בולמי זעזועים שחוקים.',h:'מי אמור לבלום את הקפיצות?'},
   {t:'שחיקה רק בצד הפנימי של הצמיגים',b:4,e:'כיוון פרונט לא תקין.',h:'זוויות הגלגלים.'},
   {t:'נורית מצבר אדומה בזמן נסיעה',b:5,e:'האלטרנטור לא טוען.',h:'מי טוען את המצבר בנסיעה?'},
   {t:'רק קליק כשמנסים להתניע',b:5,h:'מתנע וסולנואיד בלי מספיק זרם.'},
   {t:'נורה צהובה של מתח גבוה והרכב מגביל הספק',b:6,e:'תקלה במערכת המתח הגבוה. רק טכנאי מוסמך.',h:'מתח גבוה = רק ברכב מחושמל.'}]},
 quiz:[
  {q:'הרכב רק מקליק בבוקר, והמתח במנוח 12.0 וולט. מה הדבר הראשון לחשוד בו?',o:['מצבר חלש','תיבת הילוכים','מאוורר','רפידות'],a:0,e:'12.0 וולט במנוח הוא מצבר כמעט ריק. הקליק הוא הסולנואיד שאין לו מספיק זרם כדי לסובב את המתנע.'},
  {q:'מנוע מתחמם רק בפקקים ולא בכביש מהיר. מה החשוד המוביל?',o:['תרמוסטט סגור','מאוורר הקירור','המצבר','המצתים'],a:1,e:'בנסיעה האוויר זורם לבד דרך הרדיאטור. בעמידה רק המאוורר עושה את העבודה.'},
  {q:'רעידה בהגה סביב 100 קמ״ש בלבד, בלי קשר לבלימה. מה סביר?',o:['גלגל לא מאוזן','רפידות שחוקות','מצבר חלש','שמן ישן'],a:0,e:'חוסר איזון מורגש בטווח מהירויות מסוים. רעידה בבלימה דווקא מצביעה על דיסקים.'},
  {q:'מה עושה בדיקת החלפה (למשל העברת סליל הצתה לצילינדר אחר)?',o:['חוסכת דלק','מראה אם התקלה ״עוברת״ עם החלק, וכך מוכיחה מי אשם','מנקה את המנוע','מאפסת את הקודים'],a:1,e:'אם הקוד עבר מ-P0302 ל-P0303 יחד עם הסליל, הסליל אשם. אם נשאר בצילינדר 2, מחפשים במצת או במזרק.'},
  {q:'רכב מושך לצד אחד. מה בודקים קודם?',o:['מחליפים מתלים','לחץ אוויר בצמיגים','מחליפים הגה','כיוון פרונט ב-300 ש״ח'],a:1,e:'מהזול אל היקר: בדיקת לחץ לוקחת דקה ועולה כלום, וצמיג חסר אוויר הוא סיבה נפוצה מאוד.'},
  {q:'אסור לפתוח מכסה רדיאטור כשהמנוע חם, כי...',o:['הנוזל יתקרר מהר מדי','המערכת בלחץ והנוזל מעל 100 מעלות, והוא יכול להתפרץ ולכוות','זה ימחק את הקודים','הרדיאטור יתפוצץ מיד'],a:1,e:'הלחץ מעלה את נקודת הרתיחה. כשפותחים, הנוזל רותח בבת אחת ומתפרץ. מחכים שהמנוע יתקרר.'},
  {q:'טווח של רכב חשמלי ירד מ-420 ל-300 ק״מ בחורף, והבריאות של הסוללה 97%. מה המסקנה?',o:['להחליף סוללה','תופעה רגילה של קור, חימום ומהירות','להחליף מנוע','לא לנסוע בחורף'],a:1,e:'הסוללה בריאה. בקור הצריכה עולה בגלל החימום והכימיה של הסוללה, והטווח חוזר באביב.'},
  {q:'מה הסדר הנכון של אבחון?',o:['להחליף חלקים עד שזה עובד','להקשיב, לשחזר, לבדוק מהזול אל היקר, לאמת ואז לתקן','לסרוק OBD ולהחליף את מה שכתוב','לשאול בפורום'],a:1,e:'קוד OBD הוא נקודת התחלה, לא אבחנה. גם P0302 יכול להיות סליל, מצת או מזרק.'}],
 pass:6,
 gl:{c_diag:['אבחנה','Diagnosis','קביעה מבוססת בדיקות של מה בדיוק תקול, לפני שמחליפים חלק.'],
  c_swap:['בדיקת החלפה','Swap test','מחליפים בין שני חלקים זהים (למשל סלילי הצתה) ובודקים אם התקלה עוברת יחד עם החלק.'],
  c_bal:['איזון גלגלים','Wheel balancing','הוספת משקולות קטנות לחישוק כדי שהגלגל יסתובב בלי לרעוד.'],
  c_align:['כיוון פרונט','Wheel alignment','כיוון הזוויות של הגלגלים ביחס לרכב ולכביש. לא מכוון: משיכה לצד ושחיקה לא אחידה.'],
  c_coil:['סליל הצתה','Ignition coil','שנאי קטן שהופך 12 וולט לעשרות אלפי וולט, כדי שהמצת ייצור ניצוץ.'],
  c_soh:['בריאות סוללה','SOH, State of Health','כמה מהקיבולת המקורית נשארה לסוללה. 100% זה חדשה.'],
  c_fan:['מאוורר קירור','Radiator fan','מאוורר חשמלי שמזרים אוויר דרך הרדיאטור כשהרכב עומד או נוסע לאט.'],
  c_wear:['לשונית התרעה','Brake wear indicator','לשונית מתכת קטנה ברפידה שמצפצפת על הדיסק כשהרפידה כמעט נגמרה.']},
 glossKeys:['c_diag','c_swap','c_bal','c_align','c_coil','c_soh','c_fan','c_wear']
});
})();
