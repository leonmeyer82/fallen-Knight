/* Dehn-Modus von The Fallen Knight: 15 Übungen mit Mentor, Timer, Zähler und Ansagen.
   Übungsdaten, Figur und Ablauf stehen in dieser Datei. Start über FKDehnen.open(). */
(()=>{
/* ---------- Übungen ---------- */
// Reihenfolge = Reihenfolge im Video. video1 = im Video gesagt, "dazu" = anatomische Ergänzung.
const mir=(p,cx=640)=>{const m=q=>[2*cx-q[0],q[1]],o={};for(const k in p)o[k]=k==='H'?m(p[k]):p[k].map(m);
 return {...o,L1:o.L2,L2:o.L1,...(o.A1?{A1:o.A2,A2:o.A1}:{}),...(o.B?{B:[o.B[1],o.B[0],o.B[3],o.B[2]]}:{})}};
const fuss=(a,b)=>({H:[353,540],T:[[420,560],[530,556],[650,562]],L2:[[650,555],[850,556],[1035,548],a[0]],L1:[[650,566],[860,574],[1060,568],b?b[0]:a[1]],A1:[[445,566],[550,600],[680,592]]});
const dreh={H:[640,105],B:[[575,195],[705,195],[680,385],[600,385]],A1:[[575,195],[470,192],[365,186]],A2:[[705,195],[810,192],[915,186]]};
const katze={A1:[[566,345],[564,474],[556,612],[520,616]],L1:[[787,370],[768,600],[950,585],[1030,612]]};
const EX=[
{id:'hocke',name:'Tiefe Hocke',video:'1:01',art:'halten',sek:60,
 video1:['Fußgelenke','Achillessehne','Hüfte'],dazu:['Adduktoren','Gesäß','tiefe Wade'],
 wofuer:'Mobilisiert Fußgelenke und Hüfte und bringt Zug auf die Achillessehne.',
 ablauf:['In die tiefe Hocke gehen, Füße komplett auf dem Boden.','Position eine Minute halten.','Zwischendurch das Gewicht mal mehr aufs rechte, mal mehr aufs linke Bein geben.'],
 achte:['Oberkörper und Wirbelsäule gerade lassen.','Fersen bleiben am Boden.'],
 leichter:'Fersen kommen hoch? Halte dich irgendwo fest, bis du die Position halten kannst.',
 zone:[['L1',1],['L1',0]],mat:633,
 frames:[{H:[655,205],T:[[612,280],[530,375],[492,500]],L2:[[492,500],[715,425],[590,605],[690,628]],L1:[[492,500],[685,440],[560,610],[665,632]],A1:[[600,305],[680,400],[800,385]]}]},
{id:'hueftrotation',name:'Hüftrotation im Sitzen',video:'2:11',art:'bewegung',sek:60,tempo:1.6,
 video1:['Hüftmobilität','Hüftrotation'],dazu:['Innen- und Außenrotatoren der Hüfte','Gesäß'],
 wofuer:'Macht die Hüfte in der Drehung beweglicher.',
 ablauf:['Hinsetzen, Füße etwa schulterbreit aufstellen, hinten mit den Händen gut abstützen.','Beide Knie zu einer Seite drehen, bis das eindrehende Knie den Boden berührt.','Zur anderen Seite wechseln, eine Minute lang.'],
 achte:['Auch das andere Bein liegt auf dem Boden.','Oberkörper bleibt relativ gerade.','Die hintere Hand hebt nicht ab.','Das Tempo bestimmst du selbst.'],
 zone:[['L1',0],['L2',0]],mat:655,tief:100,
 frames:(()=>{const o={H:[640,272],B:[[565,365],[715,365],[695,530],[585,530]],A1:[[565,365],[520,455],[470,545]],A2:[[715,365],[760,455],[810,545]]};
  const m={...o,L1:[[590,530],[490,445],[450,640],[425,672]],L2:[[690,530],[790,445],[830,640],[855,672]]};
  const l={...o,L1:[[590,530],[395,590],[490,660],[450,690]],L2:[[690,530],[655,640],[850,640],[905,665]]};return [l,m,mir(l),m]})()},
{id:'fersensitz',name:'Fersensitz',video:'3:47',art:'halten',sek:60,
 video1:['Schienbeine','Fußgelenke','Knie'],dazu:['Fußrücken','vorderer Oberschenkel'],
 wofuer:'Dehnt Schienbeine und Fußrücken und bewegt das Knie in die volle Beugung.',
 ablauf:['Auf die Schienbeine setzen, Fußrücken flach auf dem Boden.','Eine Minute sitzen bleiben.','Gewicht ab und zu leicht nach rechts oder links verlagern, ganz vorsichtig auch etwas nach hinten. Danach zurück in die Grundposition.'],
 achte:['Füße gerade und parallel nebeneinander, nicht überkreuzt.','Entspannt atmen, nicht verkrampfen.'],
 zone:[['L1',1],['L1',2]],mat:620,
 frames:[{H:[580,190],T:[[550,265],[508,390],[500,520]],L1:[[500,530],[700,580],[490,600],[405,606]],A1:[[545,295],[595,415],[690,515]]}]},
{id:'zehensitz',name:'Zehensitz',video:'5:10',art:'halten',sek:60,
 video1:['Fußmuskulatur','Sehnen und Bänder im Fuß','Zehen'],dazu:['Plantarfaszie','Zehenbeuger'],
 wofuer:'Dehnt die ganze Fußsohle und hält die Zehen beweglich. Die Füße sind das Fundament.',
 ablauf:['Aus dem Fersensitz die Zehen aufstellen.','Auf die Fersen setzen und das Gewicht auf die Zehen verlagern.','Eine Minute halten.'],
 achte:['Eine Minute kann hier heftig sein.','Entspannt weiteratmen.'],
 leichter:'Zu viel Druck? 1 bis 2 Sekunden Gewicht rausnehmen, dann wieder rein.',
 zone:[['L1',2],['L1',3]],mat:615,
 frames:[{H:[635,150],T:[[590,228],[540,340],[520,465]],L1:[[520,475],[690,590],[490,547],[472,616],[525,622]],A1:[[582,258],[620,385],[672,510]]}]},
{id:'fusskreisen',name:'Füße kreisen und strecken',video:'6:32',art:'wdh',wdh:15,takt:1.7,
 teile:['Kreisen, eine Richtung','Kreisen, andere Richtung','Anziehen und ausstrecken'],
 video1:['Fußgelenke'],dazu:['Wade','Schienbeinmuskel'],
 wofuer:'Bewegt die Fußgelenke einmal durch ihren vollen Umfang. Geht auch morgens noch im Bett.',
 ablauf:['Flach auf den Rücken legen, Beine gestreckt.','15 Kreise in eine Richtung.','15 Kreise in die andere Richtung.','15 Mal anziehen und ausstrecken.'],
 achte:['Immer den vollen Bewegungsumfang nutzen.'],
 zone:[['L1',2],['L2',2]],mat:592,ausschnitt:[600,330,630,420],kreis:[1105,520],
 frames:[fuss([[1040,470],[1068,488]]),fuss([[1100,490],[1130,512]]),fuss([[1115,540],[1145,564]]),fuss([[1100,490],[1130,512]])]},
{id:'vorbeuge',name:'Vorbeuge im Sitzen',video:'8:00',art:'halten',sek:60,
 video1:['Beinrückseite (Hamstrings)'],dazu:['Wade','unterer Rücken'],
 wofuer:'Dehnt die komplette Beinrückseite. Eine der wichtigsten Übungen der Routine.',
 ablauf:['Mit gestreckten Beinen hinsetzen, Knie zusammen.','Zehen anziehen.','Langsam nach vorne gehen und eine Minute halten.'],
 achte:['Knie bleiben komplett durchgestreckt, nicht anwinkeln.','Entspannt atmen.'],
 zone:[['L1',0],['L1',1]],mat:590,
 frames:[{H:[570,405],T:[[640,405],[745,430],[775,555]],L1:[[775,570],[570,572],[375,570],[345,485]],A1:[[632,425],[505,450],[362,478]]}]},
{id:'frosch',name:'Frosch',video:'9:31',art:'halten',sek:60,
 video1:['Leiste','Innenseite der Oberschenkel'],dazu:['Adduktoren'],
 wofuer:'Öffnet Leiste und Oberschenkelinnenseite.',
 ablauf:['In den Vierfüßler, Knie weit auseinander.','Auf die Unterarme runtergehen.','Hüfte nach hinten schieben, mit den Händen kannst du dich nach hinten drücken.','Eine Minute halten.'],
 achte:['Wirbelsäule gerade.','Fußinnenseiten in den Boden drücken, wie beim Innenseitenpass.','Entspannt atmen.'],
 leichter:'Zu viel Spannung? Kurz rausnehmen, dann wieder reindehnen.',
 zone:[['L1',0],['L2',0]],mat:650,tief:230,ansicht:'von vorne',
 frames:[{H:[640,510],B:[[560,440],[720,440],[700,315],[580,315]],hinten:1,L1:[[585,325],[375,545],[335,455],[250,462]],L2:[[695,325],[905,545],[945,455],[1030,462]],A1:[[560,440],[510,600],[610,640]],A2:[[720,440],[770,600],[670,640]]}]},
{id:'taube',name:'Taube',video:'10:48',art:'halten',sek:60,seiten:2,
 video1:['Gesäß','hintere Kette','Hüfte'],dazu:['tiefe Hüftrotatoren','Hüftbeuger des hinteren Beins'],
 wofuer:'Dehnt Gesäß, hintere Kette und Hüfte.',
 ablauf:['Ein Bein angewinkelt nach vorne legen.','Hinteres Bein komplett strecken.','Gewicht auf das vordere Bein verlagern, Oberkörper ablegen.','Eine Minute pro Seite.'],
 achte:['Komplett loslassen, nicht verkrampfen.','Entspannt atmen.'],
 zone:[['L1',0],['T',1]],mat:635,
 frames:[{H:[985,530],T:[[925,470],[800,400],[690,500]],L2:[[690,515],[495,575],[310,600],[235,618]],L1:[[690,520],[905,590],[755,608],[820,622]],A1:[[905,490],[950,615],[1060,612]]}]},
{id:'hueftbeuger',name:'Hüftbeuger im Ausfallschritt',video:'13:13',art:'halten',sek:60,seiten:2,
 video1:['Hüftbeuger'],dazu:['vorderer Oberschenkel'],
 wofuer:'Öffnet die Hüfte und dehnt den Hüftbeuger des hinteren Beins.',
 ablauf:['Halber Kniestand, ein Fuß vorne.','Gewicht mit dem vorderen Knie nach vorne verlagern, Hüfte nach vorne schieben.','Eine Minute pro Seite.'],
 achte:['Oberkörper gerade.','Vernünftig weiteratmen.'],
 leichter:'Eine Minute zu lang? Kurz Druck rausnehmen, warten, wieder in die Dehnung.',
 zone:[['L1',0]],mat:602,
 frames:[{H:[735,110],T:[[690,185],[655,300],[640,415]],L2:[[640,415],[825,385],[790,580],[875,592]],A2:[[715,215],[780,310],[835,375]],L1:[[640,425],[495,585],[385,590],[325,602]],A1:[[655,215],[560,310],[620,410]]}]},
{id:'seitbeuge',name:'Seitbeuge mit gestrecktem Bein',video:'15:45',art:'halten',sek:60,seiten:2,
 video1:['Oberschenkelinnenseite','hintere Kette'],dazu:['seitlicher Rumpf','Latissimus'],
 wofuer:'Kombiniert die Innenseite des Beins mit der Körperseite.',
 ablauf:['Auf einem Knie aufrichten, das andere Bein zur Seite strecken.','Oberkörper in Richtung des gestreckten Beins neigen.','Den oberen Arm mitnehmen und dich reinlehnen.','Eine Minute pro Seite.'],
 achte:['Fuß zeigt parallel zum Körper, also nach vorne.','Hüfte bleibt vorne und sinkt nicht nach hinten ab.','Rumpf stabil.','Bein komplett durchgestreckt.'],
 leichter:'Zu viel Druck? Ab und zu kurz rausnehmen, dann wieder reinhängen.',
 zone:[['L2',0],['L2',1]],mat:615,ansicht:'von vorne',
 frames:[{H:[700,120],B:[[560,180],[690,235],[605,410],[495,405]],L1:[[505,410],[465,590],[525,560]],L2:[[600,415],[755,500],[905,585],[950,602]],A1:[[560,180],[570,50],[700,15]],A2:[[690,235],[750,330],[630,390]]}]},
{id:'rueckenrotation',name:'Rückenrotation im Liegen',video:'18:00',art:'bewegung',sek:60,tempo:1.8,
 video1:['Wirbelsäule','unterer Rücken'],dazu:['schräger Rumpf','Brust','Gesäß'],
 wofuer:'Entspannt die Wirbelsäule und entlastet den unteren Rücken.',
 ablauf:['Auf den Rücken legen, Arme seitlich gestreckt.','Beine angewinkelt in die Luft nehmen.','Beide Beine zusammen auf eine Seite zum Boden rotieren, dann zur anderen.','Mit dem Druck der Arme auf die andere Seite helfen.'],
 achte:['In der Endposition 1 bis 2 Sekunden halten.','Dann langsam wieder zurück.'],
 leichter:'Leichtere Variante: Ein Bein bleibt lang liegen, nur das andere angewinkelte Knie geht über den Körper zur Seite. Die Hand hilft am Knie nach.',
 zone:[['B']],ansicht:'von oben',matte:[455,40,370,650],
 frames:(()=>{const m={...dreh,L1:[[608,385],[600,490],[605,585],[600,625]],L2:[[672,385],[680,490],[675,585],[680,625]]};
  const l={...dreh,H:[648,105],L1:[[608,385],[430,440],[395,585],[370,615]],L2:[[665,385],[485,405],[440,560],[425,600]]};const r=mir(l);return [l,m,r,m]})(),
 leichtPose:{...dreh,L1:[[608,385],[600,540],[596,670],[590,700]],L2:[[665,390],[470,440],[490,590],[450,615]],A1:[[575,195],[490,300],[470,410]]}},
{id:'katze',name:'Katzenbuckel und Hängebrücke',video:'19:30',art:'bewegung',sek:60,tempo:2.2,
 video1:[],dazu:['Rückenstrecker','Bauch','ganze Wirbelsäule'],
 wofuer:'Bewegt die Wirbelsäule im Wechsel rund und lang.',
 ablauf:['Vierfüßler, Hände und Knie schulterbreit.','Katzenbuckel: Kinn an die Brust, Rücken rund, alles zusammenziehen.','Mit der Bewegung ausatmen und in die Hängebrücke gehen: Gesäß rausstrecken, nach oben schauen.','Eine Minute im Wechsel.'],
 achte:['Jede Position 2 bis 3 Sekunden halten.','Dazwischen locker lassen und langsam bewegen.'],
 zone:[['T',0],['T',1]],mat:627,
 frames:[{...katze,H:[505,430],T:[[555,345],[660,265],[787,360]]},{...katze,H:[490,235],T:[[555,325],[665,400],[787,350]]}]},
{id:'wade',name:'Wade im Stütz',video:'20:50',art:'halten',sek:30,seiten:2,
 video1:['Wade','Achillessehne'],dazu:[],
 wofuer:'Dehnt die Wade und bringt Spannung auf die Achillessehne, um dort Problemen vorzubeugen.',
 ablauf:['Aus dem Stütz die Hüfte hoch.','Gewicht auf eine Wade verlagern, das andere Bein liegt locker darüber.','30 Sekunden pro Seite.'],
 achte:['Bein komplett durchgestreckt.','Ein Ziehen in der Wade heißt: richtiger Muskel.'],
 leichter:'Zu schwer? Mach die Übung an der Wand.',
 zone:[['L1',1]],mat:627,
 frames:[{H:[478,455],T:[[532,365],[640,255],[765,235]],L2:[[765,245],[895,385],[985,490],[930,545]],L1:[[765,245],[850,410],[935,592],[860,620]],A1:[[540,378],[490,495],[430,612],[395,618]]}]},
{id:'beinheben',name:'Hinteres Bein anheben (90/90)',video:'22:06',art:'wdh',wdh:15,takt:1.9,seiten:2,
 video1:['Hüfte','Gesäß'],dazu:['Innenrotatoren der Hüfte'],
 wofuer:'Bringt mehr Beweglichkeit in eine feste Hüfte. Die Hüfte arbeitet hier aktiv.',
 ablauf:['In die Endposition der Hüftrotation gehen: vorderes und hinteres Bein je etwa 90 Grad.','Aufrichten und mit dem Arm abstützen.','Das hintere Bein immer wieder leicht anheben.','15 Wiederholungen pro Seite.'],
 achte:['Der Weg ist klein, wenige Zentimeter reichen.','Eine Dehnung an der Knieinnenseite kannst du schon beim Reinsetzen spüren.','Mal klappt es besser, mal schlechter. Dranbleiben und reinfühlen.'],
 zone:[['L1',0],['L1',1]],mat:682,
 frames:[0,1].map(u=>({H:[765,275],T:[[715,350],[655,440],[625,540]],L2:[[640,545],[800,520],[838,655],[920,668]],L1:[[625,545],[720,655],[500,660-u*42],[410,684-u*62]],A1:[[700,385],[690,490],[752,600]]}))},
{id:'wand',name:'Couch-Stretch an der Wand',video:'24:03',art:'halten',sek:30,seiten:2,wand:1,
 video1:['vorderer Oberschenkel','Hüftbeuger','Knie'],dazu:['Quadrizeps, besonders der Rectus femoris'],
 wofuer:'Dehnt die ganze Vorderseite des Oberschenkels bis zum Hüftbeuger.',
 ablauf:['Knie ganz an die Wand stellen, Schienbein an der Wand, Fuß zeigt nach oben.','Anderen Fuß vorne aufstellen.','Langsam aufrichten.','Mindestens 30 Sekunden pro Seite halten.'],
 achte:['Ziel: Die Schultern berühren irgendwann die Wand.','Langsam herantasten.','Etwas zum Festhalten in der Nähe hilft.','Brust raus, gerade bleiben, ruhig atmen.'],
 leichter:'Kommst du noch nicht hoch? Bleib vornübergebeugt mit den Händen am Boden. Die Spannung an Oberschenkel und Hüftbeuger ist auch da.',
 zone:[['L1',0]],mat:685,wandX:975,
 frames:[{H:[815,110],T:[[850,190],[845,320],[815,450]],L2:[[810,455],[590,440],[575,660],[490,675]],L1:[[815,460],[935,655],[950,470],[955,385]],A1:[[850,220],[775,330],[690,420]]}],
 leichtPose:{H:[555,395],T:[[620,415],[730,390],[830,480]],L2:[[820,485],[600,500],[575,660],[490,675]],L1:[[830,490],[935,655],[950,470],[955,385]],A1:[[630,435],[665,560],[660,670]]}}
];

/* ---------- Mentor zeichnen ---------- */
const f=n=>(+n).toFixed(1),sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],len=v=>Math.hypot(...v)||1,mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
const glatt=P=>{const n=P.length;let s=`M${f((P[0][0]+P[n-1][0])/2)} ${f((P[0][1]+P[n-1][1])/2)}`;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];s+=`Q${f(a[0])} ${f(a[1])} ${f((a[0]+b[0])/2)} ${f((a[1]+b[1])/2)}`}return s+'Z'};
function form(P,n0,A,B,cap=.7){const a=[],b=[];P.forEach((p,i)=>{const v=sub(P[Math.min(i+1,P.length-1)],P[Math.max(i-1,0)]),l=len(v);let n=[-v[1]/l,v[0]/l];if(dot(n,n0(i,v))<0)n=[-n[0],-n[1]];a.push([p[0]+n[0]*A[i],p[1]+n[1]*A[i]]);b.unshift([p[0]-n[0]*B[i],p[1]-n[1]*B[i]])});
 const e=sub(P.at(-1),P.at(-2)),s=sub(P[0],P[1]),k=(p,v,r)=>[p[0]+v[0]/len(v)*r,p[1]+v[1]/len(v)*r];return glatt([...a,k(P.at(-1),e,(A.at(-1)+B.at(-1))/2*cap*1.6),...b,k(P[0],s,(A[0]+B[0])/2*cap*1.6)])}
