/* Lessons 3-6: quartz, hybrids, smartwatch, complications */
window.XL=window.XL||[];
(function(){
const $=s=>document.querySelector(s);
const fmt=n=>n.toLocaleString('he-IL');
const dialSVG=(cx,cy,r,id)=>{let s=`<circle cx="${cx}" cy="${cy}" r="${r+6}" fill="#aab1bb"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#f4f5f7"/>`;
 for(let i=0;i<60;i++){const a=i*6*Math.PI/180,l=i%5?6:12;s+=`<line x1="${(cx+(r-4)*Math.sin(a)).toFixed(1)}" y1="${(cy-(r-4)*Math.cos(a)).toFixed(1)}" x2="${(cx+(r-4-l)*Math.sin(a)).toFixed(1)}" y2="${(cy-(r-4-l)*Math.cos(a)).toFixed(1)}" stroke="#121417" stroke-width="${i%5?1:2.5}"/>`;}
 return s+`<line id="${id}" x1="${cx}" y1="${cy+r*.18}" x2="${cx}" y2="${cy-r*.86}" stroke="#b3123f" stroke-width="2.5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="5" fill="#b3123f"/>`;};
const rot=(el,deg,cx,cy)=>el.setAttribute('transform',`rotate(${deg.toFixed(2)} ${cx} ${cy})`);

/* ---------------- Lesson 3: quartz ---------------- */
XL.push({n:3,
 intro:`<p>בשעון קוורץ אין גלגל איזון. במקומו יש <button class="t" data-k="quartz">גביש קוורץ</button> זעיר בצורת מזלג. כשמעבירים בו חשמל מהסוללה הוא רוטט בקצב קבוע מאוד, 32,768 פעם בשנייה, בזכות תופעה שנקראת <button class="t" data-k="piezo">פיזואלקטריות</button>. שבב קטן סופר את הרטטים, ובכל פעם שנאספו 32,768 הוא שולח פולס חשמלי ל<button class="t" data-k="stepper">מנוע צעד</button>, שמקדם את מחוג השניות בצעד אחד. לכן מחוג השניות בשעון קוורץ קופץ פעם בשנייה.</p>`,
 simTitle:'בנה בעצמך את מחלק התדר',
 simText:`<p>32,768 זה בדיוק 2 בחזקת 15. לכן מספיק רכיב פשוט אחד, <button class="t" data-k="divider">מחלק ב-2</button>, שחוזר על עצמו 15 פעמים. לחץ שוב ושוב על ״הוסף שלב״ עד שתגיע לפולס אחד בשנייה, ואז מחוג השניות יתחיל לזוז.</p>`,
 simLabel:'בניתי מחלק תדר',
 sim(el,done){
  el.innerHTML=`<div class="simgrid"><div class="stage">
   <svg viewBox="0 0 400 250" aria-label="גביש קוורץ, נורית ומחוג שניות">
    <rect x="30" y="40" width="90" height="170" rx="14" fill="#2a2f37"/>
    <g id="q3fork"><rect id="q3p1" x="52" y="62" width="16" height="92" rx="6" fill="#dfe6ee"/><rect id="q3p2" x="82" y="62" width="16" height="92" rx="6" fill="#dfe6ee"/><rect x="52" y="146" width="46" height="30" rx="6" fill="#dfe6ee"/></g>
    <text x="75" y="232" text-anchor="middle" fill="#aeb5be" font-size="14">גביש קוורץ</text>
    <circle id="q3led" cx="170" cy="125" r="13" fill="#3a1520"/>
    <text x="170" y="165" text-anchor="middle" fill="#aeb5be" font-size="14">פולס</text>
    ${dialSVG(300,125,82,'q3hand')}
   </svg>
   <div id="q3chain" style="display:grid;grid-template-columns:repeat(15,minmax(0,1fr));gap:3px;margin-top:10px"></div>
  </div>
  <div class="panel">
   <div class="big" id="q3f"></div>
   <p class="gstat" id="q3sub"></p>
   <div class="row"><button class="btn ruby" id="q3add">הוסף שלב: חלק ב-2</button><button class="btn ghost" id="q3reset">התחל מחדש</button></div>
   <p id="q3msg" aria-live="polite" style="margin-top:12px"></p>
  </div></div>`;
  let k=0,t0=0,T=0;
  const msgs={1:'כל שלב הוא רכיב פשוט שמוציא פולס אחד על כל שני פולסים שנכנסים.',5:'1,024 הרץ. עדיין הרבה יותר מהר ממה שהעין רואה.',10:'32 הרץ. עוד חמישה שלבים.',12:'8 הרץ: עכשיו אפשר כבר לראות את הנורית מהבהבת.',15:'פולס אחד בשנייה! מנוע הצעד מקבל אותו ומקדם את מחוג השניות.'};
  function rd(){const f=32768/2**k;
   $('#q3f').textContent=fmt(f)+' הרץ';
   $('#q3sub').textContent=`${k} מתוך 15 שלבים · ${k<15?`עוד ${15-k} שלבים`:'הגעת לפולס אחד בשנייה'}`;
   $('#q3chain').innerHTML=Array.from({length:15},(_,i)=>`<i style="height:26px;border-radius:5px;background:${i<k?'#b3123f':'#2a2f37'}"></i>`).join('');
   $('#q3add').disabled=k>=15; $('#q3add').style.opacity=k>=15?.4:1;
   let m=''; for(const j in msgs) if(k>=j) m=msgs[j]; $('#q3msg').textContent=m;}
  $('#q3add').onclick=()=>{if(k<15){k++; if(k==15){t0=T; done();} rd();}};
  $('#q3reset').onclick=()=>{k=0; rd();};
  rd();
  const p1=$('#q3p1'),p2=$('#q3p2'),led=$('#q3led'),hand=$('#q3hand');
  window.__loop(el,(dt)=>{T+=dt; const w=1.6*Math.sin(T*70);
   p1.setAttribute('x',(52-w).toFixed(2)); p2.setAttribute('x',(82+w).toFixed(2));
   const f=32768/2**k, on=f>16?true:Math.floor(T*f*2)%2==0;
   led.setAttribute('fill',on?'#ff5c85':'#3a1520'); led.setAttribute('opacity',f>16?.7:1);
   rot(hand,k>=15?Math.floor(T-t0)*6:0,300,125);});
 },
 extra:`<h2>כמה מדויק כל סוג שעון</h2>
 <div class="hbars">
  <div><span>מכני רגיל</span><i style="width:100%"></i><b>‎±10–20 שניות ביום</b></div>
  <div><span>כרונומטר מכני מוסמך</span><i style="width:62%"></i><b>‎−4 עד ‎+6 שניות ביום</b></div>
  <div><span>קוורץ רגיל</span><i style="width:22%"></i><b>כחצי שנייה ביום (כ-15 שניות בחודש)</b></div>
  <div><span>קוורץ מדויק במיוחד</span><i style="width:6%"></i><b>כ-10 שניות בשנה</b></div>
  <div><span>חכם או רדיו-מבוקר</span><i style="width:1.5%"></i><b>מסתנכרן מבחוץ, כמעט אפס</b></div>
 </div><p class="note">ערכים מקובלים ומעוגלים. רוחב הפס הוא בסולם מכווץ, כדי שכולם ייכנסו.</p>`,
 gameTitle:'משחק בנייה: מהסוללה ועד המחוג',gameLabel:'הרכבתי את המסלול',
 gameText:'סדר את השלבים לפי הדרך שבה שעון קוורץ הופך חשמל לתזוזה של המחוג.',
 game:{type:'order',done:'זה כל הסוד: גביש שרוטט, שבב שסופר, ומנוע שקופץ.',cards:[
  {k:'bat',t:'סוללה',d:'מקור החשמל'},{k:'xtal',t:'גביש קוורץ',d:'רוטט 32,768 פעם בשנייה'},{k:'div',t:'שבב מחלק',d:'חלוקה ב-2, חמש-עשרה פעמים'},{k:'pulse',t:'פולס אחד בשנייה',d:'האות למנוע'},{k:'step',t:'מנוע צעד',d:'זז צעד אחד'},{k:'gear',t:'גלגלים ומחוגים',d:'מראים את השעה'}],
  hints:['במה הכול מתחיל? במשהו שמספק חשמל.','החשמל מרעיד משהו בקצב קבוע מאוד. מה?','32,768 רטטים זה מהר מדי. מי סופר ומחלק אותם?','מה יוצא מהשבב אחרי 15 חלוקות?','מי מקבל את הפולס והופך אותו לתנועה?','ולבסוף, מה אתה רואה על החוגה?'],
  goods:['','החשמל מרעיד את הגביש.','השבב מתחיל לספור.','יצא פולס אחד בשנייה.','המנוע זז צעד.']},
 icons:{bat:'<rect x="6" y="11" width="22" height="14" rx="3" fill="none" stroke="#9aa3ad" stroke-width="2.5"/><rect x="28" y="15" width="3" height="6" fill="#9aa3ad"/><rect x="9" y="14" width="9" height="8" fill="#c0103c"/>',xtal:'<rect x="9" y="4" width="6" height="20" rx="2" fill="#dfe6ee"/><rect x="21" y="4" width="6" height="20" rx="2" fill="#dfe6ee"/><rect x="9" y="22" width="18" height="9" rx="2" fill="#dfe6ee"/>',div:'<rect x="6" y="6" width="24" height="24" rx="3" fill="#2a2f37"/><path d="M6 12H2M6 18H2M6 24H2M30 12h4M30 18h4M30 24h4" stroke="#9aa3ad" stroke-width="2"/><text x="18" y="22" text-anchor="middle" font-size="10" fill="#fff">÷2</text>',pulse:'<path d="M2 24h8v-12h6v12h6v-12h6v12h6" fill="none" stroke="#c0103c" stroke-width="2.5"/>',step:'<circle cx="18" cy="18" r="12" fill="none" stroke="#c99a3c" stroke-width="3"/><rect x="14" y="2" width="8" height="8" fill="#9aa3ad"/><path d="M18 18l7-5" stroke="#c99a3c" stroke-width="3"/>',gear:'<circle cx="18" cy="18" r="14" fill="#fff" stroke="#9aa3ad" stroke-width="2"/><path d="M18 18V7M18 18l7 4" stroke="#1c46a3" stroke-width="2.5" stroke-linecap="round"/>'},
 quiz:[
  {q:'כמה פעמים בשנייה רוטט הגביש בשעון קוורץ רגיל?',o:['60','1,000','32,768','1,000,000'],a:2,e:'32,768 פעמים בשנייה. זה המספר שמופיע בכמעט כל שעון קוורץ אנלוגי.'},
  {q:'למה דווקא 32,768?',o:['זה המספר הכי מדויק בטבע','זה 2 בחזקת 15, אז מחלקים ב-2 חמש-עשרה פעמים ומגיעים לשנייה','כי כך החליטה שווייץ','בגלל גודל הסוללה'],a:1,e:'חלוקה ב-2 היא הפעולה הכי פשוטה למעגל חשמלי. 15 חלוקות מ-32,768 מגיעות בדיוק לפולס אחד בשנייה.'},
  {q:'מה מזיז את המחוגים בשעון קוורץ אנלוגי?',o:['קפיץ ראשי','גלגל איזון','מנוע צעד שמקבל פולס חשמלי','רוטור'],a:2,e:'מנוע צעד זעיר זז צעד אחד בכל פולס, ודרך גלגלי שיניים מזיז את המחוגים.'},
  {q:'למה מחוג השניות בשעון קוורץ קופץ פעם בשנייה?',o:['הוא מקולקל','המנוע מקבל פולס אחד בשנייה, וזז בצעד אחד','כדי לחסוך בגלגלים','בגלל כוח המשיכה'],a:1,e:'השבב שולח פולס פעם בשנייה, והמנוע זז ביחד איתו. כך גם חוסכים בסוללה.'},
  {q:'מה בערך הדיוק של שעון קוורץ רגיל?',o:['כ-15 שניות ביום','כ-15 שניות בחודש','דקה בשבוע','מדויק לגמרי'],a:1,e:'שעון קוורץ רגיל סוטה בערך 15 שניות בחודש, הרבה יותר טוב משעון מכני.'},
  {q:'מה גורם לגביש הקוורץ לרטוט?',o:['זרם חשמלי, בזכות התכונה הפיזואלקטרית שלו','קפיץ שמכה בו','תנועת היד','חום'],a:0,e:'קוורץ הוא חומר פיזואלקטרי: חשמל מעוות אותו מעט, והעיוות מייצר חשמל. במעגל הנכון הוא רוטט בתדר קבוע.'}],
 pass:5,
 gl:{quartz:['גביש קוורץ','Quartz crystal','חתיכה זעירה של קוורץ (סיליקון דו-חמצני) בצורת מזלג. כשהיא רוטטת, הקצב שלה כמעט לא משתנה, ולכן היא שעון מצוין.'],
  piezo:['פיזואלקטריות','Piezoelectricity','תכונה של חומרים מסוימים: לחץ עליהם מייצר חשמל, וחשמל גורם להם להתעוות. זה מה שמרטיט את הגביש.'],
  oscillator:['מתנד','Oscillator','מעגל חשמלי שגורם לגביש לרטוט שוב ושוב בתדר קבוע.'],
  divider:['מחלק תדר','Frequency divider','רכיב שמוציא פולס אחד על כל שני פולסים שנכנסים. שרשרת של 15 כאלה מורידה 32,768 הרץ להרץ אחד.'],
  stepper:['מנוע צעד','Stepper motor','מנוע זעיר שזז בכל פעם זווית קבועה אחת, לפי פולס חשמלי.'] },
 glossKeys:['quartz','piezo','oscillator','divider','stepper','hertz']
});

/* ---------------- Lesson 4: hybrids ---------------- */
XL.push({n:4,
 intro:`<p>בין המכני לקוורץ יש משפחה של מנגנונים שמשלבים את שניהם. הכי מיוחד הוא <button class="t" data-k="springdrive">ספרינג דרייב</button> של סייקו, שמוכר מאז 1999: האנרגיה מגיעה מקפיץ ראשי כמו בשעון מכני, אבל את הקצב קובע גביש קוורץ. לצידו יש שעוני קוורץ שלא צריך להחליף בהם סוללה: <button class="t" data-k="solar">סולארי</button>, שנטען מאור, ו<button class="t" data-k="kinetic">קינטי</button>, שבו רוטר כמו של אוטומטי מייצר חשמל.</p>`,
 simTitle:'שלושה מחוגי שניות, שלוש תנועות',
 simText:`<p>כל סוג מנגנון מזיז את מחוג השניות אחרת. האט את הזמן כדי לראות את ההבדל: המכני מתקדם ב-8 צעדים קטנים בכל שנייה, הקוורץ קופץ פעם בשנייה, והספרינג דרייב <button class="t" data-k="sweep">גולש</button> ברצף, בלי צעדים בכלל.</p>`,
 simLabel:'השוויתי בהילוך איטי',
 sim(el,done){
  el.innerHTML=`<div class="stage"><svg viewBox="0 0 600 236" aria-label="שלוש חוגות עם מחוגי שניות">
   ${dialSVG(500,105,82,'h4a')}${dialSVG(300,105,82,'h4b')}${dialSVG(100,105,82,'h4c')}
   <text x="500" y="222" text-anchor="middle" fill="#eceef1" font-size="26">מכני</text>
   <text x="300" y="222" text-anchor="middle" fill="#eceef1" font-size="26">קוורץ</text>
   <text x="100" y="222" text-anchor="middle" fill="#eceef1" font-size="26">ספרינג דרייב</text>
  </svg>
  <label for="h4s" style="display:grid;gap:2px;margin-top:10px">מהירות הזמן <span id="h4v" class="gstat" style="color:#aeb5be"></span><input type="range" id="h4s" min="0" max="100" value="100"></label></div>`;
  let sp=1,T=0;
  const upd=()=>{const v=+$('#h4s').value; sp=.04*Math.pow(25,v/100); $('#h4v').textContent=sp>.97?'זמן אמיתי':`פי ${sp.toFixed(2)} מהמציאות`; if(sp<.3)done();};
  $('#h4s').addEventListener('input',upd); upd();
  const a=$('#h4a'),b=$('#h4b'),c=$('#h4c');
  window.__loop(el,dt=>{T+=dt*sp; rot(a,Math.floor(T*8)/8*6,500,105); rot(b,Math.floor(T)*6,300,105); rot(c,T*6,100,105);});
 },
 extra:`<h2>איך ספרינג דרייב עובד</h2>
 <ol class="steps s4">
  <li><div><span class="sn">1</span><strong>קפיץ ראשי</strong><small>נמתח ביד או ברוטור, בדיוק כמו בשעון מכני.</small></div></li>
  <li><div><span class="sn">2</span><strong>רכבת גלגלים</strong><small>מעבירה את הכוח הלאה, אבל אין בסופה מילוט ואין גלגל איזון.</small></div></li>
  <li><div><span class="sn">3</span><strong>גלגל גלישה</strong><small>מסתובב כל הזמן ומייצר מעט חשמל, שמפעיל גביש קוורץ ושבב.</small></div></li>
  <li><div><span class="sn">4</span><strong>בלם מגנטי</strong><small>השבב משווה את הגלגל לגביש, ובולם אותו כדי שיסתובב בדיוק 8 פעמים בשנייה.</small></div></li>
 </ol>
 <div class="two" style="margin-top:28px">
  <div class="card2"><h3>סולארי</h3><p>תא שמש מתחת לחוגה, שלפעמים נראית כהה או שקופה מעט, טוען סוללה נטענת. מלא, הוא עובד חודשים בחושך. סיטיזן הציגה שעון אנלוגי סולארי כבר ב-1976, ומאז 1995 קוראת לטכנולוגיה Eco-Drive.</p></div>
  <div class="card2"><h3>קינטי</h3><p>רוטור כמו בשעון אוטומטי, אבל במקום למתוח קפיץ הוא מסובב גנרטור זעיר שטוען סוללה נטענת. סייקו הציגה אותו ב-1988. הוא מחבר את הנוחות של האוטומטי לדיוק של הקוורץ.</p></div>
 </div>`,
 gameTitle:'משחק התאמה: מה מניע כל שעון',gameLabel:'התאמתי את כל הסוגים',
 gameText:'לכל סוג מנגנון יש מקור אנרגיה ו״שופט קצב״ משלו. התאם כל סוג לתיאור שלו.',
 game:{type:'sort',how:'הקש על סוג מנגנון, ואז על התיאור שמתאים לו.',done:'עכשיו אתה מכיר את כל משפחת המנגנונים.',
  buckets:['קפיץ שמותחים ביד, גלגל איזון קובע קצב','רוטור מותח קפיץ, גלגל איזון קובע קצב','סוללה, גביש קובע קצב','אור טוען סוללה, גביש קובע קצב','רוטור מייצר חשמל, גביש קובע קצב','קפיץ מספק כוח, גביש ובלם קובעים קצב'],
  items:[{t:'ידני',b:0},{t:'אוטומטי',b:1},{t:'קוורץ',b:2},{t:'סולארי',b:3},{t:'קינטי',b:4,h:'קינטי דומה לאוטומטי, אבל מייצר חשמל.'},{t:'ספרינג דרייב',b:5,h:'בספרינג דרייב יש קפיץ, אבל אין גלגל איזון.'}]},
 quiz:[
  {q:'מאיפה מגיעה האנרגיה בספרינג דרייב?',o:['מסוללה','מקפיץ ראשי','מאור','מהרשת'],a:1,e:'יש בו קפיץ ראשי שנמתח ביד או ברוטור. אין בו סוללה בכלל.'},
  {q:'מה קובע את הקצב בספרינג דרייב?',o:['גלגל איזון','גביש קוורץ ושבב, שבולמים את גלגל הגלישה','מטוטלת','הלב של מי שעונד'],a:1,e:'השבב משווה את גלגל הגלישה לרטט של הגביש ובולם אותו במגנט, כך שהוא מסתובב בקצב מדויק.'},
  {q:'איך זז מחוג השניות של ספרינג דרייב?',o:['קופץ פעם בשנייה','8 צעדים בשנייה','גולש ברצף בלי צעדים','רק כל דקה'],a:2,e:'אין מילוט שעוצר ומשחרר, ולכן הגלגלים מסתובבים ברצף והמחוג גולש.'},
  {q:'מה יקרה לשעון סולארי אחרי שבוע במגירה?',o:['ייעצר מיד','ימשיך לעבוד: סוללה מלאה מחזיקה חודשים','יתפוצץ','יתחיל לאחר שעה ביום'],a:1,e:'הסוללה הנטענת אוגרת אנרגיה לחודשים, ובחלק מהדגמים יש מצב חיסכון שעוצר את המחוגים עד שיחזור אור.'},
  {q:'מה ההבדל בין קינטי לאוטומטי?',o:['אין הבדל','בשניהם יש רוטור, אבל בקינטי הוא מייצר חשמל לשעון קוורץ','לקינטי אין רוטור','האוטומטי עובד עם סוללה'],a:1,e:'אותה תנועה של היד, אבל בקינטי היא נאגרת כחשמל, והגביש קובע את הקצב.'}],
 pass:4,
 gl:{springdrive:['ספרינג דרייב','Spring Drive','מנגנון של סייקו: קפיץ ראשי מספק את הכוח, וגביש קוורץ עם בלם מגנטי שולט בקצב. נמכר מאז 1999.'],
  glide:['גלגל גלישה','Glide wheel','הגלגל בסוף רכבת הגלגלים של ספרינג דרייב. הוא מסתובב ברציפות, מייצר חשמל ונבלם במגנט.'],
  sweep:['מחוג גולש','Sweeping seconds','מחוג שניות שזז ברצף, בלי צעדים שרואים בעין.'],
  solar:['שעון סולארי','Solar watch','שעון קוורץ שתא שמש מתחת לחוגה טוען לו סוללה נטענת.'],
  kinetic:['שעון קינטי','Kinetic watch','שעון קוורץ שבו רוטור מסובב גנרטור זעיר וטוען סוללה נטענת.'],
  hybrid:['מנגנון היברידי','Hybrid movement','מנגנון שמשלב חלקים מכניים וחשמליים.']},
 glossKeys:['hybrid','springdrive','glide','sweep','solar','kinetic']
});

/* ---------------- Lesson 5: smartwatch ---------------- */
XL.push({n:5,
 intro:`<p>שעון חכם הוא בעצם מחשב קטן על היד: <button class="t" data-k="soc">מעבד</button>, זיכרון, מסך, סוללה נטענת וקבוצה של <button class="t" data-k="sensor">חיישנים</button>. את השעה עצמה הוא לא צריך ״להמציא״: הוא מסתנכרן עם הטלפון או עם הרשת, ולכן הוא כמעט תמיד מדויק לשנייה. המחיר הוא סוללה שמחזיקה ימים במקום שנים.</p>`,
 simTitle:'מעבדת סוללה: כמה זמן השעון יחזיק?',
 simText:`<p>הדלק וכבה פונקציות, וראה איך הן משפיעות על זמן הסוללה. נסה לפחות שלוש. המספרים הם של שעון דוגמה, להמחשה.</p>`,
 simLabel:'ניסיתי את מעבדת הסוללה',
 sim(el,done){
  const F=[['aod','מסך שדולק תמיד',6,'המסך הוא הצרכן הגדול. כשהוא דולק כל הזמן הוא נשאר בבהירות נמוכה.'],['gps','GPS רציף (אימון)',25,'קליטת לוויינים דורשת המון אנרגיה.'],['hr','מדידת דופק רציפה',3,'נורות ירוקות מאירות את העור כמה פעמים בשנייה.'],['ntf','התראות מהטלפון',2,'החיבור לטלפון ב-Bluetooth חסכוני יחסית.'],['lte','סלולרי בלי טלפון',10,'גם בלי טלפון בסביבה השעון מחפש אנטנה.'],['bri','בהירות גבוהה',4,'בהירות גבוהה = יותר חשמל למסך.']];
  const on={hr:1,ntf:1}; const tried=new Set();
  el.innerHTML=`<div class="simgrid"><div class="stage" style="display:grid;place-items:center;min-height:300px">
   <svg viewBox="0 0 220 300" style="max-width:230px" aria-label="שעון חכם">
    <rect x="60" y="0" width="100" height="60" rx="10" fill="#2a2f37"/><rect x="60" y="240" width="100" height="60" rx="10" fill="#2a2f37"/>
    <rect x="30" y="45" width="160" height="200" rx="40" fill="#c9ced6"/><rect x="40" y="55" width="140" height="180" rx="32" fill="#050608"/>
    <rect x="190" y="100" width="10" height="34" rx="4" fill="#aab1bb"/>
    <text x="110" y="128" text-anchor="middle" font-size="40" font-weight="700" fill="#fff" id="s5t">10:09</text>
    <text x="110" y="168" text-anchor="middle" font-size="22" fill="#ff5c85" id="s5h">60 ש׳</text>
    <rect x="64" y="186" width="92" height="12" rx="6" fill="#2a2f37"/><rect x="64" y="186" width="92" height="12" rx="6" fill="#ff5c85" id="s5b"/>
   </svg></div>
   <div class="panel"><div class="big" id="s5big"></div><p class="gstat" id="s5why"></p><div class="seg" id="s5f" style="flex-direction:column;align-items:stretch"></div></div></div>`;
  function rd(){const use=2+F.reduce((a,f)=>a+(on[f[0]]?f[2]:0),0), h=Math.round(300/use);
   $('#s5big').textContent=h>=48?`כ-${Math.round(h/24)} ימים (${h} שעות)`:`כ-${h} שעות`;
   $('#s5h').textContent=h+' ש׳'; $('#s5b').setAttribute('width',Math.max(8,Math.min(92,h/150*92)).toFixed(0));
   $('#s5f').innerHTML=F.map(f=>`<button data-k="${f[0]}" class="${on[f[0]]?'on':''}" style="text-align:start">${on[f[0]]?'✓ ':''}${f[1]}</button>`).join('');}
  $('#s5f').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b)return; const k=b.dataset.k; on[k]=!on[k]; tried.add(k); const f=F.find(x=>x[0]==k); $('#s5why').textContent=f[3]; rd(); if(tried.size>=3)done();});
  rd();
  window.__loop(el,()=>{const d=new Date(); $('#s5t').textContent=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');});
 },
 extra:`<h2>מה יש בפנים</h2><div class="nums">
  <div><strong>מעבד</strong><span>מחשב שלם בשבב אחד, עם זיכרון ותקשורת אלחוטית.</span></div>
  <div><strong>חיישנים</strong><span>תאוצה, סיבוב, דופק אופטי, לוויינים, לחץ אוויר, מצפן, ובחלק מהשעונים גם אק״ג.</span></div>
  <div><strong>מסך</strong><span>לרוב <button class="t" data-k="oled">OLED</button>: כל נקודה מאירה בעצמה, ושחור לא צורך חשמל.</span></div>
  <div><strong>סוללה</strong><span>מיום וחצי ועד שבועות, תלוי במסך ובפונקציות.</span></div></div>`,
 gameTitle:'משחק התאמה: איזה חיישן עושה מה',gameLabel:'התאמתי את החיישנים',
 gameText:'כל פונקציה בשעון חכם נשענת על חיישן אחר. התאם ביניהם.',
 game:{type:'sort',how:'הקש על חיישן, ואז על הפונקציה שהוא מאפשר.',done:'מעכשיו תדע מה קורה בתוך השעון כשהוא סופר צעדים.',
  buckets:['ספירת צעדים','מדידת דופק','מפת מסלול ריצה','זיהוי הרמת יד וזיהוי נפילה','ספירת קומות שעלית','כיוון צפון'],
  items:[{t:'מד תאוצה',b:0,h:'מד תאוצה מרגיש כל טלטלה, כמו צעדים.'},{t:'חיישן דופק אופטי',b:1,h:'נורות ירוקות על העור מודדות את זרימת הדם.'},{t:'GPS',b:2},{t:'ג׳ירוסקופ',b:3,h:'ג׳ירוסקופ מרגיש סיבוב.'},{t:'ברומטר',b:4,h:'ברומטר מודד לחץ אוויר, שמשתנה עם הגובה.'},{t:'מגנטומטר',b:5}]},
 quiz:[
  {q:'למה שעון חכם כמעט תמיד מדויק לשנייה?',o:['יש בו גביש מיוחד','הוא מסתנכרן עם הטלפון או הרשת','יש בו גלגל איזון','הוא לא באמת מדויק'],a:1,e:'הוא מקבל את השעה מבחוץ שוב ושוב, ולכן הסטייה שלו מתאפסת.'},
  {q:'מה בדרך כלל צורך הכי הרבה סוללה?',o:['השעה','המסך ו-GPS','הרצועה','הכתר'],a:1,e:'מסך בהיר ו-GPS רציף הם הצרכנים הגדולים. לכן במצב אימון הסוללה נגמרת מהר.'},
  {q:'איך שעון חכם מודד דופק?',o:['עם מיקרופון','נורות ירוקות וחיישן אור שמודדים את זרימת הדם בעור','לפי הטמפרטורה','לפי מהירות ההליכה'],a:1,e:'דם בולע אור ירוק. כשהלב פועם כמות הדם משתנה, והחיישן רואה את זה.'},
  {q:'איזה חיישן סופר צעדים?',o:['מד תאוצה','ברומטר','מצפן','מיקרופון'],a:0,e:'מד התאוצה מרגיש את הטלטלה הקצבית של הליכה.'},
  {q:'מה החיסרון הגדול של שעון חכם לעומת שעון קוורץ?',o:['הוא פחות מדויק','צריך להטעין אותו כל יום או כמה ימים','אין לו מחוגים','הוא כבד'],a:1,e:'שעון קוורץ עובד שנים על סוללה אחת. שעון חכם צריך טעינה כל יום או כמה ימים.'}],
 pass:4,
 gl:{soc:['מעבד','Processor / SoC','השבב שמריץ את התוכנות של השעון. בשעון חכם הוא כולל גם זיכרון, גרפיקה ותקשורת בשבב אחד.'],
  sensor:['חיישן','Sensor','רכיב שמודד משהו בעולם: תנועה, אור, לחץ או מיקום, והופך אותו למספר.'],
  accel:['מד תאוצה','Accelerometer','חיישן שמרגיש תאוצה וטלטלות. משמש לספירת צעדים ולזיהוי תנועות.'],
  ppg:['חיישן דופק אופטי','Optical heart sensor, PPG','נורות וחיישן אור שמודדים שינויים בזרימת הדם מתחת לעור.'],
  oled:['OLED','Organic LED','מסך שבו כל נקודה מאירה בעצמה. שחור הוא נקודה כבויה, ולכן הוא חוסך חשמל.'],
  sync:['סנכרון','Sync','קבלת השעה המדויקת ממקור חיצוני, כמו הטלפון או לוויין.']},
 glossKeys:['soc','sensor','accel','ppg','oled','sync']
});

/* ---------------- Lesson 6: complications ---------------- */
XL.push({n:6,
 intro:`<p>כל פונקציה בשעון מעבר לשעה, לדקה ולשנייה נקראת <button class="t" data-k="complication">סיבוך</button>. הסיבוכים מתחילים מחלון תאריך פשוט ומגיעים עד שעונים עם מאות חלקים שמראים את מופע הירח או מצלצלים את השעה. בהדמיה למטה אפשר להדליק ולכבות סיבוכים על אותה חוגה, ולהפעיל <button class="t" data-k="chrono">כרונוגרף</button> אמיתי.</p>`,
 simTitle:'חוגה שאפשר להרכיב',
 simText:`<p>הדלק סיבוכים. בכרונוגרף: לחצן עליון מפעיל ועוצר, לחצן תחתון מאפס. הפעל, עצור ואפס פעם אחת כדי לסמן את השלב.</p>`,
 simLabel:'הפעלתי כרונוגרף',
 sim(el,done){
  const on={date:1,moon:1,chrono:1,gmt:0}; let run=false,el0=0,used={s:0,r:0},T=0,day=17,moon=0.55,off=-7;
  el.innerHTML=`<div class="simgrid"><div class="stage" style="display:grid;place-items:center">
   <svg viewBox="0 0 360 360" style="max-width:420px;width:100%" aria-label="חוגת שעון עם סיבוכים">
    <rect x="322" y="96" width="22" height="34" rx="6" fill="#aab1bb" id="c6p1" style="cursor:pointer"/><rect x="322" y="230" width="22" height="34" rx="6" fill="#aab1bb" id="c6p2" style="cursor:pointer"/><rect x="330" y="166" width="18" height="28" rx="5" fill="#c9ced6"/>
    <circle cx="180" cy="180" r="160" fill="#aab1bb"/><circle cx="180" cy="180" r="150" fill="#1a1d22"/><circle cx="180" cy="180" r="142" fill="#f4f5f7"/>
    <g id="c6ticks"></g>
    <g id="c6chr"><circle cx="180" cy="100" r="34" fill="#e3e6ea"/><text x="180" y="88" text-anchor="middle" font-size="11" fill="#5a6068">30</text><line id="c6m" x1="180" y1="100" x2="180" y2="72" stroke="#b3123f" stroke-width="2.5"/><circle cx="180" cy="100" r="3" fill="#b3123f"/></g>
    <g id="c6moon"><clipPath id="c6clip"><path d="M140 262 a40 40 0 0 1 80 0z"/></clipPath><path d="M140 262 a40 40 0 0 1 80 0z" fill="#1c46a3"/><g clip-path="url(#c6clip)"><circle id="c6mo" cx="180" cy="248" r="13" fill="#ffd84a"/></g><text x="180" y="276" text-anchor="middle" font-size="11" fill="#5a6068">מופע ירח</text></g>
    <g id="c6date"><rect x="266" y="166" width="40" height="28" rx="4" fill="#fff" stroke="#121417"/><text id="c6d" x="286" y="186" text-anchor="middle" font-size="16" font-weight="700" fill="#121417">17</text></g>
    <line id="c6h" x1="180" y1="196" x2="180" y2="105" stroke="#121417" stroke-width="7" stroke-linecap="round"/>
    <line id="c6mi" x1="180" y1="200" x2="180" y2="62" stroke="#121417" stroke-width="5" stroke-linecap="round"/>
    <g id="c6gmt"><line id="c6g" x1="180" y1="180" x2="180" y2="52" stroke="#1c46a3" stroke-width="3"/><path id="c6ga" d="M172 62 L180 44 L188 62Z" fill="#1c46a3"/></g>
    <line id="c6cs" x1="180" y1="210" x2="180" y2="44" stroke="#b3123f" stroke-width="2" stroke-linecap="round"/>
    <circle cx="180" cy="180" r="7" fill="#b3123f"/>
   </svg></div>
   <div class="panel">
    <b>סיבוכים</b><div class="seg" id="c6t"></div>
    <div class="row" style="margin-top:14px"><button class="btn ruby" id="c6s">הפעל / עצור</button><button class="btn ghost" id="c6r">אפס</button></div>
    <p class="big" id="c6read" style="margin:12px 0 0">0.0 שנ׳</p>
    <label for="c6days" style="display:grid;gap:2px;margin-top:14px">דלג ימים קדימה <span class="gstat">מזיז את התאריך ואת הירח</span><input type="range" id="c6days" min="0" max="59" value="0"></label>
    <label for="c6off" style="display:grid;gap:2px">אזור זמן שני (מחוג GMT) <span class="gstat" id="c6ov"></span><input type="range" id="c6off" min="-12" max="12" value="-7"></label>
    <p class="gstat" id="c6x"></p>
   </div></div>`;
  let tk=''; for(let i=0;i<12;i++){const a=i*30*Math.PI/180; tk+=`<rect x="177" y="42" width="6" height="18" fill="#121417" transform="rotate(${i*30} 180 180)"/>`;} $('#c6ticks').innerHTML=tk;
  const NAMES={date:'תאריך',moon:'מופע ירח',chrono:'כרונוגרף',gmt:'GMT'};
  const EX={date:'חלון תאריך: גלגל עם 31 מספרים שמתקדם פעם ביממה. בחודש של 30 יום מכוונים אותו ביד, אלא אם יש לוח שנה תמידי.',moon:'דיסק עם שני ירחים שמסתובב לאט ומראה איזה חלק מהירח מואר. מחזור הירח הוא כ-29.5 ימים.',chrono:'כרונוגרף: שעון עצר מובנה. מחוג השניות האדום מתחיל לזוז רק כשלוחצים, ומונה הדקות הקטן סופר דקות.',gmt:'מחוג רביעי שמסתובב פעם ב-24 שעות ומראה את השעה באזור זמן אחר. נולד לטייסים שחצו אזורי זמן.'};
  function tg(){$('#c6t').innerHTML=Object.keys(NAMES).map(k=>`<button data-k="${k}" class="${on[k]?'on':''}">${NAMES[k]}</button>`).join('');
   for(const k in NAMES){const g=$('#c6'+(k=='chrono'?'chr':k)); if(g)g.style.display=on[k]?'':'none';}
   $('#c6cs').style.display=on.chrono?'':'none'; $('#c6p1').style.display=$('#c6p2').style.display=on.chrono?'':'none';}
  $('#c6t').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b)return; on[b.dataset.k]=!on[b.dataset.k]; $('#c6x').textContent=EX[b.dataset.k]; tg();});
  const ss=()=>{if(!on.chrono){on.chrono=1;tg();} run=!run; used.s=1; $('#c6x').textContent=EX.chrono;};
  const rs=()=>{if(run)return; el0=0; if(used.s){used.r=1; done();}};
  $('#c6s').onclick=ss; $('#c6r').onclick=rs; $('#c6p1').addEventListener('click',ss); $('#c6p2').addEventListener('click',rs);
  $('#c6days').addEventListener('input',e=>{const d=+e.target.value; $('#c6d').textContent=((17+d-1)%31)+1; moon=(0.55+d/29.53)%1; if(!on.date&&!on.moon){on.date=on.moon=1;tg();}});
  const ov=()=>{off=+$('#c6off').value; $('#c6ov').textContent=`${off>=0?'+':''}${off} שעות מכאן`;};
  $('#c6off').addEventListener('input',()=>{ov(); if(!on.gmt){on.gmt=1;tg();} $('#c6x').textContent=EX.gmt;}); ov(); tg();
  window.__loop(el,dt=>{T+=dt; if(run)el0+=dt; const d=new Date(), h=d.getHours()%12+d.getMinutes()/60, m=d.getMinutes()+d.getSeconds()/60;
   rot($('#c6h'),h*30,180,180); rot($('#c6mi'),m*6,180,180);
   const hg=((d.getHours()+off+24)%24)+d.getMinutes()/60; rot($('#c6g'),hg*15,180,180); rot($('#c6ga'),hg*15,180,180);
   rot($('#c6cs'),(el0%60)*6,180,180); rot($('#c6m'),Math.floor(el0/60)%30*12,180,100);
   $('#c6mo').setAttribute('cx',(140+moon*80).toFixed(1));
   $('#c6read').textContent=el0<60?el0.toFixed(1)+' שנ׳':Math.floor(el0/60)+':'+String(Math.floor(el0%60)).padStart(2,'0');});
 },
 extra:`<h2>טורבילון: הסיבוך שמסתובב</h2>
 <div class="two"><div class="stage" style="display:grid;place-items:center"><svg viewBox="0 0 240 240" style="max-width:260px" aria-label="כלוב טורבילון מסתובב">
  <circle cx="120" cy="120" r="110" fill="#1f232a"/><g id="tb6" class="spin"><circle cx="120" cy="120" r="92" fill="none" stroke="#c9ced6" stroke-width="5"/><path d="M120 28V212M28 120H212" stroke="#c9ced6" stroke-width="5"/><circle cx="120" cy="120" r="54" fill="none" stroke="#d8ab52" stroke-width="5" id="tb6b" class="osc"/><path d="M120 66V174M66 120H174" stroke="#d8ab52" stroke-width="3" id="tb6c"/><circle cx="168" cy="88" r="14" fill="#9aa3ad"/></g><circle cx="120" cy="120" r="6" fill="#c0103c"/></svg></div>
 <div><p>כוח המשיכה מושך את גלגל האיזון קצת יותר לצד אחד, והשעון ממהר או מאחר לפי התנוחה שלו. אברהם-לואי ברגה רשם ב-1801 פטנט על <button class="t" data-k="tourbillon">טורבילון</button>: כל המילוט וגלגל האיזון יושבים בכלוב שמסתובב פעם בדקה, כך שהטעויות לכל כיוון מתקזזות.</p><p>בשעון יד, שזז כל הזמן, התועלת קטנה. היום הטורבילון הוא בעיקר הפגנה של אומנות, וגם אחד הסיבוכים היקרים לייצור.</p></div></div>`,
 gameTitle:'משחק התאמה: מה כל סיבוך עושה',gameLabel:'התאמתי סיבוכים',
 gameText:'התאם כל סיבוך לתפקיד שלו.',
 game:{type:'sort',how:'הקש על סיבוך, ואז על מה שהוא עושה.',done:'עכשיו כל חוגה מסובכת תיראה לך כמו לוח מחוונים מוכר.',
  buckets:['מודד זמן כמו שעון עצר','מראה שעה במקום אחר בעולם','יודע כמה ימים יש בכל חודש, כולל שנה מעוברת','מראה איזה חלק מהירח מואר','מצלצל את השעה בצלילים','מסובב את המילוט כדי לקזז כוח משיכה'],
  items:[{t:'כרונוגרף',b:0},{t:'GMT',b:1},{t:'לוח שנה תמידי',b:2,h:'״תמידי״ רומז שהוא לא צריך כיוון.'},{t:'מופע ירח',b:3},{t:'רפטיטור דקות',b:4,h:'רפטיטור = ״חוזר״, הוא חוזר על השעה בצלצולים.'},{t:'טורבילון',b:5}]},
 quiz:[
  {q:'מה זה סיבוך בשעון?',o:['תקלה','כל פונקציה מעבר לשעות, דקות ושניות','שעון שקשה לקרוא','שעון יקר'],a:1,e:'תאריך, כרונוגרף, מופע ירח ועוד: כל אלה סיבוכים.'},
  {q:'מה עושה כרונוגרף?',o:['מראה תאריך','מודד זמן כמו שעון עצר','מראה מופע ירח','מכוון את השעון לבד'],a:1,e:'כרונוגרף הוא שעון עצר מובנה, עם לחצן הפעלה ועצירה ולחצן איפוס.'},
  {q:'למי נולד מחוג ה-GMT?',o:['לצוללנים','לטייסים שחצו אזורי זמן','לרצים','לרופאים'],a:1,e:'מחוג 24 שעות נוסף אפשר לטייסים לראות במבט אחד גם את שעת הבית.'},
  {q:'מה המטרה המקורית של הטורבילון?',o:['יופי בלבד','לקזז את השפעת כוח המשיכה על גלגל האיזון','לשמור על עמידות במים','להאריך את רזרבת הכוח'],a:1,e:'הכלוב המסתובב ״ממצע״ את הטעויות של כל תנוחה. ברגה רשם עליו פטנט ב-1801.'},
  {q:'בשעון עם תאריך רגיל, מה צריך לעשות ב-1 במרץ אחרי פברואר של 28 ימים?',o:['כלום','לכוון את התאריך ביד','להחליף סוללה','לפרק את השעון'],a:1,e:'גלגל תאריך רגיל סופר עד 31. רק לוח שנה תמידי יודע לדלג על הימים החסרים.'}],
 pass:4,
 gl:{complication:['סיבוך','Complication','כל פונקציה בשעון מעבר לשעות, דקות ושניות.'],
  chrono:['כרונוגרף','Chronograph','שעון עצר מובנה בשעון, עם לחצנים להפעלה, עצירה ואיפוס. לא להתבלבל עם כרונומטר, שהוא שעון שעבר מבחן דיוק.'],
  gmt:['GMT','Greenwich Mean Time','מחוג נוסף שמסתובב פעם ב-24 שעות ומראה שעה באזור זמן שני.'],
  moonphase:['מופע ירח','Moon phase','דיסק מסתובב שמראה איזה חלק מהירח מואר הלילה.'],
  perpetual:['לוח שנה תמידי','Perpetual calendar','מנגנון שיודע כמה ימים יש בכל חודש, כולל שנים מעוברות, ולא צריך כיוון במשך עשרות שנים.'],
  tourbillon:['טורבילון','Tourbillon','כלוב מסתובב שבתוכו יושבים המילוט וגלגל האיזון, כדי לקזז את השפעת כוח המשיכה.'],
  repeater:['רפטיטור דקות','Minute repeater','סיבוך שמצלצל את השעה, הרבעים והדקות בלחיצה. מהסיבוכים הקשים ביותר לייצור.']},
 glossKeys:['complication','chrono','gmt','moonphase','perpetual','tourbillon','repeater']
});
})();
