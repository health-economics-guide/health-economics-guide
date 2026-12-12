# Topik 2.3 — Ekonometrika Kesehatan

**Ekonometrika kesehatan iku disiplin kanggo njupuk klaim sebab-akibat sing bisa dipercaya saka data kesehatan donya nyata sing rame, supaya nalika ana wong ngandhani yen intervensi iku mrasil, sampeyan bisa ngadili apa data bisa nanggung bobot tembung kuwi.**

## Kenapa iki wigati ing ekonomi kesehatan

Meh saben keputusan sing digawe pimpinan kesehatan adhedhasar klaim sebab-akibat: obat iki nyuda mortalitas, klinik kuwi nyuda rawat inap, reformasi pembayaran iki nyepetake wektu antrean. Klaim iku gampang diucapake lan angel dientuk. Rong klompok pasien beda ing asil, nanging uga beda sadurunge ana sing campur tangan — wong sing luwih lara nggoleki perawatan luwih akeh, wilayah sing luwih sugih ngadopsi program dhisik, klinik sing motivasi sukarela kanggo uji coba. Masalah intinya yaiku kita ora tau ndeleng apa sing bakal kedadeyan marang klompok sing dirawat yen ora dirawat. Kabeh ing topik iki babagan nyedhaki perbandingan sing ilang kuwi kanthi jujur.

Taruhane yaiku dhuwit umum lan nyawa. Klaim sebab-akibat sing yakin nanging salah ngirim anggaran menyang intervensi sing ora nindakake apa-apa, utawa narik siji sing kanthi meneng-meneng nylametake nyawa; loro-lorone kesalahan dibayar nganggo asil, ora mung mata uang. Nalika pambayar nasional mutusake ngluncurake program ing saindenging negara adhedhasar evaluasi regional, kualitas penalaran sebab-akibat evaluasi kuwi iku bedane antarane nggedhekake sukses lan nggedhekake ilusi. Pimpinan arang nglakokake analisis dhewe, nanging dheweke nugasake, mbiayai, lan tumindak adhedhasar iku — sing tegese katrampilan penilaian iku duweke.

Topik iki sengaja dudu buku teks statistik (deleng wates ruang lingkup buku). Ora bakal ngturunake estimator utawa nyaranake piranti lunak. Tugase yaiku ngandhani apa *kanggone* saben metode, kapan klaim sebab-akibat pantes kapercayan sampeyan, lan kepriye nugasake lan ngevaluasi karya ekonometrik supaya sampeyan ora ketipu dening model canggih lan ora nolak bukti apik. Ing ngendi analisis nyuplai model analitik-keputusan sing ngekstrapolasi ngluwihi data, mesin kuwi dadi duweke Topik 2.2 — Pemodelan; ing kene kita tetep karo perkiraan dhewe lan apa iku kausal.

## Konsep inti

