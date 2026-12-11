# Téma 5.4 — Softwarové inženýrství a ekonomika zdraví

**Zdravotní systémy dnes běží na softwaru, který musejí desetiletí stavět, kupovat, integrovat a udržovat — takže ekonomika inženýrských voleb (technický dluh, uzamčení, interoperabilita, spolehlivost) je ekonomikou zdraví a systém, který oceňuje jen nákup, zaplatí za zanedbání výpadky, předělávkami a klinickou újmou.**

## Proč na tom v ekonomice zdraví záleží

Každá moderní zdravotnická organizace je, ať to přiznává, či nikoli, provozovatelem softwaru. Pacientské záznamy, předepisování, plánování, laboratorní výsledky, úhradové nároky i populační dohled běží na kódu — koupeném od dodavatelů, postaveném vlastními silami, zděděném po předchůdcích nebo pospojovaném napříč všemi třemi. Jde o velké a opakující se peníze: národní programy elektronického zdravotního záznamu spotřebovaly miliardy dolarů veřejných prostředků a provozní náklady zdravotnického softwaru — údržba, integrace, upgrady, bezpečnost — typicky zastíní cenu uvedenou v původním investičním argumentu. Přesto většina vzdělávání v ekonomice zdraví neříká nic o tom, jak se software chová jako ekonomické aktivum, a většina vzdělávání v softwarovém inženýrství neříká nic o nákladech obětované příležitosti v systému, který kupuje i sestry a léky.

Na mezeře záleží, protože software selhává ekonomicky charakteristickými způsoby, které běžné nákupní reflexy nezachytí. Systém se koupí podle kupní ceny a funkcí v ukázce; integrace, migrace dat a zátěž údržby přijdou později, proti rozpočtům, s nimiž se nikdo neradil. Vztah s dodavatelem ztuhne v závislost, takže každé obnovení se vyjednává z pozice slabosti. Zkratky přijaté pod tlakem termínů se hromadí neviditelně, dokud systém, na němž běží nemocnice, už nelze bezpečně měnit — a organizace v tu chvíli čelí účtu za modernizaci, který nikdy neplánovala a nemůže odložit, protože software nyní nese klinické riziko. Dějiny velkých programů zdravotnického IT, včetně britského National Programme for IT (rozpuštěného v roce 2011 po odhadovaných nákladech kolem 10 miliard liber), jsou dějinami těchto dynamik v národním měřítku.

Pro ředitele jsou sázky trojí. Za prvé peníze: software je celoživotní závazek a levná volba při nákupu je běžně drahou volbou za deset let. Za druhé bezpečnost: v klinickém prostředí není výpadek, chyba v datech či neudržovatelný systém nepříjemností, ale nebezpečím, jehož náklady dopadají do Tématu 3.11 — Ekonomika kvality a bezpečnosti. Za třetí suverenita: volby mezi stavět a koupit, mezi proprietárními a otevřenými systémy a mezi standardními a zakázkovými rozhraními určují, kolik svobody bude organizace mít jednat za pět let — a svoboda jednat je, jak tato kniha tvrdí od začátku do konce, ekonomickým aktivem.

## Základní pojmy