const L=(a,b,n)=>Array.from({length:n},(_,i)=>mix(a,b,i/(n-1)));
const nTo=(a,b,q,sgn)=>{const v=sub(b,a),l=len(v),n=[-v[1]/l,v[0]/l],d=dot(n,sub(q,a));return ()=>(d*sgn>=0?n:[-n[0],-n[1]])};
const BG='#e8e2d6',ZONE='#dc4a26',HAUT='#c98d66',FERN='#b0794f',HEMD='#6a849c',HEMDL='#465c72',HOSE='#f6f4ef',HOSEL='#b9b2a4',HOSEF='#d8d2c6',HAAR='#33211a';
const MASS={k:1.12,arm:1.14,hose:1};
function teile(p,dir,m,sym){const k=m.k,mm=(a,b)=>a.map((x,i)=>(x+b[i])/2),fo=(P,n,a,b)=>sym?form(P,()=>[0,1],mm(a,b),mm(a,b)):form(P,n,a,b);
 const bein=(l)=>{const hs=m.hose?1.14:1,wk=m.hose?[1.1,1.08,1.05,1.12,1.32,1.22]:[1,1,1,1,1,1];const gerade=Math.abs(dot([-(l[1][1]-l[0][1]),l[1][0]-l[0][0]],sub(l[2],l[0])))/len(sub(l[1],l[0]))<25,q=gerade?[l[0][0]-dir*200,l[0][1]]:l[2],vorn=nTo(l[0],l[1],q,-1),hint=nTo(l[1],l[2],gerade?[l[1][0]-dir*200,l[1][1]]:l[0],1);
  return {o:fo(L(l[0],l[1],6),vorn,[27,33,34,31,25,19].map(x=>x*k*hs),[31,32,29,25,21,18].map(x=>x*k*hs)),u:fo(L(l[1],mix(l[1],l[2],.86),6),hint,[17,25,27,20,13,11].map((x,i)=>x*k*wk[i]),[19,17,15,14,12,11].map((x,i)=>x*k*wk[i])),
   f:form(l.length>4?l.slice(2):L(l[2],l[3]||mix(l[1],l[2],1.35),4),()=>[0,-1],(l.length>4?[11,12,8]:[12,14,11,7]),(l.length>4?[11,12,8]:[12,11,9,7])),knie:l[1],kn:vorn()}};
 const arm=(a)=>{const k=m.k*(m.arm||1);const bz=nTo(a[0],a[1],a[2],1),ua=nTo(a[1],a[2],a[0],1);return {o:fo(L(a[0],a[1],6),bz,[20,18,23,22,16,13].map(x=>x*k),[20,22,21,18,15,13].map(x=>x*k)),u:fo(L(a[1],a[2],6),ua,[14,19,18,14,11,9].map(x=>x*k),[13,15,14,12,10,9].map(x=>x*k)),h:form(L(a[2],mix(a[1],a[2],1.2),3),()=>[0,1],[10,12,8],[10,11,8]),s:a[0],e:a[1],w:a[2],bz:bz()}};
 const L1=bein(p.L1),L2=p.L2&&bein(p.L2),A1=p.A1&&arm(p.A1),A2=p.A2&&arm(p.A2);if(!p.T)return {b1:L1,b2:L2,a1:A1,a2:A2,H:p.H};
 const t=p.T,c=[2*t[1][0]-(t[0][0]+t[2][0])/2,2*t[1][1]-(t[0][1]+t[2][1])/2],P=[];for(let i=0;i<=8;i++){const u=i/8;P.push([(1-u)**2*t[0][0]+2*u*(1-u)*c[0]+u*u*t[2][0],(1-u)**2*t[0][1]+2*u*(1-u)*c[1]+u*u*t[2][1]])}
 const vorn=(i,v)=>[v[1]*dir,-v[0]*dir];
 return {dir,P,vorn,b1:L1,b2:L2,a1:A1,a2:A2,t:form(P,vorn,[20,38,43,41,34,29,28,29,28].map(x=>x*k),[24,37,39,36,30,27,31,38,33].map(x=>x*k)),hals:form(L(p.T[0],p.H,3),()=>[1,0],[24,17,16].map(x=>x*k),[24,18,17].map(x=>x*k)),H:p.H,T0:p.T[0]}}
