export type QaCategoryId =
  | 'all'
  | 'tauhidi'
  | 'sallah'
  | 'azumi_zakka'
  | 'muamala'
  | 'mata_aure'
  | 'iyali'
  | 'sarkakiya';

export interface QaCategory {
  id: QaCategoryId;
  label: string;
  englishLabel: string;
}

export interface QaDalili {
  arabic: string;
  source: string;
  hausaTranslation: string;
}

export interface QaItem {
  id: string;
  number: number;
  category: Exclude<QaCategoryId, 'all'>;
  categoryLabel: string;
  isComplex?: boolean;
  question: string;
  shortAnswer: string;
  detailedAnswer: string[];
  dalili?: QaDalili;
  nuanceNote?: string;
}

export const QA_CATEGORIES: QaCategory[] = [
  {id: 'all', label: 'Duka', englishLabel: 'All'},
  {id: 'tauhidi', label: 'Tauhidi', englishLabel: 'Creed'},
  {id: 'sallah', label: 'Tsarki & Sallah', englishLabel: 'Purity & Prayer'},
  {id: 'azumi_zakka', label: 'Azumi & Zakka', englishLabel: 'Fasting & Zakat'},
  {id: 'muamala', label: 'Mu’amala & Kuɗi', englishLabel: 'Finance & Trade'},
  {id: 'mata_aure', label: 'Mata & Aure', englishLabel: 'Women & Marriage'},
  {id: 'iyali', label: 'Iyali & Ɗabi’a', englishLabel: 'Family & Ethics'},
  {id: 'sarkakiya', label: 'Masu Sarƙaƙiya', englishLabel: 'Complex Issues'},
];

