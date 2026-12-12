# Tema 2.3 — Zdravstvena ekonometrija

**Zdravstvena ekonometrija je disciplina izvlačenja pouzdane tvrdnje o uzroku i posljedici iz neurednih stvarnih zdravstvenih podataka, tako da, kad vam netko kaže da je intervencija djelovala, možete prosuditi mogu li podaci nositi težinu te riječi.**

## Zašto je ovo važno u zdravstvenoj ekonomici

Gotovo svaka odluka zdravstvenog čelnika počiva na uzročnoj tvrdnji: ovaj lijek snižava smrtnost, ta ambulanta smanjila je prijeme, ova reforma plaćanja skratila je čekanje. Tvrdnju je lako izreći, a teško zaslužiti. Dvije skupine pacijenata razlikuju se u ishodu, ali su se razlikovale i prije nego što je itko intervenirao — bolesniji traže više skrbi, bogatije regije prve usvajaju nove programe, motivirane ambulante se javljaju za pilote. Temeljni problem je što nikad ne opažamo što bi se dogodilo liječenoj skupini da nije bila liječena. Sve u ovoj temi odnosi se na iskreno približavanje tom nedostajućem usporedniku.

Ulozi su javni novac i životi. Samouvjerena, ali pogrešna uzročna tvrdnja usmjerava proračun prema intervenciji koja ne čini ništa ili povlači onu koja je tiho spašavala živote; obje pogreške plaćaju se u ishodima, a ne samo u valuti. Kad nacionalni platitelj odluči uvesti program na cijelom državnom području na temelju regionalnog vrednovanja, kvaliteta uzročnog rasuđivanja tog vrednovanja je razlika između povećanja uspjeha i povećanja iluzije. Čelnici rijetko sami provode analizu, ali je naručuju, financiraju i djeluju prema njoj — što znači da je vještina procjene njihova.

Ova tema namjerno nije udžbenik statistike (vidi granice opsega knjige). Neće izvoditi procjenitelj niti preporučivati softver. Njezin je posao reći vam *čemu* je svaka metoda namijenjena, kada uzročna tvrdnja zaslužuje vaše povjerenje i kako naručiti i procijeniti ekonometrijski rad da vas ne zavede sofisticiran model niti da odbacujete dobre dokaze. Gdje analiza hrani model odlučivanja koji ekstrapolira izvan podataka, taj aparat pripada Temi 2.2 — Modeliranje; ovdje ostajemo uz samu procjenu i je li uzročna.

## Ključni pojmovi