const p=(d,c,x='')=>`<path d="${d}" fill="${c}" ${x}/>`,ln=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const S=`stroke="${BG}" stroke-width="4" stroke-linejoin="round"`;
const GES='M8 -50C26 -48 36 -36 37 -20C36 -16 38 -13 41 -8C44.5 -2.5 48 2 51 6C55 11 54 17.2 48.5 17C46 16.8 43.5 16 42 17.2C41.5 19 45 19.5 44 22C43 23 42 23 42 25C43 28 41 30 40 32C41 41 34 47 24 46C12 45 2 38 -4 30L-10 50L-34 44C-32 30 -44 12 -44 -8C-44 -36 -20 -52 8 -50Z';
const gesicht=(haut,dk)=>p(GES,haut)+ln('M-5 30C2 39 12 46 24 47',dk,2.4,'opacity=".3"')+p('M20 -5Q27 -12 35 -7Q35 -3 33 -2Q26 -1 20 -5Z','#fbf6ec')+`<circle cx="31" cy="-5.6" r="3.4" fill="${dk}"/>`+ln('M19 -5.5Q27 -12.5 35.5 -7.5',dk,2.6)+ln('M17 -18Q27 -24 36 -18',dk,4)+ln('M34 24L42 23',dk,2.6)+ln('M41.5 15.2C37.5 14.5 38 8.5 42.5 9.2',dk,2,'opacity=".55"')+ln('M46 14.6Q48.5 13.2 50.5 14.6',dk,2.2,'opacity=".75"')+p('M-12 -6C-4 -12 3 -4 0 4C-2 12 -10 12 -12 6Z',haut,`stroke="${dk}" stroke-width="2.4"`);
function LOCKEN(c,h){const q=[[34,-38,13],[26,-52,15],[10,-62,16],[-8,-64,17],[-26,-58,17],[-42,-44,17],[-52,-27,16],[-55,-8,15],[-51,10,14],[-43,25,12],[-30,30,9],[14,-44,15],[-4,-46,18],[-22,-38,18],[-36,-22,18],[-36,-2,16],[-32,14,13],[-20,-18,12],[40,-28,9]];
 return q.map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="${c}"/>`).join('')+[[26,-54],[8,-62],[-12,-62],[-32,-50],[-48,-28],[-48,0],[10,-42],[-12,-40],[-30,-18],[-34,12]].map(a=>ln(`M${a[0]-7} ${a[1]+2}A8 8 0 0 1 ${a[0]+7} ${a[1]+1}`,h,2.6)).join('')}
const BART=c=>p('M-8 6C-6 14 0 16 8 14C18 12 26 21 32 20L42.5 18.6C44 21 42 23 37 23L36 26.5L42 27.5C43 32 42 36 41 40C36 50 22 52 10 46C-2 40 -12 28 -12 10Z',c)+ln('M36 25L42 24.8','#8d4f3d',2.6);
const falten=(t,c)=>{const at=(i,s)=>{const v=sub(t.P[Math.min(i+1,8)],t.P[Math.max(i-1,0)]),l=len(v);return [t.P[i][0]+v[1]*t.dir/l*s,t.P[i][1]-v[0]*t.dir/l*s]},q=a=>a.map(f).join(' ');return ln(`M${q(at(2,34))}Q${q(at(3,24))} ${q(at(4,14))}`,c,3)+ln(`M${q(at(5,24))}Q${q(at(6,10))} ${q(at(6,-6))}`,c,3)+ln(`M${q(at(6,24))}Q${q(at(7,10))} ${q(at(7,-10))}`,c,3)};
const buendchen=(l,c)=>{const v=sub(l[2],l[1]),n=[-v[1]/len(v),v[0]/len(v)],q=mix(l[1],l[2],.8);return ln(`M${f(q[0]+n[0]*13)} ${f(q[1]+n[1]*13)}L${f(q[0]-n[0]*13)} ${f(q[1]-n[1]*13)}`,c,3.5)};
const aermel=(a,c,k)=>{const e=mix(a.s,a.e,.56),v=sub(a.e,a.s),l=len(v),n=[-v[1]/l,v[0]/l],o=mix(a.s,a.e,-.24),q=(p,r)=>`${f(p[0]+n[0]*r)} ${f(p[1]+n[1]*r)}`,m=mix(a.s,a.e,.2);return p(`M${q(o,14*k)}Q${q(o,27*k)} ${q(m,29*k)}L${q(e,30*k)}Q${q(mix(a.s,a.e,.6),0)} ${q(e,-30*k)}L${q(m,-29*k)}Q${q(o,-27*k)} ${q(o,-14*k)}Q${q(mix(a.s,a.e,-.34),0)} ${q(o,14*k)}Z`,c,'stroke="#465c72" stroke-width="3.5" stroke-linejoin="round"')};
const armLinie=(a,c)=>{const m=mix(a.s,a.e,.35),e=mix(a.s,a.e,.8);return ln(`M${f(m[0])} ${f(m[1])}L${f(e[0])} ${f(e[1])}`,c,2.8)};
const HS=`stroke="${HEMDL}" stroke-width="3.5" stroke-linejoin="round"`,HO=`stroke="${HOSEL}" stroke-width="3.5" stroke-linejoin="round"`;
const DIR={wade:-1,vorbeuge:-1,katze:-1,wand:-1};
// Füße (weiße Socken) und Hände: feste Formen, am Gelenk angesetzt und gedreht
const grad=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
const SOCKE='M-15 -13C-19 -8 -26 -3 -26 7C-26 17 -20 22 -10 22C4 22 12 18.5 24 19C36 20 44 23 57 22.5C68 22 77 20 77.5 13C78 5 70 0 60 -3C46 -7 32 -9 17 -17C8 -22 -8 -21 -15 -13Z';
const SOCKE_V='M-13 -10C-17 -4 -16 8 -13 18C-10 18 -13 18 -13 10C-13 22 0 17 14 16C32 17 44 20 58 17C71 13 74 6 74 0C74 -8 70 -14 57 -17C43 -19 32 -16 14 -15C2 -16 -8 -17 -13 -10Z';
const ZEHEN='M-16 -12C-20 -7 -26 -3 -26 7C-26 17 -20 21 -10 21C8 21 22 16 38 18C46 19 50 14 50 6L50 -26C50 -36 34 -38 31 -28L29 -10C24 -13 20 -15 16 -17C8 -22 -8 -21 -16 -12Z';
const FUSS={hueftrotation:'v',seitbeuge:'v',rueckenrotation:'v'};
function fussBild(e,l,name,dir,fc,lc,zone){const a=l[2],v=l[3]||mix(l[1],l[2],1.35),art=l.length>4?'z':name==='L2'&&e.id==='seitbeuge'?'s':FUSS[e.id]||'s';let w=grad(a,v),h=e.id==='frosch'?(name==='L1'?1:-1):dir;
 if(art==='s'&&e.id!=='fusskreisen'){const u=((w%360)+360)%360,r=u<40||u>335,k=u>140&&u<205;if((r&&h>0)||(k&&h<0))w=r?0:180}
 const d=art==='v'?SOCKE_V:art==='z'?ZEHEN:SOCKE,st=`stroke="${lc}" stroke-width="3.5" stroke-linejoin="round"`,n=zone?'#a5341a':lc;
 return `<g transform="translate(${f(a[0])} ${f(a[1])}) rotate(${f(w)}) scale(${art==='v'?.86:1} ${art==='v'?.86:h})">`+p(d,fc,st)+(art==='v'?ln('M57 -13Q62 0 57 13',n,2.6):art==='z'?ln('M-25 3Q-14 5 -11 20',n,2.6)+ln('M32 -18L49 -18',n,2.6):ln('M-25 3Q-13 6 -11 21',n,2.6)+ln('M60 -1Q55 9 58 21',n,2.6))+'</g>'}
const schaft=(l,c,w)=>ln('M'+mix(l[1],l[2],.72).map(f).join(' ')+'L'+mix(l[1],l[2],.99).map(f).join(' '),c,w);
// [Art, Winkel oder null = Unterarmrichtung, Daumenseite]
const HAND={hocke:{A1:['o',null,-1]},hueftrotation:{A1:['o',null,-1],A2:['o',null,1]},fersensitz:{A1:['o',38,-1]},zehensitz:{A1:['o',66,-1]},fusskreisen:{A1:['o',2,-1]},vorbeuge:{A1:['g',128,1]},frosch:{A1:['o',null,-1],A2:['o',null,1]},taube:{A1:['f',0,1]},
 hueftbeuger:{A1:['g',null,-1],A2:['g',52,-1]},seitbeuge:{A1:['o',null,1],A2:['g',null,1]},rueckenrotation:{A1:['o',null,1],A2:['o',null,-1]},katze:{A1:['f',180,-1]},wade:{A1:['f',180,-1]},beinheben:{A1:['o',null,-1]},wand:{A1:['g',165,1]},steht:{A1:['g',null,-1],A2:['o',null,-1]}};
function handBild(e,a,name,c,q){let [art,w,h]=(HAND[e.id]||{})[name]||['o',null,1];if(q===e.leichtPose&&e.id==='wand')[art,w,h]=['f',180,-1];if(w===null)w=grad(a[1],a[2]);
 const dk=c===HAUT?'#a2673f':'#8a5a38';let s;
 if(art==='f'){const d='M-11 -8C-6 -14 6 -12 14 -7C24 -2 40 1 53 4C60 6 60 13 52 13L-4 13C-13 13 -15 0 -11 -8Z';s=p(d,c,S)+p(d,c)+ln('M20 6L50 8',dk,2)+ln('M2 6Q12 1 22 9',dk,2.2)}
 else{const g=art==='g',F=g?[[-10,34],[-3.5,38],[3.5,37],[10,32]]:[[-10,46],[-3.6,53],[3.4,52],[10,45]],dau=g?'M4 9L22 17':'M4 9L18 18L29 19',hf='M-9 -11C0 -14 12 -16 22 -14L26 0L22 14C12 15 0 13 -9 11Z';
  const alle=(k,x)=>p(hf,k,`stroke="${k}" stroke-width="${x}" stroke-linejoin="round"`)+F.map(([y,l],i)=>ln(`M18 ${y}L${l} ${f(y*(g?.9:1.08))}`,k,8+x)).join('')+ln(dau,k,9+x);
  s=alle(BG,4)+alle(c,0)+[-6.8,0,6.8].map((y,i)=>ln(`M24 ${y}L${(g?30:41)-(i===1?-3:0)} ${f(y*1.05)}`,dk,1.9)).join('')}
 return `<g transform="translate(${f(a[2][0])} ${f(a[2][1])}) rotate(${f(w)}) scale(1.08 ${f(1.08*h)})">${s}</g>`}
const kopfSeite=(t,dir,dreh)=>{const v=sub(t.H,t.T0);let w=Math.atan2(v[1],v[0])*180/Math.PI+90;if(w>180)w-=360;if(dir<0&&w>90)w-=360;const a=Math.abs(w),g=w*(.75+.25*Math.max(0,Math.min(1,(a-40)/50)));
 return `<g transform="translate(${f(t.H[0])} ${f(t.H[1])}) rotate(${f(g+dreh*dir)}) scale(${dir*1.02} 1.02)">${gesicht(HAUT,HAAR)+BART(HAAR)+LOCKEN(HAAR,'#6b4a38')}</g>`};
const kopfVorn=(H,w)=>{const q=[[0,-52,19],[-20,-48,18],[20,-48,18],[-38,-34,17],[38,-34,17],[-47,-14,15],[47,-14,15],[-46,6,12],[46,6,12],[-10,-36,16],[10,-36,16],[-28,-28,13],[28,-28,13]];
 return `<g transform="translate(${f(H[0])} ${f(H[1])}) rotate(${f(w)})">`+q.slice(5,9).map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="${HAAR}"/>`).join('')+`<ellipse cx="-38" cy="6" rx="7" ry="10" fill="${HAUT}"/><ellipse cx="38" cy="6" rx="7" ry="10" fill="${HAUT}"/>`+p('M-37 -14C-38 24 -24 48 0 50C24 48 38 24 37 -14C36 -44 -36 -44 -37 -14Z',HAUT)
 +p('M-37 4C-30 14 -22 17 -12 16Q0 12 12 16C22 17 30 14 37 4C37 32 22 52 0 53C-22 52 -37 32 -37 4Z',HAAR)+ln('M-8 27Q0 30 8 27','#8d4f3d',4)
 +[-1,1].map(s=>`<ellipse cx="${15*s}" cy="-6" rx="6.5" ry="4.2" fill="#fbf6ec"/><circle cx="${15*s}" cy="-6" r="3.6" fill="${HAAR}"/>`+ln(`M${8*s} -16Q${16*s} -20 ${24*s} -15`,HAAR,4)).join('')+ln('M-2 -4Q-7 8 -5 11Q0 14 5 11','#9a6242',2.6)
 +q.filter((a,i)=>i<5||i>8).map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="${HAAR}"/>`).join('')+[[0,-58],[-22,-50],[22,-50],[-38,-34],[38,-34],[-10,-36],[12,-36]].map(a=>ln(`M${a[0]-7} ${a[1]+2}A8 8 0 0 1 ${a[0]+7} ${a[1]+1}`,'#6b4a38',2.6)).join('')+'</g>'};
function koerper(e,q){const front=!!q.B,dir=front?1:(DIR[e.id]||1),t=teile(q,dir,MASS,front||e.frames.length>1);let s='';
 const z=(l,i)=>(e.zone||[]).some(a=>a[0]===l&&(i===2?a[1]>=2:a[1]===i));
 const bein=(b,l,fern)=>b?schaft(q[l],HOSEL,30)+fussBild(e,q[l],l,dir,z(l,2)&&!fern?ZONE:fern?HOSEF:HOSE,HOSEL,z(l,2)&&!fern)+schaft(q[l],z(l,2)&&!fern?ZONE:fern?HOSEF:HOSE,23)+p(b.u,z(l,1)&&!fern?ZONE:fern?HOSEF:HOSE,HO)+(fern?'':buendchen(q[l],z(l,1)?'#a5341a':HOSEL))+p(b.o,z(l,0)&&!fern?ZONE:fern?HOSEF:HOSE,HO):'';
 const arm=(a,c,n)=>a?p(a.u,c,S)+handBild(e,q[n],n,c,q)+p(a.u,c)+p(a.o,c)+(c===HAUT?armLinie(a,'#a2673f'):'')+aermel(a,c===HAUT?HEMD:'#566f86',MASS.k*(front?.92:1)):'';
 if(front){const [a,b,c,d]=q.B,m=mix(a,b,.5),h=mix(d,c,.5);
  s+=bein(t.b2,'L2')+bein(t.b1,'L1');
  s+=ln(`M${m.map(f).join(' ')}L${q.H.map(f).join(' ')}`,HAUT,36);
  s+=`<path d="M${[a,b,c,d].map(x=>x.map(f).join(' ')).join('L')}Z" fill="${HEMDL}" stroke="${HEMDL}" stroke-width="43" stroke-linejoin="round"/><path d="M${[a,b,c,d].map(x=>x.map(f).join(' ')).join('L')}Z" fill="${HEMD}" stroke="${HEMD}" stroke-width="36" stroke-linejoin="round"/>`;
  if(z('B',undefined)||(e.zone||[]).some(x=>x[0]==='B'))s+=ln(`M${mix(m,h,.12).map(f).join(' ')}L${mix(m,h,.95).map(f).join(' ')}`,ZONE,26);
  s+=arm(t.a1,HAUT,'A1')+arm(t.a2,HAUT,'A2');
  const v=sub(q.H,m),w=Math.atan2(v[1],v[0])*180/Math.PI+90;return s+kopfVorn(q.H,e.id==='frosch'?0:Math.max(-40,Math.min(40,w*.8)))}
 s+=t.b2?bein(t.b2,'L2',true):'';s+=t.a2?p(t.a2.u,FERN,S)+handBild(e,q.A2,'A2',FERN,q)+p(t.a2.u,FERN)+p(t.a2.o,FERN,S):'';
 s+=p(t.hals,HAUT)+bein(t.b1,'L1')+p(t.t,HEMD,HS)+falten(t,HEMDL);
 if((e.zone||[]).some(x=>x[0]==='T')){if(e.id==='taube')s+=ln(`M${t.P[6].map(f).join(' ')}L${t.P[8].map(f).join(' ')}`,ZONE,34);else s+=ln('M'+t.P.slice(1,8).map(x=>x.map(f).join(' ')).join('L'),ZONE,22)}
 return s+arm(t.a1,HAUT,'A1')+kopfSeite(t,dir,e.id==='steht'?-4:e.id==='katze'?0:-6)}
function box(e){if(e.ausschnitt)return e.ausschnitt;let x0=1e4,y0=1e4,x1=-1e4,y1=-1e4;const g=(q,r=26)=>{x0=Math.min(x0,q[0]-r);x1=Math.max(x1,q[0]+r);y0=Math.min(y0,q[1]-r);y1=Math.max(y1,q[1]+r)};
 for(const p of [...e.frames,...(e.leichtPose?[e.leichtPose]:[])])for(const k in p){if(k==='H')g(p.H,80);else if(Array.isArray(p[k]))p[k].forEach((q,i)=>g(q,k[0]==='A'&&i===2?62:26))}
 if(e.wandX)x1=Math.max(x1,e.wandX+26);x0-=30;x1+=30;y0-=20;y1=Math.max(y1,(e.mat||0)+30)+16;
 let w=x1-x0,h=y1-y0;if(w/h<1.5){const n=h*1.5;x0-=(n-w)/2;w=n}else{const n=w/1.5;y0-=(n-h)*.6;h=n}return [x0,y0,w,h].map(Math.round)}

const misch=(a,b,t)=>typeof a==='number'?a+(b-a)*t:Array.isArray(a)?a.map((x,i)=>misch(x,b[i],t)):a&&typeof a==='object'?Object.fromEntries(Object.keys(a).map(k=>[k,misch(a[k],b[k],t)])):a;
function zeichne(e,q,o={}){const b=box(e);let s='';const M='#d3cab8';
 if(e.matte)s+=`<rect x="${e.matte[0]}" y="${e.matte[1]}" width="${e.matte[2]}" height="${e.matte[3]}" rx="22" fill="${M}"/>`;
 else{const x=b[0]+b[2]*.05,w=b[2]*.9,y=e.mat;s+=e.tief?`<path d="M${x+e.tief*.6} ${y-e.tief}H${x+w-e.tief*.6}L${x+w} ${y+30}H${x}Z" fill="${M}" stroke="${M}" stroke-width="12" stroke-linejoin="round"/>`:`<rect x="${x}" y="${y}" width="${w}" height="16" rx="8" fill="${M}"/>`}
 if(e.wandX)s+=`<rect x="${e.wandX}" y="${b[1]}" width="${b[0]+b[2]-e.wandX}" height="${e.mat-b[1]+16}" fill="#c9bea9"/>`;
 const K=()=>koerper(e,q);
 if(e.kreis&&(o.teil||0)<2){const[x,y]=e.kreis,r=o.teil===1;s+=`<g transform="translate(${x} ${y-10})${r?' scale(-1 1)':''} rotate(-90)">${ln('M-62 -58A84 84 0 1 1 -70 46','#3a3a3c',9)}<path d="M-94 62L-52 66L-66 24Z" fill="#3a3a3c"/></g>`}
 s+=K();
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${b.join(' ')}" role="img" aria-label="Mentor zeigt: ${e.name}">${o.spiegel?`<g transform="translate(${2*b[0]+b[2]} 0) scale(-1 1)">${s}</g>`:s}</svg>`}
const STEHT={id:'steht',frames:[0],zone:[]},STEHTP={H:[300,92],T:[[290,172],[290,280],[290,398]],L1:[[292,400],[304,545],[286,690],[352,703]],L2:[[288,400],[262,545],[226,680],[290,692]],A1:[[284,208],[222,300],[284,372]],A2:[[300,208],[372,268],[452,226]]};
const stehend=`<svg viewBox="185 -10 326 740" preserveAspectRatio="xMidYMin meet" aria-hidden="true">${koerper(STEHT,STEHTP)}</svg>`;
const gesichtBild=`<svg viewBox="222 14 156 156" aria-hidden="true">${koerper(STEHT,STEHTP)}</svg>`;
/* ---------- Oberfläche ---------- */
const CSS=`#dehnen{--b:#e8e2d6;--hell:#f8f4ea;--dkl:#3a3a3c;--t:#1b1b1c;--t2:#5d584f;--kn:#e58d62;position:fixed;inset:0;z-index:35;background:var(--b);color:var(--t);display:none;overflow:hidden;font:16px/1.4 Inter,system-ui,sans-serif;color-scheme:light}
#dehnen.an{display:block;animation:dfade .5s ease}@keyframes dfade{from{opacity:0}}
#dehnen *{box-sizing:border-box}#dehnen p,#dehnen h2,#dehnen h3{margin:0}#dehnen svg{display:block;overflow:visible}
#dehnen h2,#dehnen h3{font-family:Cormorant,Georgia,serif;font-weight:700;line-height:1.05;color:var(--t)}
#dehnen button{border:0;border-radius:14px;min-height:54px;padding:0 16px;font-weight:600;color:var(--t);background:#d8cfbd}
#dehnen button.hp{background:var(--dkl);color:#f0efed}#dehnen button.kn{background:var(--kn);color:#2a1d14}#dehnen button.zu{background:var(--hell);min-height:44px;border-radius:12px;font-size:15px}
#dehnen button:focus-visible{outline:3px solid #2a5d8a;outline-offset:2px}
#dehnen .blatt{height:100%;display:flex;flex-direction:column;padding:calc(14px + env(safe-area-inset-top)) max(18px,env(safe-area-inset-right)) calc(16px + env(safe-area-inset-bottom)) max(18px,env(safe-area-inset-left));max-width:980px;margin:0 auto}
#dehnen .kopf{display:flex;justify-content:space-between;align-items:center;gap:10px;flex:none;color:var(--t2);font-weight:500}
#dehnen .leise{color:var(--t2)}
#dehnen .start{overflow-y:auto;display:block}
#dehnen .held{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:14px;align-items:center;margin:10px 0 18px}#dehnen .held svg{height:min(44vh,380px);width:100%}
#dehnen .held h2{font-size:clamp(36px,9vw,54px)}#dehnen .held .r{display:grid;gap:12px}
#dehnen .wahl{display:grid;gap:4px;margin-bottom:20px}#dehnen .wahl label{display:flex;align-items:center;justify-content:space-between;min-height:44px;border-top:1px solid #d3cab8}
#dehnen .wahl input{width:22px;height:22px;accent-color:#3a3a3c;padding:0;margin:0}#dehnen .wahl select{width:auto;margin:0;background:var(--hell);color:var(--t);border:1px solid #bdb29c;min-height:44px;font-size:16px;border-radius:10px;padding:6px 10px}
#dehnen .liste{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(min(100%,400px),1fr))}
#dehnen .liste li{background:var(--hell);border-radius:16px;padding:10px 14px}
#dehnen summary{display:grid;grid-template-columns:104px minmax(0,1fr);gap:12px;align-items:center;cursor:pointer;list-style:none;min-height:70px}#dehnen summary::-webkit-details-marker{display:none}
#dehnen summary svg{width:104px;height:70px}#dehnen summary b{display:block;font-size:17px;line-height:1.25}#dehnen .rot{color:#a8330f;font-weight:600}
#dehnen details ol,#dehnen details ul{margin:4px 0 10px;padding-left:20px}#dehnen details h4{margin:10px 0 0;font:600 15px Inter,sans-serif;color:var(--t2)}#dehnen details button{width:100%;margin:8px 0 4px}#dehnen details>div>svg{width:min(100%,300px);height:auto;margin:6px auto}
#dehnen .ansage{flex:1;min-height:0;display:flex;flex-direction:column}#dehnen .ansage h2{font-size:clamp(30px,7.4vw,46px);margin:12px 0 8px}
#dehnen .szene{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,38%) minmax(0,1fr);gap:16px}
#dehnen .szene .m{min-height:0}#dehnen .szene .m svg{height:100%;width:100%}
#dehnen .szene .s{display:flex;flex-direction:column;gap:14px;min-height:0;padding-top:4px}
#dehnen .blase{position:relative;background:var(--hell);border-radius:18px;padding:14px 16px;font-size:clamp(16px,4.2vw,20px);font-weight:500}#dehnen .blase::before{content:'';position:absolute;left:-13px;top:34px;border:8px solid transparent;border-right:14px solid var(--hell);border-left:0}
#dehnen .vor{flex:1;min-height:0;display:grid;place-items:center}#dehnen .vor svg{width:100%;height:100%;max-height:260px}
#dehnen .pult{flex:none;background:var(--dkl);color:#f0efed;margin:10px calc(-1*max(18px,env(safe-area-inset-left))) calc(-16px - env(safe-area-inset-bottom));padding:18px 18px calc(18px + env(safe-area-inset-bottom));border-radius:26px 26px 0 0}
#dehnen .pult .z{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px}#dehnen .pult .z b{font-size:21px;display:block}#dehnen .pult .z span{color:#d0cfcd}#dehnen .pult .zahl{font-size:60px;font-weight:600;line-height:1;font-variant-numeric:tabular-nums}
#dehnen .pult button{background:#505053;color:#f0efed}#dehnen .pult button.kn{background:var(--kn);color:#2a1d14}
#dehnen .kn2{display:grid;grid-template-columns:1fr 1.7fr;gap:8px}#dehnen .kn3{display:grid;grid-template-columns:1fr 1.4fr 1fr;gap:8px;flex:none}
#dehnen .ueb{flex:1;min-height:0;display:grid;grid-template-rows:minmax(0,1fr) auto}#dehnen .ueb .bild{min-height:0;padding:12px 0}#dehnen .ueb .bild svg{width:100%;height:100%}
#dehnen .ueb .z{display:flex;justify-content:space-between;align-items:flex-start;gap:14px}#dehnen .ueb h2{font-size:clamp(28px,6.6vw,42px)}
#dehnen .uhr{flex:none;font-size:clamp(70px,20vw,112px);font-weight:600;line-height:.9;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
#dehnen .bal{height:6px;border-radius:3px;background:#d3cab8;margin:16px 0 14px;overflow:hidden}#dehnen .bal i{display:block;height:100%;background:#dc4a26}
#dehnen .hin{font-size:clamp(17px,4.4vw,20px);font-weight:500;min-height:4.3em}
#dehnen .ende{flex:1;display:grid;place-content:center;justify-items:center;text-align:center;gap:12px}#dehnen .ende svg{height:42vh}#dehnen .ende h2{font-size:42px}
@media(orientation:landscape) and (max-height:560px),(min-width:820px){#dehnen .ueb{grid-template-rows:none;grid-template-columns:1.2fr 1fr;gap:24px;align-items:center}#dehnen .ueb .bild{height:100%}}
@media(max-height:680px){#dehnen .hin{min-height:3em}#dehnen .pult{padding-top:12px}#dehnen .pult .zahl{font-size:44px}}
@media(max-height:480px){#dehnen .ansage h2{font-size:26px;margin:0 0 6px}#dehnen .pult{display:grid;grid-template-columns:1fr 1.2fr;gap:18px;align-items:center;padding-top:14px}#dehnen .pult .z{margin:0}#dehnen .uhr{font-size:72px}#dehnen .ueb h2{font-size:28px}#dehnen .blase{padding:10px 14px;font-size:16px}#dehnen .szene{grid-template-columns:minmax(0,22%) minmax(0,1fr)}#dehnen .szene .s{flex-direction:row}#dehnen .blase{flex:1;align-self:start}}`;
const st=document.createElement('style');st.textContent=CSS;document.head.append(st);
const root=document.createElement('div');root.id='dehnen';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Dehnen mit Mentor');document.body.append(root);
const q1=x=>root.querySelector(x),E={pause:'10',stimme:true,ton:true};
try{Object.assign(E,JSON.parse(localStorage.getItem('fk_dehnen')||'{}'))}catch(e){}
const merken=()=>{try{localStorage.setItem('fk_dehnen',JSON.stringify(E))}catch(e){}};
/* ---------- Schritte: jede Seite und jeder Teil einzeln ---------- */
const STEPS=[];EX.forEach((e,i)=>{const n=e.teile?e.teile.length:(e.seiten||1);for(let j=0;j<n;j++)STEPS.push({e,i,j,sek:e.wdh?e.wdh*e.takt:e.sek,label:e.teile?e.teile[j]:e.seiten?(j?'Andere Seite':'Erste Seite'):''})});
const ARBEIT=STEPS.reduce((a,x)=>a+x.sek,0),minuten=()=>Math.round((ARBEIT+STEPS.length*E.pause)/60);
const dosis=e=>e.wdh?(e.teile?`${e.teile.length} × ${e.wdh} Wiederholungen`:`${e.wdh} Wiederholungen pro Seite`):e.sek===60?(e.seiten?'1 Minute pro Seite':'1 Minute'):`${e.sek} Sekunden pro Seite`;
const einheit=s=>s.e.wdh?`${s.e.wdh} Wiederholungen`:`${s.e.sek} Sekunden`;
const ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
function pose(e,t){const a=e.frames;if(a.length<2)return a[0];const T=e.art==='wdh'?e.takt/a.length:e.tempo,x=t/T,i=Math.floor(x)%a.length,r=x%1,v=e.art==='wdh'?r:Math.min(1,r/.6);return misch(a[i],a[(i+1)%a.length],v*v*(3-2*v))}
const bildVon=(s,t)=>{const e=s.e,q=e.teile&&s.j===2?misch(e.frames[0],e.frames[2],(1-Math.cos(t/e.takt*2*Math.PI))/2):pose(e,t);return zeichne(e,q,{teil:s.j,spiegel:e.seiten&&s.j===1})};
/* ---------- Ton, Stimme, Bildschirm ---------- */
let AC,wach=null;
const piep=(h=660,d=.12)=>{if(!E.ton||!AC)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.frequency.value=h;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)};
const still=()=>{try{speechSynthesis.cancel()}catch(e){}};
const sag=t=>{if(!E.stimme||!window.speechSynthesis)return;try{still();const u=new SpeechSynthesisUtterance(t);u.lang='de-DE';const v=speechSynthesis.getVoices().find(v=>v.lang.startsWith('de'));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}};
async function wachhalten(){try{wach=await navigator.wakeLock.request('screen')}catch(e){wach=null}}
document.addEventListener('visibilitychange',()=>{if(R&&!document.hidden)wachhalten()});
/* ---------- Ablauf ---------- */
let R=null,OPT={},TI=null,letzte=0;
const hinweise=e=>[...e.achte,...(e.leichter?[e.leichter]:[])];
function startseite(){still();R=null;clearInterval(TI);
 root.innerHTML=`<div class="blatt start"><div class="kopf"><span>${OPT.woche!=null?`Diese Woche ${OPT.woche} von 3 bis 4`:''}</span><button class="zu" data-d="zu">Schließen</button></div>
 <div class="held">${stehend}<div class="r"><h2>Dehnen</h2><p>${EX.length} Übungen für Füße, Beine, Hüfte und Rücken, <span id="dMin"></span> Minuten mit Pausen. Am besten nach dem Training.</p><button class="hp" data-d="los">Starten</button></div></div>
 <div class="wahl"><label>Pause zum Umbauen<select id="dPause">${[6,10,15].map(x=>`<option value="${x}" ${+E.pause===x?'selected':''}>${x} Sekunden</option>`).join('')}</select></label><label>Hinweise vorlesen<input type="checkbox" id="dStimme" ${E.stimme?'checked':''}></label><label>Töne<input type="checkbox" id="dTon" ${E.ton?'checked':''}></label></div>
 <p class="leise">Ziehen im Muskel ist in Ordnung, stechender Schmerz im Gelenk nicht. Dann abbrechen. Bei Beschwerden oder nach einer Operation vorher ärztlich klären.</p>
 <ol class="liste">${EX.map((e,i)=>`<li><details><summary>${zeichne(e,e.frames[0])}<span><b>${i+1}. ${e.name}</b><span class="leise">${dosis(e)}</span></span></summary><div>
 ${e.video1.length?`<p class="rot">${e.video1.join(', ')}</p>`:''}${e.dazu.length?`<p class="leise">Dazu: ${e.dazu.join(', ')}</p>`:''}<p>${e.wofuer}</p>
 <h4>So geht’s</h4><ol>${e.ablauf.map(x=>`<li style="background:none;padding:0">${x}</li>`).join('')}</ol><h4>Achte auf</h4><ul>${e.achte.map(x=>`<li style="background:none;padding:0">${x}</li>`).join('')}</ul>
 ${e.leichter?`<h4>Leichter</h4><p>${e.leichter}</p>${e.leichtPose?zeichne(e,e.leichtPose):''}`:''}<p class="leise" style="font-size:14px">Im Video ab ${e.video}${e.ansicht?`, Bild ${e.ansicht}`:''}</p><button data-ab="${i}">Ab hier starten</button></div></details></li>`).join('')}</ol></div>`;
 q1('#dMin').textContent=minuten();
 q1('#dPause').onchange=e=>{E.pause=e.target.value;merken();q1('#dMin').textContent=minuten()};q1('#dStimme').onchange=e=>{E.stimme=e.target.checked;merken()};q1('#dTon').onchange=e=>{E.ton=e.target.checked;merken()}}