[Softwarové inženýrství](https://en.wikipedia.org/wiki/Software_engineering) je disciplinovaný návrh, stavba a údržba softwaru — a slovo *údržba* nese většinu ekonomiky. Na rozdíl od budovy software nikdy není hotov: požadavky se posouvají, předpisy mění, závislosti stárnou a bezpečnostní hrozby se vyvíjejí. [Údržba softwaru](https://en.wikipedia.org/wiki/Software_maintenance) — opravná, adaptivní a preventivní práce na systému v provozu — běžně spotřebuje většinu celoživotních nákladů systému. Ekonomickou jednotkou analýzy proto nikdy není nákup; je to [celkový náklad vlastnictví](https://en.wikipedia.org/wiki/Total_cost_of_ownership): pořízení plus integrace, migrace dat, školení, hostování, podpora, upgrady, bezpečnost a nakonec vyřazení za realistickou životnost systému.

Druhým pojmem je [technický dluh](https://en.wikipedia.org/wiki/Technical_debt): implikovaný budoucí náklad volby účelného návrhu teď místo správného. Metafora je dost přesná na finanční poradu. Dluh není sám o sobě špatný — záměrná zkratka, která dřív dodá potřebnou schopnost, může být racionální půjčkou — ale nese úrok: každá budoucí změna systému kvůli němu stojí víc a neřízený dluh se skládá, až se změna stane neúnosně drahou či nebezpečnou. Zdravotnická organizace, která svůj technický dluh nevidí, nese nezaúčtovaný závazek, přesně jako kdyby měla nezaznamenané půjčky.

Za třetí [zděděný (legacy) systém](https://en.wikipedia.org/wiki/Legacy_system): software, který zůstává v provozu i po bodě, kdy ho lze ekonomicky udržovat — často protože funguje, všichni na něm závisejí a náhrada děsí. Legacy je technický dluh v organizačním měřítku a představuje skutečný problém posuzování: náklady jeho ponechání (rostoucí údržba, bezpečnostní expozice, personál, který už nejde najmout, blokovaná zlepšení jinde) jsou rozptýlené a postupné, kdežto náklad náhrady je soustředěný, viditelný a politicky riskantní. Přesně proto zdravotní systémy po celém světě provozují kritické služby na softwaru starém desetiletí.

Za čtvrté závislost. [Uzamčení u dodavatele](https://en.wikipedia.org/wiki/Vendor_lock-in) je stav, kdy přechod od dodavatele stojí tolik — v migraci dat, přeškolení, opětovné integraci a klinickém narušení — že kupující ztratil účinnou vyjednávací sílu. Ve zdravotnictví ho zhoršují data: desetiletí pacientských záznamů v proprietárním formátu je rukojmím. Uzamčení není náhoda; je to cenová strategie a čas ocenit ho je před podpisem, ne při obnově. Protiváhy jsou smluvní (práva na export dat, úschova kódu, pomoc při odchodu) a architektonické — především standardy.

Za páté [interoperabilita](https://en.wikipedia.org/wiki/Interoperability): schopnost systémů vyměňovat si informace a používat to, co si vyměnily. Její ekonomika je ekonomikou [síťového efektu](https://en.wikipedia.org/wiki/Network_effect) — každý systém mluvící společným standardem zvyšuje hodnotu každého dalšího, který to dělá — a proto trh interoperabilitu chronicky poddodává: přínosy plynou systému jako celku, kdežto náklady dopadají na každého dodavatele a kupce a zavedený hráč může vydělávat na tom, že *nespolupracuje*. Standardy jako [Fast Healthcare Interoperability Resources](https://en.wikipedia.org/wiki/Fast_Healthcare_Interoperability_Resources) (FHIR), rodina [HL7](https://en.wikipedia.org/wiki/Health_Level_7), do níž patří, a openEHR existují, aby tyto náklady výměny snížily, a regulátoři — například Spojené státy pravidly proti blokování informací v 21st Century Cures Act a Evropská unie Evropským prostorem pro zdravotní data — začali nařizovat, co trh nedodal.

Za šesté spektrum vyrobit-nebo-koupit, včetně [softwaru s otevřeným zdrojovým kódem](https://en.wikipedia.org/wiki/Open-source_software) — softwaru, jehož zdrojový kód lze volně používat a upravovat. Otevřený kód není zadarmo: mizí licenční náklad, ale zavedení, hostování a správa zůstávají a někdo musí kód udržovat. Jeho ekonomická odlišnost je jiná — odstraňuje přirážku za uzamčení a mění software ve společný statek, který může mnoho kupců spolufinancovat, a proto platformy jako DHIS2 a OpenMRS nesou velkou část zátěže zdravotních informací v zemích s nízkými a středními příjmy. Rozhodnutí stavět nebo koupit rovněž není technologickou preferencí, ale portfoliovou otázkou: stavět tam, kde schopnost odlišuje a organizace udrží inženýrský tým; koupit tam, kde je potřeba komoditní; a nikdy nestavět, co neumíte udržovat.

Konečně spolehlivost jako ekonomická veličina. Klinický software provozuje služby, kde má výpadek zdravotní náklad, takže inženýrské disciplíny, které udržují systémy spolehlivé — včetně [inženýrství spolehlivosti webů](https://en.wikipedia.org/wiki/Site_reliability_engineering) (site reliability engineering), které řídí spolehlivost proti výslovným cílům a rozpočtům přijatelného selhání — je nejlépe chápat jako koupi pojištění, jehož pojistným je inženýrské úsilí. Spolehlivost nad potřebu klinického prostředí je plýtvání; pod ní se manko platí incidenty. Posuzovacím aparátem pro to vše zůstává Téma 2.1 — Ekonomické hodnocení a disciplína dostupnosti Tématu 2.5 — Dopad na rozpočet a dostupnost; toto téma dodává pro software specifickou strukturu nákladů, kterou je třeba tyto metody krmit. Hodnotit digitální nástroj jako *zdravotní zásah* — zlepšuje aplikace či telemedicínská služba výsledky za přijatelnou cenu — patří Tématu 5.2 — Ekonomika digitálního zdraví; ekonomika modelů AI specificky Tématu 5.3 — Ekonomika umělé inteligence ve zdravotnictví.

## Osvědčené postupy

1. **Posuzujte celkový náklad vlastnictví za realistickou životnost systému, nikdy kupní cenu.** Požadujte, aby každý softwarový investiční argument vyčíslil pořízení, integraci, migraci dat, školení, hostování, podporu, bezpečnost, upgrady a vyřazení ve stanoveném horizontu — obvykle deset let a víc — a pojmenoval, který rozpočet nese každý opakující se řádek. Licenční poplatek porovnaný s ničím není investičním argumentem; je viditelným vrškem závazku.

2. **Zapište technický dluh do knih.** Vedoucí inženýři nechť vedou registr podstatných zkratek a stárnoucích komponent v hospodářství s poctivým odhadem úroku, který každá účtuje — pomalejší změny, vyšší riziko incidentů, blokovaná zlepšení. Přezkoumávejte ho stejně vážně jako finanční závazek a rozpočtujte stálý podíl inženýrské kapacity (běžně pětinu až třetinu) na splácení, protože odložená dluhová služba je skládaný dluh.

3. **Údržbu financujte jako provozní náklad od prvního dne.** „Hotový“ software je software, který chátrá: závislosti stárnou, hrozby se vyvíjejí, předpisy mění. Proud údržby zabudujte do původního posouzení i opakujícího se rozpočtu a návrh bez řádku údržby považujte za neúplný — peníze se utratí tak jako tak a jedinou otázkou je, zda byly plánovány, nebo vydřeny krizí.

4. **Uzamčení oceňujte před podpisem, ne při obnově.** U každého zásadního nákupu vyčíslete odchod, dokud máte alternativy: komu patří data, v jakém formátu je lze exportovat, jakou pomoc při odchodu musí dodavatel poskytnout a kolik by migrace věrohodně stála. Vyjednejte do smlouvy práva na export dat a otevřená rozhraní a odpor dodavatele vůči nim berte jako informaci o budoucím vyjednávání o obnově.

5. **Interoperabilitu kupujte záměrně, protože ji trh poddodává.** Jako podmínku nákupu vyžadujte podporu otevřených standardů — FHIR a jeho příbuzných — tvrzený soulad ověřujte proti svým skutečným datovým tokům, ne proti brožuře, a odmítejte zakázková rozhraní tam, kde existuje standardní. Každé proprietární rozhraní, které přijmete, je náklad přechodu, který jste darovali dodavateli, a daň z každé budoucí integrace.

6. **Rozhodnutí stavět nebo koupit čiňte jako portfolio odpovídající vaší inženýrské kapacitě.** Stavte jen tam, kde schopnost vaši službu odlišuje a kde realisticky umíte najmout, udržet a financovat tým na údržbu toho, co postavíte — vlastní systém bez udržovaného týmu je legacy systém s několika kroky navíc. Komoditní potřeby kupujte; zvažujte platformy s otevřeným kódem tam, kde je udržuje komunita či veřejné konsorcium; a do rozhodnutí, ať dopadne jakkoli, zapište plán udržování.

7. **Otevřený kód berte jako nákupní možnost s vlastní strukturou nákladů, ne jako zadarmo.** Porovnávejte ho podle celkového nákladu vlastnictví: žádný licenční poplatek, ale skutečné náklady zavedení, hostování, podpory a správy, ať je nesete sami, nebo přes dodavatele podpory. Zvažte jeho osobité přínosy — žádnou přirážku za uzamčení, prohlédnutelný kód, možnost spolufinancovat společný statek s dalšími zdravotnickými subjekty — i jeho osobitou povinnost: závisíte-li na něm, přispívejte k jeho udržování.

8. **Cíle spolehlivosti stanovte podle klinických důsledků a utrácejte podle cíle.** Službu po službě rozhodněte, kolik skutečně stojí hodina výpadku — v odložené péči, nebezpečných obchvatech a ztracené důvěře — a podle toho nastavte cíle dostupnosti a obnovy. Pak držte inženýrské výdaje na cíli z obou stran: platit za menší spolehlivost, než klinika potřebuje, kupuje incidenty a za větší pozlacování.

9. **Náhradu zděděných systémů plánujte dřív, než se stane vynucenou.** Cyklicky přezkoumávejte stáří a udržovatelnost kritických systémů a náhradu začněte, dokud ten stávající ještě funguje — migrace prováděná za selhání je nejdražší. Dávejte přednost postupné migraci (postupné obemknutí starého systému rozhraní po rozhraní) před jednorázovým přepnutím, jehož selhání se ve zdravotnictví měří zrušenými ambulancemi a ztracenými záznamy.

10. **Migraci dat udělejte prvořadým řádkem každého posouzení.** Pacientská data přežijí každý systém, který je drží, a jejich přesun — čistý, úplný, se zajištěnou klinickou bezpečností — patří běžně k největším a nejvíce podceňovaným nákladům každého přechodu. Vyčíslete ho výslovně, testujte brzy na skutečných záznamech a po celou životnost systému držte data v exportovatelné podobě, aby migrace nikdy nebyla rukojmím odcházejícího dodavatele.

11. **Inženýrství klinické bezpečnosti ponechte uvnitř ekonomiky.** Zdravotnický software je software relevantní pro bezpečnost: změny vyžadují testování, vydání cesty k návratu, incidenty vyšetření a jurisdikce stále častěji ukládají zdravotnickému IT formální standardy klinického rizika. Tyto disciplíny stojí inženýrský čas a patří do investičního argumentu — „levnější“ dodávka, která je vynechá, přenáší náklad na pacienty jako riziko (náklad újmy je v Tématu 3.11 — Ekonomika kvality a bezpečnosti).

12. **Softwarová rozhodnutí veďte stejnou kontrolou hodnoty jako každou jinou zdravotní investici.** Softwarový program soutěží o tentýž omezený rozpočet jako léky a personál, takže dluží tutéž disciplínu: stanovený přínos, skutečný komparátor (včetně „zlepšit to, co máme“), profil dostupnosti v čase a přezkum po zavedení proti slibům (aparát je v Tématu 2.1 — Ekonomické hodnocení a Tématu 2.5 — Dopad na rozpočet a dostupnost a nákupní řemeslo v Tématu 3.10 — Strategický nákup a zadávání).

## Otázky k diskusi s týmem

1. **Kolik nás naše softwarové hospodářství skutečně stojí ročně a jaký podíl jsme plánovali?**
   Většina organizací umí jmenovat licenční poplatky, ale ne náklady integrace, údržby, bezpečnosti a obchvatů, které se skrývají v provozních rozpočtech a času personálu po celé organizaci. Nechte tým sestavit skutečnou roční částku za hrstku nejdůležitějších systémů a porovnat ji s tím, co slibovaly původní investiční argumenty. Napětí je v tom, že rozptýlené náklady nemají jediného vlastníka, takže za jejich růst nikdo neodpovídá, a lidé, kteří schválili nákup, zřídka jsou ti, kdo platí údržbu. Poctivá odpověď vytvoří celoživotní číslo, jmenuje rozpočty, které ho nesou, a přizná, kde jsou výdaje neplánované — protože náklad, který objevíte ročně zpětně, nelze řídit.

2. **Kde je náš technický dluh a jaký úrok platíme?**
   Inženýrské týmy obvykle přesně vědí, kde dluh je — modul, na který se nikdo neodváží sáhnout, rozhraní držené ručními kroky, platforma o dvě verze pozadu v bezpečnostní podpoře — ale tato znalost zřídka doputuje ke správní radě v ekonomickém jazyce. Vyžádejte si registr: podstatné dluhy, co každý zpomaluje či ohrožuje a co by stálo ho splatit. Napětí je v tom, že splácení dluhu soutěží s viditelnými novými funkcemi a na dojem vždy prohrává, a právě tak se dluh skládá. Poctivá odpověď vyčíslí úrok (pomalejší dodávky, expozice incidentům, blokované projekty), zaváže stálý podíl kapacity ke snižování a přijme, že některý dluh je racionální nést — pod podmínkou, že je nesen vědomě.

3. **Kdybychom museli za tři roky opustit hlavního dodavatele systému, dokázali bychom to — a co by to stálo?**
   Tato otázka vytahuje uzamčení, dokud je ještě čas ho zmírnit. Prověřte, komu patří data a v jakém formátu mohou odejít, co smlouva říká o pomoci při odchodu, kolik zakázkových rozhraní by bylo třeba přestavět a jaké přeškolení a klinické narušení by migrace uložila. Napětí je v tom, že každý doufá, že východ nikdy nevyužije, takže nikdo nechce platit za jeho udržení otevřeným — přesto nemožný východ je prohrané vyjednávání o obnově. Poctivá odpověď odchod ocení, určí dvě či tři opatření, která ho zlevní (práva na export dat, standardní rozhraní, dokumentace), a tuto cenu bere jako vyjednávací pozici, kterou organizace aktivně udržuje.

4. **Které systémy máme stavět, které koupit a odpovídá tomu naše inženýrská kapacita?**
   Rozdělení stavět-koupit je portfoliovým rozhodnutím, které mnoho organizací činí nabalováním místo volbou a skončí stavbou komodit a nákupem toho, co je odlišuje. Ptejte se, které vaše systémy skutečně ztělesňují něco osobitého o vaší službě a které jsou komoditními potřebami, které už trh či komunita otevřeného kódu obsluhuje. Pak otestujte tvrzení o kapacitě: existuje pro vše postavené vlastními silami financovaný a obsaditelný tým zavázaný udržovat to po celou životnost — ne jen projekt, který to vytvořil? Napětí je v tom, že stavba lichotí ambici a nákup obezřetnosti a ani jeden instinkt není analýzou. Poctivá odpověď jmenuje odlišující systémy, přiznává, kde je třeba dřívější stavby vyřadit či nahradit standardními produkty, a odmítá začít jakoukoli stavbu, jejíž údržba není financována.

5. **Co skutečně stojí hodina výpadku našeho nejkritičtějšího systému a odpovídají tomu naše výdaje na spolehlivost?**
   Rozhodnutí o spolehlivosti často činí inženýři bez informací o klinických nákladech, nebo správní rady bez informací o inženýrských, takže výdaje odpovídají zvyku, ne důsledkům. Projděte konkrétní scénář: elektronický záznam je mimo provoz celý rušný den — co se zdrží, jaké nebezpečné obchvaty se objeví, jaká újma věrohodně následuje, kolik stojí obnova? Pak to porovnejte s tím, co utrácíte na odolnost, zálohy, převzetí a reakci na incidenty. Napětí působí oběma směry: nedostatečné výdaje kupují incidenty, ale pozlacování nízkorizikového systému plýtvá penězi, které potřebuje jiná služba. Poctivá odpověď stanoví výslovný cíl dostupnosti a obnovy pro každou kritickou službu odvozený z klinických důsledků a umí ukázat inženýrské výdaje, které ho splňují — ne víc, ne méně.

6. **Jaký je náš plán pro zděděné systémy, na které se všichni bojí sáhnout?**
   Každá zralá zdravotnická organizace je má: systémy za hranou ekonomické udržovatelnosti, držené naživu, protože fungují a náhrada děsí. Pojmenujte své. Ptejte se, co každý blokuje — nepostavené integrace, neprovedená zlepšení, nesenou bezpečnostní expozici — a jaká je cesta náhrady: postupná migrace, úplná výměna, nebo záměrné plánované ponechání se zadrženým rizikem. Napětí je časové: náklady ponechání legacy jsou rozptýlené a roční, kdežto náklad náhrady je soustředěný a viditelný pro kariéru, takže racionálně působící odklad je výchozím stavem, dokud selhání nevynutí řešení za nejhorší možnou cenu. Poctivá odpověď náhradu naplánuje, dokud stávající ještě funguje, dává přednost postupné migraci „obemknutím“ před jednorázovým přepnutím a „rozhodneme příští rok“ bere jako rozhodnutí, kterým ve skutečnosti je.

## V praxi: příklad z ekonomiky zdraví

Ministerstvo zdravotnictví smyšlené východoafrické země stojí před rozhodnutím o obnově. Devět let provozují jeho regionální nemocnice proprietární nemocniční informační systém od zahraničního dodavatele. Systém funguje, ale nabídka obnovy prudce vzrostla, každé nové rozhraní — na národní pojištění, na síť laboratoří — je zakázkovým projektem oceněným dodavatelem a smlouva mlčí o exportu dat. Okresní zdravotní úřady ministerstva přitom už provozují DHIS2, platformu s otevřeným kódem používanou pro národní zdravotní statistiky, a sousední země zavedla platformu zdravotních záznamů s otevřeným kódem s regionálním konsorciem podpory.

Zdravotně ekonomický útvar ministerstva rozhodnutí přerámuje z „obnovit, nebo ne“ na celoživotní srovnání tří možností za deset let: obnovit stávající, obnovit krátkodobě a zároveň vybudovat práva na odchod, nebo postupně migrovat na platformu s otevřeným kódem. Vyčíslení možností odhalí skutečnou ekonomiku. Licence stávajícího systému je jen třetinou skutečného ročního nákladu, jakmile se započtou zakázková rozhraní, povinné upgradové projekty a cestování zahraniční podpory. Možnost s otevřeným kódem nenese licenci, ale vyžaduje, aby ministerstvo financovalo národní tým podpory, regionální hostování a příspěvek komunitě platformy — skutečné opakující se peníze, které řeči o „softwaru zdarma“ skrývaly. Rozhodujícím řádkem však není ani jedno: je to migrace dat. Devět let pacientských záznamů sedí v proprietárním schématu a cena dodavatele za pomoc s extrakcí je v podstatě cenou odchodu.

Útvar odchod přesto ocení a číslo změní vyjednávání. Vyzbrojeno vyčíslenou alternativou vyjedná ministerstvo dvouletou obnovu za nižší cenu zahrnující smluvní export dat ve zdokumentovaném formátu a standardní rozhraní FHIR na pojištění a laboratorní síť — koupenou ekonomicky jako opci na levnější budoucí odchod, oceněnou tak, jak Téma 3.12 — Ekonomika připravenosti na pandemie a mimořádné události oceňuje každou opci na budoucí svobodu jednání. Během těch dvou let pilot převede tři okresní nemocnice na platformu s otevřeným kódem a otestuje konsorcium podpory, nástroje migrace dat a — klíčově — zda ministerstvo dokáže najmout a udržet inženýry, které platforma potřebuje, s využitím ekonomiky pracovní síly z Tématu 3.6 — Pracovní síla ve zdravotnictví a trhy práce.

Pilot uspěje ve dvou nemocnicích a ve třetí zápasí, kde personální mezery dělají z každého incidentu krizi — varování o kapacitě, ne o softwaru. Ministerstvo pokračuje v postupné národní migraci během pěti let, nemocnici po nemocnici, se stávajícím systémem v souběhu, dokud se data každého pracoviště neověří. Závěrečné vyhodnocení poučení vysloví: vítězným tahem nebyla volba otevřeného kódu před proprietárním, ale ocenění celého života každé možnosti, koupě práv na odchod dřív, než závislost dál ztvrdla, a sladění inženýrského závazku s tím, co ministerstvo skutečně udrží.

## Čtyři sektorové pohledy

### Startup

Start-up ve zdravotnickém softwaru prožívá ekonomiku tohoto tématu ze strany prodejce: jeho ocenění odměňuje rychlost dodávky, a přesně tak se hromadí technický dluh, a jeho příjmový model může potichu záviset na uzamčení, jemuž by se jeho zákazníci měli bránit. Disciplínou je brát dluh záměrně — zkratka, která získá klíčového zákazníka, může být racionální — a přitom vést registr a plán splácení, protože kód, který nelze měnit, je firmou, která nemůže změnit směr. Interoperabilita je strategie, ne soulad: standardními rozhraními (FHIR především) si malý produkt vydělává místo v hospodářstvích ovládaných zavedenými hráči. A inženýrství klinické bezpečnosti není byrokracie k odložení na dobu rozsahu; jeden incident integrity dat v klinickém prostředí může mladou firmu ukončit.

### Malý podnik

Zavedený malý poskytovatel — skupina ambulancí, lékárenský řetězec, diagnostická laboratoř — kupuje téměř veškerý software a nemá inženýrský personál, který by špatný nákup vyrovnal, takže jeho ekonomika je ekonomikou závislosti. Celkový náklad vlastnictví a práva na odchod tu záleží víc než kdekoli, protože chybně oceněný systém je úměrně větším podílem rozpočtu a selhaná migrace může zastavit podnik. Rozumným postojem je standardizace: běžné produkty, rozhraní s otevřenými standardy, hostované služby místo vlastních serverů a smlouvy čtené na doložky o exportu dat dřív než na cenu. Jeho osobitým rizikem je tiché legacy — systém pro řízení praxe, který stárne na místě, dokud se jeho dodavatel nezhroutí — takže i malý kupec by měl každý rok vědět, co by stálo opustit každý systém, na němž závisí.

### Velká organizace

Velká nemocniční skupina či pojistitel provozuje stovky systémů, takže jejím problémem je portfolio: překrývající se produkty koupené různými odděleními, integrační pavučina, kterou nikdo plně nezmapoval, a technický dluh rozložený po hospodářství příliš velkém, aby ho viděl jediný tým. Zralá organizace řídí hospodářství jako investiční portfolio — inventář systémů s vlastníky, celoživotními náklady, hodnocením dluhu a rizika a plánovaným horizontem náhrady — a financuje stálou inženýrskou schopnost pro integraci, spolehlivost a splácení, místo aby každé zlepšení brala jako projekt k vysoutěžení. Měřítko jí dává i nákupní sílu, kterou menší kupec nemá: může jako vstupní podmínky požadovat standardní rozhraní, práva na export dat a úschovu kódu a její architektonické volby disciplinují dodavatele, ne naopak.

### Veřejná správa

Ministerstvo či národní plátce utváří tuto ekonomiku všem ostatním. Stanoví pravidla interoperability, která rozhodují, zda trh otevřenost odměňuje, nebo trestá — jako to udělaly Spojené státy ustanoveními 21st Century Cures Act proti blokování informací a Evropská unie Evropským prostorem pro zdravotní data — a jeho vlastní nákup učí dodavatele, co kupci snesou. Jeho osobitým selháním je národní megaprogram: centralizovaná, jednorázová, politicky časovaná softwarová dodávka, jejíž kolaps se měří v miliardách, jak ukázal britský National Programme for IT. Disciplínou je opačný postoj — standardy a platformy centrálně, dodávka postupně, s vážně zvažovanými možnostmi s otevřeným kódem a místně udržovatelnými tam, kde jsou komerční trhy tenké (politický aparát je v Tématu 3.2 — Zdravotní politika a nákupní řemeslo v Tématu 3.10 — Strategický nákup a zadávání).

## Časté způsoby selhání

- **Kupování licence, ne života.** Schvalování softwaru podle kupní ceny, zatímco integrace, migrace, údržba a odchod zůstávají nevyčísleny. Náprava: v každém investičním argumentu vyžadujte celoživotní celkový náklad vlastnictví s pojmenovanými rozpočty pro každý opakující se řádek.

- **Neviditelný dluh, dokud se nesloží.** Nechat technický dluh hromadit se nezaznamenaný, dokud hospodářství nejde bezpečně měnit. Náprava: veďte registr dluhu, vykazujte ho ekonomickými pojmy a vyhraďte stálou kapacitu na splácení.

- **Náměsíčné vplouvání do uzamčení.** Přijímání proprietárních formátů a zakázkových rozhraní, dokud odchod není nedostupný a obnovy diktované. Náprava: vyjednejte práva na export dat a standardní rozhraní při nákupu a odchod každoročně oceňujte.

- **Stavba toho, co neumíte udržovat.** Zadávání vlastních systémů bez financovaného týmu na celou životnost. Náprava: žádná stavba bez plánu udržování; kde je kapacita tenká, koupit nebo převzít platformu s otevřeným kódem.

- **Braní otevřeného kódu jako zdarma.** Přijímání komunitních platforem bez financování hostování, podpory a správy. Náprava: otevřený kód posuzujte podle celkového nákladu vlastnictví a rozpočtujte udržování, které potřebuje.

- **Spolehlivost z naděje.** Neustanovené cíle dostupnosti, dokud výpadek neodhalí klinický náklad. Náprava: stanovte cíle dostupnosti a obnovy pro kritické služby podle klinických důsledků a utrácejte podle cíle.

- **Jednorázová náhrada legacy pod nátlakem.** Odkládání modernizace, dokud selhání nevynutí chvatné úplné přepnutí. Náprava: plánujte náhradu, dokud stávající funguje, a migrujte postupně se souběhem a ověřenými daty.

- **Software mimo disciplínu hodnoty.** Nechat IT programy vynechat kontrolu uplatňovanou na léky a služby. Náprava: stejná pravidla — stanovený přínos, skutečný komparátor, profil dostupnosti, přezkum po zavedení.

## Model zralosti

| Dimenze | Zahájení | Rozvoj | Standardizace | Řízení | Orchestrace |
|---|---|---|---|---|---|
| Celoživotní nákladování | Software kupován za cenu licence; provozní náklady objeveny zpětně | Zásadní nákupy vyčísleny za několik let; opakující se řádky zčásti určeny | Celkový náklad vlastnictví za životnost povinný v každém investičním argumentu s pojmenovanými rozpočty | Náklady celého hospodářství sledovány proti prognóze, odchylky vyšetřovány, prognózy překalibrovány | Celoživotní ekonomika řídí portfolio: investice, obnovy a vyřazení se průběžně vyvažují |
| Technický dluh | Neviditelný; objevován přes incidenty | Neformálně znám inženýrům; žádný sdílený záznam | Registr dluhu veden a vykazován ekonomicky; stálá kapacita splácení | Trendy dluhu řízeny s limity a prioritami; úrok měřen v rychlosti dodávek a expozici incidentům | Dluh braný a splácený záměrně jako strategie, oceněný v každém rozhodnutí o dodávce |
| Dodavatel a odchod | Podmínky přijímány, jak jsou nabízeny; odchod neoceněn | Uzamčení uznáno; občas požadovány exportní doložky | Práva na export dat a standardní rozhraní smluvně pravidlem; odchody vyčísleny při nákupu | Pozice pro odchod udržovány a nacvičovány; obnovy vyjednávány proti živé alternativě | Portfolio dodavatelů utvářeno v čase; závislost zvolená a oceněná pozice, nikdy náhoda |
| Interoperabilita | Zakázková rozhraní přibývají případ od případu | Otevřené standardy preferovány, kde je to pohodlné | Soulad se standardy (např. FHIR) ověřenou podmínkou nákupu | Integrační hospodářství zmapováno a řízeno; proprietární rozhraní vyřazována podle plánu | Organizace utváří přijímání standardů mezi partnery a na svém trhu |
| Spolehlivost a bezpečnost | Náklad výpadku neznám; obnova improvizovaná | Zálohy a reakce na incidenty existují; cíle implicitní | Cíle dostupnosti a obnovy pro kritické služby podle klinických důsledků | Spolehlivost navržena a měřena proti cílům; incidenty vyšetřovány ekonomicky | Odolnost orchestrována v celém hospodářství a u dodavatelů, nacvičována a trvale zlepšována |

## Kontrolní seznam

- [ ] Každé softwarové rozhodnutí posuzujte podle celkového nákladu vlastnictví za realistickou životnost s pojmenovanými rozpočty pro každý opakující se řádek.
- [ ] Veďte registr technického dluhu, vykazujte ho ekonomicky a vyhraďte stálou inženýrskou kapacitu na splácení.
- [ ] Údržbu financujte jako plánovaný provozní náklad od původního investičního argumentu dál.
- [ ] Do smluv při nákupu vyjednejte práva na export dat, standardní rozhraní a pomoc při odchodu.
- [ ] Odchod z každého zásadního systému každoročně oceňujte a před obnovou udržujte živou vyčíslenou alternativu.
- [ ] Jako podmínku nákupu vyžadujte ověřený soulad s otevřenými standardy (např. FHIR).
- [ ] O stavět-nebo-koupit rozhodujte jako o portfoliu a žádnou stavbu nezačínejte bez financovaného celoživotního plánu udržování.
- [ ] Možnosti s otevřeným kódem posuzujte podle celkového nákladu vlastnictví s rozpočtem na hostování, podporu a správu.
- [ ] Pro každou kritickou službu stanovte cíle dostupnosti a obnovy podle klinických důsledků a výdaje jim přizpůsobte.
- [ ] Náhradu legacy naplánujte, dokud stávající fungují, a upřednostněte postupnou migraci před jednorázovým přepnutím.
- [ ] Migraci dat vyčíslete a otestujte brzy a pacientská data držte exportovatelná po celou životnost každého systému.
- [ ] Softwarové programy veďte stejnou kontrolou hodnoty jako každou jinou zdravotní investici, s přezkumem po zavedení.

## Klíčové zdroje

- WHO, *Global Strategy on Digital Health 2020–2025* — rámec Světové zdravotnické organizace pro investice do digitálního zdraví včetně zásad udržitelnosti a interoperability.
- HL7 International — standard FHIR (Fast Healthcare Interoperability Resources), převládající otevřený standard výměny zdravotních dat.
- openEHR, DHIS2 a OpenMRS — platformy a specifikace zdravotních informací s otevřeným kódem široce nasazené po světě, vzory komunitně udržovaného zdravotnického softwaru.
- U.S. Office of the National Coordinator for Health IT (nyní ASTP) — pravidla proti blokování informací a o interoperabilitě podle 21st Century Cures Act, regulační odpověď na poddodávanou interoperabilitu.
- DORA, zprávy *Accelerate State of DevOps* — dlouhodobý výzkum spojující postupy dodávky softwaru a spolehlivosti s výkonem organizace.
- UK National Audit Office — zprávy o National Programme for IT v NHS, kanonická případová studie selhání rozsáhlého programu zdravotnického IT.

## Reference

1. Software engineering — Wikipedia — https://en.wikipedia.org/wiki/Software_engineering
2. Software maintenance — Wikipedia — https://en.wikipedia.org/wiki/Software_maintenance
3. Total cost of ownership — Wikipedia — https://en.wikipedia.org/wiki/Total_cost_of_ownership
4. Technical debt — Wikipedia — https://en.wikipedia.org/wiki/Technical_debt
5. Legacy system — Wikipedia — https://en.wikipedia.org/wiki/Legacy_system
6. Vendor lock-in — Wikipedia — https://en.wikipedia.org/wiki/Vendor_lock-in
7. Interoperability — Wikipedia — https://en.wikipedia.org/wiki/Interoperability
8. Network effect — Wikipedia — https://en.wikipedia.org/wiki/Network_effect
9. Fast Healthcare Interoperability Resources — Wikipedia — https://en.wikipedia.org/wiki/Fast_Healthcare_Interoperability_Resources
10. Health Level 7 — Wikipedia — https://en.wikipedia.org/wiki/Health_Level_7
11. Open-source software — Wikipedia — https://en.wikipedia.org/wiki/Open-source_software
12. Site reliability engineering — Wikipedia — https://en.wikipedia.org/wiki/Site_reliability_engineering
13. World Health Organization — *Global Strategy on Digital Health 2020–2025* — https://www.who.int/publications/i/item/9789240020924
14. HL7 International — FHIR specification — https://hl7.org/fhir/
15. National Audit Office — *The National Programme for IT in the NHS: an update on the delivery of detailed care records systems* — https://www.nao.org.uk/reports/the-national-programme-for-it-in-the-nhs-an-update-on-the-delivery-of-detailed-care-records-systems/
16. National Programme for IT — Wikipedia — https://en.wikipedia.org/wiki/National_Programme_for_IT
