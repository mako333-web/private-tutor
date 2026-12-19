/* Lessons 5-8: the road to statehood */
window.XL=window.XL||[];
(function(){
const $=s=>document.querySelector(s);
const tl=rows=>`<ol class="tl tl2">${rows.map(r=>`<li><b>${r[0]}</b><span>${r[1]}</span></li>`).join('')}</ol>`;
const P=pts=>pts.map(p=>p.join(',')).join(' ');
const fmt=n=>Math.round(n).toLocaleString('he-IL');

/* schematic outline of Mandatory Palestine, viewBox 0 0 200 400 (not to scale) */
const OUT=[[72,22],[96,18],[112,14],[122,30],[132,40],[130,62],[132,100],[134,150],[136,175],[138,215],[128,250],[120,300],[112,350],[108,392],[100,392],[60,300],[30,212],[40,196],[48,180],[54,168],[62,138],[66,115],[70,96],[72,82],[74,70]];
const WB=[[133,106],[110,108],[96,124],[88,142],[94,158],[106,166],[112,170],[104,182],[98,202],[110,216],[137,212],[136,175],[134,140]];
const GAZA=[[30,212],[40,196],[45,190],[51,196],[40,215]];
const CITY={jer:[112,172,'ירושלים'],ta:[62,138,'תל אביב'],hai:[72,82,'חיפה'],eil:[104,386,'אילת'],bs:[80,238,'באר שבע'],gaz:[40,200,'עזה'],heb:[102,198,'חברון'],tib:[124,66,'טבריה']};
const dot=(k,lab=true,fs=10)=>{const c=CITY[k]; return `<circle cx="${c[0]}" cy="${c[1]}" r="2.6" fill="#fff"/>${lab?`<text x="${c[0]-5}" y="${c[1]+3.5}" font-size="${fs}" fill="#eceef1" text-anchor="start">${c[2]}</text>`:''}`;};
const sea=`<path d="M0 0H70L${P(OUT.slice(16).reverse())} L30 212 L0 260Z" fill="#14325f"/>`;

/* ================= Lesson 5: the Mandate ================= */
XL.push({n:5,
 intro:`<p>אחרי מלחמת העולם הראשונה חבר הלאומים נתן לבריטניה <button class="t" data-k="b_mandate">מנדט</button> על ארץ ישראל, עם התחייבות לעזור להקים בה ״בית לאומי לעם היהודי״. במשך כ-30 שנה, מ-1918 (וכמנדט רשמי מ-1922) ועד 1948, <button class="t" data-k="b_yishuv">היישוב</button> היהודי גדל בגלי עלייה, בנה מוסדות של מדינה בדרך, והקים ארגוני הגנה.</p>
 <p>גם התנועה הלאומית הערבית בארץ התחזקה. רוב הערבים ראו בעלייה היהודית ובקניית הקרקעות איום על הרוב שלהם ועל עתידם בארץ, ודרשו מהבריטים לעצור אותן. המתח התפרץ שוב ושוב ב<button class="t" data-k="b_riots">מאורעות</button> אלימים, ובשנים 1936–1939 ב<button class="t" data-k="b_revolt">מרד הערבי הגדול</button>.</p>`,
 simTitle:'ציר זמן חי: 30 שנות מנדט',
 simText:`<p>גרור את הסרגל משנה לשנה, או הקש על ״הפעל״. הגרף מראה כמה יהודים וכמה ערבים חיו בארץ (בערך), ואילו עליות הגיעו. בדרך יקפצו אירועים. המשימה: לגלות את כל 12 האירועים.</p>`,
 simLabel:'גיליתי את כל אירועי המנדט',
 sim(el,done,st){
  const POP=[[1919,60e3,640e3],[1922,84e3,670e3],[1931,175e3,860e3],[1936,380e3,980e3],[1939,450e3,1050e3],[1945,555e3,1240e3],[1947,630e3,1300e3]];
  const pop=y=>{for(let i=1;i<POP.length;i++){const a=POP[i-1],b=POP[i]; if(y<=b[0]){const f=(y-a[0])/(b[0]-a[0]); return [a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f];}} return [POP[6][1],POP[6][2]];};
  const AL=[[1919,1923,'העלייה השלישית','כ-35,000 עולים, רבים מהם חלוצים צעירים מרוסיה ומפולין שסללו כבישים וייבשו ביצות.'],[1924,1929,'העלייה הרביעית','כ-80,000 עולים, רבים מהם ממעמד הביניים בפולין. הם בנו את הערים, בעיקר את תל אביב.'],[1929,1939,'העלייה החמישית','כ-250,000 עולים, רבים מהם מגרמניה הנאצית ומפולין. אנשי מקצוע, רופאים ומוזיקאים.']];
  const EV=[
   [1920,'מאורעות תר״ף','באפריל 1920, בזמן חגיגות נבי מוסא בירושלים, התנפלו מתפרעים ערבים על יהודים. נהרגו חמישה יהודים וארבעה ערבים, ומאות נפצעו.'],
   [1920,'הקמת ״ההגנה״ וההסתדרות','בעקבות המאורעות הוקם ארגון ״ההגנה״, כי היישוב הבין שאי אפשר לסמוך רק על הבריטים. בדצמבר הוקמה גם ההסתדרות, ארגון העובדים.'],
   [1921,'מאורעות תרפ״א ביפו','במאי 1921 פרצו מהומות ביפו והתפשטו. נהרגו 47 יהודים, ובהם הסופר יוסף חיים ברנר, וכ-48 ערבים, רובם מירי של הכוחות הבריטיים.'],
   [1925,'האוניברסיטה העברית','האוניברסיטה העברית נפתחה על הר הצופים בירושלים. בטקס הפתיחה נאם הלורד בלפור עצמו.'],
   [1929,'מאורעות תרפ״ט','באוגוסט 1929 התפשטו פרעות מירושלים לכל הארץ. נרצחו 133 יהודים, מהם 67 בחברון ועוד רבים בצפת, והקהילה היהודית בחברון נעקרה. גם כ-116 ערבים נהרגו, רובם מירי בריטי.'],
   [1929,'הסוכנות היהודית','הוקמה הסוכנות היהודית: הגוף שייצג את היישוב והתנועה הציונית מול הבריטים ובעולם, ובראשו עמד בהמשך דוד בן-גוריון.'],
   [1931,'הארגון הצבאי הלאומי','חברים שפרשו מ״ההגנה״ הקימו ארגון נפרד, שנקרא בהמשך ״הארגון הצבאי הלאומי״ (אצ״ל). הוא דגל בתגובה תקיפה יותר.'],
   [1936,'המרד הערבי הגדול','שביתה כללית ואחריה מרד מזוין נגד הבריטים ונגד היישוב, בהנהגת הוועד הערבי העליון. המרד נמשך עד 1939 ודוכא בידי הבריטים. נהרגו אלפי ערבים ומאות יהודים ובריטים. היישוב הקים בתקופה הזו עשרות יישובי ״חומה ומגדל״.'],
   [1937,'ועדת פיל','ועדה בריטית קבעה שאי אפשר לגשר בין הצדדים, והציעה לראשונה לחלק את הארץ: מדינה יהודית קטנה בגליל ובמישור החוף, ומדינה ערבית. ההנהגה הציונית התווכחה וקיבלה את העיקרון, וההנהגה הערבית דחתה אותו.'],
   [1939,'הספר הלבן','בריטניה, ערב מלחמת העולם השנייה, הגבילה את העלייה ל-75,000 יהודים בחמש שנים, ואחר כך רק בהסכמת הערבים. גם קניית קרקעות הוגבלה. ליישוב זו הייתה מכה קשה, בדיוק כשיהודי אירופה היו בסכנה.'],
   [1940,'לח״י','אברהם שטרן ואנשיו פרשו מהאצ״ל והקימו את לח״י (לוחמי חירות ישראל), שהמשיך להילחם בבריטים גם בזמן המלחמה בנאצים.'],
   [1947,'השאלה עוברת לאו״ם','אחרי שנים של מאבק המחתרות והעפלה, בריטניה הודיעה שהיא מעבירה את שאלת ארץ ישראל לאו״ם. משם הדרך מובילה להחלטת החלוקה (שיעור 7).']];
  const X=y=>50+(y-1919)/28*530, Y=p=>250-p/1.4e6*215;
  const yrs=[];for(let y=1919;y<=1947;y++)yrs.push(y);
  const areaA=`M${X(1919)},250 `+yrs.map(y=>`L${X(y).toFixed(1)},${Y(pop(y)[0]+pop(y)[1]).toFixed(1)}`).join(' ')+` L${X(1947)},250Z`;
  const areaJ=`M${X(1919)},250 `+yrs.map(y=>`L${X(y).toFixed(1)},${Y(pop(y)[0]).toFixed(1)}`).join(' ')+` L${X(1947)},250Z`;
  const evYears=[...new Set(EV.map(e=>e[0]))];
  el.innerHTML=`<div class="simgrid"><div class="stage"><svg viewBox="0 0 600 300" aria-label="גרף אוכלוסייה 1919 עד 1947">
   ${AL.map((a,i)=>`<rect x="${X(a[0])}" y="22" width="${X(a[1])-X(a[0])}" height="228" fill="${i%2?'#2a3550':'#232c42'}"/><text x="${(X(a[0])+X(a[1]))/2}" y="36" fill="#aeb5be" font-size="12" text-anchor="middle">${a[2].replace('העלייה ','')}</text>`).join('')}
   <path d="${areaA}" fill="#d9a35b" opacity=".55"/><path d="${areaJ}" fill="#5b7fd6"/>
   ${[0,5e5,1e6].map(v=>`<line x1="50" x2="580" y1="${Y(v)}" y2="${Y(v)}" stroke="#3a3f47"/><text x="44" y="${Y(v)+4}" fill="#aeb5be" font-size="11" text-anchor="end">${v?(v/1e6).toLocaleString('he-IL')+'M':'0'}</text>`).join('')}
   ${[1920,1925,1930,1935,1940,1945].map(y=>`<text x="${X(y)}" y="268" fill="#aeb5be" font-size="12" text-anchor="middle">${y}</text>`).join('')}
   ${evYears.map(y=>`<circle class="s5-ev" data-y="${y}" cx="${X(y)}" cy="292" r="7" fill="#3a3f47" stroke="#aeb5be" style="cursor:pointer"/>`).join('')}
   <line id="s5-cur" x1="0" x2="0" y1="22" y2="284" stroke="#fff" stroke-width="2"/>
   <rect x="60" y="48" width="12" height="12" fill="#5b7fd6"/><text x="118" y="58" fill="#eceef1" font-size="12">יהודים</text>
   <rect x="130" y="48" width="12" height="12" fill="#d9a35b" opacity=".8"/><text x="180" y="58" fill="#eceef1" font-size="12">ערבים</text>
  </svg>
  <input type="range" id="s5-r" min="1919" max="1947" step="1" value="1919" aria-label="שנה">
  <div class="row"><button class="btn ruby" id="s5-play">הפעל ▶</button><span class="gstat" id="s5-cnt" style="color:#aeb5be"></span></div></div>
  <div class="panel"><div class="big" id="s5-y"></div><p class="gstat" id="s5-pop"></p><p class="fact" id="s5-al"></p><div id="s5-ev" aria-live="polite"></div><p id="s5-ok" class="ok-msg" style="color:var(--ruby)"></p></div></div>`;
  const r=$('#s5-r'), seen=new Set(), o=st(); (o.b5seen||[]).forEach(i=>seen.add(i));
  let prev=1919, play=false, acc=0;
  function upd(){const y=+r.value, [j,a]=pop(y), lo=Math.min(prev,y), hi=Math.max(prev,y);
   EV.forEach((e,i)=>{if(e[0]>=lo&&e[0]<=hi)seen.add(i)}); prev=y; o.b5seen=[...seen];
   $('#s5-cur').setAttribute('x1',X(y)); $('#s5-cur').setAttribute('x2',X(y));
   $('#s5-y').textContent=y;
   $('#s5-pop').textContent=`בערך ${fmt(Math.round(j/1e4)*1e4)} יהודים ו-${fmt(Math.round(a/1e4)*1e4)} ערבים. היהודים הם כ-${Math.round(j/(j+a)*100)}% מהאוכלוסייה.`;
   const al=AL.find(q=>y>=q[0]&&y<=q[1]); $('#s5-al').innerHTML=al?`<b>${al[2]} (${al[1]}–${al[0]})</b><br>${al[3]}`:(y>1939?'מלחמת העולם השנייה והספר הלבן: העלייה החוקית כמעט נעצרת, ומתחילה ״העפלה״ (שיעור 6).':'');
   const now=EV.filter(e=>e[0]==y); $('#s5-ev').innerHTML=now.map(e=>`<div class="expl"><b>${e[0]} · ${e[1]}</b><br>${e[2]}</div>`).join('');
   el.querySelectorAll('.s5-ev').forEach(c=>{const ok=EV.some((e,i)=>e[0]==+c.dataset.y&&seen.has(i)); c.setAttribute('fill',+c.dataset.y==y?'#fff':ok?'#ff9a5c':'#3a3f47');});
   $('#s5-cnt').textContent=`אירועים שגילית: ${seen.size} מתוך ${EV.length}`;
   if(seen.size==EV.length){$('#s5-ok').textContent='גילית את כל האירועים! שים לב: תוך 30 שנה היישוב גדל פי עשרה, והמתח בין שתי התנועות הלאומיות רק עלה.'; done();}
  }
  r.addEventListener('input',upd);
  el.querySelectorAll('.s5-ev').forEach(c=>c.addEventListener('click',()=>{r.value=c.dataset.y; prev=+c.dataset.y; upd();}));
  $('#s5-play').addEventListener('click',()=>{play=!play; if(play&&+r.value>=1947){r.value=1919;prev=1919;} $('#s5-play').textContent=play?'עצור ❚❚':'הפעל ▶'; upd();});
  window.__loop(el,dt=>{if(!play)return; acc+=dt; if(acc<.9)return; acc=0; const y=+r.value+1; if(y>1947){play=false;$('#s5-play').textContent='הפעל ▶';return;} r.value=y; upd();});
  upd();
 },
 extra:`<h2>היישוב בונה מדינה בדרך</h2>
 <div class="two">
  <div class="card2"><h3>מוסדות</h3><p><button class="t" data-k="b_histadrut">ההסתדרות</button> (1920) איגדה את העובדים, וגם הקימה קופת חולים, בנק ובתי חרושת. <button class="t" data-k="b_agency">הסוכנות היהודית</button> (1929) הייתה מעין ממשלה בדרך, ו<button class="t" data-k="b_vaad">הוועד הלאומי</button> ניהל את ענייני היישוב מבפנים. <button class="t" data-k="b_huji">האוניברסיטה העברית</button> נפתחה ב-1925, והטכניון בחיפה כבר לימד בעברית.</p></div>
  <div class="card2"><h3>מחתרות</h3><p><button class="t" data-k="b_haganah">ההגנה</button> (1920) הייתה הארגון הגדול, הכפוף להנהגת היישוב, וב-1941 הקימה את <button class="t" data-k="b_palmach">הפלמ״ח</button>. <button class="t" data-k="b_etzel">האצ״ל</button> ו<button class="t" data-k="b_lehi">לח״י</button> היו קטנים יותר ופעלו בנפרד ובאופן תקיף יותר, לפעמים בניגוד להנהגה.</p></div>
 </div>
 <div class="two" style="margin-top:20px">
  <div class="card2"><h3>מה ראו הערבים</h3><p>מבחינת רוב ערביי הארץ, הם היו הרוב הגדול, והעלייה וקניית הקרקעות היו תהליך שעלול להפוך אותם למיעוט בארצם. ההנהגה, ובראשה המופתי חאג׳ אמין אל-חוסייני ו<button class="t" data-k="b_ahc">הוועד הערבי העליון</button>, דרשה לעצור את העלייה ולהקים מדינה ערבית עצמאית.</p></div>
  <div class="card2"><h3>ההצעות הבריטיות</h3><p><button class="t" data-k="b_peel">ועדת פיל</button> (1937) הציעה לראשונה חלוקה. <button class="t" data-k="b_whitepaper">הספר הלבן</button> (1939) כמעט סגר את שערי הארץ. בתגובה היישוב הקים יישובי <button class="t" data-k="b_homa">חומה ומגדל</button>, ואחר כך פנה להעפלה.</p></div>
 </div>`,
 gameTitle:'משחק מיון: מי זה מי בתקופת המנדט',gameLabel:'מיינתי את הארגונים',
 gameText:'מיין כל ארגון או גוף לקבוצה שלו.',
 game:{type:'sort',how:'הקש על שם, ואז על הקבוצה שאליה הוא שייך.',done:'עכשיו יש לך מפה של כל השחקנים בתקופת המנדט.',
  buckets:['מחתרת יהודית','מוסד של היישוב','השלטון הבריטי','ההנהגה הערבית'],
  items:[
   {t:'ההגנה',d:'1920',b:0,e:'הארגון הגדול, כפוף להנהגת היישוב.'},
   {t:'אצ״ל',d:'הארגון הצבאי הלאומי',b:0,e:'פרש מההגנה ב-1931.'},
   {t:'לח״י',d:'לוחמי חירות ישראל',b:0,e:'פרש מהאצ״ל ב-1940.'},
   {t:'ההסתדרות',d:'1920',b:1,h:'זה לא ארגון לוחם: הוא דאג לעובדים ולעבודה.',e:'ארגון העובדים, שהקים גם קופת חולים ומפעלים.'},
   {t:'הסוכנות היהודית',d:'1929',b:1,e:'הממשלה בדרך של היישוב.'},
   {t:'האוניברסיטה העברית',d:'1925',b:1,e:'נפתחה על הר הצופים.'},
   {t:'הנציב העליון',d:'שליט הארץ מטעם לונדון',b:2,e:'הנציב העליון הראשון, הרברט סמואל, היה יהודי.'},
   {t:'ועדת פיל',d:'1937',b:2,h:'מי שלח את הוועדה הזו?',e:'ועדה מלכותית בריטית שהציעה חלוקה.'},
   {t:'הוועד הערבי העליון',d:'1936',b:3,e:'הוביל את המרד הערבי.'},
   {t:'המופתי חאג׳ אמין אל-חוסייני',b:3,e:'המנהיג הבולט של ערביי הארץ בתקופת המנדט.'}]},
 quiz:[
  {q:'מה קבע הספר הלבן של 1939?',o:['שהיהודים יקבלו מדינה מיד','הגבלת העלייה ל-75,000 יהודים בחמש שנים','חלוקת הארץ לשתי מדינות','סוף המנדט הבריטי'],a:1,e:'בריטניה רצתה להרגיע את העולם הערבי ערב המלחמה. אחרי חמש השנים, עלייה נוספת הותנתה בהסכמת הערבים.'},
  {q:'איזה ארגון הוקם ב-1920 כדי להגן על היישוב?',o:['לח״י','האצ״ל','ההגנה','הפלמ״ח'],a:2,e:'ההגנה הוקמה אחרי מאורעות תר״ף. האצ״ל נוסד ב-1931, לח״י ב-1940 והפלמ״ח ב-1941.'},
  {q:'מה הציעה ועדת פיל ב-1937?',o:['לעצור את העלייה לגמרי','לחלק את הארץ, לראשונה, למדינה יהודית ולמדינה ערבית','לצרף את הארץ למצרים','להעביר את השאלה לאו״ם'],a:1,e:'זו הייתה הצעת החלוקה הראשונה. ההנהגה הערבית דחתה אותה, וההנהגה הציונית קיבלה את העיקרון אחרי ויכוח.'},
  {q:'באיזו עיר נרצחו 67 יהודים במאורעות תרפ״ט (1929)?',o:['חברון','תל אביב','חיפה','טבריה'],a:0,e:'הקהילה היהודית העתיקה בחברון נעקרה. היו גם הרוגים רבים בצפת ובירושלים.'},
  {q:'למה רוב ערביי הארץ התנגדו לעלייה היהודית?',o:['הם לא ידעו עליה','הם חששו להפוך למיעוט בארץ שבה היו הרוב','הבריטים ביקשו מהם','בגלל מחלוקת על השפה'],a:1,e:'התנועה הלאומית הערבית רצתה מדינה ערבית עצמאית, וראתה בעלייה ובקניית הקרקעות איום על כך.'},
  {q:'מה היה תפקיד הסוכנות היהודית?',o:['ארגון מחתרת','בית ספר','לייצג את היישוב והתנועה הציונית, כמו ממשלה בדרך','משטרה בריטית'],a:2,e:'הסוכנות ניהלה את העלייה, ההתיישבות והקשר עם הבריטים. מנהיגיה הפכו ב-1948 לממשלה הראשונה.'}],
 pass:4,
 gl:{b_mandate:['מנדט','Mandate','סמכות שחבר הלאומים נתן למעצמה לשלוט בשטח זמנית ולהכין אותו לעצמאות. בריטניה קיבלה את המנדט על ארץ ישראל.'],
  b_yishuv:['היישוב','The Yishuv','הקהילה היהודית בארץ ישראל לפני קום המדינה.'],
  b_riots:['מאורעות','Riots (1920, 1921, 1929)','גלי אלימות של ערבים נגד יהודים בתקופת המנדט, שבהם נהרגו גם ערבים, רובם בידי הבריטים.'],
  b_revolt:['המרד הערבי הגדול','Arab Revolt 1936–1939','שביתה ומרד מזוין של ערביי הארץ נגד הבריטים והיישוב, שדרשו לעצור את העלייה. דוכא בידי הבריטים.'],
  b_haganah:['ההגנה','Haganah','ארגון ההגנה המרכזי של היישוב, שהוקם ב-1920 וכפוף להנהגה. ממנו צמח בהמשך צה״ל.'],
  b_palmach:['פלמ״ח','Palmach','״פלוגות המחץ״: הכוח המגויס והמאומן של ההגנה, שהוקם ב-1941.'],
  b_etzel:['אצ״ל','Irgun','הארגון הצבאי הלאומי. פרש מההגנה ב-1931, ובהמשך הנהיג אותו מנחם בגין.'],
  b_lehi:['לח״י','Lehi','לוחמי חירות ישראל. מחתרת קטנה שפרשה מהאצ״ל ב-1940 בהנהגת אברהם שטרן, ונלחמה בבריטים.'],
  b_histadrut:['ההסתדרות','Histadrut','ארגון העובדים העבריים, שהוקם ב-1920. הקים גם קופת חולים, בנק, חברות בנייה ומפעלים.'],
  b_agency:['הסוכנות היהודית','Jewish Agency','הגוף שייצג את היישוב והתנועה הציונית, מ-1929. מעין ממשלה בדרך.'],
  b_vaad:['הוועד הלאומי','National Council','הנהגה נבחרת של היישוב שניהלה את ענייניו הפנימיים, כמו חינוך ובריאות.'],
  b_huji:['האוניברסיטה העברית','Hebrew University','האוניברסיטה הראשונה של העם היהודי בארץ, שנפתחה על הר הצופים ב-1925.'],
  b_ahc:['הוועד הערבי העליון','Arab Higher Committee','ההנהגה של ערביי הארץ מ-1936, בראשות המופתי חאג׳ אמין אל-חוסייני.'],
  b_peel:['ועדת פיל','Peel Commission','ועדה מלכותית בריטית שב-1937 הציעה לראשונה לחלק את הארץ.'],
  b_whitepaper:['הספר הלבן','White Paper 1939','מסמך מדיניות בריטי שהגביל את העלייה ל-75,000 בחמש שנים ואת קניית הקרקעות.'],
  b_homa:['חומה ומגדל','Tower and Stockade','שיטה להקמת יישוב ביום אחד, עם גדר ומגדל שמירה. כך הוקמו עשרות יישובים בשנים 1936–1939.']},
 glossKeys:['b_mandate','b_yishuv','b_riots','b_revolt','b_haganah','b_palmach','b_etzel','b_lehi','b_histadrut','b_agency','b_vaad','b_huji','b_ahc','b_peel','b_whitepaper','b_homa']
});

/* ================= Lesson 6: Holocaust and Ha'apala ================= */
XL.push({n:6,
 intro:`<p>ב-1933 עלו הנאצים לשלטון בגרמניה. במלחמת העולם השנייה (1939–1945) גרמניה הנאצית ושותפיה רצחו כשישה מיליון יהודים, בהם כמיליון וחצי ילדים. זו <button class="t" data-k="b_shoah">השואה</button>. היהודים נכלאו ב<button class="t" data-k="b_ghetto">גטאות</button>, ומשם נשלחו לירי המוני ולמחנות השמדה כמו אושוויץ-בירקנאו וטרבלינקה. היו גם שנלחמו: ב<button class="t" data-k="b_warsaw">מרד גטו ורשה</button> באביב 1943 צעירים יהודים החזיקו מעמד שבועות מול הצבא הגרמני.</p>
 <p>אחרי המלחמה, מאות אלפי ניצולים חיו ב<button class="t" data-k="b_dp">מחנות עקורים</button> באירופה. רבים רצו לעלות לארץ, אבל הספר הלבן עדיין סגר אותה. אז היישוב והתנועה הציונית ארגנו <button class="t" data-k="b_haapala">העפלה</button>: עלייה בלי רשות, בספינות רעועות, מול הצי הבריטי.</p>`,
 simTitle:'משחק ניווט: ספינת מעפילים',
 simText:`<p>אתה מפקד ספינת מעפילים מטעם <button class="t" data-k="b_mossad">המוסד לעלייה ב׳</button>, בשנים 1946–1947. בחר נמל יציאה, הפלג, ובקרבת החוף החלט מה לעשות כשהבריטים מגלים אותך. כל הבחירות מבוססות על מה שקרה באמת. המשימה: לגלות את שלושת הסופים האפשריים.</p>`,
 simLabel:'גיליתי את שלושת סופי ההעפלה',
 sim(el,done,st){
  const PORT={fr:[70,78,'סט, צרפת','מנמלים קטנים בדרום צרפת יצאו ספינות רבות. מכאן יצאה ״אקסודוס״ ביולי 1947, עם כ-4,500 מעפילים.'],
   it:[200,96,'לה ספציה, איטליה','איטליה הייתה תחנה מרכזית: ניצולים הגיעו אליה ברגל ובמשאיות דרך ״הבריחה״, וחיילי הבריגדה היהודית עזרו להם. ב-1946, כשהבריטים עיכבו כאן שתי ספינות, המעפילים פתחו בשביתת רעב, ובסוף הורשו להפליג.'],
   bg:[440,40,'בורגס, בולגריה','בסוף 1947 יצאו מכאן ״הפאנים״, שתי ספינות עם יותר מ-15,000 יהודים מרומניה. הן עברו את הבוספורוס ונכנעו בלי קרב.']};
  const HAI=[560,232], BEACH=[552,262], CY=[505,196], MID=[430,240];
  const END={land:['הורדה בלילה בחוף','חלק מהספינות, בעיקר בשנים הראשונות, הצליחו להגיע בחשאי בלילה. אנשי הפלי״ם והפלמ״ח נשאו את המעפילים לחוף על הגב ובסירות, ופיזרו אותם ביישובים הקרובים כדי שהבריטים לא יזהו מי הגיע עכשיו. אחרי המלחמה רוב הספינות נתפסו לפני שהגיעו לחוף.'],
   cy:['גירוש לקפריסין','הבריטים גררו את הספינה לנמל חיפה, ומשם העבירו את המעפילים למחנות מעצר בקפריסין. בשנים 1946–1949 עברו במחנות האלה כ-52,000 איש. רובם הגיעו לארץ רק אחרי קום המדינה.'],
   ex:['מאבק, כמו ״אקסודוס״','ביולי 1947 המעפילים על ״אקסודוס״ התנגדו להשתלטות. בקרב על הסיפון נהרגו שלושה. הבריטים החזירו את כ-4,500 המעפילים באוניות גירוש לצרפת, וכשסירבו לרדת שם, הורידו אותם בכוח בהמבורג שבגרמניה. העולם, ובו חברי ועדת האו״ם שראו את הגירוש בחיפה, היה בהלם.']};
  el.innerHTML=`<div class="simgrid"><div class="stage"><svg viewBox="0 0 600 330" aria-label="מפת הים התיכון">
   <rect width="600" height="330" rx="12" fill="#14325f"/>
   <path d="M0 0H600V20L520 30 470 60 440 70 410 60 390 80 350 110 320 100 300 140 280 120 250 90 230 60 200 70 170 60 140 90 110 70 60 90 20 110 0 110Z" fill="#2c3b2f"/>
   <path d="M228 66 L262 120 L300 168 L286 172 L250 126 L222 80Z" fill="#2c3b2f"/>
   <path d="M330 110 L372 120 L360 170 L340 150Z" fill="#2c3b2f"/>
   <path d="M420 62 L600 40 V200 L572 196 L560 176 L520 160 L470 150 L430 120Z" fill="#2c3b2f"/>
   <path d="M600 200 L566 210 L562 232 L552 262 L540 300 L520 330 H600Z" fill="#3b4a35"/>
   <path d="M0 330 V270 L120 280 L260 260 L380 290 L470 300 L520 330Z" fill="#2c3b2f"/>
   <ellipse cx="505" cy="196" rx="22" ry="8" fill="#2c3b2f"/>
   <text x="505" y="186" fill="#eceef1" font-size="12" text-anchor="middle">קפריסין</text>
   <text x="586" y="262" fill="#eceef1" font-size="12" text-anchor="end">ארץ ישראל</text>
   <text x="120" y="40" fill="#aeb5be" font-size="12" text-anchor="middle">צרפת</text><text x="240" y="40" fill="#aeb5be" font-size="12" text-anchor="middle">איטליה</text><text x="500" y="100" fill="#aeb5be" font-size="12" text-anchor="middle">טורקיה</text><text x="200" y="305" fill="#aeb5be" font-size="12" text-anchor="middle">צפון אפריקה</text>
   <g id="s6-blk">${[[520,226],[528,250],[516,272]].map(p=>`<path d="M${p[0]-10} ${p[1]}h20l-4 5h-12z" fill="#9aa3ad"/>`).join('')}<text x="490" y="292" fill="#aeb5be" font-size="11" text-anchor="middle">הסגר הבריטי</text></g>
   ${Object.entries(PORT).map(([k,p])=>`<g class="s6-port" data-k="${k}" style="cursor:pointer"><circle cx="${p[0]}" cy="${p[1]}" r="13" fill="#ff9a5c" opacity=".25"/><circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#ff9a5c"/><text x="${p[0]}" y="${p[1]+24}" fill="#fff" font-size="12" text-anchor="middle">${p[2].split(',')[0]}</text></g>`).join('')}
   <circle cx="${HAI[0]}" cy="${HAI[1]}" r="4" fill="#fff"/><text x="${HAI[0]+8}" y="${HAI[1]-4}" fill="#fff" font-size="11" text-anchor="end">חיפה</text>
   <polyline id="s6-trail" points="" fill="none" stroke="#ff9a5c" stroke-width="2" stroke-dasharray="5 4"/>
   <g id="s6-ship" opacity="0"><path d="M-12 0h24l-5 7h-14z" fill="#fff"/><path d="M0 0V-16l10 12z" fill="#eceef1"/></g>
  </svg></div>
  <div class="panel"><p class="kick" id="s6-step"></p><p id="s6-txt"></p><div class="opts" id="s6-opts"></div><div class="chips" id="s6-ends" style="margin-top:14px"></div><p id="s6-ok" class="ok-msg" style="color:var(--ruby)"></p></div></div>`;
  const o=st(), ends=new Set(o.b6ends||[]); let path=[], pos=null, seg=0, after=null, trail=[];
  const ship=$('#s6-ship');
  function go(pts,cb){path=pts; seg=0; after=cb; if(!pos){pos=[...pts[0]]; trail=[[...pos]];} ship.setAttribute('opacity','1');}
  window.__loop(el,dt=>{if(!path.length)return; const t=path[seg], dx=t[0]-pos[0], dy=t[1]-pos[1], d=Math.hypot(dx,dy), v=160*dt;
   if(d<=v){pos=[...t]; seg++; if(seg>=path.length){path=[]; trail.push([...pos]); const cb=after; after=null; if(cb)cb();}}
   else{pos[0]+=dx/d*v; pos[1]+=dy/d*v;}
   ship.setAttribute('transform',`translate(${pos[0].toFixed(1)} ${pos[1].toFixed(1)})`);
   $('#s6-trail').setAttribute('points',P([...trail,pos].map(p=>[p[0].toFixed(1),p[1].toFixed(1)])));});
  const opts=(a)=>{$('#s6-opts').innerHTML=a.map(x=>`<button data-v="${x[0]}">${x[1]}</button>`).join('');};
  function chips(){$('#s6-ends').innerHTML=Object.entries(END).map(([k,e])=>`<span style="${ends.has(k)?'background:var(--ruby);color:#fff;border-color:var(--ruby)':''}">${ends.has(k)?'✓ ':''}${e[0]}</span>`).join('');
   if(ends.size==3){$('#s6-ok').textContent='גילית את כל הסופים. בסך הכול, בשנים 1934–1948 יצאו בערך 140 ספינות עם כ-100,000 מעפילים.'; done();}}
  let port=null, stage=0;
  function s0(){stage=0; pos=null; trail=[]; path=[]; ship.setAttribute('opacity','0'); $('#s6-trail').setAttribute('points','');
   $('#s6-step').textContent='שלב 1 מתוך 3: נמל יציאה'; $('#s6-txt').textContent='מאיפה תצא הספינה? הקש על נמל במפה או בחר כאן.';
   opts(Object.entries(PORT).map(([k,p])=>[k,p[2]]));}
  function pickPort(k){if(stage!==0)return; port=k; stage=1; const p=PORT[k];
   $('#s6-step').textContent='שלב 2 מתוך 3: הפלגה'; $('#s6-txt').innerHTML=`<b>${p[2]}</b><br>${p[3]}<br><br>הספינה צפופה: מאות או אלפי אנשים בספינה שנבנתה לעשרות. מטוסי סיור בריטיים כבר מחפשים אתכם…`; opts([]);
   const via=k=='bg'?[[455,92],[400,150],[420,210]]:k=='fr'?[[110,170],[300,220]]:[[230,170],[330,220]];
   go([[p[0],p[1]],...via,MID],s2);}
  function s2(){stage=2; $('#s6-step').textContent='שלב 3 מתוך 3: מול החוף';
   $('#s6-txt').textContent='משחתות בריטיות גילו את הספינה ומתקרבות. מה תעשה?';
   opts([['land','לנסות להגיע בלילה לחוף ולהוריד את המעפילים בסירות'],['cy','לא להתנגד, ולתת לבריטים לגרור את הספינה'],['ex','להתנגד להשתלטות, כדי שכל העולם יראה']]);}
  function finish(k){stage=3; opts([]); const e=END[k];
   const after=()=>{ends.add(k); o.b6ends=[...ends]; $('#s6-txt').innerHTML=`<b>${e[0]}</b><br>${e[1]}`; $('#s6-opts').innerHTML='<button data-v="again">הפלג שוב, ונסה סוף אחר</button>'; chips();};
   $('#s6-txt').textContent='…';
   if(k=='land')go([BEACH],after); else if(k=='cy')go([HAI,[540,214],CY],after); else go([HAI,[470,230],[300,220],[110,170],[70,78],[60,14]],after);}
  $('#s6-opts').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b)return; const v=b.dataset.v;
   if(v=='again'){s0();return;} if(stage===0&&PORT[v]){pickPort(v);return;} if(stage===2&&END[v])finish(v);});
  el.querySelectorAll('.s6-port').forEach(g=>g.addEventListener('click',()=>pickPort(g.dataset.k)));
  s0(); chips();
 },
 extra:`<h2>מהשואה אל החוף</h2>`+tl([
  ['1933','הנאצים עולים לשלטון בגרמניה ומתחילים לרדוף את היהודים.'],
  ['1939–1941','מלחמת העולם השנייה פורצת. בפולין ובמזרח אירופה היהודים נכלאים בגטאות.'],
  ['1941–1945','רצח שיטתי: ירי המוני ומחנות השמדה. כשישה מיליון יהודים נרצחים.'],
  ['אפריל 1943','מרד גטו ורשה, בהנהגת מרדכי אנילביץ׳. לזכרו נקבע יום השואה והגבורה.'],
  ['1944','הבריגדה היהודית, כ-5,000 מתנדבים מהיישוב, נלחמת בצבא הבריטי באיטליה.'],
  ['1945–1948','״הבריחה״ מוציאה כ-250,000 יהודים ממזרח אירופה, וההעפלה מביאה אותם לחופים.']])+
 `<div class="nums" style="margin-top:28px">
  <div><strong>6,000,000</strong><span>יהודים נרצחו בשואה</span></div>
  <div><strong>כ-100,000</strong><span>מעפילים, 1934–1948</span></div>
  <div><strong>כ-140</strong><span>ספינות העפלה</span></div>
  <div><strong>כ-52,000</strong><span>עצורים במחנות קפריסין</span></div>
 </div><p class="note">מספרים מעוגלים לפי המקובל במחקר. <button class="t" data-k="b_brigade">הבריגדה היהודית</button>, <button class="t" data-k="b_bricha">הבריחה</button>, <button class="t" data-k="b_cyprus">מחנות קפריסין</button> ו<button class="t" data-k="b_exodus">אקסודוס</button> מוסברים במילון בסוף השיעור.</p>`,
 gameTitle:'משחק ציר זמן: מהשואה ועד אקסודוס',gameLabel:'סידרתי את ציר הזמן',
 gameText:'סדר את האירועים לפי הסדר שבו קרו.',
 game:{type:'order',done:'מהחושך באירופה ועד הספינה שזעזעה את העולם.',cards:[
  {k:'b_nazi',t:'הנאצים בשלטון',d:'גרמניה, 1933'},{k:'b_ghetto',t:'הגטאות',d:'1939–1941'},{k:'b_uprising',t:'מרד גטו ורשה',d:'1943'},{k:'b_brigade',t:'הבריגדה היהודית',d:'1944'},{k:'b_cyprus',t:'מחנות קפריסין',d:'נפתחים ב-1946'},{k:'b_exodus',t:'אקסודוס',d:'1947'}],
  hints:['הכול התחיל כשמפלגה אחת עלתה לשלטון בגרמניה.','אחרי פרוץ המלחמה, איפה נכלאו היהודים?','איזה מרד פרץ באביב 1943?','איזו יחידה של מתנדבים מהיישוב נלחמה באיטליה בסוף המלחמה?','לאן גירשו הבריטים מעפילים מאוגוסט 1946?','והספינה שהוחזרה לגרמניה בקיץ 1947.'],
  goods:['','בדיוק.','לא כולם הלכו בשקט.','המתנדבים מהיישוב.','הבריטים מגרשים.']},
 icons:{b_nazi:'<rect x="6" y="6" width="24" height="24" rx="4" fill="none" stroke="#5a6068" stroke-width="3"/><path d="M12 12l12 12M24 12L12 24" stroke="#5a6068" stroke-width="3"/>',
  b_ghetto:'<path d="M4 32V12M12 32V12M20 32V12M28 32V12M2 14h32M2 24h32" stroke="#5a6068" stroke-width="2.5"/>',
  b_uprising:'<path d="M18 32c-8 0-10-8-6-14 1 4 3 5 4 5-1-6 2-12 8-16-1 6 6 9 6 16 0 6-5 9-12 9z" fill="#a8481a"/>',
  b_brigade:'<path d="M18 4l12 5v9c0 8-6 13-12 15-6-2-12-7-12-15V9z" fill="#1c46a3"/><path d="M18 11l5 9h-10z M18 25l-5-9h10z" fill="none" stroke="#f1c40f" stroke-width="1.6"/>',
  b_cyprus:'<ellipse cx="18" cy="22" rx="15" ry="6" fill="#9aa3ad"/><path d="M8 20V8M14 20V8M20 20V8M26 20V8M6 10h22" stroke="#5a6068" stroke-width="2"/>',
  b_exodus:'<path d="M3 22h30l-5 8H8z" fill="#5a6068"/><rect x="10" y="12" width="14" height="10" fill="#9aa3ad"/><path d="M0 33q6-3 12 0t12 0 12 0" stroke="#5b7fd6" stroke-width="2" fill="none"/>'},
 quiz:[
  {q:'כמה יהודים נרצחו בשואה?',o:['כמיליון','כשלושה מיליון','כשישה מיליון','כעשרה מיליון'],a:2,e:'כשישה מיליון יהודים, בהם כמיליון וחצי ילדים, נרצחו בידי גרמניה הנאצית ושותפיה.'},
  {q:'מתי פרץ מרד גטו ורשה?',o:['1939','1943','1945','1947'],a:1,e:'המרד פרץ באפריל 1943, ערב פסח. יום השואה והגבורה נקבע לזכרו.'},
  {q:'מה הייתה ״הבריחה״?',o:['ספינת מעפילים','תנועה שהבריחה יהודים ממזרח אירופה אל נמלי הים התיכון','מבצע של הצבא הבריטי','מחנה מעצר'],a:1,e:'בשנים 1944–1948 הבריחה הוציאה כ-250,000 יהודים, לעיתים דרך גבולות סגורים, אל מחנות העקורים והנמלים.'},
  {q:'לאן גירשו הבריטים את רוב המעפילים שנתפסו מ-1946?',o:['למחנות מעצר בקפריסין','לאמריקה','לאוסטרליה','למצרים'],a:0,e:'כ-52,000 איש עברו במחנות קפריסין בשנים 1946–1949.'},
  {q:'מה קרה למעפילי ״אקסודוס״ ב-1947?',o:['הם ירדו בחוף תל אביב','הם הועברו לקפריסין','הם הוחזרו לאירופה והורדו בכוח בגרמניה','הספינה טבעה'],a:2,e:'הבריטים החזירו אותם לצרפת, וכשסירבו לרדת, הורידו אותם בהמבורג. הפרשה עוררה סערה בעולם.'},
  {q:'מה הייתה הבריגדה היהודית?',o:['מחתרת בגטו ורשה','יחידה של כ-5,000 מתנדבים מהיישוב בצבא הבריטי','ארגון של הסוכנות לקניית קרקעות','ועדה של האו״ם'],a:1,e:'הבריגדה לחמה באיטליה ב-1945, ואחרי המלחמה חייליה עזרו לניצולים ולבריחה.'}],
 pass:4,
 gl:{b_shoah:['שואה','Holocaust','רצח כשישה מיליון יהודים בידי גרמניה הנאצית ושותפיה, בשנים 1941–1945.'],
  b_ghetto:['גטו','Ghetto','שכונה סגורה שהנאצים כלאו בה יהודים בצפיפות, ברעב ובמחלות, לפני ששלחו אותם להשמדה.'],
  b_warsaw:['מרד גטו ורשה','Warsaw Ghetto Uprising','מרד מזוין של צעירים יהודים בגטו ורשה באפריל 1943, בהנהגת מרדכי אנילביץ׳. המרד היהודי הגדול ביותר בשואה.'],
  b_dp:['מחנות עקורים','DP camps','מחנות בגרמניה, באוסטריה ובאיטליה שבהם חיו ניצולים אחרי המלחמה, עד שמצאו בית חדש.'],
  b_haapala:['העפלה','Ha\'apala, Aliyah Bet','עלייה בניגוד לחוקי הבריטים, בעיקר בספינות, בשנים 1934–1948.'],
  b_mossad:['המוסד לעלייה ב׳','Mossad LeAliyah Bet','הארגון של ההגנה שקנה ספינות, ארגן את ההפלגות והוביל את ההעפלה.'],
  b_brigade:['הבריגדה היהודית','Jewish Brigade','יחידה של כ-5,000 מתנדבים מהיישוב בצבא הבריטי, שנלחמה באיטליה ב-1945 ועזרה לניצולים אחרי המלחמה.'],
  b_bricha:['הבריחה','Bricha','תנועה מאורגנת שהוציאה כ-250,000 יהודים ממזרח אירופה אל מחנות העקורים ונמלי הים התיכון, 1944–1948.'],
  b_cyprus:['מחנות קפריסין','Cyprus internment camps','מחנות מעצר בריטיים באי קפריסין, שבהם הוחזקו כ-52,000 מעפילים בשנים 1946–1949.'],
  b_exodus:['אקסודוס','Exodus 1947','ספינת מעפילים עם כ-4,500 נוסעים שנתפסה ב-1947. נוסעיה הוחזרו לאירופה והורדו בכוח בגרמניה, והפרשה זעזעה את העולם.']},
 glossKeys:['b_shoah','b_ghetto','b_warsaw','b_dp','b_haapala','b_mossad','b_brigade','b_bricha','b_cyprus','b_exodus']
});

/* ================= Lesson 7: partition to independence ================= */
const VOTES='אפגניסטן:N,ארגנטינה:A,אוסטרליה:Y,בלגיה:Y,בוליביה:Y,ברזיל:Y,בלארוס הסובייטית:Y,קנדה:Y,צ׳ילה:A,סין:A,קולומביה:A,קוסטה ריקה:Y,קובה:N,צ׳כוסלובקיה:Y,דנמרק:Y,הרפובליקה הדומיניקנית:Y,אקוודור:Y,מצרים:N,אל סלוודור:A,אתיופיה:A,צרפת:Y,יוון:N,גואטמלה:Y,האיטי:Y,הונדורס:A,איסלנד:Y,הודו:N,איראן:N,עיראק:N,לבנון:N,ליבריה:Y,לוקסמבורג:Y,מקסיקו:A,הולנד:Y,ניו זילנד:Y,ניקרגואה:Y,נורווגיה:Y,פקיסטן:N,פנמה:Y,פרגוואי:Y,פרו:Y,הפיליפינים:Y,פולין:Y,ערב הסעודית:N,סיאם (תאילנד):X,שוודיה:Y,סוריה:N,טורקיה:N,אוקראינה הסובייטית:Y,דרום אפריקה:Y,ברית המועצות:Y,בריטניה:A,ארצות הברית:Y,אורוגוואי:Y,ונצואלה:Y,תימן:N,יוגוסלביה:A'.split(',').map(s=>s.split(':'));
const VC={Y:'#5b7fd6',N:'#ff7a5c',A:'#aeb5be',X:'#3a3f47'}, VN={Y:'בעד',N:'נגד',A:'נמנעה',X:'נעדרה'};
const partitionMap=id=>`<svg viewBox="0 0 200 400" aria-label="מפה סכמטית של תוכנית החלוקה" style="max-height:440px">
 <defs><clipPath id="${id}-clip"><polygon points="${P(OUT)}"/></clipPath></defs>
 <polygon points="${P(OUT)}" fill="#d9a35b"/>
 <g clip-path="url(#${id}-clip)" fill="#5b7fd6">
  <polygon points="${P([[100,10],[130,10],[140,40],[136,104],[126,104],[112,82],[104,56],[100,30]])}"/>
  <polygon points="${P([[60,70],[80,84],[92,104],[96,120],[90,142],[82,162],[62,186],[50,172],[58,138],[64,112]])}"/>
  <polygon points="${P([[52,196],[66,188],[82,200],[100,214],[140,214],[140,400],[96,400],[66,320],[48,250],[46,214]])}"/>
 </g>
 <circle cx="62" cy="138" r="5" fill="#d9a35b" stroke="#15181d"/>
 <circle cx="112" cy="174" r="10" fill="#eceef1" stroke="#15181d"/>
 <polygon points="${P(OUT)}" fill="none" stroke="#eceef1" stroke-width="1.5"/>
 <text x="142" y="60" fill="#eceef1" font-size="11" text-anchor="end">גליל מזרחי</text><text x="142" y="178" fill="#eceef1" font-size="11" text-anchor="end">ירושלים</text><text x="142" y="300" fill="#eceef1" font-size="11" text-anchor="end">הנגב</text><text x="52" y="142" fill="#eceef1" font-size="11">יפו</text>
</svg>`;
XL.push({n:7,
 intro:`<p>ב-1947 בריטניה העבירה את שאלת ארץ ישראל לאו״ם. ועדה מיוחדת, <button class="t" data-k="b_unscop">אונסקו״פ</button>, ביקרה בארץ, ורוב חבריה המליצו לחלק אותה לשתי מדינות. ב-29 בנובמבר 1947 העצרת הכללית של האו״ם הצביעה על <button class="t" data-k="b_res181">החלטה 181</button>: מדינה יהודית, מדינה ערבית, וירושלים כ<button class="t" data-k="b_corpus">שטח בינלאומי</button>. ההחלטה הייתה צריכה <button class="t" data-k="b_twothirds">רוב של שני שלישים</button>.</p>
 <p>הסוכנות היהודית קיבלה את התוכנית, ואנשים רקדו ברחובות. הוועד הערבי העליון ומדינות הליגה הערבית דחו אותה: מבחינתם, האו״ם נתן לתושבים שהיו מיעוט חלק גדול מארץ שבה הערבים היו הרוב. כבר למחרת פרצה <button class="t" data-k="b_civilwar">מלחמת אזרחים</button> בארץ.</p>`,
 simTitle:'ההצבעה באו״ם: 29 בנובמבר 1947',
 simText:`<p>57 מדינות היו אז חברות באו״ם. הפעל את ההצבעה וצפה בתוצאות מדינה אחר מדינה. אחר כך חשב: כמה קולות ״בעד״ היו צריכים כדי להגיע לשני שלישים? רמז: נמנעות ונעדרות לא נספרות.</p>`,
 simLabel:'חישבתי שהחלטת החלוקה עברה',
 sim(el,done){
  el.innerHTML=`<div class="simgrid"><div class="stage">
   <div id="s7-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(30px,1fr));gap:5px" aria-hidden="true">${VOTES.map((v,i)=>`<i id="s7-c${i}" style="height:30px;border-radius:6px;background:#2a2f37;display:block"></i>`).join('')}</div>
   <p id="s7-now" style="min-height:28px;margin:12px 0 4px;color:#eceef1;font-weight:700" aria-live="polite"></p>
   <div class="row" style="justify-content:space-between;color:#eceef1">${['Y','N','A','X'].map(k=>`<span><i style="display:inline-block;width:12px;height:12px;border-radius:3px;background:${VC[k]}"></i> ${VN[k]}: <b id="s7-n${k}">0</b></span>`).join('')}</div>
   <div class="row" style="margin-top:12px"><button class="btn ruby" id="s7-go">התחל הצבעה</button><button class="btn ghost" id="s7-skip" style="color:#eceef1">דלג לתוצאה</button></div>
  </div>
  <div class="panel"><div id="s7-calc"><p class="gstat">חכה שההצבעה תסתיים, ואז נחשב יחד.</p></div><div id="s7-map" hidden></div></div></div>`;
  let i=0,run=false,acc=0; const cnt={Y:0,N:0,A:0,X:0};
  function show(k){const v=VOTES[k]; $('#s7-c'+k).style.background=VC[v[1]]; cnt[v[1]]++; for(const q in cnt)$('#s7-n'+q).textContent=cnt[q]; $('#s7-now').textContent=`${v[0]}: ${VN[v[1]]}`;}
  function step(){if(i<VOTES.length){show(i++); if(i==VOTES.length)fin();}}
  let need=29;
  function fin(){run=false; $('#s7-go').hidden=true; $('#s7-skip').hidden=true; $('#s7-now').textContent=`סוף ההצבעה: ${cnt.Y} בעד, ${cnt.N} נגד, ${cnt.A} נמנעו, ${cnt.X} נעדרה.`;
   $('#s7-calc').innerHTML=`<h3>חשב: האם ההחלטה עברה?</h3><p>רק מי שהצביע בעד או נגד נספר: ${cnt.Y} + ${cnt.N} = <b>${cnt.Y+cnt.N}</b> קולות. כמה קולות ״בעד״ צריך לפחות כדי שיהיו שני שלישים מהם?</p>
    <div class="row"><button class="btn ghost" id="s7-m" aria-label="פחות">−</button><span class="big" id="s7-need" style="min-width:2.4em;text-align:center">${need}</span><button class="btn ghost" id="s7-p" aria-label="יותר">+</button><button class="btn ruby" id="s7-chk">בדוק</button></div>
    <p class="gmsg" id="s7-msg" aria-live="polite"></p>`;
   const set=d=>{need=Math.max(20,Math.min(57,need+d)); $('#s7-need').textContent=need;};
   $('#s7-m').onclick=()=>set(-1); $('#s7-p').onclick=()=>set(1);
   $('#s7-chk').onclick=()=>{const m=$('#s7-msg'), tot=cnt.Y+cnt.N;
    if(need==31){m.className='gmsg'; m.innerHTML=`נכון! שני שלישים מ-${tot} הם 30.67, ולכן צריך לפחות 31. היו ${cnt.Y} קולות בעד, יותר מ-31: <b>ההחלטה עברה.</b> כך נראתה תוכנית החלוקה:`;
     $('#s7-map').hidden=false; $('#s7-map').innerHTML=`<div class="stage" style="margin-top:10px">${partitionMap('s7-pm')}<div class="row" style="color:#eceef1;font-size:14px"><span><i style="display:inline-block;width:12px;height:12px;background:#5b7fd6"></i> מדינה יהודית (כ-55%)</span><span><i style="display:inline-block;width:12px;height:12px;background:#d9a35b"></i> מדינה ערבית (כ-43%)</span><span><i style="display:inline-block;width:12px;height:12px;background:#eceef1"></i> ירושלים: שטח בינלאומי</span></div><p class="note" style="color:#aeb5be">מפה סכמטית ולא מדויקת. יפו נועדה להיות מובלעת ערבית.</p></div>`; done();}
    else if(need==38){m.className='gmsg bad'; m.textContent='38 הם שני שלישים מכל 57 החברות. אבל נמנעות ונעדרות לא נספרות: חשב רק מתוך בעד ונגד.';}
    else{m.className='gmsg bad'; m.textContent=need<31?`מעט מדי: ${need} מתוך ${tot} זה פחות משני שלישים. חלק ${tot} בשלוש, כפול שתיים, ועגל למעלה.`:`זה יותר מדי. מספיק המספר הקטן ביותר שהוא לפחות שני שלישים מ-${tot}.`;}};}
  $('#s7-go').onclick=()=>{if(i>=VOTES.length)return; run=!run; $('#s7-go').textContent=run?'השהה':'המשך';};
  $('#s7-skip').onclick=()=>{while(i<VOTES.length)step();};
  window.__loop(el,dt=>{if(!run)return; acc+=dt; if(acc>.16){acc=0; step();}});
 },
 extra:`<h2>חצי שנה של מלחמה, ואז מדינה</h2>`+tl([
  ['30.11.1947','למחרת ההצבעה: התקפות על אוטובוסים יהודיים ליד פתח תקווה. מתחילה מלחמת האזרחים.'],
  ['ינואר–מרץ 1948','מלחמה על הדרכים. השיירות לירושלים נתקלות במארבים, והעיר היהודית נמצאת במצור.'],
  ['מרץ 1948','ההגנה מאמצת את ״תוכנית ד׳״: להשתלט על השטחים והדרכים לפני שהבריטים עוזבים.'],
  ['אפריל 1948','מבצע נחשון פותח זמנית את הדרך לירושלים. חיפה עוברת לשליטת ההגנה.'],
  ['14.5.1948','דוד בן-גוריון מכריז על הקמת מדינת ישראל, ביום האחרון של המנדט.']])+
 `<div class="two" style="margin-top:28px">
  <div class="card2"><h3>ההכרזה</h3><p>ביום שישי, 14 במאי 1948 (ה׳ באייר תש״ח), בשעה ארבע אחר הצהריים, התכנסה <button class="t" data-k="b_council">מועצת העם</button> במוזיאון תל אביב שבשדרות רוטשילד. דוד בן-גוריון קרא את <button class="t" data-k="b_decl">מגילת העצמאות</button>: ״אנו מכריזים בזאת על הקמת מדינה יהודית בארץ ישראל, היא מדינת ישראל״. בחצות הסתיים המנדט הבריטי, ותוך דקות ארצות הברית הכירה במדינה החדשה.</p></div>
  <div class="card2"><h3>הדרך עד לשם</h3><p>בחודשים שלפני ההכרזה, כוחות ערביים מקומיים ומתנדבים ממדינות ערב תקפו יישובים ודרכים. <button class="t" data-k="b_convoys">השיירות</button> לירושלים שילמו מחיר כבד. במרץ אימצה ההגנה את <button class="t" data-k="b_pland">תוכנית ד׳</button>, ובאפריל <button class="t" data-k="b_nachshon">מבצע נחשון</button> פתח את הדרך לעיר הנצורה. במלחמה הזו התחילה גם בריחה וגירוש של ערבים רבים מבתיהם, נושא שנחזור אליו בשיעור 8.</p></div>
 </div>`,
 gameTitle:'משחק ציר זמן: מנובמבר עד מאי',gameLabel:'סידרתי את ציר הזמן',
 gameText:'סדר את האירועים מההצבעה באו״ם ועד הקמת המדינה.',
 game:{type:'order',done:'שישה חודשים ששינו את המזרח התיכון.',cards:[
  {k:'b_un',t:'ההצבעה באו״ם',d:'29 בנובמבר 1947'},{k:'b_bus',t:'מלחמת האזרחים פורצת',d:'התקפות על אוטובוסים'},{k:'b_convoy',t:'השיירות לירושלים',d:'חורף 1948'},{k:'b_plan',t:'תוכנית ד׳',d:'מרץ 1948'},{k:'b_nachshon',t:'מבצע נחשון',d:'אפריל 1948'},{k:'b_decl',t:'הכרזת העצמאות',d:'14 במאי 1948'}],
  hints:['הכול התחיל בהצבעה בניו יורק.','מה קרה כבר למחרת ההצבעה?','איך ניסו להביא אוכל ותחמושת לירושלים הנצורה בחורף?','איזו תוכנית אימצה ההגנה במרץ?','איזה מבצע פתח את הדרך לירושלים באפריל?','והאירוע האחרון, ביום שבו הסתיים המנדט.'],
  goods:['','הצד הערבי דחה את ההחלטה.','המלחמה על הדרכים.','מעבר להתקפה.','הדרך נפתחת, זמנית.']},
 icons:{b_un:'<circle cx="18" cy="18" r="13" fill="none" stroke="#1c46a3" stroke-width="2.5"/><path d="M5 18h26M18 5v26M9 9q9 6 18 0M9 27q9-6 18 0" stroke="#1c46a3" stroke-width="1.6" fill="none"/>',
  b_bus:'<rect x="4" y="9" width="28" height="17" rx="3" fill="#a8481a"/><rect x="7" y="12" width="6" height="5" fill="#fff"/><rect x="15" y="12" width="6" height="5" fill="#fff"/><rect x="23" y="12" width="6" height="5" fill="#fff"/><circle cx="11" cy="28" r="3" fill="#5a6068"/><circle cx="25" cy="28" r="3" fill="#5a6068"/>',
  b_convoy:'<path d="M2 30q10-12 16-14t16-12" stroke="#9aa3ad" stroke-width="6" fill="none"/><rect x="6" y="20" width="8" height="6" rx="1" fill="#5a6068"/><rect x="18" y="12" width="8" height="6" rx="1" fill="#5a6068"/>',
  b_plan:'<rect x="7" y="4" width="22" height="28" rx="2" fill="#f3f5f8" stroke="#5a6068" stroke-width="2"/><text x="18" y="25" font-size="16" text-anchor="middle" fill="#1c46a3" font-weight="700">ד</text>',
  b_nachshon:'<path d="M4 30L14 14l6 8 6-14 6 22z" fill="#9aa3ad"/><path d="M4 32h28" stroke="#a8481a" stroke-width="3"/>',
  b_decl:'<rect x="6" y="6" width="24" height="24" rx="2" fill="#f3f5f8" stroke="#5a6068" stroke-width="2"/><path d="M18 11l5 9h-10z M18 25l-5-9h10z" fill="none" stroke="#1c46a3" stroke-width="1.8"/>'},
 quiz:[
  {q:'מה הייתה התוצאה של ההצבעה באו״ם ב-29 בנובמבר 1947?',o:['33 בעד, 13 נגד, 10 נמנעו','57 בעד, אף אחד נגד','25 בעד, 25 נגד','13 בעד, 33 נגד'],a:0,e:'ומדינה אחת, סיאם (תאילנד), נעדרה.'},
  {q:'למה 33 קולות בעד הספיקו?',o:['כי צריך רק רוב רגיל','כי שני שלישים נספרים רק מבעד ונגד: 2/3 מ-46 זה כ-31','כי ארצות הברית קובעת','כי הנמנעות נספרו כבעד'],a:1,e:'נמנעות ונעדרות לא נספרות. 33 מתוך 46 הם כ-72%, יותר משני שלישים.'},
  {q:'מה נקבע לגבי ירושלים בתוכנית החלוקה?',o:['שתהיה בירת המדינה היהודית','שתהיה בירת המדינה הערבית','שתהיה שטח בינלאומי בניהול האו״ם','שתחולק לשניים'],a:2,e:'ירושלים וסביבתה, כולל בית לחם, נועדו להיות ״גוף נפרד״ בניהול בינלאומי.'},
  {q:'איך הגיבה ההנהגה הערבית לתוכנית החלוקה?',o:['קיבלה אותה בשמחה','דחתה אותה','ביקשה עוד שטח למדינה היהודית','לא הגיבה'],a:1,e:'הוועד הערבי העליון והליגה הערבית דחו את התוכנית וטענו שהיא פוגעת בזכות הרוב הערבי בארץ.'},
  {q:'איפה הוכרזה מדינת ישראל?',o:['בירושלים, בכנסת','בחיפה','בניו יורק','בבית מוזיאון תל אביב בשדרות רוטשילד'],a:3,e:'ההכרזה נערכה ב-14 במאי 1948 בבית דיזנגוף, ששימש אז מוזיאון תל אביב.'},
  {q:'מה הייתה המטרה של מבצע נחשון באפריל 1948?',o:['לפתוח את הדרך לירושלים הנצורה','לכבוש את אילת','להעלות מעפילים','להכריז על המדינה'],a:0,e:'המבצע פתח את הדרך לזמן קצר, ושיירות גדולות הגיעו לעיר.'},
  {q:'מתי הסתיים המנדט הבריטי?',o:['ב-29 בנובמבר 1947','בחצות שבין 14 ל-15 במאי 1948','ב-1949','ב-1939'],a:1,e:'לכן ההכרזה נערכה ביום שישי אחר הצהריים, לפני השבת ולפני סוף המנדט.'}],
 pass:5,
 gl:{b_unscop:['אונסקו״פ','UNSCOP','ועדה מיוחדת של האו״ם לענייני ארץ ישראל (1947). רוב חבריה המליצו לחלק את הארץ לשתי מדינות.'],
  b_res181:['החלטה 181','UN Resolution 181','החלטת העצרת הכללית של האו״ם מ-29 בנובמבר 1947 על חלוקת הארץ למדינה יהודית ולמדינה ערבית.'],
  b_corpus:['שטח בינלאומי','Corpus separatum','מעמד מיוחד שהאו״ם הציע לירושלים וסביבתה: לא של המדינה היהודית ולא של הערבית, אלא בניהול בינלאומי.'],
  b_twothirds:['רוב של שני שלישים','Two-thirds majority','כדי שהחלטה חשובה תעבור בעצרת, לפחות שני שלישים מהמצביעים בעד או נגד צריכים להיות בעד.'],
  b_civilwar:['מלחמת האזרחים','Civil war phase','השלב הראשון של מלחמת העצמאות, מנובמבר 1947 עד מאי 1948, בין היישוב לבין הערבים בארץ ומתנדבים ממדינות ערב.'],
  b_convoys:['השיירות','Convoys','משאיות משוריינות שהביאו מזון ותחמושת לירושלים וליישובים מבודדים, ונפגעו לא פעם במארבים.'],
  b_pland:['תוכנית ד׳','Plan Dalet','תוכנית של ההגנה ממרץ 1948 להשתלט על שטחי המדינה היהודית והדרכים אליה לפני פלישת צבאות ערב.'],
  b_nachshon:['מבצע נחשון','Operation Nachshon','מבצע באפריל 1948 שפתח לזמן קצר את הדרך מהשפלה לירושלים הנצורה.'],
  b_council:['מועצת העם','People\'s Council','ההנהגה של היישוב שהכריזה על המדינה, והפכה למועצת המדינה הזמנית עד הבחירות הראשונות.'],
  b_decl:['מגילת העצמאות','Declaration of Independence','המסמך שהכריז על הקמת מדינת ישראל ב-14 במאי 1948, והבטיח שוויון זכויות לכל אזרחיה.']},
 glossKeys:['b_unscop','b_res181','b_twothirds','b_corpus','b_civilwar','b_convoys','b_pland','b_nachshon','b_council','b_decl']
});

/* ================= Lesson 8: War of Independence ================= */
const arrow=(d,c)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="4" marker-end="url(#s8-ah)" stroke-linecap="round"/>`;
XL.push({n:8,
 intro:`<p>בלילה שאחרי ההכרזה, ב-15 במאי 1948, צבאות מצרים, ירדן, סוריה, לבנון ועיראק <button class="t" data-k="b_invasion">פלשו</button> לארץ. מלחמת האזרחים הפכה למלחמה בין מדינות. ב-26 במאי הוקם <button class="t" data-k="b_idf">צה״ל</button>, והמלחמה נמשכה, עם שתי <button class="t" data-k="b_truce">הפוגות</button>, עד תחילת 1949.</p>
 <p>המחיר היה כבד לכל הצדדים. כ-6,000 ישראלים נהרגו, כאחוז אחד מהיישוב היהודי. כ-700,000 ערבים פלסטינים הפכו ל<button class="t" data-k="b_refugees">פליטים</button>, והם קוראים לכך <button class="t" data-k="b_nakba">״הנכבה״</button>. בסוף נחתמו <button class="t" data-k="b_armistice">הסכמי שביתת נשק</button>, והקווים שנקבעו בהם נקראים <button class="t" data-k="b_greenline">״הקו הירוק״</button>.</p>`,
 simTitle:'מפה חיה: המלחמה שלב אחר שלב',
 simText:`<p>הזז את הסרגל מאפריל 1948 ועד 1949, וראה על המפה את הפלישה, המבצעים הגדולים וההפוגות. המשימה: להגיע לשלב האחרון ולראות איך נקבע הקו הירוק. המפה סכמטית ולא מדויקת.</p>`,
 simLabel:'עברתי על כל שלבי המלחמה',
 sim(el,done){
  const ST=[
   ['אפריל 1948','מבצע נחשון','עוד לפני הפלישה: ירושלים היהודית במצור, וההגנה פותחת לזמן קצר את הדרך אליה. באפריל–מאי עוברות חיפה, טבריה ויפו לשליטת הכוחות היהודיים.'],
   ['15 במאי 1948','הפלישה','חמישה צבאות פולשים: מצרים מהדרום, לאורך החוף ודרך באר שבע לכיוון ירושלים. ירדן (הלגיון הערבי) ליהודה, שומרון וירושלים. עיראק לשומרון. סוריה ליד הכנרת ולבנון בצפון. ב-28 במאי נכנע הרובע היהודי בעיר העתיקה.'],
   ['11 ביוני 1948','ההפוגה הראשונה','האו״ם מכריז על הפוגה של ארבעה שבועות. שני הצדדים מתארגנים, וצה״ל מקבל נשק, בין היתר מצ׳כוסלובקיה.'],
   ['יולי 1948','עשרת הימים','בין שתי ההפוגות: צה״ל כובש את לוד ורמלה (מבצע דני) ואת נצרת (מבצע דקל). ב-18 ביולי מתחילה ההפוגה השנייה.'],
   ['אוקטובר 1948','מבצע יואב ומבצע חירם','מבצע יואב פורץ את הדרך לנגב ובאר שבע נכבשת. מבצע חירם משלים את השליטה בגליל העליון.'],
   ['דצמבר 1948 – ינואר 1949','מבצע חורב','צה״ל דוחק את הצבא המצרי מהנגב, ונכנס לזמן קצר לסיני. מצרים נשארת ברצועת עזה.'],
   ['מרץ 1949','מבצע עובדה','כוחות צה״ל מגיעים לאום רשרש, היום אילת, ב-10 במרץ 1949 ומניפים את ״דגל הדיו״.'],
   ['1949','הסכמי שביתת הנשק','באי רודוס ובמקומות אחרים נחתמים הסכמים: עם מצרים (פברואר), לבנון (מרץ), ירדן (אפריל) וסוריה (יולי). ירדן שולטת ביהודה ושומרון (״הגדה המערבית״) ובמזרח ירושלים, ומצרים ברצועת עזה. עיראק לא חתמה ומסרה את הגזרה שלה לירדן.']];
  const L=[
   `<path d="M62 138 Q90 158 112 172" stroke="#ffd166" stroke-width="5" fill="none" stroke-dasharray="7 4"/><text x="88" y="150" fill="#ffd166" font-size="10" text-anchor="middle" transform="rotate(25 88 150)">הדרך לירושלים</text>`,
   arrow('M20 250 Q36 220 50 176','#ff7a5c')+arrow('M50 300 Q70 250 98 196','#ff7a5c')+arrow('M180 190 Q150 185 120 176','#ff7a5c')+arrow('M180 120 Q150 125 118 128','#ff7a5c')+arrow('M170 50 Q150 70 132 74','#ff7a5c')+arrow('M100 0 Q100 14 100 28','#ff7a5c')+
    `<text x="14" y="270" fill="#ffb39c" font-size="11">מצרים</text><text x="190" y="205" fill="#ffb39c" font-size="11" text-anchor="end">ירדן</text><text x="190" y="115" fill="#ffb39c" font-size="11" text-anchor="end">עיראק</text><text x="190" y="45" fill="#ffb39c" font-size="11" text-anchor="end">סוריה</text><text x="78" y="10" fill="#ffb39c" font-size="11" text-anchor="end">לבנון</text>`,
   `<rect x="20" y="300" width="160" height="34" rx="8" fill="#1f232a" stroke="#aeb5be"/><text x="100" y="322" fill="#eceef1" font-size="14" text-anchor="middle">הפוגה ❚❚</text>`,
   arrow('M62 138 Q76 150 88 152','#8fb0ff')+arrow('M90 84 Q104 90 112 92','#8fb0ff')+`<text x="94" y="164" fill="#8fb0ff" font-size="10">לוד, רמלה</text><text x="116" y="100" fill="#8fb0ff" font-size="10">נצרת</text>`,
   arrow('M60 180 Q70 210 78 232','#8fb0ff')+arrow('M90 60 Q106 36 110 24','#8fb0ff'),
   arrow('M80 240 Q60 250 40 262','#8fb0ff')+`<text x="4" y="280" fill="#8fb0ff" font-size="10">לסיני</text>`,
   arrow('M80 250 Q100 320 104 380','#8fb0ff')+`<text x="140" y="390" fill="#ffd166" font-size="11" text-anchor="end">⚑</text>`,
   ''];
  el.innerHTML=`<div class="simgrid"><div class="stage"><svg viewBox="0 0 200 400" aria-label="מפה סכמטית של מלחמת העצמאות" style="max-height:520px">
   <defs><marker id="s8-ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker><clipPath id="s8-clip"><polygon points="${P(OUT)}"/></clipPath></defs>
   <polygon points="${P(OUT)}" fill="#3b4a5e" stroke="#eceef1" stroke-width="1.2"/>
   <g id="s8-final" opacity="0"><polygon points="${P(OUT)}" fill="#5b7fd6"/><polygon points="${P(WB)}" fill="#d9a35b"/><polygon points="${P(GAZA)}" fill="#d9a35b"/>
    <polygon points="${P(WB)}" fill="none" stroke="#5fd18a" stroke-width="2.5" stroke-dasharray="5 3"/><polygon points="${P(GAZA)}" fill="none" stroke="#5fd18a" stroke-width="2.5" stroke-dasharray="5 3"/>
    <text x="120" y="150" fill="#15181d" font-size="10" text-anchor="middle" font-weight="700">ירדן</text><text x="6" y="226" fill="#d9a35b" font-size="10">מצרים</text><text x="80" y="300" fill="#eceef1" font-size="12" text-anchor="middle">ישראל</text><text x="142" y="250" fill="#5fd18a" font-size="11" text-anchor="end">הקו הירוק</text></g>
   ${dot('ta')}${dot('hai')}${dot('jer',false)}<text x="118" y="168" fill="#eceef1" font-size="10">ירושלים</text>${dot('bs')}${dot('eil',false)}<text x="100" y="384" fill="#eceef1" font-size="10" text-anchor="end">אילת</text>${dot('gaz',false)}
   ${L.map((h,i)=>`<g class="s8-l" data-i="${i}" opacity="0">${h}</g>`).join('')}
  </svg></div>
  <div class="panel"><p class="kick" id="s8-d"></p><h3 id="s8-t"></h3><p id="s8-x"></p>
   <input type="range" id="s8-r" min="0" max="${ST.length-1}" step="1" value="0" aria-label="שלב במלחמה">
   <div class="row" style="justify-content:space-between"><span class="gstat">אפריל 1948</span><span class="gstat">1949</span></div>
   <div class="row" style="margin-top:6px"><button class="btn ghost" id="s8-b">הקודם</button><button class="btn ruby" id="s8-n">השלב הבא</button><span class="gstat" id="s8-c"></span></div>
   <p id="s8-ok" class="ok-msg" style="color:var(--ruby)"></p></div></div>`;
  const r=$('#s8-r'), seen=new Set();
  function upd(){const i=+r.value, s=ST[i]; seen.add(i);
   $('#s8-d').textContent=s[0]; $('#s8-t').textContent=s[1]; $('#s8-x').textContent=s[2];
   el.querySelectorAll('.s8-l').forEach(g=>{const j=+g.dataset.i; g.setAttribute('opacity',j==i?'1':(j<i&&j!=2&&i<7?'.3':'0'));});
   $('#s8-final').setAttribute('opacity',i==ST.length-1?'1':'0');
   $('#s8-c').textContent=`שלב ${i+1} מתוך ${ST.length}`; $('#s8-n').disabled=i==ST.length-1; $('#s8-b').disabled=i==0;
   $('#s8-ok').textContent=''; if(i==ST.length-1){$('#s8-ok').textContent='הגעת לסוף המלחמה. הקו הירוק היה גבול ישראל עד 1967, ובצידו השני ירדן ומצרים.'; done();}}
  r.addEventListener('input',upd);
  $('#s8-n').onclick=()=>{r.value=Math.min(ST.length-1,+r.value+1); upd();};
  $('#s8-b').onclick=()=>{r.value=Math.max(0,+r.value-1); upd();};
  upd();
 },
 extra:`<div class="nums">
  <div><strong>כ-6,000</strong><span>ישראלים נהרגו, כאחוז מהיישוב</span></div>
  <div><strong>5</strong><span>צבאות ערביים פלשו</span></div>
  <div><strong>כ-700,000</strong><span>פליטים פלסטינים</span></div>
  <div><strong>4</strong><span>הסכמי שביתת נשק ב-1949</span></div>
 </div>
 <div class="two" style="margin-top:28px">
  <div class="card2"><h3>שני סיפורים על אותה מלחמה</h3><p>בישראל קוראים לה מלחמת העצמאות או מלחמת השחרור: מלחמה על הקיום של מדינה צעירה מול חמישה צבאות. הפלסטינים והעולם הערבי זוכרים אותה כ״נכבה״, האסון: אובדן הבית והמולדת. על הסיבות לבעיית הפליטים יש ויכוח. הנרטיב הישראלי מדגיש שהצד הערבי פתח במלחמה ושרבים ברחו מפחד הקרבות או בעידוד מנהיגיהם. הנרטיב הפלסטיני מדגיש גירוש ופחד שנזרע בכוונה. היסטוריונים מצאו שהיו גם בריחה וגם גירושים, והיקפם שנוי במחלוקת עד היום.</p></div>
  <div class="card2"><h3>המפה של 1949</h3><p>כ-160,000 ערבים נשארו בתחומי ישראל והפכו לאזרחיה. ירדן שלטה ב<button class="t" data-k="b_westbank">גדה המערבית</button> ובמזרח ירושלים, כולל העיר העתיקה והכותל, ומצרים שלטה ברצועת עזה. ירושלים חולקה לשתיים. גם יהודים הפכו לפליטים: תושבי הרובע היהודי וגוש עציון איבדו את בתיהם. <button class="t" data-k="b_yoav">מבצע יואב</button>, <button class="t" data-k="b_horev">מבצע חורב</button> ו<button class="t" data-k="b_uvda">מבצע עובדה</button> קבעו שהנגב ואילת יהיו חלק מישראל.</p></div>
 </div>`,
 gameTitle:'משחק מיון: מי שלט איפה ב-1949',gameLabel:'מיינתי את המפה של 1949',
 gameText:'אחרי הסכמי שביתת הנשק, מי שלט בכל מקום?',
 game:{type:'sort',how:'הקש על מקום, ואז על מי ששלט בו אחרי 1949.',done:'זו המפה שנשארה עד מלחמת ששת הימים ב-1967.',
  buckets:['ישראל','ירדן','מצרים'],
  items:[
   {t:'באר שבע',b:0,e:'נכבשה במבצע יואב, אוקטובר 1948.'},
   {t:'אילת',b:0,e:'מבצע עובדה, מרץ 1949.'},
   {t:'מערב ירושלים',b:0,e:'ירושלים חולקה, והחלק המערבי היה בירת ישראל.'},
   {t:'הגליל',b:0,e:'מבצע חירם השלים את השליטה בגליל.'},
   {t:'העיר העתיקה והכותל',b:1,h:'הרובע היהודי נכנע ב-28 במאי 1948. למי?',e:'עד 1967 יהודים לא יכלו להגיע לכותל.'},
   {t:'חברון',b:1,e:'חלק מהגדה המערבית.'},
   {t:'שכם',b:1,e:'הגדה המערבית סופחה לירדן ב-1950.'},
   {t:'עזה',b:2,e:'רצועת עזה נשארה בשליטה מצרית.'},
   {t:'חאן יונס',b:2,h:'העיר הזו נמצאת ברצועה שבדרום-מערב.',e:'גם היא ברצועת עזה.'}]},
 quiz:[
  {q:'אילו מדינות פלשו לארץ ב-15 במאי 1948?',o:['מצרים, ירדן, סוריה, לבנון ועיראק','רק מצרים','טורקיה ואיראן','בריטניה וצרפת'],a:0,e:'חמישה צבאות ערביים פלשו יום אחרי ההכרזה, עם מתנדבים ממדינות נוספות.'},
  {q:'כמה ישראלים נהרגו במלחמת העצמאות?',o:['כ-600','כ-60,000','כ-6,000, כאחוז מהיישוב','כ-600,000'],a:2,e:'זו המלחמה עם שיעור ההרוגים הגבוה ביותר בתולדות ישראל.'},
  {q:'מה היה ההישג של מבצע עובדה במרץ 1949?',o:['כיבוש באר שבע','הגעה לאום רשרש, היום אילת','פתיחת הדרך לירושלים','כיבוש נצרת'],a:1,e:'ב-10 במרץ 1949 הונף ״דגל הדיו״, דגל מאולתר שצויר בדיו.'},
  {q:'מה זה ״הקו הירוק״?',o:['גבול בין ישראל למצרים מ-1979','שם של כביש','גבול תוכנית החלוקה','קווי שביתת הנשק מ-1949'],a:3,e:'הוא נקרא כך כי סומן בצבע ירוק על המפות של הסכמי שביתת הנשק.'},
  {q:'מי שלט בגדה המערבית ובמזרח ירושלים אחרי 1949?',o:['מצרים','ישראל','ירדן','סוריה'],a:2,e:'ירדן שלטה בהם עד 1967, ומצרים שלטה ברצועת עזה.'},
  {q:'איך כל צד רואה את בעיית הפליטים של 1948?',o:['כל הצדדים מסכימים על הסיבות','הנרטיב הישראלי מדגיש שהצד הערבי פתח במלחמה ובריחה מפחד; הנרטיב הפלסטיני מדגיש גירוש. היסטוריונים מצאו שהיו שני הדברים','אין פליטים','רק האו״ם יודע'],a:1,e:'כ-700,000 פלסטינים הפכו לפליטים. הפלסטינים קוראים לכך ״הנכבה״, והוויכוח על הסיבות והיקפן נמשך.'},
  {q:'מה הייתה ״ההפוגה״?',o:['הפסקת אש זמנית שהאו״ם הכריז עליה','הסכם שלום','מבצע צבאי','שם של עיר'],a:0,e:'היו שתי הפוגות: ביוני–יולי 1948, ומ-18 ביולי, עם הפרות. בהן שני הצדדים התארגנו מחדש.'}],
 pass:5,
 gl:{b_invasion:['הפלישה','Arab invasion','כניסת צבאות מצרים, ירדן, סוריה, לבנון ועיראק לארץ ב-15 במאי 1948, יום אחרי הכרזת המדינה.'],
  b_idf:['צה״ל','IDF','צבא ההגנה לישראל. הוקם ב-26 במאי 1948 בפקודה של הממשלה הזמנית, ואיחד את ההגנה ואת שאר הארגונים.'],
  b_truce:['הפוגה','Truce','הפסקת אש זמנית. במלחמת העצמאות היו שתיים, בתיווך האו״ם.'],
  b_yoav:['מבצע יואב','Operation Yoav','מבצע באוקטובר 1948 שפרץ את הדרך לנגב, ובו נכבשה באר שבע.'],
  b_horev:['מבצע חורב','Operation Horev','מבצע בדצמבר 1948 – ינואר 1949 שדחק את הצבא המצרי מהנגב.'],
  b_uvda:['מבצע עובדה','Operation Uvda','המבצע האחרון במלחמה, במרץ 1949, שבו הגיע צה״ל לאום רשרש, היום אילת.'],
  b_armistice:['הסכמי שביתת הנשק','Armistice Agreements 1949','הסכמים שחתמה ישראל ב-1949 עם מצרים, לבנון, ירדן וסוריה. הם סיימו את הקרבות, אבל לא היו הסכמי שלום.'],
  b_greenline:['הקו הירוק','Green Line','קווי שביתת הנשק של 1949, שסומנו בירוק על המפות. הם היו גבולות ישראל עד 1967.'],
  b_refugees:['הפליטים הפלסטינים','Palestinian refugees','כ-700,000 ערבים שעזבו או גורשו מבתיהם במלחמה ולא הורשו לחזור. הסיבות שנויות במחלוקת.'],
  b_nakba:['נכבה','Nakba','״האסון״ בערבית: השם שהפלסטינים נותנים לתוצאות מלחמת 1948, ובעיקר לבעיית הפליטים.'],
  b_westbank:['הגדה המערבית','West Bank','השם שנתנה ירדן לחבלי יהודה ושומרון, שבשליטתה מ-1949 ועד 1967.']},
 glossKeys:['b_invasion','b_idf','b_truce','b_yoav','b_horev','b_uvda','b_armistice','b_greenline','b_refugees','b_nakba','b_westbank']
});
})();