function los(n){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}
 R={n,ph:'um',t:0,lauf:true,gem:0};letzte=performance.now();clearInterval(TI);TI=setInterval(takt,40);wachhalten();schritt(n)}
function schritt(n){if(n>=STEPS.length)return fertig();n=Math.max(0,n);Object.assign(R,{n,ph:'um',t:0,ende:false});const s=STEPS[n],neu=s.j===0;maleUm(s,neu);
 sag(neu?`${s.e.name}. ${s.e.teile?s.label+'. ':''}${s.e.ablauf.slice(0,2).join(' ')}`:s.e.seiten?'Seite wechseln.':s.label)}
const kopfz=s=>`<div class="kopf"><span>Übung ${s.i+1} von ${EX.length}</span><button class="zu" data-d="start">Beenden</button></div>`;
function maleUm(s,neu){R.sek=-1;
 root.innerHTML=`<div class="blatt">${kopfz(s)}<div class="ansage"><h2>${s.e.name}</h2>${neu?`<div class="szene"><div class="m">${stehend}</div><div class="s"><div class="blase">${s.e.ablauf.slice(0,2).join(' ')}</div><div class="vor" id="dBild">${bildVon(s,0)}</div></div></div>`:`<p class="rot" style="font-size:20px">${s.e.seiten?'Seite wechseln':s.label}</p><div class="vor" id="dBild" style="padding:14px 0">${bildVon(s,0).replace('<svg','<svg style="max-height:none"')}</div>`}</div>
 <div class="pult"><div class="z"><div><b>${neu?'Gleich bist du dran':s.e.seiten?'Andere Seite':'Nächster Teil'}</b><span>${[s.label&&neu?s.label:'',einheit(s)].filter(Boolean).join(', ')}</span></div><div class="zahl" id="dZahl" role="timer"></div></div><div class="kn2"><button data-d="zur">Zurück</button><button class="kn" data-d="jetzt">Sofort starten</button></div></div></div>`}
