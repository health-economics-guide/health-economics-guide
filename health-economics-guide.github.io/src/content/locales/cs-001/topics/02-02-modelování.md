# Téma 2.2 — Modelování

**Zdravotně ekonomický model je průhledný, obhajitelný argument o tom, co rozhodnutí bude stát a čeho dosáhne za celý život — stavěný právě proto, že důkazy z klinických studií, které máte, nikdy nepokrývají čas, populaci ani komparátory, kterých se rozhodnutí skutečně týká.**

## Proč na tom v ekonomice zdraví záleží

Téměř každé důležité rozhodnutí o financování ve zdravotnictví se musí učinit na neúplných důkazech. Studie sleduje pacienty dva roky; lék se bude brát dvacet let. Studie proběhla v nemocnicích jedné země; rozhodnutí se týká ambulancí v jiné. Nový test je porovnán s placebem; skutečná volba je proti třem léčbám, které se už používají. Model je strukturovaný způsob, jak tyto mezery přemostit — vzít, co víme, a pečlivě dojít k veličině, kterou rozhodovatel skutečně potřebuje: celoživotním nákladům a zdravotním důsledkům volby varianty A před variantou B. Bez modelu není alternativou „nemodelovaná jistota“; je to implicitní, nezdokumentovaný model v něčí hlavě, v němž žádný předpoklad není vidět a žádný nelze ověřit.

Ředitele se to týká tam, kde se veřejné peníze zavazují ve velkém. Když národní plátce rozhoduje o úhradě léku, financování screeningového programu nebo přeuspořádání služby, číslo, které rozhodnutí ukotvuje — inkrementální náklady na rok života upravený o kvalitu (QALY) — téměř vždy vychází z modelu, ne ze studie. Pojmy ekonomického hodnocení, které toto číslo vyjadřuje (QALY, inkrementální poměry nákladové efektivnosti, prahy, perspektiva), patří Tématu 2.1 — Ekonomické hodnocení a zde se předpokládají; tomuto tématu patří soustrojí, které odhad vyrábí. Je-li soustrojí chybné, práh se uplatňuje na fikci.

V sázce je tedy finanční i etické hledisko. Model, který nadhodnocuje přínos, financuje něco, co vytlačuje lepší využití téhož rozpočtu — náklady obětované příležitosti dopadají na nejmenované pacienty jinde. Neprůhledný model nelze zpochybnit a v nezpochybnitelné analýze se skrývá ovládnutí zájmy, zbožná přání a optimismus dodavatele. Disciplína modelování — vyložit strukturu, otestovat každý předpoklad a vyčíslit, co nevíte — mění přesvědčivý snímek v důkazy, které veřejný orgán dokáže obhájit.

## Základní pojmy

