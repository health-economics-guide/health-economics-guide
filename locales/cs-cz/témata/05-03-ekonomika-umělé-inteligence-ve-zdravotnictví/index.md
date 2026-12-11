# Téma 5.3 — Ekonomika umělé inteligence ve zdravotnictví

**Umělá inteligence mění, čím je zdravotnická technologie — produktem, který se učí, chátrá a může potichu přerozdělovat péči — takže dobře ji hodnotit znamená ocenit nejen její přesnost, ale i údržbu, účinek na pracovní sílu a spravedlnost, kterou dává nebo bere.**

## Proč na tom v ekonomice zdraví záleží

Umělá inteligence (AI) se v zdravotních systémech po celém světě přesunula od ukázek k nasazování a peníze ji nyní následují: plátci, ministerstva a skupiny poskytovatelů jsou žádáni o nákup diagnostických algoritmů, triážních nástrojů a systémů na podporu rozhodování s příslibem, že sníží náklady nebo zlepší výsledky. Slib je často skutečný, ale důkazy, které ho podpírají, bývají tenčí než u léku či prostředku a ekonomika se chová jinak. Zaneprázdněný ředitel, který uplatní reflexy standardního nákupu — pevná cena, pevný výkon, jednorázové posouzení — ocení tyto technologie chybně způsoby, které vyplavou až později jako účty za údržbu, pracovněprávní spory nebo skandál se spravedlností.

Sázky jsou obyčejné sázky ekonomiky zdraví, jen vyostřené. Veřejné peníze se utrácejí za nástroje, jejichž přínos závisí na tom, jak je lékaři skutečně používají, ne na tom, jak si vedou ve zveřejněné studii. Bezpečnost závisí na výkonu, který se může potichu zhoršovat, jak se mění populace a praxe. A spravedlnost je vystavena nově a specificky: algoritmus natrénovaný na jedné populaci může soustavně hůře sloužit jiné a z nákupního rozhodnutí udělat distribuční. Kolem poloviny 20. let tohoto století začali regulátoři jako americký Úřad pro kontrolu potravin a léčiv (FDA) a Evropská unie budovat pro tyto produkty rámce, ale praxe úhrad a hodnocení za technologií zaostává, takže rozhodovatelé improvizují.

Toto téma je o té mezeře. Znovu neučí ekonomické hodnocení — aparát nákladové efektivnosti žije v Tématu 2.1 — Ekonomické hodnocení a modelování nejistoty v Tématu 2.2 — Modelování — ani znovu neprochází obecné digitální nástroje jako aplikace a telezdraví, které patří Tématu 5.2 — Ekonomika digitálního zdraví. Vlastní ekonomiku specifickou pro AI: hodnocení nástrojů, které se učí, oceňování nahrazování či posilování klinické práce a braní algoritmického zkreslení jako nákladu, který dopadá na skutečné lidi (samotné pojmy spravedlnosti jsou v Tématu 3.4 — Spravedlnost).

## Základní pojmy

