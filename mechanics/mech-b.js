/* Module B, lessons 5-8: driveline, brakes, suspension & steering, tires */
window.XL=window.XL||[];
(function(){
const $=s=>document.querySelector(s);
const fmt=(n,d=0)=>Number(n).toLocaleString('he-IL',{maximumFractionDigits:d,minimumFractionDigits:d});
const seg=(id,opts,cur)=>`<div class="seg" id="${id}">${opts.map(([k,t])=>`<button type="button" data-k="${k}" class="${k==cur?'on':''}">${t}</button>`).join('')}</div>`;
const setSeg=(id,k)=>document.querySelectorAll('#'+id+' button').forEach(b=>b.classList.toggle('on',b.dataset.k==k));
const mix=(a,b,t)=>{t=Math.max(0,Math.min(1,t)); const p=x=>[1,3,5].map(i=>parseInt(x.substr(i,2),16)); const A=p(a),B=p(b); return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')+')';};
const smooth=x=>{x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x);};

/* ---------------- Lesson 5: from gearbox to wheels ---------------- */
XL.push({n:5,
 intro:`<p>המנוע ותיבת ההילוכים מייצרים סיבוב, אבל הסיבוב הזה צריך להגיע לגלגלים. איך הוא מגיע, ולאילו גלגלים, תלוי בסוג ההנעה. ב<button class="t" data-k="b_fwd">הנעה קדמית</button>, הנפוצה ביותר ברכבים פרטיים, המנוע מסובב את הגלגלים הקדמיים, אותם גלגלים שגם פונים. ב<button class="t" data-k="b_rwd">הנעה אחורית</button> הכוח עובר אחורה דרך <button class="t" data-k="b_driveshaft">גל הינע</button> ארוך שעובר לאורך הרכב. ב<button class="t" data-k="b_awd">הנעה כפולה</button> כל ארבעת הגלגלים יכולים לקבל כוח בכל רגע, וב<button class="t" data-k="b_4x4">4x4</button> של רכבי שטח משלבים את ההנעה לסרן השני לפי הצורך, בעזרת <button class="t" data-k="b_transfer">תיבת העברה</button>.</p>
 <p>בהנעה קדמית אין גל הינע ארוך. במקומו יש שני <button class="t" data-k="b_halfshaft">צירי הנעה</button> קצרים, אחד לכל גלגל, ובכל ציר שני <button class="t" data-k="b_cv">מפרקים הומוקינטיים</button>: מפרקים שמעבירים סיבוב חלק גם כשהגלגל פונה וקופץ למעלה ולמטה. כל מפרק עטוף ב<button class="t" data-k="b_boot">גומיית מגן</button> מלאה בגריז. כשהגומייה נקרעת, הגריז בורח, חול ומים נכנסים, ואחרי זמן מה המפרק מתחיל לנקוש: ״טק-טק-טק״ קצוב כשפונים חזק ונוסעים לאט, למשל ביציאה מחניה.</p>
 <p>ואז מגיע החלק החכם: ה<button class="t" data-k="b_diff">דיפרנציאל</button>. בפנייה הגלגל החיצוני עובר דרך ארוכה יותר מהפנימי באותו זמן, ולכן הוא חייב להסתובב מהר יותר. אם שני הגלגלים היו מחוברים לציר קשיח אחד, אחד מהם היה נגרר ומחליק. הדיפרנציאל, קופסת גלגלי שיניים באמצע הסרן, מחלק את הכוח לשני הצדדים ונותן לכל גלגל להסתובב במהירות שהוא צריך. באותה קופסה יש גם <button class="t" data-k="b_final">יחס העברה סופי</button>, שמוריד את הסל״ד פעם אחרונה לפני הגלגלים.</p>
 <p>לדיפרנציאל רגיל, ״פתוח״, יש חולשה אחת: הוא שולח לשני הצדדים מומנט שווה. אם גלגל אחד על בוץ ומסתובב בלי אחיזה, גם השני מקבל רק את המעט הזה, והרכב תקוע. בשביל זה יש <button class="t" data-k="b_lsd">דיפרנציאל מוגבל החלקה</button>, שמעביר יותר כוח לגלגל שיש לו אחיזה, וברכבי שטח גם אפשרות לנעול את הדיפרנציאל לגמרי.</p>`,
 simTitle:'רכב בפנייה, מבט מלמעלה',
 simText:`<p>הרכב נוסע במהירות 30 קמ״ש. סובב את ההגה וראה את המסלול של כל גלגל ואת הסל״ד שלו. שים לב שגם הגלגלים הקדמיים פונים בזוויות שונות זה מזה: זו <button class="t" data-k="b_ackermann">גיאומטריית אקרמן</button>. אחר כך החלף סוג הנעה, ונסה לנעול את הדיפרנציאל באמצע פנייה.</p>`,
 simLabel:'סובבתי הגה וראיתי את הדיפרנציאל',
 sim(el,done){
  const s=40,L=2.6,TR=1.55,CX=200,FY=150,RY=FY+L*s,hw=TR*s/2,CIRC=1.95,V=30/3.6;
  const W=[['fl',CX-hw,FY],['fr',CX+hw,FY],['rl',CX-hw,RY],['rr',CX+hw,RY]];
  const wheel=(k,x,y)=>`<g id="m5w-${k}" transform="translate(${x} ${y})"><rect x="-8" y="-17" width="16" height="34" rx="4" fill="#5a6068" class="m5tire"/><g clip-path="url(#m5wc)"><g class="m5st">${[-30,-20,-10,0,10,20,30].map(v=>`<line x1="-8" x2="8" y1="${v}" y2="${v}" stroke="#15181d" stroke-width="2.5"/>`).join('')}</g></g></g>`;
  el.innerHTML=`<div class="simgrid"><div class="stage">
   <svg viewBox="0 0 400 420" aria-label="מבט מלמעלה על רכב בפנייה, עם המסלול והסל״ד של כל גלגל">
    <defs><clipPath id="m5wc"><rect x="-8" y="-17" width="16" height="34" rx="4"/></clipPath></defs>
    <g id="m5arcs" fill="none" stroke-width="2" stroke-dasharray="6 6"></g>
    <circle id="m5ctr" r="6" fill="#f4b942"/>
    <rect x="${CX-38}" y="${FY-58}" width="76" height="${L*s+112}" rx="26" fill="#2a2f37" stroke="#4a505a" stroke-width="2"/>
    <rect x="${CX-30}" y="${FY+14}" width="60" height="22" rx="8" fill="#3a4250"/>
    <rect x="${CX-28}" y="${RY+8}" width="56" height="16" rx="6" fill="#3a4250"/>
    <rect id="m5eng" x="${CX-18}" y="${FY-46}" width="36" height="22" rx="4" fill="#5a6068"/>
    <g id="m5dl" stroke-linecap="round" stroke-width="5">
     <line id="m5hf" x1="${CX-hw+8}" y1="${FY}" x2="${CX+hw-8}" y2="${FY}"/>
     <line id="m5ds" x1="${CX}" y1="${FY-24}" x2="${CX}" y2="${RY}"/>
     <line id="m5hr" x1="${CX-hw+8}" y1="${RY}" x2="${CX+hw-8}" y2="${RY}"/>
     <circle id="m5df" cx="${CX}" cy="${FY}" r="8"/><circle id="m5dc" cx="${CX}" cy="${FY+60}" r="7"/><circle id="m5dr" cx="${CX}" cy="${RY}" r="9"/>
    </g>
    ${W.map(w=>wheel(...w)).join('')}
    ${W.map(([k,x,y])=>`<text id="m5t-${k}" x="${x<CX?x-46:x+46}" y="${y+6}" text-anchor="middle" font-size="16" font-weight="700" fill="#aeb5be"></text>`).join('')}
    <text x="${CX}" y="${FY-70}" text-anchor="middle" font-size="14" fill="#aeb5be">חזית הרכב</text>
   </svg>
   <p class="gstat" id="m5cap" style="color:#aeb5be;margin:8px 0 0"></p>
  </div>
  <div class="panel">
   <div class="big" id="m5big"></div><p class="gstat" id="m5sub"></p>
   <div class="ctl">
    <label for="m5steer">הגה <span id="m5sv"></span><input type="range" id="m5steer" min="-35" max="35" value="0" step="1"></label>
    <div><b>סוג הנעה</b>${seg('m5drive',[['fwd','קדמית'],['rwd','אחורית'],['awd','כפולה']],'fwd')}</div>
    <div><b>דיפרנציאל</b>${seg('m5diff',[['open','פתוח'],['lock','נעול']],'open')}</div>
   </div>
   <p id="m5msg" aria-live="polite" style="margin-top:12px"></p>
  </div></div>`;
  const steer=$('#m5steer'); let drive='fwd',diff='open',touched=false,isDone=false;
  const act={}, ph={fl:0,fr:0,rl:0,rr:0};
  const DM={fwd:'הנעה קדמית: המנוע מסובב רק את הגלגלים הקדמיים, אותם גלגלים שגם פונים. אין גל הינע ארוך, ולכן זה קומפקטי וזול.',
   rwd:'הנעה אחורית: גל הינע ארוך מעביר את הכוח לדיפרנציאל האחורי. הגלגלים הקדמיים רק פונים.',
   awd:'הנעה כפולה: כל ארבעת הגלגלים מקבלים כוח. יש שלושה דיפרנציאלים: קדמי, אחורי, ומרכזי שבין הסרנים, כי גם הסרן הקדמי והאחורי עוברים דרך שונה בפנייה.'};
  const rpm=v=>Math.round(v/CIRC*60);
  function rd(){
   const d=+steer.value, a=Math.abs(d)*Math.PI/180, sg=Math.sign(d), need={};
   let ox=null,R=0;
   if(a<0.004) W.forEach(w=>need[w[0]]=V);
   else {R=L/Math.tan(a); ox=CX-sg*R*s; W.forEach(([k,x,y])=>need[k]=V*Math.hypot(x-ox,y-RY)/s/R);}
   $('#m5sv').textContent=d==0?'ישר':`${Math.abs(d)}° ${d>0?'שמאלה':'ימינה'}`;
   // wheel angles
   W.forEach(([k,x,y])=>{let ang=0; if(ox!==null&&y==FY) ang=Math.atan(L/(Math.abs(x-ox)/s))*180/Math.PI*(-sg);
    $('#m5w-'+k).setAttribute('transform',`translate(${x} ${y}) rotate(${ang.toFixed(1)})`);});
   // arcs
   $('#m5arcs').innerHTML=W.map(([k,x,y])=>{const dr=(drive=='awd')||(drive=='fwd'&&y==FY)||(drive=='rwd'&&y==RY), c=dr?'#ff5c85':'#5a6068';
    return ox===null?`<line x1="${x}" x2="${x}" y1="0" y2="420" stroke="${c}"/>`:`<circle cx="${ox.toFixed(1)}" cy="${RY}" r="${Math.hypot(x-ox,y-RY).toFixed(1)}" stroke="${c}"/>`;}).join('');
   const c=$('#m5ctr'); if(ox!==null&&ox>-10&&ox<410){c.setAttribute('cx',ox.toFixed(1)); c.setAttribute('cy',RY); c.style.display='';} else c.style.display='none';
   // driveline colours
   const on='#ff5c85',off='#3a3f47',F=drive!='rwd',Rr=drive!='fwd';
   const col=(id,v)=>{const e=$('#'+id); e.setAttribute('stroke',v?on:off); if(e.tagName=='circle') e.setAttribute('fill',v?'#7a1d36':'#22262c');};
   col('m5hf',F); col('m5df',F); col('m5hr',Rr); col('m5dr',Rr); col('m5ds',Rr); col('m5dc',drive=='awd');
   $('#m5ds').setAttribute('y1',drive=='awd'?FY+60:FY-24);
   $('#m5eng').setAttribute('fill',drive=='fwd'?'#7a1d36':'#5a6068');
   // actual rotation
   const axles=[]; if(F) axles.push(['fl','fr']); if(Rr) axles.push(['rl','rr']);
   W.forEach(([k])=>act[k]=need[k]);
   let slip=0;
   if(diff=='lock') axles.forEach(([i,o])=>{const m=(need[i]+need[o])/2; act[i]=act[o]=m; slip=Math.max(slip,Math.abs(m-need[i])/need[i],Math.abs(m-need[o])/need[o]);});
   W.forEach(([k,x,y])=>{const dr=axles.some(ax=>ax.includes(k)), t=$('#m5t-'+k);
    t.textContent=rpm(act[k])+' סל״ד'; t.setAttribute('fill',dr?'#ff8fab':'#aeb5be');
    const sl=diff=='lock'&&dr&&Math.abs(act[k]-need[k])/need[k]>0.01;
    $('#m5w-'+k+' .m5tire').setAttribute('fill',sl?'#f4b942':dr?'#ff5c85':'#5a6068');});
   // panel
   const ax=F?['fl','fr']:['rl','rr'], inn=d>0?ax[0]:ax[1], out=d>0?ax[1]:ax[0];
   if(d==0){$('#m5big').textContent='שני הצדדים באותה מהירות'; $('#m5sub').textContent=`בנסיעה ישרה כל הגלגלים מסתובבים כ-${rpm(V)} סל״ד, והדיפרנציאל לא צריך לעשות כלום.`;}
   else if(diff=='open'){const p=Math.round((need[out]/need[inn]-1)*100);
    $('#m5big').textContent=`הגלגל החיצוני מהיר ב-${p}%`;
    $('#m5sub').textContent=`על הסרן המונע: פנימי ${rpm(need[inn])}, חיצוני ${rpm(need[out])} סל״ד. הדיפרנציאל עצמו מסתובב ${rpm((need[inn]+need[out])/2)} סל״ד, בדיוק הממוצע של השניים.`;}
   else {$('#m5big').textContent=`צמיג נגרר: ${Math.round(slip*100)}% החלקה`;
    $('#m5sub').textContent='הדיפרנציאל נעול, אז שני הגלגלים חייבים להסתובב יחד. בפנייה אחד מהם מחליק ונגרר (הצהוב). זה שוחק צמיגים ומעמיס על ההנעה, ולכן נועלים רק בשטח, על קרקע חלקה.';}
   const fa=(need.fl+need.fr)/2, ra=(need.rl+need.rr)/2;
   $('#m5cap').textContent=d==0?'הסל״ד מחושב לצמיג בהיקף של כ-1.95 מטר.':`גם בין הסרנים יש הבדל: הגלגלים הקדמיים עוברים בממוצע ${Math.round((fa/ra-1)*100)}% יותר דרך מהאחוריים. בהנעה כפולה את זה מאזן הדיפרנציאל המרכזי.`;
   if(!isDone&&touched&&Math.abs(d)>=15){isDone=true; done();}
  }
  steer.addEventListener('input',rd);
  $('#m5drive').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b)return; drive=b.dataset.k; setSeg('m5drive',drive); touched=true; $('#m5msg').textContent=DM[drive]; rd();});
  $('#m5diff').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b)return; diff=b.dataset.k; setSeg('m5diff',diff); touched=true;
   $('#m5msg').textContent=diff=='lock'?'נעלת את הדיפרנציאל: עכשיו שני הגלגלים על הסרן מחוברים כמו ציר אחד. נסה לסובב הגה.':'דיפרנציאל פתוח: כל גלגל מסתובב במהירות שהוא צריך, והכוח מתחלק שווה.'; rd();});
  $('#m5msg').textContent=DM.fwd;
  rd();
  const st={}; W.forEach(([k])=>st[k]=$('#m5w-'+k+' .m5st'));
  window.__loop(el,dt=>{W.forEach(([k])=>{ph[k]=(ph[k]+act[k]*dt*6)%10; st[k].setAttribute('transform',`translate(0 ${(-ph[k]).toFixed(2)})`);});});
 },
 extra:`<h2>ארבע דרכים להעביר כוח לכביש</h2>
 <div class="two">
  <div class="card2"><h3>הנעה קדמית</h3><p>המנוע, התיבה והדיפרנציאל בגוש אחד מקדימה. זול, קל ומשאיר מקום בתא הנוסעים, ומשקל המנוע יושב על הגלגלים המניעים, מה שעוזר באחיזה בגשם. החיסרון: הגלגלים הקדמיים עושים הכול, גם היגוי וגם תאוצה. נפוצה ברוב רכבי המשפחה והרכבים הקטנים.</p></div>
  <div class="card2"><h3>הנעה אחורית</h3><p>הקדמיים פונים והאחוריים דוחפים. חלוקת משקל מאוזנת יותר והיגוי ״נקי״, ומתאימה לכוח גבוה ולגרירה. החיסרון: גל ההינע תופס מקום (ה״מנהרה״ באמצע הרצפה), ובכביש חלק האחוריים מאבדים אחיזה בקלות. נפוצה ברכבי ספורט ויוקרה, בטנדרים ובמסחריות.</p></div>
  <div class="card2"><h3>הנעה כפולה (AWD)</h3><p>פועלת לבד, בלי שהנהג עושה משהו, ומיועדת בעיקר לכביש. ברבים מרכבי הפנאי ההנעה קדמית רוב הזמן, ומצמד ששולט בו מחשב שולח כוח גם אחורה כשגלגל מתחיל להחליק. אחיזה מצוינת בגשם, במחיר של משקל, עלות וצריכת דלק.</p></div>
  <div class="card2"><h3>4x4 לשטח</h3><p>בדרך כלל הנעה אחורית, ובתיבת העברה משלבים גם את הסרן הקדמי, לעתים עם הילוך כוח (Low) לעליות תלולות. בשילוב הקלאסי הסרנים נעולים זה לזה, ולכן משלבים אותו רק על חול, בוץ או שלג, ולא על אספלט יבש.</p></div>
 </div>
 <h2 style="margin-top:36px">מספרים מהדרך</h2>
 <div class="nums">
  <div><strong>כ-35%</strong><span>יותר דרך עובר הגלגל החיצוני בפנייה חדה ברדיוס של 5 מטר.</span></div>
  <div><strong>50:50</strong><span>חלוקת המומנט בדיפרנציאל פתוח. שווה לשני הצדדים, תמיד.</span></div>
  <div><strong>4</strong><span>מפרקים הומוקינטיים ברכב הנעה קדמית: שניים בכל ציר הנעה.</span></div>
  <div><strong>3 עד 4.5</strong><span>סיבובים שנכנסים לדיפרנציאל על כל סיבוב אחד של הגלגל, ברוב רכבי הנוסעים.</span></div>
 </div>
 <p class="note">מספרים מעוגלים. ה-35% מחושבים לרוחב סרן של כ-1.55 מטר; ברכב רחב או בפנייה חדה יותר ההבדל גדול יותר.</p>`,
 gameTitle:'משחק בנייה: מסלול הכוח ברכב הנעה אחורית',gameLabel:'הרכבתי את מסלול הכוח',
 gameText:'סדר את החלקים לפי הדרך שבה הסיבוב עובר מהמנוע ועד הכביש, ברכב עם הנעה אחורית.',
 game:{type:'order',done:'זה המסלול כולו. בהנעה קדמית הוא פשוט קצר יותר, בלי גל הינע.',cards:[
  {k:'b_eng',t:'מנוע',d:'מייצר את הסיבוב'},{k:'b_clutch',t:'מצמד או ממיר',d:'מחבר ומנתק'},{k:'b_gbox',t:'תיבת הילוכים',d:'בוחרת יחס העברה'},{k:'b_shaft',t:'גל הינע',d:'לאורך הרכב, אחורה'},{k:'b_diff',t:'דיפרנציאל',d:'מחלק לשני הצדדים'},{k:'b_wheel',t:'צירי הנעה וגלגלים',d:'הכוח פוגש את הכביש'}],
  hints:['איפה נוצר הסיבוב מלכתחילה?','מה מאפשר לנתק את המנוע מהגלגלים כשעוצרים?','מי בוחר באיזה יחס הסיבוב ימשיך?','התיבה מקדימה והגלגלים המניעים מאחור. מה מחבר ביניהם לאורך הרכב?','גל אחד צריך להפוך לשני גלגלים שמסתובבים במהירות שונה. מי עושה את זה?','ולבסוף, מה מסתובב על הכביש?'],
  goods:['','המצמד מעביר את הסיבוב הלאה.','התיבה בחרה יחס.','גל ההינע לוקח את הסיבוב אחורה.','הדיפרנציאל מחלק את הכוח לשני צדדים.']},
 icons:{
  b_eng:'<rect x="6" y="12" width="22" height="16" rx="2" fill="#9aa3ad"/><rect x="10" y="6" width="14" height="6" fill="#5b7fd6"/><rect x="28" y="16" width="4" height="8" fill="#9aa3ad"/><circle cx="17" cy="20" r="3" fill="#c0103c"/>',
  b_clutch:'<circle cx="18" cy="18" r="13" fill="none" stroke="#9aa3ad" stroke-width="4"/><circle cx="18" cy="18" r="5" fill="#c0103c"/><path d="M18 5v6M18 25v6M5 18h6M25 18h6" stroke="#9aa3ad" stroke-width="2"/>',
  b_gbox:'<circle cx="13" cy="14" r="8" fill="none" stroke="#9aa3ad" stroke-width="4" stroke-dasharray="3 2"/><circle cx="25" cy="25" r="6" fill="none" stroke="#c0103c" stroke-width="4" stroke-dasharray="3 2"/>',
  b_shaft:'<rect x="3" y="15" width="30" height="6" rx="3" fill="#9aa3ad"/><circle cx="6" cy="18" r="4" fill="#c0103c"/><circle cx="30" cy="18" r="4" fill="#c0103c"/>',
  b_diff:'<circle cx="18" cy="18" r="11" fill="none" stroke="#c0103c" stroke-width="4" stroke-dasharray="2.5 2"/><path d="M1 18h7M28 18h7" stroke="#9aa3ad" stroke-width="4"/><circle cx="18" cy="18" r="4" fill="#9aa3ad"/>',
  b_wheel:'<circle cx="18" cy="18" r="14" fill="#2a2f37"/><circle cx="18" cy="18" r="7" fill="#9aa3ad"/><circle cx="18" cy="18" r="2" fill="#c0103c"/>'},
 quiz:[
  {q:'למה בפנייה הגלגל החיצוני מסתובב מהר יותר מהפנימי?',o:['כי עליו יותר משקל','כי הוא עובר דרך ארוכה יותר באותו זמן','כי הוא גדול יותר','זה לא נכון, הם תמיד שווים'],a:1,e:'החיצוני נוסע על מעגל גדול יותר. כדי לעבור דרך ארוכה יותר באותו זמן הוא חייב להסתובב מהר יותר.'},
  {q:'מה התפקיד של הדיפרנציאל?',o:['לבחור הילוך','לקרר את התיבה','לאפשר לשני הגלגלים על אותו סרן להסתובב במהירויות שונות ועדיין לקבל כוח','לבלום את הגלגלים'],a:2,e:'הדיפרנציאל מחלק את הכוח לשני הצדדים ונותן לכל גלגל לבחור את המהירות שלו.'},
  {q:'ברכב הנעה קדמית נשמע ״טק-טק-טק״ קצוב כשפונים חזק ונוסעים לאט. מה החשוד המרכזי?',o:['מפרק הומוקינטי חיצוני שחוק, לרוב אחרי שגומיית המגן נקרעה','מצבר חלש','פילטר אוויר סתום','שמן מנוע ישן'],a:0,e:'זה הסימן הקלאסי של מפרק CV שחוק. כדאי לבדוק את הגומיות בכל טיפול: גומייה קרועה מוחלפת בזול, מפרק שנהרס עולה הרבה יותר.'},
  {q:'אילו גלגלים מקבלים כוח ברכב הנעה קדמית?',o:['האחוריים','הקדמיים, שגם פונים','כל הארבעה','רק הגלגל הימני'],a:1,e:'בהנעה קדמית הגלגלים הקדמיים גם מניעים וגם פונים.'},
  {q:'גלגל אחד על בוץ ומסתובב במקום, והשני על קרקע טובה. למה רכב עם דיפרנציאל פתוח תקוע?',o:['הדיפרנציאל שולח מומנט שווה לשני הצדדים, אז הגלגל הטוב מקבל רק את המעט שהגלגל המחליק מסוגל לקבל','הבוץ חוסם את המנוע','הדיפרנציאל ננעל אוטומטית','הגלגל הטוב בולם'],a:0,e:'בדיפרנציאל פתוח המומנט מתחלק שווה. אם צד אחד כמעט לא מתנגד, גם הצד השני כמעט לא מקבל כוח. דיפרנציאל מוגבל החלקה או נעילה פותרים את זה.'},
  {q:'למה לא נוסעים על אספלט יבש עם דיפרנציאל נעול?',o:['כי זה מרעיש','כי בפנייה הגלגלים נאלצים להסתובב באותה מהירות, אחד נגרר, הצמיגים נשחקים וההנעה מועמסת','כי זה מבזבז מים','אין שום בעיה עם זה'],a:1,e:'על קרקע חלקה הגלגל יכול להחליק בקלות ואין נזק. על אספלט יבש האחיזה חזקה, וכל פנייה הופכת למאבק בין הגלגלים.'},
  {q:'מה עושה גל ההינע ברכב הנעה אחורית?',o:['מסובב את ההגה','מעביר את הסיבוב מהתיבה שמקדימה אל הדיפרנציאל האחורי','מחבר את המצבר למנוע','מחזיק את הקפיצים'],a:1,e:'זה מוט ארוך שעובר מתחת לרכב, ובקצותיו מפרקים שמאפשרים לו להמשיך להסתובב כשהמתלה זז.'},
  {q:'מה ההבדל העיקרי בין הנעה כפולה (AWD) ל-4x4 קלאסי?',o:['אין הבדל','AWD פועלת לבד ומיועדת בעיקר לכביש. ב-4x4 קלאסי משלבים את הסרן השני לפי הצורך, לעתים עם הילוך כוח לשטח','4x4 הוא רק לגלגלים האחוריים','ל-AWD אין דיפרנציאל'],a:1,e:'AWD מתמודדת עם הבדלי מהירות בין הסרנים בעצמה, ולכן אפשר לנסוע בה על כל כביש. ב-4x4 קלאסי הסרנים נעולים זה לזה, ומתאים לשטח.'}],
 pass:6,
 gl:{b_fwd:['הנעה קדמית','Front-wheel drive, FWD','המנוע מסובב רק את הגלגלים הקדמיים. הסוג הנפוץ ביותר ברכבים פרטיים.'],
  b_rwd:['הנעה אחורית','Rear-wheel drive, RWD','המנוע מסובב רק את הגלגלים האחוריים, דרך גל הינע ארוך. הקדמיים רק פונים.'],
  b_awd:['הנעה כפולה','All-wheel drive, AWD','כל ארבעת הגלגלים יכולים לקבל כוח, והמערכת מחליטה לבד כמה לכל סרן. מיועדת בעיקר לכביש.'],
  b_4x4:['4x4','Four-wheel drive, 4WD','הנעה לשטח: משלבים את הסרן השני לפי הצורך, לרוב עם תיבת העברה והילוך כוח לעליות תלולות.'],
  b_transfer:['תיבת העברה','Transfer case','קופסת גלגלי שיניים ברכב 4x4 שמחלקת את הכוח בין הסרן הקדמי לאחורי, ולעתים כוללת הילוך כוח (Low).'],
  b_driveshaft:['גל הינע','Driveshaft, propeller shaft','מוט מסתובב שמעביר את הכוח מתיבת ההילוכים לדיפרנציאל האחורי, לאורך הרכב.'],
  b_halfshaft:['ציר הנעה','Drive shaft, half shaft','מוט קצר שמעביר את הכוח מהדיפרנציאל לגלגל אחד. יש אחד לכל גלגל מניע.'],
  b_cv:['מפרק הומוקינטי','CV joint, constant-velocity joint','מפרק בקצה ציר ההנעה שמעביר סיבוב במהירות קבועה גם כשהגלגל פונה וזז למעלה ולמטה.'],
  b_boot:['גומיית מגן','CV boot','כיסוי גומי בצורת אקורדיון שמחזיק גריז בתוך המפרק ההומוקינטי ושומר עליו מלכלוך. כשהיא נקרעת המפרק נשחק.'],
  b_diff:['דיפרנציאל','Differential','קופסת גלגלי שיניים שמחלקת את הכוח לשני גלגלים ומאפשרת להם להסתובב במהירויות שונות בפנייה.'],
  b_final:['יחס העברה סופי','Final drive ratio','ההילוך הקבוע בדיפרנציאל, שמוריד את הסל״ד פעם אחרונה. למשל 4:1 = ארבעה סיבובים נכנסים על כל סיבוב של הגלגל.'],
  b_lsd:['דיפרנציאל מוגבל החלקה','Limited-slip differential, LSD','דיפרנציאל שמגביל את הפרש המהירויות בין הגלגלים ושולח יותר כוח לגלגל שיש לו אחיזה.'],
  b_ackermann:['גיאומטריית אקרמן','Ackermann steering geometry','סידור של מוטות ההיגוי שגורם לגלגל הקדמי הפנימי לפנות בזווית חדה יותר מהחיצוני, כי הוא על מעגל קטן יותר.']},
 glossKeys:['b_fwd','b_rwd','b_awd','b_4x4','b_transfer','b_driveshaft','b_halfshaft','b_cv','b_boot','b_diff','b_final','b_lsd','b_ackermann']
});

