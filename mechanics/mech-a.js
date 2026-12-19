/* Mechanics course, module A (lessons 1-4): the engine */
window.XL=window.XL||[];
(function(){
const XL=window.XL;
const fmt=n=>Math.round(n).toLocaleString('he-IL');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const mix=(c1,c2,t)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)), A=p(c1), B=p(c2);return '#'+A.map((v,i)=>Math.round(lerp(v,B[i],clamp(t,0,1))).toString(16).padStart(2,'0')).join('');};
const T=(k,txt)=>`<button class="t" data-k="${k}">${txt}</button>`;

/* shared glossary entries */
const G={
 a_cyl:['צילינדר','Cylinder','צינור עבה וחלק בתוך גוש המנוע, שבו הבוכנה נעה למעלה ולמטה והדלק נשרף. ברוב המכוניות יש 3 או 4 צילינדרים.'],
 a_piston:['בוכנה','Piston','גליל מתכת שנע למעלה ולמטה בתוך הצילינדר. הגזים הבוערים דוחפים אותו, והוא מעביר את הכוח לטלטל.'],
 a_rings:['טבעות בוכנה','Piston rings','טבעות מתכת דקות סביב הבוכנה, שאוטמות בינה לבין דופן הצילינדר כדי שהגזים לא יברחו והשמן לא ייכנס לתא השריפה.'],
 a_rod:['טלטל','Connecting rod','מוט שמחבר את הבוכנה לגל הארכובה. הוא הופך את התנועה למעלה ולמטה לתנועה סיבובית.'],
 a_crank:['גל ארכובה','Crankshaft','הציר הראשי של המנוע, עם ״מרפקים״ שהטלטלים מחוברים אליהם. כשהבוכנות נדחפות, הוא מסתובב, וממנו הכוח יוצא לגלגלים.'],
 a_valve:['שסתום','Valve','״דלת״ בראש הצילינדר. שסתום היניקה מכניס תערובת, ושסתום הפליטה מוציא גזים שרופים. קפיץ סוגר אותו, וגל הזיזים פותח אותו.'],
 a_cam:['גל זיזים','Camshaft','ציר עם בליטות בצורת ביצה (זיזים). כשהוא מסתובב, כל זיז דוחף שסתום ופותח אותו בדיוק בזמן הנכון. הוא מסתובב בחצי מהמהירות של גל הארכובה.'],
 a_belt:['רצועת תזמון','Timing belt / chain','רצועה משוננת או שרשרת שמחברת את גל הארכובה לגל הזיזים, כדי שהשסתומים ייפתחו בדיוק בזמן. רצועה מחליפים לפי הוראות היצרן, לעתים קרובות כל 90,000 עד 150,000 ק״מ.'],
 a_plug:['מצת','Spark plug','רכיב שמוברג לראש הצילינדר. מתח גבוה קופץ בין שתי האלקטרודות שלו כניצוץ, ומדליק את התערובת.'],
 a_stroke:['פעימה','Stroke','תנועה אחת של הבוכנה מקצה לקצה, למעלה או למטה. במנוע ״ארבע פעימות״ כל מחזור עבודה לוקח ארבע תנועות כאלה, שהן שני סיבובים של גל הארכובה.'],
 a_tdc:['נקודה מתה עליונה','Top dead center (TDC)','הנקודה הגבוהה ביותר שהבוכנה מגיעה אליה. שם היא נעצרת לרגע ומשנה כיוון. ההפך הוא נקודה מתה תחתונה.'],
 a_head:['ראש מנוע','Cylinder head','החלק העליון של המנוע, שסוגר את הצילינדרים מלמעלה. בו נמצאים השסתומים, המצתים ולרוב גם גלי הזיזים.'],
 a_flywheel:['גלגל תנופה','Flywheel','גלגל כבד בקצה גל הארכובה. הוא אוגר תנופה ומחליק את הסיבוב בין פיצוץ לפיצוץ, ואליו מחובר המצמד.'],
 a_disp:['נפח מנוע','Engine displacement','הנפח שכל הבוכנות ״סורקות״ ביחד מלמטה ועד למעלה. מנוע 1.6 ליטר עם 4 צילינדרים הוא בערך 400 סמ״ק לכל צילינדר.'],
 a_cr:['יחס דחיסה','Compression ratio','פי כמה התערובת נדחסת: הנפח כשהבוכנה למטה חלקי הנפח כשהיא למעלה. במנועי בנזין זה בערך 10:1 עד 13:1.'],
 a_firing:['סדר הצתה','Firing order','הסדר שבו הצילינדרים מקבלים ניצוץ. במנוע 4 צילינדרים בשורה הנפוץ הוא 1-3-4-2, כדי שהכוח יתחלק באופן שווה.'],
 a_rpm:['סל״ד','RPM, revolutions per minute','סיבובים לדקה: כמה פעמים גל הארכובה מסתובב בדקה אחת. בסרק כ-800, בנסיעה רגילה 1,500 עד 3,000.'],
 a_intake:['סעפת יניקה','Intake manifold','מערכת הצינורות שמובילה את האוויר מהמצערת ומחלקת אותו לכל הצילינדרים.'],
 a_airfilter:['מסנן אוויר','Air filter','מסנן מנייר או בד בתחילת מערכת היניקה, שעוצר אבק וחול לפני שהם נכנסים למנוע ושוחקים אותו.'],
 a_throttle:['מצערת','Throttle body','שסתום בצורת דיסק בתוך צינור היניקה. דוושת הגז פותחת אותו ומכניסה יותר אוויר, והמחשב מוסיף דלק בהתאם.'],
 a_maf:['מד זרימת אוויר','Mass air flow sensor (MAF)','חיישן שמודד כמה אוויר נכנס למנוע בכל רגע, כדי שהמחשב ידע כמה דלק להזריק.'],
 a_injector:['מזרק דלק','Fuel injector','שסתום חשמלי קטן שמרסס דלק בלחץ, בטיפות זעירות. המחשב קובע כמה זמן הוא פתוח, ולפי זה כמה דלק נכנס.'],
 a_afr:['יחס אוויר-דלק','Air-fuel ratio (AFR)','כמה קילוגרם אוויר יש על כל קילוגרם דלק בתערובת. לבנזין היחס האידיאלי לשריפה מלאה הוא 14.7:1.'],
 a_stoich:['תערובת סטויכיומטרית','Stoichiometric mixture','התערובת שבה יש בדיוק מספיק חמצן כדי לשרוף את כל הדלק, בלי עודף משום צד. בבנזין: 14.7 חלקי אוויר לחלק דלק, לפי משקל.'],
 a_rich:['תערובת עשירה','Rich mixture','יותר דלק ממה שהאוויר יכול לשרוף. נותנת מעט יותר כוח ומקררת, אבל בזבזנית ומזהמת. בקיצון: עשן שחור.'],
 a_lean:['תערובת רזה','Lean mixture','פחות דלק ממה שהאוויר יכול לשרוף. חסכונית עד גבול מסוים, אבל חמה יותר, מייצרת תחמוצות חנקן, ובקיצון המנוע מגמגם.'],
 a_lambda:['למדא (λ)','Lambda','היחס בפועל חלקי היחס האידיאלי. λ=1 זו תערובת מושלמת, מתחת ל-1 עשירה, מעל 1 רזה.'],
 a_o2:['חיישן חמצן (חיישן למדא)','Oxygen / lambda sensor','חיישן בצינור הפליטה שמודד כמה חמצן נשאר בגזים. ממנו המחשב יודע אם התערובת עשירה או רזה, ומתקן אותה כל הזמן.'],
 a_ecu:['מחשב מנוע','Engine control unit (ECU)','המחשב של המנוע. הוא קורא עשרות חיישנים ומחליט מאות פעמים בשנייה כמה דלק להזריק ומתי להצית.'],
 a_coil:['סליל הצתה','Ignition coil','שנאי קטן שהופך את 12 הוולט של המצבר למתח של עשרות אלפי וולט, שקופץ במצת כניצוץ.'],
 a_timing:['תזמון הצתה','Ignition timing','מתי בדיוק המצת יורה, במעלות של גל הארכובה לפני נקודה מתה עליונה. מציתים קצת מוקדם, כי לשריפה לוקח זמן להתפתח.'],
 a_knock:['נקישות','Engine knock','שריפה לא מבוקרת: חלק מהתערובת מתפוצץ מעצמו בבת אחת, במקום להישרף בהדרגה מהניצוץ. נשמע כמו ״טק-טק״ מתכתי ויכול לפגוע בבוכנות.'],
 a_knocks:['חיישן נקישות','Knock sensor','מיקרופון קטן שמוברג לגוש המנוע. כשהוא ״שומע״ נקישות, המחשב מאחר את ההצתה מיד.'],
 a_octane:['אוקטן','Octane rating','מדד לעמידות של הדלק בפני הצתה עצמית תחת דחיסה. ככל שהמספר גבוה יותר, קשה יותר לגרום לו לנקישות. בישראל הבנזין הרגיל הוא 95.'],
 a_cat:['ממיר קטליטי','Catalytic converter','קופסה בצינור הפליטה עם כוורת מצופה מתכות יקרות (פלטינה, פלדיום, רודיום). היא הופכת גזים רעילים לגזים פחות מזיקים, ועובדת הכי טוב כשהתערובת קרובה מאוד ל-λ=1.'],
 a_coolant:['נוזל קירור','Coolant','תערובת של מים ונוזל נגד קפיאה (לרוב גליקול) שזורמת סביב המנוע ולוקחת ממנו חום. היא גם מעלה את נקודת הרתיחה ומגינה מחלודה.'],
 a_jacket:['מעילי קירור','Water jackets','תעלות יצוקות בתוך גוש המנוע וראש המנוע, סביב הצילינדרים, שבהן זורם נוזל הקירור.'],
 a_radiator:['רדיאטור','Radiator','מחליף חום בחזית הרכב: הרבה צינורות דקים וצלעות מתכת. האוויר שעובר דרכו מקרר את הנוזל שזורם בפנים.'],
 a_wpump:['משאבת מים','Water pump','משאבה שמסובבת רצועה מהמנוע (או מנוע חשמלי), ודוחפת את נוזל הקירור במעגל.'],
 a_thermo:['תרמוסטט','Thermostat','שסתום שנפתח לפי חום. כשהמנוע קר הוא סגור, כדי שהמנוע יתחמם מהר. בסביבות 90 מעלות הוא נפתח ושולח את הנוזל לרדיאטור.'],
 a_fan:['מאוורר קירור','Radiator fan','מאוורר חשמלי מאחורי הרדיאטור. הוא נדלק כשאין מספיק רוח מהנסיעה, למשל בפקק, ומושך אוויר דרך הרדיאטור.'],
 a_tempg:['מד חום מנוע','Coolant temperature gauge','המחוג או הנורה בלוח השעונים שמראים את חום נוזל הקירור. מחוג באמצע זה תקין. מחוג באדום: לעצור.'],
 a_cap:['מכסה רדיאטור','Pressure cap','מכסה עם קפיץ ששומר על לחץ במערכת, כך שהנוזל רותח רק בכ-120 מעלות ומעלה. לעולם לא פותחים אותו כשהמנוע חם.'],
 a_tank:['מיכל עודפים','Coolant reservoir','מיכל פלסטיק שקוף למחצה עם סימני MIN ו-MAX. שם בודקים ומוסיפים נוזל קירור, כשהמנוע קר.'],
 a_gasket:['אטם ראש','Head gasket','האטם בין גוש המנוע לראש המנוע. התחממות חזקה יכולה לעוות את הראש ו״לשרוף״ את האטם, תיקון יקר מאוד.'],
 a_oil:['שמן מנוע','Engine oil','שמן שיוצר שכבה דקה בין חלקי מתכת שנעים זה על זה, כדי שלא יישחקו. הוא גם מקרר, מנקה ואוטם.'],
 a_oilpump:['משאבת שמן','Oil pump','משאבה שמונעת מגל הארכובה, ודוחפת שמן בלחץ לכל המיסבים והחלקים הנעים.'],
 a_sump:['אגן שמן','Oil pan / sump','הקערה בתחתית המנוע, שבה השמן נאסף וממנה המשאבה שואבת אותו שוב.'],
 a_ofilter:['מסנן שמן','Oil filter','מיכל קטן עם נייר סינון, שתופס פירורי מתכת ולכלוך מהשמן. מחליפים אותו יחד עם השמן.'],
 a_bearing:['מיסב','Bearing','משטח חלק שעליו ציר מסתובב. במנוע, גל הארכובה והטלטלים מסתובבים על מיסבים ש״צפים״ על שכבת שמן דקה.'],
 a_visc:['צמיגות','Viscosity','כמה נוזל ״סמיך״. דבש צמיג, מים לא. שמן קר סמיך יותר משמן חם, וזה בדיוק מה שהמספרים על הבקבוק מתארים.'],
 a_dip:['מקל מדידה','Dipstick','מוט מתכת ארוך עם ידית צבעונית, שנכנס עד אגן השמן. שולפים, מנגבים, מכניסים שוב ושולפים, וקוראים את המפלס בין MIN ל-MAX.'],
 a_clutch:['מצמד','Clutch','שתי דסקיות שנלחצות זו לזו בכוח קפיץ ומחברות את המנוע לתיבת ההילוכים. לחיצה על דוושת המצמד מפרידה ביניהן.'],
 a_gearbox:['תיבת הילוכים','Gearbox / transmission','קופסה עם זוגות של גלגלי שיניים בגדלים שונים, שמאפשרת למנוע להסתובב במהירות הנוחה לו בכל מהירות נסיעה.'],
 a_ratio:['יחס העברה','Gear ratio','כמה סיבובים המנוע עושה על כל סיבוב אחד של הציר שיוצא מהתיבה. יחס 3.5:1 בהילוך ראשון מכפיל את הכוח פי 3.5 אבל מוריד את המהירות פי 3.5.'],
 a_final:['העברה סופית','Final drive','זוג גלגלי שיניים אחרי התיבה (בתוך הדיפרנציאל) שמוסיף עוד הכפלה קבועה, לרוב פי 3 עד 4.5.'],
 a_torque:['מומנט','Torque','כוח סיבובי: כמה חזק המנוע ״מסובב״. נמדד בניוטון-מטר. מומנט גבוה מרגישים כמשיכה חזקה מהמקום ובעלייה.'],
 a_hp:['הספק','Power (horsepower)','כמה עבודה המנוע עושה בכל שנייה: מומנט כפול מהירות סיבוב. נמדד בכוחות סוס או בקילוואט. קובע את המהירות המרבית.'],
 a_redline:['קו אדום','Redline','הסל״ד המרבי שהמנוע בנוי לו, מסומן באדום במד הסל״ד. מעבר לו המחשב חותך דלק.'],
 a_stall:['המנוע נחנק','Engine stall','המנוע כבה כי הסל״ד ירד נמוך מדי, בדרך כלל כשמשחררים מצמד בהילוך גבוה מדי או בלי גז.'],
 a_neutral:['הילוך סרק (ניוטרל)','Neutral','מצב שבו אף זוג גלגלי שיניים לא מחובר: המנוע מסתובב, אבל הכוח לא מגיע לגלגלים.'],
 a_auto:['תיבה אוטומטית','Automatic transmission','תיבה שמחליפה הילוכים בעצמה. הקלאסית משתמשת בממיר מומנט ובמערכות של גלגלי שיניים פלנטריים.'],
 a_tc:['ממיר מומנט','Torque converter','״מצמד נוזלי״: שני גלגלי טורבינה בתוך שמן. מנוע מסובב אחד, השמן מסובב את השני. כך אפשר לעמוד ברמזור בהילוך בלי שהמנוע ייחנק.'],
 a_planet:['גלגלי שיניים פלנטריים','Planetary gears','גלגל שמש במרכז, ״כוכבי לכת״ סביבו וטבעת חיצונית. כשבולמים חלק אחר בכל פעם מקבלים יחס העברה אחר.'],
 a_cvt:['תיבת CVT','Continuously variable transmission','תיבה בלי הילוכים קבועים: רצועת מתכת בין שתי פולי שמשנות קוטר, כך שהיחס משתנה ברצף.'],
 a_dsg:['תיבה כפולת מצמד','Dual-clutch (DSG)','תיבה רובוטית עם שני מצמדים: אחד להילוכים האי-זוגיים ואחד לזוגיים. ההילוך הבא כבר משולב מראש, וההחלפה לוקחת שבריר שנייה.'],
 a_kick:['קיקדאון','Kickdown','לחיצה מלאה על הגז בתיבה אוטומטית, שגורמת לה להוריד הילוך אחד או שניים מיד לטובת האצה.'],
 a_engbrake:['בלימת מנוע','Engine braking','כשמרימים את הרגל מהגז בהילוך, המנוע ״מתנגד״ ומאט את הרכב. בירידות ארוכות זה שומר על הבלמים.']
};
/* spread the right answers across positions (deterministic) */
const mixQ=(qs,seed)=>qs.map((q,i)=>{const t=[2,0,3,1,0,2,3,1][(i+seed)%8], o=q.o.slice(), c=o.splice(q.a,1)[0]; o.splice(t,0,c); return {...q,o,a:t};});
const pick=keys=>{const o={};keys.forEach(k=>o[k]=G[k]);return o;};

