/* Lessons 10-12: industry, icons, final project */
window.XL=window.XL||[];
(function(){
const $=s=>document.querySelector(s);

/* ---------------- Lesson 10: industry map ---------------- */
const GROUPS=[
 {n:'סווטש גרופ',c:'שווייץ, ביל',d:'הקבוצה שנולדה ממשבר הקוורץ. מחזיקה מותגים מכל רמות המחיר, וגם את ETA, שמייצרת מנגנונים לחלק גדול מהתעשייה.',b:['ברגה','בלנפאן','גלאשוטה אוריג׳ינל','הארי וינסטון','אומגה','לונג׳ין','ראדו','טיסו','המילטון','מידו','סרטינה','סווטש']},
 {n:'ריצ׳מונט',c:'שווייץ, ז׳נבה',d:'קבוצת יוקרה שמחזיקה בעיקר מותגים יוקרתיים של שעונים ותכשיטים.',b:['קרטייה','ואשרון קונסטנטין','יגר-לקולטר','א. לנגה אנד זונה','IWC','פנריי','פיאז׳ה','רוז׳ה דובואה','ואן קליף אנד ארפלס']},
 {n:'LVMH',c:'צרפת, פריז',d:'קבוצת האופנה הגדולה בעולם (לואי ויטון ועוד). בתחום השעונים היא מחזיקה כמה מותגים ספורטיביים ונועזים.',b:['טאג הויאר','הובלו','זניט','בולגרי']},
 {n:'משפחות וקרנות עצמאיות',c:'שווייץ',d:'כמה מהשמות הגדולים לא שייכים לאף קבוצה. רולקס שייכת לקרן פרטית, ופאטק פיליפ לאותה משפחה מאז 1932.',b:['רולקס','טיודור','פאטק פיליפ','אודמר פיגה','שופאר','ריצ׳ארד מיל']},
 {n:'יפן',c:'טוקיו',d:'שלוש חברות ענק שמייצרות כמעט הכול בעצמן, מהגביש ועד המחוג.',b:['סייקו וגרנד סייקו','סיטיזן','קסיו וג׳י-שוק']}];
XL.push({n:10,
 intro:`<p>רוב מותגי השעונים המוכרים לא עומדים לבד. הם שייכים לכמה קבוצות ענק, שמחזיקות מפעלים, מנגנונים וחנויות משותפים. מי שמכיר את המפה מבין למה למותגים שונים יש לפעמים מנגנונים דומים, ומה המשמעות של התווית <button class="t" data-k="swissmade">Swiss Made</button>. בשווייץ לבדה התעשייה מתרכזת בכמה עמקים: <button class="t" data-k="joux">עמק ז׳ו</button>, ז׳נבה וביל.</p>`,
 simTitle:'מי מחזיק את מי',
 simText:`<p>הקש על כל קבוצה כדי לראות את המותגים שלה. פתח את כולן.</p>`,
 simLabel:'פתחתי את כל הקבוצות',
 sim(el,done){
  const seen=new Set();
  el.innerHTML=`<div class="simgrid"><div class="seg" id="m10" style="flex-direction:column;align-items:stretch">${GROUPS.map((g,i)=>`<button data-i="${i}" style="text-align:start;min-height:56px"><b>${g.n}</b> · <span>${g.c}</span></button>`).join('')}</div>
   <div class="panel" id="m10p"><h3>בחר קבוצה</h3><p class="gstat">המותגים שלה יופיעו כאן.</p></div></div>`;
  $('#m10').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b)return; const g=GROUPS[+b.dataset.i]; seen.add(b.dataset.i);
   $('#m10').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==b));
   $('#m10p').innerHTML=`<h3>${g.n}</h3><p class="en">${g.c}</p><p>${g.d}</p><div class="chips">${g.b.map(x=>`<span>${x}</span>`).join('')}</div><p class="gstat" style="margin-top:12px">פתחת ${seen.size} מתוך ${GROUPS.length}</p>`;
   if(seen.size==GROUPS.length)done();});
 },
 extra:`<h2>איפה מייצרים שעונים</h2><div class="nums">
  <div><strong>שווייץ</strong><span>ז׳נבה, עמק ז׳ו וביל. רוב שעוני היוקרה בעולם, לפי ערך.</span></div>
  <div><strong>יפן</strong><span>סייקו, סיטיזן וקסיו: מהדיגיטלי הזול ועד גרנד סייקו בעבודת יד.</span></div>
  <div><strong>גרמניה</strong><span>העיירה גלאשוטה: א. לנגה אנד זונה, גלאשוטה אוריג׳ינל ונומוס.</span></div>
  <div><strong>ארה״ב וסין</strong><span>אפל וגרמין מובילות בשעונים חכמים, ורוב השעונים בעולם, לפי כמות, מיוצרים בסין.</span></div></div>
  <p style="margin-top:20px">שלושה מותגים מכונים <button class="t" data-k="trinity">״השילוש הקדוש״</button> של השעונאות: פאטק פיליפ, ואשרון קונסטנטין ואודמר פיגה.</p>`,
 gameTitle:'משחק מיון: לאיזו קבוצה המותג שייך',gameLabel:'מיינתי את המותגים',
 gameText:'מיין כל מותג לקבוצה שמחזיקה בו.',
 game:{type:'sort',how:'הקש על מותג, ואז על הקבוצה שלו.',done:'עכשיו המפה של התעשייה בראש שלך.',
  buckets:['סווטש גרופ','ריצ׳מונט','LVMH','עצמאיות'],
  items:[{t:'אומגה',b:0},{t:'לונג׳ין',b:0},{t:'טיסו',b:0},{t:'ברגה',b:0},{t:'קרטייה',b:1},{t:'IWC',b:1},{t:'יגר-לקולטר',b:1},{t:'ואשרון קונסטנטין',b:1},{t:'טאג הויאר',b:2},{t:'הובלו',b:2},{t:'זניט',b:2},{t:'רולקס',b:3},{t:'פאטק פיליפ',b:3},{t:'אודמר פיגה',b:3}]},
 quiz:[
  {q:'איזו קבוצה מחזיקה את אומגה?',o:['ריצ׳מונט','סווטש גרופ','LVMH','רולקס'],a:1,e:'אומגה היא אחד המותגים החשובים של סווטש גרופ.'},
  {q:'למי שייכת רולקס?',o:['ל-LVMH','לסווטש גרופ','לקרן פרטית שהקים מייסד החברה','לממשלת שווייץ'],a:2,e:'רולקס שייכת לקרן הנס וילסדורף, ואינה נסחרת בבורסה.'},
  {q:'אילו מותגים נקראים ״השילוש הקדוש״?',o:['רולקס, אומגה, טאג הויאר','פאטק פיליפ, ואשרון קונסטנטין, אודמר פיגה','סייקו, סיטיזן, קסיו','קרטייה, בולגרי, טיפאני'],a:1,e:'שלושה בתים ותיקים מאוד, שמייצרים כמעט הכול בעצמם ברמה הגבוהה ביותר.'},
  {q:'מה המשמעות של Swiss Made?',o:['כל חלק נעשה בשווייץ','המנגנון שווייצרי, השעון הורכב ונבדק בשווייץ, ולפחות 60% מעלות הייצור שם','השעון נמכר בשווייץ','רק המותג שווייצרי'],a:1,e:'החוק השווייצרי דורש מנגנון שווייצרי, הרכבה ובדיקה סופית בשווייץ, ולפחות 60% מעלות הייצור.'},
  {q:'באיזו עיירה גרמנית מתרכזים שעוני היוקרה הגרמניים?',o:['מינכן','גלאשוטה','ברלין','המבורג'],a:1,e:'גלאשוטה, ליד דרזדן, היא מרכז השעונאות של גרמניה מאז המאה ה-19.'}],
 pass:4,
 gl:{group:['קבוצת שעונים','Watch group','חברת ענק שמחזיקה כמה מותגים, עם מפעלים, מנגנונים והפצה משותפים.'],
  swissmade:['Swiss Made','Swiss Made','תווית שמותר לשים רק על שעון עם מנגנון שווייצרי, שהורכב ונבדק בשווייץ, ושלפחות 60% מעלות הייצור שלו נעשו שם.'],
  manufacture:['מנופקטורה','Manufacture','מותג שמייצר בעצמו את המנגנונים שלו, ולא קונה אותם מספק.'],
  joux:['עמק ז׳ו','Vallée de Joux','עמק בהרי היורה בשווייץ, שבו יושבים יגר-לקולטר, אודמר פיגה, בלנפאן ועוד. נחשב לערש השעונאות המסובכת.'],
  trinity:['השילוש הקדוש','Holy trinity','כינוי לשלושה בתי שעונים ותיקים ויוקרתיים במיוחד: פאטק פיליפ, ואשרון קונסטנטין ואודמר פיגה.']},
 glossKeys:['group','manufacture','swissmade','joux','trinity']
});