[Ekonometrika kesehatan](https://en.wikipedia.org/wiki/Econometrics) iku panerapan metode statistik marang data kesehatan lan perawatan kesehatan kanggo ngukur hubungan lan, ndhuwur kabeh, kanggo ndhukung [inferensi kausal](https://en.wikipedia.org/wiki/Causal_inference) — upaya kanggo netepake yen owah ing siji bab *nyebabake* owah ing liyane, tinimbang mung obah bareng. Disiplin iki ana amarga korelasi ing data kesehatan iku akeh lan nyasarake, lan amarga eksperimen resik sing bakal ngrampungake pitakon asring ora mungkin, ora etis, utawa ora kejangkau.

Alangan utama yaiku [confounding](https://en.wikipedia.org/wiki/Confounding): faktor katelu sing ngaruhi sapa sing nampa intervensi lan asil apa sing dialami, nggawe asosiasi sing ora kausal. Pasien sing nganggo antikoagulan anyar bisa getihen luwih sithik tinimbang sing nganggo sing lawas ora amarga obate luwih aman nanging amarga dokter sing ati-ati menehi marang pasien sing risikone luwih murah. Umur, kemlaratan, keparahan penyakit, lan pertimbangan klinisi iku confounder sing ora ana mandhege ing data kesehatan, lan sing bisa diukur arang sing paling penting.

Gegayutan raket yaiku [bias seleksi](https://en.wikipedia.org/wiki/Selection_bias): wong ing klompok sing dirawat lan klompok pembanding disortir menyang iku dening proses — seleksi dhewe, triase klinis, geografi, kelayakan administratif — sing dhewe gegayutan karo asil. Layanan telehealth sing dienggo wong sing yakin digital bakal nuduhake asil apik sebagian amarga panggunane wiwit luwih sehat lan luwih tertata. Seleksi dudu gangguan sing kudu dibusak saka data; asring iku kabeh critane, lan tugas metode yaiku netralake.

Standar emas kanggo nindakake iku yaiku [uji klinis acak](https://en.wikipedia.org/wiki/Randomized_controlled_trial) (RCT), ing ngendi peserta dialokasi menyang pangobatan utawa kontrol kanthi kebetulan. Pengacakan bisa amarga, rata-rata, ngimbangi confounder sing dipikirake lan sing ora, mula bedane asil apa wae bisa dianggep marang intervensi. Disiplin sing nglindhungi uji coba — nganalisis pasien ing klompok sing dipilih acak, sing dikenal minangka analisis [intention-to-treat](https://en.wikipedia.org/wiki/Intention-to-treat_analysis), lan ndaftarake asil sadurunge — ana kanggo nyegah masalah seleksi nyelinep bali liwat lawang sisih.

Uji coba ora tansah bisa dilakoni, mula akeh ekonometrika kesehatan makarya karo data observasional lan nyilih kredibilitas saka [eksperimen alam](https://en.wikipedia.org/wiki/Natural_experiment) — kahanan ing ngendi bab ing njaba kontrol peserta (peluncuran kabijakan, aturan kelayakan, undhi, owah rega dadakan) niru alokasi acak. Papat desain kuasi-eksperimental sing bola-bali:

- [Difference-in-differences](https://en.wikipedia.org/wiki/Difference_in_differences) mbandhingake *owah* ing asil kanggo klompok sing kena intervensi karo *owah* kanggo klompok pembanding sing ora kena sajrone periode sing padha. Kredibilitase gumantung ing anggepan "tren paralel": yen ora ana intervensi, asil loro klompok bakal obah kanthi selaras.
- Estimasi [variabel instrumental](https://en.wikipedia.org/wiki/Instrumental_variables_estimation) nganggo variabel sing ngaruhi sapa sing dirawat nanging ora duwe efek langsung marang asil kajaba liwat pangobatan — jarak menyang klinik, nomer undhi, reviewer sing ditugasake acak — kanggo ngisolasi variasi ing pangobatan sing bebas saka confounding. Instrumen sing valid iku angel temen ditemokake lan ora bisa diuji sepenuhe.
- [Diskontinuitas regresi](https://en.wikipedia.org/wiki/Regression_discontinuity_design) nggunakake ambang landhep — skor risiko, umur, wates penghasilan — sing nemtokake kelayakan. Wong sing ing sadhuwure lan sacedhake ing ngisor garis meh padha kajaba akses marang intervensi, mula mbandhingake iku nyedhaki eksperimen lokal.
- Metode [data panel](https://en.wikipedia.org/wiki/Panel_data) ngetutake unit sing padha (pasien, rumah sakit, wilayah) sajrone wektu, ngidini analis ngontrol kabeh sing stabil babagan unit sing ora tau owah, lan kanthi mangkono ngilangi kelas confounder gedhe sing ora bisa ditangani cross-section siji.

Pungkasane, [data sing ilang](https://en.wikipedia.org/wiki/Missing_data) dumunung ing ngisor kabeh iki. Pasien mundur, rekaman ora lengkap, lan — penting banget — alesan data ilang asring gegayutan karo asil, mula mbuwang rekaman sing ora lengkap kanthi meneng-meneng ngenalake maneh bias seleksi. Kepriye ilange data ditangani iku salah siji pitakon pisanan sing kudu ditakokake marang kajian apa wae.

## Praktik paling apik

1. **Wiwiti saka kontrafaktual, dudu metode.** Sadurunge ana sing milih estimator, meksa pitakon: apa perbandingane, lan kenapa kita kudu percaya iku ngandhani apa sing bakal kedadeyan tanpa intervensi? Kredibilitas saben asil mili saka perbandingan kuwi, dudu saka kecanggihan statistik ing ndhuwure. Yen jawabane kabur, ora ana teknik sing bakal nylametake.

2. **Nugasake desain sadurunge data diklumpukake, ora sawise.** Klaim sebab-akibat paling kuwat teka saka desain sing direncanakake sadurunge — peluncuran acak, analisis sing didaftar sadurunge, klompok pembanding sing disarujuki — amarga nyocogake metode marang data sing ana ngundang analis kanggo terus nggoleki nganti asil sing nyanjung muncul. Nalika sampeyan mbiayai evaluasi, danai fase desain lan ngeyel rencana analisis tertulis sadurunge asil ana.

3. **Luwih milih pengacakan ing ngendi etis lan bisa, kalebu peluncuran bertahap.** Yen program ora bisa nggayuh saben wong bebarengan, alokasi urutan akses nganggo undhi utawa acak situs endi sing miwiti dhisik. Iki ngowahi kendala operasional dadi eksperimen sing bisa dipercaya kanthi biaya tambahan sithik, lan asring luwih bisa dibela tinimbang nolak pangobatan marang sapa wae. Akeh evaluasi kabijakan sing paling dipercaya mung peluncuran sing diacak tinimbang dipilih.

4. **Perlakukna saben desain kuasi-eksperimental minangka bundel anggepan, lan gawe dheweke nyatakake duweke.** Difference-in-differences urip utawa mati ing tren paralel; variabel instrumental ing instrumen sing relevan lan eksogen; diskontinuitas regresi ing wong sing ora ngapusi sisih ambang endi sing dipilih. Analis sing apik nyebutake anggepan sing digantungi asile lan nuduhake bukti kanggo iku; sing lemah ndhelikake. Takon kanthi eksplisit, "apa sing kudu bener supaya iki kausal, lan kepriye sampeyan ngerti iku bener?"

5. **Nuntut tes falsifikasi, ora mung perkiraan judul.** Karya kausal sing bisa dipercaya nyoba mecah klaime dhewe: nggambar tren sadurunge intervensi kanggo mriksa yen paralel, nguji lompatan ing ambang palsu ing ngendi ora kudune ana, nuduhake instrumen ora prediksi asil sing ora kudune disentuh. Anane priksa-priksa iki nandhani karya sing jujur; ora anane iku pepenget ora preduli sepira gedhe utawa disambut asil.

6. **Ngeyel ngerti kepriye data sing ilang lan pasien sing mundur ditangani.** Takon pira persen subjek sing ilang, apa sing ilang beda saka sing dideleng, lan anggepan apa sing digawe analisis babagan dheweke. "Analisis kasus-lengkap" — kanthi meneng-meneng mbuwang sapa wae sing duwe celah — iku cara paling umum bias seleksi mlebu maneh ing kajian sing katon resik. Arah sing bakal didorong data sing ilang marang asil asring bisa dimangerteni sanajan datane ora.

7. **Cocogake model karo wangun data kesehatan.** Biaya dimiringake dening sawetara pasien sing larang banget, panggunaan iku cacahan sing ora bisa negatif, lan data kaslametan disensor nalika tindak lanjut rampung. Metode linier standar ora cocog karo iki lan bisa nyasarake; model khusus ana kanggo saben. Sampeyan ora kudu ngerti matematikane, nanging kudu ngerti cukup kanggo takon "apa metode iki cocog kanggo data biaya?" lan ngarep-arep jawaban nyata.

8. **Pisahake efek ing sing dirawat saka efek sing bisa sampeyan skala.** Akeh metode kuasi-eksperimental ngira efek *lokal* — dampak marang wong cedhak ambang, utawa sing didorong instrumen — sing bisa ora padha karo efek ngluncurake intervensi menyang saben wong. Diskontinuitas regresi watara umur 65 ngandhani babagan wong umur 65, dudu umur 40. Sadurunge nggeneralisasi angka, takon efek sapa sing bener-bener iku.

9. **Bedakake signifikansi statistik saka relevansi keputusan.** Efek cilik sing diperkirakan kanthi tepat bisa signifikan sacara statistik lan trivial sacara ekonomi; efek gedhe bisa ora mesthi nanging isih pantes ditindakake amarga taruhane. Njaluk ukuran efek, interval kapercayane, lan apa maknane ing skala anggaran lan populasi sampeyan — ora mung apa nilai p ngliwati ambang. Keputusan gumantung ing magnitudo lan ketidakpastian bebarengan.

10. **Adili validitas eksternal kanthi ati-ati kaya validitas internal.** Kajian bisa sampurna babagan kausalitas ing setelane dhewe nanging ora relevan kanggo sampeyan yen populasi, sistem kesehatan, utawa risiko dhasar beda. Instrumen sing makarya ing pasar asuransi AS utawa desain sing divalidasi ing registri Skandinavia bisa ora transfer menyang setelan berpenghasilan rendah kanthi data lan insentif beda. Takon "apa efek iki bakal tetep ing sistemku?" minangka pitakon kapisah saka "apa efek iki nyata?"

11. **Triangulasi tinimbang percaya siji kajian.** Nalika sawetara metode kanthi anggepan beda — uji coba, difference-in-differences, perkiraan variabel instrumental — nuduhake arah sing padha, kapercayan wis dientuk; nalika beda, ora cocog iku informasi babagan anggepan endi sing gagal. Nugasake utawa goleki luwih saka siji garis bukti kanggo keputusan apa wae sing cukup gedhe kanggo penting, lan perlakukna asil mencolok tunggal minangka hipotesis, dudu kesimpulan.

12. **Tulis penilaian lan simpen karo keputusan.** Cathet klaim kausal apa sing sampeyan andelake, desain apa sing ngasilake, anggepan apa sing didhasari, lan apa sing bakal ngowahi pikiran sampeyan. Iki nglindhungi organisasi nalika asil banjur ditantang, lan meksa disiplin nyatakake ketidakpastian sadurunge, ora sawise, asil dikawruhi. Evaluasi sing penalarane ora didokumentasi iku pendapat karo grafik.

## Pitakon kanggo dirembug karo tim

1. **Kanggo keputusan gedhe pungkasan sing kita benerake nganggo bukti, apa klompok pembandhinge — lan apa bener-bener bakal nindakake padha tanpa intervensi?** Pitakon iki langsung menyang kontrafaktual, ing ngendi sebagian gedhe bukti lemah ndhelik. Dorong ngluwihi angka judul menyang struktur: sapa dibandhingake karo sapa, kepriye dheweke disortir menyang klompok kuwi, lan apa sing bakal kedadeyan marang klompok sing dirawat yen ora ana sing owah. Ketegangan sing jujur yaiku perbandingan paling kepenak — sadurunge-lan-sawise ing klompok sing padha, utawa sukarelawan versus non-sukarelawan — biasane sing paling confounded, lan wong sing milih utawa dipilih kanggo intervensi meh tansah beda saka sing ora. Rembugan sing apik nyebutake confounder khusus sing dimainake (keparahan, kemlaratan, motivasi, seleksi klinisi) lan takon apa desain netralake utawa mung ngabaikan. Jawaban sing digoleki dudu "kajian ditinjau sejawat" nanging crita sing cetha kenapa perbandingan iku bisa dipercaya — utawa pangakuan yen ora, lan keputusan adhedhasar pertimbangan sing dienggo busana bukti.

2. **Nalika kita nugasake evaluasi, apa kita tuku desain utawa mung laporan?** Sebagian gedhe organisasi ngadakake evaluasi minangka deliverable sing teka sawise program mlaku, sing persis nalika desain kausal paling kuwat wis ora mungkin. Ketegangane antarane kedesakan operasional — luncurake saiki, ukur mengko — lan kualitas bukti, sing gumantung ing keputusan sing digawe sadurunge pasien pisanan didaftar: urutan peluncuran acak, wilayah pembanding sing disarujuki, asil lan rencana analisis sing didaftar sadurunge. Rembugake apa proses komisioning sampeyan ngundang analis cukup awal kanggo mbentuk desain, utawa mung cukup telat kanggo merasionalisasi asil. Jawaban sing jujur ngadhepi kasunyatan yen evaluasi retrospektif murah bisa luwih ala tinimbang ora ana yen menehi kapercayan palsu, lan ndeleng apa kontrak lan garis wektu ndadekake desain apik bisa kanthi struktural utawa ora bisa kanthi struktural ing organisasi sampeyan.

3. **Klaim apa sing bakal kita tolak kanggo ditindakake, lan bukti apa sing bakal ngowahi pikiran kita?** Pitakon iki nguji apa tim nganggep bukti minangka masukan sejati utawa minangka hiasan kanggo keputusan sing wis dijupuk. Nyebutake, ing wiwitan, standar bukti sing kudu ditemoni klaim — lan temuan sing bakal nggawe sampeyan mbalik arah — iku pangayoman paling kuwat marang bias konfirmasi lan marang semangat selektif sing nyambut asil sing disenengi. Ketegangan nyata yaiku pemangku kepentingan arang nyekel program favorit lan sing ora disenengi marang bar bukti sing padha; inisiatif sing ditresnani entuk keraguan sing dibelani, sing ngancam dicopot-copot. Rembugan sing jujur nuduhake ing ngendi standar ganda kuwi manggon ing organisasi sampeyan, nyarujuki apa "cukup apik kanggo ditindakake" tegese kanggo keputusan ukuran sing beda, lan nampa yen njanjeni ing ngarep apa sing bakal ngowahi pikiran sampeyan iku ora kepenak persis amarga bisa.

4. **Nalika kita nyilih asil mencolok saka sistem liya, apa sing kita anggep transfer karo iku?** Kajian bisa sampurna babagan kausalitas ing setelane dhewe lan isih nyasarake sampeyan, amarga populasi, sistem kesehatan, risiko dhasar, lan insentif sing ngasilake efeke bisa ora padha karo duweke sampeyan. Ketegangane yaiku bukti paling nyengsemake biasane teka saka papan liya — pasar asuransi AS, registri Skandinavia, situs uji coba sing sumber dayane apik — lan ketegasane malah nggoda sampeyan ngimpor angka tinimbang nginterogasi kecocokane. Rembugake apa sing kudu bener babagan populasi lan sistem sampeyan supaya efek bisa diprodhuksi maneh: apa risiko dhasar sebanding, apa tenaga kerja sampeyan duwe kapasitas sing dianggep intervensi, apa pasien sampeyan ngadhepi kendala sing padha? Jawaban sing jujur nganggep validitas eksternal minangka pitakon kapisah saka validitas internal, nolak refleks nyuda kajian adoh mung amarga adoh, lan nyebutake fitur setelan asli endi sing nindakake karya. Asil paling ala yaiku nggedhekake efek sing nyata ing kana lan ora ana ing kene, banjur nyalahake intervensi tinimbang transfere.

5. **Pira data kita sing ilang, lan apa kita yakin celah-celah iku ora ana tembunge?** Saben dataset kesehatan nyata duwe bolongan — pasien mundur, rekaman ora lengkap, tindak lanjut rampung — lan kasus mbebayani yaiku nalika alesan data ilang dhewe gegayutan karo asil, mula mbuwang rekaman sing ora lengkap kanthi meneng-meneng nyelundupake bias seleksi bali menyang kajian sing katon resik. Ketegangane antarane kepenakan analisis "kasus-lengkap", sing standar ing sebagian gedhe piranti lan dalan paling cepet menyang asil, lan kejujuran takon apa wong sing ilang beda kanthi sistematis saka sing tetep. Rembugake pira persen subjek sing ilang, apa sing ilang katon luwih lara, luwih mlarat, utawa kurang melu tinimbang sing dideleng, lan apa sing dianggep analisis babagan dheweke. Jawaban sing apik asring bisa ngomong arah endi sing bakal didorong data sing ilang marang perkiraan sanajan nilai-nilai dhewe ora bisa dipulihake, lan nganggep tingkat mundur dhuwur utawa ora dijelasake minangka ancaman kanggo kabeh klaim tinimbang cathetan sikil. Kegagalan sing kudu dijenengi yaiku tim sing nglaporake sing slamet kaya-kaya iku kabeh populasi.

6. **Apa kita tau tumindak adhedhasar siji kajian, lan apa sing bakal nggawe kita ngenteni garis bukti kapindho?** Kapercayan ing klaim kausal kudu teka saka persetujuan ing antarane metode sing gagal kanthi cara beda — uji coba, difference-in-differences, perkiraan variabel instrumental sing nuduhake arah sing padha — dudu saka siji asil mencolok sanajan dieksekusi kanthi apik. Ketegangane yaiku triangulasi butuh wektu lan dhuwit sing arang dikarepake organisasi, lan temuan nyengsemake tunggal nggawe tekanan kanggo tumindak sadurunge garis kapindho bisa ditugasake. Rembugake keputusan endi sing cukup gedhe kanggo nuntut luwih saka siji garis bukti, lan apa sing sampeyan lakoni nalika metode ora setuju — amarga beda iku dudu gangguan sing kudu dirata-rata nanging informasi babagan anggepan endi sing gagal. Jawaban sing jujur mbedakake hipotesis sing pantes diuji saka kesimpulan sing pantes ditindakake, lan nolak momentum sing ngowahi evaluasi tunggal dadi kasunyatan mapan mung amarga teka dhisik lan ngandhani apa sing diarep-arep wong.

## Ing praktik: conto ekonomi kesehatan

Kementerian Kesehatan Solvenia, negara fiktif berpenghasilan menengah ndhuwur ing Eropa Tengah kanthi sistem asuransi sosial, pengin ngerti apa program gagal jantung komunitas anyar — klinik sing dipimpin perawat sing ngawasi pasien sawise dipulangake — nyuda rawat inap maneh darurat sing larang. Rolas wilayah wis ngadopsi; wolu durung. Laporan internal awal mbandhingake tingkat rawat inap maneh ing wilayah sing ngadopsi versus ora, nemokake iku 18 persen luwih murah ing sing ngadopsi, lan nyaranake peluncuran nasional. Ahli ekonomi kesehatan Kementerian dijaluk mriksa klaim sadurunge atusan yuta koruna ditindakake.

Pitakon pisanane yaiku kontrafaktual. Wilayah sing ngadopsi ora dipilih kanthi acak: padha luwih sugih, duwe perawatan primer sing luwih tertata, lan duwe tingkat rawat inap maneh sing luwih murah *sadurunge* program diwiwiti. Perbandingan naif mula nyampur efek program karo kauntungan sing wis ana saka wilayah sing bisa ngadopsi — masalah seleksi buku teks. Prabedan prasaja sing ngadopsi-versus-ora ora bisa misahake loro-lorone, lan angka 18 persen ora bisa diinterpretasi minangka efek kausal.

Dheweke ngusulake desain difference-in-differences minangka gantine, nggunakake pirang-pirang taun data rawat inap maneh regional sadurunge lan sawise tanggal adopsi saben wilayah. Iki mbandhingake *owah* ing rawat inap maneh ing wilayah sing ngadopsi karo *owah* ing wilayah sing ora ngadopsi, ngilangi kauntungan regional tetep apa wae. Sing penting, dheweke pisanan nggambar tren sadurunge adopsi: yen sing ngadopsi wis nambah luwih cepet tinimbang sing ora ngadopsi sadurunge program, anggepan tren paralel gagal lan desain ora valid. Trene cedhak nanging ora padha, mula dheweke nglaporake perkiraan karo peringatan kuwi katon tinimbang dikubur.

Amarga tanggal adopsi dibaleni ing antarane wilayah, dheweke uga ngeksploitasi struktur panel, ngontrol kabeh sing stabil babagan saben wilayah lan guncangan nasional kayata mangsa influenza ala sing nyerang saben wilayah bebarengan. Perkiraan difference-in-differences teka ing pangurangan 7 persen ing rawat inap maneh — nyata lan pantes dituduhi, nanging kurang saka setengah angka judul, amarga sebagian gedhe saka 18 persen asli yaiku kauntungan sadurunge wilayah, dudu program. Dheweke banjur mriksa data sing ilang: rong wilayah duwe pengkodean ora lengkap ing taun transisi, lan dheweke nuduhake asil tetep manawa wilayah-taun kuwi dilebokake utawa dikecualekake.

Dheweke jujur babagan apa perkiraan iku lan dudu. Iku efek rata-rata ing wilayah sing duwe kapasitas perawatan primer kanggo nglakokake klinik sing dipimpin perawat; wolu wilayah sing ora ngadopsi luwih mlarat lan staf luwih tipis, mula efek ing kana bisa luwih cilik utawa bisa mbutuhake investasi sing ora diregani model. Iku pitakon validitas eksternal, lan dheweke menehi tandha kanthi eksplisit tinimbang nganggep 7 persen bakal transfer. Rekomendasine marang Kementerian dudu "luncurake sacara nasional" utawa "ninggalake", nanging "danai ing ngendi kapasitas perawatan primer ana, lan acak urutan peluncuran ing wilayah sing isih ana supaya evaluasi sabanjure bisa ngrampungake pitakon transfer sing ora bisa ditindakake iki." Efektivitas biaya saka pangurangan 7 persen banjur diwenehake marang model keputusan (Topik 2.2 — Pemodelan) sing ngowahi perkiraan kausal dadi biaya-saben-asil sing bisa ditindakake pambayar.

## Papat sudut pandang sektor

### Startup

Start-up kesehatan digital biasane nemoni ekonometrika kesehatan minangka tuntutan bukti saka pembeli utawa regulator: buktekna aplikasimu bener-bener ngowahi asil, dudu mung yen pangguna sing aktif apik asile. Godaane yaiku grafik sadurunge-lan-sawise saka pangadopsi awal sing antusias, sing meh murni bias seleksi — pangguna kuwi bakal tetep nambah. Langkah sing bisa dipercaya lan kejangkau yaiku uji coba acak cilik utawa peluncuran bertahap ing situs-situs, dirancang sadurunge peluncuran, sing ngisolasi efek produk saka motivasi wong sing milih. Pendiri sing mbangun perbandingan resik ing panyebaran pisanan nggawa bobot luwih akeh marang pambayar tinimbang sing nyocogake analisis nyanjung mengko.

### Usaha cilik

Panyedhiya cilik sing mapan — praktik klompok, klinik tunggal, apotek komunitas, pemasok piranti cilik — duwe data operasional nyata nanging ora volume utawa tim analitik kanggo nglakokake kajian kuasi-eksperimental dhewe, lan ora ana wektu peluncuran kanggo diacak. Tugas ekonometrike umume penilaian: maca bukti sing disodorake produsen, komisioner, utawa badan profesional lan ngadili apa efek sing diklaim bakal tetep ing beban kasus kaya duweke. Langkah paling mantep yaiku takon pitakon validitas eksternal kanthi kenceng — apa iki ditampilake ing populasi, tingkat staf, lan sistem sing mirip karo duweku? — tinimbang nyoba analisis kausal sing ora bisa disumber dayani. Ing ngendi ngasilake bukti, owah bertahap ing situs utawa klinisi dhewe, utawa pembacaan sadurunge-lan-sawise sing prasaja kanthi jujur marang praktik tetanggan sing sebanding, luwih bisa dipercaya tinimbang grafik internal sing nyanjung. Ora kaya start-up sing ngoyak bar bukti pambayar, insentife yaiku ngindhari ngadopsi sing kanthi meneng-meneng mbuwang wektu lan dhuwit langka marang beban kasus sing ora tau cocog karo kajian.

### Perusahaan gedhe

Panyedhiya utawa asuradur gedhe lungguh ing data longitudinal sing sugih — klaim, rekaman, registri — lan kauntungane yaiku kemampuan nglakokake analisis panel lan kuasi-eksperimental ing skala. Bebayane yaiku salah paham volume data minangka kajelasan kausal: sejuta rekaman confounded isih ora bisa ngandhani apa program manajemen perawatan makarya, lan tim analitik sing sumber dayane apik bisa ngasilake model canggih sing nyuci bias seleksi dadi efek sing katon. Perusahaan gedhe sing mateng misahake pelaporan kinerja internal saka evaluasi kausal, nyekel loro-lorone ing standar beda, lan mbangun desain acak utawa bertahap menyang peluncuran operasional dhewe supaya owah rutin ngasilake bukti sing bisa dipercaya tinimbang mung dasbor.

### Pamarentah

Kementerian utawa pambayar nasional nggawe keputusan kausal taruhan paling dhuwur — nggedhekake program ing saindenging negara, mbiayai utawa narik manfaat — lan asring duwe tuas kabijakan sing nggawe eksperimen alam: ambang kelayakan, peluncuran bertahap, pilot regional. Disipline kudu ngrancang peluncuran kuwi minangka evaluasi wiwit wiwitan, supaya pentahapan sing ora bisa dihindari ngasilake difference-in-differences utawa diskontinuitas regresi tinimbang perbandingan sing ora bisa diinterpretasi. Pamarentah uga nanggung kewajiban sing ora diduweni sektor liya: njaga marang asimetri politik ing ngendi program favorit uwal saka pengawasan lan temuan sing ngancam ditantang, kanthi janji ing ngarep marang standar evaluasi lan nerbitake asil sanajan nyanjung kabijakan utawa ora.

## Mode kegagalan sing umum

- **Mbingungake korelasi karo sebab.** Nglaporake yen pasien sing dirawat luwih apik tanpa ngatasi kenapa dheweke dirawat. Perbaikan: wiwiti saka kontrafaktual lan jenengi confounder sadurunge interpretasi beda apa wae.

- **Milih ing asil.** Mbandhingake sukarelawan karo non-sukarelawan, sing nyelesaikan karo sing mundur, utawa sing ngadopsi karo sing ora kaya-kaya klompok bisa ditukar. Perbaikan: gunakna desain (pengacakan, difference-in-differences, variabel instrumental, diskontinuitas regresi) sing ngatasi kepriye wong disortir menyang klompok.

- **Analisis kasus-lengkap sing meneng.** Mbuwang sapa wae sing data ilang lan nglaporake sisane kaya-kaya iku kabeh. Perbaikan: laporna jembar lan pola data sing ilang lan uji apa kesimpulan slamet ing anggepan beda babagan iku.

- **Nganggep tanpa nguji.** Nampilake difference-in-differences tanpa mriksa tren paralel, utawa instrumen tanpa mbantah eksogenitase. Perbaikan: nuntut tes falsifikasi lan perlakukna ora anane minangka cacat.

- **Nggeneralisasi efek lokal.** Nerapake perkiraan adhedhasar ambang utawa adhedhasar instrumen marang populasi sing ora tau diterangake. Perbaikan: nyatakake efek sapa angka iku lan evaluasi validitas eksternal kapisah saka validitas internal.

- **Teater signifikansi statistik.** Nganggep nilai p minangka keputusan, ngabaikan ukuran efek lan ketidakpastian. Perbaikan: nuntut magnitudo lan interval kapercayan sing dibingkai marang anggaran lan populasi nyata.

- **Nyocogake analisis sawise kedadeyan.** Nggoleki dataset sing ana nganti asil sing nyenengake muncul, banjur nampilake kaya-kaya wis direncanakake. Perbaikan: daftarake desain lan rencana analisis sadurunge data dideleng.

## Model kematangan

| Dimensi | Wiwitan | Berkembang | Standar | Dikelola | Selaras |
|---|---|---|---|---|---|
| Penalaran kausal | Korelasi dilaporake minangka efek; "angka munggah" dianggep bukti | Confounding diakoni; sawetara penyesuaian dicoba kasus-saben-kasus | Kontrafaktual dinyatakake kanthi eksplisit lan desain sing diakoni dipilih kanggo saben klaim | Anggepan dijenengi lan diuji falsifikasi; efek dimangerteni minangka lokal utawa umum | Pirang-pirang desain ditriangulasi ing organisasi; ora cocog ditambang kanggo anggepan endi sing gagal |
| Desain kajian & komisioning | Evaluasi dituku minangka laporan retrospektif sawise peluncuran | Klompok pembanding dipilih nanging ora direncanakake sadurunge | Desain direncanakake sadurunge pengumpulan data karo rencana analisis sing didaftar sadurunge | Peluncuran acak utawa bertahap ditugasake minangka standar kanggo owah material | Saben peluncuran operasional dirancang minangka evaluasi; aset dadi mesin bukti tetep |
| Data & data sing ilang | Rekaman ora lengkap dibuwang kanthi meneng; wangun data diabaikan | Data ilang dicathet; sawetara model sing cocog kanggo biaya lan cacahan | Penanganan data ilang dinyatakake lan diuji, lan model dicocogake karo wangun data | Sensitivitas marang data ilang lan spesifikasi dilaporake minangka baku | Kualitas data lan data ilang dikelola ing hulu supaya evaluasi diwiwiti saka input sing bisa dipercaya |
| Kapabilitas penilaian | Asil ditampa adhedhasar wewenang utawa label ditinjau-sejawat | Sawetara staf bisa takon perkiraan judul | Tim rutin takon apa sing kudu bener supaya klaim iku kausal | Penilaian independen dilebokake lan standar bukti disarujuki sadurunge keputusan | Kapabilitas penilaian dienggo bareng karo mitra lan pemasok; sakabehing sistem nalar kanthi kausal |
| Panggunaan ing keputusan | Bukti dienggo kanthi selektif kanggo ndhukung dalan sing dipilih | Bukti ditimbang nanging standar ganda ora dikontrol | Standar bukti lan validitas eksternal dipertimbangake sadurunge tumindak | Standar bukti sing wis dijanjeni ditrapake; asil diterbitake ora preduli arah | Standar bukti ngatur portofolio; keputusan lan dhasar kausale dicathet lan ditinjau maneh |

## Dhaptar priksa

- [ ] Nyatakake kontrafaktual: apa klompok pembandhinge, lan kenapa iku bakal nuduhake apa sing bakal ditindakake klompok sing dirawat tanpa intervensi?
- [ ] Ngenali confounder lan mekanisme seleksi sing mungkin, lan jenengi desain sing ngatasi.
- [ ] Konfirmasi desain direncanakake sadurunge data diklumpukake, karo rencana analisis tertulis.
- [ ] Kanggo metode sing dipilih, jenengi anggepan utama (tren paralel, eksogenitas instrumen, ora ana manipulasi ambang) lan priksa bukti kanggo iku.
- [ ] Nuntut tes falsifikasi, ora mung perkiraan judul.
- [ ] Takon pira data sing ilang, apa sing ilang beda saka sing dideleng, lan kepriye data ilang ditangani.
- [ ] Priksa model cocog karo wangun data (biaya miring, cacahan, kaslametan disensor).
- [ ] Netepake efek sapa perkiraan iku (lokal utawa umum) sadurunge nggeneralisasi.
- [ ] Waca ukuran efek lan interval kapercayan marang anggaran lan populasi sampeyan, ora mung nilai p.
- [ ] Evaluasi validitas eksternal — apa iki bakal tetep ing sistemku? — kapisah saka validitas internal.
- [ ] Goleki garis bukti kapindho kanggo keputusan apa wae sing cukup gedhe kanggo penting.
- [ ] Cathet klaim kausal, desain, anggepan utamane, lan apa sing bakal ngowahi pikiran sampeyan.

## Sumber utama

- Andrew Jones, "Health Econometrics" — ing Culyer & Newhouse (eds.), *Handbook of Health Economics* — survei standar metode kanggo data kesehatan lan jebakane.
- Jeffrey Wooldridge, *Econometric Analysis of Cross Section and Panel Data* — teks rujukan kanggo metode panel lan kuasi-eksperimental.
- Joshua Angrist & Jörn-Steffen Pischke, *Mostly Harmless Econometrics* — perlakuan sing gampang diakses babagan inferensi kausal, eksperimen alam, lan papat desain kuasi-eksperimental.
- CONSORT Statement — standar pelaporan kanggo uji klinis acak, migunani minangka dhaptar priksa penilaian.
- Economics Network, *Health Economics for Teachers* — modhul ekonometrika — https://economicsnetwork.ac.uk/health/teachers
- OECD, *Health at a Glance*, lan publikasi sistem kesehatan WHO — sumber data kesehatan rutin sing dienggo ing praktik ekonometrika kesehatan.

## Rujukan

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