/* ===================== Lesson 1: four-stroke engine ===================== */
const L1K=['a_cyl','a_piston','a_rings','a_rod','a_crank','a_valve','a_cam','a_belt','a_plug','a_stroke','a_tdc','a_head','a_flywheel','a_disp','a_cr','a_firing','a_rpm'];
XL.push({n:1,
 intro:`<p>מתחת למכסה המנוע מתרחשים אלפי פיצוצים קטנים בכל דקה. כל אחד מהם קורה בתוך ${T('a_cyl','צילינדר')}: צינור מתכת חלק שבתוכו ${T('a_piston','בוכנה')} נעה למעלה ולמטה, אטומה בעזרת ${T('a_rings','טבעות בוכנה')}. הבוכנה מחוברת ב${T('a_rod','טלטל')} ל${T('a_crank','גל ארכובה')}, ממש כמו שהרגל שלך מחוברת לדוושה של אופניים: הברך עולה ויורדת, והדוושה מסתובבת.</p>
 <p>למעלה, ב${T('a_head','ראש המנוע')}, יש לכל צילינדר לפחות שני ${T('a_valve','שסתומים')}: אחד שמכניס אוויר ודלק, ואחד שמוציא גזים שרופים. את השסתומים פותח ${T('a_cam','גל זיזים')}, שמסתובב בחצי מהמהירות של גל הארכובה ומחובר אליו ב${T('a_belt','רצועת תזמון')}. בין השסתומים יושב ה${T('a_plug','מצת')}, שמייצר את הניצוץ.</p>
 <p>מחזור העבודה בנוי מארבע ${T('a_stroke','פעימות')}: <b>יניקה, דחיסה, פיצוץ ופליטה</b>. כל פעימה היא תנועה אחת של הבוכנה, כלומר חצי סיבוב של גל הארכובה, ולכן מחזור שלם לוקח שני סיבובים. רק פעימה אחת מתוך הארבע דוחפת. את שלוש האחרות ״משלם״ ${T('a_flywheel','גלגל התנופה')} הכבד, והצילינדרים האחרים שעובדים בתורות.</p>`,
 simTitle:'חתך של צילינדר בהילוך איטי',
 simText:`<p>הפעל, האט, או עבור פעימה אחר פעימה עם הכפתור. שים לב מתי כל שסתום נפתח, מתי המצת יורה (רגע לפני ${T('a_tdc','נקודה מתה עליונה')}), ולאן הבוכנה נעה. למטה רואים ארבעה צילינדרים שעובדים לפי ${T('a_firing','סדר ההצתה')} 1-3-4-2. עבור על כל ארבע הפעימות כדי לסמן את השלב.</p>`,
 simLabel:'הנעתי את המנוע',
 sim(el,done){
  const q=s=>el.querySelector(s);
  const ST=[
   {t:'יניקה',d:'שסתום היניקה פתוח והבוכנה יורדת. היא יוצרת תת-לחץ, ותערובת של אוויר ודלק נשאבת פנימה.',iv:'פתוח',ev:'סגור',dir:'יורדת ↓',c:'#5b9cff'},
   {t:'דחיסה',d:'שני השסתומים סגורים והבוכנה עולה. התערובת נדחסת לנפח קטן בערך פי 10 ומתחממת. רגע לפני הסוף, המצת יורה.',iv:'סגור',ev:'סגור',dir:'עולה ↑',c:'#a98bff'},
   {t:'פיצוץ',d:'התערובת נשרפת במהירות, הלחץ מזנק ודוחף את הבוכנה למטה בכוח. זו הפעימה היחידה שמייצרת כוח, ולכן קוראים לה גם ״פעימת עבודה״.',iv:'סגור',ev:'סגור',dir:'יורדת ↓',c:'#ff8a3d'},
   {t:'פליטה',d:'שסתום הפליטה פתוח והבוכנה עולה ודוחפת את הגזים השרופים החוצה, אל האגזוז. אחריה המחזור מתחיל מחדש.',iv:'סגור',ev:'פתוח',dir:'עולה ↑',c:'#9aa3ad'}];
  const cx=160,cy=300,R=44,L=118;
  const egg='M0,-13 C5,-13 8,-4 8,0 C8,5 4.5,8 0,8 C-4.5,8 -8,5 -8,0 C-8,-4 -5,-13 0,-13Z';
  el.innerHTML=`<div class="simgrid"><div class="stage">
   <svg viewBox="0 0 320 360" aria-label="חתך של צילינדר עם בוכנה, טלטל, גל ארכובה ושסתומים">
    <rect x="96" y="34" width="128" height="36" fill="#3a404a"/>
    <path id="m1pin" d="M178 70 V52 Q178 44 188 44 H320 V60 H206 Q202 60 202 64 V70 Z" fill="#1b2028"/>
    <path id="m1pex" d="M142 70 V52 Q142 44 132 44 H0 V60 H114 Q118 60 118 64 V70 Z" fill="#1b2028"/>
    <text x="300" y="38" text-anchor="middle" fill="#8fb0ff" font-size="12">יניקה</text>
    <text x="22" y="38" text-anchor="middle" fill="#c9ced6" font-size="12">פליטה</text>
    <rect x="100" y="70" width="12" height="194" fill="#4a515c"/><rect x="208" y="70" width="12" height="194" fill="#4a515c"/>
    <rect id="m1gas" x="112" y="70" width="96" height="40" fill="#5b9cff" opacity=".3"/>
    <g id="m1spark" opacity="0"><circle cx="160" cy="78" r="14" fill="#ffe27a" opacity=".55"/><path d="M160 66 L163 75 L172 78 L163 81 L160 90 L157 81 L148 78 L157 75Z" fill="#fff6c4"/></g>
    <circle cx="${cx}" cy="${cy}" r="52" fill="#262b33" stroke="#3a404a" stroke-width="2"/>
    <path id="m1cw" d="" fill="#4a515c"/>
    <line id="m1web" x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy-R}" stroke="#7a838e" stroke-width="18" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="8" fill="#aab1bb"/>
    <line id="m1rod" x1="${cx}" y1="140" x2="${cx}" y2="${cy-R}" stroke="#9aa3ad" stroke-width="12" stroke-linecap="round"/>
    <circle id="m1cpin" cx="${cx}" cy="${cy-R}" r="7" fill="#dfe3e8"/>
    <g id="m1pist"><rect x="113" y="0" width="94" height="44" rx="3" fill="#c3c9d1"/><line x1="113" x2="207" y1="8" y2="8" stroke="#6b737e" stroke-width="2"/><line x1="113" x2="207" y1="14" y2="14" stroke="#6b737e" stroke-width="2"/><circle id="m1wp" cx="160" cy="22" r="6" fill="#6b737e"/></g>
    <g id="m1vi"><line x1="190" y1="22" x2="190" y2="66" stroke="#c9ced6" stroke-width="4"/><path d="M178 70 L202 70 L196 65 L184 65Z" fill="#c9ced6"/></g>
    <g id="m1ve"><line x1="130" y1="22" x2="130" y2="66" stroke="#c9ced6" stroke-width="4"/><path d="M118 70 L142 70 L136 65 L124 65Z" fill="#c9ced6"/></g>
    <path id="m1ci" d="${egg}" fill="#8fb0ff"/><path id="m1ce" d="${egg}" fill="#aab1bb"/>
    <rect x="154" y="2" width="12" height="22" rx="3" fill="#eef0f3"/><rect x="151" y="24" width="18" height="10" fill="#9aa3ad"/><line x1="160" y1="34" x2="160" y2="72" stroke="#dfe3e8" stroke-width="3"/>
    <text id="m1lp" x="262" y="150" text-anchor="middle" fill="#eceef1" font-size="13">בוכנה</text>
    <text x="262" y="292" text-anchor="middle" fill="#eceef1" font-size="13">גל ארכובה</text>
    <text x="262" y="230" text-anchor="middle" fill="#aeb5be" font-size="13">טלטל</text>
    <text x="48" y="100" text-anchor="middle" fill="#aeb5be" font-size="13">צילינדר</text>
    <text x="48" y="118" text-anchor="middle" fill="#aeb5be" font-size="11" id="m1deg">0°</text>
   </svg>
   <p class="gstat" style="color:#aeb5be;margin:10px 0 2px">ארבעה צילינדרים, סדר הצתה 1-3-4-2</p>
   <svg viewBox="0 0 320 92" id="m1four" aria-label="ארבעה צילינדרים וסדר ההצתה"></svg>
  </div>
  <div class="panel">
   <div class="seg" id="m1st" role="group" aria-label="הפעימות">${ST.map((s,i)=>`<button data-i="${i}">${i+1}. ${s.t}</button>`).join('')}</div>
   <div class="big" id="m1name" style="margin-top:12px"></div>
   <p id="m1desc" style="min-height:96px"></p>
   <div class="hbars" style="margin-bottom:10px">
    <div><span>שסתום יניקה</span><b id="m1iv" style="grid-column:auto"></b></div>
    <div><span>שסתום פליטה</span><b id="m1ev" style="grid-column:auto"></b></div>
    <div><span>הבוכנה</span><b id="m1dir" style="grid-column:auto"></b></div>
   </div>
   <div class="row"><button class="btn ruby" id="m1play">השהה</button><button class="btn ghost" id="m1step">לפעימה הבאה ←</button></div>
   <div class="ctl"><label for="m1spd">מהירות <span id="m1spv"></span><input type="range" id="m1spd" min="0" max="100" value="30"></label></div>
   <p class="gstat" id="m1seen" aria-live="polite"></p>
  </div></div>`;
  let ph=0, playing=true, toGo=0, revs=.2, touched=false, fin=false; const seen=new Set();
  const four=q('#m1four'), XS={1:262,2:190,3:118,4:46}, OFF={1:0,2:540,3:180,4:360};
  four.innerHTML=[1,2,3,4].map(n=>`<rect x="${XS[n]-24}" y="8" width="4" height="54" fill="#4a515c"/><rect x="${XS[n]+20}" y="8" width="4" height="54" fill="#4a515c"/><rect x="${XS[n]-24}" y="4" width="48" height="6" fill="#3a404a"/><rect id="m1g${n}" x="${XS[n]-20}" y="10" width="40" height="10"/><rect id="m1p${n}" x="${XS[n]-19}" y="20" width="38" height="16" rx="2" fill="#c3c9d1"/><text x="${XS[n]}" y="78" text-anchor="middle" fill="#eceef1" font-size="13" font-weight="700">${n}</text><text id="m1t${n}" x="${XS[n]}" y="91" text-anchor="middle" fill="#aeb5be" font-size="11"></text>`).join('');
  const dist=th=>R*Math.cos(th)+Math.sqrt(L*L-(R*Math.sin(th))**2);
  const sp=()=>{const v=+q('#m1spd').value; revs=.08*Math.pow(25,v/100);
   q('#m1spv').textContent=`סיבוב אחד ב-${(1/revs).toFixed(1)} שניות · מנוע בסרק (800 סל״ד) מהיר פי ${Math.round(13.33/revs)}`;};
  q('#m1spd').addEventListener('input',()=>{touched=true;sp();}); sp();
  q('#m1play').onclick=()=>{touched=true; playing=!playing; toGo=0; q('#m1play').textContent=playing?'השהה':'הפעל';};
  const goStroke=i=>{touched=true; playing=false; q('#m1play').textContent='הפעל'; toGo=((i*180+90)-ph+720)%720; if(toGo<1)toGo=0;};
  q('#m1step').onclick=()=>goStroke((Math.floor(ph/180)+1)%4);
  q('#m1st').addEventListener('click',e=>{const b=e.target.closest('button'); if(b)goStroke(+b.dataset.i);});
  let lastS=-1;
  function draw(){
   const th=(ph%360)*Math.PI/180, s=Math.floor(ph/180)%4, f=(ph%180)/180;
   const px=cx+R*Math.sin(th), py=cy-R*Math.cos(th), wy=cy-dist(th), top=wy-22;
   q('#m1pist').setAttribute('transform',`translate(0 ${top.toFixed(1)})`);
   const rod=q('#m1rod'); rod.setAttribute('x2',px.toFixed(1)); rod.setAttribute('y2',py.toFixed(1)); rod.setAttribute('y1',wy.toFixed(1));
   const web=q('#m1web'); web.setAttribute('x2',px.toFixed(1)); web.setAttribute('y2',py.toFixed(1));
   q('#m1cpin').setAttribute('cx',px.toFixed(1)); q('#m1cpin').setAttribute('cy',py.toFixed(1));
   const a=th+Math.PI, cwx=cx+40*Math.sin(a), cwy=cy-40*Math.cos(a);
   q('#m1cw').setAttribute('d',`M${(cx+30*Math.sin(a-1.1)).toFixed(1)} ${(cy-30*Math.cos(a-1.1)).toFixed(1)} A44 44 0 0 1 ${(cx+30*Math.sin(a+1.1)).toFixed(1)} ${(cy-30*Math.cos(a+1.1)).toFixed(1)} L${cx} ${cy}Z`);
   q('#m1lp').setAttribute('y',(top+26).toFixed(1));
   const gas=q('#m1gas'); gas.setAttribute('height',Math.max(0,top-70).toFixed(1));
   let col,op;
   if(s==0){col='#5b9cff';op=.15+.35*f;} else if(s==1){col='#8f7bff';op=.5+.4*f;}
   else if(s==2){col=f<.5?mix('#ffe27a','#ff7a2f',f*2):mix('#ff7a2f','#7a5444',(f-.5)*2);op=.95-.35*f;} else {col='#8a929c';op=.55*(1-f)+.08;}
   gas.setAttribute('fill',col); gas.setAttribute('opacity',op.toFixed(2));
   q('#m1spark').setAttribute('opacity',(ph>=345&&ph<=372)?1:0);
   const li=ph<180?12*Math.sin(Math.PI*ph/180):0, le=ph>=540?12*Math.sin(Math.PI*(ph-540)/180):0;
   q('#m1vi').setAttribute('transform',`translate(0 ${li.toFixed(1)})`); q('#m1ve').setAttribute('transform',`translate(0 ${le.toFixed(1)})`);
   q('#m1pin').setAttribute('fill',li>1?'#2b4f8f':'#1b2028'); q('#m1pex').setAttribute('fill',le>1?'#59606b':'#1b2028');
   q('#m1ci').setAttribute('transform',`translate(190 14) rotate(${(ph/2+135).toFixed(1)})`);
   q('#m1ce').setAttribute('transform',`translate(130 14) rotate(${(ph/2+225).toFixed(1)})`);
   q('#m1deg').textContent=`גל ארכובה ${Math.round(ph%360)}° · מחזור ${Math.round(ph)}° מתוך 720°`;
   [1,2,3,4].forEach(n=>{const p2=(ph-OFF[n]+720)%720, t2=(p2%360)*Math.PI/180, u=(R+L-dist(t2))/(2*R), s2=Math.floor(p2/180)%4, y=20+u*26;
    q('#m1p'+n).setAttribute('y',y.toFixed(1)); const g=q('#m1g'+n); g.setAttribute('height',(y-10).toFixed(1)); g.setAttribute('fill',ST[s2].c); g.setAttribute('opacity',s2==2?.9:.45);
    q('#m1t'+n).textContent=ST[s2].t;});
   if(s!=lastS){lastS=s; const S=ST[s];
    q('#m1name').textContent=`${s+1}. ${S.t}`; q('#m1name').style.color=S.c; q('#m1desc').textContent=S.d;
    q('#m1iv').textContent=S.iv; q('#m1ev').textContent=S.ev; q('#m1dir').textContent=S.dir;
    q('#m1st').querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',i==s));}
   if(touched&&(toGo>0||!playing||revs<=.35)){seen.add(s);}
   q('#m1seen').textContent=fin?'ראית את כל ארבע הפעימות. מחזור שלם = שני סיבובים של גל הארכובה.':`פעימות שראית מקרוב: ${seen.size} מתוך 4`+(touched?'':' (התחל בכפתור ״לפעימה הבאה״)');
   if(!fin&&seen.size==4){fin=true; done();}
  }
  draw();
  window.__loop(el,dt=>{
   if(toGo>0){const d=Math.min(toGo,540*dt); toGo-=d; ph=(ph+d)%720;}
   else if(playing) ph=(ph+revs*360*dt)%720;
   draw();
  });
 },
 extra:`<h2>המנוע במספרים</h2>
 <div class="nums">
  <div><strong>2 סיבובים</strong><span>של גל הארכובה לכל מחזור של ארבע פעימות. לכן ב-3,000 ${T('a_rpm','סל״ד')} כל צילינדר מקבל ניצוץ 1,500 פעם בדקה.</span></div>
  <div><strong>400 סמ״ק</strong><span>בערך, הנפח של כל צילינדר במנוע 1.6 ליטר עם ארבעה צילינדרים. זה ה${T('a_disp','נפח')} שהבוכנה ״סורקת״.</span></div>
  <div><strong>10:1</strong><span>${T('a_cr','יחס דחיסה')} טיפוסי למנוע בנזין (ובמנועים חדשים עד 13:1). דחיסה גבוהה יותר = יעילות גבוהה יותר.</span></div>
  <div><strong>כ-30%</strong><span>מהאנרגיה שבדלק הופכת לתנועה במנוע בנזין רגיל. השאר יוצא כחום באגזוז ובמערכת הקירור.</span></div>
 </div>
 <p class="note">ערכים טיפוסיים ומעוגלים. במנועים מודרניים יעילים במיוחד, כמו בחלק מההיברידיים, היעילות המרבית מגיעה לכ-40%. בהדמיה תא השריפה מצויר גבוה מהמציאות כדי שיהיה קל לראות אותו.</p>`,
 gameTitle:'משחק בנייה: מטיפת דלק ועד סיבוב',gameLabel:'סידרתי את המחזור',
 gameText:'סדר את השלבים לפי הסדר שבו אנרגיה כימית בדלק הופכת לסיבוב של גל הארכובה, ומה קורה אחר כך.',
 game:{type:'order',done:'זה כל המחזור: שואבים, דוחסים, מציתים, נדחפים, מסובבים ופולטים.',cards:[
  {k:'a_g_in',t:'יניקה',d:'השסתום נפתח, תערובת נכנסת'},{k:'a_g_comp',t:'דחיסה',d:'הבוכנה עולה, הכול סגור'},{k:'a_g_spark',t:'ניצוץ',d:'המצת יורה ליד הנקודה העליונה'},{k:'a_g_pow',t:'התפשטות',d:'הגזים הבוערים דוחפים את הבוכנה'},{k:'a_g_crank',t:'סיבוב',d:'הטלטל מסובב את גל הארכובה'},{k:'a_g_ex',t:'פליטה',d:'הגזים השרופים יוצאים לאגזוז'}],
  hints:['במה מתחיל המחזור? קודם צריך להכניס משהו לצילינדר.','אחרי שהתערובת בפנים והשסתומים נסגרו, מה הבוכנה עושה לה?','התערובת דחוסה וחמה. מה מדליק אותה?','מה עושים הגזים הבוערים, שהלחץ שלהם מזנק?','הבוכנה נדחפת למטה. דרך מי הכוח מגיע לציר הראשי?','ומה עושים עם הגזים השרופים בסוף?'],
  goods:['','השסתומים נסגרו והתערובת נדחסת.','ניצוץ! השריפה מתחילה.','הלחץ דוחף את הבוכנה למטה.','הכוח הגיע לגל הארכובה.']},
 icons:{
  a_g_in:'<rect x="9" y="8" width="18" height="24" fill="none" stroke="#9aa3ad" stroke-width="2"/><path d="M30 4 L22 4 L22 12" fill="none" stroke="#5b9cff" stroke-width="3"/><path d="M18 14v10M14 20l4 4 4-4" fill="none" stroke="#5b9cff" stroke-width="2.5"/>',
  a_g_comp:'<rect x="9" y="4" width="18" height="28" fill="none" stroke="#9aa3ad" stroke-width="2"/><rect x="10" y="6" width="16" height="7" fill="#a98bff"/><rect x="10" y="14" width="16" height="10" fill="#c3c9d1"/><path d="M18 30v-4" stroke="#c3c9d1" stroke-width="3"/>',
  a_g_spark:'<rect x="15" y="2" width="6" height="12" rx="2" fill="#eef0f3"/><path d="M18 14v8" stroke="#9aa3ad" stroke-width="2"/><path d="M18 22l3 6 6 2-6 2-3 4-3-4-6-2 6-2z" fill="#ffd24a"/>',
  a_g_pow:'<rect x="9" y="4" width="18" height="28" fill="none" stroke="#9aa3ad" stroke-width="2"/><rect x="10" y="6" width="16" height="14" fill="#ff8a3d"/><rect x="10" y="20" width="16" height="9" fill="#c3c9d1"/><path d="M18 8v8M15 13l3 3 3-3" stroke="#fff" stroke-width="2" fill="none"/>',
  a_g_crank:'<circle cx="18" cy="18" r="13" fill="none" stroke="#9aa3ad" stroke-width="2.5"/><path d="M18 18 L26 10" stroke="#c3c9d1" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="18" r="3" fill="#fff"/><path d="M5 10a14 14 0 0 1 6-6" fill="none" stroke="#ff5c85" stroke-width="2.5"/>',
  a_g_ex:'<path d="M4 22h18a6 6 0 0 0 0-12" fill="none" stroke="#9aa3ad" stroke-width="5"/><circle cx="28" cy="26" r="4" fill="#8a929c" opacity=".8"/><circle cx="32" cy="18" r="3" fill="#8a929c" opacity=".5"/>'},
 quiz:mixQ([
  {q:'מה מחבר בין הבוכנה לגל הארכובה?',o:['גל הזיזים','הטלטל','המצת','השסתום'],a:1,e:'הטלטל מחובר בקצה אחד לבוכנה ובקצה השני ל״מרפק״ של גל הארכובה, והופך תנועה קווית לסיבוב.'},
  {q:'באיזו פעימה נוצר הכוח שמניע את הרכב?',o:['יניקה','דחיסה','פיצוץ (עבודה)','פליטה'],a:2,e:'רק בפעימת הפיצוץ הגזים הבוערים דוחפים את הבוכנה. בשלוש האחרות המנוע ״משקיע״ אנרגיה, שמגיעה מגלגל התנופה ומהצילינדרים האחרים.'},
  {q:'כמה סיבובים עושה גל הארכובה במחזור אחד של ארבע פעימות?',o:['חצי סיבוב','סיבוב אחד','שני סיבובים','ארבעה סיבובים'],a:2,e:'כל פעימה היא חצי סיבוב, אז ארבע פעימות הן שני סיבובים שלמים.'},
  {q:'איפה נמצאים שני השסתומים בזמן פעימת הדחיסה?',o:['שניהם פתוחים','רק היניקה פתוח','רק הפליטה פתוח','שניהם סגורים'],a:3,e:'כדי לדחוס את התערובת, הצילינדר חייב להיות אטום. שני השסתומים סגורים, וגם בזמן הפיצוץ.'},
  {q:'למה גל הזיזים מסתובב בחצי מהמהירות של גל הארכובה?',o:['כדי לחסוך בשמן','כי כל שסתום צריך להיפתח פעם אחת בכל שני סיבובים של גל הארכובה','כי הוא קטן יותר','זה לא נכון, הם באותה מהירות'],a:1,e:'מחזור שלם לוקח שני סיבובים, ובכל מחזור כל שסתום נפתח פעם אחת בלבד. לכן גל הזיזים עושה סיבוב אחד בכל שני סיבובים של גל הארכובה.'},
  {q:'מתי המצת יורה?',o:['באמצע היניקה','רגע לפני שהבוכנה מגיעה לנקודה המתה העליונה בסוף הדחיסה','כשהבוכנה בנקודה התחתונה','בזמן הפליטה'],a:1,e:'מציתים קצת לפני הנקודה העליונה, כי לשריפה לוקח זמן להתפתח. כך שיא הלחץ מגיע בדיוק כשהבוכנה מתחילה לרדת.'},
  {q:'למה במנוע ארבעה צילינדרים סדר ההצתה הוא 1-3-4-2 ולא 1-2-3-4?',o:['זה סתם מסורת','כדי לפזר את הדחיפות לאורך גל הארכובה ולהקטין רעידות','כי צילינדר 2 חלש יותר','כדי לחסוך דלק בעיר'],a:1,e:'כך שני צילינדרים סמוכים לא דוחפים אחד אחרי השני, והעומס על גל הארכובה מתחלק בצורה מאוזנת יותר.'},
  {q:'מה התפקיד של גלגל התנופה?',o:['לקרר את המנוע','לאגור תנופה ולהחליק את הסיבוב בין פיצוץ לפיצוץ','להצית את התערובת','לסנן את האוויר'],a:1,e:'גלגל כבד ממשיך להסתובב מכוח התנופה, ו״מושך״ את הבוכנות דרך הפעימות שלא מייצרות כוח. גם המצמד מחובר אליו.'}],0),
 pass:6,
 gl:pick(L1K), glossKeys:L1K
});

/* ===================== Lesson 2: fuel, air and spark ===================== */
const L2K=['a_airfilter','a_maf','a_throttle','a_intake','a_injector','a_afr','a_stoich','a_rich','a_lean','a_lambda','a_o2','a_ecu','a_coil','a_timing','a_knock','a_knocks','a_octane','a_cat'];
XL.push({n:2,
 intro:`<p>מנוע בנזין צריך שלושה דברים: אוויר, דלק וניצוץ, ובכמות מדויקת. האוויר נכנס דרך ${T('a_airfilter','מסנן האוויר')}, עובר ליד ${T('a_maf','מד זרימת אוויר')} שמודד כמה נכנס, ואז דרך ה${T('a_throttle','מצערת')}: כשאתה לוחץ על דוושת הגז אתה בעצם לא ״נותן דלק״, אתה פותח את המצערת ומכניס יותר אוויר. משם האוויר מתחלק בין הצילינדרים ב${T('a_intake','סעפת היניקה')}.</p>
 <p>את הדלק מוסיף ${T('a_injector','מזרק')}: שסתום חשמלי שמרסס בנזין בלחץ. ${T('a_ecu','מחשב המנוע')} יודע כמה אוויר נכנס, ופותח את המזרק בדיוק לזמן הנכון, כדי לשמור על ${T('a_afr','יחס אוויר-דלק')} של 14.7 קילוגרם אוויר לקילוגרם דלק. זו ה${T('a_stoich','תערובת הסטויכיומטרית')}, שבה כל הדלק נשרף וכל החמצן מנוצל. יותר דלק זו ${T('a_rich','תערובת עשירה')}, פחות דלק זו ${T('a_lean','תערובת רזה')}. מכונאים מדברים על ${T('a_lambda','למדא')}: λ=1 זה בדיוק 14.7:1.</p>
 <p>איך המחשב בודק את עצמו? ${T('a_o2','חיישן חמצן')} באגזוז ״מרחרח״ אם נשאר חמצן בגזים ומדווח, והמחשב מתקן עשרות פעמים בשנייה. את הניצוץ מייצר ${T('a_coil','סליל ההצתה')}, והמחשב בוחר גם את ${T('a_timing','תזמון ההצתה')}. הצתה מוקדמת מדי גורמת ל${T('a_knock','נקישות')}, ולכן חשוב גם ה${T('a_octane','אוקטן')} של הדלק, ו${T('a_knocks','חיישן נקישות')} מאזין להן כל הזמן. בישראל הבנזין הרגיל הוא 95.</p>`,
 simTitle:'מעבדת כיוון: תערובת והצתה',
 simText:`<p>אתה המחשב. הזז את יחס האוויר-דלק ואת תזמון ההצתה, ותראה מה קורה להספק, לצריכה ולמה שיוצא מהאגזוז. נסה למצוא כיוון שבו המנוע חזק, חסכוני, בלי נקישות, וה${T('a_cat','ממיר הקטליטי')} מנקה את הפליטה. אחר כך תן למחשב לעשות את זה ותראה איך הוא ״מתנדנד״ סביב λ=1.</p>`,
 simLabel:'כיוונתי תערובת והצתה',
 sim(el,done){
  const q=s=>el.querySelector(s);
  el.innerHTML=`<div class="simgrid"><div class="stage">
   <svg viewBox="0 0 360 230" aria-label="מערכת יניקה, צילינדר ואגזוז">
    <rect x="6" y="44" width="46" height="42" rx="6" fill="#3a404a"/><path d="M12 52h34M12 60h34M12 68h34M12 76h34" stroke="#59606b" stroke-width="2"/>
    <text x="29" y="102" text-anchor="middle" fill="#aeb5be" font-size="11">מסנן</text>
    <rect x="52" y="56" width="90" height="18" fill="#2a2f37"/>
    <line x1="88" y1="58" x2="96" y2="72" stroke="#c9ced6" stroke-width="3"/><text x="92" y="92" text-anchor="middle" fill="#aeb5be" font-size="11">מצערת</text>
    <g id="m2air"></g>
    <rect x="118" y="16" width="10" height="34" rx="3" fill="#c9ced6"/><text x="123" y="12" text-anchor="middle" fill="#aeb5be" font-size="11">מזרק</text>
    <path id="m2spray" d="M123 50 L114 70 L132 70Z" fill="#ffd24a" opacity=".5"/>
    <g id="m2cyl">
     <rect x="142" y="40" width="80" height="128" rx="4" fill="#1b2028" stroke="#59606b" stroke-width="5"/>
     <ellipse id="m2flame" cx="182" cy="78" rx="30" ry="24" fill="#7fb2ff" opacity=".8"/>
     <rect x="146" y="112" width="72" height="40" rx="3" fill="#c3c9d1"/>
     <rect x="177" y="20" width="10" height="22" rx="3" fill="#eef0f3"/>
     <text id="m2tk" x="182" y="196" text-anchor="middle" fill="#ff5c85" font-size="16" font-weight="700"></text>
    </g>
    <rect x="222" y="56" width="110" height="18" fill="#2a2f37" id="m2pipe"/>
    <rect x="238" y="44" width="8" height="14" fill="#9aa3ad"/><text x="242" y="38" text-anchor="middle" fill="#aeb5be" font-size="11">חיישן λ</text>
    <rect x="262" y="48" width="44" height="34" rx="8" fill="#4a515c" id="m2catb"/><text x="284" y="98" text-anchor="middle" fill="#aeb5be" font-size="11">ממיר</text>
    <g id="m2smoke"></g>
   </svg>
   <div class="chips" style="margin-top:8px"><span id="m2chipA" style="background:#1f232a;color:#eceef1;border-color:#3a404a"></span><span id="m2chipB" style="background:#1f232a;color:#eceef1;border-color:#3a404a"></span></div>
  </div>
  <div class="panel">
   <div class="big" id="m2big"></div>
   <p id="m2msg" style="min-height:76px" aria-live="polite"></p>
   <div style="display:grid;gap:8px">
    <div><div class="row" style="justify-content:space-between"><b>הספק</b><span class="gstat" id="m2pv"></span></div><div class="gauge"><i id="m2pg"></i></div></div>
    <div><div class="row" style="justify-content:space-between"><b>צריכת דלק</b><span class="gstat" id="m2cv"></span></div><div class="gauge"><i id="m2cg"></i></div></div>
    <div><div class="row" style="justify-content:space-between"><b>זיהום בפליטה</b><span class="gstat" id="m2ev"></span></div><div class="gauge"><i id="m2eg"></i></div></div>
   </div>
   <div class="ctl">
    <label for="m2afr">יחס אוויר-דלק <span id="m2afrv"></span><input type="range" id="m2afr" min="10" max="20" step="0.1" value="12"></label>
    <label for="m2adv">תזמון הצתה <span id="m2advv"></span><input type="range" id="m2adv" min="0" max="45" step="1" value="8"></label>
    <div><b>דלק</b><div class="seg" id="m2oct"><button data-o="95" class="on">95 אוקטן</button><button data-o="98">98 אוקטן</button></div></div>
    <div class="row"><button class="btn ruby" id="m2ecu">תן למחשב לכוון</button></div>
   </div>
  </div></div>`;
  let oct=95, ecu=false, mA=false, mB=false, fin=false, T0=0, R={}, puffs=[], spawn=0;
  const afrI=q('#m2afr'), advI=q('#m2adv');
  function model(afr,adv){
   const lam=afr/14.7;
   let mis=1; if(lam>1.3)mis=Math.max(.25,1-(lam-1.3)*4.5); if(lam<.72)mis=Math.max(.25,1-(.72-lam)*4.5);
   const pm=(1-1.6*(lam-.88)**2)*mis;
   const thr=(oct==95?30:33)+(lam<1?(1-lam)*15:-(lam-1)*12);
   const knock=adv>thr;
   let pt=1-((adv-26)/28)**2; if(knock)pt*=.85; pt=Math.max(.3,pt);
   const power=clamp(100*pm*pt,0,100);
   const eff=(lam<1?lam:1)*(1-.8*(lam-1.06)**2)*mis*pt;
   const cons=6/Math.max(.25,eff);
   const cat=Math.exp(-(((lam-1)/.035)**2));
   const co=Math.max(0,1-lam)*3.2, nox=Math.max(0,lam-.95)*2.2*(.6+adv/45);
   const raw=co+nox+(1-mis)*1.5+.08;
   const pol=clamp(raw*(1-.95*cat),0,1.2);
   return {lam,mis,power,knock,thr,cons,cat,co,nox,pol};
  }
  const setU=()=>{q('#m2afrv').textContent=`${(+afrI.value).toFixed(1)}:1 · λ=${(afrI.value/14.7).toFixed(2)}`; q('#m2advv').textContent=`${advI.value}° לפני נקודה מתה עליונה`;};
  function rd(){
   setU(); R=model(+afrI.value,+advI.value);
   q('#m2big').textContent=`λ = ${R.lam.toFixed(2)}`;
   q('#m2pv').textContent=Math.round(R.power)+'%'; q('#m2pg').style.width=R.power+'%';
   q('#m2cv').textContent=R.cons.toFixed(1)+' ליטר ל-100 ק״מ'; q('#m2cg').style.width=clamp((R.cons-5)/6*100,4,100)+'%';
   q('#m2ev').textContent=R.pol<.08?'נקי':R.pol<.3?'בינוני':'גבוה'; q('#m2eg').style.width=clamp(R.pol/1*100,3,100)+'%';
   let m='';
   if(R.knock) m='נקישות! ההצתה מוקדמת מדי לדלק הזה, והתערובת מתפוצצת מעצמה. במנוע אמיתי חיישן הנקישות היה גורם למחשב לאחר את ההצתה מיד.';
   else if(R.mis<.9) m=R.lam>1?'רזה מדי: אין מספיק דלק כדי שהתערובת תידלק כל פעם. המנוע מגמגם ומאבד כוח.':'עשירה מדי: יש כל כך הרבה דלק שהוא כבר לא נשרף. עשן שחור, ריח בנזין ומצתים מפויחים.';
   else if(R.lam<.95) m='תערובת עשירה: קצת יותר כוח וקירור, אבל צריכה גבוהה ופחמן חד-חמצני (CO) באגזוז. הממיר לא מצליח לנקות.';
   else if(R.lam>1.05) m='תערובת רזה: חסכונית יותר, אבל חמה, עם תחמוצות חנקן (NOx) שהממיר לא מנקה כשיש עודף חמצן.';
   else if(+advI.value<18) m='התערובת מצוינת, אבל ההצתה מאוחרת: השריפה עדיין נמשכת כשהבוכנה כבר יורדת, וחום הולך לאגזוז במקום לבוכנה.';
   else m='כיוון מצוין: תערובת סטויכיומטרית, הצתה בזמן, והממיר הקטליטי מנקה יותר מ-90% מהגזים המזיקים.';
   if(ecu) m='המחשב בשליטה: הוא קורא את חיישן החמצן ומתקן כל הזמן, ולכן λ מתנדנד מעט סביב 1. את ההצתה הוא מקדים עד קצת לפני גבול הנקישות.';
   q('#m2msg').textContent=m;
   const volt=R.lam<1?.8-Math.max(0,(R.lam-.99))*20:.1+Math.max(0,(1.01-R.lam))*20;
   q('#m2chipA').textContent=`חיישן λ: ${clamp(volt,.05,.9).toFixed(2)} וולט (${R.lam<1?'עשיר':'רזה'})`;
   q('#m2chipB').textContent=`ממיר קטליטי: ${Math.round(R.cat*95)}% ניקוי`;
   const flame=q('#m2flame');
   flame.setAttribute('fill',R.lam<.9?'#ffb020':R.lam>1.15?'#b9d4ff':'#7fb2ff');
   flame.setAttribute('opacity',(.25+.65*R.mis).toFixed(2));
   q('#m2spray').setAttribute('opacity',clamp(.9/R.lam-.3,.1,1).toFixed(2));
   q('#m2pipe').setAttribute('fill',R.lam>1.1?mix('#2a2f37','#7a2e1f',(R.lam-1.1)*3):'#2a2f37');
   q('#m2catb').setAttribute('fill',mix('#4a515c','#2f6b4a',R.cat));
   q('#m2tk').textContent=R.knock?'טק טק טק!':'';
   if(!fin&&((mA&&mB&&!R.knock&&R.cat>.6&&R.power>80&&+advI.value>=18)||(ecu&&(mA||mB)))){fin=true; done();}
  }
  afrI.addEventListener('input',()=>{mA=true;if(ecu)return;rd();});
  advI.addEventListener('input',()=>{mB=true;if(ecu)return;rd();});
  q('#m2oct').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b)return; oct=+b.dataset.o; q('#m2oct').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==b)); rd();
   if(oct==98&&!R.knock&&!ecu) q('#m2msg').textContent+=' שים לב: בלי להקדים את ההצתה, 98 אוקטן לא נותן כאן כלום. הוא רק מאפשר להקדים יותר בלי נקישות.';});
  q('#m2ecu').onclick=()=>{ecu=!ecu; afrI.disabled=ecu; advI.disabled=ecu; q('#m2ecu').textContent=ecu?'חזור לכיוון ידני':'תן למחשב לכוון'; rd();};
  rd();
  const air=q('#m2air'); air.innerHTML=Array.from({length:6},(_,i)=>`<circle r="2.5" fill="#8fb0ff" cy="${60+(i%3)*5}" cx="0"/>`).join('');
  const smoke=q('#m2smoke'), cyl=q('#m2cyl');
  window.__loop(el,dt=>{
   T0+=dt;
   if(ecu){afrI.value=(14.7*(1+.018*Math.sin(T0*5))).toFixed(1); advI.value=Math.round(Math.min(28,model(14.7,0).thr-2)); rd();}
   air.querySelectorAll('circle').forEach((c,i)=>c.setAttribute('cx',(56+((T0*60+i*15)%86)).toFixed(1)));
   cyl.setAttribute('transform',R.knock?`translate(${(Math.random()*3-1.5).toFixed(1)} ${(Math.random()*2-1).toFixed(1)})`:'');
   const fl=q('#m2flame'); fl.setAttribute('ry',(20+5*Math.sin(T0*18)).toFixed(1));
   spawn+=dt*(R.lam<.85?14:6);
   while(spawn>1){spawn--; puffs.push({x:332,y:65,vx:30+Math.random()*20,vy:-12-Math.random()*14,a:1,r:3});}
   puffs.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=dt*9;p.a-=dt*.8;}); puffs=puffs.filter(p=>p.a>0&&p.x<370);
   const dark=R.lam<.85||R.mis<.7, col=dark?'#2b2b2b':(R.pol>.3?'#8a929c':'#cfd6de'), base=dark?.85:(R.pol>.3?.5:.15);
   smoke.innerHTML=puffs.map(p=>`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.r.toFixed(1)}" fill="${col}" opacity="${(p.a*base).toFixed(2)}"/>`).join('');
  });
 },
 extra:`<h2>האוויר, הדלק והניצוץ במספרים</h2>
 <div class="nums">
  <div><strong>14.7:1</strong><span>קילוגרם אוויר לכל קילוגרם בנזין בתערובת סטויכיומטרית (λ=1).</span></div>
  <div><strong>כ-9,000 ליטר</strong><span>של אוויר צריך המנוע כדי לשרוף ליטר אחד של בנזין. אוויר קל מאוד, אז צריך הרבה ממנו.</span></div>
  <div><strong>20,000+ וולט</strong><span>מייצר סליל ההצתה מ-12 וולט של המצבר, ובמנועים מודרניים גם 40,000 וולט ויותר, כדי שהניצוץ יקפוץ בתוך גז דחוס.</span></div>
  <div><strong>95</strong><span>אוקטן: הבנזין הרגיל בישראל. 98 נמכר גם, אבל מועיל רק למנועים שתוכננו לו.</span></div>
 </div>
 <div class="two" style="margin-top:28px">
  <div class="card2"><h3>הזרקה לסעפת</h3><p>המזרק מרסס לתוך צינור היניקה, ממש לפני שסתום היניקה, בלחץ של כ-3 עד 4 בר. פשוט, שקט ואמין.</p></div>
  <div class="card2"><h3>הזרקה ישירה</h3><p>המזרק מרסס ישר לתוך הצילינדר, בלחץ של 100 עד 350 בר. מאפשר שליטה מדויקת יותר וחיסכון, ונפוץ במנועי טורבו מודרניים.</p></div>
 </div>
 <p class="note">המספרים בהדמיה למעלה הם מודל מפושט להמחשה. במנוע אמיתי ההספק הגבוה ביותר מתקבל בתערובת מעט עשירה (בערך λ=0.85 עד 0.9), והחיסכון הטוב ביותר מעט רזה, אבל רוב הזמן המחשב שומר על λ=1 בשביל הממיר הקטליטי.</p>`,
 gameTitle:'משחק אבחון: מה הבעיה?',gameLabel:'אבחנתי את כל התסמינים',
 gameText:'מכונאי טוב מזהה בעיה בתערובת או בהצתה לפי התסמינים. מיין כל תסמין לסיבה שלו.',
 game:{type:'sort',how:'הקש על תסמין, ואז על הסיבה הסבירה.',done:'עכשיו אתה ״מריח״ תערובת כמו מכונאי.',
  buckets:['תערובת עשירה מדי','תערובת רזה מדי','הצתה מוקדמת מדי או אוקטן נמוך'],
  items:[
   {t:'עשן שחור מהאגזוז',b:0,e:'דלק שלא נשרף יוצא כפיח שחור.',h:'פיח שחור הוא דלק שלא נשרף. ממה יש יותר מדי?'},
   {t:'ריח בנזין חזק מהאגזוז',b:0,e:'עודף דלק יוצא כמו שהוא.',h:'ריח בנזין אומר שהדלק לא נשרף. יש יותר מדי ממנו.'},
   {t:'מצתים שחורים ומפויחים',b:0,e:'פיח מצטבר כשאין מספיק חמצן לשרוף הכול.',h:'פיח הוא שארית של דלק שלא נשרף.'},
   {t:'המנוע מגמגם ומשתנק בסרק',b:1,e:'כשאין מספיק דלק, הניצוץ לא תמיד מצליח להדליק את התערובת.',h:'גמגום קורה כשהתערובת ״דלילה״ מכדי להידלק.'},
   {t:'דליפת אוויר בצינור יניקה',b:1,e:'אוויר שלא נמדד נכנס, והמחשב לא מוסיף לו דלק.',h:'אוויר נוסף שלא נמדד, בלי דלק נוסף. איזה צד זה מזיז?'},
   {t:'״טק-טק״ מתכתי בעלייה בגז מלא',b:2,e:'זה הצליל הקלאסי של נקישות.',h:'צליל מתכתי בעומס הוא סימן להתפוצצות עצמית.'},
   {t:'תדלקו בדלק באוקטן נמוך מהמומלץ',b:2,e:'דלק עם אוקטן נמוך נוטה להתפוצץ מעצמו, והמחשב נאלץ לאחר את ההצתה.',h:'אוקטן קשור לעמידות בפני נקישות.'},
   {t:'חיישן הנקישות מדווח שוב ושוב',b:2,e:'החיישן ״שומע״ נקישות, והמחשב מאחר את ההצתה.',h:'השם של החיישן כבר רומז.'}]},
 quiz:mixQ([
  {q:'מה היחס הסטויכיומטרי של אוויר לבנזין?',o:['1:1','5:1','14.7:1','100:1'],a:2,e:'14.7 קילוגרם אוויר על כל קילוגרם בנזין. ביחס הזה כל הדלק וכל החמצן מנוצלים.'},
  {q:'מה באמת קורה כשאתה לוחץ על דוושת הגז במכונית עם הזרקה?',o:['נפתח ברז דלק ישיר','המצערת נפתחת ונכנס יותר אוויר, והמחשב מוסיף דלק בהתאם','המצתים יורים חזק יותר','גל הזיזים מסתובב מהר יותר'],a:1,e:'הדוושה שולטת באוויר. המחשב מודד את האוויר ומתאים לו את כמות הדלק.'},
  {q:'λ=0.85 פירושו:',o:['תערובת עשירה','תערובת רזה','תערובת מושלמת','מנוע כבוי'],a:0,e:'למדא מתחת ל-1 אומר שיש פחות אוויר מהאידיאלי ביחס לדלק, כלומר עודף דלק: תערובת עשירה.'},
  {q:'מה תפקיד חיישן החמצן?',o:['למדוד את מפלס השמן','לבדוק כמה חמצן נשאר בפליטה, כדי שהמחשב יתקן את התערובת','לספק חמצן למנוע','לקרר את הממיר'],a:1,e:'לפי כמות החמצן שנשארה המחשב יודע אם התערובת עשירה או רזה, ומתקן כל הזמן.'},
  {q:'למה המחשב שומר רוב הזמן על λ=1 ולא על תערובת רזה וחסכונית?',o:['כי כך המנוע הכי חזק','כי הממיר הקטליטי מנקה את כל שלושת הגזים המזיקים רק בחלון צר סביב λ=1','כי אחרת הדלק נגמר','כי החוק אוסר תערובת עשירה בלבד'],a:1,e:'עם עודף דלק הממיר לא מנקה CO, ועם עודף חמצן הוא לא מנקה NOx. רק סביב λ=1 הוא מנקה את כולם.'},
  {q:'מה זה נקישות?',o:['רעש של שסתומים רופפים','התפוצצות עצמית של חלק מהתערובת, במקום שריפה הדרגתית מהניצוץ','צפצוף של רצועה','רעש של צמיג'],a:1,e:'לחץ וחום גבוהים מדי גורמים לחלק מהתערובת להתפוצץ בבת אחת. זה פוגע בבוכנות ונשמע כמו ״טק-טק״.'},
  {q:'במנוע שהיצרן ממליץ לו על 95, מה יקרה אם תתדלק 98?',o:['ההספק יקפוץ ב-20%','כמעט כלום: המחשב מכויל ל-95, ו-98 רק מאפשר להקדים הצתה שהמנוע לא מנצל','המנוע ייפגע','הצריכה תרד בחצי'],a:1,e:'אוקטן הוא עמידות בפני נקישות, לא ״אנרגיה נוספת״. רק מנוע שתוכנן ל-98 מנצל אותו.'},
  {q:'למה מציתים לפני שהבוכנה מגיעה לנקודה המתה העליונה?',o:['כדי לחסוך בחשמל','כי לשריפה לוקח זמן להתפתח, וצריך ששיא הלחץ יגיע כשהבוכנה מתחילה לרדת','כדי שהשסתומים ייסגרו','זו טעות, מציתים אחריה'],a:1,e:'השריפה נמשכת אלפיות שנייה. אם מציתים מוקדם במידה הנכונה, הלחץ המרבי דוחף את הבוכנה בדיוק ברגע הנכון.'}],3),
 pass:6,
 gl:pick(L2K), glossKeys:L2K
});