function maleAn(s){Object.assign(R,{ph:'an',t:0,sek:-1,hi:-1,wh:-1});
 root.innerHTML=`<div class="blatt">${kopfz(s)}<div class="ueb"><div class="bild" id="dBild">${bildVon(s,0)}</div><div><div class="z"><div><h2>${s.e.name}</h2><p class="leise" style="margin-top:4px">${s.label||dosis(s.e)}</p></div><div class="uhr" id="dZahl" role="timer"></div></div><div class="bal"><i id="dBal" style="width:0"></i></div><p class="hin" id="dHin" aria-live="polite"></p><p class="rot">${(s.e.video1.length?s.e.video1:s.e.dazu).join(', ')}</p></div></div>
 <div class="kn3" style="margin-top:14px"><button data-d="zur">Zurück</button><button class="hp" data-d="halt">Pause</button><button data-d="vor">Weiter</button></div></div>`;piep(880,.35)}
function takt(){if(!R)return;const j=performance.now(),dt=Math.min(1.5,(j-letzte)/1000);letzte=j;if(R.ende)return;const s=STEPS[R.n],e=s.e,Z=q1('#dZahl');
 if(R.lauf)R.t+=dt;
 if(e.frames.length>1&&!ruhig&&(R.lauf||R.ph==='um')){const b=q1('#dBild');if(b)b.innerHTML=bildVon(s,R.t)}
 if(!R.lauf)return;
 if(R.ph==='um'){const r=Math.max(0,Math.ceil(E.pause-R.t));if(r!==R.sek){R.sek=r;Z.textContent=r;if(r<=3&&r>0)piep(440)}if(R.t>=+E.pause)maleAn(s);return}
 R.gem+=dt;q1('#dBal').style.width=Math.min(100,R.t/s.sek*100)+'%';
 if(e.wdh){const w=Math.min(e.wdh,Math.floor(R.t/e.takt)+1);if(w!==R.wh){R.wh=w;Z.textContent=w;if(R.t<s.sek)piep(560,.07)}}
 else{const r=Math.max(0,Math.ceil(s.sek-R.t));if(r!==R.sek){R.sek=r;Z.textContent=r;if(r<=3&&r>0)piep(440)}}
 const h=hinweise(e),n=Math.min(h.length-1,Math.floor(R.t/(s.sek/h.length)));if(n!==R.hi&&(R.hi<0||s.sek-R.t>3)){R.hi=n;q1('#dHin').textContent=h[n];if(s.j===0)sag(h[n])}
 if(R.t>=s.sek){piep(990,.4);schritt(R.n+1)}}