[Zdravstvena ekonometrija](https://en.wikipedia.org/wiki/Econometrics) je primjena statističkih metoda na zdravstvene podatke i podatke o zdravstvenoj skrbi radi mjerenja odnosa i, prije svega, radi potpore [uzročnom zaključivanju](https://en.wikipedia.org/wiki/Causal_inference) — pokušaju utvrđivanja da promjena jedne stvari *uzrokuje* promjenu druge, a ne da se samo kreće s njom. Disciplina postoji jer je korelacija u zdravstvenim podacima obilna i varljiva te jer je čisti eksperiment koji bi riješio pitanje često nemoguć, neetičan ili neprihvatljivo skup.

Središnja prepreka je [zbunjujući čimbenik](https://en.wikipedia.org/wiki/Confounding): treći čimbenik koji utječe i na to tko prima intervenciju i na ishod koji doživljava, stvarajući povezanost koja nije uzročna. Pacijenti na novom antikoagulansu mogu krvariti manje od onih na starom ne zato što je lijek sigurniji nego zato što su oprezni propisivači dali lijek pacijentima nižeg rizika. Dob, deprivacija, težina bolesti i prosudba kliničara neumoljivi su zbunjujući čimbenici u zdravstvenim podacima, a oni koje možete izmjeriti rijetko su oni koji su najvažniji.

Usko je povezana [pristranost odabira](https://en.wikipedia.org/wiki/Selection_bias): ljudi u vašoj liječenoj i usporednoj skupini razvrstani su u njih procesom — samoodabirom, kliničkom trijažom, zemljopisom, administrativnom prihvatljivošću — koji je i sam povezan s ishodom. Telezdravstvena usluga koju koriste digitalno samouvjereni pokazat će dobre rezultate dijelom jer su njezini korisnici na početku bili zdraviji i organiziraniji. Odabir nije smetnja koju treba otresti s podataka; to je često cijela priča, a posao metode je da je neutralizira.

Zlatni standard za to je [randomizirano kontrolirano ispitivanje](https://en.wikipedia.org/wiki/Randomized_controlled_trial) (RCT), u kojem se sudionici rasporeduju na liječenje ili kontrolu slučajem. Randomizacija djeluje jer u prosjeku uravnotežuje i zbunjujuće čimbenike na koje ste se sjetili i one na koje niste, pa se svaka razlika u ishodu može pripisati intervenciji. Discipline koje štite ispitivanje — analiza pacijenata u skupini u koju su randomizirani, poznata kao analiza [namjere liječenja](https://en.wikipedia.org/wiki/Intention-to-treat_analysis), i prethodna registracija ishoda — postoje da spriječe povratak problema odabira na sporedna vrata.

Ispitivanja nisu uvijek izvediva, pa velik dio zdravstvene ekonometrije radi s opservacijskim podacima i posuđuje vjerodostojnost od [prirodnog eksperimenta](https://en.wikipedia.org/wiki/Natural_experiment) — situacije u kojoj nešto izvan kontrole sudionika (uvođenje politike, pravilo prihvatljivosti, ždrijeb, nagla promjena cijene) oponaša slučajnu raspodjelu. Ponavljaju se četiri kvazieksperimentalna dizajna:

- [Razlika u razlikama](https://en.wikipedia.org/wiki/Difference_in_differences) uspoređuje *promjenu* ishoda za skupinu izloženu intervenciji s *promjenom* za neizloženu usporednu skupinu u istom razdoblju. Njezina vjerodostojnost počiva na pretpostavci „paralelnih trendova”: da bi se, bez intervencije, ishodi dviju skupina kretali usporedno.
- Procjena [instrumentalnim varijablama](https://en.wikipedia.org/wiki/Instrumental_variables_estimation) koristi varijablu koja utječe na to tko je liječen, ali nema izravnog učinka na ishod osim kroz liječenje — udaljenost do ambulante, broj ždrijeba, nasumično dodijeljen recenzent — da izolira varijaciju u liječenju oslobođenu zbunjujućih čimbenika. Valjan instrument zaista je teško naći i nemoguće ga potpuno testirati.
- [Diskontinuitet regresije](https://en.wikipedia.org/wiki/Regression_discontinuity_design) iskorištava oštar prag — rezultat rizika, dob, granicu dohotka — koji određuje prihvatljivost. Ljudi tik iznad i tik ispod crte praktički su identični osim po pristupu intervenciji, pa njihova usporedba približava lokalni eksperiment.
- Metode [panel podataka](https://en.wikipedia.org/wiki/Panel_data) prate iste jedinice (pacijente, bolnice, regije) kroz vrijeme, omogućujući analitičaru da kontrolira sve stabilno u jedinici što se nikad ne mijenja i tako ukloni veliku klasu zbunjujućih čimbenika koje jedan presjek ne može.

Naposljetku, [nedostajući podaci](https://en.wikipedia.org/wiki/Missing_data) leže ispod svega toga. Pacijenti ispadaju, zapisi su nepotpuni i — presudno — razlog zbog kojeg podaci nedostaju često je povezan s ishodom, pa odbacivanje nepotpunih zapisa tiho ponovno uvodi pristranost odabira. Kako se postupilo s nedostajanjem jedno je od prvih pitanja koje treba postaviti svakoj studiji.

## Najbolje prakse

1. **Krenite od kontračinjeničnog stanja, a ne od metode.** Prije nego što itko odabere procjenitelj, prisilite pitanje: što je usporedba i zašto bismo vjerovali da nam govori što bi se dogodilo bez intervencije? Vjerodostojnost svakog rezultata proizlazi iz te usporedbe, a ne iz sofisticiranosti statistike na njoj. Ako je odgovor nejasan, nijedna tehnika ga neće spasiti.

2. **Naručite dizajn prije prikupljanja podataka, a ne nakon.** Najjače uzročne tvrdnje dolaze iz dizajna planiranih unaprijed — randomiziranog uvođenja, unaprijed registrirane analize, dogovorene usporedne skupine — jer naknadno prilagođavanje metode postojećim podacima poziva analitičara da traži dok se ne pojavi laskav rezultat. Kad financirate vrednovanje, financirajte fazu dizajna i inzistirajte na pisanom planu analize prije nego što rezultati postoje.

3. **Dajte prednost randomizaciji gdje je etična i izvediva, uključujući uvođenje u fazama.** Ako program ne može doprijeti do svih odjednom, raspodijelite redoslijed pristupa ždrijebom ili randomizirajte koja mjesta idu prva. To pretvara operativno ograničenje u vjerodostojan eksperiment uz malo dodatnog troška i često je obranjivije od uskraćivanja liječenja bilo kome. Mnoga od najpouzdanijih vrednovanja politika jednostavno su uvođenja koja su randomizirana, a ne odabrana.

4. **Svaki kvazieksperimentalni dizajn tretirajte kao snop pretpostavki i natjerajte ga da navede svoje.** Razlika u razlikama živi ili umire o paralelnim trendovima; instrumentalne varijable o instrumentu koji je i relevantan i egzogen; diskontinuitet regresije o ljudima koji ne manipuliraju na kojoj strani praga završe. Dobar analitičar imenuje pretpostavku o kojoj njegov rezultat ovisi i pokazuje dokaze za nju; slab je skriva. Pitajte izričito: „što mora biti istinito da bi ovo bilo uzročno i kako znate da jest?”

5. **Zahtijevajte testove opovrgavanja, a ne samo naslovnu procjenu.** Vjerodostojan uzročni rad pokušava srušiti vlastitu tvrdnju: crta trendove prije intervencije da provjeri jesu li bili paralelni, testira skokove na lažnim pragovima gdje ih ne bi trebalo biti, pokazuje da instrument ne predviđa ishode koje ne bi smio dotaknuti. Prisutnost tih provjera signalizira pošten rad; njihovo odsustvo je upozorenje bez obzira na to koliki ili dobrodošao je učinak.

6. **Inzistirajte da znate kako se postupilo s nedostajućim podacima i ispadanjem.** Pitajte koji je dio ispitanika izgubljen, razlikuju li se izgubljeni od opaženih i koju je pretpostavku analiza napravila o njima. „Analiza potpunih slučajeva” — tiho odbacivanje svakoga s prazninom — najčešći je način na koji se pristranost odabira vraća u studiju koja je izgledala čisto. Smjer u kojem bi nedostajući podaci pomaknuli rezultat često je poznat čak i kad podaci nisu.

7. **Uskladite model s oblikom zdravstvenih podataka.** Troškovi su iskrivljeni nekolicinom vrlo skupih pacijenata, korištenje je brojanje koje ne može biti negativno, a podaci o preživljenju cenzurirani su kad praćenje završi. Standardne linearne metode ne pristaju tome i mogu zavesti; za svako postoje specijalizirani modeli. Ne trebate znati matematiku, ali biste trebali znati dovoljno da pitate „je li ova metoda prikladna za podatke o troškovima?” i očekujete pravi odgovor.

8. **Razdvojite učinak na liječene od učinka koji biste mogli povećati.** Mnoge kvazieksperimentalne metode procjenjuju *lokalni* učinak — učinak na ljude blizu praga ili one koje je instrument slučajno pomaknuo — koji ne mora biti jednak učinku uvođenja intervencije svima. Diskontinuitet regresije oko dobi od 65 godina govori o šezdesetpetogodišnjacima, a ne o četrdesetogodišnjacima. Prije generaliziranja broja pitajte čiji je to zapravo učinak.

9. **Razlikujte statističku značajnost od relevantnosti za odluku.** Precizno procijenjen sitan učinak može biti statistički značajan i ekonomski beznačajan; velik učinak može biti neizvjestan, a ipak vrijedan djelovanja s obzirom na uloge. Tražite veličinu učinka, njegov interval pouzdanosti i što znači u opsegu vašeg proračuna i populacije — a ne samo je li p-vrijednost prešla prag. Odluka ovisi o veličini i neizvjesnosti zajedno.

10. **Prosuđujte vanjsku valjanost jednako pažljivo kao unutarnju.** Studija može biti besprijekorna glede uzročnosti u vlastitom okruženju, a nebitna za vaše ako se populacija, zdravstveni sustav ili početni rizik razlikuju. Instrument koji je radio na američkom tržištu osiguranja ili dizajn validiran u skandinavskom registru možda se neće prenijeti u okruženje niskog dohotka s drukčijim podacima i poticajima. Pitajte „bi li ovaj učinak vrijedio u mom sustavu?” kao zasebno pitanje od „je li ovaj učinak stvaran?”

11. **Triangulirajte umjesto da vjerujete jednoj studiji.** Kad nekoliko metoda s različitim pretpostavkama — ispitivanje, razlika u razlikama, procjena instrumentalnim varijablama — upućuju u istom smjeru, povjerenje je zaslužen; kad se razilaze, neslaganje je informacija o tome koje pretpostavke ne drže. Naručite ili tražite više od jedne linije dokaza za svaku odluku dovoljno veliku da je važna i tretirajte usamljeni upadljiv rezultat kao hipotezu, a ne zaključak.

12. **Zapišite procjenu i čuvajte je uz odluku.** Zabilježite na koju ste se uzročnu tvrdnju oslonili, koji ju je dizajn proizveo, na kojoj je pretpostavci počivala i što bi promijenilo vaše mišljenje. To štiti organizaciju kad se rezultati kasnije ospore i nameće disciplinu navođenja neizvjesnosti prije, a ne poslije nego što je ishod poznat. Vrednovanje čije je obrazloženje nedokumentirano mišljenje je s grafikonom.

## Pitanja za raspravu s vašim timom

1. **Za posljednju veliku odluku koju smo opravdali dokazima, što je bila usporedna skupina — i bi li ona doista učinila isto bez intervencije?** Ovo pitanje ide ravno na kontračinjenično stanje, gdje se skriva većina slabih dokaza. Pređite dalje od naslovnog broja do strukture: tko je s kim uspoređen, kako su razvrstani u te skupine i što bi se dogodilo liječenoj skupini da se ništa nije promijenilo. Iskrene su napetosti da je najpogodnija usporedba — prije i poslije u istoj skupini ili dobrovoljci nasuprot nedobrovoljcima — obično najzbunjenija te da se ljudi koji su odabrali ili bili odabrani za intervenciju gotovo uvijek razlikuju od onih koji nisu. Dobra rasprava imenuje konkretne zbunjujuće čimbenike u igri (težinu, deprivaciju, motivaciju, odabir kliničara) i pita je li dizajn njih neutralizirao ili ih je samo ignorirao. Odgovor koji tražite nije „studija je recenzirana” nego jasan račun zašto je usporedba vjerodostojna — ili priznanje da nije i da je odluka počivala na prosudbi odjevenoj u dokaze.

2. **Kad naručujemo vrednovanje, kupujemo li dizajn ili samo izvješće?** Većina organizacija nabavlja vrednovanje kao isporuku koja stiže nakon što program već radi, a to je upravo kad su najjači uzročni dizajni već postali nemogući. Napetost je između operativne hitnosti — pokrenuti sada, mjeriti kasnije — i dokazne kvalitete, koja ovisi o odlukama donesenim prije nego što je prvi pacijent uključen: randomiziranom redoslijedu uvođenja, dogovorenoj usporednoj regiji, unaprijed registriranom ishodu i planu analize. Raspravite poziva li vaš proces naručivanja analitičare dovoljno rano da oblikuju dizajn ili tek dovoljno kasno da racionaliziraju rezultat. Iskren odgovor suočava se s činjenicom da jeftino retrospektivno vrednovanje može biti gore od nikakvog ako daje lažno povjerenje i promatra omogućuju li ugovori i vremenski rokovi dobar dizajn strukturno ili ga strukturno onemogućuju u vašoj organizaciji.

3. **Koju bismo tvrdnju odbili provesti u djelo i koji bi dokazi promijenili naše mišljenje?** Ovo pitanje testira tretira li tim dokaze kao pravi ulaz ili kao ukras za već donesenu odluku. Imenovanje unaprijed standarda dokaza koji tvrdnja mora zadovoljiti — i nalaza koji bi vas natjerao da promijenite smjer — najjača je zaštita od potvrdne pristranosti i od selektivnog oduševljenja koje dočekuje rezultate koji nam se sviđaju. Stvarna napetost je da dionici rijetko drže omiljene i neomiljene programe na istoj dokaznoj letvici; voljena inicijativa dobiva korist sumnje, prijeteća se rastavlja. Iskrena rasprava iznosi gdje te dvostruke mjerne letvice žive u vašoj organizaciji, dogovara što „dovoljno dobro za djelovanje” znači za odluke različitih veličina i prihvaća da je unaprijed obvezivanje na to što bi promijenilo vaše mišljenje neugodno upravo zato što bi moglo.

4. **Kad posuđujemo upadljiv rezultat iz drugog sustava, što pretpostavljamo da se prenosi s njim?** Studija može biti besprijekorna glede uzročnosti u vlastitom okruženju i ipak vas zavesti, jer populacija, zdravstveni sustav, početni rizik i poticaji koji su proizveli njezin učinak mogu biti nimalo nalik vašima. Napetost je u tome što najdojmljiviji dokazi obično dolaze odnekud drugdje — američkog tržišta osiguranja, skandinavskog registra, dobro opremljenog mjesta ispitivanja — a sama njegova strogost kuša vas da uvezete broj umjesto da ispitate njegovu prikladnost. Raspravite što bi moralo biti istinito o vašoj populaciji i sustavu da se učinak reproducira: je li početni rizik usporediv, ima li vaša radna snaga kapacitet koji je intervencija pretpostavila, suočavaju li se vaši pacijenti s istim ograničenjima? Iskren odgovor tretira vanjsku valjanost kao zasebno pitanje od unutarnje valjanosti, odupire se refleksu da diskontira daleku studiju samo zato što je daleka i imenuje koje značajke izvornog okruženja obavljaju posao. Najgori ishod je povećanje učinka koji je ondje bio stvaran, a ovdje ga nema, a zatim okrivljavanje intervencije umjesto prijenosa.

5. **Koliko naših podataka nedostaje i jesmo li sigurni da su praznine nevine?** Svaki stvarni zdravstveni skup podataka ima rupe — pacijenti ispadaju, zapisi su nepotpuni, praćenje završava — a opasan je slučaj kad je razlog zbog kojeg podaci nedostaju i sam povezan s ishodom, pa odbacivanje nepotpunih zapisa tiho krijumčari pristranost odabira natrag u studiju koja je izgledala čisto. Napetost je između pogodnosti analize „potpunih slučajeva”, koja je zadana u većini alata i najbrži put do rezultata, i iskrenosti pitanja razlikuju li se sustavno ljudi koji su nestali od onih koji su ostali. Raspravite koji je dio ispitanika izgubljen, izgledaju li izgubljeni bolesnije, siromašnije ili manje angažirano od opaženih i što je analiza pretpostavila o njima. Dobar odgovor često može reći u kojem bi smjeru nedostajući podaci pomaknuli procjenu čak i kad su same vrijednosti nepovratne i visoku ili neobjašnjenu stopu ispadanja tretira kao prijetnju cijeloj tvrdnji, a ne fusnotu. Neuspjeh za imenovati je tim koji izvješćuje preživjele kao da su cijela populacija.

6. **Djelujemo li ikad prema jednoj studiji i što bi nas natjeralo da pričekamo drugu liniju dokaza?** Povjerenje u uzročnu tvrdnju treba dolaziti iz slaganja među metodama koje griješe na različite načine — ispitivanje, razlika u razlikama, procjena instrumentalnim varijablama koji upućuju u istom smjeru — a ne iz jednog upadljivog rezultata, koliko god dobro izvedenog. Napetost je u tome što triangulacija košta vrijeme i novac koje organizacija rijetko želi potrošiti, a usamljeni dojmljivi nalaz stvara pritisak da se djeluje prije nego što se druga linija može naručiti. Raspravite koje su odluke dovoljno velike da zahtijevaju više od jedne linije dokaza i što činite kad se metode ne slažu — jer divergencija nije šum koji treba prosjekom ukloniti nego informacija o tome koje pretpostavke ne drže. Iskren odgovor razlikuje hipotezu vrijednu testiranja od zaključka vrijednog djelovanja i odupire se zamahu koji jedno vrednovanje pretvara u utvrđenu činjenicu jednostavno zato što je stiglo prvo i rekao ono čemu su se ljudi nadali.

## U praksi: primjer iz zdravstvene ekonomike

Ministarstvo zdravstva Solvenije, izmišljene zemlje višeg srednjeg dohotka u Srednjoj Europi sa sustavom socijalnog osiguranja, želi znati smanjuje li novi program zatajenja srca u zajednici — ambulante koje vode medicinske sestre i prate pacijente nakon otpusta — skupe hitne ponovne prijeme. Dvanaest regija već ga je usvojilo; osam nije. Rano interno izvješće usporedilo je stope ponovnih prijema u regijama koje su usvojile program i onima koje nisu, našlo ih 18 posto nižima u prvima i preporučilo nacionalno uvođenje. Zdravstvena ekonomistica Ministarstva traži da provjeri tvrdnju prije nego što se obvežu stotine milijuna koruna.

Njezino prvo pitanje je kontračinjenično stanje. Regije koje su usvojile program nisu odabrane slučajno: bile su bogatije, imale bolje organiziranu primarnu zaštitu i imale niže stope ponovnih prijema *prije* početka programa. Naivna usporedba stoga zbunjuje učinak programa s već postojećom prednošću regija koje su ga mogle usvojiti — udžbenički problem odabira. Jednostavna razlika između usvojitelja i neusvojitelja ne može ih razdvojiti, a brojka od 18 posto neinterpretabilna je kao uzročni učinak.

Umjesto toga predlaže dizajn razlike u razlikama, koristeći nekoliko godina regionalnih podataka o ponovnim prijemima prije i poslije datuma usvajanja svake regije. To uspoređuje *promjenu* u ponovnim prijemima u regijama koje su usvojile program s *promjenom* u regijama koje nisu, uklanjajući razlikovanjem svaku fiksnu regionalnu prednost. Presudno, prvo crta trendove prije usvajanja: ako su usvojitelji već prije programa napredovali brže od neusvojitelja, pretpostavka paralelnih trendova ne vrijedi i dizajn je nevaljan. Trendovi su bliski, ali ne identični, pa izvješćuje procjenu s tom ogradom vidljivom, a ne zakopanom.

Budući da su datumi usvajanja bili raspoređeni po regijama, iskorištava i strukturu panela, kontrolirajući sve stabilno u svakoj regiji i nacionalne šokove poput loše gripozne zime koja je pogodila sve regije odjednom. Procjena razlike u razlikama iznosi 7 posto smanjenja ponovnih prijema — stvarno i vrijedno, ali daleko ispod polovice naslovne brojke, jer je većina izvornih 18 posto bila već postojeća prednost regija, a ne program. Zatim provjerava nedostajuće podatke: dvije regije imale su nepotpuno kodiranje u prijelaznoj godini i pokazuje da rezultat vrijedi bilo da su te regije-godine uključene ili isključene.

Iskrena je o tome što procjena jest, a što nije. To je prosječan učinak u regijama s kapacitetom primarne zaštite za vođenje ambulanti koje vode medicinske sestre; osam regija koje nisu usvojile program siromašnije su i slabije popunjene osobljem, pa učinak ondje može biti manji ili može zahtijevati ulaganje koje model ne cijeni. To je pitanje vanjske valjanosti, a ona ga izričito označava umjesto da pretpostavlja da će se 7 posto prenijeti. Njezina preporuka Ministarstvu nije ni „uvedite nacionalno” ni „odustanite”, nego „financirajte ga gdje kapacitet primarne zaštite postoji i randomizirajte redoslijed uvođenja u preostalim regijama kako bi sljedeće vrednovanje moglo riješiti pitanje prijenosa koje ovo ne može.” Troškovna učinkovitost smanjenja od 7 posto zatim se predaje modelu odlučivanja (Tema 2.2 — Modeliranje) koji uzročnu procjenu pretvara u trošak po ishodu na koji platitelj može djelovati.

## Četiri sektorske perspektive

### Startup

Digitalni zdravstveni start-up obično susreće zdravstvenu ekonometriju kao dokazni zahtjev kupca ili regulatora: dokažite da vaša aplikacija doista mijenja ishode, a ne samo da angažirani korisnici dobro prolaze. Iskušenje je grafikon prije i poslije za oduševljene rane usvojitelje, što je gotovo čista pristranost odabira — ti bi korisnici ionako napredovali. Vjerodostojan, pristupačan potez je mali randomizirani pilot ili uvođenje u fazama preko mjesta, dizajnirano prije pokretanja, koje izolira učinak proizvoda od motivacije ljudi koji su ga odabrali. Osnivači koji ugrade čistu usporedbu u prvo uvođenje imaju daleko veću težinu kod platitelja od onih koji kasnije prilagođavaju laskavu analizu.

### Mali obrt

Uspostavljeni mali pružatelj — grupna praksa, jedna ambulanta, ljekarna u zajednici, mali dobavljač uređaja — ima stvarne operativne podatke, ali nema ni opseg ni analitički tim da provodi vlastite kvazieksperimentalne studije, a nema ni trenutak pokretanja oko kojeg bi randomizirao. Njegov ekonometrijski zadatak je uglavnom procjena: čitanje dokaza koje mu proizvođač, naručitelj ili stručno tijelo stavlja pred oči i prosuđivanje bi li tvrdnja o učinku vrijedila u opterećenju poput njegova. Najstalniji potez je teško postaviti pitanje vanjske valjanosti — je li ovo pokazano u populaciji, razini osoblja i sustavu nalik mojem? — umjesto pokušaja uzročne analize koju ne može resursima osigurati. Gdje stvara dokaze, postupna promjena preko vlastitih mjesta ili kliničara ili jednostavno čitanje prije i poslije iskreno uspoređeno s usporedivom susjednom praksom vjerodostojnije je od laskavog internog grafikona. Za razliku od start-upa koji juri dokaznu letvicu platitelja, njegov je poticaj izbjeći usvajanje nečega što tiho troši oskudno vrijeme i novac na opterećenje koje nikad nije odgovaralo studiji.

### Poduzeće

Velik pružatelj ili osiguravatelj sjedi na bogatim longitudinalnim podacima — potraživanjima, zapisima, registrima — a njegova je prednost sposobnost provođenja panel i kvazieksperimentalnih analiza u velikom opsegu. Rizik je zamijeniti obujam podataka s uzročnom jasnoćom: milijun zbunjenih zapisa i dalje ne može reći je li program upravljanja skrbi djelovao, a dobro opskrbljen analitički tim može proizvesti sofisticirane modele koji pristranost odabira peru u prividan učinak. Zrelo poduzeće razdvaja interno izvješćivanje o učinku od uzročnog vrednovanja, drži ih na različitim standardima i ugrađuje randomizirane dizajne ili dizajne u fazama u vlastita operativna uvođenja tako da rutinska promjena stvara pouzdane dokaze, a ne samo nadzorne ploče.

### Vlada

Ministarstvo ili nacionalni platitelj donosi najvažnije uzročne odluke — povećanje programa na državnoj razini, financiranje ili povlačenje koristi — i često ima političke poluge koje stvaraju prirodne eksperimente: pragove prihvatljivosti, uvođenje u fazama, regionalne pilote. Njegova bi disciplina trebala biti oblikovati ta uvođenja kao vrednovanja od početka, tako da neizbježno faziranje daje razliku u razlikama ili diskontinuitet regresije umjesto neinterpretabilne usporedbe. Vlada nosi i dužnost koju drugi sektori nemaju: čuvanje od političke asimetrije u kojoj omiljeni programi izbjegavaju nadzor, a prijeteći nalazi se osporavaju, unaprijed se obvezujući na standarde vrednovanja i objavljujući rezultate bez obzira laskaju li politici ili ne.

## Uobičajeni načini neuspjeha

- **Miješanje korelacije i uzročnosti.** Izvješćivanje da su liječeni pacijenti prošli bolje bez obraćanja pažnje zašto su liječeni. Popravak: krenite od kontračinjeničnog stanja i imenujte zbunjujuće čimbenike prije tumačenja bilo koje razlike.

- **Odabir prema ishodu.** Uspoređivanje dobrovoljaca s nedobrovoljcima, onih koji su završili s onima koji su ispali ili usvojitelja s neusvojiteljima kao da su skupine zamjenjive. Popravak: koristite dizajn (randomizaciju, razliku u razlikama, instrumentalne varijable, diskontinuitet regresije) koji rješava kako su ljudi razvrstani u skupine.

- **Tiha analiza potpunih slučajeva.** Odbacivanje svakoga s nedostajućim podacima i izvješćivanje o ostatku kao da je cjelina. Popravak: izvijestite opseg i obrazac nedostajanja i testirajte preživljavaju li zaključci različite pretpostavke o njemu.

- **Pretpostavljanje bez testiranja.** Predstavljanje razlike u razlikama bez provjere paralelnih trendova ili instrumenta bez obrazlaganja njegove egzogenosti. Popravak: zahtijevajte testove opovrgavanja i tretirajte njihovo odsustvo kao nedostatak.

- **Generaliziranje lokalnog učinka.** Primjena procjene temeljene na pragu ili instrumentu na populaciju koju nikad nije opisivala. Popravak: navedite čiji je to učinak broj i procijenite vanjsku valjanost zasebno od unutarnje valjanosti.

- **Kazalište statističke značajnosti.** Tretiranje p-vrijednosti kao odluke, ignoriranje veličine učinka i neizvjesnosti. Popravak: zahtijevajte veličine i intervale pouzdanosti uokvirene prema stvarnom proračunu i populaciji.

- **Naknadno prilagođavanje analize.** Pretraživanje postojećeg skupa podataka dok se ne pojavi ugodan rezultat, a zatim njegovo predstavljanje kao da je unaprijed planiran. Popravak: unaprijed registrirajte dizajn i plan analize prije nego što se podaci vide.

## Model zrelosti

| Dimenzija | Početna razina | Razvoj | Standardizacija | Upravljanje | Orkestracija |
|---|---|---|---|---|---|
| Uzročno rasuđivanje | Korelacije izvješćene kao učinci; „brojke su porasle” tretirano kao dokaz | Zbunjujući čimbenici priznati; neka prilagodba pokušana od slučaja do slučaja | Kontračinjenično stanje izričito navedeno i prepoznat dizajn odabran za svaku tvrdnju | Pretpostavke imenovane i testirane opovrgavanjem; učinci shvaćeni kao lokalni ili opći | Više dizajna trianguliranih kroz organizaciju; neslaganje se istražuje da bi se vidjelo koje pretpostavke ne drže |
| Dizajn studije i naručivanje | Vrednovanje kupljeno kao retrospektivno izvješće nakon uvođenja | Usporedne skupine odabrane, ali ne unaprijed planirane | Dizajni planirani prije prikupljanja podataka s unaprijed registriranim planovima analize | Randomizirana uvođenja ili uvođenja u fazama naručuju se kao zadani izbor za materijalnu promjenu | Svako operativno uvođenje oblikovano kao vrednovanje; cijela mreža je stalni stroj za dokaze |
| Podaci i nedostajanje | Nepotpuni zapisi tiho odbačeni; oblik podataka ignoriran | Nedostajanje zabilježeno; neki prikladni modeli za troškove i brojanja | Postupanje s nedostajućim podacima navedeno i testirano, modeli usklađeni s oblikom podataka | Osjetljivost na nedostajanje i specifikaciju izvješćuje se kao standard | Kvaliteta podataka i nedostajanje vode se uzvodno tako da vrednovanja počinju s pouzdanim ulazima |
| Sposobnost procjene | Rezultati prihvaćeni na temelju autoriteta ili oznake recenzije | Neki zaposlenici mogu dovesti u pitanje naslovnu procjenu | Tim rutinski pita što mora biti istinito da bi tvrdnja bila uzročna | Neovisna procjena ugrađena, a standardi dokaza dogovoreni prije odluka | Sposobnost procjene dijeli se s partnerima i dobavljačima; cijeli sustav zaključuje uzročno |
| Uporaba u odlukama | Dokazi se koriste selektivno da podrže odabrani smjer | Dokazi se vagaju, ali dvostruki standardi nekontrolirani | Standard dokaza i vanjska valjanost razmatraju se prije djelovanja | Unaprijed dogovoreni standardi dokaza primjenjuju se; rezultati se objavljuju bez obzira na smjer | Standardi dokaza upravljaju portfeljem; odluke i njihova uzročna osnova bilježe se i ponovno razmatraju |

## Kontrolni popis

- [ ] Navedite kontračinjenično stanje: što je usporedna skupina i zašto bi pokazala što bi liječena skupina učinila bez intervencije?
- [ ] Utvrdite vjerojatne zbunjujuće čimbenike i mehanizme odabira i imenujte dizajn koji ih rješava.
- [ ] Potvrdite da je dizajn planiran prije prikupljanja podataka, uz pisani plan analize.
- [ ] Za odabranu metodu imenujte ključnu pretpostavku (paralelni trendovi, egzogenost instrumenta, bez manipulacije pragom) i provjerite dokaze za nju.
- [ ] Zahtijevajte testove opovrgavanja, a ne samo naslovnu procjenu.
- [ ] Pitajte koliko je podataka nedostajalo, razlikuju li se nedostajući od opaženih i kako se postupilo s nedostajanjem.
- [ ] Provjerite pristaje li model obliku podataka (iskrivljeni troškovi, brojanja, cenzurirano preživljenje).
- [ ] Utvrdite čiji je učinak procjena (lokalni ili opći) prije njezina generaliziranja.
- [ ] Čitajte veličinu učinka i interval pouzdanosti prema svom proračunu i populaciji, a ne samo p-vrijednost.
- [ ] Procijenite vanjsku valjanost — bi li ovo vrijedilo u mom sustavu? — zasebno od unutarnje valjanosti.
- [ ] Tražite drugu liniju dokaza za svaku odluku dovoljno veliku da je važna.
- [ ] Zabilježite uzročnu tvrdnju, dizajn, njegovu ključnu pretpostavku i što bi promijenilo vaše mišljenje.

## Ključni izvori

- Andrew Jones, "Health Econometrics" — u: Culyer & Newhouse (ur.), *Handbook of Health Economics* — standardni pregled metoda za zdravstvene podatke i njihovih zamki.
- Jeffrey Wooldridge, *Econometric Analysis of Cross Section and Panel Data* — referentni tekst za panel i kvazieksperimentalne metode.
- Joshua Angrist & Jörn-Steffen Pischke, *Mostly Harmless Econometrics* — pristupačan tretman uzročnog zaključivanja, prirodnih eksperimenata i četiri kvazieksperimentalna dizajna.
- CONSORT izjava — standardi izvješćivanja za randomizirana kontrolirana ispitivanja, korisna kao kontrolni popis za procjenu.
- Economics Network, *Health Economics for Teachers* — modul o ekonometriji — https://economicsnetwork.ac.uk/health/teachers
- OECD, *Health at a Glance*, i publikacije WHO-a o zdravstvenim sustavima — izvori rutinskih zdravstvenih podataka na kojima se vrši velik dio zdravstvene ekonometrije.

## Literatura

1. Econometrics — Wikipedia — https://en.wikipedia.org/wiki/Econometrics
2. Causal inference — Wikipedia — https://en.wikipedia.org/wiki/Causal_inference
3. Confounding — Wikipedia — https://en.wikipedia.org/wiki/Confounding
4. Selection bias — Wikipedia — https://en.wikipedia.org/wiki/Selection_bias
5. Randomized controlled trial — Wikipedia — https://en.wikipedia.org/wiki/Randomized_controlled_trial
6. Intention-to-treat analysis — Wikipedia — https://en.wikipedia.org/wiki/Intention-to-treat_analysis
7. Natural experiment — Wikipedia — https://en.wikipedia.org/wiki/Natural_experiment
8. Difference in differences — Wikipedia — https://en.wikipedia.org/wiki/Difference_in_differences
9. Instrumental variables estimation — Wikipedia — https://en.wikipedia.org/wiki/Instrumental_variables_estimation
10. Regression discontinuity design — Wikipedia — https://en.wikipedia.org/wiki/Regression_discontinuity_design
11. Panel data — Wikipedia — https://en.wikipedia.org/wiki/Panel_data
12. Missing data — Wikipedia — https://en.wikipedia.org/wiki/Missing_data
13. Economics Network — Health Economics for Teachers — https://economicsnetwork.ac.uk/health/teachers
14. Health economics — Wikipedia — https://en.wikipedia.org/wiki/Health_economics