export const QA_ITEMS: QaItem[] = [
  // ================= TAUHIDI & AQIDAH (1 - 6) =================
  {
    id: 'qa-01',
    number: 1,
    category: 'tauhidi',
    categoryLabel: 'Tauhidi',
    question: 'Shin ina Allah Yake? Ta yaya ake amsa wannan tambayar bisa Sunnah?',
    shortAnswer: 'Allah Yana sama da sammai bakwai, a saman Al’arshinSa (Istawa), kuma iliminSa da ji da ganinSa suna tare da halittu a ko’ina.',
    detailedAnswer: [
      'Aƙidar Ahlus-Sunnah wal-Jama’ah ita ce tabbatar da abin da Allah Ya tabbatar wa KanSa a Alƙur’ani da abin da Annabi ﷺ Ya karantar. Lokacin da Annabi ﷺ ya gwada imanin wata baiwa (Jariyah), ya tambaye ta: “Ina Allah?” Sai ta ce: “A sama (a bisa dukkan halittu).” Sai ya tambaye ta: “Wane ne ni?” Ta ce: “Kai Manzon Allah ne.” Sai ya ce: “Ku ’yanta ta domin mumina ce!” (Sahih Muslim).',
      'Ma’anar “Allah Yana tare da mu” (Ma’iyyah) a Alƙur’ani tana nufin Allah Yana tare da mu da iliminSa, da ji, da gani, da kiyayewa, da taimako ga muminai—ba cewa zatinSa yana cakude cikin ƙasa ko najasa ko halittu ba, tsarki ya tabbata ga Allah daga hakan.',
      'Ba a tambayar “ta yaya” (takyif) game da yadda Allah Ya daidaita a saman Al’arshinSa, domin ba mu taɓa ganinSa ba kuma babu wani abu mai kama da Shi.',
    ],
    dalili: {
      arabic: 'الرَّحْمَٰنُ عَلَى الْعَرْشِ اسْتَوَىٰ',
      source: 'Surah Taha (20:5)',
      hausaTranslation: '“Mai Rahama (Allah) Ya daidaita a saman Al’arshi (daidaitawar da ta dace da girmanSa).”',
    },
  },
  {
    id: 'qa-02',
    number: 2,
    category: 'tauhidi',
    categoryLabel: 'Tauhidi',
    isComplex: true,
    question: 'Mece ce ma’anar “Tawassul” (neman kusanci zuwa ga Allah)? Wane iri ne ya halatta, wane iri ne ya haramta?',
    shortAnswer: 'Neman kusanci da Sunayen Allah, kyawawan ayyuka, ko addu’ar mutum mai rai salihi ya halatta; amma roƙon matattu ko cewa “don alfarmar wane” yana cikin bidi’a ko shirka.',
    detailedAnswer: [
      'Akwai nau’o’in Tawassul guda uku da suka inganta a Alƙur’ani da Sunnah: (1) Tawassul da Sunayen Allah da SiffofinSa kyawawa (misali: Ya Hayyu Ya Qayyum, Ya Ghafur gafarta mini); (2) Tawassul da kyakkyawan aikin da ka yi don Allah kaɗai (kamar labarin mutum uku da suka makale a kogo); (3) Neman mutum mai rai salihi da ke kusa da kai ya yi maka addu’a (kamar yadda Sahabbai suka nemi Abbas baffan Annabi ﷺ ya yi musu addu’ar ruwan sama bayan wafatin Annabi ﷺ).',
      'Amma abin da bai halatta ba shi ne: (a) Kiran matattu ko waliyai da cewa “Ya wane ka cece ni” ko “ka biya mini buƙata” — wannan babbar shirka ce; (b) Yin Tawassul da matsayin mutum (Jah) ko gawarsa ko ƙabarinsa da cewa “Ya Allah ina roƙonKa don alfarmar wane” — malamai masu yawa sun bayyana hakan a matsayin bidi’a da hanyar da ke kaiwa zuwa shirka, domin Sahabbai ba su yi haka da Annabi ﷺ bayan wafatinsa ba.',
    ],
    dalili: {
      arabic: 'وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا',
      source: 'Surah Al-A’raf (7:180)',
      hausaTranslation: '“Kuma Allah ne ke da Sunaye Kyawawa; don haka ku roƙe Shi da su.”',
    },
  },
  {
    id: 'qa-03',
    number: 3,
    category: 'tauhidi',
    categoryLabel: 'Tauhidi',
    question: 'Shin ya halatta a sanya laya ko guru idan rubutun Alƙur’ani ne kawai a ciki?',
    shortAnswer: 'Mafi inganci da aminci shi ne rashin halaccinsa, don toshe ƙofar shirka da kare Alƙur’ani daga ƙazanta.',
    detailedAnswer: [
      'Akwai saɓani tsakanin magabata kan layar da take ɗauke da ayoyin Alƙur’ani zalla (ba surkulle ko sunayen aljanu ba). Wasu daga cikin Sahabbai (kamar Abdullah bn Amr a wata riwaya) sun taɓa ba da dama ga yara ƙanana, yayin da manyan Sahabbai kamar Abdullah bn Mas’ud, Abdullah bn Abbas, da Hudhayfah suka hana gaba ɗaya.',
      'Ra’ayin da ya fi ƙarfi a wurin malaman Sunnah shi ne HARAMCINTA, saboda dalilai uku: (1) Hadisin “Duk wanda ya rataya laya ya yi shirka” yana da lafazi gaba ɗaya bai ware ba; (2) Toshe hanyar shirka (Sadd adh-Dhara’i) domin idan aka halatta layar Alƙur’ani zai zama ƙofa ta sanya layar surkulle; (3) Yana iya jawo wulaƙanta Alƙur’ani lokacin shiga banɗaki ko cikin najasa.',
      'Madadin laya ita ce Ruqyah ta shari’a: karanta Fatiha, Ayatul Kursi, da Mu’awwidhat a tofa a hannu a shafa jiki, tare da kiyaye Azkar na safe da yamma.',
    ],
    dalili: {
      arabic: 'مَنْ عَلَّقَ تَمِيمَةً فَقَدْ أَشْرَكَ',
      source: 'Musnad Ahmad (Ingantacce)',
      hausaTranslation: '“Duk wanda ya rataya laya, to haƙiƙa ya yi shirka.”',
    },
  },
  {
    id: 'qa-04',
    number: 4,
    category: 'tauhidi',
    categoryLabel: 'Tauhidi',
    question: 'Shin yana halatta a kalli masu duba taurari (Horoscope/Zodiac) don wasa ko nishaɗi kawai?',
    shortAnswer: 'A’a, ya haramta. Ko da don wasa mutum ya tambayi mai duba ko ya karanta hasashen gobe, ba a karɓar Sallarsa ta kwana 40.',
    detailedAnswer: [
      'Hasashen taurari (Zodiac/Horoscope), duba ƙasa, ko zana lissafin “sa’a” don sanin abin da zai faru gobe yana cikin iƙirarin sanin gaibi, alhali babu wanda ya san gaibi sai Allah kaɗai (An-Naml: 65).',
      'Hadisin Annabi ﷺ ya bambance matakai biyu: wanda ya je wurin mai duba ya tambaye shi kawai (ko bai gaskata ba, ko don wasa), ba za a karɓi ladan Sallarsa ta dare arba’in ba (amma Sallar ta wadata, ba zai sake ta ba). Wanda kuwa ya gaskata abin da mai duban ya faɗa, to haƙiƙa ya kafirce wa abin da aka saukar wa Annabi Muhammadu ﷺ.',
    ],
    dalili: {
      arabic: 'قُل لَّا يَعْلَمُ مَن فِي السَّمَاوَاتِ وَالْأَرْضِ الْغَيْبَ إِلَّا اللَّهُ',
      source: 'Surah An-Naml (27:65)',
      hausaTranslation: '“Ka ce: Babu wanda ke cikin sammai da ƙasa da ya san gaibi sai Allah.”',
    },
  },
  {
    id: 'qa-05',
    number: 5,
    category: 'tauhidi',
    categoryLabel: 'Tauhidi',
    isComplex: true,
    question: 'Idan mutum ya aikata babban zunubi (kamar zina, sata, ko shan giya) ya mutu bai tuba ba, shin ya zama kafiri?',
    shortAnswer: 'A’a, a wurin Ahlus-Sunnah bai fita daga Musulunci ba matuƙar bai halatta zunubin ba; yana ƙarƙashin nufin Allah.',
    detailedAnswer: [
      'Ƙungiyoyin da suka karkace sun rabu biyu: ’yan Khawarij suka ce duk mai babban zunubi kafiri ne zai dawwama a Wuta; ’yan Murji’ah kuma suka ce zunubi ba ya cutar da imani ko kaɗan.',
      'Ahlus-Sunnah wal-Jama’ah suna tsaka-tsaki da dalilai: mai babban zunubi (wanda ba shirka ba) mai imani ne mai rauni (Fasiq), bai fita daga Musulunci ba matuƙar bai ce zunubin halal ne ba. Idan ya mutu bai tuba ba, yana ƙarƙashin nufin Allah (Al-Mashi’ah): in Allah Ya so Ya gafarta masa saboda Tauhidinsa da falalarSa, in Ya so Ya azabtar da shi a Wuta gwargwadon zunubinsa, sannan a ƙarshe a fitar da shi zuwa Aljanna.',
    ],
    dalili: {
      arabic: 'إِنَّ اللَّهَ لَا يَغْفِرُ أَنْ يُشْرَكَ بِهِ وَيَغْفِرُ مَا دُونَ ذَٰلِكَ لِمَنْ يَشَاءُ',
      source: 'Surah An-Nisa (4:48)',
      hausaTranslation: '“Lallai Allah ba Ya gafarta a yi Masa shirka, kuma Yana gafarta abin da yake ƙasa da haka ga wanda Ya so.”',
    },
  },
  {
    id: 'qa-06',
    number: 6,
    category: 'tauhidi',
    categoryLabel: 'Tauhidi',
    question: 'Idan mutum ya ji waswasi mara kyau game da Allah a zuciyarsa, shin hakan na nufin ya kafirta?',
    shortAnswer: 'A’a, matuƙar yana ƙin waswasin kuma bai yi aiki ko magana da shi ba; wannan alamar imani ne mai tsarki.',
    detailedAnswer: [
      'Sahabbai sun taɓa zuwa wurin Annabi ﷺ suna kuka suna cewa: “Muna jin wasu abubuwa a zukatanmu waɗanda mu gwammace mu ƙone a wuta da mu furta su!” Sai Annabi ﷺ ya ce: “Ashe kun ji haka?” Suka ce: “Eh.” Sai ya ce: “Wannan shi ne tsantsar imani!” (Sahih Muslim).',
      'Domin shaiɗan yana kai hari ne ga zuciyar mai imani don ya rikita shi. Idan waswasi ya zo maka, yi abubuwa uku: (1) Ka ce “A’udhu billahi minash-shaytanir-rajim” da “Amantu billahi wa rusulihi”; (2) Ka tsaya da tunanin nan take, kada ka ci gaba da jayayya da shaiɗan; (3) Ka shagalta da zikiri ko aiki mai amfani.',
    ],
    dalili: {
      arabic: 'إِنَّ اللَّهَ تَجَاوَزَ عَنْ أُمَّتِي مَا حَدَّثَتْ بِهِ أَنْفُسَهَا مَا لَمْ تَعْمَلْ أَوْ تَتَكَلَّمْ',
      source: 'Sahih al-Bukhari (5269) da Sahih Muslim',
      hausaTranslation: '“Lallai Allah Ya yafe wa al’ummata abin da zukatansu ke zantawa matuƙar ba su aikata ko sun yi magana ba.”',
    },
  },

  // ================= TSARKI & SALLAH (7 - 12) =================
  {
    id: 'qa-07',
    number: 7,
    category: 'sallah',
    categoryLabel: 'Tsarki & Sallah',
    question: 'Idan mutum ya yi mafarki (Ihtilam) ko ya yi janaba, shin wankan janaba ya wadatar ba tare da alwala ba?',
    shortAnswer: 'Eh, wankan janaba (Ghusl) ya ɗauke babban hadasi da ƙarami idan aka haɗa da kurkure baki da shaƙa ruwa a hanci da niyyar tsarki.',
    detailedAnswer: [
      'Akwai hanyar wanka guda biyu: (1) Wanka cikakke na Sunnah (Ghusl Kamil): wanke hannuwa, wanke farji, yin alwala cikakkiya, wanke kai sau uku har ruwa ya kai fatar kai, sannan wanke dukkan jiki (dama sannan hagu); idan ka yi haka ba sai ka sake alwala ba don Sallah.',
      '(2) Wanka mai wadatarwa (Ghusl Mujzi’): yin niyya da zuciya sannan a wanke dukkan jiki baki ɗaya tare da kurkure baki da shaƙa ruwa a hanci (a wurin jumhurin malamai irin su Hanbali da Shafi’i, kurkure baki da shaƙa ruwa suna cikin wanka). Idan mutum ya yi wannan ba tare da wani abu ya warware alwalarsa yayin wankan ba (kamar taɓa farji da ciki hannu kai tsaye a wurin masu hana hakan), Sallarsa ta inganta.',
    ],
    nuanceNote:
      'Idan bayan kammala wanka sai ka taɓa al’aurarka ba tare da shamaki ba ko ka fitar da iska, sai ka sake alwala.',
  },
  {
    id: 'qa-08',
    number: 8,
    category: 'sallah',
    categoryLabel: 'Tsarki & Sallah',
    isComplex: true,
    question: 'Yaya hukuncin mutumin da ya bar Sallah shekaru da yawa ko kwanaki da yawa da gangan sannan ya tuba?',
    shortAnswer: 'Malamai sun saɓa: a wurin Imam Ibn Taymiyyah da Ibn al-Qayyim ba ya rama sallolin baya sai dai yawan tuba da nafila; a wurin mazhabobi huɗu kuwa yana ramawa gwargwadon iyawa.',
    detailedAnswer: [
      'Wannan yana cikin manyan tambayoyi masu sarƙaƙiya. Da farko, barin Sallah da gangan babban laifi ne mafi girma bayan shirka. Idan mutum ya yi bacci ko ya manta Sallah, nan babu saɓani: dole ya rama da zarar ya tuna (Sahih Muslim).',
      'Amma wanda ya bar Sallah da gangan tsawon watanni ko shekaru sannan Allah Ya shiryar da shi ya tuba: (1) Mazhabobin Hanafi, Maliki, Shafi’i, da mashahurin Hanbali sun ce ya ƙiyasta adadin da ya bari ya riƙa ramawa a hankali tare da kowace farilla; (2) Imam Ibn Hazm, Ibn Taymiyyah, Ibn al-Qayyim, da Ibn Uthaymin sun ce babu ramako ga wanda ya bari da gangan domin Sallah tana da lokacinta—maganinsa shi ne tuba ta gaskiya, kiyaye farillai, da yawaita sallolin nafila don cike gibi.',
    ],
    nuanceNote:
      'Wanda ya zabi ra’ayin ramako domin tsira daga saɓani, ya yi; wanda ya bi ra’ayin tuba da yawan nafila saboda gaskiyar dalili, yana da malaman Sunnah masu girma a bayansa. Muhimmin abu shi ne kada a sake barin Sallah ko ɗaya!',
  },
  {
    id: 'qa-09',
    number: 9,
    category: 'sallah',
    categoryLabel: 'Tsarki & Sallah',
    question: 'Yaushe ake yin Sujadatus-Sahwi (Sujadar Mantuwa) — kafin Sallama (Qabli) ko bayan Sallama (Ba’adi)?',
    shortAnswer: 'A ƙa’ida mafi sauƙi: ragi yana samun Sujada kafin sallama (Qabli), ƙari yana samun Sujada bayan sallama (Ba’adi), shakka kuma gwargwadon abin da aka gina a kai.',
    detailedAnswer: [
      'Malaman Malikiyyah da Hanbaliyyah sun sauƙaƙa ta wannan hanya mai kyau: (1) Idan ka RAGE wani wajibin Sallah (kamar zama na farko/Tahiyya ta farko ko ka yi mantuwa da tasbihin ruku’u), ka yi sujada biyu KAFIN sallama (Qabli). (2) Idan ka ƘARA abu (kamar ka tashi raka’a ta biyar, ko ka yi ruku’u biyu, ko ka yi sallama kafin Sallah ta cika sai ka tuna ka cika), ka yi sujada biyu BAYAN sallama (Ba’adi) sannan ka sake sallama.',
      'Idan ka yi SHAKKA (shin raka’a uku na yi ko huɗu?): gina a kan mafi ƙanƙanta (uku), ka cika huɗu, sannan ka yi Sujadar Mantuwa kafin sallama. Idan kuwa kana iya rinjayar da ɗaya a zuciyarka, bi wanda ya fi rinjaye ka yi sujada bayan sallama.',
    ],
    nuanceNote:
      'A kula: idan mutum ya bar Rukuni (kamar Fatiha, ruku’u, ko sujada) Sujadar Mantuwa ba ta maye gurbinsa! Dole ya dawo ya aikata rukunin sannan ya yi Sujadar Mantuwa.',
  },
  {
    id: 'qa-10',
    number: 10,
    category: 'sallah',
    categoryLabel: 'Tsarki & Sallah',
    question: 'Shin yana halatta a haɗa Sallah biyu (Jam’i) ba tare da tafiya ba?',
    shortAnswer: 'A’a, ba a mayar da shi al’ada. Ya halatta ne kaɗai a lokacin lalura mai tsanani kamar rashin lafiya mai wahala, ruwan sama mai tsanani, ko tsoro.',
    detailedAnswer: [
      'Asali Sallah tana da lokutanta guda biyar da aka ƙayyade (An-Nisa: 103). Sai dai a lokacin tafiya ya halatta a yi Qasaru (rage raka’a 4 zuwa 2) da Jam’i (haɗa Azahar da La’asar, Magriba da Isha’i).',
      'Bayan tafiya, hadisin Ibn Abbas a Sahih Muslim ya nuna cewa Annabi ﷺ ya taɓa haɗa Sallah a Madina ba tare da tafiya ko tsoro ba “domin kada ya ɗora wa al’ummarsa wahala”. Malamai sun yi bayani cewa hakan yana halatta ne don larura ta gaskiya da ba ta faruwa kullum (kamar likita da ke tsakiyar tiyata mai haɗari, mai jinya mai tsanani, ko ruwan sama mai tsanani da duhu/laka). Amma barin Sallah ta wuce don kasuwanci ko kallon ƙwallo ko bacci haramun ne!',
    ],
    dalili: {
      arabic: 'إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا',
      source: 'Surah An-Nisa (4:103)',
      hausaTranslation: '“Lallai Sallah ta kasance a kan muminai wajibi mai ƙayyadadden lokaci.”',
    },
  },
  {
    id: 'qa-11',
    number: 11,
    category: 'sallah',
    categoryLabel: 'Tsarki & Sallah',
    question: 'Mene ne hukuncin shafa a kan safa (Khuff/Socks) a lokacin alwala? Wane sharuɗɗa ne yake da su?',
    shortAnswer: 'Sunnah ce tabbatacciya; mazaunin gida yana shafa na kwana ɗaya (awanni 24), matafiyi kuwa kwana uku (awanni 72) matuƙar an sanya su da alwala.',
    detailedAnswer: [
      'Shafa a kan safa masu kauri (wanda ba sa bayyana fata) yana da sharuɗɗa huɗu: (1) Ka sanya safar bayan ka yi alwala cikakkiya; (2) Safar ta zama mai tsarki ce; (3) Ta rufe idon sawu; (4) A yi amfani da ita cikin lokacin da shari’a ta ƙayyade (kwana ɗaya ga mazaunin gida, kwana uku ga matafiyi — farawa daga shafar farko bayan warwarewar alwala).',
      'Ana shafa saman ƙafa ne kawai (daga yatsu zuwa idon sawu), ba ƙasan safa ba! Idan aka yi janaba, dole a cire safa a yi wanka gaba ɗaya.',
    ],
  },
  {
    id: 'qa-12',
    number: 12,
    category: 'sallah',
    categoryLabel: 'Tsarki & Sallah',
    question: 'Idan mutum ya riski Liman a cikin Ruku’u, shin ya sami wannan raka’ar?',
    shortAnswer: 'Eh, a wurin mafi yawan malamai (Maliki, Hanafi, Shafi’i, Hanbali) ya sami raka’ar matuƙar ya tsaya ya yi Kabbarar Harama (Allahu Akbar) sannan ya kai Ruku’u kafin liman ya ɗago.',
    detailedAnswer: [
      'Wannan ya tabbata daga hadisin Abu Bakrah (ra) a Sahih al-Bukhari inda ya shigo masallaci ya riski Annabi ﷺ a ruku’u ya yi ruku’u kafin ya kai sahu; Annabi ﷺ bai ce masa ya sake raka’ar ba, sai dai ya ce masa: “Allah Ya ƙara maka kwaɗayi, amma kada ka sake (gudu/ruku’u kafin sahu).”',
      'Kuskuren da wasu ke yi shi ne yin Kabbarar Harama a durƙushe yayin ruku’u. Wajibi ne ka furta Kabbarar Harama kana TSAYE ƙyam, sannan ka durƙusa ka yi ruku’u; idan ka yi haka kafin liman ya ɗago daga ruku’u, ka sami raka’ar.',
    ],
  },

  // ================= AZUMI & ZAKKA (13 - 18) =================
  {
    id: 'qa-13',
    number: 13,
    category: 'azumi_zakka',
    categoryLabel: 'Azumi & Zakka',
    question: 'Shin allura (injection), maganin asma (inhaler), ko ɗigon ido/kunne suna karya azumi?',
    shortAnswer: 'Allurar magani (wanda ba abinci/ruwa/drip ba) da ɗigon ido/kunne ba sa karya azumi; allurar ƙarin ruwa (glucose/drip) tana karya azumi.',
    detailedAnswer: [
      'Malaman fiqhu na zamani (kamar Majma’ al-Fiqh al-Islami da Ibn Uthaymin) sun raba allura gida biyu: (1) Allurar magani a tsoka ko jijiya (kamar maganin zazzabi ko ciwo ko vaccine) ba ta karya azumi domin ba abinci ba ce kuma ba ta wucewa ta hanyar ciki. (2) Allurar abinci da ƙarin ruwa (IV drip / glucose) tana karya azumi domin tana maye gurbin abinci da abin sha.',
      'Maganin asma (Inhaler): mafi rinjayen malamai na zamani (ciki har da Ibn Baz da Ibn Uthaymin) sun ce ba ya karya azumi domin iska ce kawai da ke shiga huhu don buɗe numfashi, ba abinci ba ce.',
      'Ɗigon ido ko kunne: ba sa karya azumi. Ɗigon hanci kuwa: yana iya wucewa ya sauka maƙogwaro zuwa ciki, don haka a guje shi lokacin azumi sai don lalura.',
    ],
  },
  {
    id: 'qa-14',
    number: 14,
    category: 'azumi_zakka',
    categoryLabel: 'Azumi & Zakka',
    question: 'Idan mutum ya yi mafarki (Ihtilam) da rana a watan Ramadan, shin azuminsa ya karye?',
    shortAnswer: 'A’a, azuminsa yana nan lafiya domin mafarki ba ya ƙarƙashin ikon mutum.',
    detailedAnswer: [
      'Idan mai azumi ya yi bacci ya yi mafarki maniyyi ya fita, azuminsa bai karye ba ko kaɗan, saboda Allah Ya ɗauke wa mai bacci alƙalami har sai ya farka. Abin da zai yi kawai shi ne ya tashi ya yi wankan janaba ya ci gaba da azuminsa.',
      'Wanda ke karya azumi shi ne fitar da maniyyi da gangan da hannu (Istimna’) ko da saduwa da iyali; haka nan saduwa da iyali da gangan da rana a Ramadan tana jawo ramako da babbar kaffara (’yanta bawa, ko azumin wata biyu a jere, ko ciyar da miskini 60).',
    ],
  },
  {
    id: 'qa-15',
    number: 15,
    category: 'azumi_zakka',
    categoryLabel: 'Azumi & Zakka',
    isComplex: true,
    question: 'Yaya ake fitar da Zakkar kuɗin albashi ko kuɗin da ake ta tarawa a banki?',
    shortAnswer: 'Idan kuɗin ya kai Nisabi (darajar gram 85 na zinari) kuma ya cika shekarar Hijira guda (Hawl) a hannunka, za ka fitar da kashi 2.5% (rub’ul ushr).',
    detailedAnswer: [
      'Sharuɗɗan Zakkar kuɗi guda biyu ne: (1) Ya kai Nisabi: darajar gram 85 na zinari (ko gram 595 na azurfa a wurin wasu malamai, amma mafi yawan malamai na zamani sun rinjayar da zinari ko wanda ya fi amfanin talakawa); (2) Ya yi shekarar Hijira ɗaya (watanni 12 na wata — kwanaki 354) bai faɗi ƙasa da Nisabi ba.',
      'Idan kana da albashin da kake tarawa a kowane wata, hanya mafi sauƙi da aminci ita ce ka saita rana guda ta Hijira a kowace shekara (misali 1 ga Ramadan): idan ranar ta zo, ka duba jimlar dukkan kuɗin da ka mallaka (bayan cire bashi na gaggawa da ke kanka), idan ya kai Nisabi ka fitar da 2.5% (ka raba kuɗin da 40)! Wannan yana sauƙaƙa lissafi kuma yana kiyaye haƙƙin mabuƙata.',
    ],
    nuanceNote:
      'Gidan da kake zaune, motar hawa ta yau da kullum, da kayan gida ba sa da Zakka. Zakka tana kan tsabar kuɗi, zinari/azurfa, kayan kasuwanci, amfanin gona, da dabbobin kiwo ne.',
  },
  {
    id: 'qa-16',
    number: 16,
    category: 'azumi_zakka',
    categoryLabel: 'Azumi & Zakka',
    question: 'Shin yana halatta a ba wa iyaye, ’ya’ya, ko matar aure Zakka? Yaya ’yan’uwa (kamar ƙani ko yaya)?',
    shortAnswer: 'Ba a ba wa iyaye (uwaye/kakanni), ’ya’ya (jikoki), ko mata Zakka domin ciyar da su wajibi ne a kanka; amma ya halatta a ba wa ’yan’uwa da baffanni idan talakawa ne.',
    detailedAnswer: [
      'Ƙa’idar shari’a ita ce: duk wanda ciyar da shi wajibi ne a kanka (Usul: iyaye da kakanni; Furu’: ’ya’ya da jikoki; da matar ka), ba za ka iya ba su Zakkar dukiyarka don su ci abinci ko sutura ba, domin hakan zai zama kamar kana kare dukiyarka ne.',
      'Amma ya halatta ka ba wa ’yan’uwanka (ƙani, yaya, ƙanwa, yaya mace), baffanni, gwaggonni, da surukai idan suna cikin mabuƙata (Fuqara ko Masakin) kuma ba ciyar da su ke kanka ba; ma ba su ya fi ba wa bare saboda ya haɗa abubuwa biyu: Sadaƙa (Zakka) da Sada zumunci!',
    ],
  },
  {
    id: 'qa-17',
    number: 17,
    category: 'azumi_zakka',
    categoryLabel: 'Azumi & Zakka',
    question: 'Idan mutum ya yi amai da gangan ko ba da gangan ba yayin azumi, mene ne hukuncinsa?',
    shortAnswer: 'Wanda amai ya rinjaye shi ba da gangan ba azuminsa yana nan lafiya; wanda ya saka yatsa ya yi amai da gangan dole ya rama.',
    detailedAnswer: [
      'Annabi ﷺ ya ce: “Duk wanda amai ya rinjaye shi (ba da gangan ba) to babu ramako a kansa; amma wanda ya jawo amai da gangan, to ya rama (wannan rana).” (Abu Dawud da Tirmidhi).',
      'Kula: idan amai ya zo wa mutum, kada ya haɗiye shi da gangan; ya tofar da shi ya kurkure bakinsa da hankali.',
    ],
  },
  {
    id: 'qa-18',
    number: 18,
    category: 'azumi_zakka',
    categoryLabel: 'Azumi & Zakka',
    question: 'Yaushe ake ramakon azumin Ramadan? Shin ya halatta a yi Sittin Shawwal (azumin 6) kafin a gama ramako?',
    shortAnswer: 'Akwai saɓani: mafi aminci da cikar lada shi ne a fara gama ramakon farilla sannan a yi azumin shida na Shawwal.',
    detailedAnswer: [
      'Hadisin Annabi ﷺ ya ce: “Duk wanda ya yi azumin Ramadan, sannan ya biye masa da kwana shida na Shawwal, kamar ya yi azumin shekara ce gaba ɗaya.” (Sahih Muslim).',
      'Idan mace ko mutum yana da bashin azumin Ramadan, mafi rinjayen malamai (kamar Ibn Baz da Ibn Uthaymin) sun ce ya fara biyan farilla tukuna don hadisin ya ce “wanda ya yi azumin Ramadan...”, sa’an nan ya yi shidan Shawwal. Amma idan ramakon yana da yawa sosai har Shawwal ya kusa ƙarewa, wasu malamai sun halatta a fara yin shidan kafin watan ya fita, a rama farillar kafin Ramadan na gaba (ra’ayin Aishah ra inda take ramawa a Sha’ban).',
    ],
  },

  // ================= MU'AMALA & KUDI (19 - 24) =================
  {
    id: 'qa-19',
    number: 19,
    category: 'muamala',
    categoryLabel: 'Mu’amala & Kuɗi',
    question: 'Mene ne hukuncin karɓar rance mai ruwa (bank loan) ko sanya kuɗi a asusun da ke ba da riba (interest)?',
    shortAnswer: 'Riba (ruwa) haramun ce mummuna a Alƙur’ani da Sunnah, ko da ƙarama ce; ba ta halatta sai ga wanda ya shiga matsananciyar lalurar rayuwa ta gaskiya.',
    detailedAnswer: [
      'Allah Ya yi gargaɗi mai tsauri game da riba fiye da sauran zunubai: Ya kira masu cin riba da cewa su shirya wa yaƙi daga Allah da ManzonSa (Al-Baqarah: 279). Annabi ﷺ ya tsine wa mai cin riba, mai ciyar da ita (mai ranta da ruwa), mai rubuta ta, da shaidunta guda biyu (Sahih Muslim).',
      'Don haka rance mai ruwa don faɗaɗa kasuwanci, sayen mota mai tsada, ko gina gida haramun ne! Madadinsa shi ne neman hanyar halal kamar Murabahah, Musharakah, bankunan Musulunci ingantattu, ko neman rance marar ruwa (Qard Hasan). Idan ribar banki ta shigo asusunka ba tare da sonka ba, kada ka ci ta kuma kada ka bar wa bankin riba; ka fitar da ita zuwa amfanin al’umma (kamar gyaran hanya ko rijiyar ruwa) ba da niyyar lada ba sai don tsarkake dukiyarka.',
    ],
    dalili: {
      arabic: 'وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا',
      source: 'Surah Al-Baqarah (2:275)',
      hausaTranslation: '“Alhali Allah Ya halatta ciniki kuma Ya haramta riba (ruwa).”',
    },
  },
  {
    id: 'qa-20',
    number: 20,
    category: 'muamala',
    categoryLabel: 'Mu’amala & Kuɗi',
    isComplex: true,
    question: 'Idan mutum ya tara dukiya ta hanyar haram (kamar zamba, caca, ko riba) sannan ya tuba, yaya zai yi da kuɗin?',
    shortAnswer: 'Idan kuɗin ya fito daga cin haƙƙin wani (kamar sata ko zamba), dole a mayar wa mai shi; idan daga ciniki/sana’a ta haram ne (kamar riba/giya/caca), ya rabu da ita ya ba da ita amfanin jama’a.',
    detailedAnswer: [
      'Akwai rabe-rabe guda biyu: (1) Dukiyar da aka ɗauka ba da izinin mai ita ba (sata, zamba, cin amana, cin hanci): tuba ba ta cika sai an mayar wa mai dukiyar ko magadansa (ko a nemi yafiyarsa). Idan an rasa shi gaba ɗaya an yi iyakar bincike, sai a yi sadaƙa da ita da sunansa.',
      '(2) Dukiyar da aka samu da yarjejeniyar biyu ta haram (kamar riba, caca, ko siyar da giya): babu buƙatar mayar wa wanda ya ci haram ɗin tare da kai; sai ka yi tuba ka rabu da wannan kuɗin ta hanyar amfanin al’umma ko mabuƙata ba da niyyar ladan sadaƙa ba, sai dai ladan tuba. Abin da ka ci a baya kafin ka san hukuncin haramcin (a cikin riba), Allah Ya yafe maka (Al-Baqarah: 275).',
    ],
  },
  {
    id: 'qa-21',
    number: 21,
    category: 'muamala',
    categoryLabel: 'Mu’amala & Kuɗi',
    question: 'Shin cinikin online, dropshipping, ko sayar da abin da ba ya hannunka ya halatta?',
    shortAnswer: 'Cinikin online yana halatta matuƙar babu yaudara, babu haram, kuma ya cika sharuɗɗan “Salam” ko “Wakalah” (wakilci).',
    detailedAnswer: [
      'Annabi ﷺ ya hana sayar da abin da ba ka mallaka ba (Hakim bn Hizam, Abu Dawud). Amma shari’a ta tanadi hanyoyi biyu na halal ga masu cinikin online ko dropshipping:',
      '(1) Bay’ as-Salam: Ka siffanta kayan sosai (nau’i, girma, launi, lokacin kawowa), ka karɓi cikakken kuɗin a gaba, sannan ka sayo kayan daga ko’ina ka cika alƙawari (ba za ka tilasta wa mai siye wani abu takamaimai daga wani shago da ba ka mallaka ba); (2) Wakalah / Dillanci: Ka gaya wa mai siye gaskiya cewa kai wakili ne ko dillali, zai ba ka ladan aiki ko ka sayo masa daga mai kayan. Haramun ne ka yaudari mutum ka yi masa ƙaryar kana da kayan alhali ba ka da shi.',
    ],
  },
  {
    id: 'qa-22',
    number: 22,
    category: 'muamala',
    categoryLabel: 'Mu’amala & Kuɗi',
    isComplex: true,
    question: 'Mene ne hukuncin kuɗin intanet (Cryptocurrency) da cinikin Forex?',
    shortAnswer: 'Dole a bincika kowane irin ciniki daban: duk abin da ya ƙunshi riba (swap), caca (gambling/leverage), ko sayar da abin da ba ka mallaka ba (futures/margin) haramun ne.',
    detailedAnswer: [
      'Malaman fiqhu na zamani suna duba ainihin aikin da mutum ke yi: (1) Forex da leverage/margin da swap (riba ta dare): mafi yawan malamai da cibiyoyin fatawa sun haramta saboda haɗuwa da riba, caca, da rashin mallakar ainihin kuɗin lokacin musayar (Taqabud).',
      '(2) Cryptocurrency (kamar Bitcoin): akwai saɓani mai ƙarfi. Wasu malamai da cibiyoyi (kamar Dar al-Ifta ta Masar) sun haramta saboda tsananin haɗari (Gharar), rashin sanin tushe, da amfani da shi a caca; wasu masu bincike na fiqhu kuma sun halatta siyan sahihiyar crypto ta “spot” (mallaka ta gaskiya ba leverage ba) idan gwamnatin ƙasa ba ta haramta ba kuma babu amfani da haramtaccen aiki (kamar caca ko riba).',
    ],
    nuanceNote:
      'Kiyaye kanka daga “shubuha” da caca mai sunan “trading”: inda ake yin alƙawarin riba babba cikin kwana biyu ba tare da aiki ko kaya ba, mafi yawa yaudara ce (Ponzi scheme) ko caca.',
  },
  {
    id: 'qa-23',
    number: 23,
    category: 'muamala',
    categoryLabel: 'Mu’amala & Kuɗi',
    question: 'Shin yana halatta mai sayar da kaya ya ƙara farashi idan zai sayar da bashi (installment)?',
    shortAnswer: 'Eh, ya halatta a wurin jumhurin malamai matuƙar an ƙulla farashi ɗaya bayyananne lokacin ciniki kuma ba a ƙara tara idan an yi jinkirin biya ba.',
    detailedAnswer: [
      'Idan mai shago ya ce: “Idan tsabar kuɗi ne Naira 100,000, idan bashi na wata shida ne Naira 120,000”, sannan mai siye ya zaɓi bashin Naira 120,000 ya yarda kafin su rabu, wannan cinikin halal ne a wurin mazhabobi huɗu.',
      'Abin da ya haramta kuma yake zama riba shi ne: idan lokacin biya ya cika mai siye bai samu kuɗin ba, mai sayarwa ya ce masa “tunda ka ƙara lokaci, za ka ƙara Naira 10,000!” Wannan ita ce ribar jahiliyya.',
    ],
  },
  {
    id: 'qa-24',
    number: 24,
    category: 'muamala',
    categoryLabel: 'Mu’amala & Kuɗi',
    question: 'Idan mutum ya yi bashi kuma mai bashin ya rasu ko ya ɓace ba a gan shi ba, yaya zai biya?',
    shortAnswer: 'Idan ya rasu ka ba wa magadansa (’ya’yansa/matarsa/iyayensa); idan ya ɓace ka yi iyakar nema, in ba a gan shi ba ka yi sadaƙa da kuɗin da sunansa.',
    detailedAnswer: [
      'Bashi haƙƙin bawa ne da ba ya faɗuwa ko da mutum ya mutu ko ya tafi Hajji. Idan mai bashin ya rasu, dukiyarsa ta koma mallakin magadansa—ka kai musu kuɗin ka sanar da su cewa bashin mahaifinsu/ɗan’uwansu ne.',
      'Idan kuma ka neme shi iya iyawarka tsawon lokaci ba ka sami labarinsa ko magadansa ba, sai ka fitar da kuɗin ka yi sadaƙa ga mabuƙata da niyyar ladan ya kai masa. Idan wata rana ya dawo, sai ka sanar da shi; in ya yarda ya ƙyale, in bai yarda ba sai ka biya shi kuɗinsa (sadakar ta zama taka).',
    ],
  },

  // ================= IYALI & DABI'A (25 - 30) =================
  {
    id: 'qa-25',
    number: 25,
    category: 'iyali',
    categoryLabel: 'Iyali & Ɗabi’a',
    question: 'Shin aure yana inganta ba tare da izinin waliyin mace ba?',
    shortAnswer: 'A wurin jumhurin malamai (Maliki, Shafi’i, Hanbali), aure ba ya inganta ba tare da Waliyyi (kamar uba ko ɗan’uwa) da shaidu biyu masu adalci ba.',
    detailedAnswer: [
      'Annabi ﷺ ya ce: “Babu aure sai da Waliyyi.” (Abu Dawud da Tirmidhi). A wani hadisin kuma ya ce: “Duk macen da ta aurar da kanta ba tare da izinin waliyinta ba, to aurenta ɓatacce ne, ɓatacce ne, ɓatacce ne.”',
      'Sai dai ya haramta wa waliyi ya hana mace auren nagartaccen mutum mai addini da ɗabi’a ba tare da dalilin shari’a ba (Adhl). Idan waliyi ya ƙi amincewa saboda ƙabilanci ko rashin dalili bayan an yi nasiha, mace tana iya kai ƙara ga Alƙali na Musulunci don ya aurar da ita.',
    ],
    dalili: {
      arabic: 'لَا نِكَاحَ إِلَّا بِوَلِيٍّ',
      source: 'Sunan Abi Dawud (2085) da Tirmidhi',
      hausaTranslation: '“Babu aure (ingantacce) sai da Waliyyi.”',
    },
  },
  {
    id: 'qa-26',
    number: 26,
    category: 'iyali',
    categoryLabel: 'Iyali & Ɗabi’a',
    isComplex: true,
    question: 'Idan miji ya saki matarsa saki uku (3) a lokaci guda cikin fushi, shin ya zama uku ko ɗaya?',
    shortAnswer: 'Wannan babbar mas’ala ce mai saɓani: Mazhabobi huɗu sun ɗauke shi uku; Ibn Taymiyyah da Ibn al-Qayyim da wasu malamai sun ɗauke shi saki ɗaya (bisa hadisin Ibn Abbas a Sahih Muslim).',
    detailedAnswer: [
      'A zamanin Annabi ﷺ da Abubakar da farkon zamanin Umar (ra), ana ɗaukar saki uku da aka faɗa a lafazi guda (kamar “na sake ki uku”) a matsayin saki ɗaya ne. Amma Umar (ra) ya zartar da shi uku ne daga baya don tsawatar da mutane saboda sun fara wasa da saki.',
      'Haka nan game da sakin da aka yi cikin tsananin fushi: idan fushin ya kai matsayin da mutum ba ya san abin da yake faɗa ba (kamar hauka/ruɗewa), sakin bai faɗi ba a wurin malamai masu yawa. Saboda muhimmancin mas’alar iyali da jinsin ’ya’ya, dole ne a je wurin malamai ko kotun shari’a su ji maganar miji da mata dalla-dalla kafin yanke hukunci!',
    ],
    nuanceNote:
      'Gargaɗi ga maza: Kada a yi wasa da kalmar saki ko da cikin wasa, domin Annabi ﷺ ya ce abubuwa uku gaskiyarsu gaskiya ce kuma wasansu gaskiya ce: Aure, Saki, da Kome!',
  },
  {
    id: 'qa-27',
    number: 27,
    category: 'iyali',
    categoryLabel: 'Iyali & Ɗabi’a',
    question: 'Idan iyaye suka umarci ɗansu da wani abu da ya saɓa wa shari’a, yaya zai yi?',
    shortAnswer: 'Babu biyayya ga kowace halitta a cikin saɓa wa Allah; amma ya ci gaba da yi musu kyakkyawar mu’amala da ladabi a cikin duniya.',
    detailedAnswer: [
      'Haƙƙin iyaye shi ne mafi girma bayan haƙƙin Allah da ManzonSa. Dole ne a girmama su, a ciyar da su, a bi su a dukkan abin da bai saɓa wa addini ba. Amma idan suka umarci mutum da shirka, barin Sallah, cire hijabi, ko cin riba, to ba zai yi musu biyayya a wannan laifin ba.',
      'Duk da haka, rashin biyayya a wannan laifin ba ya ba wa ɗa damar yi musu tsawa ko rashin kunya! Sai ya ce musu a hankali cikin girmamawa kuma ya ci gaba da kyautata musu da yi musu addu’ar shiriya.',
    ],
    dalili: {
      arabic: 'فَلَا تُطِعْهُمَا ۖ وَصَاحِبْهُمَا فِي الدُّنْيَا مَعْرُوفًا',
      source: 'Surah Luqman (31:15)',
      hausaTranslation: '“To kada ka yi musu biyayya (a kan shirka), amma ka abokance su a duniya da kyautatawa.”',
    },
  },
  {
    id: 'qa-28',
    number: 28,
    category: 'iyali',
    categoryLabel: 'Iyali & Ɗabi’a',
    question: 'Shin yana halatta mutum ya yi wa wani gulma (Ghibah) ko a ambaci laifinsa idan an cuci mutum?',
    shortAnswer: 'Gulma babban zunubi ne haramun; amma shari’a ta halatta faɗar laifin mutum a wurare shida na lalura kamar neman fatawa, shari’a a kotu, ko gargaɗar al’umma daga zalunci.',
    detailedAnswer: [
      'Ma’anar gulma (Ghibah) ita ce ambaton ɗan’uwanka da abin da ba ya so a bayansa ko da kuwa GASKIYA ne (Sahih Muslim). Idan kuwa ƙarya ne, to wannan Kazafi/Buhtan ne wanda ya fi gulma girma!',
      'Malamai (kamar Imam an-Nawawi) sun tattara wurare 6 da ya halatta a faɗi laifin mutum gwargwadon buƙata: (1) Kai ƙarar wanda ya zalunce ka wurin alƙali ko shugaba; (2) Neman taimako don gyara mummunan aiki; (3) Neman fatawa wurin malami; (4) Gargaɗar Musulmai daga sharri (kamar lokacin shawara kan aure ko kasuwanci ko maƙaryaci); (5) Mutumin da yake bayyana laifinsa a fili ba kunya; (6) Siffanta mutum don gane shi (ba don wulaƙantawa ba).',
    ],
  },
  {
    id: 'qa-29',
    number: 29,
    category: 'iyali',
    categoryLabel: 'Iyali & Ɗabi’a',
    question: 'Idan uba ya raba dukiyarsa ko gida ga ’ya’yansa yana da rai, shin ya dace ya ba wa ɗa ɗaya fiye da sauran?',
    shortAnswer: 'A’a, ya wajaba a yi adalci tsakanin ’ya’ya a kyauta; bai halatta a fifita ɗa ɗaya ba tare da dalilin lalura ba.',
    detailedAnswer: [
      'Hadisin Nu’man bn Bashir (Sahih al-Bukhari da Muslim) ya nuna cewa lokacin da mahaifinsa ya ba shi kyautar bawa ya kawo Annabi ﷺ ya yi shaida, Annabi ﷺ ya tambaye shi: “Shin ka ba wa dukkan ’ya’yanka irin wannan?” Ya ce: “A’a.” Sai Annabi ﷺ ya ce: “To ku ji tsoron Allah ku yi adalci tsakanin ’ya’yanku!” ya ƙi yin shaida a kan zalunci.',
      'Amma abin da ya shafi buƙata ta asali (kamar wani ɗa yana da rashin lafiya da ke buƙatar kuɗin asibiti ko kuɗin makaranta), wannan ciyarwa ce ta buƙata ba kyauta ba—ana ba wa kowane ɗa gwargwadon buƙatarsa.',
    ],
  },
  {
    id: 'qa-30',
    number: 30,
    category: 'iyali',
    categoryLabel: 'Iyali & Ɗabi’a',
    question: 'Mene ne hukuncin ɗaukar hoton mutum a waya ko amfani da shafukan sada zumunta (social media)?',
    shortAnswer: 'Hoton da ake ɗauka da kyamara ko waya yana da saɓani tsakanin malamai; mafi rinjayen malamai na zamani sun halatta don buƙata (ID, ilimi, labari), yayin da zana hoto da hannu (siffofi masu rai) yake haramun.',
    detailedAnswer: [
      'Zana siffofin mutane da dabbobi da hannu ko sassaka gunki haramun ne saboda hadisai masu tsauri a Bukhari da Muslim game da masu zane (Musawwirun). Game da hoton kyamara (photography): wasu malamai (kamar Ibn Baz) sun sanya shi cikin hani sai don lalura; wasu malamai masu girma (kamar Ibn Uthaymin da Majma’ al-Fiqh) sun ce kyamara ba zane ba ce, tana riƙe inuwa ne kamar madubi, don haka ya halatta idan abin da aka ɗauka ba ya ɗauke da haram (kamar tsiraici, batsa, ko alfahari).',
      'Shafukan sada zumunta (WhatsApp, Facebook, TikTok, YouTube) kayan aiki ne: idan aka yi amfani da su don yada Tauhidi, Alƙur’ani, ilimi, da ciniki na halal, suna da lada; idan don gulma, ƙarya, yaɗa hotunan da suka saɓa wa shari’a, ko ɓata lokaci, sukan zama zunubi.',
    ],
  },

  // ================= MASU SARKAKIYA / COMPLEX (31 - 36) =================
  {
    id: 'qa-31',
    number: 31,
    category: 'sarkakiya',
    categoryLabel: 'Masu Sarƙaƙiya',
    isComplex: true,
    question: 'Idan Allah Ya riga Ya ƙaddara komai kafin halittarmu, me ya sa za a yi mana hisabi a kan zunubanmu?',
    shortAnswer: 'Saboda Allah Ya ba mu zaɓi da nufi da iko, kuma ilimin Allah ba ya tilasta mutum yin laifi; muna aikata abu ne da son ranmu sannan Allah Ya yi mana hisabi da adalci.',
    detailedAnswer: [
      'Wannan ita ce tambayar da take rikita mutane da yawa. Ka yi la’akari da wannan misali mai sauƙi: idan malami mai hazaƙa ya san wane ɗalibi ne zai ci jarabawa da wanda zai faɗi saboda sanin karatunsu, ya rubuta hakan a takarda kafin jarabawar—shin rubutun malamin ne ya tilasta wa ɗalibin faɗuwa? A’a! Rubutunsa yana nuna iliminsa ne kawai; ɗalibin ne ya zaɓi rashin karatu.',
      'Allah Maɗaukaki iliminSa cikakke ne: Ya san abin da kowa zai zaɓa kafin a halicce shi, sai Ya rubuta a Lawhul Mahfuz. Amma mu, a lokacin aikata aiki (kamar Sallah ko sata), babu wanda yake tilasta mana! Muna iya zaɓar gaskiya ko ƙarya. Shi ya sa idan wani ya mare ka ko ya sace kuɗinka, ba za ka ce “ai ƙaddara ce ba ni da damar jin haushi” ba! Allah ne Mafi adalci; ba Ya zaluntar kowa ko da nauyin zarra.',
    ],
    dalili: {
      arabic: 'فَمَن شَاءَ فَلْيُؤْمِن وَمَن شَاءَ فَلْيَكْفُرْ',
      source: 'Surah Al-Kahf (18:29)',
      hausaTranslation: '“To wanda ya so ya yi imani, wanda ya so kuwa ya kafirta (tare da gargaɗin sakamakon kowane zaɓi).”',
    },
  },
  {
    id: 'qa-32',
    number: 32,
    category: 'sarkakiya',
    categoryLabel: 'Masu Sarƙaƙiya',
    isComplex: true,
    question: 'Mene ne hukuncin mutumin da ya mutu bai taɓa jin labarin Musulunci ko Annabi Muhammadu ﷺ ba (Ahlul-Fatrah)?',
    shortAnswer: 'Allah ba Ya azabtar da wanda sako bai taɓa isa gare shi ba; a Ranar Ƙiyama Allah zai jarraba su da adalcinSa.',
    detailedAnswer: [
      'Aƙidar adalcin Allah ta tabbata a cikin Alƙur’ani: Allah ba Ya azabtar da kowa sai bayan an aiko masa Manzo da sako bayyananne. Waɗanda suka rayu a zamanin da babu Annabi ko a wuri mai nisa da ba su taɓa jin saƙon Musulunci ba (ko sun ji shi a karkace sosai ba yadda yake ba), ana kiran su Ahlul-Fatrah.',
      'Ingantattun hadisai (kamar a Musnad Ahmad) sun nuna cewa a Ranar Alƙiyama za a jarraba su ta hanyar umarnin Allah; wanda ya yi biyayya zai shiga Aljanna, wanda ya ƙi zai shiga Wuta. Amma duk wanda ya ji saƙon Annabi Muhammadu ﷺ a bayyane sannan ya ƙi karɓa saboda girman kai ko son rai, wannan hujja ta tsaya a kansa.',
    ],
    dalili: {
      arabic: 'وَمَا كُنَّا مُعَذِّبِينَ حَتَّىٰ نَبْعَثَ رَسُولًا',
      source: 'Surah Al-Isra (17:15)',
      hausaTranslation: '“Kuma Ba Mu kasance Masu yin azaba ba har sai Mun tayar da Manzo (mun isar da sako).”',
    },
  },
  {
    id: 'qa-33',
    number: 33,
    category: 'sarkakiya',
    categoryLabel: 'Masu Sarƙaƙiya',
    isComplex: true,
    question: 'Mene ne bambanci tsakanin cewa “wannan aikin kafirci ne” da cewa “Wane kafiri ne” (Takfir)?',
    shortAnswer: 'Zancen gaba ɗaya (ƙa’ida) ya bambanta da hukunta mutum takamaimai; ba a kafirta takamaiman Musulmi sai an kafa masa hujja kuma an cire hanai (kamar jahilci ko kuskure).',
    detailedAnswer: [
      'Malaman Ahlus-Sunnah sun raba Takfir gida biyu: (1) Takfir al-Mutlaq: bayyana hukuncin aiki ko magana (misali: “wanda ya yi wa Alƙur’ani ba’a ko ya roƙi gunki ya yi kafirci”). Wannan aikin malamai ne don gargaɗi.',
      '(2) Takfir al-Mu’ayyan: nuna takamaiman mutum Musulmi a ce “kai kafiri ne”. Wannan babban haɗari ne! Annabi ﷺ ya ce: “Duk wanda ya kira ɗan’uwansa ‘Ya kafiri’, to ɗaya daga cikinsu ya koma da ita.” (Bukhari da Muslim). Kafin a hukunta takamaiman mutum, dole ne a bincika: shin ya san gaskiya kuma an kafa masa hujja? Ko kuwa saboda jahilci, kuskure, tilastawa, ko mummunar fassara (ta’wil) ne? Wannan aikin manyan malamai da alƙalai ne, ba na matasa a shafukan sada zumunta ba.',
    ],
  },
  {
    id: 'qa-34',
    number: 34,
    category: 'sarkakiya',
    categoryLabel: 'Masu Sarƙaƙiya',
    isComplex: true,
    question: 'Shin yana halatta a yi amfani da magani ko turaren da ke ɗauke da sinadarin “alcohol”?',
    shortAnswer: 'Turare mai alcohol (na waje, ba abin sha ba) ya halatta a wurin mafi yawan malamai na zamani; maganin sha mai yawan alcohol yana haramta sai in babu madadinsa na halal a lalura.',
    detailedAnswer: [
      'Giyar (Khamr) haramun ce sha da mu’amala da ita. Game da turare (perfumes) da sanitizers na waje: abin da ake sawa a ciki (ethanol/isopropyl) sinadari ne mai tsabta ba giyar inabi/abinci ba ce, kuma ana amfani da shi a wajen jiki ba a sha ba. Malaman fiqhu masu yawa (ciki har da Ibn Uthaymin a maganarsa ta ƙarshe game da abin shafa) sun ce ba ya najasta tufafi ko hana Sallah; ko da yake barinsa don tsantseni ga wanda ya damu yana da kyau.',
      'Amma maganin sha (kamar cough syrup): idan akwai maganin da ba shi da alcohol, dole a zaɓi marar alcohol; idan ba madadinsa kuma adadin alcohol ɗin ƙarami ne sosai don narke maganin kawai ba ya bugarwa ko an sha da yawa, ya halatta don magani da lalura.',
    ],
  },
  {
    id: 'qa-35',
    number: 35,
    category: 'sarkakiya',
    categoryLabel: 'Masu Sarƙaƙiya',
    isComplex: true,
    question: 'Mece ce mafita idan mutum ya yi ta tuba daga zunubi guda, amma yana sake komawa kansa?',
    shortAnswer: 'Kada ka yanke ƙauna daga rahamar Allah! Duk lokacin da ka faɗi, gaggauta sake tuba, ka canza muhalli da abokai, kuma ka toshe sababin da ke jawo ka ga zunubin.',
    detailedAnswer: [
      'Shaiɗan yana yaudarar mutum ta hanya biyu: idan zai yi zunubi ya ce “Allah Mai gafara ne”; idan ya gama ya ce “Allah ba zai taɓa gafarta maka ba don ka sake yi!” Dukansu ƙarya ne.',
      'Hadisin Qudsi a Sahih al-Bukhari da Muslim ya ba da labarin bawan da ya yi zunubi ya ce: “Ya Allah ka gafarta mini.” Allah Ya gafarta masa. Ya sake yi ya nemi gafara, Allah Ya gafarta masa har sau uku; sai Allah Ya ce: “BawaNa ya san yana da Ubangijin da ke gafarta zunubi kuma Yana kama wa da shi; to Na gafarta wa bawaNa!” Wannan yana nuna cewa matuƙar kana nadama da gaske ba ka daina komawa ga Allah ba, ƙofar tuba a buɗe take har fitowar rana daga yamma ko garin mutuwa.',
    ],
    dalili: {
      arabic: 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ',
      source: 'Surah Az-Zumar (39:53)',
      hausaTranslation: '“Ka ce: Ya bayinA waɗanda suka yi ɓarna a kan kawunansu, kada ku yanke ƙauna daga rahamar Allah.”',
    },
  },
  {
    id: 'qa-36',
    number: 36,
    category: 'sarkakiya',
    categoryLabel: 'Masu Sarƙaƙiya',
    isComplex: true,
    question: 'Yaya ake fassara mafarki? Shin kowane mafarki mai ban tsoro zai faru?',
    shortAnswer: 'A’a! Mafarki uku ne: wahayi mai kyau daga Allah, waswasi mai tsoro daga shaiɗan (ba ya faruwa in an nemi tsari), da zancen zuci na abin da mutum ya wuni yana tunani.',
    detailedAnswer: [
      'Annabi ﷺ ya koyar da mu hanyar mu’amala da mafarki a Sahih al-Bukhari da Muslim: (1) Idan ka ga mafarki MAI KYAU: ya fito ne daga Allah; ka gode wa Allah, kuma kada ka faɗa shi sai ga wanda yake sonka ko malami mai hikima.',
      '(2) Idan ka ga mafarki MARA KYAU (mai ban tsoro): daga shaiɗan ne don ya sanya maka baƙin ciki! Ka tofar (busa iska kaɗan) sau uku zuwa hagunka, ka nemi tsarin Allah daga shaiɗan da sharrin mafarkin sau uku, ka canza ɓangaren kwanciyarka (ko ka tashi ka yi Sallah raka’a biyu), kuma KADA KA FAƊA WA KOWA shi—idan ka yi haka, ba zai taɓa cutar da kai ba!',
      'Haka nan kula: kada a yi wa kowa fassarar mafarki ko a ba da ita ga jahilai masu tsorata mutane cewa “wani na maka sihiri”; fassarar mafarki ilimi ne mai nauyi da ke buƙatar hikima.',
    ],
  },

  // ================= MATSALOLIN MATA, JINI, CIKI, HAIHUWA & AURE (37 - 50) =================
  {
    id: 'qa-37',
    number: 37,
    category: 'mata_aure',
    categoryLabel: 'Mata & Aure',
    question: 'Menene bambanci tsakanin jinin Haila (Haid), jinin Biƙi (Nifas), da jinin Istihadah (jinin cuta)?',
    shortAnswer: 'Haila jini ne na al’ada kowane wata; Nifas jini ne da ke zuba bayan haihuwa; Istihadah kuwa jini ne na rashin lafiya ko jijiya wanda baya hana Sallah ko Azumi.',
    detailedAnswer: [
      'Fahimtar wannan bambanci wajibi ne ga kowace mace Musulma domin hukunce-hukuncen Sallah, Azumi, da zaman aure sun dogara a kansa:',
      '1. Haila (Haid): Jini ne na halitta da ke fito wa daga mahaifa a lokaci sananne kowane wata (yawanci baƙi ko ja mai duhu da wari na musamman). Yana hana Sallah, Azumi (daga baya za a rama Azumi, ba a rama Sallah), saduwa da miji, da dawafi a Ka’aba.',
      '2. Nifas (Jinin Biƙi): Jini ne da ke fita bayan haihuwa ko ɓarin ciki idan halittar yaro ta fara bayyana. Mafi yawan kwanakinsa kwana 40 ne (a wurin mazhabar Maliki da Shafi’i har zuwa 60 idan jinin bai yanke ba), amma babu mafi ƙarancin kwanaki—da zarar jinin ya yanke gaba ɗaya (koda kwana 10 ne), mace za ta yi wanka ta koma Sallah da Azumi.',
      '3. Istihadah (Jinin Cuta): Jini ne da ke ci gaba da zuba bayan kwanakin al’ada sun cika ko a lokacin da ba na al’ada ba (yawanci ja mai haske). Ba ya hana Sallah, Azumi, ko saduwa! Abin da mace mai Istihadah za ta yi shi ne: ta wanke jinin, ta sanya abin tarewa (pad), ta yi alwala a kowane lokacin Sallah (bayan lokacin ya shiga), sannan ta yi Sallarta.',
    ],
    dalili: {
      arabic: 'فَإِذَا أَقْبَلَتْ حَيْضَتُكِ فَدَعِي الصَّلَاةَ، وَإِذَا أَدْبَرَتْ فَاغْسِلِي عَنْكِ الدَّمَ وَصَلِّي',
      source: 'Sahih al-Bukhari (228) da Sahih Muslim',
      hausaTranslation: '“Idan hailarki ta zo ki bar Sallah; idan ta wuce (kika tsarkaka) ki wanke jinin ki yi Sallah.”',
    },
  },
  {
    id: 'qa-38',
    number: 38,
    category: 'mata_aure',
    categoryLabel: 'Mata & Aure',
    question: 'Shin mace mai haila ko biƙi tana iya karanta Alƙur’ani, zikiri, da addu’a? Yaya taɓa Mushafi?',
    shortAnswer: 'Ta halatta ta yi dukkan zikiri, addu’a, da sauraron Alƙur’ani; karanta Alƙur’ani da ka (ba tare da taɓa Mushafi kai tsaye ba) ya halatta a ra’ayin Malikiyyah da Ibn Taymiyyah idan akwai buƙata.',
    detailedAnswer: [
      'Akwai saɓani tsakanin malamai: (1) Taɓa Mushafin Alƙur’ani kai tsaye ba tare da shamaki ba (kamar safar hannu ko kyalle): jumhurin malamai sun hana ga mai haila da mai janaba, yayin da karatun Alƙur’ani a waya/app (kamar Ɗalibin Sunnah) ko da safar hannu yake halatta a wurin mafi yawan malamai na zamani domin waya ba Mushafi ba ce.',
      '(2) Karanta Alƙur’ani da baki ba tare da taɓa Mushafi ba: Mazhabar Malikiyyah, Ibn Hazm, da Imam Ibn Taymiyyah sun halatta wa mace mai haila ta karanta Alƙur’ani da haddarta (musamman idan tana tsoron mantawa ko tana koyarwa ko jarabawa), saboda haila tana daɗe (kwanaki 5–7 ko Nifas 40) sabanin janaba wadda za a iya wankewa nan take.',
      'Kuma babu saɓani cewa mace mai haila tana iya yin dukkan Azkar na safe da yamma, Istighfar, Tasbih, Salawat, da sauran addu’o’i!',
    ],
  },
  {
    id: 'qa-39',
    number: 39,
    category: 'mata_aure',
    categoryLabel: 'Mata & Aure',
    isComplex: true,
    question: 'Idan mace mai ciki ko mai shayarwa ta ji tsoron kanta ko ɗanta a Ramadan, za ta rama azumin ne ko ta ciyar da miskinai (Fidyah)?',
    shortAnswer: 'Dukansu suna da rangwamen shan ruwa: a wurin mafi yawan malamai (Shafi’i, Hanbali, Hanafi, Maliki) za su rama azumin bayan sun samu sauƙi; Ibn Abbas da Ibn Umar kuma sun ce ciyar da miskini guda a kowace rana ya wadatar.',
    detailedAnswer: [
      'Annabi ﷺ ya ba wa mai ciki da mai shayarwa rangwamen ajiye azumi idan azumin zai cutar da ita ko jaririnta (Sunan Abi Dawud da Tirmidhi). Sabanin ya shafi yadda za a biya:',
      '1. Ra’ayin Jumhurin Malamai (Abu Hanifah, Malik, Ahmad, Shafi’i): Idan ta ajiye azumi saboda tsoron lafiyarta (ko lafiyarta da ɗanta), za ta RAMA azumin kawai bayan ta samu dama (kamar mai jinya). A wurin Shafi’i da Hanbali, idan ta ji tsoron ɗanta ne kaɗai (ba kanta ba), za ta rama kuma ta ciyar da miskini guda a kowace rana.',
      '2. Ra’ayin Ibn Abbas da Ibn Umar (ra) da Shaykh al-Albani: Ciyar da miskini guda a kowace rana (kamar rabin sa’i / kimanin mudun-nabi biyu na abincin gari) ya wadatar ba sai ta rama ba, musamman ga matar da ciki da shayarwa suke ta binta jere-jere.',
    ],
    nuanceNote:
      'Idan mace mai ciki ta ji ba za ta sha wahala ba kuma likita ya tabbatar lafiyarta da ta jaririn kalau, to ta yi azuminta.',
  },
  {
    id: 'qa-40',
    number: 40,
    category: 'mata_aure',
    categoryLabel: 'Mata & Aure',
    question: 'Yaushe mace mai haila ko biƙi take gane ta tsarkaka (Jufuf ko Qassatul Bayda)? Kuma yaya ake wankan tsarki?',
    shortAnswer: 'Alamomin tsarki biyu ne: bushewar farji gaba ɗaya (Jufuf) ko fitar farin ruwa mai haske (Al-Qassatul Bayda’). Idan ta tsarkaka kafin fitowar rana ko magriba, ta yi wanka ta yi Sallar wannan lokacin.',
    detailedAnswer: [
      'Mace tana tabbatar da ƙarewar haila ta hanyoyi biyu: (1) Fitar farin ruwa mai kama da madara/farar ƙasa (Al-Qassatul Bayda’); ko (2) Bushewa (Al-Jufuf), wato idan ta sanya farin kyalle ko auduga a bakin farji ta fito fari babu jini ko ruwan ƙasa/rawaya.',
      'Ruwan rawaya (Sufrah) ko na ƙasa (Kudrah): idan suka fita a cikin kwanakin haila ana ɗaukar su haila; idan kuwa suka fita BAYAN mace ta riga ta tsarkaka ta gane alamar tsarki, to ba haila ba ne—kawai ta wanke ta yi alwala ta yi Sallah (Hadisin Ummu Atiyyah a Sahih al-Bukhari).',
      'Wankan tsarki na haila kamar na janaba ne: wanke hannuwa da farji, yin alwala, wanke gashin kai har ruwa ya kai fatar kai (ba dole a warware kitson gashi mai ƙarfi ba matuƙar ruwa ya shiga tushensa — Sahih Muslim), sannan wanke jiki baki ɗaya. Ana so ta sanya miski (turare) a auduga ta goge wurin don kawar da wari.',
    ],
  },
  {
    id: 'qa-41',
    number: 41,
    category: 'mata_aure',
    categoryLabel: 'Mata & Aure',
    isComplex: true,
    question: 'Idan mace ta ga jini a lokacin da take da juna biyu, ko ta yi ɓarin ciki, shin haila ne ko Nifas?',
    shortAnswer: 'Idan ɓarin ciki ya faru bayan halittar yaro ta fara bayyana (yawanci bayan kwanaki 80–90), jinin Nifas ne; kafin haka kuwa (tsoka/gudan jini marar halitta), jinin cuta ne (Istihadah).',
    detailedAnswer: [
      'Game da ɓarin ciki (Miscarriage): malamai sun kasa shi gida biyu: (1) Idan cikin ya kai kwanaki 81 zuwa sama inda halittar hannu ko kai ko ƙafa ta fara bayyana (ko likita ya tabbatar), to jinin da ya biyo baya Nifas ne (mace za ta bar Sallah da Azumi har ya yanke ko ya cika kwana 40); (2) Idan kafin kwanaki 80 ne inda ba halittar mutum ba ce (gudan jini kawai), to jinin ba Nifas ba ne sai dai jinin lalacewar jijiya—mace za ta wanke ta yi alwala ta ci gaba da Sallah da Azumi!',
      'Game da jini yayin da mace ke ɗauke da ciki: jumhurin malamai (Hanafi, Hanbali, da wani ra’ayi a Shafi’i) sun ce mai ciki ba ta haila, don haka jinin da ta gani a lokacin ciki jinin cuta/haɗari ne (ta je asibiti kuma ta yi Sallah). Malikiyyah da Shafi’i a mashahuri sun ce mai ciki tana iya haila idan jinin ya zo kamar al’adarta.',
    ],
  },
  {
    id: 'qa-42',
    number: 42,
    category: 'mata_aure',
    categoryLabel: 'Mata & Aure',
    question: 'Idan haila ta zo wa mace bayan lokacin Sallah ya shiga (kafin ta yi), ko ta tsarkaka kafin lokacin Sallah ya fita, yaya za ta yi?',
    shortAnswer: 'Idan ta tsarkaka kafin lokacin Sallah ya fita (misali saura raka’a ɗaya), dole ta yi wanka ta yi wannan Sallar; idan haila ta zo bayan lokacin Sallah ya shiga bata yi ba, za ta rama ta idan ta tsarkaka (a ra’ayi mai ƙarfi).',
    detailedAnswer: [
      '1. Idan mace ta tsarkaka a ƙarshen lokacin Sallah (misali kafin rana ta fito a Asuba, ko kafin Magriba a La’asar, ko kafin Alfijir a Isha’i) kuma ta sami damar raka’a ɗaya: wajibi ne ta yi wanka ta yi wannan Sallar (Sahih al-Bukhari). A wurin jumhurin malamai, idan ta tsarkaka a lokacin La’asar za ta haɗa Azahar da La’asar; idan a lokacin Isha’i za ta haɗa Magriba da Isha’i.',
      '2. Idan lokacin Sallah ya shiga (kamar Azahar 12:30) amma ba ta yi Sallar ba har 1:00 sai haila ta zo mata: mafi rinjayen malamai (jumhuri) sun ce idan ta tsarkaka sai ta rama wannan Sallar domin lokacin ya riski kanta tana da tsarki; yayin da Malikiyyah suka ce ba za ta rama ba tunda haila ta same ta a cikin lokaci mai faɗi.',
    ],
  },
  {
    id: 'qa-43',
    number: 43,
    category: 'mata_aure',
    categoryLabel: 'Mata & Aure',
    question: 'Idan mace tana da haila yayin Umrah ko Hajji, shin Umrahta ko Hajjinta sun ɓace?',
    shortAnswer: 'A’a! Mace mai haila tana yin dukkan ayyukan Hajji (Ihram, Arfa, Muzdalifah, Jifa, Yanka, Sa’i a wani ra’ayi) banda Dawafi a Ka’aba da Sallah har sai ta tsarkaka.',
    detailedAnswer: [
      'Lokacin da Nana Aishah (ra) ta yi kuka saboda haila ta zo mata a Hajji, Annabi ﷺ ya rarrashe ta ya ce: “Wannan abu ne da Allah Ya rubuta wa ’ya’yan Adam mata; don haka ki yi duk abin da alhaji ke yi, sai dai kada ki yi Dawafi a Ɗakin Allah (Ka’aba) har sai kin yi wanka kin tsarkaka.” (Sahih al-Bukhari).',
      'Don haka idan haila ta zo kafin Dawafi, ta jira har ta tsarkaka ta yi wanka sannan ta yi Dawafi da Sa’i. Idan jirgin dawowa ya kusa tashi dole kuma ba za ta iya tsayawa ba, malamai (kamar Ibn Taymiyyah) sun ba da rangwame a yi Dawafin Ifadah da gaggawa bayan ta ɗaure kanta da abin tarewa sosai don lalura.',
    ],
  },
  {
    id: 'qa-44',
    number: 44,
    category: 'mata_aure',
    categoryLabel: 'Mata & Aure',
    question: 'Shin yana halatta mace ta sha magani (pills) don jinkirta haila a lokacin Ramadan ko Hajji?',
    shortAnswer: 'Eh, ya halatta matuƙar likita mai aminci ya tabbatar maganin ba zai cutar da lafiyarta ko mahaifarta ba.',
    detailedAnswer: [
      'Malaman fiqhu na zamani (kamar Ibn Baz da Ibn Uthaymin) sun halatta shan maganin jinkirta haila a lokacin Hajji ko Ramadan da sharuɗɗa biyu: (1) Likita ya tabbatar ba zai cutar da lafiyarta ba; (2) Idan mai aure ce, ya zama da sanin mijinta.',
      'Duk da haka, barin al’ada ta tafi yadda Allah Ya tsara mata a Ramadan ya fi dacewa da lafiyar jiki, tunda Allah Ya riga Ya ba wa mace lada da rangwamen ramawa!',
    ],
  },
  {
    id: 'qa-45',
    number: 45,
    category: 'mata_aure',
    categoryLabel: 'Mata & Aure',
    isComplex: true,
    question: 'Shin soyayya kafin aure (dating / zance) ta halatta a Musulunci? Mene ne iyakar magana tsakanin masoya kafin aure?',
    shortAnswer: 'Jin ƙauna a zuciya (ba da gangan ba) ba laifi ba ne; amma keɓewa (khalwah), taɓa juna, hirar batsa, ko yaudarar juna kafin aure haramun ne. Hanyar halal ita ce neman aure (Khitbah) da tattaunawa mai ladabi.',
    detailedAnswer: [
      'Musulunci addinin ɗabi’a ne da ɗabi’ar halitta (fitrah): Allah Ya san cewa namiji zai iya jin son mace mai addini da kyawawan halaye. Abin da ya haramta shi ne “soyayyar banza” (boyayyiyar alaƙa ba iyaye, keɓewa a ɗaki ko mota, runguma, sumbata, kalaman sha’awa, ko ɗaukar shekaru ana yaudarar juna ba niyyar aure).',
      'Tsarin halal kafin aure (Khitbah): (1) Neman yardar iyaye/waliyi; (2) Ganin juna don niyyar aure (Nazr) a wurin da ba keɓewa ba (tare da muharrami); (3) Tattaunawa (a fili ko ta waya/saƙo) da niyyar sanin halaye, addini, da tsarin rayuwa cikin ladabi da iyakoki—ba da kalaman batsa ko hotunan tsiraici ba; (4) Gaggauta ɗaura aure da zarar an shirya!',
    ],
    dalili: {
      arabic: 'لَمْ نَرَ لِلْمُتَحَابَّيْنِ مِثْلَ النِّكَاحِ',
      source: 'Sunan Ibn Majah (Ingantacce)',
      hausaTranslation: '“Ba mu ga abin da ya fi dacewa ga masoya biyu (masu son juna saboda Allah) kamar Aure ba.”',
    },
  },
  {
    id: 'qa-46',
    number: 46,
    category: 'mata_aure',
    categoryLabel: 'Mata & Aure',
    question: 'Yaya za a zaɓi miji ko mata nagari? Shin dole sai an haɗu da dukiya ko kyakkyawar sura kafin a yi aure?',
    shortAnswer: 'Mafi muhimmancin abin dubawa shi ne addini da kyawawan halaye (ɗabi’a); dukiya da kyau da asali ƙari ne mai kyau amma ba su maye gurbin tsoron Allah ba.',
    detailedAnswer: [
      'Annabi ﷺ ya ba wa maza shawara a Sahih al-Bukhari da Muslim: “Ana auren mace don abubuwa huɗu: dukiyarta, da danginta, da kyawunta, da addininta; to ka zaɓi mai addini za ka yi riba!”',
      'Haka nan ga iyaye da ’yan mata: “Idan wanda kuka yarda da addininsa da ɗabi’arsa ya zo muku (neman aure), to ku aurar masa; idan ba ku yi ba, fitina da babban ɓarna za su faru a ƙasa.” (Tirmidhi). Dukiya mai yawa ba ta kawo kwanciyar hankali idan babu tsoron Allah, amma namiji mai addini da sana’ar halal zai daraja matarsa kuma ba zai zalunce ta ba.',
    ],
  },
  {
    id: 'qa-47',
    number: 47,
    category: 'mata_aure',
    categoryLabel: 'Mata & Aure',
    question: 'Mene ne hukuncin tsayar da sadaki (Mahr) mai tsada da kashe kuɗaɗen alfahari a biki?',
    shortAnswer: 'Sunnah ita ce sauƙaƙe sadaki da kuɗin biki; auren da ya fi albarka shi ne wanda ya fi sauƙin ɗawainiya. Amma sadaki haƙƙin mace ne shi kaɗai.',
    detailedAnswer: [
      'Annabi ﷺ ya ce: “Mafi girman albarka a cikin aure shi ne wanda ya fi sauƙin ɗawainiya (mahr da biki).” (Musnad Ahmad). Tsananin tsada a kayan lefe da sadaki yana jefa matasa cikin zina ko bashi ko jinkirin aure.',
      'Sadaki haƙƙin amarya ne kawai (ba na uba ko danginta ba), kuma babu mafi ƙarancinsa takamaimai; za a iya biya da kuɗi, zinari, ko ma koyar da Alƙur’ani a lokacin lalura. Walima (liyafar biki) Sunnah ce, amma a yi ta daidai gwargwadon ƙarfi ba tare da rance mai ruwa ko cakuduwar maza da mata da kida na haram ba.',
    ],
  },
  {
    id: 'qa-48',
    number: 48,
    category: 'mata_aure',
    categoryLabel: 'Mata & Aure',
    question: 'Mene ne haƙƙin mata a kan miji da haƙƙin miji a kan mata a Musulunci?',
    shortAnswer: 'Miji yana da haƙƙin biyayya a halal, kare sirrin gida, da mutunci; mace kuma tana da haƙƙin sadaki, ciyarwa, sutura, muhalli, adalci, kyakkyawar mu’amala, da haƙƙin kwanciya.',
    detailedAnswer: [
      'Allah Ya ce: “Kuma su (mata) suna da irin haƙƙin da ke kansu da kyautatawa; kuma maza suna da daraja (ta shugabanci da ɗawainiya) a kansu.” (Al-Baqarah: 228).',
      'Haƙƙoƙin Mata: Miji ya ciyar da ita ya tufatar da ita gwargwadon ikonsa, ya ba ta gida mai tsaro da sirri, ya kyautata mata mu’amala da magana mai daɗi (“Mafificinku shi ne wanda ya fi kyautata wa iyalansa”), ya kare ta, ya kuma sadu da ita don biyan buƙatarta ta halal.',
      'Haƙƙoƙin Miji: Ta yi masa biyayya a abin da bai saɓa wa Allah ba, ta kiyaye mutuncinta da dukiyarsa a bayansa, kada ta shigar da wanda bai so cikin gidansa, ta gode masa, kuma ta karɓi kiran kwanciyarsa matuƙar babu lalurar rashin lafiya ko haila.',
    ],
  },
  {
    id: 'qa-49',
    number: 49,
    category: 'mata_aure',
    categoryLabel: 'Mata & Aure',
    isComplex: true,
    question: 'Mene ne sharuɗɗan ƙarin aure (auren mata fiye da ɗaya) da hukuncin Khul’i (mace ta nemi rabuwa)?',
    shortAnswer: 'Ƙarin aure ya halatta har mata huɗu idan akwai ikon adalci da ciyarwa; idan mace ba ta iya zama da miji saboda cutarwa ko rashin ƙauna, tana da haƙƙin neman Khul’i (mayar da sadaki).',
    detailedAnswer: [
      '1. Auren Mata Fiye da Ɗaya (Ta’addud): Allah Ya halatta har mata huɗu amma Ya kafa babban sharaɗi: “Idan kuka ji tsoron ba za ku yi adalci ba, to ku auri ɗaya!” (An-Nisa: 3). Adalci na wajibi shi ne a kwana, ciyarwa, sutura, da muhalli. Wanda ya karkata ga mace ɗaya ya zalunci sauran zai zo Ranar Ƙiyama gefen jikinsa a karkace (Abu Dawud).',
      '2. Khul’i (Rabuwa ta Buƙatar Mace): Musulunci bai tilasta wa mace ta zauna a cikin zalunci ko tsananin ƙiyayya da za ta kai ta ga saɓa wa Allah ba. Idan sulhu ya gagara, za ta iya mayar wa miji sadakin da ya ba ta (ko abin da suka yi yarjejeniya a kansa) ya sake ta—kuma ba a tilasta wa miji karɓar fiye da sadakin idan laifin daga gare shi ne.',
    ],
  },
  {
    id: 'qa-50',
    number: 50,
    category: 'mata_aure',
    categoryLabel: 'Mata & Aure',
    question: 'Idan ma’aurata suka jima ba su haifuwa ba (rashin haihuwa), ko mata tana yawan wahala a gidan aure, mene ne mafitar shari’a?',
    shortAnswer: 'Haihuwa kyautar Allah ce kaɗai (ba aikin boka ba!); a nemi maganin asibiti na halal tare da yawaita Istighfar da addu’ar Annabi Zakariyya da Ibrahim. A rigimar aure kuma a bi matakan sulhu.',
    detailedAnswer: [
      'Allah Ya ce a Surah Ash-Shura (42:49–50): “Yana ba wa wanda Ya so ’ya’ya mata, kuma Yana ba wa wanda Ya so ’ya’ya maza... kuma Yana sanya wanda Ya so ya zama bakarare.” Don haka rashin haihuwa jarabawa ce ba laifin mace ba—kar wani ya zargi matarsa ko ya tura ta wurin boka ko mai tsubbu!',
      'Mafita ita ce: (1) Bincike da maganin asibiti na halal ga miji da mata; (2) Yawaita Istighfar (Surah Nuh: 10–12) da addu’ar “Rabbi la tadharni fardan wa Anta khayrul warithin” da “Rabbi hab li minas-salihin”; (3) Haƙuri, ƙauna, da kyautata wa marayu.',
      'Idan rikici ya tashi tsakanin ma’aurata, a fara da tattaunawa cikin hikima da yafewa; idan ya ƙi, a kira amintattun mutane biyu (ɗaya daga dangin miji, ɗaya daga dangin mata) su yi sulhu (An-Nisa: 35) kafin maganar ta kai ga saki!',
    ],
  },
];