function fertig(){const voll=R.gem>=.8*ARBEIT;let msg='';if(voll&&OPT.fertig)msg=OPT.fertig()||'';R.ende=true;clearInterval(TI);try{wach&&wach.release()}catch(e){}
 root.innerHTML=`<div class="blatt"><div class="ende">${stehend}<h2>Routine geschafft</h2><p>${voll?msg||'Für heute eingetragen.':'Du hast viel übersprungen, deshalb zählt es nicht von selbst. Du kannst die Quest trotzdem von Hand abhaken.'}</p></div><button class="hp" data-d="zu">Fertig</button></div>`;sag('Routine geschafft.');R=null}
function zu(){still();clearInterval(TI);R=null;try{wach&&wach.release()}catch(e){}root.classList.remove('an');root.innerHTML='';document.body.style.overflow='';OPT.zu&&OPT.zu()}
root.addEventListener('click',ev=>{ev.stopPropagation();const b=ev.target.closest('button');if(!b)return;
 if(b.dataset.ab!=null)return los(STEPS.findIndex(s=>s.i===+b.dataset.ab));
 const d=b.dataset.d;if(d==='zu')zu();else if(d==='start')startseite();else if(d==='los')los(0);else if(!R)return;
 else if(d==='jetzt')maleAn(STEPS[R.n]);else if(d==='vor')schritt(R.n+1);
 else if(d==='zur')schritt(R.ph==='an'?R.n:R.n-1);
 else if(d==='halt'){R.lauf=!R.lauf;b.textContent=R.lauf?'Pause':'Fortsetzen';if(!R.lauf)still()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('an'))R?startseite():zu()});
window.FKDehnen={open(o){OPT=o||{};root.classList.add('an');document.body.style.overflow='hidden';startseite();const b=q1('[data-d=los]');b&&b.focus({preventScroll:true})},aktiv:()=>root.classList.contains('an'),gesicht:gesichtBild,schritte:STEPS,minuten};
})();
