# Téma 2.3 — Zdravotnická ekonometrie

**Zdravotnická ekonometrie je disciplína, která z nepřehledných reálných zdravotnických dat dobývá důvěryhodné tvrzení o příčině a následku, abyste, když vám někdo řekne, že intervence fungovala, dokázali posoudit, zda data unesou váhu toho slova.**

## Proč na tom v ekonomice zdraví záleží

Téměř každé rozhodnutí lídra ve zdravotnictví stojí na kauzálním tvrzení: tento lék snižuje úmrtnost, tato ambulance snížila příjmy, tato platební reforma zkrátila čekací doby. Tvrzení se snadno vysloví a těžko zaslouží. Dvě skupiny pacientů se liší ve výsledku, ale lišily se i před jakýmkoli zásahem — nemocnější vyhledávají víc péče, bohatší regiony přijímají nové programy první, motivované ambulance se hlásí do pilotů. Jádrem problému je, že nikdy nepozorujeme, co by se stalo léčené skupině, kdyby léčena nebyla. Vše v tomto tématu je o tom, jak toto chybějící srovnání poctivě přiblížit.

V sázce jsou veřejné peníze a životy. Sebejisté, ale chybné kauzální tvrzení posílá rozpočet k intervenci, která nedělá nic, nebo stahuje takovou, která tiše zachraňovala životy; obě chyby se platí výsledky, nejen penězi. Když národní plátce rozhodne rozšířit program celostátně na základě regionálního hodnocení, kvalita kauzální úvahy tohoto hodnocení je rozdílem mezi rozšířením úspěchu a rozšířením iluze. Lídři analýzu málokdy dělají sami, ale zadávají ji, financují a jednají podle ní — takže dovednost posouzení musí patřit jim.

Toto téma záměrně není učebnicí statistiky (viz vymezení rozsahu knihy). Neodvodí estimátor ani nedoporučí software. Jeho úkolem je říct, k čemu každá metoda *je*, kdy si kauzální tvrzení zaslouží důvěru a jak zadávat a posuzovat ekonometrickou práci, abyste se nenechali oklamat důmyslným modelem ani nezavrhovali dobré důkazy. Kde analýza vstupuje do rozhodovacího modelu, který extrapoluje za data, patří to soustrojí Tématu 2.2 — Modelování; zde zůstáváme u samotného odhadu a toho, zda je kauzální.

## Základní pojmy