/* ===================== Lesson 3: cooling and lubrication ===================== */
const L3K=['a_coolant','a_jacket','a_wpump','a_thermo','a_radiator','a_fan','a_tempg','a_cap','a_tank','a_gasket','a_oil','a_oilpump','a_sump','a_ofilter','a_bearing','a_visc','a_dip'];
XL.push({n:3,
 intro:`<p>בתוך הצילינדר הגזים הבוערים מגיעים לרגע ליותר מ-2,000 מעלות, ובערך שליש מהאנרגיה של הדלק הופך לחום שהמנוע חייב להיפטר ממנו. את העבודה הזו עושה ${T('a_coolant','נוזל הקירור')}: ${T('a_wpump','משאבת מים')} דוחפת אותו דרך ${T('a_jacket','מעילי הקירור')} סביב הצילינדרים, שם הוא מתחמם, ומשם ל${T('a_radiator','רדיאטור')} בחזית הרכב, שם האוויר מקרר אותו.</p>
 <p>אבל מנוע גם לא אוהב להיות קר: בקור הוא שוחק יותר, צורך יותר ומזהם יותר. לכן יש ${T('a_thermo','תרמוסטט')}, שסתום שנשאר סגור עד שהמנוע מגיע לכ-90 מעלות, ורק אז שולח את הנוזל לרדיאטור. כשהרכב עומד בפקק ואין רוח, נדלק ${T('a_fan','מאוורר')} חשמלי. את כל זה אתה רואה ב${T('a_tempg','מד החום')} בלוח: מחוג באמצע זה בדיוק מה שאתה רוצה.</p>
 <p>החלק השני של הסיפור הוא ${T('a_oil','שמן המנוע')}. ${T('a_oilpump','משאבת שמן')} שואבת אותו מ${T('a_sump','אגן השמן')}, דוחפת אותו דרך ${T('a_ofilter','מסנן השמן')} ולכל ${T('a_bearing','מיסב')}, ושם הוא יוצר שכבה דקה שמונעת ממתכת לגעת במתכת. בלי שמן, מנוע נהרס תוך דקות. ובלי קירור, הוא מתעוות ושורף את ${T('a_gasket','אטם הראש')}.</p>`,
 simTitle:'מעבדת חום: תרמוסטט, מאוורר ותקלות',
 simText:`<p>התנע מנוע קר ובחר סוג נסיעה. ראה מתי התרמוסטט נפתח ומתי המאוורר נדלק. אחר כך הפעל תקלה ותראה איך מנוע מתחמם יתר על המידה. הזמן בהדמיה רץ בערך פי 40 מהר יותר מהמציאות. בלשונית השנייה תבדוק שמן כמו שבודקים בתחנת דלק, עם ${T('a_dip','מקל המדידה')}.</p>`,
 simLabel:'הפעלתי את מערכת הקירור',
 sim(el,done){
  const q=s=>el.querySelector(s);
  const MODES=[['idle','פקק / סרק',.25,.03],['city','עיר',.55,.35],['hwy','כביש מהיר',.8,1],['hill','עלייה בקיץ',1,.5]];
  el.innerHTML=`<div class="seg" id="m3tab" style="margin-bottom:12px"><button class="on" data-t="c">מערכת הקירור</button><button data-t="o">מקל השמן</button></div>
  <div id="m3cool" class="simgrid"><div class="stage">
   <svg viewBox="0 0 360 240" aria-label="מעגל הקירור: מנוע, תרמוסטט, רדיאטור, משאבה ומאוורר">
    <rect x="14" y="62" width="122" height="136" rx="10" fill="#4a515c"/>
    <rect x="28" y="76" width="22" height="60" rx="4" fill="#363c45"/><rect x="64" y="76" width="22" height="60" rx="4" fill="#363c45"/><rect x="100" y="76" width="22" height="60" rx="4" fill="#363c45"/>
    <text x="75" y="166" text-anchor="middle" fill="#eceef1" font-size="14">מנוע</text>
    <g id="m3steam" opacity="0"><circle cx="50" cy="48" r="10" fill="#e8ecf0" opacity=".5"/><circle cx="78" cy="38" r="13" fill="#e8ecf0" opacity=".4"/><circle cx="104" cy="50" r="9" fill="#e8ecf0" opacity=".5"/></g>
    <path id="m3top" d="M136 84 H232 Q244 84 244 72 V62" fill="none" stroke="#5b9cff" stroke-width="9"/>
    <path id="m3topf" d="M136 84 H232 Q244 84 244 72 V62" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-dasharray="4 10"/>
    <path id="m3bot" d="M246 206 V214 Q246 222 236 222 H170 Q160 222 160 212 V198" fill="none" stroke="#5b9cff" stroke-width="9"/>
    <path id="m3botf" d="M246 206 V214 Q246 222 236 222 H170 Q160 222 160 212 V198" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-dasharray="4 10"/>
    <path id="m3byp" d="M186 96 V190" fill="none" stroke="#5b9cff" stroke-width="5"/>
    <path id="m3bypf" d="M186 96 V190" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-dasharray="3 8"/>
    <circle cx="186" cy="84" r="13" fill="#2a2f37" stroke="#c9ced6" stroke-width="2"/><rect id="m3tv" x="176" y="82" width="20" height="4" rx="2" fill="#ffd24a"/>
    <text x="186" y="112" text-anchor="start" fill="#aeb5be" font-size="11" dx="-6">תרמוסטט</text>
    <circle cx="160" cy="190" r="13" fill="#2a2f37" stroke="#c9ced6" stroke-width="2"/><path id="m3imp" d="M160 180v20M150 190h20" stroke="#c9ced6" stroke-width="3"/>
    <text x="196" y="208" fill="#aeb5be" font-size="11" text-anchor="middle">משאבה</text>
    <rect x="236" y="56" width="62" height="152" rx="5" fill="#2a2f37" stroke="#7a838e" stroke-width="2"/>
    <g id="m3fins" stroke="#59606b" stroke-width="1.5">${Array.from({length:14},(_,i)=>`<line x1="240" x2="294" y1="${66+i*10}" y2="${66+i*10}"/>`).join('')}</g>
    <rect id="m3radc" x="240" y="60" width="54" height="144" fill="#5b9cff" opacity="0"/>
    <text x="267" y="50" text-anchor="middle" fill="#eceef1" font-size="13">רדיאטור</text>
    <g id="m3fan"><path d="M330 132 Q318 104 330 96 Q342 104 330 132Z M330 132 Q358 120 364 132 Q358 144 330 132Z M330 132 Q342 160 330 168 Q318 160 330 132Z M330 132 Q302 144 296 132 Q302 120 330 132Z" fill="#7a838e"/><circle cx="330" cy="132" r="5" fill="#c9ced6"/></g>
    <text x="330" y="190" text-anchor="middle" fill="#aeb5be" font-size="11" id="m3fant">מאוורר</text>
    <g id="m3wind"></g>
    <rect x="200" y="14" width="22" height="32" rx="4" fill="none" stroke="#aab1bb" stroke-width="2"/><rect id="m3lvl" x="202" y="16" width="18" height="28" fill="#5b9cff" opacity=".7"/>
    <text x="211" y="10" text-anchor="middle" fill="#aeb5be" font-size="10">מיכל</text>
   </svg>
  </div>
  <div class="panel">
   <div class="row" style="justify-content:space-between;align-items:center">
    <div><div class="big" id="m3temp"></div><p class="gstat" id="m3clock" style="margin:0"></p></div>
    <svg viewBox="0 0 120 70" style="width:130px" aria-label="מד חום מנוע"><path d="M14 62 A48 48 0 0 1 106 62" fill="none" stroke="#3a404a" stroke-width="10"/><path d="M14 62 A48 48 0 0 1 30 26" fill="none" stroke="#5b9cff" stroke-width="10"/><path d="M90 26 A48 48 0 0 1 106 62" fill="none" stroke="#ff5c85" stroke-width="10"/><text x="8" y="70" font-size="10" fill="currentColor">C</text><text x="106" y="70" font-size="10" fill="currentColor">H</text><line id="m3needle" x1="60" y1="62" x2="60" y2="22" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="62" r="4" fill="currentColor"/></svg>
   </div>
   <p id="m3msg" style="min-height:72px" aria-live="polite"></p>
   <div class="hbars" style="margin-bottom:6px">
    <div><span>תרמוסטט</span><b id="m3o" style="grid-column:auto"></b></div>
    <div><span>מאוורר</span><b id="m3f" style="grid-column:auto"></b></div>
    <div><span>נוזל קירור</span><b id="m3l" style="grid-column:auto"></b></div>
   </div>
   <b>סוג נסיעה</b><div class="seg" id="m3mode">${MODES.map((m,i)=>`<button data-i="${i}" class="${i==1?'on':''}">${m[1]}</button>`).join('')}</div>
   <div class="ctl" style="gap:2px">
    <b>תקלות</b>
    <label class="tog"><input type="checkbox" id="m3leak"> דליפה בצינור</label>
    <label class="tog"><input type="checkbox" id="m3stuck"> תרמוסטט תקוע סגור</label>
    <label class="tog"><input type="checkbox" id="m3fanx"> מאוורר שרוף</label>
    <div class="row" style="margin-top:8px"><button class="btn ghost" id="m3reset">מנוע קר, מערכת תקינה</button></div>
   </div>
  </div></div>
  <div id="m3oil" class="simgrid" hidden><div class="stage">
   <svg viewBox="0 0 320 130" aria-label="מקל מדידת שמן">
    <rect x="20" y="58" width="236" height="10" rx="3" fill="#aab1bb"/>
    <rect id="m3wet" x="20" y="58" width="60" height="10" rx="3" fill="#d9a62b"/>
    <path d="M256 50 h40 a10 10 0 0 1 10 10 v6 a10 10 0 0 1 -10 10 h-40z" fill="#ffb020"/>
    <line x1="60" y1="50" x2="60" y2="76" stroke="#eceef1" stroke-width="2"/><line x1="110" y1="50" x2="110" y2="76" stroke="#eceef1" stroke-width="2"/>
    <path d="M60 63 L110 63" stroke="#eceef1" stroke-width="1" stroke-dasharray="2 3"/>
    <text x="60" y="44" text-anchor="middle" fill="#eceef1" font-size="12">MIN</text><text x="110" y="44" text-anchor="middle" fill="#eceef1" font-size="12">MAX</text>
    <circle id="m3drop" cx="40" cy="96" r="16" fill="#d9a62b"/><text x="40" y="124" text-anchor="middle" fill="#aeb5be" font-size="11">טיפה על נייר</text>
    <text x="200" y="104" text-anchor="middle" fill="#aeb5be" font-size="12" id="m3lit"></text>
   </svg>
  </div>
  <div class="panel">
   <div class="big" id="m3obig"></div>
   <p id="m3omsg" style="min-height:72px" aria-live="polite"></p>
   <div class="ctl">
    <label for="m3ol">כמות שמן במנוע <span>מנוע עם קיבולת של כ-4 ליטר</span><input type="range" id="m3ol" min="2.5" max="5.5" step="0.1" value="4.2"></label>
    <label for="m3km">קילומטרים מאז החלפת שמן <span id="m3kmv"></span><input type="range" id="m3km" min="0" max="25000" step="500" value="3000"></label>
   </div>
   <p class="note">בודקים על משטח ישר, עם מנוע כבוי כמה דקות. שולפים, מנגבים, מכניסים עד הסוף ושולפים שוב.</p>
  </div></div>`;
  let Tc=25, L=1, fan=false, fanEver=false, opened=false, over=false, mode=1, acted=false, fin=false, simT=0, dash=0, ang=0;
  const tryDone=()=>{if(!fin&&acted&&opened&&(fanEver||over)){fin=true; done();}};
  q('#m3tab').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b)return; q('#m3tab').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==b)); q('#m3cool').hidden=b.dataset.t!='c'; q('#m3oil').hidden=b.dataset.t!='o';});
  q('#m3mode').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b)return; mode=+b.dataset.i; acted=true; q('#m3mode').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==b));});
  ['m3leak','m3stuck','m3fanx'].forEach(id=>q('#'+id).addEventListener('change',()=>{acted=true;}));
  q('#m3reset').onclick=()=>{Tc=25;L=1;fan=false;over=false;simT=0;['m3leak','m3stuck','m3fanx'].forEach(id=>q('#'+id).checked=false);};
  const tcol=t=>t<70?'#5b9cff':t<100?mix('#5b9cff','#ff8a3d',(t-70)/30):mix('#ff8a3d','#ff3b3b',(t-100)/20);
  function step(dt){ /* dt in sim seconds/40 units */
   const M=MODES[mode], leak=q('#m3leak').checked, stuck=q('#m3stuck').checked, fanx=q('#m3fanx').checked;
   if(leak) L=Math.max(0,L-dt*.025);
   let o=stuck?.04:clamp((Tc-88)/12,0,1);
   if(Tc>=102&&!fanx) fan=true; if(Tc<=97||fanx) fan=false; if(fan) fanEver=true;
   const air=M[3]+(fan?.38:0), Leff=L>.35?L:L*.25;
   const cool=.02*o*air*(Tc-30)*Leff + .002*(Tc-30);
   Tc=clamp(Tc+(M[2]-cool)/.07*dt,20,132);
   if(Tc>=90) opened=true; if(Tc>=118) over=true;
   return {o,air,leak,stuck,fanx};
  }
  let st={o:0};
  function rd(){
   q('#m3temp').textContent=Math.round(Tc)+'°C';
   q('#m3temp').style.color=Tc>=115?'#ff5c85':'';
   q('#m3needle').setAttribute('transform',`rotate(${(clamp((Tc-40)/90,0,1)*180-90).toFixed(1)} 60 62)`);
   const mm=Math.floor(simT/60); q('#m3clock').textContent=`זמן נסיעה בהדמיה: ${mm} דקות`;
   q('#m3o').textContent=st.stuck?'תקוע סגור!':st.o<=0?'סגור (המנוע עוד מתחמם)':st.o>=1?'פתוח לגמרי':`פתוח ${Math.round(st.o*100)}%`;
   q('#m3f').textContent=st.fanx?'שרוף':fan?'פועל':'כבוי';
   q('#m3l').textContent=Math.round(L*100)+'%'+(L<.5?' · חסר!':'');
   let m;
   if(Tc>=118) m='התחממות יתר! עצור בצד בבטחה וכבה את המנוע. לעולם אל תפתח את מכסה הרדיאטור כשהמנוע חם: הנוזל בלחץ ויכול להתיז ולכוות. נסיעה כך עלולה לשרוף את אטם הראש.';
   else if(Tc>=108) m='המחוג מטפס לאדום. '+(st.leak&&L<.5?'הנוזל דלף, ואין מספיק כדי להעביר חום.':st.stuck?'התרמוסטט לא נפתח, והנוזל החם לא מגיע לרדיאטור.':st.fanx&&MODES[mode][3]<.4?'בלי רוח מנסיעה ובלי מאוורר, הרדיאטור לא מקרר.':'');
   else if(Tc<88) m='המנוע עדיין מתחמם. התרמוסטט סגור, והנוזל מסתובב רק בתוך המנוע דרך מעקף קצר, כדי להגיע מהר לחום העבודה.';
   else if(fan) m='המאוורר פועל: אין מספיק רוח מהנסיעה, אז הוא מושך אוויר דרך הרדיאטור. כשהחום יורד הוא ייכבה.';
   else m='חום עבודה תקין. התרמוסטט פתוח בדיוק כמה שצריך, והנוזל החם עובר דרך הרדיאטור.';
   q('#m3msg').textContent=m;
   const c=tcol(Tc); ['#m3top','#m3bot','#m3byp'].forEach(s=>q(s).setAttribute('stroke',c));
   q('#m3radc').setAttribute('fill',c); q('#m3radc').setAttribute('opacity',(.15+.5*st.o).toFixed(2));
   q('#m3tv').setAttribute('transform',`rotate(${(st.o*80).toFixed(0)} 186 84)`);
   q('#m3lvl').setAttribute('height',(28*L).toFixed(1)); q('#m3lvl').setAttribute('y',(16+28*(1-L)).toFixed(1));
   q('#m3fant').textContent=st.fanx?'מאוורר (שרוף)':fan?'מאוורר: פועל':'מאוורר';
   q('#m3steam').setAttribute('opacity',Tc>=118?1:0);
   tryDone();
  }
  window.__loop(el,dt=>{
   if(q('#m3cool').hidden)return;
   simT+=dt*40; st=step(dt); rd();
   dash+=dt*30; const fr=st.stuck?.04:st.o;
   q('#m3topf').setAttribute('stroke-dashoffset',(-dash*fr*L).toFixed(1)); q('#m3botf').setAttribute('stroke-dashoffset',(-dash*fr*L).toFixed(1));
   q('#m3bypf').setAttribute('stroke-dashoffset',(-dash*(1-fr)*L).toFixed(1));
   q('#m3imp').setAttribute('transform',`rotate(${(dash*12%360).toFixed(0)} 160 190)`);
   ang+=dt*(fan?900:MODES[mode][3]*200); q('#m3fan').setAttribute('transform',`rotate(${(ang%360).toFixed(0)} 330 132)`);
   const w=st.air; q('#m3wind').innerHTML=w>.1?[0,1,2].map(i=>{const x=372-((dash*3*w+i*40)%120);return `<path d="M${x.toFixed(0)} ${100+i*20} h-18" stroke="#8fb0ff" stroke-width="2" opacity=".6"/>`}).join(''):'';
  });
  /* oil tab */
  function oil(){
   const l=+q('#m3ol').value, km=+q('#m3km').value, x=60+(l-3.5)*50;
   q('#m3wet').setAttribute('width',clamp(x-20,0,236).toFixed(1));
   const c=km<8000?mix('#d9a62b','#8a5a1c',km/8000):mix('#8a5a1c','#1a1410',(km-8000)/10000);
   q('#m3wet').setAttribute('fill',c); q('#m3drop').setAttribute('fill',c);
   q('#m3kmv').textContent=fmt(km)+' ק״מ';
   q('#m3obig').textContent=l<3.5?'חסר שמן':l>4.6?'יותר מדי':'מפלס תקין';
   q('#m3lit').textContent=l<3.5?`חסרים כ-${(3.9-l).toFixed(1)} ליטר`:l>4.6?`עודף של כ-${(l-4.5).toFixed(1)} ליטר`:'בין הקווים';
   let m=l<3.5?'מתחת ל-MIN: הוסף שמן מאותו סוג, מעט בכל פעם, ובדוק שוב. אם השמן נעלם, צריך לברר אם יש דליפה או שהמנוע שורף שמן.':l>4.6?'מעל ה-MAX: יותר מדי שמן. גל הארכובה עלול להקציף אותו, והלחץ העודף פוגע באטמים. כדאי לשאוב את העודף.':'המפלס בין הקווים. המרחק בין MIN ל-MAX הוא בערך ליטר אחד.';
   m+=km>15000?' והשמן כהה ועבר הרבה קילומטרים: הגיע הזמן להחליף שמן ומסנן.':km<1000?' השמן חדש: צבע ענבר שקוף.':km>8000?' השמן כבר כהה, וזה נורמלי. מחליפים לפי ק״מ ולפי זמן, לא לפי צבע.':'';
   q('#m3omsg').textContent=m;
  }
  q('#m3ol').addEventListener('input',oil); q('#m3km').addEventListener('input',oil); oil();
 },
 extra:`<h2>מה כתוב על בקבוק השמן: 5W-30</h2>
 <div class="two">
  <div class="card2"><h3>5W: בחורף</h3><p>W זה Winter. המספר שלפני ה-W מתאר איך השמן מתנהג בקור. ככל שהוא נמוך יותר, השמן זורם טוב יותר בהתנעה קרה, ומגיע מהר יותר לכל המיסבים. רוב השחיקה של מנוע קורה בשניות הראשונות אחרי התנעה.</p></div>
  <div class="card2"><h3>30: כשהמנוע חם</h3><p>המספר השני מתאר את ה${T('a_visc','צמיגות')} בחום עבודה של 100 מעלות. מספר גבוה יותר אומר שמן ״סמיך״ יותר שיוצר שכבה עבה יותר. היצרן קובע איזה צמיגות מתאימה למנוע, וכתוב בספר הרכב.</p></div>
 </div>
 <div class="nums" style="margin-top:28px">
  <div><strong>כשליש</strong><span>מאנרגיית הדלק יוצא כחום דרך מערכת הקירור, ובערך שליש נוסף דרך האגזוז.</span></div>
  <div><strong>90-105°C</strong><span>חום עבודה תקין של נוזל הקירור ברוב המכוניות המודרניות.</span></div>
  <div><strong>כ-120°C</strong><span>נקודת הרתיחה של נוזל קירור בלחץ, בזכות ${T('a_cap','מכסה הרדיאטור')}. בלי לחץ, מים רותחים ב-100.</span></div>
  <div><strong>15,000 ק״מ</strong><span>או פעם בשנה: מרווח החלפת שמן נפוץ. יש יצרנים שמבקשים 10,000 ויש שמאפשרים יותר. תמיד לפי ספר הרכב.</span></div>
 </div>
 <p class="note">את נוזל הקירור בודקים ב${T('a_tank','מיכל העודפים')} כשהמנוע קר, בין MIN ל-MAX. הנתונים מעוגלים, וההדמיה מפשטת את המערכת: במנוע אמיתי יש גם רדיאטור קטן לחימום התא ולפעמים משאבה חשמלית.</p>`,
 gameTitle:'משחק בנייה: מסלול נוזל הקירור',gameLabel:'הרכבתי את מעגל הקירור',
 gameText:'מנוע חם, התרמוסטט פתוח. סדר את התחנות לפי הסדר שבו טיפה של נוזל קירור עוברת בהן, החל מהמשאבה.',
 game:{type:'order',done:'וחוזר חלילה, עשרות פעמים בדקה. זה מה שמחזיק את המחוג באמצע.',cards:[
  {k:'a_c_pump',t:'משאבת מים',d:'דוחפת את הנוזל במעגל'},{k:'a_c_block',t:'גוש המנוע',d:'מעילי קירור סביב הצילינדרים'},{k:'a_c_head',t:'ראש המנוע',d:'סביב תאי השריפה והשסתומים'},{k:'a_c_thermo',t:'תרמוסטט',d:'פתוח, כי המנוע חם'},{k:'a_c_rad',t:'רדיאטור',d:'האוויר מקרר את הנוזל'}],
  hints:['מה מניע את הנוזל? מתחילים במשאבה.','לאן המשאבה דוחפת את הנוזל הקר? למקום שצריך לקרר.','מגוש המנוע הנוזל עולה למעלה, לחלק העליון של המנוע.','הנוזל יוצא מהמנוע חם. מי מחליט אם הוא ילך לרדיאטור?','והתחנה האחרונה, שבה הנוזל מתקרר לפני שחוזר למשאבה?'],
  goods:['','הנוזל נכנס לגוש המנוע וסופג חום.','עכשיו הוא עובר סביב תאי השריפה.','התרמוסטט פתוח ומעביר אותו הלאה.']},
 icons:{
  a_c_pump:'<circle cx="18" cy="18" r="13" fill="none" stroke="#9aa3ad" stroke-width="2.5"/><path d="M18 6v24M6 18h24M10 10l16 16M26 10L10 26" stroke="#5b9cff" stroke-width="2"/>',
  a_c_block:'<rect x="4" y="8" width="28" height="22" rx="3" fill="#4a515c"/><rect x="8" y="12" width="5" height="12" fill="#5b9cff"/><rect x="16" y="12" width="5" height="12" fill="#5b9cff"/><rect x="24" y="12" width="5" height="12" fill="#5b9cff"/>',
  a_c_head:'<rect x="4" y="16" width="28" height="14" rx="2" fill="#4a515c"/><rect x="4" y="8" width="28" height="8" rx="2" fill="#7a838e"/><path d="M10 12h16" stroke="#ff8a3d" stroke-width="3"/>',
  a_c_thermo:'<circle cx="18" cy="18" r="12" fill="#2a2f37" stroke="#c9ced6" stroke-width="2"/><rect x="9" y="16" width="18" height="4" rx="2" fill="#ffd24a" transform="rotate(50 18 18)"/>',
  a_c_rad:'<rect x="6" y="4" width="24" height="28" rx="2" fill="#2a2f37" stroke="#9aa3ad" stroke-width="2"/><path d="M9 9h18M9 14h18M9 19h18M9 24h18M9 29h18" stroke="#59606b" stroke-width="1.5"/><path d="M2 12h4M2 20h4" stroke="#8fb0ff" stroke-width="2"/>'},
 quiz:mixQ([
  {q:'למה צריך תרמוסטט? הרי מנוע צריך קירור.',o:['כדי לחסוך בנוזל קירור','כדי שהמנוע יגיע מהר לחום העבודה, ולא יעבוד קר: קור מגביר שחיקה, צריכה וזיהום','כדי למדוד את החום בשביל הלוח','כדי שהמאוורר לא יפעל אף פעם'],a:1,e:'כשהמנוע קר התרמוסטט סגור, והנוזל לא הולך לרדיאטור. רק בסביבות 90 מעלות הוא נפתח.'},
  {q:'אתה בפקק ארוך ביום חם, והמחוג עולה מעט ואז חוזר. מה קרה?',o:['התרמוסטט נשבר','המאוורר נדלק, משך אוויר דרך הרדיאטור וכבה כשהחום ירד','המנוע כבה','זו נזילה'],a:1,e:'בעמידה אין רוח מהנסיעה, אז המאוורר החשמלי עושה את העבודה. ככה הוא אמור לעבוד.'},
  {q:'בנסיעה בכביש מהיר המאוורר בדרך כלל כבוי. למה?',o:['הוא נשרף','האוויר שזורם מהנסיעה מקרר את הרדיאטור מספיק','המנוע לא מתחמם בכביש מהיר','הוא עובד רק בחורף'],a:1,e:'במהירות גבוהה הרבה אוויר עובר דרך הרדיאטור, ואין צורך במאוורר.'},
  {q:'המחוג מטפס לאדום ויוצא אדים. מה הדבר הנכון לעשות?',o:['לפתוח מיד את מכסה הרדיאטור ולשפוך מים קרים','לעצור בצד בבטחה, לכבות את המנוע ולחכות שיתקרר לפני שבודקים','להמשיך לנסוע מהר יותר כדי שהרוח תקרר','להדליק מזגן'],a:1,e:'מכסה פתוח על מנוע חם עלול להתיז נוזל רותח. נסיעה בהתחממות יתר עלולה לעוות את ראש המנוע ולשרוף את אטם הראש.'},
  {q:'מה המשמעות של ״5W״ ב-5W-30?',o:['5 ליטר שמן','כמה טוב השמן זורם בקור: מספר נמוך יותר זורם טוב יותר בהתנעה קרה','5,000 קילומטרים','5 אחוז מים'],a:1,e:'W זה Winter. המספר הזה מתאר את ההתנהגות בקור, והמספר השני את הצמיגות בחום עבודה.'},
  {q:'איפה צריך להיות מפלס השמן על מקל המדידה?',o:['מתחת ל-MIN, זה חוסך','בין MIN ל-MAX','כמה שיותר מעל MAX','לא משנה'],a:1,e:'חסר שמן פוגע בשימון, ועודף שמן עלול להקציף אותו ולפגוע באטמים. בין הקווים זה המקום. ביניהם יש בערך ליטר.'},
  {q:'מה תפקיד מכסה הרדיאטור?',o:['רק למנוע לכלוך','לשמור על לחץ במערכת, כדי שנקודת הרתיחה של הנוזל תעלה לכ-120 מעלות','לשחרר אוויר כל הזמן','למדוד חום'],a:1,e:'בלחץ, נוזל רותח בחום גבוה יותר. ככה המנוע יכול לעבוד בכ-90 עד 105 מעלות בלי שהנוזל ירתח.'},
  {q:'מה עושה השמן במיסבים של גל הארכובה?',o:['מקרר רק את הבוכנות','יוצר שכבה דקה שהציר ״צף״ עליה, כך שמתכת לא נוגעת במתכת','מדליק את התערובת','מנקה את הרדיאטור'],a:1,e:'משאבת השמן דוחפת שמן בלחץ למיסבים. השכבה הזו דקה משערה, ובלעדיה המיסבים נהרסים תוך דקות.'}],5),
 pass:6,
 gl:pick(L3K), glossKeys:L3K
});