/* ---------------- Lesson 11: icons ---------------- */
const D={
 frame:(inner,strap='#2a2f37')=>`<rect x="70" y="0" width="60" height="44" rx="6" fill="${strap}"/><rect x="70" y="196" width="60" height="44" rx="6" fill="${strap}"/>${inner}`,
 ticks:(cx,cy,r,col='#eceef1')=>{let s='';for(let i=0;i<12;i++)s+=`<rect x="${cx-2}" y="${cy-r}" width="4" height="${i%3?8:14}" fill="${col}" transform="rotate(${i*30} ${cx} ${cy})"/>`;return s;},
 hands:(cx,cy,col='#eceef1')=>`<path d="M${cx} ${cy}L${cx-22} ${cy-30}" stroke="${col}" stroke-width="6" stroke-linecap="round"/><path d="M${cx} ${cy}L${cx+30} ${cy-38}" stroke="${col}" stroke-width="4" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="4" fill="${col}"/>`
};
const W11={
 sub:()=>D.frame(`<rect x="176" y="104" width="14" height="22" rx="3" fill="#c9ced6"/><circle cx="100" cy="120" r="80" fill="#c9ced6"/><circle cx="100" cy="120" r="72" fill="#1d1f24"/>${Array.from({length:60},(_,i)=>`<rect x="99" y="50" width="2" height="${i%5?4:8}" fill="#eceef1" transform="rotate(${i*6} 100 120)"/>`).join('')}<path d="M92 50h16l-8 12z" fill="#eceef1"/><circle cx="100" cy="120" r="56" fill="#0d0f12"/>${D.ticks(100,120,54)}<circle cx="80" cy="96" r="7" fill="none" stroke="#eceef1" stroke-width="3"/>${D.hands(100,120)}`,'#aab1bb'),
 speedy:()=>D.frame(`<rect x="178" y="92" width="10" height="14" rx="3" fill="#c9ced6"/><rect x="178" y="134" width="10" height="14" rx="3" fill="#c9ced6"/><circle cx="100" cy="120" r="80" fill="#c9ced6"/><circle cx="100" cy="120" r="74" fill="#111"/><text x="100" y="62" text-anchor="middle" fill="#eceef1" font-size="10" font-family="sans-serif">TACHYMETRE</text><circle cx="100" cy="120" r="60" fill="#18191c"/>${[[72,120],[128,120],[100,148]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="15" fill="#0d0e10" stroke="#555" /><path d="M${x} ${y}V${y-11}" stroke="#eceef1" stroke-width="2"/>`).join('')}${D.ticks(100,120,58)}${D.hands(100,120)}`,'#aab1bb'),
 royaloak:()=>`<rect x="40" y="0" width="120" height="240" rx="10" fill="#aab1bb"/>${Array.from({length:6},(_,i)=>`<line x1="40" y1="${12+i*7}" x2="160" y2="${12+i*7}" stroke="#8d949e"/><line x1="40" y1="${198+i*7}" x2="160" y2="${198+i*7}" stroke="#8d949e"/>`).join('')}<path d="M100 40 L157 63 L180 120 L157 177 L100 200 L43 177 L20 120 L43 63Z" fill="#c9ced6"/><path d="M100 54 L147 73 L166 120 L147 167 L100 186 L53 167 L34 120 L53 73Z" fill="#9aa3ad"/>${Array.from({length:8},(_,i)=>{const a=(i*45+22.5)*Math.PI/180;return `<polygon points="${[0,1,2,3,4,5].map(k=>{const b=k*Math.PI/3;return `${(100+60*Math.sin(a)+4*Math.cos(b)).toFixed(1)},${(120-60*Math.cos(a)+4*Math.sin(b)).toFixed(1)}`}).join(' ')}" fill="#e6e9ed"/>`;}).join('')}<circle cx="100" cy="120" r="52" fill="#20325f"/>${Array.from({length:10},(_,i)=>`<line x1="${52+i*10}" y1="70" x2="${52+i*10}" y2="170" stroke="#2b4180"/><line x1="50" y1="${72+i*10}" x2="150" y2="${72+i*10}" stroke="#2b4180"/>`).join('')}<circle cx="100" cy="120" r="52" fill="none" stroke="#c9ced6" stroke-width="2"/>${D.hands(100,120)}`,
 nautilus:()=>`<rect x="48" y="0" width="104" height="240" rx="10" fill="#aab1bb"/><path d="M60 50 Q100 38 140 50 Q172 62 176 120 Q172 178 140 190 Q100 202 60 190 Q28 178 24 120 Q28 62 60 50Z" fill="#c9ced6"/><rect x="12" y="104" width="20" height="32" rx="6" fill="#c9ced6"/><rect x="168" y="104" width="20" height="32" rx="6" fill="#c9ced6"/><path d="M66 64 Q100 54 134 64 Q160 74 162 120 Q160 166 134 176 Q100 186 66 176 Q40 166 38 120 Q40 74 66 64Z" fill="#26405f"/>${Array.from({length:12},(_,i)=>`<line x1="46" y1="${70+i*9}" x2="154" y2="${70+i*9}" stroke="#1d3350" stroke-width="3"/>`).join('')}${D.hands(100,120)}`,
 santos:()=>D.frame(`<rect x="26" y="46" width="148" height="148" rx="22" fill="#d8b46a"/><rect x="40" y="60" width="120" height="120" rx="14" fill="#c9ced6"/>${[[50,70],[100,64],[150,70],[156,120],[150,170],[100,176],[50,170],[44,120]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#8a6a2a"/>`).join('')}<rect x="56" y="76" width="88" height="88" rx="8" fill="#f4f1e8"/>${['XII','III','VI','IX'].map((t,i)=>`<text x="${[100,134,100,66][i]}" y="${[94,124,158,124][i]}" text-anchor="middle" font-size="12" fill="#121417" font-family="serif">${t}</text>`).join('')}${D.hands(100,120,'#1c46a3')}`,'#6b4a33'),
 tank:()=>D.frame(`<rect x="44" y="34" width="112" height="172" rx="8" fill="#d8b46a"/><rect x="60" y="34" width="80" height="172" fill="#f4f1e8"/><rect x="60" y="34" width="80" height="172" fill="none" stroke="#121417" stroke-width="1"/>${['XII','III','VI','IX'].map((t,i)=>`<text x="${[100,128,100,72][i]}" y="${[56,124,196,124][i]}" text-anchor="middle" font-size="13" fill="#121417" font-family="serif">${t}</text>`).join('')}<circle cx="162" cy="120" r="7" fill="#1c46a3"/>${D.hands(100,120,'#1c46a3')}`,'#1a1a1a'),
 reverso:()=>D.frame(`<rect x="40" y="40" width="120" height="160" rx="6" fill="#c9ced6"/>${[0,1,2].map(i=>`<line x1="48" y1="${48+i*6}" x2="152" y2="${48+i*6}" stroke="#8d949e" stroke-width="2"/><line x1="48" y1="${180+i*6}" x2="152" y2="${180+i*6}" stroke="#8d949e" stroke-width="2"/>`).join('')}<rect x="54" y="68" width="92" height="104" fill="#f4f5f7"/>${D.ticks(100,120,48,'#121417')}${D.hands(100,120,'#121417')}`,'#3a2418'),
 apple:()=>D.frame(`<rect x="36" y="38" width="128" height="164" rx="38" fill="#2a2f37"/><rect x="44" y="46" width="112" height="148" rx="32" fill="#000"/><rect x="164" y="88" width="10" height="26" rx="4" fill="#3a3f47"/><rect x="164" y="132" width="6" height="34" rx="3" fill="#3a3f47"/><text x="100" y="128" text-anchor="middle" font-size="34" font-weight="700" fill="#fff" font-family="sans-serif">10:09</text><circle cx="72" cy="160" r="9" fill="none" stroke="#ff5c85" stroke-width="3"/><circle cx="100" cy="160" r="9" fill="none" stroke="#7cd34a" stroke-width="3"/><circle cx="128" cy="160" r="9" fill="none" stroke="#38bdf8" stroke-width="3"/>`,'#ff6b3d'),
 f91:()=>D.frame(`<rect x="30" y="50" width="140" height="140" rx="16" fill="#222"/><rect x="46" y="70" width="108" height="20" fill="#333"/><text x="100" y="84" text-anchor="middle" font-size="9" fill="#ccc" font-family="sans-serif">LIGHT · ALARM CHRONOGRAPH</text><rect x="50" y="98" width="100" height="56" fill="#9aa58a"/><text x="100" y="140" text-anchor="middle" font-size="30" fill="#222" font-family="monospace">10:09</text><text x="100" y="176" text-anchor="middle" font-size="9" fill="#c0103c" font-family="sans-serif">WATER WR RESIST</text>`,'#1b1b1b')};
const ICONS11=[
 {k:'sub',n:'רולקס סאבמרינר',c:'בזל מסתובב עם משולש, מחוג שעות עם עיגול בקצה',f:'1953. שעון צלילה עמיד עד 100 מטר בגרסה הראשונה, ומאז אחד השעונים המחוקים ביותר בעולם.'},
 {k:'speedy',n:'אומגה ספידמאסטר',c:'כרונוגרף שחור עם שלוש חוגות קטנות וסולם טכימטר על הבזל',f:'1957. נבחר על ידי נאס״א, והיה על פרק היד של אסטרונאוטים על הירח ב-1969. מכונה ״שעון הירח״.'},
 {k:'royaloak',n:'אודמר פיגה רויאל אוק',c:'בזל מתומן עם 8 ברגים משושים וצמיד משולב',f:'1972. עיצוב של ג׳רלד ג׳נטה: שעון פלדה שנמכר במחיר של זהב. הוא המציא את ״שעון הספורט היוקרתי״.'},
 {k:'nautilus',n:'פאטק פיליפ נאוטילוס',c:'צורה של אשנב ספינה עם ״אוזניים״ בצדדים וחוגה עם פסים אופקיים',f:'1976. גם הוא של ג׳רלד ג׳נטה. אחד השעונים המבוקשים בעולם, עם רשימות המתנה של שנים.'},
 {k:'santos',n:'קרטייה סנטוס',c:'קופסה מרובעת עם ברגים גלויים על הבזל',f:'1904. עוצב לטייס אלברטו סנטוס-דומון, ונחשב לאחד משעוני היד הראשונים לגברים.'},
 {k:'tank',n:'קרטייה טנק',c:'מלבן עם פסים אנכיים בצדדים, ספרות רומיות וכתר כחול',f:'1917. לפי המסורת, לואי קרטייה קיבל השראה מטנקים במלחמת העולם הראשונה, במבט מלמעלה.'},
 {k:'reverso',n:'יגר-לקולטר רברסו',c:'מלבן ארט דקו עם פסים אופקיים למעלה ולמטה',f:'1931. הקופסה מסתובבת והופכת, כדי שהזכוכית לא תישבר במשחק פולו.'},
 {k:'apple',n:'אפל ווטש',c:'מסך מלבני מעוגל, כתר דיגיטלי וכפתור צד',f:'2015. השעון הנמכר בעולם, וגם כלי בריאות על היד.'},
 {k:'f91',n:'קסיו F-91W',c:'שעון דיגיטלי פלסטיק פשוט עם צג אפור-ירקרק',f:'1989. זול, קל וכמעט בלתי ניתן להריסה. נמכר עד היום במיליונים.'}];
XL.push({n:11,
 intro:`<p>יש שעונים שמזהים ממרחק של מטר, בלי לקרוא את הלוגו. הם הפכו לאייקונים כי פתרו בעיה אמיתית, כמו צלילה או טיסה לחלל, או כי שינו את כללי העיצוב. בשיעור הזה תלמד לזהות אותם לפי ה<button class="t" data-k="bezel">בזל</button>, צורת הקופסה ופרטי החוגה. הציורים פשוטים ונועדו להדגיש את הסימנים המזהים.</p>`,
 simTitle:'משחק זיהוי: איזה שעון זה?',
 simText:`<p>הסתכל על הציור ועל הרמז, ובחר את הדגם. 6 תשובות נכונות מסמנות את השלב.</p>`,
 simLabel:'זיהיתי 6 אייקונים',
 sim(el,done){
  let order=[],i=0,ok=0,ans=false;
  const shuf=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  el.innerHTML=`<div class="simgrid"><div class="stage" style="display:grid;place-items:center;min-height:300px"><svg viewBox="0 0 200 240" style="max-width:240px;width:100%" id="i11" aria-label="ציור של שעון"></svg></div>
   <div class="panel"><p class="gstat" id="i11n"></p><p class="qq" id="i11c"></p><div class="opts" id="i11o"></div><div id="i11f"></div></div></div>`;
  function start(){order=shuf(ICONS11.map((_,j)=>j)); i=0; ok=0; rd();}
  function rd(){
   if(i>=order.length){$('#i11n').textContent=''; $('#i11c').textContent=`זיהית ${ok} מתוך ${order.length}.`; $('#i11o').innerHTML=''; $('#i11f').innerHTML='<button class="btn i11again">שחק שוב</button>'; if(ok>=6)done(); return;}
   const it=ICONS11[order[i]]; ans=false;
   $('#i11').innerHTML=W11[it.k]();
   $('#i11n').textContent=`שעון ${i+1} מתוך ${order.length} · נכונות: ${ok}`;
   $('#i11c').textContent='רמז: '+it.c;
   const opts=shuf([order[i],...shuf(ICONS11.map((_,j)=>j).filter(j=>j!=order[i])).slice(0,3)]);
   $('#i11o').innerHTML=opts.map(j=>`<button data-j="${j}">${ICONS11[j].n}</button>`).join(''); $('#i11f').innerHTML='';}
  el.addEventListener('click',e=>{
   if(e.target.closest('.i11again')){start();return;}
   if(e.target.closest('.i11next')){i++;rd();return;}
   const b=e.target.closest('#i11o button'); if(!b||ans)return; ans=true;
   const it=ICONS11[order[i]], good=+b.dataset.j==order[i]; if(good){ok++; if(ok>=6)done();}
   el.querySelectorAll('#i11o button').forEach(x=>{if(+x.dataset.j==order[i])x.classList.add('right'); else if(x==b)x.classList.add('wrong');});
   $('#i11f').innerHTML=`<div class="expl"><b>${good?'נכון!':'זה '+it.n+'.'}</b> ${it.f}</div><button class="btn i11next">${i==order.length-1?'לתוצאה':'לשעון הבא'}</button>`;});
  start();
 },
 gameTitle:'משחק התאמה: לכל אייקון הסיפור שלו',gameLabel:'התאמתי סיפורים',
 gameText:'התאם כל דגם לסיפור שהפך אותו למפורסם.',
 game:{type:'sort',how:'הקש על דגם, ואז על הסיפור שלו.',done:'עכשיו אתה יכול לספר את הסיפור מאחורי כל אחד.',
  buckets:['היה על הירח ב-1969','נבנה לצוללנים ב-1953','שעון פלדה במחיר של זהב, 1972','מסתובב כדי להגן על הזכוכית בפולו','עוצב לטייס ב-1904','נולד בהשראת טנקים, 1917'],
  items:[{t:'ספידמאסטר',b:0},{t:'סאבמרינר',b:1},{t:'רויאל אוק',b:2},{t:'רברסו',b:3},{t:'סנטוס',b:4},{t:'טנק',b:5}]},
 quiz:[
  {q:'איזה שעון מכונה ״שעון הירח״?',o:['רולקס סאבמרינר','אומגה ספידמאסטר','קרטייה טנק','אפל ווטש'],a:1,e:'הספידמאסטר עבר את המבחנים של נאס״א והיה על הירח ב-1969.'},
  {q:'מי עיצב גם את הרויאל אוק וגם את הנאוטילוס?',o:['ג׳רלד ג׳נטה','לואי קרטייה','ג׳ון הריסון','ג׳וני אייב'],a:0,e:'ג׳רלד ג׳נטה עיצב את שניהם, ב-1972 וב-1976. שניהם עם צמיד פלדה משולב.'},
  {q:'למה לרברסו יש קופסה שמסתובבת?',o:['כדי להראות שתי שעות','כדי להגן על הזכוכית במשחק פולו','כדי לחסוך מקום','בגלל תקלה בייצור'],a:1,e:'שחקני פולו שברו את הזכוכיות של השעונים, אז הקופסה הפכה לצד המתכת.'},
  {q:'מה מזהה שעון צלילה כמו הסאבמרינר?',o:['קופסה מרובעת','בזל מסתובב עם סימון בשעה 12','מסך דיגיטלי','ספרות רומיות'],a:1,e:'הצוללן מסובב את הבזל לתחילת הצלילה, ורואה כמה דקות עברו. הוא מסתובב רק לכיוון אחד, ליתר ביטחון.'},
  {q:'איזה מהשעונים האלה הוא שעון קוורץ דיגיטלי?',o:['רויאל אוק','נאוטילוס','קסיו F-91W','טנק'],a:2,e:'ה-F-91W משנת 1989 הוא שעון דיגיטלי זול ואמין, ואחד השעונים הנמכרים בהיסטוריה.'}],
 pass:4,
 gl:{bezel:['בזל','Bezel','הטבעת שמקיפה את הזכוכית. בשעוני צלילה היא מסתובבת ומודדת זמן צלילה.'],
  tachy:['טכימטר','Tachymeter','סולם על הבזל של כרונוגרף שממיר זמן למהירות: מודדים כמה שניות לוקח לעבור קילומטר, וקוראים את המהירות.'],
  integrated:['צמיד משולב','Integrated bracelet','צמיד שממשיך ישר מהקופסה, בלי ״רגליים״ גלויות. סימן ההיכר של שעוני הספורט היוקרתיים של שנות ה-70.'],
  diver:['שעון צלילה','Dive watch','שעון עמיד במים, עם בזל חד-כיווני וסימונים שזוהרים בחושך.'],
  artdeco:['ארט דקו','Art Deco','סגנון עיצוב של שנות ה-20 וה-30: קווים ישרים, צורות גאומטריות וסימטריה.']},
 glossKeys:['bezel','diver','tachy','integrated','artdeco']
});

/* ---------------- Lesson 12: final project ---------------- */
XL.push({n:12,
 intro:`<p>הגיע הזמן להשתמש בכל מה שלמדת. תכנן שעון משלך: בחר מנגנון, סגנון, חומר, גודל וסיבוכים, ושלח אותו ל״מבקר״. המבקר יבדוק אם הבחירות מתאימות זו לזו, יסביר למה, ויציע שיפורים. אין תשובה אחת נכונה, אבל יש בחירות שלא מסתדרות, כמו <button class="t" data-k="tourbillon">טורבילון</button> בשעון קוורץ.</p>`,
 simTitle:'סדנת העיצוב',simDark:true,
 simText:`<p>כל שינוי מתעדכן בציור. כשתסיים, לחץ ״שלח למבקר״.</p>`,
 simLabel:'שלחתי שעון למבקר',
 sim(el,done,st){
  const O={mv:[['manual','ידני'],['auto','אוטומטי'],['quartz','קוורץ'],['sd','ספרינג דרייב'],['smart','חכם']],sty:[['dive','צלילה'],['pilot','טייס'],['dress','אלגנטי'],['sport','יומיומי']],mat:[['steel','פלדה'],['ti','טיטניום'],['gold','זהב'],['cer','קרמיקה']],col:[['#121417','שחור'],['#f4f5f7','לבן'],['#1c46a3','כחול'],['#2f6b3a','ירוק'],['#e9d8b4','שמפניה']]};
  const CX={date:'תאריך',chrono:'כרונוגרף',gmt:'GMT',moon:'מופע ירח',tb:'טורבילון'};
  const d=Object.assign({mv:'auto',sty:'dive',mat:'steel',col:'#121417',mm:41,cx:{date:1},name:''},(st().design||{}));
  const seg=(k)=>`<div class="seg" data-g="${k}">${O[k].map(([v,t])=>`<button data-v="${v}" class="${d[k]==v?'on':''}">${t}</button>`).join('')}</div>`;
  el.innerHTML=`<div class="simgrid"><div class="stage" style="display:grid;place-items:center"><svg viewBox="0 0 240 300" style="max-width:320px;width:100%" id="w12" aria-label="השעון שתכננת"></svg><p id="w12n" style="font:400 22px 'Suez One',serif;margin:6px 0 0;color:#fff"></p></div>
   <div class="card2" style="display:grid;gap:12px">
    <label for="w12name" style="display:grid;gap:4px;font-weight:500">שם לשעון<input id="w12name" maxlength="30" placeholder="למשל: הצוללן מהכרמל" style="min-height:44px;border-radius:10px;border:1.5px solid #3a3f47;background:#15181d;color:#eceef1;padding:8px 12px"></label>
    <div><b>מנגנון</b>${seg('mv')}</div><div><b>סגנון</b>${seg('sty')}</div><div><b>חומר</b>${seg('mat')}</div>
    <div><b>צבע חוגה</b>${seg('col')}</div>
    <label for="w12mm" style="display:grid;gap:2px">קוטר <span id="w12mmv" style="color:#aeb5be"></span><input type="range" id="w12mm" min="34" max="46" value="${d.mm}"></label>
    <div><b>סיבוכים</b><div class="seg" id="w12cx">${Object.entries(CX).map(([k,t])=>`<button data-k="${k}" class="${d.cx[k]?'on':''}">${t}</button>`).join('')}</div></div>
    <button class="btn ruby" id="w12go">שלח למבקר</button>
   </div></div><div id="w12crit" class="card2" style="margin-top:20px" hidden></div>`;
  $('#w12name').value=d.name;
  const MAT={steel:['#c9ced6','#8d949e'],ti:['#8f949a','#5d6268'],gold:['#e0b85c','#a07a2a'],cer:['#2a2d33','#111214']};
  function draw(){
   const r=40+(d.mm-34)*2.6, cx=120, cy=150, [c1,c2]=MAT[d.mat], light=d.col=='#f4f5f7'||d.col=='#e9d8b4', ink=light?'#121417':'#eceef1';
   let s=`<rect x="${cx-34}" y="0" width="68" height="300" rx="10" fill="${d.sty=='dress'?'#3a2418':d.sty=='dive'?'#1d1f24':'#4a3324'}"/>`;
   if(d.mv=='smart'){s+=`<rect x="${cx-r}" y="${cy-r*1.2}" width="${2*r}" height="${2.4*r}" rx="${r*.45}" fill="${c1}"/><rect x="${cx-r+7}" y="${cy-r*1.2+7}" width="${2*r-14}" height="${2.4*r-14}" rx="${r*.38}" fill="#000"/><text x="${cx}" y="${cy+12}" text-anchor="middle" font-size="${r*.55}" font-weight="700" fill="#fff" font-family="sans-serif">10:09</text><rect x="${cx+r}" y="${cy-20}" width="8" height="22" rx="3" fill="${c2}"/>`;}
   else{
    s+=`<rect x="${cx+r}" y="${cy-9}" width="12" height="18" rx="3" fill="${c2}"/>`;
    if(d.cx.chrono)s+=`<rect x="${cx+r*.78}" y="${cy-r*.75}" width="10" height="12" rx="3" fill="${c2}" transform="rotate(35 ${cx+r*.78} ${cy-r*.75})"/><rect x="${cx+r*.86}" y="${cy+r*.62}" width="10" height="12" rx="3" fill="${c2}" transform="rotate(-35 ${cx+r*.86} ${cy+r*.62})"/>`;
    s+=`<circle cx="${cx}" cy="${cy}" r="${r+8}" fill="${c1}"/>`;
    if(d.sty=='dive'){s+=`<circle cx="${cx}" cy="${cy}" r="${r+3}" fill="#111"/>`; for(let i=0;i<12;i++)s+=`<rect x="${cx-1.5}" y="${cy-r-1}" width="3" height="6" fill="#eceef1" transform="rotate(${i*30} ${cx} ${cy})"/>`; s+=`<path d="M${cx-6} ${cy-r-2}h12l-6 9z" fill="#eceef1"/>`;}
    s+=`<circle cx="${cx}" cy="${cy}" r="${r-4}" fill="${d.col}"/>`;
    if(d.sty=='pilot'){[12,3,6,9].forEach((n,i)=>{const a=i*Math.PI/2; s+=`<text x="${(cx+(r-18)*Math.sin(a)).toFixed(1)}" y="${(cy-(r-18)*Math.cos(a)+6).toFixed(1)}" text-anchor="middle" font-size="${r*.28}" font-weight="700" fill="${ink}" font-family="sans-serif">${n}</text>`;});}
    else if(d.sty=='dress'){['XII','III','VI','IX'].forEach((n,i)=>{const a=i*Math.PI/2; s+=`<text x="${(cx+(r-18)*Math.sin(a)).toFixed(1)}" y="${(cy-(r-18)*Math.cos(a)+5).toFixed(1)}" text-anchor="middle" font-size="${r*.2}" fill="${ink}" font-family="serif">${n}</text>`;});}
    else for(let i=0;i<12;i++)s+=`<rect x="${cx-2}" y="${cy-r+6}" width="4" height="${i%3?7:12}" fill="${ink}" transform="rotate(${i*30} ${cx} ${cy})"/>`;
    if(d.cx.chrono)[[-.42,0],[.42,0]].forEach(([dx])=>{s+=`<circle cx="${cx+dx*r}" cy="${cy+r*.08}" r="${r*.2}" fill="none" stroke="${ink}" stroke-width="1.5"/>`;});
    if(d.cx.moon)s+=`<path d="M${cx-r*.25} ${cy+r*.55} a${r*.25} ${r*.25} 0 0 1 ${r*.5} 0z" fill="#1c46a3"/><circle cx="${cx+r*.06}" cy="${cy+r*.46}" r="${r*.07}" fill="#ffd84a"/>`;
    if(d.cx.tb)s+=`<circle cx="${cx}" cy="${cy+r*.5}" r="${r*.22}" fill="#0d0e10"/><circle cx="${cx}" cy="${cy+r*.5}" r="${r*.16}" fill="none" stroke="#d8ab52" stroke-width="2"/>`;
    if(d.cx.date)s+=`<rect x="${cx+r*.45}" y="${cy-8}" width="${r*.3}" height="16" fill="#fff" stroke="${ink}"/><text x="${cx+r*.6}" y="${cy+5}" text-anchor="middle" font-size="11" fill="#121417">18</text>`;
    s+=`<path d="M${cx} ${cy}L${cx-r*.32} ${cy-r*.42}" stroke="${ink}" stroke-width="5" stroke-linecap="round"/><path d="M${cx} ${cy}L${cx+r*.48} ${cy-r*.6}" stroke="${ink}" stroke-width="3.5" stroke-linecap="round"/>`;
    if(d.cx.gmt)s+=`<path d="M${cx} ${cy}L${cx-r*.7} ${cy+r*.35}" stroke="#ff5c85" stroke-width="2"/><path d="M${cx-r*.7-5} ${cy+r*.35-2}l8 -4 l-1 8z" fill="#ff5c85"/>`;
    if(d.cx.chrono)s+=`<path d="M${cx} ${cy+r*.2}L${cx} ${cy-r*.85}" stroke="#ff5c85" stroke-width="1.5"/>`;
    s+=`<circle cx="${cx}" cy="${cy}" r="4" fill="${ink}"/>`;}
   $('#w12').innerHTML=s; $('#w12mmv').textContent=d.mm+' מ״מ'; $('#w12n').textContent=d.name||'';
   const o=st(); o.design={...d,cx:{...d.cx}}; try{localStorage.setItem('watchcourse-v1',JSON.stringify(window.__S()))}catch(e){}
  }
  el.querySelectorAll('.seg[data-g]').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button'); if(!b)return; d[g.dataset.g]=b.dataset.v; g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==b)); draw();}));
  $('#w12cx').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b)return; const k=b.dataset.k; d.cx[k]=!d.cx[k]; b.classList.toggle('on',!!d.cx[k]); draw();});
  $('#w12mm').addEventListener('input',e=>{d.mm=+e.target.value; draw();});
  $('#w12name').addEventListener('input',e=>{d.name=e.target.value; draw();});
  $('#w12go').onclick=()=>{
   const good=[],bad=[],tip=[]; const mech=['manual','auto','sd'].includes(d.mv), n=Object.values(d.cx).filter(Boolean).length;
   if(d.cx.tb&&!['manual','auto'].includes(d.mv))bad.push('טורבילון מסובב גלגל איזון ומילוט, ולכן הוא קיים רק בשעון מכני. בקוורץ, בספרינג דרייב או בשעון חכם אין לו מה לסובב.');
   if(d.mv=='smart'&&n)tip.push('בשעון חכם כל ״סיבוך״ הוא בעצם אפליקציה על המסך. אפשר לוותר על הבחירות האלה ולקבל את כולן בחינם.');
   if(d.sty=='dive'){good.push('לשעון צלילה הוספנו בזל מסתובב עם משולש בשעה 12, כמו שצריך.'); if(d.mat=='gold')tip.push('זהב בשעון צלילה הוא הצהרה של יוקרה. לצלילה אמיתית פלדה או טיטניום עמידים וקלים יותר.'); if(d.mm<38)tip.push('שעוני צלילה נוטים להיות גדולים (40 מ״מ ומעלה), כדי שיהיה קל לקרוא אותם מתחת למים.'); if(d.mat=='ti')good.push('טיטניום: קל, חזק ולא מחליד במי ים. בחירה מצוינת לצלילה.'); if(d.cx.chrono)tip.push('כרונוגרף בשעון צלילה אפשרי, אבל אסור ללחוץ על הלחצנים מתחת למים.');}
   if(d.sty=='dress'){if(d.mm>40)tip.push('שעון אלגנטי קלאסי קטן ודק, בדרך כלל 34 עד 39 מ״מ, כדי שייכנס מתחת לשרוול.'); if(d.cx.chrono||d.cx.gmt)tip.push('בשעון אלגנטי פחות זה יותר. כרונוגרף או GMT מעבים את השעון ומעמיסים על החוגה.'); if(d.mv=='manual')good.push('מנגנון ידני מאפשר לשעון אלגנטי להיות דק במיוחד, כי אין רוטור.'); if(d.cx.moon)good.push('מופע ירח הוא סיבוך קלאסי לשעון אלגנטי.');}
   if(d.sty=='pilot'){if(d.cx.gmt)good.push('GMT ושעון טייס: התאמה קלאסית, בדיוק בשביל זה הוא נולד.'); if(d.mm<39)tip.push('שעוני טייס נוטים להיות גדולים וקריאים, עם ספרות ברורות.'); if(d.cx.chrono)good.push('כרונוגרף שימושי לתזמון שלבי טיסה.');}
   if(d.sty=='sport'&&['auto','quartz'].includes(d.mv))good.push('לשעון יומיומי, אוטומטי או קוורץ הם הבחירות הנוחות ביותר: אין צורך לזכור למתוח.');
   if(d.mat=='cer')tip.push('קרמיקה כמעט לא נשרטת, אבל עלולה להיסדק אם השעון נופל על רצפה קשה.');
   if(d.mat=='gold')tip.push('זהב כבד בערך פי שניים מפלדה, ומקפיץ את המחיר.');
   if(d.mv=='sd')good.push('ספרינג דרייב: מחוג שניות שגולש ודיוק של קוורץ, בלי סוללה. רק סייקו מייצרת אותו.');
   if(d.mv=='manual'&&d.cx.tb)good.push('טורבילון במנגנון ידני: אפשר לראות את כל היופי דרך גב שקוף, בלי רוטור שמסתיר.');
   if(d.cx.date&&d.cx.moon&&mech)good.push('תאריך ומופע ירח ביחד: צעד ראשון בדרך ללוח שנה מלא.');
   const th={manual:3,auto:4.5,quartz:2.5,sd:5,smart:9}[d.mv]+(d.cx.chrono?2.2:0)+(d.cx.tb?1.5:0)+(d.cx.moon?.6:0)+(d.cx.gmt?.6:0)+5.5;
   let tier=d.mv=='quartz'?0:d.mv=='smart'?1:d.mv=='sd'?2:1; if(d.cx.chrono)tier++; if(d.mat=='gold')tier+=2; if(d.mat=='cer'||d.mat=='ti')tier++; if(d.cx.tb)tier=Math.max(tier+2,4);
   const TIER=['נגיש','בינוני','גבוה','יוקרה','יוקרה עליונה'][Math.min(4,tier)];
   const score=Math.max(1,Math.min(10,6+good.length-2*bad.length-Math.floor(tip.length/2)));
   const li=(a,c)=>a.map(x=>`<li style="margin:6px 0">${x}</li>`).join('');
   const cr=$('#w12crit'); cr.hidden=false;
   cr.innerHTML=`<h3>ביקורת על ״${(d.name||'השעון שלך').replace(/[&<>"']/g,'')}״</h3><p class="big" style="margin:4px 0 10px">${score} מתוך 10</p>
    <p style="color:#aeb5be">עובי משוער: כ-${th.toFixed(1)} מ״מ · רמת מחיר משוערת: ${TIER}</p>
    ${good.length?`<b>מה עובד</b><ul>${li(good)}</ul>`:''}${bad.length?`<b style="color:#ff8fab">מה לא מסתדר</b><ul>${li(bad)}</ul>`:''}${tip.length?`<b>הצעות</b><ul>${li(tip)}</ul>`:''}
    ${!good.length&&!bad.length&&!tip.length?'<p>שילוב נקי ומאוזן. אין לי מה להוסיף.</p>':''}`;
   cr.scrollIntoView({behavior:'smooth',block:'nearest'}); done();};
  draw();
 },
 gameTitle:'משחק התאמה: השעון הנכון לכל אדם',gameLabel:'התאמתי שעונים לאנשים',
 gameText:'לכל אחד מהאנשים האלה, איזה שעון הכי מתאים?',
 game:{type:'sort',how:'הקש על אדם, ואז על השעון שמתאים לו.',done:'זה בדיוק מה שמוכר טוב בחנות שעונים עושה.',
  buckets:['שעון צלילה אוטומטי עם בזל מסתובב','שעון חכם עם GPS ודופק','שעון GMT','קוורץ פשוט ואמין','מכני ידני עם גב שקוף','ספרינג דרייב'],
  items:[{t:'צוללנית שיוצאת לים כל שבוע',b:0},{t:'רץ מרתונים שעוקב אחרי האימונים',b:1},{t:'דיילת שעוברת אזורי זמן',b:2},{t:'סטודנט שרוצה שעון זול שלא צריך לטפל בו',b:3},{t:'אספן שאוהב לראות את המנגנון עובד',b:4},{t:'מהנדסת שרוצה דיוק של קוורץ בלי סוללה',b:5,h:'מי משלב קפיץ עם דיוק של גביש?'}]},
 quiz:[
  {q:'מה הלב של שעון מכני?',o:['גביש קוורץ','גלגל איזון וקפיץ שיער','סוללה','רוטור'],a:1,e:'מהשיעור הראשון: גלגל האיזון קובע את הקצב.'},
  {q:'מה מותח את הקפיץ בשעון אוטומטי?',o:['רוטור','מנוע צעד','תא שמש','גביש'],a:0,e:'הרוטור מסתובב עם תנועות היד.'},
  {q:'כמה פעמים בשנייה רוטט גביש קוורץ בשעון?',o:['8','60','32,768','28,800'],a:2,e:'32,768, שזה 2 בחזקת 15.'},
  {q:'איזה מנגנון משלב קפיץ ראשי עם בקרת קוורץ?',o:['קינטי','ספרינג דרייב','סולארי','טורבילון'],a:1,e:'ספרינג דרייב של סייקו.'},
  {q:'מה עושה כרונוגרף?',o:['מראה שעה שנייה','מודד זמן כמו שעון עצר','מראה מופע ירח','מוכיח שהשעון מדויק'],a:1,e:'שעון עצר מובנה. ״כרונומטר״ הוא דבר אחר: שעון שעבר מבחן דיוק.'},
  {q:'מי בנה את שעון המטוטלת הראשון?',o:['הויגנס','הריסון','ברגה','גלילאו'],a:0,e:'כריסטיאן הויגנס, 1656.'},
  {q:'מה פתח את משבר הקוורץ?',o:['סווטש','סייקו אסטרון ב-1969','אפל ווטש','מלחמת העולם השנייה'],a:1,e:'שעון היד הראשון שנמכר עם קוורץ.'},
  {q:'לאיזו קבוצה שייכת קרטייה?',o:['סווטש גרופ','LVMH','ריצ׳מונט','עצמאית'],a:2,e:'קרטייה היא אחד המותגים המרכזיים של ריצ׳מונט.'}],
 pass:6,
 gl:{brief:['בריף','Design brief','תיאור קצר של מה המוצר צריך לעשות ולמי הוא מיועד, שממנו מתחילים לעצב.'],
  thickness:['עובי','Case thickness','הגובה של השעון מהגב ועד הזכוכית. כל סיבוך ורוטור מוסיפים לו.'],
  dress:['שעון אלגנטי','Dress watch','שעון דק ופשוט, בדרך כלל על רצועת עור, שנועד לבגדים רשמיים.'],
  titanium:['טיטניום','Titanium','מתכת קלה בכ-40% מפלדה, חזקה ולא מחלידה. מתאימה לשעוני ספורט וצלילה.'],
  ceramic:['קרמיקה','Ceramic','חומר קשה מאוד שכמעט לא נשרט, אבל עלול להיסדק במכה חזקה.']},
 glossKeys:['brief','dress','thickness','titanium','ceramic']
});
})();