[Zdravotnická ekonometrie](https://en.wikipedia.org/wiki/Econometrics) je uplatnění statistických metod na data o zdraví a zdravotní péči s cílem měřit vztahy a především podporovat [kauzální usuzování](https://en.wikipedia.org/wiki/Causal_inference) — pokus stanovit, že změna jedné věci *způsobuje* změnu jiné, a ne že se s ní jen pohybuje. Disciplína existuje, protože korelace jsou ve zdravotnických datech hojné a zavádějící a protože čistý experiment, který by otázku rozhodl, je často nemožný, neetický nebo nedostupný cenou.

Ústřední překážkou je [zkreslení matoucím faktorem](https://en.wikipedia.org/wiki/Confounding): třetí faktor, který ovlivňuje jak to, kdo dostane intervenci, tak i jaký výsledek zažije, a vytváří souvislost, která není kauzální. Pacienti na novém antikoagulantu mohou krvácet méně než na starém ne proto, že je lék bezpečnější, ale protože ho opatrní předepisující dali pacientům s nižším rizikem. Věk, deprivace, závažnost nemoci a lékařův úsudek jsou ve zdravotnických datech neúnavné matoucí faktory a ty, které umíte změřit, zřídka záleží nejvíc.

Úzce souvisí [výběrové zkreslení](https://en.wikipedia.org/wiki/Selection_bias): lidé v léčené a srovnávací skupině do nich byli roztříděni procesem — samovýběrem, klinickým tříděním, zeměpisem, administrativní způsobilostí — který sám souvisí s výsledkem. Telemedicínská služba, kterou používají digitálně sebejistí, ukáže dobré výsledky částečně proto, že její uživatelé byli od začátku zdravější a organizovanější. Výběr není nepříjemnost, kterou z dat setřete; často je to celý příběh a úkolem metody je ho neutralizovat.

Zlatým standardem k tomu je [randomizovaná kontrolovaná studie](https://en.wikipedia.org/wiki/Randomized_controlled_trial) (RCT), v níž jsou účastníci přiděleni k léčbě nebo kontrole náhodou. Randomizace funguje, protože v průměru vyrovnává matoucí faktory, na které jste pomysleli, i ty, na které ne, takže jakýkoli rozdíl ve výsledku lze přisoudit intervenci. Disciplíny, které studii chrání — analýza pacientů ve skupině, do které byli randomizováni, tzv. analýza [podle léčebného záměru](https://en.wikipedia.org/wiki/Intention-to-treat_analysis), a předběžná registrace výsledku — existují proto, aby se problém výběru nevplížil zpět zadními dveřmi.

Studie nejsou vždy proveditelné, takže velká část zdravotnické ekonometrie pracuje s pozorovacími daty a vypůjčuje si důvěryhodnost z [přirozeného experimentu](https://en.wikipedia.org/wiki/Natural_experiment) — situace, kdy něco mimo kontrolu účastníků (zavedení politiky, pravidlo způsobilosti, loterie, náhlá změna ceny) napodobuje náhodné přidělení. Opakují se čtyři kvazi-experimentální designy:

- [Metoda rozdílů v rozdílech](https://en.wikipedia.org/wiki/Difference_in_differences) porovnává *změnu* výsledků u skupiny vystavené intervenci se *změnou* u nevystavené srovnávací skupiny za stejné období. Její důvěryhodnost stojí na předpokladu „paralelních trendů“: že by se bez intervence výsledky obou skupin pohybovaly souběžně.
- Odhad pomocí [instrumentálních proměnných](https://en.wikipedia.org/wiki/Instrumental_variables_estimation) využívá proměnnou, která ovlivňuje, kdo je léčen, ale na výsledek nemá přímý vliv jinak než přes léčbu — vzdálenost od ambulance, číslo v loterii, náhodně přidělený posuzovatel — a izoluje tak variaci v léčbě prostou matoucích faktorů. Platný instrument je skutečně těžké najít a nelze ho plně otestovat.
- [Regresní nespojitost](https://en.wikipedia.org/wiki/Regression_discontinuity_design) využívá ostrý práh — skóre rizika, věk, příjmovou hranici — který určuje způsobilost. Lidé těsně nad a těsně pod hranicí jsou prakticky stejní až na přístup k intervenci, takže jejich porovnání se blíží místnímu experimentu.
- Metody [panelových dat](https://en.wikipedia.org/wiki/Panel_data) sledují tytéž jednotky (pacienty, nemocnice, regiony) v čase, takže analytik může kontrolovat vše stálé na jednotce, co se nemění, a odstranit tak velkou třídu matoucích faktorů, které jediný průřez nezachytí.

Konečně pod tím vším leží [chybějící data](https://en.wikipedia.org/wiki/Missing_data). Pacienti vypadávají, záznamy jsou neúplné a — to je zásadní — důvod, proč data chybí, často souvisí s výsledkem, takže vyřazení neúplných záznamů tiše znovu zavádí výběrové zkreslení. Jak se s chyběním zacházelo, je jedna z prvních otázek, které položit kterékoli studii.

## Osvědčené postupy

1. **Začněte kontrafaktuálem, ne metodou.** Než někdo zvolí estimátor, vynuťte otázku: jaké je srovnání a proč bychom měli věřit, že nám říká, co by se stalo bez intervence? Důvěryhodnost každého výsledku plyne z tohoto srovnání, ne z důmyslnosti statistiky nad ním. Je-li odpověď mlhavá, žádná technika ji nezachrání.

2. **Design zadejte před sběrem dat, ne po něm.** Nejsilnější kauzální tvrzení pocházejí z designů naplánovaných předem — randomizované zavádění, předem registrovaná analýza, dohodnutá srovnávací skupina — protože dodatečné přizpůsobení metody existujícím datům zve analytika hledat tak dlouho, až se objeví lichotivý výsledek. Když financujete hodnocení, financujte i fázi návrhu a trvejte na písemném plánu analýzy dřív, než existují výsledky.

3. **Kde je to etické a proveditelné, dejte přednost randomizaci, včetně postupného zavádění.** Nemůže-li program dosáhnout na všechny najednou, přidělte pořadí přístupu loterií nebo randomizujte, která místa začnou první. Provozní omezení se tak za malé dodatečné náklady mění ve věrohodný experiment a často je to obhajitelnější než komukoli léčbu odepřít. Mnoho nejdůvěryhodnějších hodnocení politik jsou prostě zavádění, která byla randomizována, ne vybrána.

4. **Každý kvazi-experimentální design berte jako svazek předpokladů a nechte je vyslovit.** Metoda rozdílů v rozdílech stojí a padá s paralelními trendy; instrumentální proměnné s instrumentem, který je relevantní i exogenní; regresní nespojitost s tím, že lidé nemanipulují, na kterou stranu prahu dopadnou. Dobrý analytik pojmenuje předpoklad, na němž jeho výsledek závisí, a doloží ho; slabý ho skryje. Ptejte se výslovně: „co musí platit, aby to bylo kauzální, a jak víte, že to platí?“

5. **Žádejte falzifikační testy, ne jen titulní odhad.** Důvěryhodná kauzální práce se snaží své tvrzení rozbít: vykresluje trendy před intervencí, aby ověřila, že byly paralelní, testuje skoky na falešných prazích, kde by žádné být neměly, ukazuje, že instrument nepředpovídá výsledky, kterých by se neměl dotýkat. Přítomnost takových kontrol signalizuje poctivou práci; jejich absence je varováním bez ohledu na velikost či vítanost účinku.

6. **Trvejte na tom, abyste věděli, jak se zacházelo s chybějícími daty a vypadáváním.** Ptejte se, jaký podíl subjektů byl ztracen, zda se chybějící liší od pozorovaných a jaký předpoklad o nich analýza učinila. „Analýza úplných případů“ — tiché vyřazení každého s mezerou — je nejčastějším způsobem, jak se výběrové zkreslení vrací do studie, která vypadala čistě. Směr, kterým by chybějící data výsledek posunula, bývá často poznatelný, i když data samotná ne.

7. **Model přizpůsobte tvaru zdravotnických dat.** Náklady jsou zešikmené několika velmi drahými pacienty, využití je počet, který nemůže být záporný, a data o přežití jsou cenzurována, když sledování skončí. Standardní lineární metody na to nesedí a mohou zavádět; pro každý případ existují specializované modely. Nemusíte znát matematiku, ale měli byste vědět dost, abyste se zeptali „je tato metoda vhodná pro data o nákladech?“ a čekali skutečnou odpověď.

8. **Oddělte účinek na léčené od účinku, který byste mohli rozšířit.** Mnoho kvazi-experimentálních metod odhaduje *místní* účinek — dopad na lidi blízko prahu nebo na ty, které instrument zrovna pohnul — který se nemusí rovnat účinku zavedení pro všechny. Regresní nespojitost kolem 65 let vám vypovídá o pětašedesátnících, ne o čtyřicátnících. Než číslo zobecníte, ptejte se, čí je to vlastně účinek.

9. **Rozlišujte statistickou významnost od relevance pro rozhodnutí.** Přesně odhadnutý nepatrný účinek může být statisticky významný a ekonomicky bezvýznamný; velký účinek může být nejistý, a přesto stojí vzhledem k sázkám za jednání. Žádejte velikost účinku, interval spolehlivosti a co znamená v měřítku vašeho rozpočtu a populace — ne jen zda p-hodnota překročila hranici. Rozhodnutí se točí kolem velikosti i nejistoty zároveň.

10. **Vnější validitu posuzujte stejně pečlivě jako vnitřní.** Studie může být o kauzalitě ve svém prostředí bezchybná, a přesto pro vás irelevantní, pokud se populace, zdravotní systém nebo základní riziko liší. Instrument, který fungoval na americkém pojistném trhu, nebo design ověřený ve skandinávském registru se nemusí přenést do prostředí s nízkými příjmy a jinými daty a pobídkami. Otázku „platil by tento účinek v mém systému?“ klaďte odděleně od „je tento účinek skutečný?“.

11. **Triangulujte, místo abyste věřili jediné studii.** Když několik metod s různými předpoklady — studie, rozdíly v rozdílech, odhad instrumentálními proměnnými — ukazuje stejným směrem, důvěra je zasloužená; když se rozcházejí, nesoulad je informací o tom, které předpoklady selhávají. U každého rozhodnutí dost velkého, aby na něm záleželo, zadejte nebo vyhledejte víc než jednu linii důkazů a osamělý nápadný výsledek berte jako hypotézu, ne závěr.

12. **Posouzení zapište a uchovejte u rozhodnutí.** Zaznamenejte, na jaké kauzální tvrzení jste se spolehli, jaký design ho vytvořil, na jakém předpokladu stojí a co by váš názor změnilo. To organizaci chrání, když jsou výsledky později napadány, a vynucuje disciplínu vyslovit nejistotu před tím, než je výsledek znám, ne po něm. Hodnocení, jehož úvaha není zdokumentována, je názor s grafem.

## Otázky k diskusi s týmem

1. **U posledního velkého rozhodnutí, které jsme zdůvodnili důkazy: co byla srovnávací skupina — a udělala by bez intervence skutečně totéž?**
   Otázka míří přímo na kontrafaktuál, kde se schovává většina slabých důkazů. Jděte za titulní číslo k struktuře: kdo se s kým porovnával, jak byli roztříděni do skupin a co by se stalo léčené skupině, kdyby se nic nezměnilo. Poctivá napětí jsou v tom, že nejpohodlnější srovnání — před a po u téže skupiny nebo dobrovolníci proti nedobrovolníkům — bývá nejvíc zatížené matoucími faktory a že lidé, kteří si intervenci zvolili nebo k ní byli vybráni, se téměř vždy liší od těch, kteří ne. Dobrá diskuse jmenuje konkrétní matoucí faktory ve hře (závažnost, deprivaci, motivaci, výběr lékařem) a ptá se, zda je design neutralizoval, nebo jen přehlížel. Hledaná odpověď není „studie prošla recenzním řízením“, ale jasné vysvětlení, proč je srovnání důvěryhodné — nebo přiznání, že není a že rozhodnutí stálo na úsudku převlečeném za důkaz.

2. **Když zadáváme hodnocení, kupujeme design, nebo jen zprávu?**
   Většina organizací pořizuje hodnocení jako výstup, který dorazí, když už program běží, a přesně tehdy se nejsilnější kauzální designy už staly nemožnými. Napětí je mezi provozní naléhavostí — spustit teď, měřit později — a kvalitou důkazů, která závisí na rozhodnutích učiněných před zařazením prvního pacienta: randomizované pořadí zavádění, dohodnutý srovnávací region, předem registrovaný výsledek a plán analýzy. Proberte, zda váš proces zadávání zve analytiky dost brzy, aby mohli design utvářet, nebo jen dost pozdě, aby výsledek zdůvodnili. Poctivá odpověď se postaví skutečnosti, že levné retrospektivní hodnocení může být horší než žádné, když dodá falešnou sebedůvěru, a podívá se, zda smlouvy a harmonogramy ve vaší organizaci dobrý design strukturálně umožňují, nebo znemožňují.

3. **Na jakém tvrzení bychom odmítli jednat a jaké důkazy by změnily náš názor?**
   Otázka testuje, zda tým bere důkazy jako skutečný vstup, nebo jako ozdobu už učiněného rozhodnutí. Předem pojmenovat laťku důkazu, kterou tvrzení musí splnit — a zjištění, které by vás přimělo obrátit kurz — je nejsilnější pojistkou proti konfirmačnímu zkreslení a proti výběrovému nadšení, které vítá výsledky po chuti. Skutečné napětí je v tom, že zúčastnění málokdy měří oblíbené a neoblíbené programy stejnou laťkou důkazů; milované iniciativě se dopřává výhoda pochybnosti, ohrožující se rozebírá na kusy. Poctivá diskuse vynese na povrch, kde ve vaší organizaci takové dvojí metry žijí, dohodne, co znamená „dost dobré k jednání“ pro rozhodnutí různé velikosti, a přijme, že předem se zavázat k tomu, co by změnilo váš názor, je nepříjemné právě proto, že by se to mohlo stát.

4. **Když si vypůjčujeme nápadný výsledek z jiného systému, co předpokládáme, že se s ním přenáší?**
   Studie může být o kauzalitě ve svém prostředí bezvadná, a přesto vás oklamat, protože populace, zdravotní systém, základní riziko a pobídky, které vytvořily její účinek, nemusí být vůbec jako vaše. Napětí je v tom, že nejpůsobivější důkazy obvykle pocházejí odjinud — z amerického pojistného trhu, skandinávského registru, dobře zajištěného studijního pracoviště — a právě jejich přísnost vás svádí číslo dovézt, místo abyste prověřili, zda sedí. Proberte, co by muselo platit o vaší populaci a systému, aby se účinek zopakoval: je základní riziko srovnatelné, má vaše pracovní síla kapacitu, kterou intervence předpokládala, čelí vaši pacienti týmž omezením? Poctivá odpověď bere vnější validitu jako otázku oddělenou od vnitřní, odolá reflexu odbýt vzdálenou studii jen proto, že je vzdálená, a pojmenuje, které rysy původního prostředí dělají práci. Nejhorším výsledkem je rozšířit účinek, který tam byl skutečný a zde chybí, a pak místo přenosu vinit intervenci.

5. **Kolik našich dat chybí a jsme si jisti, že jsou mezery nevinné?**
   Každý skutečný zdravotnický soubor má díry — pacienti vypadávají, záznamy jsou neúplné, sledování končí — a nebezpečný je případ, kdy důvod chybění sám souvisí s výsledkem, takže vyřazení neúplných záznamů tiše pašuje výběrové zkreslení zpět do studie, která vypadala čistě. Napětí je mezi pohodlím analýzy „úplných případů“, která je ve většině nástrojů výchozí a nejrychlejší cestou k výsledku, a poctivostí ptát se, zda se zmizelí systematicky liší od zůstavších. Proberte, jaký podíl subjektů se ztratil, zda chybějící vypadají nemocnější, chudší nebo méně zapojení než pozorovaní a co o nich analýza předpokládala. Dobrá odpověď často řekne, kterým směrem by chybějící data odhad posunula, i když hodnoty samotné nelze získat, a vysoký či nevysvětlený úbytek bere jako hrozbu celému tvrzení, ne jako poznámku pod čarou. Selháním, které je třeba pojmenovat, je tým vykazující přeživší, jako by byli celou populací.

6. **Jednáme někdy na jediné studii a co by nás přimělo počkat na druhou linii důkazů?**
   Důvěra v kauzální tvrzení má pocházet ze shody metod, které selhávají různými způsoby — studie, rozdíly v rozdílech, odhad instrumentálními proměnnými ukazující stejným směrem — ne z jednoho nápadného výsledku, ať provedeného sebelépe. Napětí je v tom, že triangulace stojí čas a peníze, které organizace málokdy chce vydat, a osamělé působivé zjištění vytváří tlak jednat dřív, než lze druhou linii zadat. Proberte, která rozhodnutí jsou dost velká na to, aby žádala víc než jednu linii důkazů, a co uděláte, když se metody neshodnou — protože rozchod není šum, který se zprůměruje, ale informace o tom, které předpoklady selhávají. Poctivá odpověď rozlišuje hypotézu hodnou ověření od závěru hodného jednání a odolá setrvačnosti, která z jediného hodnocení dělá hotovou věc jen proto, že dorazilo první a řeklo, co lidé doufali.

## V praxi: příklad z ekonomiky zdraví

Ministerstvo zdravotnictví Solvenie, smyšlené středoevropské země s vyššími středními příjmy a systémem sociálního pojištění, chce vědět, zda nový komunitní program pro srdeční selhání — ambulance vedené sestrami, které po propuštění sledují pacienty — snižuje nákladné urgentní opětovné příjmy. Dvanáct regionů ho už zavedlo, osm ne. Raná interní zpráva porovnala míry opětovných příjmů v zavádějících a nezavádějících regionech, zjistila, že v zavádějících jsou o 18 % nižší, a doporučila celostátní zavedení. Zdravotní ekonomka ministerstva má tvrzení ověřit, než se zaváží stovky milionů korun.

Její první otázkou je kontrafaktuál. Zavádějící regiony nebyly vybrány náhodně: byly bohatší, měly lépe organizovanou primární péči a nižší míry opětovných příjmů *před* začátkem programu. Naivní srovnání proto mísí účinek programu s dřívější výhodou regionů, které ho mohly zavést — učebnicový problém výběru. Prostý rozdíl zavádějících a nezavádějících je od sebe neoddělí a číslo 18 % nelze jako kauzální účinek vykládat.

Navrhuje místo toho design rozdílů v rozdílech s několikaletými regionálními daty o opětovných příjmech před datem zavedení a po něm v každém regionu. Ten porovnává *změnu* opětovných příjmů v zavádějících regionech se *změnou* v nezavádějících a vyřazuje pevnou regionální výhodu. Zásadní je, že nejprve vykreslí trendy před zavedením: pokud se zavádějící už před programem zlepšovaly rychleji než nezavádějící, předpoklad paralelních trendů selhává a design neplatí. Trendy jsou blízké, ale ne totožné, takže odhad vykáže s touto výhradou na viditelném místě, ne zahrabanou.

Protože data zavedení byla v regionech rozložena v čase, využije i panelovou strukturu a kontroluje vše stálé v každém regionu i celostátní šoky, jako je silná chřipková zima, která zasáhla všechny regiony najednou. Odhad rozdílů v rozdílech vychází na 7% snížení opětovných příjmů — skutečné a stojící za to, ale výrazně pod polovinou titulního čísla, protože většina původních 18 % byla dřívější výhoda regionů, ne program. Pak zkontroluje chybějící data: dva regiony měly v přechodovém roce neúplné kódování a ona ukáže, že výsledek drží, ať se tyto roky zahrnou, nebo vyřadí.

O tom, co odhad je a co není, mluví upřímně. Je to průměrný účinek v regionech s kapacitou primární péče na provoz ambulancí vedených sestrami; osm nezavádějících regionů je chudších a hůře personálně obsazených, takže účinek tam může být menší nebo může vyžadovat investici, kterou model neoceňuje. To je otázka vnější validity a ona na ni výslovně upozorňuje, místo aby předpokládala, že se 7 % přenese. Ministerstvu nedoporučuje ani „zavést celostátně“, ani „opustit“, ale „financovat tam, kde je kapacita primární péče, a ve zbývajících regionech randomizovat pořadí zavádění, aby příští hodnocení vyřešilo otázku přenosu, kterou toto vyřešit neumí“. Nákladová efektivnost 7% snížení se pak předá rozhodovacímu modelu (Téma 2.2 — Modelování), který z kauzálního odhadu udělá náklady na výsledek, s nimiž plátce může pracovat.

## Čtyři sektorové pohledy

### Startup

Start-up v digitálním zdraví se se zdravotnickou ekonometrií obvykle setkává jako s požadavkem na důkazy od kupce či regulátora: dokažte, že vaše aplikace skutečně mění výsledky, ne jen že se angažovaným uživatelům daří. Pokušením je graf před a po u nadšených raných uživatelů, což je téměř čisté výběrové zkreslení — ti by se zlepšili tak jako tak. Věrohodným a dostupným krokem je malý randomizovaný pilot nebo postupné zavádění po místech navržené před spuštěním, které odliší účinek produktu od motivace lidí, kteří si ho zvolili. Zakladatelé, kteří vestaví čisté srovnání do prvního nasazení, mají u plátců mnohem větší váhu než ti, kteří lichotivou analýzu přizpůsobují dodatečně.

### Malý podnik

Zavedený malý poskytovatel — skupinová praxe, jedna ambulance, komunitní lékárna, malý dodavatel prostředků — má skutečná provozní data, ale ani objem, ani analytický tým na vlastní kvazi-experimentální studie a žádný okamžik spuštění, kolem kterého randomizovat. Jeho ekonometrický úkol je hlavně posouzení: číst důkazy, které před něj klade výrobce, objednatel nebo profesní organizace, a soudit, zda by tvrzený účinek platil u klientely jako jeho. Nejjistějším krokem je tvrdě položit otázku vnější validity — bylo to ukázáno v populaci, personálním obsazení a systému podobném mému? — spíš než se pokoušet o kauzální analýzu, na kterou nemá prostředky. Kde důkazy přece vytváří, je postupná změna napříč vlastními pracovišti či lékaři nebo prosté porovnání před a po poctivě čtené proti srovnatelné sousední praxi věrohodnější než lichotivý interní graf. Na rozdíl od start-upu honícího laťku důkazů plátce má motivaci neosvojit si něco, co tiše promrhá vzácný čas a peníze na klientele, která studii nikdy neodpovídala.

### Velká organizace

Velký poskytovatel nebo pojistitel sedí na bohatých dlouhodobých datech — nárocích, záznamech, registrech — a jeho výhodou je schopnost provozovat panelové a kvazi-experimentální analýzy ve velkém. Rizikem je zaměnit objem dat za kauzální jasnost: milion záznamů s matoucími faktory vám stále neřekne, zda program řízení péče fungoval, a dobře zajištěný analytický tým umí vytvářet důmyslné modely, které vyperou výběrové zkreslení ve zdánlivý účinek. Zralá organizace odděluje interní vykazování výkonnosti od kauzálního hodnocení, drží je na různých standardech a do vlastních provozních zaváděních vestavuje randomizované či postupné designy, aby běžná změna plodila důvěryhodné důkazy, ne jen dashboardy.

### Veřejná správa

Ministerstvo nebo národní plátce činí kauzální rozhodnutí s nejvyššími sázkami — rozšířit program celostátně, financovat či zrušit dávku — a často má politické páky, které vytvářejí přirozené experimenty: prahy způsobilosti, fázované zavádění, regionální piloty. Jeho disciplínou by mělo být navrhovat tato zavádění jako hodnocení od začátku, aby nevyhnutelné fázování dalo rozdíly v rozdílech nebo regresní nespojitost, ne nevyložitelné srovnání. Stát nese i povinnost, kterou ostatní sektory nemají: hlídat politickou asymetrii, v níž oblíbené programy unikají kontrole a ohrožující zjištění se zpochybňují, tím, že se předem zaváže ke standardům hodnocení a zveřejňuje výsledky, ať politice lichotí, nebo ne.

## Časté způsoby selhání

- **Záměna korelace za kauzalitu.** Hlášení, že léčeným se dařilo lépe, bez vysvětlení, proč byli léčeni. Náprava: začněte kontrafaktuálem a pojmenujte matoucí faktory dřív, než jakýkoli rozdíl vyložíte.

- **Výběr podle výsledku.** Porovnávání dobrovolníků s nedobrovolníky, těch, kdo dokončili, s těmi, kdo odpadli, nebo zavádějících s nezavádějícími, jako by byly skupiny zaměnitelné. Náprava: použijte design (randomizaci, rozdíly v rozdílech, instrumentální proměnné, regresní nespojitost), který řeší, jak byli lidé do skupin roztříděni.

- **Tichá analýza úplných případů.** Vyřazení všech s chybějícími daty a vykázání zbytku, jako by byl celkem. Náprava: vykazujte rozsah a vzorec chybění a otestujte, zda závěry přežijí různé předpoklady o něm.

- **Předpokládání bez testování.** Předložení rozdílů v rozdílech bez ověření paralelních trendů nebo instrumentu bez obhájení jeho exogenity. Náprava: vyžadujte falzifikační testy a jejich absenci berte jako vadu.

- **Zobecňování místního účinku.** Uplatnění odhadu z prahu nebo instrumentu na populaci, kterou nikdy nepopisoval. Náprava: uveďte, čí účinek číslo je, a vnější validitu posuzujte odděleně od vnitřní.

- **Divadlo statistické významnosti.** Zacházení s p-hodnotou jako s rozhodnutím, přehlížení velikosti účinku a nejistoty. Náprava: žádejte velikosti a intervaly spolehlivosti zasazené do skutečného rozpočtu a populace.

- **Dodatečné přizpůsobování analýzy.** Prohledávání existujícího souboru, dokud se neobjeví příjemný výsledek, a jeho vydávání za předem plánovaný. Náprava: design a plán analýzy předem registrujte, než data uvidíte.

## Model zralosti

| Dimenze | Zahájení | Rozvoj | Standardizace | Řízení | Orchestrace |
|---|---|---|---|---|---|
| Kauzální uvažování | Korelace vykazované jako účinky; „čísla šla nahoru“ bráno jako důkaz | Matoucí faktory uznány; úpravy zkoušeny případ od případu | Kontrafaktuál uveden výslovně a pro každé tvrzení zvolen uznaný design | Předpoklady jmenovány a falzifikačně testovány; účinky chápány jako místní nebo obecné | Více designů triangulováno napříč organizací; neshody vytěženy pro to, které předpoklady selhávají |
| Design studií a zadávání | Hodnocení kupováno jako retrospektivní zpráva po zavedení | Srovnávací skupiny vybírány, ale neplánovány předem | Designy plánovány před sběrem dat s předem registrovanými plány analýzy | Randomizované či postupné zavádění zadáváno jako výchozí u podstatných změn | Každé provozní zavádění navrženo jako hodnocení; celá organizace je stálým zdrojem důkazů |
| Data a chybění | Neúplné záznamy tiše vyřazeny; tvar dat přehlížen | Chybění zaznamenáno; některé vhodné modely pro náklady a počty | Zacházení s chyběním uvedeno a otestováno, modely přizpůsobeny tvaru dat | Citlivost na chybění a specifikaci vykazována standardně | Kvalita dat a chybění řízeny u zdroje, takže hodnocení začínají z důvěryhodných vstupů |
| Schopnost posouzení | Výsledky přijímány na autoritu nebo nálepku recenzí | Část personálu umí zpochybnit titulní odhad | Tým se rutinně ptá, co musí platit, aby tvrzení bylo kauzální | Nezávislé posouzení zabudováno a laťky důkazů dohodnuty před rozhodnutími | Schopnost posouzení sdílena s partnery a dodavateli; celý systém uvažuje kauzálně |
| Využití v rozhodování | Důkazy použity výběrově na podporu zvoleného kurzu | Důkazy zvažovány, ale dvojí metry nekontrolovány | Laťka důkazů a vnější validita zvažovány před jednáním | Uplatňovány předem dané standardy důkazů; výsledky zveřejňovány bez ohledu na směr | Standardy důkazů řídí portfolio; rozhodnutí i jejich kauzální základ zaznamenávány a revidovány |

## Kontrolní seznam

- [ ] Uveďte kontrafaktuál: jaká je srovnávací skupina a proč by ukázala, co by léčená skupina dělala bez intervence?
- [ ] Určete pravděpodobné matoucí faktory a mechanismy výběru a jmenujte design, který je řeší.
- [ ] Ověřte, že design byl naplánován před sběrem dat s písemným plánem analýzy.
- [ ] U zvolené metody jmenujte klíčový předpoklad (paralelní trendy, exogenitu instrumentu, nemanipulovaný práh) a zkontrolujte důkazy pro něj.
- [ ] Vyžadujte falzifikační testy, ne jen titulní odhad.
- [ ] Ptejte se, kolik dat chybělo, zda se chybějící liší od pozorovaných a jak se s chyběním zacházelo.
- [ ] Zkontrolujte, že model odpovídá tvaru dat (zešikmené náklady, počty, cenzorované přežití).
- [ ] Než odhad zobecníte, zjistěte, čí účinek vyjadřuje (místní, nebo obecný).
- [ ] Velikost účinku a interval spolehlivosti čtěte proti svému rozpočtu a populaci, ne jen p-hodnotu.
- [ ] Posuďte vnější validitu — platilo by to v mém systému? — odděleně od vnitřní.
- [ ] U každého dost velkého rozhodnutí hledejte druhou linii důkazů.
- [ ] Zaznamenejte kauzální tvrzení, design, jeho klíčový předpoklad a co by váš názor změnilo.

## Klíčové zdroje

- Andrew Jones, "Health Econometrics" — in Culyer & Newhouse (eds.), *Handbook of Health Economics* — standardní přehled metod pro zdravotnická data a jejich úskalí.
- Jeffrey Wooldridge, *Econometric Analysis of Cross Section and Panel Data* — referenční příručka pro panelové a kvazi-experimentální metody.
- Joshua Angrist & Jörn-Steffen Pischke, *Mostly Harmless Econometrics* — přístupný výklad kauzálního usuzování, přirozených experimentů a čtyř kvazi-experimentálních designů.
- CONSORT Statement — standardy vykazování randomizovaných kontrolovaných studií, užitečné jako kontrolní seznam pro posouzení.
- Economics Network, *Health Economics for Teachers* — modul o ekonometrii — https://economicsnetwork.ac.uk/health/teachers
- Publikace OECD *Health at a Glance* a WHO o zdravotních systémech — zdroje běžných zdravotnických dat, na nichž se velká část zdravotnické ekonometrie provozuje.

## Reference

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