[Analýza rozhodování](https://en.wikipedia.org/wiki/Decision_analysis) je formální rámec, na němž to vše stojí: vyložit možnosti, náhodné události, které po každé následují, pravděpodobnosti těchto událostí a hodnotu každého výsledku a pak spočítat očekávanou hodnotu každé možnosti. Zdravotně ekonomický model je analýza rozhodování uplatněná na volbu o zdraví, kde zvažovanými hodnotami jsou náklady a zdravotní výsledek. Zakladatelským textem oboru je *Decision Modelling for Health Economic Evaluation* od Briggse, Sculphera a Claxtona, jehož rámcem se toto téma řídí.

Nejjednodušší strukturou je [rozhodovací strom](https://en.wikipedia.org/wiki/Decision_tree): větvený diagram od rozhodovacího uzlu přes náhodné uzly ke konečným výsledkům, kde každá větev nese pravděpodobnost a každý konec náklad a zdravotní výnos. Stromy jsou přehledné a rychlé a hodí se na rozhodnutí, která se vyřeší v krátkém pevném horizontu — akutní událost, diagnostická cesta. Jejich slabinou je čas: strom nemá přirozený způsob, jak znázornit opakující se události, přetrvávající stavy nebo rizika, která se rok od roku mění, protože každá možnost se musí nakreslit jako stále se větvící cesta.

U chronických onemocnění je tahounem [Markovův řetězec](https://en.wikipedia.org/wiki/Markov_chain), tedy Markovův kohortový model. Znázorňuje onemocnění jako soubor vzájemně se vylučujících **zdravotních stavů** — například *zdravý*, *komplikace*, *mrtvý* — a přesouvá mezi nimi hypotetickou kohortu v pevných časových cyklech podle pravděpodobností přechodu. Hromaděním nákladů a kvality života přes mnoho cyklů vznikají celoživotní úhrny. Jeho určujícím zjednodušením je **Markovův předpoklad**: přechody závisejí jen na současném stavu, ne na historii, takže standardní model si „nepamatuje“, jak dlouho je pacient nemocný. Analytici to obcházejí tunelovými stavy nebo přechody závislými na čase, ale tento předpoklad je první, co má posuzovatel zkoumat.

Když záleží příliš na historii pacienta, individuálních vlastnostech nebo vzájemném působení, sahají modeláři po simulaci na úrovni jednotlivců. [Mikrosimulace](https://en.wikipedia.org/wiki/Microsimulation) pouští pacienty modelem jednoho po druhém a každý nese vlastnosti (věk, rizikové faktory, historii událostí), které utvářejí jeho dráhu, takže se zachovává heterogenita i paměť. Kde pacienti navíc soutěží o sdílené omezené zdroje — lůžka, sály, personál, čekací listinu na transplantaci — přidává [simulace diskrétních událostí](https://en.wikipedia.org/wiki/Discrete-event_simulation) fronty a načasování a modeluje systém, ne osamělého pacienta. Tyto metody kupují realismus za cenu hladu po datech, doby výpočtu a těžšího vysvětlování výsledku.

Žádný výstup modelu není jediné jisté číslo a předstírat opak je hlavní hřích oboru. [Analýza citlivosti](https://en.wikipedia.org/wiki/Sensitivity_analysis) se ptá, jak se závěr hýbe, když se mění vstupy. **Deterministická** analýza citlivosti obměňuje jeden či několik parametrů ve věrohodných rozmezích (často se znázorňuje tornádovým diagramem). **Pravděpodobnostní** analýza citlivosti přiřazuje každému nejistému parametru rozdělení pravděpodobnosti a metodou [Monte Carlo](https://en.wikipedia.org/wiki/Monte_Carlo_method) model tisícekrát spustí, takže vzniká rozdělení výsledků — shrnuté jako pravděpodobnost, že je varianta při daném prahu nákladově efektivní. Nejistotu, která pak zbude, lze ocenit: analýza [hodnoty informace](https://en.wikipedia.org/wiki/Value_of_information) odhaduje, jakou cenu by mělo zadat před rozhodnutím další výzkum, a mění „nejsme si jistí“ v číslo, na němž může jednat rozpočet na výzkum.

Model je jen tak důvěryhodný, jako je jeho [validace](https://en.wikipedia.org/wiki/Statistical_model_validation). Zjevná validita se ptá, zda struktura a výsledky dávají klinický smysl; vnitřní validita (verifikace) ověřuje, že model dělá, co mají jeho rovnice dělat, bez chyb v kódu; křížová validita porovnává výsledky s jinými modely téhož problému; a vnější validita testuje předpovědi proti skutečným výsledkům, které model nepoužil jako vstupy. Konečně modelovací nástroje stojí uvnitř širšího soustrojí [hodnocení zdravotnických technologií](https://en.wikipedia.org/wiki/Health_technology_assessment) (HTA) — procesu, jímž orgány jako britský NICE, německý IQWiG, kanadský CDA-AMC, australský PBAC a americký ICER po celém světě zvažují důkazy pro rozhodnutí o financování.

## Osvědčené postupy

1. **Než cokoli postavíte, rozhodněte, zda půjde o analýzu ze studie, nebo z modelu.** Analýza uvnitř studie vedle [randomizované kontrolované studie](https://en.wikipedia.org/wiki/Randomized_controlled_trial) je správným nástrojem, když horizont, komparátory a populace studie odpovídají rozhodnutí. Model je nutný, když — jako obvykle — rozhodnutí studii přesahuje: celoživotní důsledky, komparátory nikdy netestované přímo proti sobě nebo cílová populace jiná než zařazená. Většina skutečných rozhodnutí potřebuje obojí: studie ukotvuje krátkodobý účinek, model ho extrapoluje. Na první stránce uveďte, co děláte a proč.

2. **Typ modelu nechte zvolit rozhodovací problém, nikdy obráceně.** Krátké, akutní, neopakující se rozhodnutí se hodí na rozhodovací strom; chronický stav s opakovanými událostmi na Markovův model; silná heterogenita pacientů nebo paměť událostí tlačí k mikrosimulaci; omezené sdílené zdroje a fronty k simulaci diskrétních událostí. Volit strukturu, protože je povědomá nebo protože ji už dodavatel má, je způsob, jak modely přestávají sedět na otázku, na niž mají odpovědět.

3. **Časový horizont stanovte tak dlouhý, aby zachytil všechny relevantní rozdíly.** Musí běžet, dokud mezi variantami nepřestanou přibývat významné rozdíly v nákladech či zdraví — u celoživotního onemocnění to znamená celý život. Předčasné ukončení lichotí intervencím, jejichž náklady dopadají napřed a přínosy přicházejí pozdě (prevence, vyléčení), a je to jeden z nejčastějších způsobů, jak model tiše zkresluje vlastní odpověď. Horizont výslovně zdůvodněte proti přirozenému průběhu nemoci.

4. **Strukturu modelu volte tak, aby odrážela nemoc, a pojmenujte předpoklady, které vynucuje.** Zdravotní stavy musí být klinicky smysluplné, vzájemně se vylučující a dohromady úplné; délka cyklu dost krátká, aby zachytila nejrychlejší důležitou událost. Každá struktura vnucuje zjednodušení — Markovův předpoklad bez paměti je klasický příklad — proto je vypište tam, kde je posuzovatel vidí, a ukažte, že ta, na kterých záleží, byla otestována nebo uvolněna.

5. **Zdroj každého parametru volte záměrně a ohodnoťte jeho důkazy.** Pravděpodobnosti přechodů, náklady a váhy kvality života mají každý vést k uvedenému zdroji, přičemž nejsilnější důkazy se použijí pro parametry, které výsledek pohánějí. Výslovně uveďte, kde práci dělá systematický přehled, jediná studie, registr nebo odborný odhad, a dávejte přednost relativním účinkům z randomizovaných důkazů v kombinaci se základními riziky z místních pozorovacích dat — míchat zdroje je legitimní, skrývat směs ne.

6. **Modelujte komparátory, kterým rozhodnutí skutečně čelí, ve skutečných dávkách a cenách.** Výsledek nákladově efektivní proti placebu nebo zastaralému standardu je téměř bezcenný, pokud lékaři ve skutečnosti volí mezi třemi současnými možnostmi. Zahrňte všechny relevantní komparátory, použijte ceny a vzorce dodržování léčby, které v praxi nastanou, a buďte upřímní, když přímé porovnání stojí na nepřímém nebo síťovém srovnání, ne na přímých důkazech ze studie.

7. **Za hranice studie extrapolujte s vyhlášenými a otestovanými předpoklady o přežití.** Kde model promítá účinek za pozorovaná data — téměř vždy — může volba extrapolace (která křivka přežití, zda účinek léčby přetrvá, slábne, nebo skončí) odpovědi dominovat. Proložte alternativní parametrické křivky, ukažte je proti pozorovaným datům a vnějším důkazům a předložte rozmezí, místo abyste nejoptimističtější proložení pašovali jako bodový odhad.

8. **Nejistotu charakterizujte pravděpodobnostně, ne po jednom parametru.** Deterministická jednorozměrná analýza a tornádové diagramy ukazují, které vstupy záleží, ale jen pravděpodobnostní analýza citlivosti, která šíří veškerou nejistotu současně simulací Monte Carlo, dá pravděpodobnost, že je rozhodnutí správné. Vedle bodového odhadu vykažte křivku přijatelnosti nákladové efektivnosti; příznivý poměr s 55% pravděpodobností nákladové efektivnosti je jiné rozhodnutí než tentýž poměr s 95%.

9. **Oddělte druhy nejistoty a s každou zacházejte po svém.** Parametrická nejistota (neznáme skutečnou hodnotu) se řeší pravděpodobnostní analýzou; strukturální nejistota (nejsme si jisti, že je model správně postaven) vyžaduje scénářovou analýzu napříč alternativními strukturami; heterogenita (odpověď se podle podskupiny skutečně liší) vyžaduje výsledky pro podskupiny, ne průměr, který nesedí nikomu. Jejich slučování — například skrytí strukturální pochybnosti do širokého rozdělení parametru — zkresluje, co se skutečně neví.

10. **Validujte na každé úrovni a validaci zapište.** Zjevnou validitu ověřte s lékaři, kteří model nestavěli; kód ověřte nezávislým testováním a kontrolou extrémních hodnot; proveďte křížovou validaci proti publikovaným modelům téže nemoci a rozdíly vysvětlete; a kde existují vnější data o výsledcích, otestujte proti nim předpovědi modelu. Modelu předloženému k rozhodnutí o financování bez popisu validace se nemá věřit, ať vypadá jakkoli důmyslně.

11. **Model udělejte průhledný a reprodukovatelný natolik, aby ho protivník mohl znovu postavit.** Zdokumentujte strukturu, každý vstup se zdrojem a každý předpoklad, aby skeptický posuzovatel v principu mohl výsledek zrekonstruovat. Průhlednost není zdvořilost; je to mechanismus, který zachytí optimistické chyby dřív, než se pohnou veřejné peníze, a proto orgány HTA stále častěji žádají spustitelné modely a úplné tabulky parametrů, ne jen souhrnný poměr.

12. **Než se zavážete, vyčíslete, zda stojí za to koupit další výzkum.** Když je nejistota široká a částky velké, analýza hodnoty informace odhaduje očekávanou hodnotu odstranění této nejistoty — někdy ospravedlní rozhodnutí „schválit s výzkumem“ nebo „jen ve výzkumu“ místo prostého ano či ne. Mění pat („důkazy nejsou zralé“) v ekonomickou otázku („stojí studie za svou cenu vzhledem k tomu, co je v rozhodnutí v sázce?“).

## Otázky k diskusi s týmem

1. **Potřebuje toto rozhodnutí skutečně model, a pokud ano, co dělá model, co studie nedokáže?**
   Instinktem mnoha organizací je po modelu sahat reflexivně, nebo modelům paušálně nedůvěřovat jako „vymyšleným číslům“ — obojí je špatně. Plodnou otázkou je, kterou konkrétní mezeru model přemosťuje: extrapolaci dvouleté studie na celý život, porovnání s léčbou nikdy přímo netestovanou, nebo přenos důkazů z jednoho zdravotního systému do vašeho. Pojmenování mezery model ukázňuje, protože říká, která část struktury nese rozhodnutí, a tudíž zaslouží nejvíc zkoumání a nejsilnější data. Říká také, kdy model *není* na místě — kde dobrá analýza uvnitř studie už rozhodnutí odpovídá, složitý model přidává předpoklady, aniž by přidal pravdu. Poctivá odpověď uvede to jediné nejdůležitější, co model extrapoluje, a kolik z výsledku na této extrapolaci jede.

2. **Který jeden či dva předpoklady by, kdyby byly chybné, náš závěr převrátily — a jak jistí si jsme právě jimi?**
   Každý model má několik nosných předpokladů a dlouhý ocas vstupů, na kterých sotva záleží; nebezpečím je rozdělit pozornost rovnoměrně místo na spoje, které nesou váhu. Tornádový diagram nebo jednorozměrná analýza citlivosti určí hnací síly mechanicky, ale týmová debata se týká kvality důkazů právě u nich: pochází klíčová pravděpodobnost přechodu ze silné metaanalýzy, nebo z jedné malé studie, je extrapolace přežití ukotvena ve vnějších datech, nebo v nadějném proložení křivky? Nepříjemným vzorcem je sebejistý titulní poměr, který stojí na parametru se slabými důkazy. Poctivá odpověď netvrdí, že je model robustní obecně; jmenuje konkrétní předpoklady, na nichž rozhodnutí visí, ohodnotí důkazy za každým a pak rozhodne, zda to stačí k jednání, nebo je to důvod sesbírat víc.

3. **Kdo model postavil, čí argument podporuje a došla by nezávislá přestavba ke stejné odpovědi?**
   Mnoho modelů předložených plátcům postavila nebo financovala strana s přímým zájmem na výsledku — výrobce usilující o úhradu, služba usilující o investici. To z nich nedělá chybné, ale dělá z nezávislé kontroly nezbytnost a vyvolává konkrétní otázky: byly komparátory zvoleny tak, aby lichotily, byla vybrána nejoptimističtější extrapolace, je model dost průhledný na to, aby se dal vůbec vyslýchat? Napětí je v tom, že lidé s daty a modelovací kapacitou jsou často právě zainteresovanou stranou, takže odpovědí je zřídka jejich model rovnou zamítnout; spíš žádat průhlednost, spustit na jejich modelu vlastní analýzy citlivosti a provést křížovou validaci proti nezávislé práci. Poctivá odpověď je upřímná o původu a střetu zájmů a model, který nelze otevřít a znovu spustit, bere jako varovný signál, ne jako obchodní detail k odmávnutí.

4. **Zvolila strukturu našeho modelu nemoc, nebo ji za nás zvolilo pohodlí?**
   Struktura — rozhodovací strom, Markovova kohorta, mikrosimulace, simulace diskrétních událostí — má plynout z klinického problému: jak se stav vyvíjí, zda se události opakují, zda záleží na historii pacienta nebo na sdílených omezených zdrojích. Vzorcem selhání je struktura převzatá, protože je povědomá, protože ji dodavatel už má nebo protože se rychle staví, a pak ohýbaná, aby seděla na nemoc, na niž se nehodí. Týmová debata je konkrétní: opakuje se nebo přetrvává stav způsobem, který strom nezachytí; zplošťuje Markovův předpoklad bez paměti riziko, které skutečně závisí na historii; soutěží pacienti o lůžka či sály způsobem, který kohortový model ignoruje? Každá struktura kupuje přehlednost za konkrétní zjednodušení, takže plodná otázka nezní „je to nejlepší model?“, ale „která zjednodušení nám tato struktura vnutila a dotýká se některé té části nemoci, na které rozhodnutí závisí?“ Poctivá odpověď jmenuje strukturální předpoklady, které volba vnucuje, a ukáže, že ty podstatné byly otestovány, místo aby strukturu obhajovala, protože je už postavena.

5. **S jakým druhem nejistoty tu skutečně máme co do činění a zacházíme s každým po svém?**
   Je snadné stlačit „nejsme si jistí“ do jediné široké chybové úsečky, ale obor rozlišuje tři velmi odlišné věci: parametrickou nejistotu (neznáme skutečnou hodnotu vstupu), strukturální nejistotu (nejsme si jisti, že je model správně postaven) a heterogenitu (odpověď se mezi podskupinami skutečně liší). Každá vyžaduje jinou odpověď — pravděpodobnostní analýzu u parametrů, scénářovou analýzu napříč alternativními strukturami u druhé, výsledky pro podskupiny místo průměru u třetí — a jejich slučování zkresluje, co se neví. Klasický trik je skrýt strukturální pochybnost do tučného rozdělení parametru, takže titulek stále hlásí jedinou uklidňující pravděpodobnost nákladové efektivnosti. Tým by se měl ptát, která z těch tří pochybnost u tohoto rozhodnutí skutečně pohání a zda analýza před nimi řeší tuto, nebo jen tu nejpohodlnější. Poctivá odpověď tyto tři výslovně oddělí a přizná, kde je pochybnost strukturální — nejtěžší k vyčíslení a nejsnazší k pohřbení.

6. **Vzhledem k tomu, co stále nevíme: máme rozhodnout hned, nebo si napřed koupit víc poznání?**
   Když je nejistota široká a zavazovaná částka velká, „ano“ a „ne“ nejsou jediné možnosti: rozhodnutí „schválit s výzkumem“ nebo „jen ve výzkumu“ nechává dveře otevřené, zatímco důkazy zrají. Analýza hodnoty informace mění pat — „důkazy nejsou zralé“ — v ekonomickou otázku: jakou hodnotu by mělo odstranit nejistotu před rozhodnutím a převyšuje to věrohodné náklady studie, která by ji odstranila? Napětí je skutečné, protože zdržení má vlastní náklad ve zdraví, o které přijdou čekající pacienti, a protože výrobce či služba má každý motiv zajistit si včasné ano, místo aby se zavázal data vytvářet. Tým by měl zvážit, kde je zbytková nejistota soustředěna, zda ji proveditelná studie v užitečném čase skutečně zúží a co by podmíněná dohoda vyžadovala od zainteresované strany. Poctivá odpověď bere „rozhodnout teď, nebo koupit víc důkazů“ jako vyčíslitelnou volbu, ne věc odvahy, a je ochotna doporučit podmíněné ano, když to hodnota poznání ospravedlňuje.

## V praxi: příklad z ekonomiky zdraví

Národní fond zdravotního pojištění smyšlené země se sociálním pojištěním Solenne rozhoduje, zda hradit novou perorální léčbu chronického srdečního selhání. Podání výrobce uvádí příznivý inkrementální poměr nákladové efektivnosti, pohodlně pod prahem, který fond uvádí. Klíčovým důkazem je jediná randomizovaná kontrolovaná studie: 18 měsíců sledování, která ukazuje, že lék snižuje hospitalizace pro srdeční selhání a mírně zlepšuje přežití oproti standardní péči. Hodnotící komise fondu žádá svůj ekonomický tým, aby posoudil model za číslem, ne jen číslo.

Tým nejprve potvrzuje, že modelu se nelze vyhnout. Srdeční selhání je celoživotní; studie běžela 18 měsíců; rozhodnutí se týká nákladů a přínosů po zbytek života pacientů. Analýza uvnitř studie by odpověděla na nesprávnou otázku. Výrobce správně postavil Markovův kohortový model se stavy stabilní onemocnění, hospitalizace a smrt s měsíčními cykly zachycujícími časté příjmy. Potud struktura na nemoc sedí. Zkoumání týmu se pak obrací na spoje, které nesou výsledek.

Dominují dva předpoklady. Prvním je extrapolace přežití: za 18 měsíci model promítá přínos pro úmrtnost, který celoživotně přetrvává beze zmenšení, pomocí parametrické křivky s nejoptimističtějším dlouhodobým průběhem. Když tým proloží alternativní křivky a otestuje scénář, v němž účinek léčby po pěti letech slábne — v souladu s vnějšími registrovými důkazy o podobných lécích — celoživotní zisk QALY se smrští a poměr vystoupí nad práh. Druhým je komparátor: model porovnává se starším standardem péče, ale pokyny Solenne nyní doporučují novější kombinaci, kterou studie nezahrnovala a k níž se lze dostat jen nepřímým srovnáním se širokou nejistotou. Tým také poznamenává, že Markovův předpoklad bez paměti zplošťuje vyšší riziko opětovného příjmu u nedávno hospitalizovaných, což řeší krátkým tunelovým stavem.

Tým spustí model znovu pravděpodobnostně a šíří veškerou nejistotu parametrů simulací Monte Carlo. Křivka přijatelnosti nákladové efektivnosti ukazuje zhruba 50% pravděpodobnost nákladové efektivnosti při prahu fondu — hod mincí, ne sebejistý případ, který bodový odhad naznačoval. Protože je rozhodnutí velké a nejistota soustředěna v extrapolaci přežití, provedou analýzu hodnoty informace: očekávaná hodnota odstranění této nejistoty převyšuje věrohodné náklady studie s delším sledováním. Komise nedoporučuje ani holé ano, ani holé ne. Léčbu hradí v rámci dohody o řízeném vstupu s důvěrnou slevou, která poměr zlepší, pod podmínkou, že výrobce do tří let dodá rozšířená data o přežití — rozhodnutí „schválit s výzkumem“, které obhajitelným učinilo modelování, ne intuice. Cenová mechanika takové dohody patří Tématu 2.4 — Farmakoekonomika.

## Čtyři sektorové pohledy

### Startup

Start-up v digitálním zdraví nebo se zdravotnickým prostředkem obvykle staví první model, aby získal peníze nebo vstoupil do procesu HTA, kterému nikdy nečelil, často s řídkými důkazy — malou studií s jednou skupinou, náhradními ukazateli, silným přesvědčením zakladatelů. Pokušením je model zkonstruovaný tak, aby překonal práh, s krátkým horizontem skrývajícím pozdní náklady a optimistickou extrapolací vydávanou za fakt. Moudřejší cestou je raný, záměrně konzervativní model, který ukáže, která mezera v důkazech argument o hodnotě ohrožuje nejvíc, aby vzácné peníze na studie šly právě na její zacelení. Průhledný model poctivě ukazující širokou nejistotu je pro plátce financovatelnější a důvěryhodnější než vyleštěný, který žádný posuzovatel neotevře.

### Malý podnik

Malý, ale zavedený poskytovatel, praxe nebo dodavatel — specializovaná ambulance, diagnostická firma, distributor prostředků s ustáleným produktem — se s modelováním obvykle nesetkává kvůli získávání kapitálu, ale kvůli skutečné otázce nákupu či úhrady: bude to plátce hradit, vyplatí se pokračovat ve službě, zaplatí se modernizace vybavení sama? Na rozdíl od start-upu má skutečná provozní data — reálné náklady, průchodnost, místní výsledky — ale zřídka vlastního zdravotního ekonoma, takže praktickým rizikem je buď svěřit model dodavateli, jehož produkt se posuzuje, nebo postavit tabulku, která své předpoklady nikdy netestuje. Rozumnou cestou je skromný průhledný model, který se u vstupů, které lze získat místně, opírá o vlastní data z praxe a pro ostatní si vypůjčuje publikované odhady s poctivým ohodnocením, s jednoduchou analýzou citlivosti na dvou až třech parametrech, které odpovědí hýbou. Jeho důvěryhodnost nestojí na důmyslnosti, ale na otevřenosti o původu čísel a schopnosti případ znovu spustit, když se posune cena nebo práh plátce.

### Velká organizace

Velký výrobce, nemocniční skupina nebo pojistitel provozuje modelování jako průmyslovou schopnost: znovupoužitelné platformy modelů, standardní knihovny parametrů a vyhrazené týmy pro zdravotní ekonomiku a výzkum výsledků, které připravují podání pro mnoho jurisdikcí zároveň. Silnou stránkou je přísnost, reprodukovatelnost a schopnost přizpůsobit jeden globální model metodickým pokynům každé země; rizikem je, že měřítko a vlastní zájem dohromady vytvoří důmyslné modely optimalizované k přesvědčování se strukturálními volbami, které tiše zvýhodňují sponzora. Důvěryhodnost velké organizace stojí na řízení, které modeláře odděluje od obchodního tlaku, na předkládání plně spustitelných a průhledných modelů a na tom, že nezávislou replikaci vítá, místo aby jí vzdorovala.

### Veřejná správa

Národní plátce, orgán HTA nebo ministerstvo jsou spíše spotřebiteli a rozhodčími modelů než jejich staviteli a jejich disciplínou je kritický přezkum ve velkém: zveřejněná metodická příručka omezující horizont, perspektivu, diskontování a vykazování nejistoty a schopnost model sponzora znovu spustit a zpochybnit, místo aby přijali titulek. Orgány jako NICE, IQWiG, PBAC, CDA-AMC a ICER existují právě proto, aby tuto disciplínu vynucovaly, a stále častěji stavějí nebo objednávají nezávislé modely ke křížové validaci podání průmyslu. Stát nese i rozhodnutí, která modelování umožňuje, ale samo je učinit nemůže — schválit, zamítnout, nebo schválit s výzkumem — a odpovědnost za náklady obětované příležitosti, které každé ano ukládá pacientům, kteří komisi nikdy nevidí.

## Časté způsoby selhání

- **Stavba modelu, když na otázku už odpovídá studie.** Přidávání předpokladů tam, kde dobré důkazy uvnitř studie rozhodnutí odpovídají, a vnášení zkreslení bez zisku. Náprava: záměrně volte mezi analýzou ze studie a z modelu a modelujte jen mezeru, kterou studie nepokryje.

- **Zkrácení časového horizontu.** Ukončení modelu dřív, než nabíhají pozdní přínosy či náklady, a lichocení intervencím s náklady napřed, jako je prevence. Náprava: horizont veďte, dokud zbývají významné rozdíly — u celoživotních stavů celý život — a zdůvodněte ho proti přirozenému průběhu.

- **Optimistická extrapolace pašovaná jako bodový odhad.** Volba křivky přežití nebo předpokladu o přetrvávání účinku, který výsledku nejvíc lichotí, a jeho prezentace jako základního případu. Náprava: proložte alternativy, otestujte slábnutí účinku a ukažte rozmezí proti vnějším datům.

- **Bodový odhad bez nejistoty.** Jediný poměr naznačující falešnou přesnost. Náprava: vždy proveďte pravděpodobnostní analýzu citlivosti a vedle bodového odhadu vykažte křivku přijatelnosti.

- **Záměna druhů nejistoty.** Skrytí strukturální pochybnosti do širokého rozdělení parametru nebo průměrování přes skutečnou heterogenitu. Náprava: parametrickou nejistotu řešte pravděpodobnostně, strukturální scénáři a heterogenitu podskupinami.

- **Slabé nebo chybějící komparátory.** Prokazování nákladové efektivnosti proti placebu nebo zastaralému standardu, když lékaři volí mezi současnými možnostmi. Náprava: zahrňte všechny relevantní komparátory se skutečnými cenami a dodržováním léčby a buďte upřímní o nepřímých srovnáních.

- **Model jako černá skříňka.** Výsledek, který nelze otevřít, znovu spustit ani reprodukovat, zejména od zainteresované strany. Náprava: před jakýmkoli rozhodnutím žádejte spustitelné modely, úplné tabulky parametrů a písemný popis validace.

- **Vynechání validace.** Důvěra v důmyslně vypadající model bez zjevné, vnitřní, křížové či vnější kontroly. Náprava: validujte na všech úrovních a dokumentujte to; nevalidovaný model berte jako neprokázaný.

## Model zralosti

| Dimenze | Zahájení | Rozvoj | Standardizace | Řízení | Orchestrace |
|---|---|---|---|---|---|
| Volba modelu | Struktura vybrána ze zvyku nebo převzata z dřívějšího projektu | Typ volně přizpůsoben problému | Struktura zdůvodněna vůči rozhodnutí a nemoci, předpoklady vypsány | Struktura zátěžově testována; alternativní struktury porovnány jako scénáře a přezkoumány | Volba struktury řízena vlastní metodikou organizace; koncepční model dohodnut se zúčastněnými před stavbou |
| Analýza nejistoty | Jediný bodový odhad, bez analýzy citlivosti | Jen jednorozměrná deterministická analýza | Pravděpodobnostní analýza citlivosti s vykázanými křivkami přijatelnosti | Parametrická, strukturální a heterogenní nejistota odděleny a každá řešena | Hodnota informace vyčíslena a vstupuje do rozhodnutí o výzkumu a úhradě |
| Důkazy a extrapolace | Vstupy bez zdrojů; použita nejoptimističtější extrapolace | Klíčové vstupy se zdroji; extrapolace zvolena, ale neotestována | Každý parametr ohodnocen až po zdroj; ukázány alternativní extrapolace | Extrapolace ukotvena ve vnějších datech; hnací síly aktivně sledovány a revidovány | Vstupy průběžně aktualizovány z živých dat a syntéz; extrapolace znovu prokládány s přibývajícími důkazy |
| Validace | Žádná, nebo neformální „vypadá to dobře“ | Ad hoc kontrola zjevné validity | Zjevná, vnitřní a křížová validace zdokumentována | Vnější validace proti skutečným výsledkům; předpovědi sledovány v čase | Validace jako trvalá praxe; modely kalibrovány napříč portfoliem proti pozorovaným výsledkům |
| Průhlednost a řízení | Tabulka jako černá skříňka, jeden autor | Model sdílen interně na vyžádání | Spustitelný model, úplná tabulka parametrů, nezávislý přezkum | Plně reprodukovatelný, protivnicky přezkoumaný, střety zájmů přiznány a řízeny | Průhlednost a řízení střetů zakotveny institucionálně; znovupoužitelné auditovatelné platformy sdíleny mezi týmy a partnery |

## Kontrolní seznam

- [ ] Výslovně uveďte, zda je hodnocení založeno na studii, na modelu, nebo na obojím, a proč.
- [ ] Typ modelu (strom, Markovův model, mikrosimulace, diskrétní události) zdůvodněte vůči rozhodovacímu problému a nemoci.
- [ ] Časový horizont nastavte tak dlouhý, aby nepřibývaly žádné další významné rozdíly v nákladech či zdraví, a zdůvodněte ho.
- [ ] Vypište každý strukturální předpoklad, kde je to relevantní i Markovův předpoklad bez paměti, a ty podstatné otestujte.
- [ ] Každý parametr přiřaďte k uvedenému zdroji a ohodnoťte důkazy za hnacími silami výsledku.
- [ ] Zahrňte všechny relevantní komparátory z praxe s realistickými cenami a dodržováním léčby.
- [ ] Ukažte alternativní předpoklady extrapolace a jejich vliv na závěr, ne jen základní případ.
- [ ] Proveďte pravděpodobnostní analýzu citlivosti a vedle bodového odhadu vykažte křivku přijatelnosti nákladové efektivnosti.
- [ ] Oddělte parametrickou, strukturální a heterogenní nejistotu a každou řešte přiměřeně.
- [ ] Model validujte (zjevně, vnitřně, křížově a kde to jde i vnějškově) a validaci zapište.
- [ ] Zajistěte, aby byl model průhledný a reprodukovatelný natolik, aby ho nezávislý posuzovatel mohl znovu postavit.
- [ ] Kde je nejistota široká a rozhodnutí velké, proveďte analýzu hodnoty informace, abyste zvážili zadání dalšího výzkumu.

## Klíčové zdroje

- Andrew Briggs, Mark Sculpher & Karl Claxton, *Decision Modelling for Health Economic Evaluation* (Oxford University Press) — standardní rámec rozhodovacího analytického modelování v ekonomice zdraví.
- Alastair Gray, Philip Clarke, Jane Wolstenholme & Sarah Wordsworth, *Applied Methods of Cost-Effectiveness Analysis in Health Care* (Oxford University Press) — aplikovaná stavba modelů a metody nákladové efektivnosti.
- Henry Glick, Jalpa Doshi, Seema Sonnad & Daniel Polsky, *Economic Evaluation in Clinical Trials* (Oxford University Press) — hodnocení založené na studiích a volba mezi analýzou uvnitř studie a z modelu.
- Zprávy pracovní skupiny ISPOR–SMDM o správné praxi modelování — pokyny ke konceptualizaci modelů, rozhodovacím stromům, Markovovým modelům, mikrosimulaci, simulaci diskrétních událostí a průhlednosti a validaci modelů.
- Příručka NICE pro hodnocení zdravotnických technologií (PMG36) — metodické požadavky na modely předkládané národnímu orgánu HTA — https://www.nice.org.uk/process/pmg36
- Economics Network, *Health Economics for Teachers* — modul o modelování — https://economicsnetwork.ac.uk/health/teachers

## Reference

1. Decision analysis — Wikipedia — https://en.wikipedia.org/wiki/Decision_analysis
2. Decision tree — Wikipedia — https://en.wikipedia.org/wiki/Decision_tree
3. Markov chain — Wikipedia — https://en.wikipedia.org/wiki/Markov_chain
4. Microsimulation — Wikipedia — https://en.wikipedia.org/wiki/Microsimulation
5. Discrete-event simulation — Wikipedia — https://en.wikipedia.org/wiki/Discrete-event_simulation
6. Sensitivity analysis — Wikipedia — https://en.wikipedia.org/wiki/Sensitivity_analysis
7. Monte Carlo method — Wikipedia — https://en.wikipedia.org/wiki/Monte_Carlo_method
8. Value of information — Wikipedia — https://en.wikipedia.org/wiki/Value_of_information
9. Statistical model validation — Wikipedia — https://en.wikipedia.org/wiki/Statistical_model_validation
10. Health technology assessment — Wikipedia — https://en.wikipedia.org/wiki/Health_technology_assessment
11. Randomized controlled trial — Wikipedia — https://en.wikipedia.org/wiki/Randomized_controlled_trial
12. Andrew Briggs, Mark Sculpher & Karl Claxton, *Decision Modelling for Health Economic Evaluation* — Oxford University Press, 2006.
13. Alastair Gray, Philip Clarke, Jane Wolstenholme & Sarah Wordsworth, *Applied Methods of Cost-Effectiveness Analysis in Health Care* — Oxford University Press, 2011.
14. NICE health technology evaluations manual (PMG36) — National Institute for Health and Care Excellence — https://www.nice.org.uk/process/pmg36
15. Economics Network — Health Economics for Teachers — https://economicsnetwork.ac.uk/health/teachers