/* ---------------- Lesson 6: brakes ---------------- */
XL.push({n:6,
 intro:`<p>רכב משפחתי שוקל בערך טונה וחצי, ובמהירות 90 קמ״ש יש בו המון אנרגיית תנועה. כדי לעצור, הבלמים הופכים את כל האנרגיה הזאת לחום, בעזרת חיכוך. והכול מתחיל ברגל שלך, שלוחצת על הדוושה בכוח של כמה עשרות קילוגרמים לכל היותר.</p>
 <p>הסוד הוא שרשרת של מכפילי כוח. קודם <button class="t" data-k="b_lever">מנוף הדוושה</button>: הדוושה היא מוט ארוך שמסתובב סביב ציר, וכוח הרגל מוכפל בו בערך פי 4. אחר כך <button class="t" data-k="b_booster">מגבר הבלמים</button>, שמשתמש בוואקום מהמנוע או במשאבה חשמלית כדי להוסיף עוד כוח. המגבר דוחף בוכנה קטנה ב<button class="t" data-k="b_master">משאבה הראשית</button>, והיא לוחצת על <button class="t" data-k="b_fluid">נוזל בלמים</button> בצינורות שמגיעים לכל גלגל.</p>
 <p>נוזל כמעט לא נדחס, ולכן לפי <button class="t" data-k="b_pascal">חוק פסקל</button> הלחץ שנוצר במשאבה מגיע כמו שהוא לכל גלגל. שם הוא דוחף בוכנה גדולה בהרבה ב<button class="t" data-k="b_caliper">קליפר</button>, וכוח = לחץ × שטח: בוכנה עם שטח גדול פי 5 מקבלת כוח גדול פי 5. הבוכנה לוחצת את <button class="t" data-k="b_pads">רפידות הבלם</button> משני צדי <button class="t" data-k="b_disc">הדיסק</button>, שמסתובב עם הגלגל. ברכבים קטנים יש לפעמים מאחור <button class="t" data-k="b_drum">בלמי תוף</button>: נעליים שנלחצות מבפנים אל תוף מסתובב.</p>
 <p>הרפידות נשחקות, ובהרבה מהן יש <button class="t" data-k="b_wear">מחוון שחיקה</button>: לשונית מתכת שמתחילה לצפצף על הדיסק כשנשאר מעט חומר. מערכת <button class="t" data-k="b_abs">ABS</button> מונעת מהגלגלים להינעל בבלימת חירום, כדי שתוכל להמשיך לנווט. נוזל הבלמים, למשל <button class="t" data-k="b_dot">DOT 4</button>, הוא <button class="t" data-k="b_hygro">היגרוסקופי</button>: סופג לחות מהאוויר לאט לאט, ולכן מחליפים אותו בערך כל שנתיים. ובירידות ארוכות עוזרת <button class="t" data-k="b_engbrake">בלימת מנוע</button>, שמאטה את הרכב בלי לחמם את הבלמים ומונעת <button class="t" data-k="b_fade">דעיכת בלמים</button>.</p>`,
 simTitle:'מעבדת הידראוליקה וניסוי ABS',
 simText:`<p>שחק בכוח הרגל, במגבר ובגודל הבוכנה בקליפר, וראה כמה כוח לוחץ על הדיסק. המשאבה הראשית כאן בקוטר 22 מ״מ, ומנוף הדוושה מכפיל פי 4. אחר כך עבור לניסוי השני, ונסה בלימת חירום עם ובלי ABS.</p>`,
 simLabel:'הפעלתי הידראוליקה ו-ABS',
 sim(el,done){
  const used=new Set(), runs=new Set(); let isDone=false;
  const chk=()=>{if(!isDone&&used.size>=2&&runs.size>=2){isDone=true; done();}};
  el.innerHTML=`<div class="simgrid"><div class="stage">
   <svg viewBox="0 0 400 280" aria-label="מערכת בלמים: דוושה, מגבר, משאבה ראשית, צנרת וקליפר על דיסק">
    <rect x="178" y="34" width="26" height="22" rx="3" fill="#2a2f37" stroke="#5a6068" stroke-width="2"/><rect id="m6res" x="181" y="42" width="20" height="11" fill="#6b4a12"/>
    <path id="m6pipe" d="M222 78 H289 V120" fill="none" stroke="#6b4a12" stroke-width="7" stroke-linejoin="round"/>
    <line id="m6rod" x1="40" y1="78" x2="98" y2="78" stroke="#dfe3e8" stroke-width="4"/>
    <circle id="m6boost" cx="128" cy="78" r="30" fill="#2a2f37" stroke="#5a6068" stroke-width="3"/>
    <text id="m6bx" x="128" y="84" text-anchor="middle" font-size="17" font-weight="700" fill="#ff8fab">×4</text>
    <rect x="158" y="64" width="64" height="28" rx="4" fill="#2a2f37" stroke="#5a6068" stroke-width="2"/>
    <rect id="m6mfl" x="170" y="68" width="50" height="20" fill="#6b4a12"/>
    <rect id="m6mp" x="162" y="66" width="10" height="24" rx="2" fill="#aab1bb"/>
    <g id="m6ped"><rect x="36" y="34" width="8" height="150" rx="3" fill="#aab1bb"/><rect x="20" y="180" width="40" height="12" rx="4" fill="#dfe3e8"/></g>
    <circle cx="40" cy="34" r="7" fill="#5a6068" stroke="#aab1bb" stroke-width="2"/>
    <rect x="304" y="104" width="62" height="12" rx="3" fill="#5a6068"/><rect x="354" y="104" width="12" height="130" rx="3" fill="#5a6068"/>
    <rect x="326" y="96" width="14" height="160" rx="3" fill="#8a919b"/>
    <rect id="m6cyl" x="272" y="120" width="34" height="110" rx="4" fill="#2a2f37" stroke="#5a6068" stroke-width="2"/>
    <rect id="m6cfl" x="276" y="124" width="14" height="100" fill="#6b4a12"/>
    <rect id="m6pis" x="290" y="130" width="18" height="90" rx="2" fill="#aab1bb"/>
    <rect id="m6pad1" x="310" y="135" width="10" height="80" rx="2" fill="#c99a3c"/>
    <rect x="342" y="135" width="10" height="80" rx="2" fill="#c99a3c"/>
    <text id="m6bar" x="256" y="66" text-anchor="middle" font-size="17" font-weight="700" fill="#ffb020"></text>
    <text x="40" y="216" text-anchor="middle" font-size="15" fill="#aeb5be">דוושה</text>
    <text x="128" y="130" text-anchor="middle" font-size="15" fill="#aeb5be">מגבר</text>
    <text x="190" y="116" text-anchor="middle" font-size="15" fill="#aeb5be">משאבה ראשית</text>
    <text x="320" y="274" text-anchor="middle" font-size="15" fill="#aeb5be">קליפר ודיסק</text>
   </svg></div>
   <div class="panel">
    <div class="big" id="m6big"></div><p class="gstat" id="m6sub"></p>
    <div class="ctl">
     <label for="m6f">כוח הרגל על הדוושה <span id="m6fv"></span><input type="range" id="m6f" min="50" max="500" step="10" value="150"></label>
     <label class="tog"><input type="checkbox" id="m6b" checked> מגבר בלמים פועל (המנוע מונע)</label>
     <label for="m6d">קוטר הבוכנה בקליפר <span id="m6dv"></span><input type="range" id="m6d" min="30" max="66" value="48"></label>
    </div>
    <p id="m6msg" aria-live="polite" style="margin-top:12px"></p>
    <p class="note">מספרים להמחשה: כאן המגבר מכפיל פי 4 קבוע, ובפועל ההגברה תלויה במערכת ויש לה גבול. בקליפר צף יש בוכנה אחת, והכוח שלה לוחץ את שתי הרפידות.</p>
   </div></div>
  <h3 style="margin-top:32px">ניסוי שני: בלימת חירום על כביש רטוב</h3>
  <p>מכשול בנתיב שלך, 40 מטר לפניך, ב-80 קמ״ש על כביש רטוב. הנהג לוחץ על הבלם עד הסוף ומסובב את ההגה כדי לעקוף. נסה פעם בלי ABS ופעם עם.</p>
  <div class="simgrid"><div class="stage">
   <svg viewBox="0 0 400 220" aria-label="כביש רטוב, מכשול ורכב שבולם">
    <rect x="0" y="40" width="400" height="140" fill="#2a2f37"/>
    <line x1="0" y1="42" x2="400" y2="42" stroke="#aab1bb" stroke-width="3"/><line x1="0" y1="178" x2="400" y2="178" stroke="#aab1bb" stroke-width="3"/>
    <line x1="0" y1="110" x2="400" y2="110" stroke="#aab1bb" stroke-width="3" stroke-dasharray="18 14"/>
    <g stroke="#5b7fd6" stroke-width="2" opacity=".35">${[[30,60],[140,90],[250,70],[330,150],[200,160],[90,130],[370,85]].map(([x,y])=>`<line x1="${x}" y1="${y}" x2="${x+22}" y2="${y}"/>`).join('')}</g>
    <line x1="340" y1="40" x2="340" y2="180" stroke="#f4b942" stroke-width="2" stroke-dasharray="4 4"/>
    <text x="340" y="200" text-anchor="middle" font-size="14" fill="#f4b942">כאן הנהג בולם</text>
    <rect x="58" y="124" width="42" height="42" rx="4" fill="#c99a3c" stroke="#8a6a20" stroke-width="2"/><path d="M58 124l42 42M100 124l-42 42" stroke="#8a6a20" stroke-width="2"/>
    <text x="79" y="200" text-anchor="middle" font-size="14" fill="#aeb5be">מכשול</text>
    <g id="m6skid" stroke="#0b0c0e" stroke-width="4" fill="none"></g>
    <g id="m6car"><rect x="-22" y="-12" width="44" height="24" rx="7" fill="#ff5c85"/><rect x="-14" y="-9" width="10" height="18" rx="3" fill="#15181d" opacity=".7"/><rect x="-18" y="-15" width="9" height="4" rx="1.5" fill="#15181d"/><rect x="-18" y="11" width="9" height="4" rx="1.5" fill="#15181d"/><rect x="10" y="-15" width="9" height="4" rx="1.5" fill="#15181d"/><rect x="10" y="11" width="9" height="4" rx="1.5" fill="#15181d"/></g>
    <text id="m6ind" x="200" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#aeb5be">בחר ניסוי</text>
   </svg></div>
   <div class="panel">
    <div class="row"><button class="btn ghost" id="m6no" type="button">בלימה בלי ABS</button><button class="btn ruby" id="m6yes" type="button">בלימה עם ABS</button></div>
    <p id="m6r0" style="margin-top:14px" class="gstat">בלי ABS: עוד לא ניסית.</p>
    <p id="m6r1" class="gstat">עם ABS: עוד לא ניסית.</p>
    <p class="note">מודל מפושט: מקדם חיכוך 0.5 עם גלגלים נעולים ו-0.6 עם ABS על אספלט רטוב, בלי זמן תגובה. על חצץ או שלג טרי ABS עלול דווקא להאריך מעט את הבלימה, אבל עדיין משאיר לך היגוי.</p>
   </div></div>`;
  const Am=Math.PI*0.011**2;
  function rd(){
   const F=+$('#m6f').value, B=$('#m6b').checked, D=+$('#m6d').value;
   const rod=F*4*(B?4:1), P=rod/Am, bar=P/1e5, Ac=Math.PI*(D/2000)**2, Fc=P*Ac, kg=Fc/9.81;
   $('#m6fv').textContent=`${F} ניוטון (כ-${Math.round(F/9.81)} ק״ג כוח)`;
   $('#m6dv').textContent=`${D} מ״מ`;
   $('#m6big').textContent=`כ-${fmt(Math.round(kg/10)*10)} ק״ג כוח על הדיסק`;
   $('#m6sub').textContent=`לחץ בצנרת: כ-${Math.round(bar)} בר · הכוח של הרגל הוכפל פי ${Math.round(Fc/F)}`;
   const c=mix('#6b4a12','#ffb020',bar/180);
   ['m6mfl','m6cfl','m6res'].forEach(id=>$('#'+id).setAttribute('fill',c)); $('#m6pipe').setAttribute('stroke',c);
   $('#m6bar').textContent=Math.round(bar)+' בר';
   const th=F/500*14, rx=40+44*Math.sin(th*Math.PI/180);
   $('#m6ped').setAttribute('transform',`rotate(${(-th).toFixed(1)} 40 34)`);
   $('#m6rod').setAttribute('x1',rx.toFixed(1)); $('#m6rod').setAttribute('y1',(34+44*Math.cos(th*Math.PI/180)).toFixed(1));
   $('#m6mp').setAttribute('x',(162+F/500*12).toFixed(1)); $('#m6mfl').setAttribute('x',(172+F/500*12).toFixed(1)); $('#m6mfl').setAttribute('width',(48-F/500*12).toFixed(1));
   $('#m6boost').setAttribute('stroke',B?'#ff5c85':'#5a6068'); $('#m6bx').textContent=B?'×4':'כבוי'; $('#m6bx').setAttribute('fill',B?'#ff8fab':'#aeb5be');
   const h=D*1.5, cy=175, sh=Math.min(3,F/150);
   $('#m6cyl').setAttribute('y',(cy-h/2-6).toFixed(1)); $('#m6cyl').setAttribute('height',(h+12).toFixed(1));
   $('#m6cfl').setAttribute('y',(cy-h/2-2).toFixed(1)); $('#m6cfl').setAttribute('height',(h+4).toFixed(1));
   $('#m6pis').setAttribute('y',(cy-h/2).toFixed(1)); $('#m6pis').setAttribute('height',h.toFixed(1)); $('#m6pis').setAttribute('x',(289+sh).toFixed(1));
   $('#m6pad1').setAttribute('x',(313+sh).toFixed(1));
   $('#m6pipe').setAttribute('d',`M222 78 H289 V${(cy-h/2-6).toFixed(1)}`);
  }
  const MS={m6f:'יותר כוח ברגל = יותר לחץ בנוזל = יותר כוח על הדיסק. הכול ביחס ישר.',m6b:'בלי מגבר, למשל כשהמנוע כבוי, הדוושה נהיית קשה מאוד: צריך ללחוץ פי כמה בשביל אותה בלימה. הבלמים עצמם עדיין עובדים!',m6d:'בוכנה רחבה יותר = שטח גדול יותר = יותר כוח מאותו לחץ. לכן הבוכנות בקליפר רחבות בהרבה מהבוכנה במשאבה הראשית.'};
  ['m6f','m6b','m6d'].forEach(id=>$('#'+id).addEventListener(id=='m6b'?'change':'input',()=>{used.add(id); $('#m6msg').textContent=MS[id]; rd(); chk();}));
  rd();
  // ABS scene
  const PXM=6, V0=80/3.6, G=9.81, car=$('#m6car'), skid=$('#m6skid'), ind=$('#m6ind');
  let R=null;
  const place=(x,y,a)=>car.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})`);
  place(380,145,0);
  function go(abs){R={abs,p:-8,v:V0,tb:0,y:145,ang:0,done:false,crash:false}; skid.innerHTML=''; }
  $('#m6no').addEventListener('click',()=>go(false)); $('#m6yes').addEventListener('click',()=>go(true));
  window.__loop(el,(dt,t)=>{
   if(!R||R.done) return;
   const mu=R.abs?0.6:0.5;
   if(R.p<0){R.p+=R.v*dt;}
   else {R.tb+=dt; R.v=Math.max(0,R.v-mu*G*dt); R.p+=R.v*dt;
    if(R.abs){const ny=145-70*smooth(R.tb/1.5); R.ang=Math.atan2(ny-R.y,(R.v*dt*PXM)||1e-6)*180/Math.PI*(R.v>0.3?1:0); R.y=ny;}
   }
   const x=340-R.p*PXM;
   if(!R.abs&&R.p>0){skid.innerHTML=`<line x1="340" y1="138" x2="${(x+16).toFixed(1)}" y2="138"/><line x1="340" y1="152" x2="${(x+16).toFixed(1)}" y2="152"/>`;}
   if(R.y>120&&x-22<=100){R.crash=true; R.done=true; place(122,R.y,0);
    $('#m6r0').textContent=`בלי ABS: הגלגלים ננעלו, ההגה היה מסובב אבל הרכב החליק ישר ופגע במכשול בכ-${Math.round(R.v*3.6)} קמ״ש.`;
    ind.textContent='פגיעה! גלגלים נעולים לא מנווטים'; ind.setAttribute('fill','#ff5c85'); runs.add('no'); chk(); return;}
   place(x,R.y,-R.ang*0.6);
   if(R.p>=0&&R.v<=0){R.done=true;
    if(R.abs){$('#m6r1').textContent=`עם ABS: הגלגלים המשיכו להסתובב, הרכב עקף את המכשול ועצר אחרי כ-${Math.round(R.p)} מטר.`; ind.textContent='עקפת! ABS שמר על ההיגוי'; ind.setAttribute('fill','#8fe3a8'); runs.add('yes'); chk();}
    else {$('#m6r0').textContent=`בלי ABS: עצרת אחרי כ-${Math.round(R.p)} מטר.`; runs.add('no'); chk();}
    return;}
   if(R.p<0){ind.textContent='80 קמ״ש...'; ind.setAttribute('fill','#aeb5be');}
   else if(R.abs){ind.textContent='ABS: משחרר ולוחץ יותר מעשר פעמים בשנייה'; ind.setAttribute('fill',Math.floor(t*8)%2?'#f4b942':'#ffd27a');}
   else {ind.textContent='גלגלים נעולים: ההגה לא עוזר'; ind.setAttribute('fill','#ff8fab');}
  });
 },
 extra:`<h2>נוזל בלמים: נקודת רתיחה מינימלית לפי התקן</h2>
 <div class="hbars">
  <div><span>DOT 3 חדש</span><i style="width:79%"></i><b>205°C</b></div>
  <div><span>DOT 3 ״רטוב״</span><i style="width:54%"></i><b>140°C</b></div>
  <div><span>DOT 4 חדש</span><i style="width:88%"></i><b>230°C</b></div>
  <div><span>DOT 4 ״רטוב״</span><i style="width:60%"></i><b>155°C</b></div>
  <div><span>DOT 5.1 חדש</span><i style="width:100%"></i><b>260°C</b></div>
  <div><span>DOT 5.1 ״רטוב״</span><i style="width:69%"></i><b>180°C</b></div>
 </div>
 <p class="note">״רטוב״ בתקן = נוזל שספג כ-3.7% מים, מצב שנוזל ישן מתקרב אליו עם השנים. כשהנוזל רותח בבלימה ממושכת נוצרות בועות אדים, ואדים, בניגוד לנוזל, נדחסים: הדוושה שוקעת ״לרצפה״.</p>
 <h2 style="margin-top:36px">מספרים מהמוסך</h2>
 <div class="nums">
  <div><strong>60-70%</strong><span>מהבלימה נעשית בגלגלים הקדמיים, כי בבלימה המשקל עובר קדימה. לכן הבלמים הקדמיים גדולים יותר.</span></div>
  <div><strong>כ-10 מ״מ</strong><span>עובי חומר החיכוך ברפידה חדשה, בערך.</span></div>
  <div><strong>כ-3 מ״מ</strong><span>מתחת לזה מקובל להחליף רפידות. מחוון השחיקה מתחיל לצפצף בערך כאן.</span></div>
  <div><strong>2 שנים</strong><span>מרווח מקובל להחלפת נוזל בלמים אצל רוב היצרנים. בדוק בספר הרכב.</span></div>
 </div>
 <div class="two" style="margin-top:28px">
  <div class="card2"><h3>בלם דיסק</h3><p>דיסק פלדה מסתובב עם הגלגל, וקליפר לוחץ עליו רפידות משני הצדדים. הדיסק חשוף לאוויר ולכן מתקרר טוב, ובדיסקים ״מאווררים״ יש תעלות אוויר בפנים. כמעט כל הרכבים משתמשים בו מקדימה, ורובם גם מאחור.</p></div>
  <div class="card2"><h3>בלם תוף</h3><p>תוף מסתובב, ובתוכו שתי נעליים שנדחפות החוצה ונלחצות לדופן הפנימית. זול, עמיד ונוח לבלם יד, אבל מתקרר פחות טוב ונוטה לדעוך בבלימות ארוכות. נפוץ בגלגלים האחוריים ברכבים קטנים וזולים.</p></div>
 </div>`,
 gameTitle:'משחק התאמה: מה הבלמים מנסים להגיד לך',gameLabel:'אבחנתי את סימני הבלמים',
 gameText:'כל סימן מספר משהו על מצב הבלמים. התאם כל סימן לסיבה הסבירה ביותר.',
 game:{type:'sort',how:'הקש על סימן, ואז על הסיבה שמתאימה לו.',done:'בדיוק את השאלות האלה שואל מכונאי טוב לפני שהוא מרים את הרכב.',
  buckets:['הרפידות נשחקו','אוויר, אדים או מים בנוזל','דיסק לא אחיד','ABS עובד כרגיל'],
  items:[
   {t:'צפצוף מתכתי גבוה כשבולמים',b:0,e:'זה מחוון השחיקה: לשונית מתכת שנגעה בדיסק.',h:'יש חלק קטן שנועד בדיוק לצפצף כשמשהו נגמר.'},
   {t:'חריקה גסה של מתכת על מתכת',b:0,e:'הרפידה נגמרה עד לפלטת המתכת, והיא חורצת את הדיסק. לטפל מיד!',h:'מה קורה כשחומר החיכוך נגמר לגמרי?'},
   {t:'דוושה רכה ושוקעת',b:1,e:'משהו נדחס בצנרת: אוויר או אדים. נוזל אמיתי לא נדחס.',h:'נוזל לא נדחס. מה כן נדחס?'},
   {t:'הדוושה ״נעלמת״ בסוף ירידה ארוכה',b:1,e:'נוזל שספג מים רתח מהחום, ונוצרו אדים. ירידות עושים בהילוך נמוך.',h:'חום רב + נוזל ישן = רתיחה.'},
   {t:'רעד בהגה ובדוושה בבלימה רגילה ממהירות גבוהה',b:2,e:'דיסק שהעובי שלו לא אחיד דוחף את הרפידות הלוך ושוב.',h:'משהו מסתובב ולא חלק לגמרי.'},
   {t:'טרטור ורטט חזק בדוושה רק בבלימת חירום',b:3,e:'זה ABS שמשחרר ולוחץ. ממשיכים ללחוץ חזק ולנווט.',h:'בבלימת חירום יש מערכת שמתערבת בכוונה.'}]},
 quiz:[
  {q:'איך לחיצה של 15 ק״ג כוח ברגל הופכת לטונות על הדיסק?',o:['הבלמים חשמליים לגמרי','מנוף הדוושה, מגבר, והידראוליקה עם בוכנה קטנה במשאבה ובוכנות רחבות בקליפר','המנוע עוצר את הגלגלים','זה לא באמת קורה'],a:1,e:'שלושה מכפילים בשרשרת: מנוף (פי 4 בערך), מגבר, ויחס השטחים בין בוכנת המשאבה לבוכנות הקליפר.'},
  {q:'מה אומר חוק פסקל?',o:['נוזל חם עולה למעלה','לחץ בנוזל סגור מתפשט שווה לכל המקומות, וכוח = לחץ × שטח','כל פעולה יוצרת חום','מים רותחים ב-100 מעלות'],a:1,e:'לכן אותו לחץ שנוצר במשאבה הקטנה דוחף בוכנה רחבה בקליפר בכוח גדול בהרבה.'},
  {q:'למה מחליפים נוזל בלמים בערך כל שנתיים, גם אם לא חסר?',o:['כי הוא מתאדה','כי הוא סופג מים מהאוויר, נקודת הרתיחה יורדת, ובבלימה ממושכת נוצרים אדים והדוושה שוקעת','כי הצבע משתנה','כי הוא מתעבה כמו שמן'],a:1,e:'נוזל בלמים הוא היגרוסקופי. מים בתוכו מורידים את נקודת הרתיחה ומעודדים חלודה בצנרת.'},
  {q:'שומעים צפצוף מתכתי גבוה בכל בלימה. מה כנראה קורה?',o:['ABS תקול','מחוון השחיקה ברפידות נוגע בדיסק: הגיע הזמן להחליף רפידות','חסר אוויר בצמיג','זה רגיל לגמרי, אין מה לעשות'],a:1,e:'הלשונית נועדה בדיוק לזה: להזהיר לפני שהרפידה נגמרת וחורצת את הדיסק.'},
  {q:'מה ABS עושה?',o:['מקצר תמיד את הבלימה בחצי','מונע מהגלגלים להינעל בעזרת שחרור ולחיצה מהירים, כדי שתוכל להמשיך לנווט','מגביר את המנוע','נועל את הגלגלים מהר יותר'],a:1,e:'גלגל נעול מחליק ולא מנווט. ABS שומר על הגלגלים מסתובבים על סף האחיזה.'},
  {q:'בבלימת חירום ברכב עם ABS הדוושה רועדת ומטרטרת. מה עושים?',o:['משחררים מיד','לוחצים ומשחררים שוב ושוב','ממשיכים ללחוץ חזק עד הסוף ומנווטים סביב המכשול','מושכים בלם יד'],a:2,e:'הרעד הוא ABS בעבודה. ״ללחוץ ולנווט״: המערכת כבר עושה את השחרורים בשבילך, מהר יותר משאדם יכול.'},
  {q:'בירידה ארוכה ותלולה, מה הכי נכון?',o:['ניוטרל, כדי לחסוך דלק','להחזיק את הבלם לחוץ כל הדרך','הילוך נמוך ובלימת מנוע, ובלימות קצרות לפי הצורך','לכבות את המנוע'],a:2,e:'בלימת מנוע לוקחת חלק מהעבודה, והבלמים לא מתחממים עד דעיכה ורתיחת נוזל.'},
  {q:'מה היתרון העיקרי של בלם דיסק על בלם תוף?',o:['הוא שקט יותר תמיד','הוא מתקרר טוב יותר כי הוא חשוף לאוויר, ולכן דועך פחות','הוא לא צריך רפידות','הוא עובד בלי נוזל'],a:1,e:'הדיסק משחרר חום לאוויר ביעילות. התוף סגור ומחזיק את החום בפנים.'}],
 pass:6,
 gl:{b_lever:['מנוף הדוושה','Pedal ratio','הדוושה היא מנוף: הרגל לוחצת רחוק מהציר והמוט מחובר קרוב אליו, וכך הכוח מוכפל בערך פי 3 עד 6.'],
  b_booster:['מגבר בלמים','Brake booster, servo','תוף גדול בין הדוושה למשאבה, שמשתמש בוואקום מהמנוע או במשאבה חשמלית כדי להוסיף כוח לרגל.'],
  b_master:['משאבה ראשית','Master cylinder','צילינדר עם בוכנה שהדוושה דוחפת. היא הופכת את הכוח ללחץ בנוזל הבלמים.'],
  b_fluid:['נוזל בלמים','Brake fluid','נוזל מיוחד שמעביר את הלחץ מהמשאבה לגלגלים. הוא כמעט לא נדחס ועמיד לחום.'],
  b_pascal:['חוק פסקל','Pascal\u2019s law','לחץ שמופעל על נוזל סגור מגיע שווה לכל נקודה בו. כוח = לחץ × שטח, ולכן בוכנה רחבה מקבלת יותר כוח.'],
  b_caliper:['קליפר','Brake caliper','המלקחיים שיושבים על הדיסק. בתוכם בוכנה שהלחץ דוחף, והיא לוחצת את הרפידות.'],
  b_pads:['רפידות בלם','Brake pads','לוחות עם חומר חיכוך שנלחצים על הדיסק. הם נשחקים ומוחלפים מדי פעם.'],
  b_disc:['דיסק בלם','Brake disc, rotor','צלחת פלדה שמסתובבת עם הגלגל. הרפידות לוחצות עליה משני הצדדים.'],
  b_drum:['בלם תוף','Drum brake','בלם שבו נעליים נדחפות החוצה אל דופן פנימית של תוף מסתובב.'],
  b_wear:['מחוון שחיקה','Wear indicator','לשונית מתכת קטנה ברפידה, שמתחילה לצפצף על הדיסק כשהרפידה כמעט נגמרה. ברכבים מסוימים יש חיישן חשמלי ונורה.'],
  b_abs:['ABS','Anti-lock Braking System','מערכת שמזהה גלגל שעומד להינעל ומשחררת ולוחצת עליו מהר מאוד, כדי שהרכב יבלום ועדיין ינווט.'],
  b_dot:['DOT 4','DOT brake fluid grade','דרגת נוזל בלמים לפי תקן אמריקאי. המספר קובע נקודת רתיחה מינימלית. ממלאים רק את הסוג שכתוב על המכל או בספר הרכב.'],
  b_hygro:['היגרוסקופי','Hygroscopic','חומר שסופג לחות מהאוויר. נוזלי בלמים רגילים כאלה, ולכן הם ״מתיישנים״ גם במכל סגור.'],
  b_fade:['דעיכת בלמים','Brake fade','ירידה בכוח הבלימה כשהבלמים מתחממים מאוד, מחום ברפידות או מרתיחה של הנוזל.'],
  b_engbrake:['בלימת מנוע','Engine braking','האטה בעזרת המנוע: משחררים גז בהילוך נמוך, והמנוע מתנגד לסיבוב הגלגלים.']},
 glossKeys:['b_lever','b_booster','b_master','b_fluid','b_pascal','b_caliper','b_pads','b_disc','b_drum','b_wear','b_abs','b_dot','b_hygro','b_fade','b_engbrake']
});

/* ---------------- Lesson 7: suspension & steering ---------------- */
XL.push({n:7,
 intro:`<p>הכביש לא חלק: יש מהמורות, בורות ופסי האטה. ה<button class="t" data-k="b_spring">קפיצים</button> מחזיקים את משקל המרכב ובולעים את המכה, כך שהגלגל יכול לקפוץ בלי שכל הרכב יקפוץ איתו. אבל קפיץ לבד ממשיך להתנדנד אחרי כל מכה, כמו טרמפולינה.</p>
 <p>לכן ליד כל קפיץ יש <button class="t" data-k="b_damper">בולם זעזועים</button>: צילינדר מלא שמן, ובתוכו בוכנה עם חורים קטנים. כשהגלגל זז, השמן נדחק דרך החורים, ותנועת הקפיץ הופכת לחום. בולם תקין מחזיר את הרכב למקום אחרי תנודה אחת בערך. בולם שחוק משאיר את הרכב ״צף״ ומתנדנד, וחמור מזה: הגלגל מאבד מגע עם הכביש. ברוב הרכבים מקדימה הקפיץ והבולם בנויים כיחידה אחת, <button class="t" data-k="b_strut">מתלה מקפרסון</button>. <button class="t" data-k="b_sway">מוט מייצב</button> מחבר בין הגלגל השמאלי לימני ומקטין את הנטייה של המרכב בפנייה.</p>
 <p>ההגה מחובר לגלגלים דרך <button class="t" data-k="b_rack">תיבת היגוי מסרק</button>: גלגל שיניים קטן בקצה עמוד ההגה מזיז מוט משונן ימינה ושמאלה, והמוט דוחף את הגלגלים. כדי שלא תצטרך שרירים של מתאגרף בחניה יש <button class="t" data-k="b_hps">הגה כוח הידראולי</button>, או ברוב הרכבים החדשים <button class="t" data-k="b_eps">הגה חשמלי</button>. ולבסוף <button class="t" data-k="b_align">כיוון פרונט</button>: כיוון הזוויות של הגלגלים, כמו <button class="t" data-k="b_camber">קמבר</button> ו<button class="t" data-k="b_toe">טואו</button>, כדי שהרכב ייסע ישר והצמיגים יישחקו באופן שווה.</p>`,
 simTitle:'פס האטה: בולם תקין מול בולם שחוק',
 simText:`<p>זה ״רבע רכב״: רבע מהמרכב, קפיץ, בולם וגלגל אחד, כמו שמהנדסים משרטטים. בחר קשיחות קפיץ ומצב בולם, ונסע על פס האטה במהירות 20 קמ״ש. הגרף מראה כמה המרכב עלה וירד. נסה לפחות פעם עם בולם שחוק ופעם עם בולם תקין.</p>`,
 simLabel:'נסעתי על פס האטה עם בולם תקין ושחוק',
 sim(el,done){
  const m=350,v=20/3.6,H=0.08,BL=1.5,S0=5.5,PX=40,VS=350,GS=500,TT=5;
  let run=null,prev=null,cur=null,tried={w:0,g:0},isDone=false;
  el.innerHTML=`<div class="simgrid"><div class="stage">
   <svg viewBox="0 0 400 240" aria-label="רבע רכב: מרכב, קפיץ, בולם זעזועים וגלגל שעובר על פס האטה">
    <rect x="0" y="210" width="400" height="30" fill="#2a2f37"/>
    <path id="m7bump" fill="#3a3f47" d=""/>
    <line id="m7dr" x1="236" x2="236" stroke="#dfe3e8" stroke-width="5"/>
    <rect id="m7dc" x="227" width="18" height="40" rx="3" fill="#aab1bb"/>
    <path id="m7sp" fill="none" stroke="#ffb020" stroke-width="4" stroke-linejoin="round"/>
    <g id="m7body"><rect x="110" y="30" width="180" height="62" rx="14" fill="#5b7fd6"/><text x="200" y="68" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">מרכב · 350 ק״ג</text></g>
    <g id="m7wh"><circle r="34" fill="#121417" stroke="#5a6068" stroke-width="6"/><circle r="13" fill="#aab1bb"/></g>
    <text x="150" y="232" text-anchor="middle" font-size="13" fill="#aeb5be">קפיץ</text><text x="252" y="232" text-anchor="middle" font-size="13" fill="#aeb5be">בולם</text>
   </svg>
   <svg viewBox="0 0 400 160" style="margin-top:10px" aria-label="גרף תנועת המרכב לאורך הזמן">
    <line x1="10" y1="75" x2="390" y2="75" stroke="#3a3f47" stroke-width="1.5"/>
    ${[0,1,2,3,4,5].map(i=>`<line x1="${10+i*76}" y1="20" x2="${10+i*76}" y2="130" stroke="#262a31"/><text x="${10+i*76}" y="148" text-anchor="middle" font-size="13" fill="#7d848e">${i} ש׳</text>`).join('')}
    <text x="390" y="16" text-anchor="end" font-size="13" fill="#7d848e" direction="ltr">+5 cm</text>
    <polyline id="m7road" fill="none" stroke="#7d848e" stroke-width="1.5" stroke-dasharray="4 4"/>
    <polyline id="m7prev" fill="none" stroke="#8fb0ff" stroke-width="2" opacity=".55"/>
    <polyline id="m7cur" fill="none" stroke="#ff5c85" stroke-width="3"/>
   </svg>
   <p class="gstat" style="color:#aeb5be;margin:6px 0 0">אדום: הנסיעה הנוכחית · כחול: הנסיעה הקודמת · מקווקו: פס ההאטה</p>
  </div>
  <div class="panel">
   <div class="big" id="m7big">מוכן לנסיעה</div><p class="gstat" id="m7sub">לחץ על הכפתור כדי לעבור על פס ההאטה.</p>
   <div class="ctl">
    <label for="m7k">קפיץ <span id="m7kv"></span><input type="range" id="m7k" min="0" max="100" value="35"></label>
    <label for="m7c">מצב הבולם <span id="m7cv"></span><input type="range" id="m7c" min="0" max="100" value="50"></label>
    <div class="row"><button class="btn ruby" id="m7go" type="button">סע על פס האטה</button><button class="btn ghost" id="m7worn" type="button">בולם שחוק</button><button class="btn ghost" id="m7good" type="button">בולם תקין</button></div>
   </div>
   <p id="m7msg" aria-live="polite" style="margin-top:12px"></p>
   <p class="note">מודל פשוט של רבע רכב: הצמיג נחשב קשיח ומהירות קבועה. ברכב אמיתי גם הצמיג והגלגל עצמם קופצים, אבל התמונה הכללית זהה.</p>
  </div></div>`;
  const f=()=>0.9+1.3*(+$('#m7k').value/100);
  const z=()=>{const c=+$('#m7c').value; return c<=50?0.03+0.27*c/50:0.3+0.6*(c-50)/50;};
  const yr=t=>{const s=v*t-S0; return s>0&&s<BL?H*Math.sin(Math.PI*s/BL):0;};
  function simulate(){
   const fr=f(),zz=z(),k=m*(2*Math.PI*fr)**2,c=2*zz*Math.sqrt(k*m),dt=0.0005; let y=0,vy=0,amax=0; const out=[];
   for(let i=0;i*dt<=TT;i++){const t=i*dt,r=yr(t),rp=(yr(t+dt)-r)/dt,acc=(-k*(y-r)-c*(vy-rp))/m; amax=Math.max(amax,Math.abs(acc)); vy+=acc*dt; y+=vy*dt; if(i%20==0) out.push([t,y,r]);}
   let peaks=0,settle=0; for(let i=1;i<out.length-1;i++){if(out[i][1]>out[i-1][1]&&out[i][1]>=out[i+1][1]&&out[i][1]>0.004) peaks++; if(Math.abs(out[i][1])>0.005) settle=out[i][0];}
   return {out,peaks,settle:Math.max(0,settle-S0/v),amax:amax/9.81,peak:Math.max(...out.map(o=>o[1])),z:zz};
  }
  const pts=(arr,j,n)=>arr.slice(0,n).map(o=>`${(10+o[0]/TT*380).toFixed(1)},${(75-o[j]*GS).toFixed(1)}`).join(' ');
  function lab(){const k=+$('#m7k').value, c=+$('#m7c').value;
   $('#m7kv').textContent=`${k<34?'רך (נוחות)':k<67?'בינוני':'קשיח (ספורט)'} · ${f().toFixed(1)} הרץ`;
   $('#m7cv').textContent=c<20?'שחוק מאוד':c<40?'שחוק':c<=65?'תקין':'קשיח מאוד';}
  function draw(t,y){
   const r=yr(t), wy=210-34-r*VS, by=-y*VS;
   $('#m7wh').setAttribute('transform',`translate(200 ${wy.toFixed(1)})`);
   $('#m7body').setAttribute('transform',`translate(0 ${by.toFixed(1)})`);
   const top=92+by, bot=wy-13, n=8; let d=`M150 ${bot.toFixed(1)}`;
   for(let i=1;i<=n;i++){const yy=bot+(top-bot)*i/n; d+=` L${i==n?150:(i%2?136:164)} ${yy.toFixed(1)}`;}
   $('#m7sp').setAttribute('d',d+` L150 ${top.toFixed(1)}`);
   $('#m7dc').setAttribute('y',(wy-56).toFixed(1)); $('#m7dr').setAttribute('y1',top.toFixed(1)); $('#m7dr').setAttribute('y2',(wy-40).toFixed(1));
   const bx=200+(S0-v*t)*PX; let p=`M${bx.toFixed(1)} 210`; for(let i=1;i<=12;i++){const s=i/12; p+=` L${(bx+s*BL*PX).toFixed(1)} ${(210-H*VS*Math.sin(Math.PI*s)).toFixed(1)}`;}
   $('#m7bump').setAttribute('d',p+'Z');
  }
  function verdict(R){const zz=R.z;
   return zz<0.12?'בולם שחוק: המרכב ממשיך להתנדנד שוב ושוב. בפועל זה אומר שהצמיג מאבד מגע עם הכביש בכל תנודה, והבלימה והפנייה נפגעות. מכונאי יחליף בולמים בזוגות, שני הצדדים של אותו סרן.':
    zz<0.22?'הבולם כבר מתחיל להיחלש: עוד תנודה מיותרת או שתיים. כדאי לבדוק.':
    zz<=0.55?'בולם תקין: המכה נבלעת, והמרכב חוזר למקום אחרי תנודה אחת בערך. זה מה שרוצים.':
    'בולם קשיח מאוד: אין כמעט תנודות, אבל המכה עוברת חזק יותר לגוף. נוח פחות, ובכביש משובש גם האחיזה נפגעת.';}
  function go(){if(cur) prev=cur; cur=simulate(); run={t:0};
   $('#m7prev').setAttribute('points',prev?pts(prev.out,1,prev.out.length):'');
   $('#m7road').setAttribute('points',pts(cur.out,2,cur.out.length));
   $('#m7big').textContent='נוסע...'; $('#m7sub').textContent='';}
  $('#m7go').addEventListener('click',go);
  $('#m7worn').addEventListener('click',()=>{$('#m7c').value=5; lab(); go();});
  $('#m7good').addEventListener('click',()=>{$('#m7c').value=50; lab(); go();});
  ['m7k','m7c'].forEach(id=>$('#'+id).addEventListener('input',lab));
  lab(); draw(0,0);
  window.__loop(el,dt=>{
   if(!run) return;
   run.t+=dt; const i=Math.min(cur.out.length-1,Math.floor(run.t/0.01)), o=cur.out[i];
   draw(o[0],o[1]); $('#m7cur').setAttribute('points',pts(cur.out,1,i+1));
   if(i>=cur.out.length-1){run=null;
    $('#m7big').textContent=`${cur.peaks} ${cur.peaks==1?'תנודה':'תנודות'} · נרגע אחרי ${cur.settle.toFixed(1)} ש׳`;
    $('#m7sub').textContent=`הכי גבוה: ${(cur.peak*100).toFixed(1)} ס״מ · המכה בגוף: ${cur.amax.toFixed(2)} g`;
    $('#m7msg').textContent=verdict(cur);
    if(cur.z<0.15) tried.w=1; if(cur.z>=0.22&&cur.z<=0.6) tried.g=1;
    if(!isDone&&tried.w&&tried.g){isDone=true; done();}}
  });
 },
 extra:`<h2>כיוון פרונט: שלוש זוויות</h2>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px">
  <div class="card2"><svg viewBox="0 0 160 90" style="width:100%;max-width:220px;height:auto" aria-hidden="true"><line x1="10" y1="84" x2="150" y2="84" stroke="#7d848e" stroke-width="2"/><rect x="38" y="16" width="20" height="66" rx="5" fill="#5a6068" transform="rotate(-8 48 84)"/><rect x="102" y="16" width="20" height="66" rx="5" fill="#5a6068" transform="rotate(8 112 84)"/><line x1="48" y1="10" x2="48" y2="84" stroke="#c0103c" stroke-dasharray="3 3"/><line x1="112" y1="10" x2="112" y2="84" stroke="#c0103c" stroke-dasharray="3 3"/></svg>
   <h3><button class="t" data-k="b_camber">קמבר</button></h3><p>הנטייה של הגלגל פנימה או החוצה, במבט מלפנים. קמבר שלילי קטן (החלק העליון פנימה) משפר אחיזה בפנייה. מוגזם או לא שווה: הצמיג נשחק רק בצד אחד.</p></div>
  <div class="card2"><svg viewBox="0 0 160 90" style="width:100%;max-width:220px;height:auto" aria-hidden="true"><rect x="40" y="12" width="18" height="66" rx="5" fill="#5a6068" transform="rotate(6 49 45)"/><rect x="102" y="12" width="18" height="66" rx="5" fill="#5a6068" transform="rotate(-6 111 45)"/><path d="M80 8v12M74 14l6-6 6 6" stroke="#7d848e" stroke-width="2" fill="none"/></svg>
   <h3><button class="t" data-k="b_toe">טואו</button></h3><p>האם הגלגלים מצביעים מעט פנימה או החוצה, במבט מלמעלה. טואו לא נכון שוחק צמיגים מהר מאוד, גם כשהרכב נוסע ישר, כי הגלגלים ״נגררים״ הצידה כל הזמן.</p></div>
  <div class="card2"><svg viewBox="0 0 160 90" style="width:100%;max-width:220px;height:auto" aria-hidden="true"><line x1="10" y1="84" x2="150" y2="84" stroke="#7d848e" stroke-width="2"/><circle cx="80" cy="54" r="30" fill="none" stroke="#5a6068" stroke-width="8"/><line x1="68" y1="6" x2="92" y2="84" stroke="#c0103c" stroke-width="3"/><path d="M54 20h16" stroke="#7d848e" stroke-width="2"/><text x="40" y="24" font-size="11" fill="#7d848e">קדימה</text></svg>
   <h3><button class="t" data-k="b_caster">קסטר</button></h3><p>ההטיה של ציר ההיגוי קדימה או אחורה, במבט מהצד. היא מה שמחזיר את ההגה לבד למרכז אחרי פנייה, כמו הגלגלים של עגלת קניות שמתיישרים לבד.</p></div>
 </div>
 <h2 style="margin-top:36px">מספרים מהמתלים וההגה</h2>
 <div class="nums">
  <div><strong>1-1.5 הרץ</strong><span>קצב התנודה הטבעי של מרכב ברוב רכבי הנוסעים, קרוב לקצב הליכה, ולכן נוח לגוף.</span></div>
  <div><strong>כ-15:1</strong><span>יחס היגוי טיפוסי: 15 מעלות סיבוב בהגה מזיזות את הגלגלים מעלה אחת, בערך.</span></div>
  <div><strong>2.5-3.5</strong><span>סיבובי הגה מקצה לקצה ברוב הרכבים.</span></div>
  <div><strong>כ-80,000</strong><span>ק״מ: נקודה טובה לבדוק בולמים, גם אם הרכב מרגיש בסדר. הבלאי הדרגתי, ולכן קשה להרגיש אותו.</span></div>
 </div>
 <p class="note">מספרים מקובלים ומעוגלים, ומשתנים מרכב לרכב. בדיקה מהירה בבית: לחץ חזק על פינת הרכב ושחרר. אם הוא מתנדנד יותר מפעם וחצי בערך, כדאי לבדוק את הבולם.</p>`,
 gameTitle:'משחק התאמה: מי אחראי על מה',gameLabel:'התאמתי את חלקי המתלה וההגה',
 gameText:'לכל חלק במתלה ובהגה יש תפקיד, ולכל תקלה יש חשוד. התאם כל משפט לחלק הנכון.',
 game:{type:'sort',how:'הקש על משפט, ואז על החלק שהוא מתאר.',done:'עכשיו אתה יודע מה לחפש כשהרכב קופץ, נוטה או מושך הצידה.',
  buckets:['קפיץ','בולם זעזועים','מוט מייצב','תיבת היגוי','כיוון פרונט'],
  items:[
   {t:'מחזיק את משקל הרכב',b:0,e:'הקפיץ נושא את המשקל ובולע את המכה.',h:'מי נושא את המרכב כל הזמן, גם בחניה?'},
   {t:'פינה אחת של הרכב שקועה',b:0,e:'קפיץ שבור או ״עייף״ כבר לא מחזיק את הגובה.',h:'מה אחראי על גובה הרכב?'},
   {t:'הרכב ממשיך להתנדנד אחרי מהמורה',b:1,e:'בולם שחוק לא מרסן את הקפיץ.',h:'מי אמור לעצור את הנדנוד?'},
   {t:'כתם שמן על הגוף של הבולם',b:1,e:'בולם דולף מאבד את השמן שבזכותו הוא עובד.',h:'באיזה חלק יש שמן שעובר דרך חורים?'},
   {t:'מקטין את נטיית המרכב בפנייה',b:2,e:'המוט מחבר את שני הצדדים ומתנגד לנטייה.',h:'מה מחבר את הגלגל השמאלי לימני?'},
   {t:'הופך סיבוב של ההגה לתנועה הצידה',b:3,e:'גלגל שיניים מזיז מוט משונן.',h:'איפה פוגש גלגל שיניים מוט משונן?'},
   {t:'ההגה עקום כשנוסעים ישר',b:4,e:'זוויות הגלגלים זזו, למשל אחרי מכה במדרכה.',h:'זה עניין של זוויות הגלגלים.'},
   {t:'שחיקה רק בצד הפנימי של הצמיג',b:4,e:'קמבר או טואו לא נכונים.',h:'שחיקה לא שווה רומזת על זווית לא נכונה.'}]},
 quiz:[
  {q:'מה התפקיד העיקרי של הקפיץ?',o:['לבלום את הגלגל','להחזיק את משקל הרכב ולבלוע מכות מהכביש','לסובב את הגלגלים','לקרר את הבלמים'],a:1,e:'הקפיץ נושא את המרכב ומאפשר לגלגל לעלות ולרדת בלי שכל הרכב יקפוץ איתו.'},
  {q:'מה עושה בולם הזעזועים?',o:['מחזיק את משקל הרכב','מרסן את התנודות של הקפיץ, בעזרת שמן שנדחק דרך חורים קטנים','מגביר את המנוע','מנפח את הצמיגים'],a:1,e:'הוא הופך את תנועת הקפיץ לחום בשמן, וכך התנודות נעצרות מהר.'},
  {q:'אחרי פס האטה הרכב מתנדנד שלוש-ארבע פעמים. מה החשוד?',o:['קפיץ חדש','בולמי זעזועים שחוקים','לחץ אוויר גבוה','מצבר חלש'],a:1,e:'בולם תקין עוצר את הנדנוד אחרי תנודה אחת בערך. נדנוד ממושך הוא סימן קלאסי לבולם שחוק.'},
  {q:'למה בולם שחוק הוא בעיית בטיחות, ולא רק נוחות?',o:['הוא מרעיש','בכל תנודה הצמיג מאבד חלק מהמגע עם הכביש, והבלימה והפנייה נפגעות','הוא מבזבז דלק בלבד','זו לא בעיית בטיחות'],a:1,e:'צמיג שקופץ לא לוחץ על הכביש. בבלימה או בפנייה על כביש משובש זה יכול להיות ההבדל.'},
  {q:'מה זה מתלה מקפרסון?',o:['סוג של צמיג','יחידה אחת של קפיץ סביב בולם, שגם משמשת ציר לסיבוב הגלגל בהיגוי','מנוע חשמלי','סוג של בלם'],a:1,e:'זה מתלה פשוט וזול שמופיע ברוב הרכבים מקדימה.'},
  {q:'מה עושה המוט המייצב?',o:['מחבר את שני צדי הסרן ומקטין את נטיית המרכב בפנייה','מחזיק את ההגה','מייצב את המנוע','מחזיק את הצמיג על החישוק'],a:0,e:'כשצד אחד שוקע בפנייה, המוט מתפתל ומושך גם את הצד השני, והמרכב נוטה פחות.'},
  {q:'איך עובדת תיבת היגוי מסרק?',o:['שרשרת אופניים','גלגל שיניים בקצה עמוד ההגה מזיז מוט משונן הצידה, והמוט דוחף את הגלגלים','כבלים חשמליים בלבד','חגורה מהמנוע'],a:1,e:'זה ״המסרק והגלגל״: תנועה סיבובית הופכת לתנועה בקו ישר.'},
  {q:'הרכב מושך ימינה כשמשחררים את ההגה בכביש ישר, והצמיגים נשחקים לא שווה. מה כדאי לבדוק קודם?',o:['כיוון פרונט, ולחץ אוויר בצמיגים','שמן מנוע','פילטר מזגן','נוזל שמשות'],a:0,e:'זוויות גלגלים לא נכונות, או לחץ נמוך בצמיג אחד, הם הסיבות הנפוצות. מתחילים מהלחץ כי זה הכי קל, ואז כיוון פרונט.'}],
 pass:6,
 gl:{b_spring:['קפיץ','Coil spring','קפיץ פלדה שנושא את משקל המרכב ומתכווץ כשהגלגל עולה על מכשול.'],
  b_damper:['בולם זעזועים','Shock absorber, damper','צילינדר עם שמן ובוכנה מחוררת, שמרסן את התנודות של הקפיץ והופך אותן לחום.'],
  b_strut:['מתלה מקפרסון','MacPherson strut','יחידה שבה הקפיץ עוטף את הבולם. היא גם מחזיקה את הגלגל וגם משמשת ציר ההיגוי שלו.'],
  b_sway:['מוט מייצב','Anti-roll bar, stabilizer bar','מוט פלדה שמחבר את שני צדי הסרן. בפנייה הוא מתפתל ומקטין את נטיית המרכב.'],
  b_rack:['תיבת היגוי מסרק','Rack-and-pinion steering','גלגל שיניים (פיניון) בקצה עמוד ההגה שמזיז מוט משונן (מסרק) ימינה ושמאלה.'],
  b_hps:['הגה כוח הידראולי','Hydraulic power steering','משאבה שהמנוע מסובב לוחצת שמן שעוזר להזיז את המסרק. המשאבה פועלת כל הזמן שהמנוע מונע.'],
  b_eps:['הגה חשמלי','Electric power steering, EPS','מנוע חשמלי על עמוד ההגה או על המסרק שעוזר לסובב. עובד רק כשצריך, ומאפשר מערכות כמו שמירת נתיב וחניה אוטומטית.'],
  b_align:['כיוון פרונט','Wheel alignment','כוונון הזוויות של הגלגלים לפי ערכי היצרן, כדי שהרכב ייסע ישר והצמיגים יישחקו שווה.'],
  b_camber:['קמבר','Camber','זווית הנטייה של הגלגל פנימה או החוצה, במבט מלפנים.'],
  b_toe:['טואו','Toe','האם הגלגלים מצביעים מעט פנימה (toe-in) או החוצה (toe-out), במבט מלמעלה.'],
  b_caster:['קסטר','Caster','הטיית ציר ההיגוי קדימה או אחורה, במבט מהצד. מחזירה את ההגה למרכז ומייצבת בנסיעה ישרה.']},
 glossKeys:['b_spring','b_damper','b_strut','b_sway','b_rack','b_hps','b_eps','b_align','b_camber','b_toe','b_caster']
});

/* ---------------- Lesson 8: tires & wheels ---------------- */
XL.push({n:8,
 intro:`<p>כל מה שהרכב עושה, להאיץ, לבלום ולפנות, עובר דרך ארבעה כתמים קטנים של גומי. <button class="t" data-k="b_contact">שטח המגע</button> של כל צמיג עם הכביש הוא בערך בגודל כף יד. לכן מצב הצמיגים הוא עניין של בטיחות, לא פחות מהבלמים.</p>
 <p>על <button class="t" data-k="b_sidewall">דופן הצמיג</button> כתובה תעודת הזהות שלו, למשל 205/55 R16 91V: רוחב במילימטרים, <button class="t" data-k="b_aspect">יחס גובה</button>, מבנה <button class="t" data-k="b_radial">רדיאלי</button>, קוטר החישוק באינץ׳, <button class="t" data-k="b_loadidx">מדד עומס</button> ו<button class="t" data-k="b_speedidx">מדד מהירות</button>. בהמשך הדופן יש <button class="t" data-k="b_dotcode">קוד DOT</button>, שארבע הספרות האחרונות שלו מגלות מתי הצמיג יוצר.</p>
 <p>ה<button class="t" data-k="b_tread">חריצים</button> בסוליה מפנים מים מתחת לצמיג. כשהם רדודים, בגשם המים לא מספיקים לברוח, והצמיג עלול ״לגלוש״ על שכבת מים: <button class="t" data-k="b_aqua">החלקה על מים</button>. בישראל, כמו באירופה, עומק החריץ המינימלי בחוק לרכב פרטי הוא 1.6 מ״מ, ובתוך החריצים יש <button class="t" data-k="b_twi">מחווני שחיקה</button> בדיוק בגובה הזה.</p>
 <p>הלחץ הנכון לא כתוב על הצמיג (שם מופיע המקסימום שהצמיג עומד בו), אלא על <button class="t" data-k="b_placard">מדבקת הלחצים</button> במשקוף דלת הנהג, במכסה הדלק או בספר הרכב, ובודקים אותו כשהצמיגים קרים. כדי שהשחיקה תהיה שווה עושים <button class="t" data-k="b_rotation">רוטציה</button>, וכדי שהגלגל לא ירעיד עושים <button class="t" data-k="b_balance">איזון</button>. בישראל רוב הרכבים נוסעים על צמיגי קיץ או על <button class="t" data-k="b_allseason">צמיגים לכל עונות השנה</button>.</p>`,
 simTitle:'מפענח הצמיג ומעבדת הבלימה ברטוב',
 simText:`<p>בחר צמיג והקש על כל חלק בכיתוב כדי לפענח אותו. אחר כך, בניסוי השני, שנה את עומק החריץ, את הלחץ ואת המהירות, וראה מה קורה למרחק העצירה בכביש רטוב.</p>`,
 simLabel:'פענחתי צמיג ובדקתי בלימה ברטוב',
 sim(el,done){
  const TI=[{w:205,a:55,r:16,li:91,kg:615,sp:'V',kmh:240,dot:'2321',pre:'4B 7R'},{w:185,a:65,r:15,li:88,kg:560,sp:'H',kmh:210,dot:'0819',pre:'M5 2K'},{w:225,a:45,r:17,li:94,kg:670,sp:'W',kmh:270,dot:'4423',pre:'EX 9D'}];
  const PARTS=[['w','רוחב'],['a','יחס גובה'],['R','מבנה'],['r','חישוק'],['li','עומס'],['sp','מהירות'],['dot','תאריך ייצור']];
  let ti=0, part=null; const seen=new Set(); let treadMoved=false,isDone=false;
  const chk=()=>{if(!isDone&&seen.size>=5&&treadMoved){isDone=true; done();}};
  const P=a=>`${(200+252*Math.sin(a*Math.PI/180)).toFixed(1)} ${(400-252*Math.cos(a*Math.PI/180)).toFixed(1)}`;
  const P2=a=>`${(200+218*Math.sin(a*Math.PI/180)).toFixed(1)} ${(400-218*Math.cos(a*Math.PI/180)).toFixed(1)}`;
  el.innerHTML=`<div class="simgrid"><div class="stage">
   <svg viewBox="0 0 400 230" direction="ltr" aria-label="דופן צמיג עם הכיתוב">
    <defs><path id="m8arc" d="M${P(-40)} A252 252 0 0 1 ${P(40)}"/><path id="m8arc2" d="M${P2(-34)} A218 218 0 0 1 ${P2(34)}"/></defs>
    <circle cx="200" cy="400" r="330" fill="#1b1e23" stroke="#2f343c" stroke-width="6"/>
    <circle cx="200" cy="400" r="292" fill="none" stroke="#262a31" stroke-width="2"/>
    <circle cx="200" cy="400" r="196" fill="#9aa3ad"/><circle cx="200" cy="400" r="184" fill="#7d848e"/>
    <text font-size="34" font-weight="800" fill="#8a919b" text-anchor="middle" letter-spacing="1"><textPath href="#m8arc" startOffset="50%" id="m8code"></textPath></text>
    <text font-size="19" font-weight="700" fill="#6c737d" text-anchor="middle"><textPath href="#m8arc2" startOffset="50%" id="m8dot"></textPath></text>
   </svg></div>
   <div class="panel">
    <b>בחר צמיג</b>${seg('m8tire',TI.map((t,i)=>[i,`${t.w}/${t.a} R${t.r}`]),0)}
    <b style="display:block;margin-top:14px">הקש על חלק בכיתוב</b><div class="seg" id="m8parts"></div>
    <div class="expl" id="m8exp" aria-live="polite">הקש על אחד החלקים כדי לראות מה הוא אומר.</div>
    <p class="gstat" id="m8cnt"></p>
   </div></div>
  <h3 style="margin-top:32px">ניסוי שני: עומק חריץ, לחץ ומרחק עצירה ברטוב</h3>
  <div class="simgrid"><div class="stage">
   <svg viewBox="0 0 400 270" aria-label="חתך של סוליית הצמיג ומרחקי עצירה">
    <text x="200" y="20" text-anchor="middle" font-size="15" fill="#aeb5be" id="m8dl"></text>
    <rect x="30" y="100" width="340" height="22" fill="#2f343c"/>
    <g id="m8blocks" fill="#3a3f47"></g>
    <g fill="#5a6068">${[0,1,2,3].map(i=>`<rect x="${30+i*85+64}" y="${100-1.6*6}" width="21" height="${1.6*6}"/>`).join('')}</g>
    <line x1="22" x2="378" y1="${100-1.6*6}" y2="${100-1.6*6}" stroke="#ff5c85" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="200" y="140" text-anchor="middle" font-size="13" fill="#ff8fab">קו אדום: 1.6 מ״מ, המינימום בחוק (מחוון השחיקה בחריץ)</text>
    <text x="200" y="172" text-anchor="middle" font-size="14" fill="#aeb5be" id="m8rl"></text>
    <rect x="20" y="180" width="0" height="16" fill="#5a6068" id="m8r1a"/><rect x="20" y="180" width="0" height="16" fill="#5b7fd6" id="m8r1b"/>
    <text x="200" y="226" text-anchor="middle" font-size="14" fill="#eceef1" id="m8yl"></text>
    <rect x="20" y="234" width="0" height="18" fill="#5a6068" id="m8r2a"/><rect x="20" y="234" width="0" height="18" fill="#ff5c85" id="m8r2b"/>
   </svg>
   <p class="gstat" style="color:#aeb5be;margin:6px 0 0">אפור: הדרך שעוברים עד שהרגל מגיעה לבלם (שנייה אחת) · צבע: הדרך בבלימה עצמה</p>
  </div>
  <div class="panel">
   <div class="big" id="m8big"></div><p class="gstat" id="m8sub"></p>
   <div class="ctl">
    <label for="m8t">עומק חריץ <span id="m8tv"></span><input type="range" id="m8t" min="1.6" max="8" step="0.1" value="8"></label>
    <label for="m8p">לחץ אוויר <span id="m8pv"></span><input type="range" id="m8p" min="60" max="120" step="5" value="100"></label>
    <label for="m8s">מהירות <span id="m8sv"></span><input type="range" id="m8s" min="50" max="110" step="10" value="80"></label>
   </div>
   <p id="m8msg" aria-live="polite" style="margin-top:12px"></p>
   <p class="note">מודל מפושט: חיכוך קבוע לכביש רטוב וזמן תגובה של שנייה. ההשפעה של עומק החריץ מבוססת על מבחני בלימה מפורסמים ברטוב (בערך: 3 מ״מ מאריכים כ-15%, ו-1.6 מ״מ כ-50% לעומת צמיג חדש). השפעת הלחץ וסיכון ההחלקה מוערכים להמחשה בלבד.</p>
  </div></div>`;
  const dateOf=dot=>{const wk=+dot.slice(0,2), yr=2000+ +dot.slice(2); const d=new Date(yr,0,1+(wk-1)*7); return {wk,yr,age:(Date.now()-d)/(365.25*864e5)};};
  function expl(k){const t=TI[ti], sh=t.w*t.a/100, dia=t.r*25.4+2*sh;
   const E={w:[`רוחב: ${t.w} מ״מ`,`הרוחב של הצמיג מדופן לדופן, במילימטרים. צמיג רחב נותן יותר אחיזה ביבש, אבל מפנה מים פחות טוב ומעלה מעט את הצריכה.`],
    a:[`יחס גובה: ${t.a}`,`גובה הדופן הוא ${t.a}% מהרוחב: ${t.w} × ${(t.a/100).toFixed(2)} ≈ ${Math.round(sh)} מ״מ. מספר נמוך = דופן נמוכה: מראה ספורטיבי והיגוי חד, אבל נסיעה קשה יותר וחישוק חשוף יותר לבורות.`],
    R:['R: מבנה רדיאלי',`R הוא לא רדיוס! הוא אומר שחוטי השלד של הצמיג עוברים בזווית ישרה לכיוון הנסיעה, מחישוק לחישוק. כמעט כל צמיגי הרכב היום רדיאליים.`],
    r:[`חישוק: ${t.r} אינץ׳`,`הקוטר של החישוק שהצמיג מתאים לו: ${t.r} × 25.4 ≈ ${Math.round(t.r*25.4)} מ״מ. עם שתי הדפנות, הקוטר הכולל של הגלגל יוצא כ-${Math.round(dia)} מ״מ.`],
    li:[`מדד עומס: ${t.li}`,`מספר קוד, לא קילוגרמים. לפי הטבלה, ${t.li} = עד ${t.kg} ק״ג לכל צמיג, כלומר כ-${fmt(t.kg*4)} ק״ג לארבעה. מחליפים רק בצמיג עם מדד שווה או גבוה יותר.`],
    sp:[`מדד מהירות: ${t.sp}`,`${t.sp} = הצמיג בנוי לנסיעה עד ${t.kmh} קמ״ש בעומס המלא. זו לא המלצה לנסוע כך, רק כמה חום ועומס הצמיג עומד בהם.`],
    dot:(()=>{const d=dateOf(t.dot), a=Math.max(0,d.age); return [`DOT ${t.dot}: שבוע ${d.wk} של ${d.yr}`,`ארבע הספרות האחרונות בקוד ה-DOT הן שבוע ושנה. האותיות והמספרים שלפניהן (כאן ${t.pre}) הם קוד המפעל והמידה. הצמיג הזה בן כ-${a<1?'פחות משנה':fmt(a,1)+' שנים'}. גומי מתקשה עם השנים גם בלי נסיעה: יצרנים רבים ממליצים לבדוק צמיג מגיל 5 ולהחליף לכל המאוחר בגיל 10.`];})()};
   return E[k];}
  function rdTire(){const t=TI[ti], on=k=>part==k?'#ff5c85':'#8a919b';
   $('#m8code').innerHTML=`<tspan fill="${on('w')}">${t.w}</tspan>/<tspan fill="${on('a')}">${t.a}</tspan> <tspan fill="${on('R')}">R</tspan><tspan fill="${on('r')}">${t.r}</tspan> <tspan fill="${on('li')}">${t.li}</tspan><tspan fill="${on('sp')}">${t.sp}</tspan>`;
   $('#m8dot').innerHTML=`DOT ${t.pre} <tspan fill="${part=='dot'?'#ff5c85':'#6c737d'}">${t.dot}</tspan>`;
   const lab={w:t.w,a:t.a,R:'R',r:t.r,li:t.li,sp:t.sp,dot:'DOT '+t.dot};
   $('#m8parts').innerHTML=PARTS.map(([k,n])=>`<button type="button" data-k="${k}" class="${part==k?'on':''}"><b>${lab[k]}</b> <small>${seen.has(k)?'✓ ':''}${n}</small></button>`).join('');
   if(part){const [h,b]=expl(part); $('#m8exp').innerHTML=`<b>${h}</b><br>${b}`;}
   $('#m8cnt').textContent=`פענחת ${seen.size} מתוך 7 חלקים`;}
  $('#m8parts').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b)return; part=b.dataset.k; seen.add(part); rdTire(); chk();});
  $('#m8tire').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b)return; ti=+b.dataset.k; setSeg('m8tire',b.dataset.k); rdTire();});
  rdTire();
  const TR=[[1.6,1.53],[2,1.38],[3,1.16],[4,1.09],[6,1.03],[8,1]];
  const tf=d=>{for(let i=1;i<TR.length;i++) if(d<=TR[i][0]){const [a,fa]=TR[i-1],[b,fb]=TR[i]; return fa+(fb-fa)*(d-a)/(b-a);} return 1;};
  const pf=p=>p<100?1+(100-p)*0.003:1+(p-100)*0.002;
  const MU=0.75,PXM=360/150;
  function rdStop(){
   const d=+$('#m8t').value,p=+$('#m8p').value,k=+$('#m8s').value,v=k/3.6;
   const react=v, base=v*v/(2*9.81*MU), br=base*tf(d)*pf(p), tot=react+br, ref=react+base;
   $('#m8tv').textContent=`${d.toFixed(1)} מ״מ${d>=7.5?' (חדש)':d<=1.65?' (הגבול החוקי)':''}`;
   $('#m8pv').textContent=`${p}% מהמומלץ · ${(2.3*p/100).toFixed(1)} בר כשהמומלץ 2.3`;
   $('#m8sv').textContent=`${k} קמ״ש`;
   $('#m8dl').textContent=`עומק חריץ: ${d.toFixed(1)} מ״מ`;
   $('#m8blocks').innerHTML=[0,1,2,3,4].map(i=>`<rect x="${30+i*85}" y="${(100-d*6).toFixed(1)}" width="${i==4?0:64}" height="${(d*6).toFixed(1)}" rx="3"/>`).join('')+`<rect x="370" y="0" width="0" height="0"/>`;
   $('#m8rl').textContent=`צמיג חדש בלחץ תקין: ${Math.round(ref)} מ׳`;
   $('#m8yl').textContent=`הצמיג שלך: ${Math.round(tot)} מ׳`;
   const w=(id,x,len)=>{const e=$('#'+id); e.setAttribute('x',(20+x*PXM).toFixed(1)); e.setAttribute('width',Math.min(360,len*PXM).toFixed(1));};
   w('m8r1a',0,react); w('m8r1b',react,base); w('m8r2a',0,react); w('m8r2b',react,br);
   const extra=tot-ref, risk=(k-50)/60*0.5+(8-d)/6.4*0.35+Math.max(0,100-p)/40*0.15;
   $('#m8big').textContent=`${Math.round(tot)} מטר עד עצירה`;
   $('#m8sub').textContent=`${extra<0.5?'כמו צמיג חדש בלחץ תקין.':`${Math.round(extra)} מטר יותר מצמיג חדש. זה בערך ${fmt(extra/4.5,1)} אורכי רכב.`} סיכון להחלקה על מים (הערכה גסה): ${risk<0.33?'נמוך':risk<0.6?'בינוני':'גבוה'}.`;
   let m=''; if(d<=1.7) m='זה בדיוק הגבול החוקי. ברטוב הבלימה ארוכה בהרבה, והחריצים כמעט לא מפנים מים: הגיע הזמן להחליף.'; else if(d<3) m='מתחת ל-3 מ״מ הבלימה ברטוב מתארכת מהר. חוקי, אבל כדאי לתכנן החלפה, במיוחד לפני החורף.'; else m='חריצים עמוקים מפנים הרבה מים מתחת לצמיג, והצמיג נשאר צמוד לכביש.';
   if(p<85) m+=' לחץ נמוך: הצמיג מתחמם, נשחק בצדדים ומעלה את צריכת הדלק.'; else if(p>110) m+=' לחץ גבוה מדי: שטח המגע קטן, האחיזה יורדת והנסיעה קשה.';
   $('#m8msg').textContent=m;
  }
  $('#m8t').addEventListener('input',()=>{treadMoved=true; rdStop(); chk();});
  ['m8p','m8s'].forEach(id=>$('#'+id).addEventListener('input',rdStop));
  rdStop();
 },
 extra:`<h2>מספרים שכדאי לזכור</h2>
 <div class="nums">
  <div><strong>1.6 מ״מ</strong><span>עומק החריץ המינימלי בחוק לרכב פרטי. מתחת לזה הצמיג פסול.</span></div>
  <div><strong>3 מ״מ</strong><span>מתחת לזה הבלימה ברטוב מתארכת באופן מורגש. נקודה טובה לתכנן החלפה.</span></div>
  <div><strong>כ-10,000</strong><span>ק״מ: מרווח מקובל לרוטציה של הצמיגים, אם היצרן לא קובע אחרת.</span></div>
  <div><strong>כ-0.1 בר</strong><span>הצמיג מאבד בערך כל חודש מעצמו. לכן בודקים לחץ פעם בחודש ולפני נסיעה ארוכה.</span></div>
 </div>
 <h2 style="margin-top:36px">איך בודקים לחץ נכון</h2>
 <ol class="steps s4">
  <li><div><span class="sn">1</span><strong>מוצאים את המספר</strong><small>במדבקה במשקוף דלת הנהג, במכסה הדלק או בספר הרכב. לא המספר שעל הצמיג, שהוא המקסימום.</small></div></li>
  <li><div><span class="sn">2</span><strong>בודקים קר</strong><small>לפני נסיעה, או אחרי כמה שעות עמידה. צמיג חם מראה לחץ גבוה מהאמיתי.</small></div></li>
  <li><div><span class="sn">3</span><strong>כל הארבעה</strong><small>וגם הגלגל החלופי, אם יש. לחץ שונה בין צדדים גורם לרכב למשוך.</small></div></li>
  <li><div><span class="sn">4</span><strong>משלימים</strong><small>לפי המדבקה. בעומס מלא או בנסיעה ארוכה יש לרוב ערך גבוה יותר. 1 בר ≈ 14.5 PSI, כך ש-2.2 בר ≈ 32 PSI.</small></div></li>
 </ol>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px;margin-top:28px">
  <div class="card2"><h3>צמיג קיץ</h3><p>גומי שעובד הכי טוב בחום, וחריצים שמותאמים לגשם. אחיזה ובלימה מצוינות בטמפרטורות של ישראל רוב השנה.</p></div>
  <div class="card2"><h3>לכל עונות השנה</h3><p>פשרה: גומי שנשאר גמיש גם בקור וחריצים רבים יותר. מתאים לחורף ישראלי ולנסיעות להרים, מעט פחות חד בקיץ.</p></div>
  <div class="card2"><h3>צמיג חורף</h3><p>גומי רך מאוד וחריצים צפופים לשלג ולקרח, מתחת לכ-7 מעלות. בישראל נדרש בעיקר בחרמון ובשלג נדיר. בחום הוא נשחק מהר ובולם פחות טוב.</p></div>
 </div>
 <p class="note">רטט בהגה במהירויות של כ-80 עד 110 קמ״ש הוא בדרך כלל סימן לגלגל לא מאוזן. מושך הצידה ושחיקה לא שווה: בדוק לחץ, ואז כיוון פרונט.</p>`,
 gameTitle:'משחק בנייה: הרכב את הכיתוב על הדופן',gameLabel:'הרכבתי קוד צמיג',
 gameText:'סדר את חלקי הכיתוב לפי הסדר שבו הם מופיעים על דופן הצמיג, כמו ב-205/55 R16 91V. נסה בלי להציץ למעלה.',
 game:{type:'order',done:'עכשיו כל צמיג בחניון הוא ספר פתוח בשבילך.',cards:[
  {k:'b_iw',t:'רוחב הצמיג',d:'במילימטרים, למשל 205'},{k:'b_iar',t:'יחס גובה',d:'הדופן באחוזים מהרוחב'},{k:'b_ir',t:'מבנה',d:'R = רדיאלי'},{k:'b_irim',t:'קוטר החישוק',d:'באינץ׳'},{k:'b_ili',t:'מדד עומס',d:'קוד של משקל מרבי'},{k:'b_isp',t:'מדד מהירות',d:'אות בסוף הקוד'}],
  hints:['הקוד מתחיל במספר הגדול ביותר, במילימטרים.','אחרי הקו הנטוי בא מספר שמתאר את הדופן ביחס לרוחב.','לפני קוטר החישוק יש אות אחת שמתארת איך הצמיג בנוי.','אחרי ה-R בא מספר באינץ׳.','אחרי רווח בא מספר שהוא קוד, לא קילוגרמים.','והקוד נגמר באות אחת.'],
  goods:['','205/55','205/55 R','205/55 R16','205/55 R16 91']},
 icons:{
  b_iw:'<rect x="11" y="4" width="14" height="28" rx="4" fill="#2a2f37"/><path d="M3 18h30M3 18l4-4M3 18l4 4M33 18l-4-4M33 18l-4 4" stroke="#c0103c" stroke-width="2.5" fill="none"/>',
  b_iar:'<rect x="6" y="6" width="24" height="24" rx="4" fill="none" stroke="#9aa3ad" stroke-width="2.5"/><text x="18" y="23" text-anchor="middle" font-size="14" font-weight="700" fill="#c0103c">%</text>',
  b_ir:'<circle cx="18" cy="18" r="13" fill="none" stroke="#9aa3ad" stroke-width="3"/><path d="M18 5v26M5 18h26M9 9l18 18M27 9L9 27" stroke="#c0103c" stroke-width="1.5"/>',
  b_irim:'<circle cx="18" cy="18" r="14" fill="#2a2f37"/><circle cx="18" cy="18" r="9" fill="none" stroke="#9aa3ad" stroke-width="3"/><path d="M9 18h18" stroke="#c0103c" stroke-width="2"/>',
  b_ili:'<path d="M8 31l4-18h12l4 18z" fill="#9aa3ad"/><circle cx="18" cy="9" r="4" fill="none" stroke="#9aa3ad" stroke-width="2.5"/><text x="18" y="28" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">kg</text>',
  b_isp:'<path d="M5 26a13 13 0 1 1 26 0" fill="none" stroke="#9aa3ad" stroke-width="3"/><path d="M18 26l8-10" stroke="#c0103c" stroke-width="3" stroke-linecap="round"/><circle cx="18" cy="26" r="3" fill="#c0103c"/>'},
 quiz:[
  {q:'בצמיג 205/55 R16, מה אומר המספר 55?',o:['קוטר הצמיג בס״מ','גובה הדופן הוא 55% מהרוחב','מהירות מרבית','לחץ מומלץ'],a:1,e:'55 הוא יחס הגובה: הדופן גבוהה 55% מ-205 מ״מ, כלומר כ-113 מ״מ.'},
  {q:'מה מסמנת האות R בקוד הצמיג?',o:['רדיוס','מבנה רדיאלי','צמיג Racing','צמיג רזרבי'],a:1,e:'R = רדיאלי: חוטי השלד עוברים בזווית ישרה לכיוון הנסיעה. מספר החישוק בא מיד אחריה.'},
  {q:'על הצמיג כתוב DOT ... 1422. מתי הוא יוצר?',o:['בשנת 1422','ב-14 בפברואר 2022','בשבוע 14 של 2022','בשנת 2014'],a:2,e:'ארבע הספרות האחרונות: שתיים לשבוע ושתיים לשנה. 1422 = שבוע 14 של 2022.'},
  {q:'מהו עומק החריץ המינימלי בחוק לרכב פרטי בישראל?',o:['0.5 מ״מ','1.6 מ״מ','4 מ״מ','8 מ״מ'],a:1,e:'1.6 מ״מ. מחווני השחיקה בתוך החריצים בנויים בדיוק בגובה הזה, וכשהסוליה מגיעה אליהם, הצמיג גמור.'},
  {q:'איפה תמצא את לחץ האוויר הנכון לרכב שלך?',o:['על דופן הצמיג','במדבקה במשקוף דלת הנהג, במכסה הדלק או בספר הרכב','באותו מספר לכל הרכבים','במד הלחץ של תחנת הדלק'],a:1,e:'המספר על הצמיג הוא הלחץ המרבי שהוא עומד בו. הלחץ הנכון נקבע לפי הרכב, והוא במדבקה.'},
  {q:'מתי הכי נכון למדוד לחץ אוויר?',o:['מיד אחרי נסיעה ארוכה','כשהצמיגים קרים, לפני נסיעה או אחרי כמה שעות עמידה','רק בקיץ','רק כשנדלקת נורה'],a:1,e:'אוויר חם מתפשט, ולכן צמיג חם מראה לחץ גבוה יותר. אם תוריד אוויר כשהוא חם, תישאר עם לחץ נמוך מדי.'},
  {q:'ההגה רועד במהירות של כ-90 עד 110 קמ״ש, ולא בבלימה. מה כנראה צריך?',o:['איזון גלגלים','להחליף שמן','להחליף מצבר','לנפח יותר'],a:0,e:'גלגל לא מאוזן מתחיל לרטוט בטווח מהירויות מסוים. משקולות איזון קטנות על החישוק פותרות את זה.'},
  {q:'הרכב מתחיל ״לצוף״ על שלולית עמוקה בכביש מהיר. מה עושים?',o:['בולמים חזק ומסובבים חד','משחררים גז בעדינות, מחזיקים את ההגה ישר ונמנעים מבלימה חזקה עד שהאחיזה חוזרת','מאיצים כדי לעבור מהר','מושכים בלם יד'],a:1,e:'בהחלקה על מים הצמיג לא נוגע בכביש. כל תנועה חדה יכולה לסובב את הרכב כשהאחיזה חוזרת. מאטים בעדינות ושומרים על קו ישר.'}],
 pass:6,
 gl:{b_contact:['שטח מגע','Contact patch','החלק של הצמיג שנוגע בכביש ברגע נתון. בערך בגודל כף יד לכל צמיג ברכב נוסעים.'],
  b_sidewall:['דופן הצמיג','Sidewall','הצד של הצמיג, בין הסוליה לחישוק. עליה כתובים המידות, המדדים ותאריך הייצור.'],
  b_aspect:['יחס גובה','Aspect ratio','גובה הדופן באחוזים מרוחב הצמיג. 55 = הדופן גבוהה 55% מהרוחב.'],
  b_radial:['צמיג רדיאלי','Radial tire','צמיג שבו חוטי השלד עוברים בזווית ישרה לכיוון הנסיעה. מסומן באות R. כמעט כל הצמיגים היום כאלה.'],
  b_loadidx:['מדד עומס','Load index','מספר קוד שמתאים למשקל המרבי שצמיג אחד נושא. למשל 91 = 615 ק״ג.'],
  b_speedidx:['מדד מהירות','Speed rating','אות שמציינת את המהירות המרבית שהצמיג בנוי לה בעומס מלא. למשל H = 210, V = 240, W = 270 קמ״ש.'],
  b_dotcode:['קוד DOT','DOT code','קוד ייצור על הדופן. ארבע הספרות האחרונות הן שבוע ושנה, למשל 2321 = שבוע 23 של 2021.'],
  b_tread:['חריצים וסוליה','Tread','החלק החיצוני של הצמיג שנוגע בכביש, עם חריצים שמפנים מים. עומק החריץ נמדד במילימטרים.'],
  b_twi:['מחוון שחיקה','Tread wear indicator, TWI','בליטות קטנות בתחתית החריצים, בגובה 1.6 מ״מ. כשהסוליה בגובה שלהן, צריך להחליף צמיג.'],
  b_aqua:['החלקה על מים','Aquaplaning','מצב שבו שכבת מים נכנסת בין הצמיג לכביש, והצמיג מאבד מגע. קורה יותר במהירות גבוהה, בחריצים רדודים ובלחץ נמוך.'],
  b_placard:['מדבקת לחצים','Tire placard','מדבקה של יצרן הרכב, לרוב במשקוף דלת הנהג, עם הלחץ המומלץ קדימה ואחורה, לפעמים גם לעומס מלא.'],
  b_rotation:['רוטציה','Tire rotation','החלפת מקומות בין הצמיגים (קדמי ואחורי) כדי שכולם יישחקו באותו קצב.'],
  b_balance:['איזון גלגלים','Wheel balancing','הוספת משקולות קטנות לחישוק כדי שהמשקל של הגלגל יתחלק שווה ולא ירעיד במהירות.'],
  b_allseason:['צמיג לכל עונות השנה','All-season tire','צמיג שמנסה להתאים גם לחום וגם לקור ולגשם. פשרה בין צמיג קיץ לצמיג חורף.']},
 glossKeys:['b_contact','b_sidewall','b_aspect','b_radial','b_loadidx','b_speedidx','b_dotcode','b_tread','b_twi','b_aqua','b_placard','b_rotation','b_balance','b_allseason']
});
})();
