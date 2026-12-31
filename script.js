(()=>{const N="L’Ouverture;La Vache;La Famille d’Imran;Les Femmes;La Table servie;Les Bestiaux;Al-Araf;Le Butin;Le Repentir;Jonas;Houd;Joseph;Le Tonnerre;Abraham;Al-Hijr;Les Abeilles;Le Voyage nocturne;La Caverne;Marie;Ta-Ha;Les Prophètes;Le Pèlerinage;Les Croyants;La Lumière;Le Discernement;Les Poètes;Les Fourmis;Le Récit;L’Araignée;Les Romains;Louqman;La Prosternation;Les Coalisés;Saba;Le Créateur;Ya-Sin;Les Rangés;Sad;Les Groupes;Le Pardonneur;Les Versets détaillés;La Consultation;L’Ornement;La Fumée;L’Agenouillée;Al-Ahqaf;Muhammad;La Victoire éclatante;Les Appartements;Qaf;Les Vents qui éparpillent;Le Mont;L’Étoile;La Lune;Le Tout Miséricordieux;L’Événement;Le Fer;La Discussion;L’Exode;L’Éprouvée;Le Rang;Le Vendredi;Les Hypocrites;La Grande Perte;Le Divorce;L’Interdiction;La Royauté;La Plume;Celle qui montre la vérité;Les Voies d’ascension;Noé;Les Djinns;L’Enveloppé;Le Revêtu d’un manteau;La Résurrection;L’Homme;Les Envoyés;La Nouvelle;Les Anges qui arrachent;Il s’est renfrogné;L’Obscurcissement;La Rupture;Les Fraudeurs;La Déchirure;Les Constellations;L’Astre nocturne;Le Très-Haut;L’Enveloppante;L’Aube;La Cité;Le Soleil;La Nuit;Le Jour montant;L’Ouverture de la poitrine;Le Figuier;L’Adhérence;La Destinée;La Preuve;La Secousse;Les Coursiers;Le Fracas;La Course aux richesses;Le Temps;Les Calomniateurs;L’Éléphant;Qouraych;L’Ustensile;L’Abondance;Les Infidèles;Le Secours;Les Fibres;Le Monothéisme pur;L’Aube naissante;Les Hommes".split(";");
const T={1:["بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ","Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux. Louange à Allah, Seigneur des mondes, le Tout Miséricordieux, le Très Miséricordieux, Maître du Jour de la rétribution. C’est Toi que nous adorons et Toi dont nous implorons l’aide. Guide-nous sur le droit chemin, le chemin de ceux que Tu as comblés de bienfaits, non de ceux qui ont encouru Ta colère ni des égarés."],
112:["قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ","Dis : Il est Allah, l’Unique, Allah, Celui dont tout dépend. Il n’a pas engendré et n’a pas été engendré, et nul n’est égal à Lui."],
113:["قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ","Dis : Je cherche protection auprès du Seigneur de l’aube naissante, contre le mal de ce qu’Il a créé, contre le mal de l’obscurité quand elle s’étend, contre le mal de celles qui soufflent sur les nœuds, et contre le mal de l’envieux quand il envie."],
114:["قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ","Dis : Je cherche protection auprès du Seigneur des hommes, Roi des hommes, Dieu des hommes, contre le mal du tentateur furtif qui souffle le mal dans les poitrines des hommes, qu’il soit djinn ou homme."]};
Object.assign(T,{
103:["وَالْعَصْرِ ۝ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ ۝ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ","Par le temps ! L’homme est certes en perdition, sauf ceux qui croient, font de bonnes œuvres, se recommandent la vérité et se recommandent la patience."],
105:["أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ ۝ أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ ۝ وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ ۝ تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ ۝ فَجَعَلَهُمْ كَعَصْفٍ مَّأْكُولٍ","N’as-tu pas vu comment ton Seigneur a traité les gens de l’éléphant ? N’a-t-Il pas déjoué leur ruse ? Il a envoyé contre eux des oiseaux par volées, qui leur lançaient des pierres d’argile, et Il les a rendus pareils à de la paille mâchée."],
106:["لِإِيلَافِ قُرَيْشٍ ۝ إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ ۝ فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ ۝ الَّذِي أَطْعَمَهُم مِّن جُوعٍ وَآمَنَهُم مِّنْ خَوْفٍ","À cause du pacte des Qouraych, leur pacte pour le voyage d’hiver et d’été, qu’ils adorent le Seigneur de cette Maison, qui les a nourris contre la faim et rassurés contre la peur."],
107:["أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ ۝ فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ ۝ وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ ۝ فَوَيْلٌ لِّلْمُصَلِّينَ ۝ الَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ ۝ الَّذِينَ هُمْ يُرَاءُونَ ۝ وَيَمْنَعُونَ الْمَاعُونَ","Vois-tu celui qui traite de mensonge la Rétribution ? C’est lui qui repousse l’orphelin et n’encourage pas à nourrir le pauvre. Malheur à ceux qui prient tout en négligeant leur prière, qui agissent par ostentation et refusent l’aide la plus simple."],
108:["إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ۝ فَصَلِّ لِرَبِّكَ وَانْحَرْ ۝ إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ","Nous t’avons accordé l’Abondance. Prie donc pour ton Seigneur et sacrifie. C’est celui qui te hait qui sera sans postérité."],
109:["قُلْ يَا أَيُّهَا الْكَافِرُونَ ۝ لَا أَعْبُدُ مَا تَعْبُدُونَ ۝ وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ ۝ وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ ۝ وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ ۝ لَكُمْ دِينُكُمْ وَلِيَ دِينِ","Dis : Ô vous les infidèles ! Je n’adore pas ce que vous adorez, et vous n’adorez pas ce que j’adore. Je n’adorerai pas ce que vous avez adoré, et vous n’adorerez pas ce que j’adore. À vous votre religion, et à moi la mienne."],
110:["إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ ۝ وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا ۝ فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا","Quand viennent le secours d’Allah et la victoire, et que tu vois les gens entrer en foule dans la religion d’Allah, célèbre la louange de ton Seigneur et demande-Lui pardon. Il accueille toujours le repentir."],
111:["تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ ۝ مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ ۝ سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ ۝ وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ ۝ فِي جِيدِهَا حَبْلٌ مِّن مَّسَدٍ","Que périssent les deux mains d’Abou Lahab, et qu’il périsse ! Ses biens et ce qu’il a acquis ne lui serviront à rien. Il brûlera dans un feu plein de flammes, de même que sa femme, la porteuse de bois, au cou de laquelle est une corde de fibres."]});
N.forEach((n,i)=>{const k=i+1,t=T[k];document.getElementById("ls").insertAdjacentHTML("beforeend",`<details><summary>${k}. ${n}</summary><div>${t?`<p class="a" lang="ar" dir="rtl">${k>1?"بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ<br>":""}${t[0]}</p><p>${t[1]}</p>`:`<a href="https://quran.com/fr/${k}" target="_blank" rel="noopener">Lire la sourate en arabe et en français sur Quran.com</a>`}</div></details>`)})})();
;
[["Pardon","أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ","Astaghfiroullaha wa atoubou ilayh","Je demande pardon à Allah et je me repens à Lui.","Sunna"],
["Pardon : la grande formule","اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ","Allahoumma anta rabbi la ilaha illa ant, khalaqtani wa ana ‘abdouk, wa ana ‘ala ‘ahdika wa wa‘dika mastata‘t, a‘oudhou bika min charri ma sana‘t, abou’ou laka bini‘matika ‘alayya, wa abou’ou bidhanbi faghfir li, fa innahou la yaghfirou dhounouba illa ant","Ô Allah, Tu es mon Seigneur, nul autre dieu que Toi. Tu m’as créé, je suis Ton serviteur et je tiens mon engagement autant que je peux. Je cherche protection auprès de Toi contre le mal que j’ai fait. Je reconnais Tes bienfaits et mon péché : pardonne-moi, car Toi seul pardonnes.","Boukhari"],
["Au réveil","الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ","Al hamdou lillahi lladhi ahyana ba‘da ma amatana wa ilayhi nnouchour","Louange à Allah qui nous a rendu la vie après nous avoir fait mourir, et vers Lui est la résurrection.","Boukhari"],
["Avant de dormir","بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا","Bismika llahoumma amoutou wa ahya","En Ton nom, ô Allah, je meurs et je vis.","Boukhari"],
["Avant de manger","بِسْمِ اللَّهِ","Bismillah","Au nom d’Allah.","Sunna"],
["Après le repas","الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ","Al hamdou lillahi lladhi at‘amani hadha wa razaqanihi min ghayri hawlin minni wa la qouwwa","Louange à Allah qui m’a nourri de ceci et me l’a accordé sans force ni puissance de ma part.","Abou Daoud, Tirmidhi"],
["En sortant de la maison","بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ","Bismillah, tawakkaltou ‘ala llah, wa la hawla wa la qouwwata illa billah","Au nom d’Allah, je m’en remets à Allah ; il n’y a de force ni de puissance que par Allah.","Abou Daoud, Tirmidhi"],
["En voyage","سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ","Soubhana lladhi sakhkhara lana hadha wa ma kounna lahou mouqrinin, wa inna ila rabbina lamounqaliboun","Gloire à Celui qui a mis ceci à notre service alors que nous n’en étions pas capables. C’est vers notre Seigneur que nous retournerons.","Coran 43:13-14"],
["Pour les parents","رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا","Rabbi rhamhouma kama rabbayani saghira","Seigneur, fais-leur miséricorde comme ils m’ont élevé quand j’étais petit.","Coran 17:24"],
["Pour apprendre","رَّبِّ زِدْنِي عِلْمًا","Rabbi zidni ‘ilma","Seigneur, augmente mon savoir.","Coran 20:114"],
["Inquiétude et tristesse","اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ","Allahoumma inni a‘oudhou bika mina lhammi wal hazan","Ô Allah, je cherche protection auprès de Toi contre le souci et la tristesse.","Boukhari"],
["Dans l’épreuve","لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ","La ilaha illa anta soubhanaka inni kountou mina dhdhalimin","Nul dieu à part Toi, gloire à Toi ! J’ai été du nombre des injustes.","Coran 21:87"],
["Le bien ici-bas et dans l’au-delà","رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ","Rabbana atina fi ddounya hasanatan wa fil akhirati hasanatan wa qina ‘adhaba nnar","Notre Seigneur, accorde-nous le bien ici-bas et le bien dans l’au-delà, et protège-nous du châtiment du Feu.","Coran 2:201"],
["Un cœur ferme","رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ الْوَهَّابُ","Rabbana la touzigh qouloubana ba‘da idh hadaytana wa hab lana min ladounka rahma, innaka anta lwahhab","Notre Seigneur, ne laisse pas dévier nos cœurs après nous avoir guidés, et accorde-nous Ta miséricorde. Tu es le Grand Donateur.","Coran 3:8"],
["En entrant à la mosquée","اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ","Allahoumma ftah li abwaba rahmatik","Ô Allah, ouvre-moi les portes de Ta miséricorde.","Mouslim"],
["En sortant de la mosquée","اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ","Allahoumma inni as’alouka min fadlik","Ô Allah, je Te demande de Ta grâce.","Mouslim"],
["En entrant aux toilettes","اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ","Allahoumma inni a‘oudhou bika mina lkhoubouthi wal khaba’ith","Ô Allah, je cherche protection auprès de Toi contre les démons mâles et femelles.","Boukhari, Mouslim"],
["Visiter un malade","لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ","La ba’sa, tahouroun in cha’a llah","Ce n’est rien de grave, c’est une purification, si Allah le veut.","Boukhari"]
].forEach(([t,a,p,f,s])=>document.getElementById("ld").insertAdjacentHTML("beforeend",`<details><summary>${t}</summary><div><p class="a" lang="ar" dir="rtl">${a}</p><p><i>${p}</i></p><p>${f}</p><small>${s}</small></div></details>`));
;
const V={Paris:[48.8566,2.3522],"Bois-Colombes":[48.9148,2.2682],Marseille:[43.2965,5.3698],Lyon:[45.764,4.8357],Toulouse:[43.6047,1.4442],Nice:[43.7102,7.262],Nantes:[47.2184,-1.5536],Strasbourg:[48.5734,7.7521],Montpellier:[43.6108,3.8767],Bordeaux:[44.8378,-0.5792],Lille:[50.6292,3.0573],Rennes:[48.1173,-1.6778],Grenoble:[45.1885,5.7245]};
const $=id=>document.getElementById(id),R=Math.PI/180;
const lire=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}};
const garder=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
for(const v in V)$("ville").add(new Option(v,v));
$("ville").value=lire("ville","Paris");$("angle").value=lire("angle","12");
for(const id of ["ville","angle"])$(id).onchange=e=>{garder(id,e.target.value);maj()};
const jourParis=d=>new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Paris"}).format(d);
const heure=d=>d.toLocaleTimeString("fr-FR",{timeZone:"Europe/Paris",hour:"2-digit",minute:"2-digit"});
function calcul(jour){
  const [lat,lng]=V[$("ville").value],A=+$("angle").value;
  const base=Date.parse(jour+"T00:00:00Z"),d=base/864e5+2440587.5-2451545+.5-lng/360;
  const g=(357.529+.98560028*d)*R,q=280.459+.98564736*d;
  const L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,e=(23.439-3.6e-7*d)*R;
  const ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))/R/15,dec=Math.asin(Math.sin(e)*Math.sin(L));
  const eq=((q/15-ra)%24+36)%24-12,midi=12-lng/15-eq;
  const H=alt=>Math.acos((Math.sin(alt*R)-Math.sin(lat*R)*Math.sin(dec))/(Math.cos(lat*R)*Math.cos(dec)))/R/15;
  const s=H(-.833),lever=midi-s,coucher=midi+s,nuit=24-2*s;
  let h=H(-A);const part=nuit*A/60;
  const fajr=isNaN(h)||lever-(midi-h)>part?lever-part:midi-h;
  const icha=isNaN(h)||midi+h-coucher>part?coucher+part:midi+h;
  const asr=midi+H(Math.atan(1/(1+Math.tan(Math.abs(lat*R-dec))))/R);
  return [["Fajr",fajr],["Lever du soleil",lever],["Dhuhr",midi+1/60],["Asr",asr],["Maghrib",coucher],["Icha",icha]]
    .map(([n,t])=>({n,t:new Date(base+Math.round(t*60)*6e4),priere:n!=="Lever du soleil"}));
}
let actif=false,audio=null,ctx,dernier="";
function sonner(){
  if(audio){audio.currentTime=0;audio.play().catch(()=>$("etat").textContent="Le son est bloqué. Touchez « Écouter la sonnerie ».");return}
  ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume();
  [392,523,659].forEach((f,i)=>{const o=ctx.createOscillator(),v=ctx.createGain(),t=ctx.currentTime+i*.3;o.frequency.value=f;v.gain.setValueAtTime(.25,t);v.gain.exponentialRampToValueAtTime(.001,t+1);o.connect(v).connect(ctx.destination);o.start(t);o.stop(t+1)});
  if(window.speechSynthesis){const u=new SpeechSynthesisUtterance("الله أكبر، الله أكبر");u.lang="ar-SA";u.rate=.7;speechSynthesis.cancel();speechSynthesis.speak(u)}
}
$("activer").onclick=()=>{actif=!actif;$("activer").textContent=actif?"Désactiver la sonnerie":"Activer la sonnerie";$("etat").textContent=actif?"Sonnerie activée. Gardez cette page ouverte et le son allumé.":"La sonnerie est désactivée.";if(actif)sonner()};
$("test").onclick=sonner;
function base(f){try{const r=indexedDB.open("adhan",1);r.onupgradeneeded=()=>r.result.createObjectStore("s");r.onsuccess=()=>f(r.result.transaction("s","readwrite").objectStore("s"))}catch(e){}}
const charger=b=>{if(audio)audio.pause();audio=new Audio(URL.createObjectURL(b))};
base(s=>{const g=s.get("f");g.onsuccess=()=>g.result&&charger(g.result)});
$("fichier").onchange=e=>{const f=e.target.files[0];if(!f)return;charger(f);base(s=>s.put(f,"f"));$("etat").textContent="Votre adhan est prêt. Touchez « Écouter la sonnerie »."};
const IQ={Fajr:15,Dhuhr:10,Asr:10,Maghrib:5,Icha:10};
for(const n in IQ){IQ[n]=+lire("iq"+n,IQ[n]);const l=document.createElement("label");l.textContent=n;const i=document.createElement("input");i.type="number";i.min=0;i.max=60;i.value=IQ[n];i.onchange=()=>{IQ[n]=+i.value;garder("iq"+n,i.value);maj()};l.append(i);$("iqamas").append(l)}
$("hj").value=lire("hj","");$("hj").onchange=e=>{garder("hj",e.target.value);maj()};
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{document.querySelectorAll("nav button").forEach(x=>x.setAttribute("aria-current",x===b));document.querySelectorAll(".vue").forEach(v=>v.classList.toggle("ouverte",v.id==="v-"+b.dataset.v));scrollTo(0,0)});
let n=0;const DH=["Soubhan Allah","Al hamdou lillah","Allahou akbar"];
function compter(){$("grain").textContent=n%33||(n?33:0);$("dhikr").textContent=DH[Math.floor(Math.max(n-1,0)/33)%3]}
$("grain").onclick=()=>{n++;compter()};$("zero").onclick=()=>{n=0;compter()};compter();
function semaine(){$("table").innerHTML="<tr><th>Jour</th><th>Fajr</th><th>Dhuhr</th><th>Asr</th><th>Maghrib</th><th>Icha</th></tr>"+[0,1,2,3,4,5,6].map(k=>{const d=new Date(Date.now()+k*864e5);return "<tr><td>"+d.toLocaleDateString("fr-FR",{timeZone:"Europe/Paris",weekday:"short",day:"numeric"})+"</td>"+calcul(jourParis(d)).filter(p=>p.priere).map(p=>"<td>"+heure(p.t)+"</td>").join("")+"</tr>"}).join("")}
function qibla(){const [la,lo]=V[$("ville").value],d=(39.8262-lo)*R,a=(Math.atan2(Math.sin(d),Math.cos(la*R)*Math.tan(21.4225*R)-Math.sin(la*R)*Math.cos(d))/R+360)%360;$("aiguille").style.transform=`rotate(${a}deg)`;$("angleq").textContent=Math.round(a)+"° depuis le nord, vers l’est. Repérez le nord avec une boussole."}
const CIEL={Fajr:["#241a5e","#e88aa0",18,66],Dhuhr:["#3f8fe0","#bfe6ff",38,18],Asr:["#5a7fd0","#ffd08a",56,34],Maghrib:["#4a2080","#ff8a4c",38,62],Icha:["#05021a","#2c1c66",50,24]};
function image(n){const [h,b,x,y]=CIEL[n];return `<svg viewBox="0 0 76 76" aria-hidden="true"><defs><linearGradient id="g${n}" x2="0" y2="1"><stop stop-color="${h}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><path fill="url(#g${n})" d="M0 0h76v76H0z"/><circle cx="${x}" cy="${y}" r="10" fill="#fff1bd"/>${n==="Icha"?`<circle cx="${x+6}" cy="${y-3}" r="9" fill="${h}"/>`:""}<path fill="#0c0524" d="M0 76V62h16V52q10-18 20 0v10h18V40h5v22h17v14Z"/></svg>`}
for(let k=0;k<70;k++){const e=document.createElement("i");e.style.cssText=`left:${k*37.7%100}%;top:${k*k*7.3%55}%;opacity:${.3+k%7/10}`;$("etoiles").append(e)}
function maj(){
  const now=new Date(),jour=jourParis(now),liste=calcul(jour);
  let next=liste.find(p=>p.priere&&p.t>now);
  if(!next)next=calcul(jourParis(new Date(+now+864e5)))[0];
  const s=Math.max(0,Math.floor((next.t-now)/1000)),z=n=>String(n).padStart(2,"0");
  $("prochaine").textContent=next.n+" à "+heure(next.t);
  $("compte").textContent=z(s/3600|0)+":"+z(s/60%60|0)+":"+z(s%60);
  $("date").textContent=now.toLocaleDateString("fr-FR",{timeZone:"Europe/Paris",weekday:"long",day:"numeric",month:"long"});
  $("liste").innerHTML=liste.filter(p=>p.priere).map(p=>`<li class="${p.n===next.n?"on":""}">${image(p.n)}<div><span>${p.n}</span><small>Iqama ${heure(new Date(+p.t+IQ[p.n]*6e4))}</small></div><b>${heure(p.t)}</b></li>`).join("");
  $("horloge").textContent=heure(now);$("lever").textContent=heure(liste[1].t);$("jumua").textContent=$("hj").value||"à régler";
  $("hijri").textContent=now.toLocaleDateString("fr-FR-u-ca-islamic-umalqura",{timeZone:"Europe/Paris",day:"numeric",month:"long",year:"numeric"});
  qibla();semaine();
  const du=liste.find(p=>p.priere&&now>=p.t&&now-p.t<6e4);
  if(du&&actif&&dernier!==jour+du.n){dernier=jour+du.n;sonner();$("etat").textContent="C’est l’heure de la prière : "+du.n+"."}
}
maj();setInterval(maj,1000);