/* ===================== Lesson 4: clutch and gearbox ===================== */
const L4K=['a_clutch','a_gearbox','a_ratio','a_final','a_torque','a_hp','a_rpm','a_redline','a_stall','a_neutral','a_engbrake','a_auto','a_tc','a_planet','a_cvt','a_dsg','a_kick'];
XL.push({n:4,
 intro:`<p>מנוע בנזין עובד טוב רק בטווח מסוים של ${T('a_rpm','סל״ד')}: בערך מ-1,000 ועד 6,500 סיבובים בדקה. מתחת לזה הוא נחנק, ומעל זה הוא מגיע ל${T('a_redline','קו האדום')}. אבל הגלגלים צריכים להסתובב לאט מאוד ביציאה מרמזור, ומהר מאוד בכביש מהיר. מי מגשר על הפער? ${T('a_gearbox','תיבת ההילוכים')}.</p>
 <p>כל הילוך הוא זוג גלגלי שיניים עם ${T('a_ratio','יחס העברה')} אחר. בהילוך ראשון גלגל קטן מסובב גלגל גדול: המנוע מסתובב פי 3.5 מהר יותר מהציר שיוצא מהתיבה, וה${T('a_torque','מומנט')}, הכוח הסיבובי, מוכפל פי 3.5. זה מה שצריך כדי לצאת מהמקום או לטפס. בהילוך חמישי היחס קטן מ-1: פחות כוח, הרבה מהירות. אחרי התיבה יש עוד ${T('a_final','העברה סופית')} קבועה. שים לב: ההילוך מכפיל מומנט, אבל לא מוסיף ${T('a_hp','הספק')}.</p>
 <p>בין המנוע לתיבה יושב ה${T('a_clutch','מצמד')}. כשלוחצים על הדוושה השמאלית הוא מנתק את המנוע מהתיבה, כדי שאפשר יהיה להחליף הילוך או לעמוד במקום בלי ש${T('a_stall','המנוע ייחנק')}. בתיבה אוטומטית את התפקיד הזה עושה ${T('a_tc','ממיר מומנט')} או מצמדים שהמחשב מפעיל.</p>`,
 simTitle:'סע בעצמך: הילוכים, סל״ד ועלייה',
 simText:`<p>צא מהמקום בהילוך ראשון, לחץ על הגז והעלה הילוכים. נסה לצאת בהילוך שלישי, לטפס בעלייה בהילוך חמישי, או להוריד הילוך במהירות גבוהה, ותראה מה קורה. בהילוך 1 ו-2 ההדמיה ״עובדת עם המצמד״ בשבילך, כמו נהג טוב. ב${T('a_neutral','הילוך סרק')} הכוח לא מגיע לגלגלים. ב${T('a_auto','תיבה אוטומטית')} לחיצה מלאה על הגז עושה ${T('a_kick','קיקדאון')}, והרמת הרגל בהילוך נותנת ${T('a_engbrake','בלימת מנוע')}. הגע ל-50 קמ״ש עם כמה העברות הילוך כדי לסמן את השלב.</p>`,
 simLabel:'נהגתי עם הילוכים',
 sim(el,done){
  const q=s=>el.querySelector(s);
  const GR=[0,3.5,2.0,1.35,1.0,.8], FD=4, CIRC=1.9, M=1300;
  const TQ=[[0,0],[800,95],[2000,130],[4000,150],[5500,140],[6500,120],[8000,100]];
  const tq=r=>{for(let i=1;i<TQ.length;i++)if(r<=TQ[i][0]){const a=TQ[i-1],b=TQ[i];return lerp(a[1],b[1],(r-a[0])/(b[0]-a[0]));}return 100;};
  el.innerHTML=`<div class="simgrid"><div class="stage">
   <svg viewBox="0 0 360 260" aria-label="כביש, מכונית, מד סל״ד ומד מהירות">
    <g id="m4world">
     <rect x="-120" y="92" width="600" height="80" fill="#2a2f37"/>
     <g id="m4dash"></g><g id="m4poles"></g>
     <g transform="translate(150 0)">
      <path d="M0 84 L6 70 Q10 64 20 64 L30 64 L42 52 Q46 48 54 48 L74 48 Q82 48 86 56 L92 66 L102 68 Q108 70 108 78 L108 84Z" fill="#ff5c85"/>
      <path d="M46 54 L54 54 L54 64 L38 64Z M58 54 L74 54 Q78 54 80 58 L84 64 L58 64Z" fill="#9ec3ff" opacity=".8"/>
      <g id="m4w1" transform="translate(24 86)"><circle r="11" fill="#111"/><circle r="5" fill="#aab1bb"/><line x1="-9" y1="0" x2="9" y2="0" stroke="#aab1bb" stroke-width="2"/></g>
      <g id="m4w2" transform="translate(86 86)"><circle r="11" fill="#111"/><circle r="5" fill="#aab1bb"/><line x1="-9" y1="0" x2="9" y2="0" stroke="#aab1bb" stroke-width="2"/></g>
     </g>
    </g>
    <text id="m4hill" x="12" y="20" fill="#aeb5be" font-size="12"></text>
    <circle cx="86" cy="196" r="60" fill="#1f232a" stroke="#3a404a" stroke-width="3"/>
    <g id="m4ticks"></g>
    <line id="m4needle" x1="86" y1="196" x2="86" y2="146" stroke="#ff5c85" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="86" cy="196" r="5" fill="#ff5c85"/>
    <text x="86" y="236" text-anchor="middle" fill="#aeb5be" font-size="10">סל״ד × 1000</text>
    <text id="m4gear" x="200" y="216" text-anchor="middle" fill="#eceef1" font-size="56" font-family="Suez One,serif">N</text>
    <text x="200" y="240" text-anchor="middle" fill="#aeb5be" font-size="11">הילוך</text>
    <text id="m4spd" x="300" y="208" text-anchor="middle" fill="#eceef1" font-size="40" font-family="Suez One,serif">0</text>
    <text x="300" y="232" text-anchor="middle" fill="#aeb5be" font-size="11">קמ״ש</text>
    <text id="m4rpmt" x="86" y="220" text-anchor="middle" fill="#eceef1" font-size="13" font-weight="700">800</text>
   </svg>
   <div style="display:grid;gap:6px;margin-top:6px">
    <div><div class="row" style="justify-content:space-between"><span>מומנט במנוע</span><span class="gstat" id="m4tqv" style="color:#aeb5be"></span></div><div class="gauge"><i id="m4tqg"></i></div></div>
    <div><div class="row" style="justify-content:space-between"><span>כוח דחיפה בגלגלים</span><span class="gstat" id="m4fv" style="color:#aeb5be"></span></div><div class="gauge"><i id="m4fg" style="background:#8fb0ff"></i></div></div>
   </div>
  </div>
  <div class="panel">
   <p id="m4msg" style="min-height:76px;font-weight:500" aria-live="polite"></p>
   <b>הילוך</b>
   <div class="seg" id="m4gears">${['N',1,2,3,4,5].map((g,i)=>`<button data-g="${i}" style="min-width:48px">${g}</button>`).join('')}</div>
   <div class="ctl">
    <label for="m4thr">דוושת גז <span id="m4thrv"></span><input type="range" id="m4thr" min="0" max="100" value="0"></label>
    <div class="row"><button class="btn ghost" id="m4brake">בלם (החזק)</button><button class="btn ruby" id="m4start" hidden>הנע מחדש</button></div>
    <div><b>תיבה</b><div class="seg" id="m4mode"><button data-m="0" class="on">ידנית</button><button data-m="1">אוטומטית</button></div></div>
    <div><b>כביש</b><div class="seg" id="m4road"><button data-r="0" class="on">מישור</button><button data-r="1">עלייה 8%</button></div></div>
   </div>
   <p class="gstat" id="m4goal"></p>
  </div></div>`;
  let ticks='';
  for(let k=0;k<=8;k++){const a=(-120+k*30)*Math.PI/180, x1=86+52*Math.sin(a), y1=196-52*Math.cos(a), x2=86+44*Math.sin(a), y2=196-44*Math.cos(a);
   ticks+=`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${k>=7?'#ff5c85':'#c9ced6'}" stroke-width="2.5"/><text x="${(86+36*Math.sin(a)).toFixed(1)}" y="${(196-36*Math.cos(a)+4).toFixed(1)}" text-anchor="middle" fill="${k>=7?'#ff5c85':'#c9ced6'}" font-size="10">${k}</text>`;}
  const ra=(-120+6.5*30)*Math.PI/180, rb=(120)*Math.PI/180;
  ticks+=`<path d="M${(86+56*Math.sin(ra)).toFixed(1)} ${(196-56*Math.cos(ra)).toFixed(1)} A56 56 0 0 1 ${(86+56*Math.sin(rb)).toFixed(1)} ${(196-56*Math.cos(rb)).toFixed(1)}" fill="none" stroke="#ff5c85" stroke-width="5"/>`;
  q('#m4ticks').innerHTML=ticks;
  let v=0, gear=0, rpm=800, stalled=false, auto=false, hill=0, brake=false, dist=0, shifts=0, fin=false, msgT='', msgHold=0, Tq=0, F=0, lug=0;
  const thrI=q('#m4thr');
  const say=(t,hold)=>{msgT=t; msgHold=hold||2.5;};
  const setGearUI=()=>{q('#m4gears').querySelectorAll('button').forEach(b=>{b.classList.toggle('on',+b.dataset.g==gear); b.disabled=auto; b.style.opacity=auto?.5:1;});};
  const rpmAt=(g,vv)=>vv*60/CIRC*GR[g]*FD;
  function shift(g,isAuto){
   if(stalled){say('המנוע כבוי. לחץ ״הנע מחדש״.');return;}
   if(g>0&&rpmAt(g,v)>7000){say(`לא! בהילוך ${g} במהירות הזו המנוע היה מסתובב ${fmt(rpmAt(g,v))} סל״ד, הרבה מעבר לקו האדום. זו הדרך הכי מהירה להרוס מנוע.`,4);return;}
   if(g!=gear&&g>0&&gear>0)shifts++;
   if(g!=gear&&!isAuto){if(g>gear&&gear>0)say('העלית הילוך: הסל״ד ירד, ואפשר להמשיך להאיץ.');else if(g<gear&&g>0)say('הורדת הילוך: הסל״ד עלה, ויש יותר כוח בגלגלים.');}
   gear=g; setGearUI();
  }
  q('#m4gears').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b||auto)return; shift(+b.dataset.g);});
  q('#m4mode').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b)return; auto=b.dataset.m=='1'; q('#m4mode').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==b));
   if(auto){stalled=false; q('#m4start').hidden=true; if(gear==0)gear=1; say('תיבה אוטומטית: היא בוחרת הילוך לפי המהירות ולפי כמה חזק אתה לוחץ על הגז. לחיצה עד הסוף גורמת לקיקדאון.',4);} else say('תיבה ידנית: אתה בוחר את ההילוך.'); setGearUI();});
  q('#m4road').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b)return; hill=+b.dataset.r; q('#m4road').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==b));});
  const bOn=e=>{e.preventDefault();brake=true;}, bOff=()=>{brake=false;};
  const bb=q('#m4brake'); bb.addEventListener('pointerdown',bOn); ['pointerup','pointerleave','pointercancel'].forEach(t=>bb.addEventListener(t,bOff));
  bb.addEventListener('contextmenu',e=>e.preventDefault());
  q('#m4start').onclick=()=>{stalled=false; gear=0; rpm=800; q('#m4start').hidden=true; setGearUI(); say('המנוע מונע שוב, בהילוך סרק. בחר הילוך ראשון ולחץ על הגז.');};
  thrI.addEventListener('input',()=>q('#m4thrv').textContent=thrI.value+'%');
  q('#m4thrv').textContent='0%';
  setGearUI(); say('בחר הילוך 1 ולחץ על הגז.',99);
  let poles='',dashes=''; for(let i=0;i<8;i++){dashes+=`<rect class="d" x="0" y="128" width="22" height="4" fill="#c9ced6"/>`;} for(let i=0;i<4;i++){poles+=`<g class="p"><rect x="0" y="46" width="4" height="46" fill="#59606b"/><circle cx="2" cy="44" r="7" fill="#3f7d4f"/></g>`;}
  q('#m4dash').innerHTML=dashes; q('#m4poles').innerHTML=poles;
  const DS=[...q('#m4dash').children], PS=[...q('#m4poles').children];
  let wa=0;
  window.__loop(el,dt=>{
   const thr=+thrI.value/100, grade=hill?.08:0;
   let auto2=auto;
   if(auto2&&!stalled){
    const up=2200+thr*3500;
    if(gear<5&&rpmAt(gear,v)>up&&rpmAt(gear+1,v)>1200){shift(gear+1,true);}
    else if(gear>1&&(rpmAt(gear,v)<1250||(thr>.9&&rpmAt(gear-1,v)<5200&&rpmAt(gear,v)<3200))){if(thr>.9)say('קיקדאון: לחצת עד הסוף, והתיבה הורידה הילוך כדי לתת יותר כוח.'); shift(gear-1,true);}
   }
   let fW=0; Tq=0;
   if(stalled){rpm=Math.max(0,rpm-3000*dt);}
   else if(gear==0){const tgt=800+thr*5900; rpm+=(tgt-rpm)*Math.min(1,dt*4); if(rpm>6500)rpm=6500;}
   else{
    const rw=rpmAt(gear,v);
    if(rw<1000&&(gear<=2||auto)){
     if(thr>.06){rpm+=((1000+thr*1800)-rpm)*Math.min(1,dt*5); rpm=Math.max(rpm,rw); Tq=tq(rpm)*thr*(auto?1.6:1);}  /* clutch slip or torque converter */
     else {rpm=Math.max(800,rw); Tq=0;}
    } else if(rw<650&&!auto){
     stalled=true; q('#m4start').hidden=false; say(gear>=3&&v<3?`המנוע נחנק! אי אפשר לצאת מהמקום בהילוך ${gear}: הוא ״ארוך״ מדי, והמנוע לא מצליח לסובב את הגלגלים.`:'המנוע נחנק: הסל״ד ירד נמוך מדי בהילוך הזה. היה צריך להוריד הילוך או ללחוץ על המצמד.',5);
    } else {
     rpm=rw;
     if(rpm>=6500){Tq=0; if(msgHold<=0||!/קו האדום/.test(msgT))say(auto?'':'הגעת לקו האדום: המחשב חותך דלק. העלה הילוך!',1.5);}
     else Tq=thr>0?tq(rpm)*thr:-18;
     if(rpm<1300&&thr>.6&&!auto){lug+=dt; if(lug>1.2&&msgHold<=0)say('המנוע ״מתאמץ״ בסל״ד נמוך מדי. הורד הילוך כדי לקבל יותר כוח.',2.5);} else lug=0;
    }
    fW=Tq*GR[gear]*FD*.9/.3;
   }
   if(!stalled&&gear>0&&!auto&&rpmAt(gear,v)>=650&&rpmAt(gear,v)<1000&&gear<=2) {}
   const res=.015*M*9.81+.5*1.2*.65*v*v+(v>0?M*9.81*grade:0)+(brake?9000:0);
   const roll=(v<=0.05&&fW<M*9.81*grade+.015*M*9.81)?0:1;
   let a=(fW-res)/M; v=Math.max(0,v+a*dt*roll); if(v<.05&&fW<=0)v=0;
   F=fW;
   if(!stalled&&gear>0&&!auto&&v>0){const rw=rpmAt(gear,v); if(rw>=650)rpm=Math.max(rpm,rw);}
   dist+=v*dt;
   if(msgHold>0)msgHold-=dt;
   if(msgHold<=0&&!stalled){
    const kmh=v*3.6;
    if(gear==0&&kmh<1)msgT='הילוך סרק: המנוע מסתובב, אבל הגלגלים לא מקבלים כוח. בחר הילוך 1.';
    else if(gear>0&&kmh<1&&thr<.06)msgT='לחץ על הגז כדי לצאת.';
    else if(!auto&&rpm>4500&&gear<5)msgT='סל״ד גבוה. זה הזמן להעלות הילוך.';
    else if(gear>0)msgT=`בהילוך ${gear} המנוע מסתובב פי ${(GR[gear]*FD).toFixed(1)} מהר יותר מהגלגלים, והמומנט מוכפל באותו יחס.`;
   }
   const kmh=v*3.6;
   if(!fin&&kmh>=50&&shifts>=2){fin=true; done(); say('יפה! הגעת ל-50 קמ״ש עם העברות הילוך. עכשיו נסה את העלייה בהילוך 5.',4);}
   /* draw */
   q('#m4msg').textContent=msgT;
   q('#m4gear').textContent=gear==0?'N':(auto?'D'+gear:gear);
   q('#m4gear').setAttribute('font-size',auto&&gear?44:56);
   q('#m4spd').textContent=Math.round(kmh);
   q('#m4rpmt').textContent=fmt(rpm);
   q('#m4rpmt').setAttribute('fill',rpm>=6500?'#ff5c85':'#eceef1');
   q('#m4needle').setAttribute('transform',`rotate(${(-120+clamp(rpm,0,8000)/1000*30).toFixed(1)} 86 196)`);
   q('#m4tqv').textContent=Math.round(Math.max(0,Tq))+' ניוטון-מטר'; q('#m4tqg').style.width=clamp(Tq/240*100,0,100)+'%';
   q('#m4fv').textContent=fmt(Math.max(0,F))+' ניוטון'; q('#m4fg').style.width=clamp(F/9000*100,0,100)+'%';
   q('#m4world').setAttribute('transform',hill?'rotate(-4.6 180 92)':'');
   q('#m4hill').textContent=hill?'עלייה של 8%':'';
   DS.forEach((d,i)=>d.setAttribute('x',(((i*70-dist*30)%560+560)%560-110).toFixed(1)));
   PS.forEach((p,i)=>p.setAttribute('transform',`translate(${(((i*150-dist*30)%600+600)%600-120).toFixed(1)} 0)`));
   wa+=v*dt/0.3*57.3; ['#m4w1','#m4w2'].forEach((s,i)=>q(s).setAttribute('transform',`translate(${i?86:24} 86) rotate(${(wa%360).toFixed(0)})`));
   q('#m4goal').textContent=fin?'השלב סומן. נסה גם את התיבה האוטומטית בעלייה.':`המטרה: 50 קמ״ש עם לפחות 2 העברות הילוך (עד עכשיו ${shifts}).`;
  });
 },
 extra:`<h2>ארבעה סוגי תיבות</h2>
 <div class="two">
  <div class="card2"><h3>ידנית</h3><p>דוושת מצמד וידית הילוכים. זולה, פשוטה ויעילה, ונותנת לנהג שליטה מלאה. בישראל כמעט נעלמה מרכבים חדשים, אבל עדיין נפוצה ברכבים ישנים ובחלק מהרכבים המסחריים.</p></div>
  <div class="card2"><h3>אוטומטית קלאסית</h3><p>${T('a_tc','ממיר מומנט')} במקום מצמד, ומערכות של ${T('a_planet','גלגלי שיניים פלנטריים')} שהמחשב משלב בעזרת מצמדים קטנים בשמן. חלקה ועמידה. בתיבות חדשות יש 6 עד 10 הילוכים.</p></div>
  <div class="card2"><h3>CVT</h3><p>אין הילוכים בכלל: ${T('a_cvt','רצועת מתכת בין שתי פולי')} שמשנות קוטר. המנוע יכול להישאר בסל״ד היעיל ביותר בזמן שהמהירות עולה, ולכן בהאצה הצליל נשאר קבוע. נפוצה במכוניות יפניות.</p></div>
  <div class="card2"><h3>כפולת מצמד (DSG)</h3><p>${T('a_dsg','שני מצמדים')}, אחד להילוכים האי-זוגיים ואחד לזוגיים. ההילוך הבא כבר משולב, וההחלפה לוקחת שבריר שנייה. מהירה וחסכונית, פחות חלקה בזחילה בפקקים.</p></div>
 </div>
 <h3 style="margin-top:32px">מה המהירות ב-3,000 סל״ד בכל הילוך?</h3>
 <div class="hbars">
  <div><span>הילוך 1 · יחס 3.5</span><i style="width:23%"></i><b>כ-24 קמ״ש</b></div>
  <div><span>הילוך 2 · יחס 2.0</span><i style="width:40%"></i><b>כ-43 קמ״ש</b></div>
  <div><span>הילוך 3 · יחס 1.35</span><i style="width:59%"></i><b>כ-63 קמ״ש</b></div>
  <div><span>הילוך 4 · יחס 1.0</span><i style="width:80%"></i><b>כ-86 קמ״ש</b></div>
  <div><span>הילוך 5 · יחס 0.8</span><i style="width:100%"></i><b>כ-107 קמ״ש</b></div>
 </div>
 <p class="note">חישוב לתיבה לדוגמה, עם העברה סופית של 4:1 וגלגל בהיקף של כ-1.9 מטר, כמו בהדמיה. ברכבים אמיתיים היחסים משתנים מדגם לדגם. ההדמיה מפשטת את המצמד ואת ממיר המומנט.</p>`,
 gameTitle:'משחק התאמה: איזו תיבה זו?',gameLabel:'זיהיתי את סוגי התיבות',
 gameText:'לכל סוג תיבה יש סימני היכר. מיין כל תיאור לתיבה שהוא שייך לה.',
 game:{type:'sort',how:'הקש על תיאור, ואז על סוג התיבה.',done:'עכשיו תדע מה יש מתחת לרכב, רק לפי איך שהוא נוסע.',
  buckets:['ידנית','אוטומטית קלאסית','CVT','כפולת מצמד (DSG)'],
  items:[
   {t:'דוושה שלישית, משמאל לבלם',b:0,e:'דוושת המצמד היא סימן ההיכר של תיבה ידנית.',h:'מי צריך דוושה נפרדת למצמד?'},
   {t:'הנהג בוחר מתי להחליף הילוך, עם ידית בתבנית H',b:0,e:'בתיבה ידנית ההחלטה, וגם הטעויות, של הנהג.',h:'תבנית H היא הידית הקלאסית של...'},
   {t:'ממיר מומנט מלא בשמן',b:1,e:'הממיר מאפשר לעמוד ברמזור בהילוך בלי שהמנוע ייחנק.',h:'״מצמד נוזלי״ הוא סימן של התיבה האוטומטית המסורתית.'},
   {t:'גלגלי שיניים פלנטריים ובלמים קטנים בתוך התיבה',b:1,e:'בולמים חלק אחר של המערכה הפלנטרית ומקבלים יחס אחר.',h:'זו השיטה של התיבה האוטומטית המסורתית.'},
   {t:'רצועה בין שתי פולי שמשנות קוטר',b:2,e:'כך היחס משתנה ברצף, בלי הילוכים קבועים.',h:'אין כאן גלגלי שיניים בכלל. איזו תיבה זו?'},
   {t:'בהאצה חזקה הסל״ד נשאר כמעט קבוע והמהירות עולה',b:2,e:'ה-CVT מחזיקה את המנוע בסל״ד היעיל ומשנה את היחס.',h:'איזו תיבה יכולה לשנות יחס בלי ״קפיצות״?'},
   {t:'מצמד אחד להילוכים אי-זוגיים ואחד לזוגיים',b:3,e:'זה בדיוק העיקרון של כפולת מצמד.',h:'השם של התיבה כבר אומר כמה מצמדים יש בה.'},
   {t:'ההילוך הבא כבר משולב מראש, וההחלפה לוקחת שבריר שנייה',b:3,e:'המחשב רק מעביר מצמד אחד לשני.',h:'החלפה מהירה במיוחד, בזכות שני מצמדים.'}]},
 quiz:mixQ([
  {q:'למה צריך הילוך נמוך (ראשון) כדי לצאת מהמקום?',o:['כי הוא חוסך דלק','כי הוא מכפיל את המומנט הכי הרבה, ומאפשר למנוע להישאר בסל״ד שלו בזמן שהגלגלים מסתובבים לאט','כי הוא מהיר יותר','כי בהילוך גבוה הבלמים לא עובדים'],a:1,e:'יחס גבוה כמו 3.5:1 מכפיל את הכוח הסיבובי. הגלגלים מסתובבים לאט, אבל בכוח.'},
  {q:'מה קורה כשמנסים לצאת מהמקום בהילוך שלישי ברכב ידני?',o:['הרכב מזנק','המנוע כנראה ייחנק, כי ההילוך ״ארוך״ מדי והסל״ד צונח','הבלמים ננעלים','כלום, זה אותו דבר'],a:1,e:'בהילוך שלישי צריך הרבה כוח כדי להתחיל לסובב את הגלגלים, והמנוע בסל״ד נמוך לא מסוגל.'},
  {q:'מה תפקיד המצמד?',o:['להאט את הרכב','לחבר ולנתק בין המנוע לתיבת ההילוכים','לקרר את התיבה','להגביר את ההספק'],a:1,e:'כשלוחצים על הדוושה הדסקיות נפרדות, ואפשר להחליף הילוך או לעמוד במקום עם מנוע פועל.'},
  {q:'מה ההבדל בין מומנט להספק?',o:['אין הבדל','מומנט הוא כוח סיבובי, והספק הוא מומנט כפול מהירות הסיבוב: כמה עבודה נעשית בשנייה','הספק הוא מספר ההילוכים','מומנט נמדד בקמ״ש'],a:1,e:'מומנט מרגישים כמשיכה בסל״ד נמוך. הספק קובע כמה מהר אפשר להגיע ולנסוע.'},
  {q:'האם הילוך ראשון ״מוסיף כוח״ למנוע?',o:['כן, מכפיל את ההספק','הוא מכפיל מומנט אבל מוריד מהירות באותו יחס, כך שההספק לא גדל','כן, בגלל הדלק הנוסף','לא, הוא מקטין את המומנט'],a:1,e:'תיבת הילוכים היא כמו מנוף: מרוויחים כוח ומשלמים במהירות. ההספק נשאר אותו דבר, פחות מעט חיכוך.'},
  {q:'מה הסכנה בהורדת הילוך חדה מדי במהירות גבוהה, למשל מ-5 ל-2 ב-100 קמ״ש?',o:['אין סכנה','הגלגלים יסובבו את המנוע הרבה מעבר לקו האדום, וזה יכול להרוס אותו','הרכב יאיץ פתאום','המצבר יתרוקן'],a:1,e:'כאן המחשב לא יכול לחתוך דלק ולעזור: הגלגלים מסובבים את המנוע בכוח. זה מה שנקרא ״הילוך כסף״, כי התיקון יקר.'},
  {q:'באיזו תיבה אין הילוכים קבועים בכלל?',o:['ידנית','כפולת מצמד','CVT','אוטומטית קלאסית'],a:2,e:'ב-CVT רצועה עוברת בין שתי פולי שמשנות קוטר, ולכן היחס משתנה ברצף.'},
  {q:'אתה יורד ירידה ארוכה ותלולה. למה כדאי להוריד הילוך?',o:['כדי לחסוך בצמיגים','כדי לנצל בלימת מנוע ולא לחמם יתר על המידה את הבלמים','כדי שהרדיו יעבוד טוב יותר','אין סיבה'],a:1,e:'בהילוך נמוך המנוע מתנגד ומאט את הרכב. בלמים שעובדים בלי הפסקה בירידה ארוכה עלולים להתחמם ולאבד יעילות.'}],2),
 pass:6,
 gl:pick(L4K), glossKeys:L4K
});
})();