[Umělá inteligence ve zdravotnictví](https://en.wikipedia.org/wiki/Artificial_intelligence_in_healthcare) označuje používání výpočetních systémů — nejvýznamněji těch postavených pomocí [strojového učení](https://en.wikipedia.org/wiki/Machine_learning), kde se modely trénují na datech, místo aby byly výslovně naprogramovány — k úkolům, které by jinak vyžadovaly klinický úsudek. Ekonomicky nejdůležitější jsou dvě rodiny: AI **diagnostika** (algoritmus, který čte snímek, preparát či signál a vrací nález) a [systém na podporu klinického rozhodování](https://en.wikipedia.org/wiki/Clinical_decision_support_system) (nástroj, který lidskému rozhodovateli doporučuje, řadí či upozorňuje). Obojí se obvykle reguluje jako [zdravotnický software](https://en.wikipedia.org/wiki/Medical_software) — software určený k léčebnému účelu — který FDA a další nazývají „software jako zdravotnický prostředek“.

Prvním pojmem, který přetváří ekonomiku, je, že produkt AI často není pevný. Konvenční prostředek funguje v den vyřazení stejně jako v den instalace; učící se model se může měnit, buď protože ho dodavatel přetrénuje, nebo protože se posune svět kolem. [Posun konceptu](https://en.wikipedia.org/wiki/Concept_drift) — a příbuzný problém posunu dat, kdy se populace, kterou model potkává v provozu, odchýlí od té, na níž byl natrénován — znamená, že výkon se může potichu zhoršovat. Technologie, kterou je třeba sledovat, znovu ověřovat a pravidelně přetrénovávat, nese proud průběžných nákladů a rizik, které jednorázové posouzení mine.

Druhým pojmem je ekonomika práce [automatizace](https://en.wikipedia.org/wiki/Automation). AI může klinickou práci **nahrazovat** (převzít úkol, který dělal člověk), nebo ji **posilovat** (učinit člověka rychlejším či lepším). Rozdíl je ekonomický, ne řečnický: nahrazování slibuje úspory pracovní síly, ale soustřeďuje je, přerozděluje práci a může profesi [dekvalifikovat](https://en.wikipedia.org/wiki/Deskilling); posilování slibuje zisky kvality či průchodnosti, ale často náklady přidává, místo aby je odstraňovalo. Co skutečně kupujete, určuje, odkud pochází hodnota — a zda investiční argument stojí na úsporách v penězích, které se nikdy nemusejí dostavit, pokud se uvolněný čas prostě znovu zaplní.

Třetím pojmem je [automatizační zkreslení](https://en.wikipedia.org/wiki/Automation_bias): lidský sklon přeceňovat výstup stroje a přijmout chybné doporučení, protože přišlo z počítače. Pro hodnocení je to důležité, protože reálná účinnost nástroje na podporu rozhodování závisí na týmu člověk–stroj, ne na algoritmu samotném. Nástroj přesný v izolaci, který vyvolává automatizační zkreslení nebo je ignorován kvůli únavě z upozornění, modelovaný přínos nedodá.

Čtvrtým pojmem je [algoritmické zkreslení](https://en.wikipedia.org/wiki/Algorithmic_bias) jako **náklad spravedlnosti**. Když si model u podskupiny vede hůře — protože byla v trénovacích datech nedostatečně zastoupena nebo protože jako cílová proměnná posloužil zkreslený zástupný ukazatel — může té skupině soustavně upírat přínos, který ostatní dostávají, nebo ji vystavovat újmě. Ekonomicky jde o distribuční ztrátu, kterou titulní číslo průměrné účinnosti zcela skrývá; nástroj může být v průměru nákladově efektivní a přitom nejhůře postavené zhoršovat. Pojmenovat a změřit tuto ztrátu je jádrem poctivého hodnocení AI (měřicí aparát spravedlnosti je v Tématu 3.4 — Spravedlnost).

Hodnotícím rámcem zůstává [hodnocení zdravotnických technologií](https://en.wikipedia.org/wiki/Health_technology_assessment) (HTA) — systematické posouzení nákladů, přínosů a širších důsledků technologie — ale AI ho napíná. Instituce jako anglický Národní institut pro zdraví a kvalitu péče (NICE), německý IQWiG a kanadská CDA-AMC přizpůsobují své metody technologiím, které se aktualizují, a [nařízení EU o umělé inteligenci](https://en.wikipedia.org/wiki/Artificial_Intelligence_Act) (přijaté 2024) řadí mnoho zdravotnických systémů AI mezi vysoce rizikové, čímž přidává vrstvu nákladů na soulad, kterou musí investiční argument nést.

## Osvědčené postupy

1. **Nejdřív rozhodněte, zda kupujete nahrazování, nebo posilování, protože hodnota přichází z různých míst.** Argument nahrazování stojí na úsporách v penězích — méně hodin hodnotitelů, zrušené ordinační bloky, přeřazený personál — které se počítají jen tehdy, je-li uvolněná kapacita skutečně odstraněna či znovu využita, ne tiše vstřebána. Argument posilování stojí na lepších výsledcích či vyšší průchodnosti, obvykle za přidané náklady. Řekněte, co tvrdíte, a investiční argument držte na důkazech podporujících právě toto tvrzení, ne na směsi obou.

2. **Vyčíslete celý životní cyklus, ne licenci.** Nákupní cena zdravotnického algoritmu bývá nejmenším řádkem. Přidejte integraci s klinickými systémy, školení lékařů, lidský dohled, který nyní pracovní postup vyžaduje, průběžné sledování výkonu, pravidelné opětovné ověřování a přetrénování, vyšetřování incidentů a zátěž souladu s režimy, jako je nařízení EU o AI. Nástroj, který vypadá levně proti platu radiologa, může vypadat draze, jakmile je na stránce jeho skutečný celkový náklad vlastnictví.

3. **Hodnoťte tým člověk–stroj, ne algoritmus.** Samostatná senzitivita a specificita modelu jsou vstupy, ne odpověď. Skutečnou hodnotu určuje, jak lékaři s jeho výstupy zacházejí — zda mu příliš důvěřují (automatizační zkreslení), ignorují ho (únava z upozornění), nebo ho používají dobře. Trvejte na důkazech ze zamýšleného pracovního postupu a pracovní síly a působivou přesnost in silico, nikdy netestovanou v provozu, berte jako neprokázané tvrzení.

4. **Algoritmické zkreslení berte jako měřitelný náklad, ne jako poznámku o souladu.** Vyžadujte, aby výkon byl vykazován po skupinách, které vaše populace skutečně obsahuje — věk, pohlaví, etnicita, odstín pleti, komorbidita, jazyk, socioekonomické postavení — nejen úhrnem. Nástroj, který zvedá průměrné výsledky a přitom rozevírá mezeru mezi skupinami, má náklad spravedlnosti, který patří do posouzení; zviditelněte ho a zvažte, protože průměr, který skrývá poškozenou podskupinu, veřejné službě nestačí (viz Téma 3.4 — Spravedlnost).

5. **Oceňte údržbu učící se technologie a smluvně ji zajistěte.** Protože se výkon může posouvat, rozpočtujte průběžné sledování a opětovné ověřování jako provozní náklad od prvního dne a povinnosti údržby zapište do smlouvy. Před nákupem stanovte, kdo odpovídá, když model chátrá, jak často bude znovu ověřován a co spustí stažení — aby na otázku „kdo hlídá model“ odpovídal návrh, ne zjištění po incidentu.

6. **U modelů, které se aktualizují, trvejte na plánu řízení změn.** Technologie, která se po nákupu mění, boří předpoklad, že posouzení je jednorázová událost. Dávejte přednost uspořádáním, kde je rozsah budoucích změn předem vymezen a řízen — to je přístup za „plánem předem určeného řízení změn“ FDA pro adaptivní software — abyste věděli, co smí dodavatel změnit bez nového schválení a co by vyžadovalo čerstvé hodnocení. Koupit neomezené právo měnit model znamená koupit neoceněné riziko.

7. **Žádejte skutečný komparátor a pozor na skok od přesnosti k výsledku.** Relevantní otázkou zřídka je „je AI přesná?“, ale „překonává současnou praxi ve výsledcích a nákladech?“ — a vyšší diagnostická přesnost se sama neproměňuje v lepší zdraví či nižší výdaje. Víc nálezů může znamenat víc následné péče, víc naddiagnostiky a víc nákladů bez přínosu. Vyžadujte důkazy spojující nástroj s navazujícími výsledky a čistým užitím zdrojů proti skutečnému standardu péče, ne proti slaměnému panákovi (standardy kauzální inference jsou v Tématu 2.3 — Zdravotnická ekonometrie).

8. **Přísnost posouzení přizpůsobte sázkám a vratnosti rozhodnutí.** Nízkorizikový posilující nástroj, který může lékař levně přehlasovat, si zaslouží lehčí hodnocení než autonomní diagnostika určující, kdo bude znovu pozván. Důkazy, které požadujete — i sledování, k němuž se zavážete — odstupňujte podle důsledků chyby nástroje a obtížnosti ji napravit, místo uplatnění jedné šablony na vše (to je disciplína stanovování priorit; viz Téma 3.3 — Přidělování).

9. **Kontrafaktuální pracovní sílu modelujte poctivě.** Závisí-li argument na úsporách personálu, buďte výslovní, co by ten personál jinak dělal a zda je úspora skutečná. V systému s nedostatkem pracovníků se „uvolněný“ čas lékařů obvykle vstřebá neuspokojenou poptávkou, takže přínosem je víc poskytnuté péče, ne ušetřené peníze — skutečný zisk, ale jiný, který mění, kdo ve vaší organizaci má investiční argument schvalovat.

10. **Důkazy lokalizujte, než jim uvěříte.** Model ověřený v jedné zemi, u jednoho plátce či skladby pacientů si ve vaší může vést jinak, protože populace, prevalence nemoci, zobrazovací technika či kódovací praxe se liší. Před nasazením vyžadujte ověření na datech reprezentativních pro vaši populaci a titulní čísla dodavatele odjinud berte jako hypotézu k místnímu testování, ne jako výsledek k zápočtu.

11. **Odchod plánujte už při vstupu.** Učící se nástroje selhávají, posouvají se, ztrácejí regulační postavení nebo je nahradí jiné a klinické služby přitom musejí běžet dál. Před nasazením ověřte, že personál si zachovává dovednosti a kapacitu pracovat bez nástroje, že data a postupy nejsou s jedním dodavatelem tak propletené, aby byl odchod nedostupný, a že stažení samo neublíží pacientům — dekvalifikace je pomalý náklad, který se ukáže až při pokusu přestat.

12. **Hodnocení AI ponechte uvnitř stávajícího HTA a správy, rozšířené — ne v samostatném rychlém pruhu.** Tlak brát AI jako zvláštní se může stát omluvou k obejití kontroly, které podléhá každá jiná zdravotnická technologie. Tato rozhodnutí veďte stejnou správou ekonomického hodnocení, bezpečnosti a spravedlnosti, jakou používáte jinde, a přidejte otázky specifické pro AI — posun, zkreslení a lidský faktor — místo abyste disciplínu nahradili nadšením dodavatele.

## Otázky k diskusi s týmem

1. **Kupujeme tento nástroj, aby klinickou práci nahradil, nebo aby ji zlepšil — a odpovídá tomu poctivě náš investiční argument?**
   Tato otázka vynucuje volbu, kterou většina investičních argumentů rozmazává, tvrdí-li úspory pracovní síly i zisky kvality současně a neprokazuje ani jedno. Je-li tvrzením nahrazování, tlačte na to, zda je úspora v penězích: skutečně se zruší místa, nebo uvolněný čas pohltí čekací listina, takže skutečným přínosem je „víc péče“, ne „méně nákladů“? Je-li tvrzením posilování, tlačte na to, zda přidaná kvalita ospravedlňuje přidaný náklad, protože posilování téměř vždy výdaje přidává. Poctivá odpověď jmenuje jeden primární zdroj hodnoty, uvede, kdo v organizaci odpovídá za jeho realizaci, a přizná, které úspory jsou spekulativní. Tým, který neumí jasně říct, co kupuje, není připraven kupovat.

2. **Komu by tento algoritmus mohl sloužit hůře a všimli bychom si toho dřív, než způsobí újmu?**
   Algoritmické zkreslení je v titulním výsledku zřídka vidět; skrývá se v průměru, který vypadá dobře. Ptejte se, které skupiny vaší populace byly v trénovacích datech slabě či vůbec zastoupeny, zda je cílová proměnná, kterou se model učil, férovým zástupcem, nebo zkresleným, a zda máte data rozpadlá dost jemně, abyste zachytili mezeru podle etnicity, pohlaví, odstínu pleti, jazyka či deprivace. Napětí je v tom, že sběr a sledování výkonu po podskupinách stojí peníze a úsilí, které nasazení pod tlakem bude chtít vynechat. Poctivá odpověď uvede podskupiny, které budete sledovat, práh, při němž mezera spouští jednání, a upřímně přizná skupiny, které dnes nevidíte — protože újmu na spravedlnosti, kterou neumíte změřit, objevíte až ze stížností.

3. **Jaký je náš plán pro den, kdy tento model zchátrá, změní se, nebo bude nutné ho vypnout?**
   Na rozdíl od konvenčního prostředku se učící se technologie může tiše posouvat, dodavatel ji může přetrénovat, může ztratit regulační postavení nebo prostě selhat — a služba musí pokračovat. Proberte, kdo odpovídá za sledování výkonu v provozu, jak často se model znovu ověřuje a jaký pozorovatelný spouštěč by vás přiměl ho stáhnout. Prověřte, zda by vaši lékaři po dvou letech spoléhání ještě uměli pracovat bez něj a zda vaše data a postupy nejsou s jedním dodavatelem tak propletené, že odchod je nedostupný. Poctivou odpovědí je jmenovaný vlastník, rytmus sledování, spouštěč stažení a zachovaná záložní schopnost — ne naděje, že dodavatel vše udrží v chodu.

4. **Vyčíslili jsme celý životní cyklus nástroje, nebo jen jeho nákupní cenu?**
   Licence je obvykle nejmenší řádek rozpočtu zdravotnické AI, a přitom je to číslo, které dominuje investičnímu argumentu, jenž doputuje ke správní radě. Nechte tým pojmenovat každý navazující náklad, který nástroj vytváří: integraci s klinickými systémy, školení personálu, stálý lidský dohled, který nyní postup vyžaduje, průběžné sledování výkonu, pravidelné ověřování a přetrénování, vyšetřování incidentů a zátěž souladu s režimy, jako je nařízení EU o AI. Napětí je v tom, že mnoho z těchto nákladů se opakuje a je rozptýlených, takže dopadnou na provozní rozpočty, s nimiž se nikdo neradil, kdežto úspora se zapíše centrálně a předem. Poctivá odpověď postaví celkový náklad vlastnictví za realistickou životnost nástroje proti přínosu, jmenuje, které rozpočty nesou každý opakující se řádek, a odolá instinktu dodavatele porovnávat licenční poplatek s platem lékaře, jako by se nic jiného nezměnilo.

5. **Kupujeme algoritmus, nebo způsob, jakým ho naši lékaři skutečně budou používat?**
   Samostatná senzitivita a specificita modelu popisují nástroj na laboratorním stole, ne tým člověk–stroj, který péči dodá, a v mezeře mezi nimi potichu mizí modelované přínosy. Proberte, zda vaši lékaři spíš budou výstupu příliš věřit (automatizační zkreslení), ignorovat ho v záplavě upozornění (únava z upozornění), nebo ho rozumně začlení do úsudku — a co ve vašem postupu, školení a kultuře tlačí ke které možnosti. Nepohodlné je, že tentýž algoritmus může v jedné službě pomáhat a v jiné škodit čistě podle toho, jak se kolem něj lidé chovají, takže důkazy z cizího nasazení jsou hypotézou o vašem, ne výsledkem. Poctivá odpověď trvá na důkazech ze zamýšleného postupu a pracovní síly, práci na lidském faktoru a řízení změny plánuje jako součást nákupu a působivou přesnost in silico, nikdy netestovanou v provozu, bere jako neprokázané tvrzení.

6. **Překonává tento nástroj skutečně současnou praxi ve výsledcích a nákladech proti skutečnému komparátoru?**
   Svůdná otázka zní „je AI přesná?“; otázka relevantní pro rozhodnutí zní „dělá to v podstatných věcech lépe než to, co děláme teď, po započtení všeho?“ Prověřte, zda je srovnání proti vašemu skutečnému standardu péče, nebo proti oslabenému panákovi a zda se ukázalo, že vyšší diagnostická přesnost se promítá do lepšího zdraví, a ne jen do víc nálezů, následné péče, naddiagnostiky a nákladů. Napětí je v tom, že přesnost se snadno ukazuje a levně prodává, kdežto důkazy o navazujících výsledcích a čistých zdrojích jsou pomalé, drahé a často chybí — takže tlak je přijmout první jako zástupce druhých. Poctivá odpověď jmenuje skutečný komparátor, požaduje důkazy spojující nástroj s navazujícími výsledky a čistým užitím zdrojů a je ochotna říct „zatím neprokázáno“, když řetězec od přesnosti k přínosu nebyl doložen (standardy kauzální inference jsou v Tématu 2.3 — Zdravotnická ekonometrie).

## V praxi: příklad z ekonomiky zdraví

Smyšlený regionální úřad jediného plátce Prairie Health Authority v západní Kanadě zvažuje systém AI pro screening [diabetické retinopatie](https://en.wikipedia.org/wiki/Diabetic_retinopathy) — hlavní příčiny odvratitelné slepoty u lidí s cukrovkou. Dnes čte fotografie sítnice z komunitních ambulancí malá skupina oftalmologů a vyškolených hodnotitelů a region nestíhá: venkovské a zejména domorodé komunity čekají dlouho a někteří pacienti se ztratí ze sledování dřív, než se jejich snímky vůbec přečtou. Dodavatel nabízí algoritmus, který snímky čte automaticky a člověku předává jen pozitivní či nehodnotitelné případy. Titulní nabídkou je úspora pracovní síly a rychlejší výsledky.

Zdravotní ekonomové úřadu začnou určením, co se vlastně kupuje. Dodavatel to rámuje jako nahrazování — algoritmus nahradí čas hodnotitelů — ale v systému se zaostávajícím screeningem uvolněnou kapacitu hodnotitelů pohltí nevyšetřený zůstatek, nikoli peníze. Skutečným přínosem, uzavřou, je posílení kapacity: víc vyšetřených lidí dřív, zvlášť v nedostatečně obsloužených komunitách, s věrohodným snížením odvratitelné slepoty dál po proudu. Toto přerámování mění celý argument. Úsporou není řádek v mzdovém rozpočtu; je to zisk zdraví a spravedlnosti a musí se tak ocenit aparátem nákladu na rok života upravený o kvalitu z Tématu 2.1 — Ekonomické hodnocení, ne prostým odečtením personálu.

Pak přímo prozkoumají rozměr spravedlnosti. Model byl natrénován převážně na snímcích sítnice z městských populací jiné země; zveřejněná přesnost je úhrnem silná, ale nebyla testována na domorodých a venkovských pacientech úřadu, jejichž prevalence cukrovky je vysoká a snímky se často pořizují staršími kamerami při proměnlivém světle. Tým odmítne přijmout titulní čísla dodavatele jako přenositelná. Zadá místní ověření na reprezentativním vzorku a vyžaduje, aby se výkon vykazoval po komunitách, typu kamery a kvalitě obrazu — protože nástroj, který si vede hůře právě tam, kde je potřeba největší, by proměnil screeningový program určený ke snížení nerovnosti v program, který ji rozevírá, a náklad algoritmického zkreslení by v újmě i reputaci zastínil licenční poplatek.

Celoživotní nákladování finančního ředitele překvapí. Kromě licence musí argument nést integraci se zobrazovacími systémy, školení personálu ambulancí, stálé zajištění lidského přečtení nehodnotitelných snímků a — klíčově — průběžné sledování posunu konceptu, jak se v letech mění kamery, populace a léčba cukrovky. Tým zapíše povinnosti údržby a opětovného ověřování do smlouvy, stanoví předem určený rozsah aktualizací modelu a jmenuje odpovědného klinického vlastníka výkonu v provozu. Trvá i na záložní cestě: zachovává se dost lidské hodnotitelské kapacity, aby stažení nástroje službu neoslepilo.

Úřad schválí postupné nasazení: nejprve místní ověření, pak sledované zavádění od komunit s největší potřebou s přehledy výkonu po podskupinách přezkoumávanými čtvrtletně a předem dohodnutou spodní hranicí přesnosti, jejíž podkročení spouští vyšetřování nebo stažení. Ekonomika je posouzena jako příznivá — nástroj rozšiřuje vzácnou specializovanou kapacitu k lidem, kteří dosud unikali — ale posouzení jasně říká, že hodnota závisí na sledování a pojistkách spravedlnosti, ne na algoritmu samotném. Poučení, které si správní rada bere, zní, že nákup AI je trvalý závazek, ne jednorázová koupě, a že otázka spravedlnosti nebyla poznámkou pod čarou, ale středem argumentu.

## Čtyři sektorové pohledy

### Startup

Start-up ve zdravotní AI typicky má silné důkazy o přesnosti algoritmu a slabé o ekonomické hodnotě či reálném účinku a jeho přežití závisí na úhradové cestě, která možná ještě neexistuje. Pokušením je prodávat přesnost, jako by šlo o výsledek, a podcenit údržbu, sledování a práci na spravedlnosti, které kupci nakonec budou požadovat. Zakladatelé, kteří od začátku navrhují pro hodnotitelnost — předem stanoví výkon po podskupinách, zabudují sledování a ověřují na reprezentativních populacích — staví něco, co plátce skutečně může koupit. Důvěryhodnou nabídkou není nejlepší plocha pod křivkou na benchmarku; je to obhajitelné tvrzení o výsledcích, nákladech a tom, kdo má prospěch, ověřené v reálném pracovním postupu.

### Malý podnik

Zavedený malý poskytovatel — radiologická praxe, jedna ambulance, specializovaná laboratoř nebo dodavatel specializovaného softwaru — kupuje AI jako uvážlivé obchodní rozhodnutí, ne sázku na přežití, a jeho omezení je opačné než u start-upu: omezená kapacita učící se nástroj hodnotit, integrovat a sledovat, ne omezený produkt. Takový kupec zřídka má tým datové vědy pro místní ověření nebo správní funkci hlídající posun, takže je neobvykle vystaven titulním číslům dodavatele a opakujícím se nákladům — dohledu, ověřování, souladu — které přežijí prodej. Rozumným postojem je opírat se o sdílené či vnější ujištění tam, kde existuje — hodnocení profesní organizace, verdikt národního HTA, ujednání o skupinovém nákupu — místo pokusu o kontrolu, na kterou sám nemá zdroje. Jeho osobitým rizikem je tiché uzamčení a dekvalifikace: malá praxe, která přetvoří postup kolem jednoho nástroje, může zjistit, že odejít či pracovat bez něj už si nemůže dovolit, takže zachovat záložní cestu a přečíst podmínky odchodu ve smlouvě tu záleží víc než cena licence.

### Velká organizace

Velká nemocniční skupina či pojistitel kupuje AI jako portfolio a žije s provozní realitou, kterou dodavatelé přeskakují: integrací, přijetím lékaři, únavou z upozornění, sledováním ve velkém a rizikem dekvalifikace ze spoléhání na nástroje na mnoha pracovištích. V tomto měřítku je otázka nahrazování versus posilování otázkou strategie pracovní síly s důsledky pro pracovněprávní vztahy a zpackané „úsporné“ nasazení může na sporech a předělávkách stát víc, než kdy ušetřilo. Ve velkých organizacích se algoritmické zkreslení stává systémovým závazkem, ne jediným případem, takže ty zralé budují stálou správu — registry modelů, přehledy výkonu, harmonogramy ověřování — a dohled nad AI berou jako trvalou funkci, ne projekt.

### Veřejná správa

Ministerstvo či národní plátce stanoví pravidla, podle nichž hrají všichni, prostřednictvím regulace, metod HTA a návrhu úhrad a nese selhání, která trh neocení — zkreslení dopadající na chráněné skupiny, posun poškozující bezpečnost a důsledky automatizace pro pracovní sílu v celém systému. Jeho páky jsou nejširší: klasifikace zdravotnické AI podle rizika (jak to dělá nařízení EU o AI), vyžadování reprezentativního ověření a sledování po uvedení na trh a rozhodnutí, zda a jak učící se technologie platit. Jeho disciplína musí být také nejširší, protože rychlý pruh, který AI pustí na tvrzení dodavatele o přesnosti, nebo pravidlo úhrad platící za objem algoritmických čtení rozšíří chybu k všem poskytovatelům naráz. Osobitým úkolem státu je učinit hodnocení, spravedlnost a sledování výchozími podmínkami vstupu, ne volitelnými doplňky (politický aparát je v Tématu 3.2 — Zdravotní politika).

## Časté způsoby selhání

- **Prodej přesnosti jako výsledku.** Braní vysoké diagnostické přesnosti jako důkazu zdravotního či nákladového přínosu. Náprava: vyžadujte důkazy spojující nástroj s navazujícími výsledky a čistým užitím zdrojů proti skutečné současné praxi.

- **Zápis úspor, které se nikdy neproměňují v peníze.** Tvrzení úspor pracovní síly, které tiše pohltí neuspokojená poptávka. Náprava: řekněte, zda se místa skutečně zruší; využije-li se uvolněný čas znovu, oceňte argument jako víc poskytnuté péče, ne ušetřené peníze.

- **Přehlížení člověka ve smyčce.** Hodnocení jen algoritmu a minutí automatizačního zkreslení a únavy z upozornění. Náprava: hodnoťte tým člověk–stroj v zamýšleném postupu a pracovní síle.

- **Rozmělnění újmy na spravedlnosti v průměru.** Vykazování jen úhrnného výkonu a minutí podskupiny, které nástroj slouží hůře. Náprava: vyžadujte a sledujte výkon po skupinách, které vaše populace obsahuje, s prahem jednání.

- **Jednorázové posouzení učícího se nástroje.** Braní adaptivního modelu jako pevného prostředku a nikdy neověřovat znovu. Náprava: rozpočtujte a smluvně zajistěte průběžné sledování, opětovné ověřování a plán řízení změn.

- **Uzamčení a dekvalifikace z nedbalosti.** Taková závislost na jednom nástroji a dodavateli, že stažení je nemožné a personál už bez něj neumí pracovat. Náprava: zachovejte záložní schopnost a odchod plánujte při vstupu.

- **Zvláštní rychlý pruh pro AI.** Obcházení běžné kontroly HTA, bezpečnosti a spravedlnosti, protože technologie je vzrušující. Náprava: AI veďte stávající správou rozšířenou o otázky posunu, zkreslení a lidského faktoru.

## Model zralosti

| Dimenze | Zahájení | Rozvoj | Standardizace | Řízení | Orchestrace |
|---|---|---|---|---|---|
| Argument hodnoty | Koupeno na přesnost algoritmu a tvrzení dodavatele | Nahrazování vs. posilování pojmenováno; sbírána některá data o nákladech | Celoživotní náklad a skutečný komparátor standardně posuzovány přes HTA | Hodnota sledována v provozu proti výsledkům a čistým nákladům, s jednáním při odchylkách | Hodnota průběžně znovu testována a vyvažována v portfoliu, s disinvesticí z nástrojů, které se přestaly vyplácet |
| Spravedlnost | Vidět jen úhrnný výkon; zkreslení neprozkoumáno | Riziko podskupin uznáno; ad hoc kontroly | Před nasazením vyžadováno reprezentativní ověření a vykazování po podskupinách | Výkon po podskupinách sledován živě s prahy jednání a zveřejňován | Výsledky spravedlnosti řízeny napříč nástroji a komunitami, s vracením do nákupu a návrhu |
| Údržba učícího se nástroje | Posouzeno jednou a zapomenuto; posun nesledován | Sledování probíráno, ale bez zdrojů | Sledování, ověřování a řízení změn rozpočtováno a smluvně zajištěno | Automatická detekce posunu, předem určené aktualizace a spouštěče stažení v platnosti | Údržba orchestrována napříč celým majetkem a dodavateli se sdíleným sledováním a koordinovanými cykly ověřování |
| Pracovní síla | Úspory práce předpokládány; personál nekonzultován | Účinky nahrazování zmapovány; plánováno školení | Modelována kontrafaktuální pracovní síla; řešena dekvalifikace a záložní cesta | Posilování navrženo s personálem; zisky kapacity a dovednosti aktivně řízeny | Strategie pracovní síly a AI plánovány společně napříč službami, s dovednostmi a rolemi rozvíjenými záměrně v čase |
| Správa | Žádný dohled specifický pro AI | Schvalování případ od případu | AI začleněna do stálé správy HTA, bezpečnosti a spravedlnosti | Registr modelů a trvalá dohledová funkce s průběžným auditem | Správa rozšířena na partnery a dodavatelský řetězec, utvářející standardy a odpovědnost za hranicí organizace |

## Kontrolní seznam

- [ ] Výslovně uveďte, zda nástroj klinickou práci nahrazuje, nebo posiluje, a investiční argument tomu přizpůsobte.
- [ ] Vyčíslete celý životní cyklus — integraci, školení, dohled, sledování, opětovné ověřování, přetrénování a soulad — ne jen licenci.
- [ ] Vyžadujte důkazy ze zamýšleného postupu člověk–stroj, ne samostatnou přesnost algoritmu.
- [ ] Vyžadujte vykazování výkonu po podskupinách vaší populace s prahem jednání pro každou mezeru ve spravedlnosti.
- [ ] Model před nasazením ověřte na datech reprezentativních pro vaši populaci.
- [ ] Potvrďte skutečný komparátor a důkaz, že přesnost se promítá do výsledků a čistého užití zdrojů.
- [ ] Rozpočtujte a smluvně zajistěte průběžné sledování, opětovné ověřování a předem určený plán řízení změn.
- [ ] Jmenujte odpovědného vlastníka výkonu v provozu a spouštěč vyšetřování nebo stažení.
- [ ] Kontrafaktuální pracovní sílu modelujte poctivě, včetně toho, zda jsou úspory v penězích, nebo se vstřebají.
- [ ] Zachovejte záložní schopnost a plánujte odchod, abyste se chránili před dekvalifikací a uzamčením u dodavatele.
- [ ] Rozhodnutí veďte stávající správou HTA, bezpečnosti a spravedlnosti rozšířenou o otázky specifické pro AI.

## Klíčové zdroje

- WHO, *Ethics and Governance of Artificial Intelligence for Health* — pokyny Světové zdravotnické organizace k AI ve zdravotnictví včetně zásad spravedlnosti a správy.
- Americký Úřad pro kontrolu potravin a léčiv (FDA) — pokyny k softwaru jako zdravotnickému prostředku (SaMD) a k plánům předem určeného řízení změn pro adaptivní prostředky s AI/ML.
- Evropská unie — nařízení o umělé inteligenci (2024), které řadí mnoho zdravotnických systémů AI mezi vysoce rizikové.
- NICE — Evidence Standards Framework pro digitální zdravotnické technologie a vyvíjející se metody hodnocení AI a technologií založených na datech (stav k polovině 20. let).
- OECD — *Health at a Glance* a práce OECD o AI ve zdravotních systémech pro mezinárodní kontext.
- ISPOR — pokyny dobré praxe k ekonomickému hodnocení zdravotnických technologií uplatněné na péči s AI.

## Reference

1. Artificial intelligence in healthcare — Wikipedia — https://en.wikipedia.org/wiki/Artificial_intelligence_in_healthcare
2. Machine learning — Wikipedia — https://en.wikipedia.org/wiki/Machine_learning
3. Clinical decision support system — Wikipedia — https://en.wikipedia.org/wiki/Clinical_decision_support_system
4. Medical software — Wikipedia — https://en.wikipedia.org/wiki/Medical_software
5. Concept drift — Wikipedia — https://en.wikipedia.org/wiki/Concept_drift
6. Automation — Wikipedia — https://en.wikipedia.org/wiki/Automation
7. Deskilling — Wikipedia — https://en.wikipedia.org/wiki/Deskilling
8. Automation bias — Wikipedia — https://en.wikipedia.org/wiki/Automation_bias
9. Algorithmic bias — Wikipedia — https://en.wikipedia.org/wiki/Algorithmic_bias
10. Health technology assessment — Wikipedia — https://en.wikipedia.org/wiki/Health_technology_assessment
11. Artificial Intelligence Act — Wikipedia — https://en.wikipedia.org/wiki/Artificial_Intelligence_Act
12. Diabetic retinopathy — Wikipedia — https://en.wikipedia.org/wiki/Diabetic_retinopathy
13. World Health Organization — *Ethics and Governance of Artificial Intelligence for Health* — https://www.who.int/publications/i/item/9789240029200
14. U.S. Food and Drug Administration — Artificial Intelligence and Machine Learning in Software as a Medical Device — https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-software-medical-device
15. NICE — Evidence Standards Framework for Digital Health Technologies — https://www.nice.org.uk/corporate/ecd7
