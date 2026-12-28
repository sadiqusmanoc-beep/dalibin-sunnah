export interface RamadanDua {
  id: string;
  title: string;
  occasion: string;
  arabic: string;
  hausa: string;
  source: string;
}

export interface RamadanFiqhTopic {
  id: string;
  number: number;
  title: string;
  summary: string;
  points: string[];
  daliliArabic?: string;
  daliliHausa?: string;
  daliliSource?: string;
}

export interface RamadanHistoryEvent {
  id: string;
  dateLabel: string;
  title: string;
  summary: string;
  lesson: string;
}

export interface KhatamPlan {
  id: string;
  daysLabel: string;
  title: string;
  khatamsCount: string;
  bestFor: string;
  dailyLoad: string;
  breakdown: {
    prayer: string;
    amount: string;
  }[];
  steps: string[];
  note?: string;
}

export interface KhatamJuzItem {
  juz: number;
  arabicName: string;
  startRef: string;
}

export interface RamadanStatusCard {
  day: number;
  theme: string;
  arabic: string;
  hausa: string;
  source: string;
}

export interface DailyDeedItem {
  key:
    | 'suhur'
    | 'fasting'
    | 'prayers'
    | 'tarawih'
    | 'quran'
    | 'adhkar'
    | 'sadaqah'
    | 'dua';
  label: string;
  shortLabel: string;
}

export const RAMADAN_DAILY_DEEDS: DailyDeedItem[] = [
  {key: 'suhur', label: 'Yin Sahur (Kafin Alfijir)', shortLabel: 'Sahur'},
  {key: 'fasting', label: 'Cika Azumin Yini', shortLabel: 'Azumi'},
  {key: 'prayers', label: 'Salloli 5 a Lokacinsu', shortLabel: 'Sallah 5'},
  {key: 'tarawih', label: 'Tarawih / Qiyamul Laili', shortLabel: 'Tarawih'},
  {key: 'quran', label: 'Karatun Alƙur’ani', shortLabel: 'Alƙur’ani'},
  {key: 'adhkar', label: 'Azkar na Safe da Yamma', shortLabel: 'Azkar'},
  {key: 'sadaqah', label: 'Sadaka / Ciyarwa / Kyauta', shortLabel: 'Sadaka'},
  {key: 'dua', label: 'Addu’ar Kafin Buɗa-baki', shortLabel: 'Addu’a'},
];

export const RAMADAN_DUAS: RamadanDua[] = [
  {
    id: 'crescent',
    title: 'Addu’ar Ganin Sabon Wata',
    occasion: 'Lokacin ganin jinjirin watan Ramadan',
    arabic:
      'اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِالْيُمْنِ وَالْإِيمَانِ، وَالسَّلَامَةِ وَالْإِسْلَامِ، رَبِّي وَرَبُّكَ اللَّهُ',
    hausa:
      'Ya Allah! Ka fito mana da shi cikin albarka da imani, da aminci da Musulunci. Ubangijina da Ubangijinka Shi ne Allah.',
    source: 'Jami’ut Tirmizi (3451) — Hasan',
  },
  {
    id: 'suhur-blessing',
    title: 'Zikiri da Falalar Sahur',
    occasion: 'Kafin alfijir ya keto (Fajr) — ana fara ci da “Bismillah”',
    arabic: 'تَسَحَّرُوا فَإِنَّ فِي السُّحُورِ بَرَكَةً',
    hausa:
      'Ku yi sahur, domin lallai a cikin sahur akwai albarka. Niyyar azumi a zuciya take, ba a faɗarta da harshe ba.',
    source: 'Sahihul Bukhari (1923) · Sahih Muslim (1095)',
  },
  {
    id: 'when-insulted',
    title: 'Maganar Mai Azumi Idan Aka Zage Shi',
    occasion: 'Idan wani ya nemi faɗa ko ya zage ka kana azumi',
    arabic: 'إِنِّي صَائِمٌ، إِنِّي صَائِمٌ',
    hausa:
      'Ni ina azumi ne, ni ina azumi ne. (Don kare lada da natsuwar zuciyarka).',
    source: 'Sahihul Bukhari (1904) · Sahih Muslim (1151)',
  },
  {
    id: 'iftar',
    title: 'Addu’ar Buɗa-baki',
    occasion: 'Nan da nan bayan shan ruwa ko dabino a lokacin Magrib',
    arabic:
      'ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ',
    hausa:
      'Ƙishirwa ta tafi, jijiyoyi sun jiƙu, kuma lada ya tabbata in sha Allah.',
    source: 'Sunan Abi Dawud (2357) — Hasan',
  },
  {
    id: 'host-iftar',
    title: 'Addu’a ga Wanda Ya Ciyar da Kai',
    occasion: 'Bayan an ba ka buɗa-baki a gidan wani ko masallaci',
    arabic:
      'أَفْطَرَ عِنْدَكُمُ الصَّائِمُونَ، وَأَكَلَ طَعَامَكُمُ الْأَبْرَارُ، وَصَلَّتْ عَلَيْكُمُ الْمَلَائِكَةُ',
    hausa:
      'Masu azumi sun yi buɗa-baki a wurinku, nagartattu sun ci abincinku, kuma mala’iku sun yi muku addu’ar rahama.',
    source: 'Sunan Abi Dawud (3854) — Sahih',
  },
  {
    id: 'lailatul-qadr',
    title: 'Addu’ar Daren Lailatul Qadr',
    occasion: 'Cikin daren goma na ƙarshe (musamman 21, 23, 25, 27, 29)',
    arabic: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    hausa:
      'Ya Allah! Lallai Kai Mai afuwa ne, Kuma Kana son afuwa, don haka Ka yi min afuwa.',
    source: 'Jami’ut Tirmizi (3513) — Sahih',
  },
  {
    id: 'qunut-witr',
    title: 'Addu’ar Qunut a Cikin Witr',
    occasion: 'A raka’ar ƙarshe ta Sallar Witr cikin Tarawih ko Tahajjud',
    arabic:
      'اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ',
    hausa:
      'Ya Allah Ka shiryar da ni cikin waɗanda Ka shiryar, Ka ba ni lafiya cikin waɗanda Ka ba lafiya, Ka jibinci al’amarina cikin waɗanda Ka jibinta, Ka sanya min albarka cikin abin da Ka ba ni, Ka kuma tsare ni daga sharrin abin da Ka ƙaddara.',
    source: 'Sunan Abi Dawud (1425) — Sahih',
  },
  {
    id: 'after-witr',
    title: 'Zikiri Bayan Sallar Witr',
    occasion: 'Nan da nan bayan sallama ta Sallar Witr (sau 3)',
    arabic: 'سُبْحَانَ الْمَلِكِ الْقُدُّوسِ',
    hausa:
      'Tsarki ya tabbata ga Sarki Mai Tsarki. (A karo na uku ana ɗaga murya da jan sauti).',
    source: 'Sunan an-Nasa’i (1732) — Sahih',
  },
  {
    id: 'sayyidul-istighfar',
    title: 'Shugaban Istigfari (Sayyidul Istigfar)',
    occasion: 'Safe da yamma da cikin lokutan amsa addu’a a Ramadan',
    arabic:
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    hausa:
      'Ya Allah Kai ne Ubangijina, babu abin bautawa da gaskiya sai Kai. Ka halicce ni kuma ni bawanka ne, ina kan alƙawarinka gwargwadon iyawata. Ina neman tsari daga sharrin abin da na aikata. Ina tabbatar da ni’imarka a kaina da zunubina; Ka gafarta min domin babu Mai gafarta zunubai sai Kai.',
    source: 'Sahihul Bukhari (6306)',
  },
  {
    id: 'rabbana-atina',
    title: 'Addu’ar Alherin Duniya da Lahira',
    occasion: 'A sujjada, kafin buɗa-baki, da kowane lokaci cikin dare',
    arabic:
      'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    hausa:
      'Ya Ubangijinmu! Ka ba mu kyakkyawa a duniya da kyakkyawa a lahira, Ka kuma tsare mu daga azabar wuta.',
    source: 'Suratul Baqarah (2:201)',
  },
  {
    id: 'guidance-taqwa',
    title: 'Addu’ar Neman Shiriya da Taqwa',
    occasion: 'Cikin kowane wuni da dare na Ramadan',
    arabic:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى',
    hausa:
      'Ya Allah! Ina roƙon Ka shiriya, da tsoron Allah, da kamewa daga haram, da wadatar zuciya.',
    source: 'Sahih Muslim (2721)',
  },
  {
    id: 'eid-greeting',
    title: 'Addu’ar Barka da Sallah Idi',
    occasion: 'Ranar 1 ga Shawwal (Bayan kammala Ramadan)',
    arabic: 'تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ',
    hausa: 'Allah Ya karɓa mana da ku (dukkannin ayyukanmu na alheri).',
    source: 'An ruwaito daga Sahabbai — Fathul Bari',
  },
];

export const RAMADAN_FIQH_TOPICS: RamadanFiqhTopic[] = [
  {
    id: 'virtues',
    number: 1,
    title: 'Falalar Watan Ramadan da Azumi',
    summary: 'Watan rahama, gafara, saukar Alƙur’ani, da buɗe ƙofofin Aljannah.',
    points: [
      'A Ramadan ana buɗe ƙofofin Aljannah, a rufe ƙofofin wuta, a kuma ɗaure manyan Shaiɗanu.',
      'Kowane kyakkyawan aiki ana ninka ladansa, amma azumi na Allah ne na musamman kuma Shi da Kansa Yake sakantawa.',
      'Akwai ƙofa ta musamman a Aljannah ana kiranta “Ar-Rayyan”, masu azumi kaɗai za su shiga ta.',
      'Wanda ya yi azumin Ramadan yana mai imani da neman lada, za a gafarta masa zunubansa da suka gabata.',
      'Addu’ar mai azumi tana da matsayi na musamman — ba a mayar da ita (har lokacin da ya buɗa baki).',
    ],
    daliliArabic:
      'إِذَا دَخَلَ شَهْرُ رَمَضَانَ فُتِّحَتْ أَبْوَابُ السَّمَاءِ، وَغُلِّقَتْ أَبْوَابُ جَهَنَّمَ، وَسُلْسِلَتِ الشَّيَاطِينُ',
    daliliHausa:
      'Idan watan Ramadan ya shiga, ana buɗe ƙofofin sama (Aljannah), a rufe ƙofofin Jahannama, a kuma ɗaure Shaiɗanu.',
    daliliSource: 'Sahihul Bukhari (1899)',
  },
  {
    id: 'pillars',
    number: 2,
    title: 'Rukunnan Azumi da Hukuncin Niyya',
    summary: 'Sharuɗɗan inganci da rukunnan guda biyu na azumin farilla.',
    points: [
      'Wajabcin azumi yana kan kowane Musulmi, baligi, mai hankali, mai ikon yi, kuma mazaunin gida.',
      'Rukuni na 1 — Niyya: Tana cikin zuciya ce; ba a faɗar lafazin “Nawaitu...” a baki ba domin ba a ruwaito hakan daga Annabi (ﷺ) ba. Ga azumin farilla dole a ƙudura niyya tun da dare kafin alfijir.',
      'A fahimtar mazhabar Malikiyya, niyya ɗaya a daren farko tana isar da azumin da ke jere na watan duka sai idan aka yanke shi da uzuri kamar tafiya ko haila; sauran malamai na ganin a sabunta niyya kowane dare.',
      'Rukuni na 2 — Kamewa (Imsak): Kamewa daga abinci, abin sha, jima’i, da duk mai karya azumi tun daga ketowar alfijir (Fajr) har zuwa faɗuwar rana (Magrib).',
    ],
    daliliArabic:
      '﴿وَكُلُوا وَاشْرَبُوا حَتَّىٰ يَتَبَيَّنَ لَكُمُ الْخَيْطُ الْأَبْيَضُ مِنَ الْخَيْطِ الْأَسْوَدِ مِنَ الْفَجْرِ ثُمَّ أَتِمُّوا الصِّيَامَ إِلَى اللَّيْلِ﴾',
    daliliHausa:
      'Ku ci ku sha har sai farin zare ya bayyana muku daga baƙin zare daga alfijir; sannan ku cika azumi zuwa dare.',
    daliliSource: 'Suratul Baqarah (2:187)',
  },
  {
    id: 'breakers',
    number: 3,
    title: 'Abubuwan da Ke Karya Azumi (Mufattirat)',
    summary: 'Abubuwan da ke ɓata azumi idan aka aikata su da gangan da sani.',
    points: [
      'Cin abinci ko shan wani abu da gangan — ta baki ne ko ta hanci.',
      'Jima’i da rana cikin watan Ramadan: yana karya azumi kuma yana wajabta ramuwa da kaffara mai nauyi (’yanta bawa, ko azumin watanni biyu a jere, ko ciyar da miskinai 60).',
      'Yin amai da gangan (kamar tura yatsa a maƙogwaro ko shan wani abu don a yi amai).',
      'Fitar da maniyyi da gangan (kamar wasa da jiki ko kallo mai tayar da sha’awa har ya fita).',
      'Allurar abinci / ƙarin ruwa (drip) da ke maye gurbin abinci ko ruwa a jiki.',
      'Zuwan jinin haila ko biƙi ga mace — ko da minti ɗaya kafin Magrib ne, azumin ranar ya karye kuma za ta rama.',
      'Shan sigari ko duk wani hayaƙi mai shiga ciki da gangan.',
    ],
  },
  {
    id: 'non-breakers',
    number: 4,
    title: 'Abubuwan da Ba Su Karya Azumi Ba',
    summary: 'Cire shakka game da abubuwan da mutane ke yawan tambaya a kansu.',
    points: [
      'Ci ko sha da mantuwa — ka ci gaba da azuminka nan take, ciyarwa ce daga Allah.',
      'Yin aswaki ko goge haƙori da maci (toothpaste) muddin ba a haɗiye komai ba.',
      'Wanka ko sanya ruwan sanyi a kai saboda zafin rana.',
      'Allurar magani (wadda ba ta gina jiki ba), da gwajin jini kaɗan, da ƙarin iska ga mai asma (inhaler) a ra’ayin malamai da yawa na zamani.',
      'Ɗan maganin idanu ko kunne (idan bai sauka cikin maƙogwaro da ɗanɗano mai yawa ba).',
      'Amai da ya zo ba da gangan ba.',
      'Mafarkin dare (ihtilam) — yana wajabta wankan janaba ne kawai, bai karya azumi ba.',
      'Ɗanɗana abinci da harshe ga mai girki muddin ba ta haɗiye ba (da zaran ta ji ɗanɗano sai ta zubar).',
    ],
    daliliArabic:
      'مَنْ نَسِيَ وَهُوَ صَائِمٌ، فَأَكَلَ أَوْ شَرِبَ، فَلْيُتِمَّ صَوْمَهُ، فَإِنَّمَا أَطْعَمَهُ اللَّهُ وَسَقَاهُ',
    daliliHausa:
      'Wanda ya manta alhali yana azumi, ya ci ko ya sha, to ya cika azuminsa; domin Allah ne Ya ciyar da shi Ya shayar da shi.',
    daliliSource: 'Sahihul Bukhari (1933) · Sahih Muslim (1155)',
  },
  {
    id: 'excuses',
    number: 5,
    title: 'Masu Uzuri: Ramuwa (Qada) & Fidya',
    summary: 'Rangwamen shari’a ga waɗanda ba za su iya yin azumi ba.',
    points: [
      'Mara lafiya (mai ciwon da ake sa ran warkewa): zai sha idan azumi ya cutar da shi, ya rama kwanakin bayan warkewa.',
      'Matafiyi: yana da zaɓi ya yi azumi ko ya sha ya rama daga baya (bisa halin sauƙinsa).',
      'Mace mai jinin haila ko biƙi: dole ta bar azumi (haramun ne ta yi), kuma za ta rama dukkan kwanakin da suka wuce.',
      'Mai ciki ko mai shayarwa: idan ta ji tsoron cutuwa ga kanta ko ga jaririnta, za ta sha ta rama.',
      'Tsoho/tsohuwa ko mai ciwon da ba a sa ran warkewa: ba su da ramuwa; za su ciyar da miskini ɗaya a kowace rana (Fidya: kimanin Rabin Sa’i / mudu 2 na abincin gari a kowace rana).',
      'Mafificin lokacin ramuwa: kafin Ramadan na gaba ya shigo.',
    ],
  },
  {
    id: 'suhur-iftar',
    number: 6,
    title: 'Sunnonin Sahur da Buɗa-baki',
    summary: 'Yadda Annabi (ﷺ) ya koyar da mu farawa da buɗe azumi.',
    points: [
      'Yin sahur ko da da kurɓin ruwa ne, domin akwai albarka da bambanta azuminmu da na Ahlu-Kitabi.',
      'Jinkirta sahur zuwa kusa da ketowar alfijir (kimanin minti 10–15 kafin kiran sallar Fajr).',
      'Gaggauta buɗa-baki da zaran an tabbatar da faɗuwar rana (Magrib) kafin yin sallah.',
      'Buɗa-baki da ɗanyen dabino (rutab); idan babu to busasshe (tamr); idan babu to da ruwa.',
      'Faɗar “Bismillah” kafin sha, da addu’ar “Dhahaba az-zama’u...” bayan an sha ruwa.',
      'Raba dabino ko ruwa ga ɗan’uwa mai azumi — ladansa kamar ladan azumin ne.',
    ],
  },
  {
    id: 'etiquette',
    number: 7,
    title: 'Ladubban Azumi & Kare Ladan Shi',
    summary: 'Azumi makarantar kyawawan halaye ce — ba yunwa kawai ba.',
    points: [
      'Kiyaye harshe daga ƙarya, gulma, annamimanci, zagi, da faɗa.',
      'Kiyaye idanu da kunnuwa daga kallon haram da sauraren kiɗa/maganar banza.',
      'Zama da natsuwa, rage fushi, da yawaita haƙuri a gida da wurin aiki.',
      'Guji cika ciki da abinci da yawa a lokacin buɗa-baki don kada jiki ya yi nauyi ga sallar Tarawih.',
      'Ka yi ƙoƙarin yin wani alheri na ɓoye tsakaninka da Allah (kamar sadaka ko addu’a).',
    ],
    daliliArabic:
      'مَنْ لَمْ يَدَعْ قَوْلَ الزُّورِ وَالْعَمَلَ بِهِ فَلَيْسَ لِلَّهِ حَاجَةٌ فِي أَنْ يَدَعَ طَعَامَهُ وَشَرَابَهُ',
    daliliHausa:
      'Wanda bai bar maganar ƙarya da aiki da ita ba, Allah ba Ya buƙatar ya bar abincinsa da abin shansa.',
    daliliSource: 'Sahihul Bukhari (1903)',
  },
  {
    id: 'tarawih',
    number: 8,
    title: 'Sallar Tarawih, Tahajjud da Witr',
    summary: 'Hukunce-hukuncen tsayuwar daren Ramadan (Qiyam Ramadan).',
    points: [
      'Wanda ya tsaya Sallar Ramadan (Tarawih) da imani da neman lada, za a gafarta masa zunubansa da suka gabata.',
      'Sunna ce a yi raka’a biyu-biyu, a rufe da Witr (raka’a 1, 3, ko fiye da haka).',
      'Annabi (ﷺ) bai taɓa wuce raka’a 11 (ko 13) ba a sallar dare, amma akwai yalwa wajen yin raka’a 20 ga wanda ya bi magabata — muhimmin abu shi ne khushu’i da natsuwa.',
      'Wanda ya tsaya tare da liman har ya kammala, ana rubuta masa ladan wanda ya raya daren gaba ɗaya!',
      'Mata suna iya yi a gida ko a masallaci idan akwai tsaro da suturcewa.',
    ],
  },
  {
    id: 'last-ten',
    number: 9,
    title: 'Goma na Ƙarshe & Lailatul Qadr',
    summary: 'Daren da ya fi watanni dubu (fiye da shekaru 83 da watanni 4) alheri.',
    points: [
      'A waɗannan kwanaki, Annabi (ﷺ) ya kasance yana ɗaura ɗamara, yana raya dare, kuma yana tashin iyalansa.',
      'An fi tsammanin Lailatul Qadr a cikin dararen mara: 21, 23, 25, 27, da 29.',
      'Alamomin daren: dare ne mai natsuwa, ba zafi mai tsanani ba sanyi mai tsanani; kuma da safe rana kan fito babu haske mai zafi/hawa idanu.',
      'Mafificiyar addu’a: “Allāhumma innaka ‘Afuwwun tuhibbul-‘afwa fa‘fu ‘annī.”',
    ],
    daliliArabic: '﴿لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ﴾',
    daliliHausa: 'Daren Lailatul Qadr ya fi watanni dubu alheri.',
    daliliSource: 'Suratul Qadr (97:3)',
  },
  {
    id: 'itikaf',
    number: 10,
    title: 'I’itikafi: Sharudda & Falala',
    summary: 'Zama a masallaci don keɓe kai ga bautar Allah kaɗai.',
    points: [
      'Sunna ce mai ƙarfi a cikin kwanaki goma na ƙarshen Ramadan (ana shiga kafin faɗuwar ranar 20).',
      'Sharuɗɗansa: Musulunci, hankali, niyya, da zama a masallacin da ake yin sallar jam’i.',
      'Ba a fita daga masallaci sai don larura (kamar bayan gida, alwala, ko siyan abinci idan babu mai kawo wa).',
      'Ana yawaita karatun Alƙur’ani, zikiri, sallah, da addu’a — ana barin hira da hayaniya da yawan waya.',
    ],
  },
  {
    id: 'charity',
    number: 11,
    title: 'Sadaka da Ciyar da Mai Azumi',
    summary: 'Annabi (ﷺ) ya fi kowa kyauta, musamman cikin watan Ramadan.',
    points: [
      'Ciyar da mai azumi buɗa-baki yana jawo irin ladan mai azumin ba tare da an rage nasa ba.',
      'Ba lallai sai mai kuɗi mai yawa ba: ko da rabin dabino, kofin ruwa, ko ɗan kunu ka bayar da zuciya ɗaya.',
      'Lokaci ne mai kyau na fitar da Zakkar Dukiya (2.5%) da taimakon marayu, zawarawa, da ɗaliban ilimi.',
      'Kyauta ta ɓoye tana kashe fushin Ubangiji kuma tana sanya albarka a cikin dukiya.',
    ],
  },
  {
    id: 'zakat-fitr',
    number: 12,
    title: 'Zakatul Fitr (Zakkar Kammala Azumi)',
    summary: 'Tsarkake mai azumi daga maganar banza da faranta wa talakawa ranar Idi.',
    points: [
      'Wajibi ce ga kowane Musulmi — babba da yaro, namiji da mace — idan yana da abincin ranar Idi da darenta.',
      'Ma’auninta: Sa’i 1 (mudu 4 na tafin hannu biyu ≈ 2.5 – 3 kg) na abincin da aka fi ci a gari (shinkafa, masara, gero, dawa, ko dabino) ga kowane mutum.',
      'Lokacin fitar da ita: kafin Sallar Idi. Ana iya fitarwa kwana 1 ko 2 kafin Idi; jinkirta ta zuwa bayan Sallar Idi ya maida ta sadaka kawai.',
      'Wanda ake bawa: talakawa da miskinai na garin.',
    ],
  },
  {
    id: 'eid',
    number: 13,
    title: 'Sallah Idi: Sunnoni da Kabbarori',
    summary: 'Ranar godiya ga Allah da murnar kammala azumin Ramadan.',
    points: [
      'Yin wanka, sanya tufafi mafi kyau (ba dole sabo ba), da sanya turare ga maza.',
      'Cin dabino mara (1, 3, ko 5) kafin fita zuwa masallacin Idin ƙaramar sallah.',
      'Yin kabbarori daga fitowar alfijir ko gida har zuwa lokacin shigar liman.',
      'Fita ta wata hanya da dawowa ta wata hanya idan ya sauƙaƙa.',
      'Gaisuwar juna da: “Taqabbalallāhu minnā wa minkum.”',
    ],
  },
  {
    id: 'shawwal',
    number: 14,
    title: 'Azumin 6 na Shawwal & Ci Gaba',
    summary: 'Sirrin samun ladan azumin shekara ɗaya cikakkiya.',
    points: [
      'Wanda ya yi azumin Ramadan sannan ya biyo shi da azumi 6 cikin watan Shawwal, kamar ya yi azumin shekara gaba ɗaya ne (domin aiki ɗaya = lada 10: 30×10 + 6×10 = 360!).',
      'Za a iya yin su a jere ko a raba cikin watan Shawwal (bayan ranar Idi, 1 ga Shawwal, wadda haramun ne a yi azumi).',
      'Ga wanda ake bi azumin ramuwa (Qada), ya fi kyau a fara rama wajibi kafin na Shawwal (ko da yake akwai sabani).',
      'Babbar alamar karɓuwar Ramadan ita ce: kyautatuwar halayenka da ci gaba da sallah da Alƙur’ani bayan watan ya wuce.',
    ],
    daliliArabic:
      'مَنْ صَامَ رَمَضَانَ ثُمَّ أَتْبَعَهُ سِتًّا مِنْ شَوَّالٍ، كَانَ كَصِيَامِ الدَّهْرِ',
    daliliHausa:
      'Wanda ya yi azumin Ramadan sannan ya biyo shi da kwana shida na Shawwal, kamar ya yi azumin dukkan lokaci (shekara) ne.',
    daliliSource: 'Sahih Muslim (1164)',
  },
];

export const RAMADAN_HISTORY_EVENTS: RamadanHistoryEvent[] = [
  {
    id: 'quran-revealed',
    dateLabel: 'Lailatul Qadr',
    title: 'Saukar Alƙur’ani Mai Girma',
    summary:
      'A daren Lailatul Qadr cikin Ramadan ne Allah Ya saukar da Alƙur’ani gaba ɗaya zuwa Baitul Izza (saman duniya), sannan Jibril (AS) ya fara saukarwa Annabi (ﷺ) wahayi a kogon Hira.',
    lesson:
      'Alƙur’ani shi ne haskenmu — kar ka bar Ramadan ya wuce ba ka ƙulla alaƙa ta gaskiya da shi ba.',
  },
  {
    id: 'badr',
    dateLabel: '17 Ramadan · 2 AH',
    title: 'Yaƙin Badar Mai Girma (Yaumul Furqan)',
    summary:
      'Babbar nasarar farko ta Musulunci inda rundunar Musulmai 313 suka fuskanci kusan 1,000 na Quraishawa, Allah Ya saukar da mala’iku Ya ba su nasara.',
    lesson:
      'Nasara tana wurin Allah ne, ba a yawan adadi ba; addu’a da haƙuri da imani ne makamin mumini.',
  },
  {
    id: 'fath-makkah',
    dateLabel: '20 Ramadan · 8 AH',
    title: 'Buɗe Birnin Makkah (Fathu Makkah)',
    summary:
      'Annabi (ﷺ) ya shiga Makkah da runduna 10,000 ba tare da zubar da jini mai yawa ba, ya rushe gumaka a Ka’aba, kuma ya yafe wa mutanen da suka tsangwame shi shekaru da yawa.',
    lesson:
      'Yafiya da tawali’u a lokacin ƙarfi su ne mafi girman alamomin nasara ta gaskiya.',
  },
  {
    id: 'khadijah',
    dateLabel: 'Ramadan · 10 BH',
    title: 'Wafatin Uwar Muminai Khadija (RA)',
    summary:
      'A cikin Ramadan na shekara ta 10 ta Annabta (Shekarar Baƙin Ciki), uwar muminai Khadija bint Khuwailid (RA) — wadda ta fara yarda da Annabi (ﷺ) — ta rasu.',
    lesson:
      'Tuna mutanen da suka taimaka mana da yi musu addu’a da sadaka cikin Ramadan.',
  },
  {
    id: 'ain-jalut',
    dateLabel: '25 Ramadan · 658 AH',
    title: 'Nasara a Yaƙin Ain Jalut',
    summary:
      'Sojojin Musulmai ƙarƙashin Saifud-Din Qutuz suka dakatar da harin Mongols a Ain Jalut, suka ceci ƙasashen Musulunci daga rugujewa.',
    lesson:
      'Ramadan watan ƙarfi ne, himma ne, da tashi tsaye don alheri — ba watan lalaci ko bacci ba!',
  },
];

export const KHATAM_PLANS: KhatamPlan[] = [
  {
    id: 'days-30',
    daysLabel: 'Kwana 30',
    title: 'Sauka 1 cikin Wata 1 (Mafi Sauƙi)',
    khatamsCount: 'Sauka 1',
    bestFor: 'Kowane Musulmi — ma’aikata, ɗalibai, da masu gida',
    dailyLoad: 'Juzu’i 1 a rana (shafi 20)',
    breakdown: [
      {prayer: 'Bayan Sallar Fajr', amount: 'Shafi 4'},
      {prayer: 'Bayan Sallar Azahar', amount: 'Shafi 4'},
      {prayer: 'Bayan Sallar La’asar', amount: 'Shafi 4'},
      {prayer: 'Bayan Sallar Magrib', amount: 'Shafi 4'},
      {prayer: 'Bayan Sallar Isha / Tarawih', amount: 'Shafi 4'},
    ],
    steps: [
      'Ka yi ƙudurin zama minti 10–15 kacal bayan kowace Sallah ta farilla.',
      'Karanta shafi 4 a tsanake (ba gudu ba — da fahimta da tajwidi).',
      'Idan ka rasa Sallah ɗaya saboda aiki, ka haɗa shafi 8 a Sallah ta gaba.',
      'A ƙarshen kowace rana ka yiwa Juzu’in da ka gama alamar ✅ a jadawalin ƙasa.',
    ],
    note: 'A Mus’hafin Madina (mai shafi 604), shafi 4 bayan kowace Sallah yana baka shafi 20 a rana = Juzu’i 1 daidai!',
  },
  {
    id: 'days-15',
    daysLabel: 'Kwana 15',
    title: 'Sauka 2 cikin Ramadan',
    khatamsCount: 'Sauka 2',
    bestFor: 'Wanda yake da ɗan lokaci ko mai saurin karatu',
    dailyLoad: 'Juzu’i 2 a rana (shafi 40)',
    breakdown: [
      {prayer: 'Bayan Sallar Fajr', amount: 'Shafi 8'},
      {prayer: 'Bayan Sallar Azahar', amount: 'Shafi 8'},
      {prayer: 'Bayan Sallar La’asar', amount: 'Shafi 8'},
      {prayer: 'Bayan Sallar Magrib', amount: 'Shafi 8'},
      {prayer: 'Bayan Sallar Isha / Tahajjud', amount: 'Shafi 8'},
    ],
    steps: [
      'Ka raba Juzu’i 2 zuwa Hizbi 4 (Hizbi 1 bayan kowace sallah 4, sai na ƙarshe a dare).',
      'Kafin Sallah ka karanta shafi 4, bayan Sallah ka karanta shafi 4 — hakan yana sa ba a gajiya!',
      'A rana ta 15 za ka kammala Sauka ta 1, sannan ka fara ta 2 har zuwa ranar 30.',
    ],
  },
  {
    id: 'days-10',
    daysLabel: 'Kwana 10',
    title: 'Sauka 3 cikin Ramadan',
    khatamsCount: 'Sauka 3',
    bestFor: 'Daliban ilimi ko wanda ke hutun Ramadan',
    dailyLoad: 'Juzu’i 3 a rana (shafi 60)',
    breakdown: [
      {prayer: 'Bayan Sallar Fajr', amount: 'Shafi 12'},
      {prayer: 'Bayan Sallar Azahar', amount: 'Shafi 12'},
      {prayer: 'Bayan Sallar La’asar', amount: 'Shafi 12'},
      {prayer: 'Bayan Sallar Magrib', amount: 'Shafi 12'},
      {prayer: 'Bayan Sallar Isha / Tahajjud', amount: 'Shafi 12'},
    ],
    steps: [
      'Kafin/bayan kowace Sallah ka ware kimanin minti 25 don shafi 12.',
      'A yi saukar farko cikin Goma na Farko (1–10), ta biyu cikin Tsakiya (11–20), ta uku cikin Goma na Ƙarshe (21–30).',
      'Ka sha ruwa sosai da dare don murya da ƙarfin jiki su daɗe.',
    ],
  },
  {
    id: 'days-7',
    daysLabel: 'Kwana 7',
    title: 'Tsarin Mako 1 (Hizbun-Nabi / Fami Bisha’uq)',
    khatamsCount: 'Sauka 4 a wata',
    bestFor: 'Masu son tsarin Sahabbai (Saukewa kowane mako)',
    dailyLoad: 'Surori masu tsayi (kusan Juzu’i 4.3 a rana)',
    breakdown: [
      {prayer: 'Rana ta 1', amount: 'Surah 3: Al-Fatiha zuwa An-Nisa’i'},
      {prayer: 'Rana ta 2', amount: 'Surah 5: Al-Ma’idah zuwa At-Tawbah'},
      {prayer: 'Rana ta 3', amount: 'Surah 7: Yunus zuwa An-Nahl'},
      {prayer: 'Rana ta 4', amount: 'Surah 9: Al-Isra’i zuwa Al-Furqan'},
      {prayer: 'Rana ta 5', amount: 'Surah 11: Ash-Shu’ara zuwa Ya-Sin'},
      {prayer: 'Rana ta 6', amount: 'Surah 13: As-Saffat zuwa Al-Hujurat'},
      {prayer: 'Rana ta 7', amount: 'Hizbul Mufassal: Qaf zuwa An-Nas'},
    ],
    steps: [
      'Wannan tsarin ana kiransa “Fami Bisha’uq” (فَمِي بِشَوْقٍ): harafin farko yana nuna yawan surorin kowace rana (3, 5, 7, 9, 11, 13, sauran).',
      'Idan ka fara daga Ranar Juma’a za ka sauke ranar Alhamis mai zuwa.',
      'Yana sa mutum ya ji daɗin kammala kowace Surah gaba ɗaya ba tare da yanke ma’ana ba.',
    ],
    note: 'Wannan tsari ne da Sahabbai da magabata suka shahara da shi!',
  },
  {
    id: 'days-5',
    daysLabel: 'Kwana 5',
    title: 'Sauka cikin Kwana 5',
    khatamsCount: 'Sauka 6 a wata',
    bestFor: 'Mai I’itikafi ko hutu mai yawa',
    dailyLoad: 'Juzu’i 6 a rana (shafi 120)',
    breakdown: [
      {prayer: 'Fajr zuwa Hantsi (Duha)', amount: 'Juzu’i 2 (shafi 40)'},
      {prayer: 'Azahar zuwa La’asar', amount: 'Juzu’i 1.5 (shafi 30)'},
      {prayer: 'La’asar zuwa Magrib', amount: 'Juzu’i 1 (shafi 20)'},
      {prayer: 'Isha zuwa Tahajjud / Sahur', amount: 'Juzu’i 1.5 (shafi 30)'},
    ],
    steps: [
      'Ka yi amfani da lokacin bayan Fajr — lokaci ne mai cike da albarka da nutsuwar zuciya.',
      'Ka huta na minti 10 bayan kowane Juzu’i 1 ka yi zikiri ko sha ruwa.',
      'Daga 21 zuwa 30 Ramadan zai ba ka sauka 2 cikakku cikin Goma na Ƙarshe!',
    ],
  },
  {
    id: 'days-3',
    daysLabel: 'Kwana 3',
    title: 'Sauka cikin Kwana 3 (Mafi Gaggawa na Sunnah)',
    khatamsCount: 'Sauka 10 a wata',
    bestFor: 'Hafizi ko mai ƙwazo sosai cikin I’itikafi',
    dailyLoad: 'Juzu’i 10 a rana (shafi 200)',
    breakdown: [
      {prayer: 'Rana ta 1', amount: 'Juzu’i 1 zuwa Juzu’i 10'},
      {prayer: 'Rana ta 2', amount: 'Juzu’i 11 zuwa Juzu’i 20'},
      {prayer: 'Rana ta 3', amount: 'Juzu’i 21 zuwa Juzu’i 30'},
    ],
    steps: [
      'Ka raba Juzu’i 10 na rana zuwa: Juzu’i 3 bayan Fajr, Juzu’i 2 da Azahar, Juzu’i 2 da La’asar, Juzu’i 3 a dare.',
      'Annabi (ﷺ) ya ce: “Bai fahimci Alƙur’ani ba wanda ya karanta shi a ƙasa da kwana uku” (Tirmizi 2949).',
      'Don haka ka tsaya a kwana 3 ko fiye, don ka yi tadabburi da fahimtar ma’anarsa!',
    ],
  },
  {
    id: 'busy-60',
    daysLabel: 'Mai Aiki',
    title: 'Tsarin Mai Aiki Mai Yawa (Cikin Wata 2)',
    khatamsCount: 'Rabin Sauka / Wata',
    bestFor: 'Uwaye masu renon yara, likitoci, ko masu aikin wahala',
    dailyLoad: 'Rabin Juzu’i a rana (shafi 10)',
    breakdown: [
      {prayer: 'Bayan Sallar Fajr', amount: 'Shafi 2'},
      {prayer: 'Bayan Sallar Azahar', amount: 'Shafi 2'},
      {prayer: 'Bayan Sallar La’asar', amount: 'Shafi 2'},
      {prayer: 'Bayan Sallar Magrib', amount: 'Shafi 2'},
      {prayer: 'Bayan Sallar Isha', amount: 'Shafi 2'},
    ],
    steps: [
      'Ka tuna: “Mafificin aiki a wurin Allah shi ne wanda aka dawwama a kansa ko da ɗan kaɗan ne” (Bukhari 6464).',
      'Shafi 2 yana ɗaukar minti 4–5 kacal — kada ka bar ranar Ramadan ta wuce babu Alƙur’ani!',
      'Bayan Ramadan ka ci gaba har ka kammala sauka a watan Shawwal.',
    ],
  },
];

export const KHATAM_JUZ_LIST: KhatamJuzItem[] = [
  {juz: 1, arabicName: 'الم', startRef: 'Al-Fatiha 1'},
  {juz: 2, arabicName: 'سَيَقُولُ', startRef: 'Al-Baqarah 142'},
  {juz: 3, arabicName: 'تِلْكَ الرُّسُلُ', startRef: 'Al-Baqarah 253'},
  {juz: 4, arabicName: 'لَنْ تَنَالُوا', startRef: 'Ali Imrana 93'},
  {juz: 5, arabicName: 'وَالْمُحْصَنَاتُ', startRef: 'An-Nisa’i 24'},
  {juz: 6, arabicName: 'لَا يُحِبُّ اللَّهُ', startRef: 'An-Nisa’i 148'},
  {juz: 7, arabicName: 'وَإِذَا سَمِعُوا', startRef: 'Al-Ma’idah 82'},
  {juz: 8, arabicName: 'وَلَوْ أَنَّنَا', startRef: 'Al-An’am 111'},
  {juz: 9, arabicName: 'قَالَ الْمَلَأُ', startRef: 'Al-A’raf 88'},
  {juz: 10, arabicName: 'وَاعْلَمُوا', startRef: 'Al-Anfal 41'},
  {juz: 11, arabicName: 'يَعْتَذِرُونَ', startRef: 'At-Tawbah 93'},
  {juz: 12, arabicName: 'وَمَا مِنْ دَابَّةٍ', startRef: 'Hud 6'},
  {juz: 13, arabicName: 'وَمَا أُبَرِّئُ', startRef: 'Yusuf 53'},
  {juz: 14, arabicName: 'رُبَمَا', startRef: 'Al-Hijr 1'},
  {juz: 15, arabicName: 'سُبْحَانَ الَّذِي', startRef: 'Al-Isra’i 1'},
  {juz: 16, arabicName: 'قَالَ أَلَمْ', startRef: 'Al-Kahf 75'},
  {juz: 17, arabicName: 'اقْتَرَبَ', startRef: 'Al-Anbiya 1'},
  {juz: 18, arabicName: 'قَدْ أَفْلَحَ', startRef: 'Al-Mu’minun 1'},
  {juz: 19, arabicName: 'وَقَالَ الَّذِينَ', startRef: 'Al-Furqan 21'},
  {juz: 20, arabicName: 'أَمَّنْ خَلَقَ', startRef: 'An-Naml 56'},
  {juz: 21, arabicName: 'اتْلُ مَا أُوحِيَ', startRef: 'Al-Ankabut 46'},
  {juz: 22, arabicName: 'وَمَنْ يَقْنُتْ', startRef: 'Al-Ahzab 31'},
  {juz: 23, arabicName: 'وَمَا لِيَ', startRef: 'Ya-Sin 28'},
  {juz: 24, arabicName: 'فَمَنْ أَظْلَمُ', startRef: 'Az-Zumar 32'},
  {juz: 25, arabicName: 'إِلَيْهِ يُرَدُّ', startRef: 'Fussilat 47'},
  {juz: 26, arabicName: 'حم', startRef: 'Al-Ahqaf 1'},
  {juz: 27, arabicName: 'قَالَ فَمَا خَطْبُكُمْ', startRef: 'Adh-Dhariyat 31'},
  {juz: 28, arabicName: 'قَدْ سَمِعَ اللَّهُ', startRef: 'Al-Mujadilah 1'},
  {juz: 29, arabicName: 'تَبَارَكَ الَّذِي', startRef: 'Al-Mulk 1'},
  {juz: 30, arabicName: 'عَمَّ', startRef: 'An-Naba 1'},
];

export const LAST_TEN_SCHEDULE: {time: string; deed: string}[] = [
  {time: 'Bayan Magrib', deed: 'Buɗa-baki da dabino/ruwa + Addu’a + Sallar Magrib da Sunnah'},
  {time: 'Bayan Isha', deed: 'Sallar Tarawih tare da liman cikin natsuwa da khushu’i'},
  {time: 'Tsakar Dare', deed: 'Karatun Alƙur’ani (Juzu’i 1 ko fiye) + Hutu kaɗan'},
  {time: 'Kashi 3 na Ƙarshe', deed: 'Sallar Tahajjud + doguwar Sujjada + Addu’ar Lailatul Qadr'},
  {time: 'Kafin Alfijir', deed: 'Sayyidul Istigfar + Yin Sahur + Tsayuwar Fajr a jam’i'},
];

export const RAMADAN_STATUS_CARDS_30: RamadanStatusCard[] = [
  {
    day: 1,
    theme: 'Marhaban ya Ramadan!',
    arabic: 'رَمَضَانُ مُبَارَكٌ · اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِالْأَمْنِ وَالْإِيمَانِ',
    hausa:
      'Barka da shigowar watan rahama da gafara! Allah Ya nuna mana ƙarshensa lafiya, Ya karɓi dukkan ibadodinku.',
    source: 'Addu’ar Ganin Wata · Tirmizi (3451)',
  },
  {
    day: 2,
    theme: 'Manufar Azumi: Taqwa',
    arabic: '﴿يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ لَعَلَّكُمْ تَتَّقُونَ﴾',
    hausa:
      'An wajabta muku azumi domin ku samu tsoron Allah (Taqwa) da tsarkin zuciya.',
    source: 'Suratul Baqarah (2:183)',
  },
  {
    day: 3,
    theme: 'Albarkar Sahur',
    arabic: 'تَسَحَّرُوا فَإِنَّ فِي السُّحُورِ بَرَكَةً',
    hausa:
      'Ku yi sahur, ko da da kurɓin ruwa ne — domin lallai a cikin sahur akwai albarka mai yawa.',
    source: 'Sahihul Bukhari (1923)',
  },
  {
    day: 4,
    theme: 'Watan Alƙur’ani',
    arabic: '﴿شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ هُدًى لِّلنَّاسِ﴾',
    hausa:
      'Watan Ramadan shi ne watan Alƙur’ani — kar ka bar rana ɗaya ta wuce ba ka karanta wani sashi ba.',
    source: 'Suratul Baqarah (2:185)',
  },
  {
    day: 5,
    theme: 'Gafara ga Mai Azumi',
    arabic: 'مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ',
    hausa:
      'Wanda ya yi azumin Ramadan da imani da neman lada, za a gafarta masa zunubansa da suka gabata.',
    source: 'Sahihul Bukhari (38)',
  },
  {
    day: 6,
    theme: 'Addu’ar Buɗa-baki',
    arabic: 'ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ',
    hausa:
      'Ƙishirwa ta tafi, jijiyoyi sun jiƙu, kuma lada ya tabbata in sha Allah.',
    source: 'Sunan Abi Dawud (2357)',
  },
  {
    day: 7,
    theme: 'Kiyaye Harshe',
    arabic: 'مَنْ لَمْ يَدَعْ قَوْلَ الزُّورِ فَلَيْسَ لِلَّهِ حَاجَةٌ فِي أَنْ يَدَعَ طَعَامَهُ',
    hausa:
      'Azumi ba barin abinci kawai ba ne — a kame harshe daga ƙarya, gulma, da cutar da mutane.',
    source: 'Sahihul Bukhari (1903)',
  },
  {
    day: 8,
    theme: 'Ciyar da Mai Azumi',
    arabic: 'مَنْ فَطَّرَ صَائِمًا كَانَ لَهُ مِثْلُ أَجْرِهِ',
    hausa:
      'Wanda ya ciyar da mai azumi buɗa-baki, yana da kwatankwacin ladansa ba tare da an rage nasa ba.',
    source: 'Jami’ut Tirmizi (807)',
  },
  {
    day: 9,
    theme: 'Buɗe Ƙofofin Aljannah',
    arabic: 'إِذَا دَخَلَ رَمَضَانُ فُتِّحَتْ أَبْوَابُ الْجَنَّةِ وَغُلِّقَتْ أَبْوَابُ النَّارِ',
    hausa:
      'Ƙofofin Aljannah a buɗe suke — yi gaggawa zuwa aikin alheri tun kafin kwanakin su ƙare!',
    source: 'Sahihul Bukhari (1899)',
  },
  {
    day: 10,
    theme: 'Kammalawar Goma na Farko',
    arabic: '﴿وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ﴾',
    hausa:
      'Allah yana kusa da kai, yana jin kowace addu’arka. Ka yi yawaita roƙonsa cikin kashi na biyu na watan!',
    source: 'Suratul Baqarah (2:186)',
  },
  {
    day: 11,
    theme: 'Ƙofar Ar-Rayyan',
    arabic: 'إِنَّ فِي الْجَنَّةِ بَابًا يُقَالُ لَهُ الرَّيَّانُ يَدْخُلُ مِنْهُ الصَّائِمُونَ',
    hausa:
      'A Aljannah akwai ƙofa ta musamman mai suna Ar-Rayyan — masu azumi kaɗai za su shiga ta.',
    source: 'Sahihul Bukhari (1896)',
  },
  {
    day: 12,
    theme: 'Sallar Tarawih',
    arabic: 'مَنْ قَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ',
    hausa:
      'Wanda ya tsaya sallar dare (Tarawih) da imani da neman lada, an gafarta masa zunubansa na baya.',
    source: 'Sahihul Bukhari (37)',
  },
  {
    day: 13,
    theme: 'Haƙuri da Natsuwa',
    arabic: 'فَإِنْ سَابَّهُ أَحَدٌ أَوْ قَاتَلَهُ فَلْيَقُلْ: إِنِّي صَائِمٌ',
    hausa:
      'Idan aka zage ka ko aka nemi faɗa da kai kana azumi, ka natsu ka ce: “Ni ina azumi ne.”',
    source: 'Sahihul Bukhari (1904)',
  },
  {
    day: 14,
    theme: 'Kyauta da Sadaka',
    arabic: 'مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ',
    hausa:
      'Sadaka ba ta taɓa rage dukiya ba — sai dai ta ƙara mata albarka da tsari daga bala’i.',
    source: 'Sahih Muslim (2588)',
  },
  {
    day: 15,
    theme: 'Rabin Watan Ramadan!',
    arabic: '﴿فَاسْتَبِقُوا الْخَيْرَاتِ﴾',
    hausa:
      'Alhamdulillah, mun kai rabi! Yanzu lokaci ne na ƙara himma da tseren aikata kyawawan ayyuka.',
    source: 'Suratul Baqarah (2:148)',
  },
  {
    day: 16,
    theme: 'Biyayya ga Iyaye',
    arabic: '﴿وَبِالْوَالِدَيْنِ إِحْسَانًا﴾',
    hausa:
      'Mafi soyuwar alheri cikin Ramadan shi ne kyautatawa iyayenka, yi musu addu’a, da taya su aiki.',
    source: 'Suratul Isra’i (17:23)',
  },
  {
    day: 17,
    theme: 'Ranar Nasarar Badar (17 Ramadan)',
    arabic: '﴿وَمَا النَّصْرُ إِلَّا مِنْ عِندِ اللَّهِ الْعَزِيزِ الْحَكِيمِ﴾',
    hausa:
      'A 17 ga Ramadan Allah Ya ba Musulmai nasarar Badar — nasara tana wurin Allah ga masu haƙuri da imani.',
    source: 'Suratul Ali Imrana (3:126)',
  },
  {
    day: 18,
    theme: 'Addu’ar Mai Azumi Ba Ta Faɗuwa',
    arabic: 'ثَلَاثُ دَعَوَاتٍ مُسْتَجَابَاتٌ: دَعْوَةُ الصَّائِمِ...',
    hausa:
      'Daga cikin addu’o’in da Allah ke amsawa: addu’ar mai azumi har sai ya buɗa baki. Ka yi addu’a ga kanka da al’umma!',
    source: 'Jami’ut Tirmizi (3598)',
  },
  {
    day: 19,
    theme: 'Istigfari da Komawa ga Allah',
    arabic: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ',
    hausa:
      'Babban jari a duniya da lahira shi ne yawaita istigfari da tuba ta gaskiya ga Allah Mai gafara.',
    source: 'Sunnah · Sahihul Bukhari (6307)',
  },
  {
    day: 20,
    theme: 'Buɗe Makkah & Shigar Goma na Ƙarshe',
    arabic: '﴿إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ﴾',
    hausa:
      'A 20 ga Ramadan aka buɗe Makkah da yafiya! Yanzu mun tunkari Goma na Ƙarshe — shirya don Lailatul Qadr!',
    source: 'Suratun Nasr (110:1)',
  },
  {
    day: 21,
    theme: 'Daren Mara na 21 · Lailatul Qadr',
    arabic: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    hausa:
      'Dararen Goma na Ƙarshe sun fara! Ka raya daren 21 da addu’a, Tahajjud, da karatun Alƙur’ani.',
    source: 'Jami’ut Tirmizi (3513)',
  },
  {
    day: 22,
    theme: 'Sallar Dare da Natsuwa',
    arabic: '﴿تَتَجَافَىٰ جُنُوبُهُمْ عَنِ الْمَضَاجِعِ يَدْعُونَ رَبَّهُمْ﴾',
    hausa:
      'Masu imani suna nisantar shimfiɗunsu cikin dare suna roƙon Ubangijinsu cikin tsoro da fata.',
    source: 'Suratus Sajdah (32:16)',
  },
  {
    day: 23,
    theme: 'Daren Mara na 23 · Nemi Daren Daraja',
    arabic: '﴿لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ﴾',
    hausa:
      'Daren da ya fi watanni dubu alheri! Ko da minti 15 na sallah da kuka ga Allah na iya canza rayuwarka.',
    source: 'Suratul Qadr (97:3)',
  },
  {
    day: 24,
    theme: 'Ƙawata Goma na Ƙarshe da Sadaka',
    arabic: 'وَلَا تَبْخَلُوا · وَالْيَدُ الْعُلْيَا خَيْرٌ مِنَ الْيَدِ السُّفْلَىٰ',
    hausa:
      'Hannu mai bayarwa ya fi hannu mai karɓa alheri — ka taimaki maƙwabcinka ko maraya kafin Idi ya zo!',
    source: 'Sahihul Bukhari (1429)',
  },
  {
    day: 25,
    theme: 'Daren Mara na 25 · Ain Jalut & Himma',
    arabic: 'اللَّهُمَّ بَلِّغْنَا لَيْلَةَ الْقَدْرِ وَاجْعَلْنَا مِنْ عُتَقَائِكَ مِنَ النَّارِ',
    hausa:
      'Ya Allah Ka sada mu da daren Lailatul Qadr, Ka kuma sanya mu cikin waɗanda Ka ’yanta daga wuta.',
    source: 'Addu’ar Goma na Ƙarshe',
  },
  {
    day: 26,
    theme: 'Kada Ka Manta da Zakatul Fitr',
    arabic: 'طُهْرَةً لِلصَّائِمِ مِنَ اللَّغْوِ وَالرَّفَثِ، وَطُعْمَةً لِلْمَسَاكِينِ',
    hausa:
      'Zakatul Fitr tana tsarkake azumi kuma tana ciyar da talakawa ranar Idi — ka fara shiryawa tun yanzu!',
    source: 'Sunan Abi Dawud (1609)',
  },
  {
    day: 27,
    theme: 'Daren Mara na 27 · Yawaita Addu’a',
    arabic: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    hausa:
      'Kada ka bari daren 27 ya wuce cikin barci ko waya! Ka roƙi Allah gafara, lafiya, shiriya, da Aljanna.',
    source: 'Jami’ut Tirmizi (3513)',
  },
  {
    day: 28,
    theme: 'Gafara da Kyakkyawan Zato ga Allah',
    arabic: '﴿قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ﴾',
    hausa:
      'Kada ku yanke ƙauna daga rahamar Allah — Shi Mai gafarta dukkan zunubai ne ga wanda ya tuba.',
    source: 'Suratuz Zumar (39:53)',
  },
  {
    day: 29,
    theme: 'Daren Mara na Ƙarshe (29)',
    arabic: 'إِنَّمَا الْأَعْمَالُ بِالْخَوَاتِيمِ',
    hausa:
      'Lallai ana auna ayyuka ne da ƙarshensu! Ka kammala Ramadan da kyau, da addu’a, da fatan karɓuwa.',
    source: 'Sahihul Bukhari (6607)',
  },
  {
    day: 30,
    theme: 'Barka da Kammala Ramadan & Sallah Idi',
    arabic: 'تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ صَالِحَ الْأَعْمَالِ',
    hausa:
      'Alhamdulillah! Allah Ya karɓa mana da ku ibadodin Ramadan, Ya nuna mana na badi lafiya. Kar ku manta da azumi 6 na Shawwal!',
    source: 'Gaisuwar Sallah Idi · Sahabbai',
  },
];

export interface LailatulQadrSign {
  id: string;
  phase: 'Daren' | 'Safiyar Gobe';
  title: string;
  detail: string;
  source: string;
}

export const LAILATUL_QADR_SIGNS: LailatulQadrSign[] = [
  {
    id: 'calm-night',
    phase: 'Daren',
    title: 'Dare Mai Natsuwa da Daidaiton Yanayi',
    detail:
      'Ba shi da zafi mai tsanani kuma ba shi da sanyi mai zafi — zuciya tana jin sanyi, nutsuwa, da sauƙin ibada a cikinsa.',
    source: 'Sahih Ibn Khuzaimah (2192) · Hasan',
  },
  {
    id: 'bright-sky',
    phase: 'Daren',
    title: 'Sama Mai Haske da Kwanciyar Hankali',
    detail:
      'An ruwaito cewa daren yana da haske mai daɗi (kamar hasken wata mai sanyi) ba duhu mai ban tsoro ba, kuma babu tsawa ko iska mai zafi.',
    source: 'Musnad Ahmad (22765)',
  },
  {
    id: 'gentle-sun',
    phase: 'Safiyar Gobe',
    title: 'Fitowar Rana Ba Tare da Haske Mai Zafi Ba',
    detail:
      'A safiyar gobe, rana takan fito fari/mai taushi ba tare da hasken zafi mai hawa idanu ba (kamar farantin azurfa).',
    source: 'Sahih Muslim (762)',
  },
  {
    id: 'hidden-wisdom',
    phase: 'Daren',
    title: 'Hikimar Ɓoye Daren',
    detail:
      'An ɓoye takamaiman daren domin Musulmai su himmatu a dukkan dararen goma na ƙarshe, ba dare ɗaya kacal (kamar 27) ba.',
    source: 'Sahihul Bukhari (2023)',
  },
];

export interface LastTenMisconception {
  id: string;
  myth: string;
  correction: string;
  source: string;
}

export const LAST_TEN_MISCONCEPTIONS: LastTenMisconception[] = [
  {
    id: 'only-27',
    myth: 'Daren 27 kawai shi ne Lailatul Qadr.',
    correction:
      'Ko da yake ya fi ƙarfi a zato ga wasu malamai, Lailatul Qadr tana iya faɗawa a kowane daren mara (21, 23, 25, 27, 29), har ma tana iya canzawa daga shekara zuwa shekara!',
    source: 'Sahihul Bukhari (2017)',
  },
  {
    id: 'miracle-trees',
    myth: 'Dole a ga itatuwa suna sujjada ko ruwa ya daskare.',
    correction:
      'Babu wani hadisi ingantacce da ya tabbatar da waɗannan alamu. Lailatul Qadr ana nemanta da ibada, sallah, da addu’a ne — ba da jiran mu’ujiza a sararin sama ba.',
    source: 'Fatawar Malaman Sunnah',
  },
  {
    id: 'women-excuse',
    myth: 'Mace mai haila ba ta da rabo a daren Lailatul Qadr.',
    correction:
      'Ƙarya ne! Tana iya yawaita zikiri, istigfari, tasbihi, salatin Annabi (ﷺ), sadaka, da addu’ar “Allahumma innaka Afuwwun...” har ta sami cikakken ladan daren!',
    source: 'Sharhin Sahih Muslim & Fatwa',
  },
  {
    id: 'phone-night',
    myth: 'Raya dare yana nufin zama a ido kawai (ko da da waya ko hira).',
    correction:
      'Raya dare shi ne cika lokaci da sallah, Alƙur’ani, zikiri, da addu’a cikin khushu’i — barin hira da hayaniyar waya yana cikin babban sirrin daren.',
    source: 'Sahihul Bukhari (2024)',
  },
];

export const LAST_TEN_DUAS: RamadanDua[] = [
  {
    id: 'lt-afuww',
    title: 'Babbar Addu’ar Lailatul Qadr',
    occasion: 'A sujjada, tsayuwar dare, da kowane lokaci a Goma na Ƙarshe',
    arabic: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    hausa:
      'Ya Allah! Lallai Kai Mai afuwa ne, Kuma Kana son afuwa, don haka Ka yi min afuwa.',
    source: 'Jami’ut Tirmizi (3513) — Sahih',
  },
  {
    id: 'lt-ya-muqallib',
    title: 'Addu’ar Tabbata Kan Addini da Shiriya',
    occasion: 'Don Allah Ya tabbatar da imani bayan Ramadan',
    arabic: 'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ',
    hausa: 'Ya Mai juya zukata! Ka tabbatar da zuciyata a kan addininKa.',
    source: 'Jami’ut Tirmizi (2140) — Sahih',
  },
  {
    id: 'lt-jannah-fire',
    title: 'Neman Aljannah da Tsari daga Wuta',
    occasion: 'Cikin dararen ’yanta bayi daga wuta (21–30)',
    arabic:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ وَأَعُوذُ بِكَ مِنَ النَّارِ',
    hausa: 'Ya Allah! Ina roƙon Ka Aljannah, kuma ina neman tsarin Ka daga wuta.',
    source: 'Sunan Abi Dawud (792) — Sahih',
  },
  {
    id: 'lt-parents',
    title: 'Addu’ar Iyayenmu da Zuriyarmu',
    occasion: 'Domin iyaye masu rai da waɗanda suka rasu',
    arabic:
      'رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ',
    hausa:
      'Ya Ubangijinmu! Ka gafarta min, da mahaifana, da muminai a ranar da za a tsayar da hisabi.',
    source: 'Suratul Ibrahim (14:41)',
  },
  {
    id: 'lt-khawateem',
    title: 'Addu’ar Kyakkyawan Ƙarshe & Karɓuwar Ayyuka',
    occasion: 'A kammala kowace ibada cikin dare',
    arabic: 'رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ',
    hausa:
      'Ya Ubangijinmu! Ka karɓa daga gare mu; lallai Kai ne Mai ji, Masani.',
    source: 'Suratul Baqarah (2:127)',
  },
];

export interface ItikafChecklistItem {
  id: string;
  label: string;
  note: string;
}

export const ITIKAF_CHECKLIST: ItikafChecklistItem[] = [
  {id: 'niyyah', label: 'Sabunta Niyya tsarkakakkiya', note: 'Keɓe kai don Allah kaɗai ba don riya ko gajiya ba.'},
  {id: 'enter-20', label: 'Shiga Masallaci kafin Magrib 20 ga Ramadan', note: 'Sunnah ce a fara tun daren farko na Goma na Ƙarshe.'},
  {id: 'mushaf', label: 'Mus’hafin Alƙur’ani & Littafin Azkar', note: 'Don karatu a natsuwa ba tare da amfani da waya ba.'},
  {id: 'hygiene', label: 'Tsafta: Aswaki, tawul, da tufafi masu tsafta', note: 'Kiyaye ƙamshin baki da jiki don mutunta masallaci.'},
  {id: 'food-plan', label: 'Shirin Sahur da Buɗa-baki', note: 'A tsara da iyali ko aboki don kada a riƙa fita akai-akai.'},
  {id: 'phone-off', label: 'Rage waya da kafofin sada zumunta', note: 'Kashe ko sanya Silent — wannan lokacin ganawa da Allah ne.'},
  {id: 'family-perm', label: 'Bawa iyali haƙƙinsu da izini (ga mace)', note: 'Tabbatar komai na gida yana cikin tsari kafin a shiga.'},
];

export interface KhatamTip {
  id: string;
  title: string;
  body: string;
}

export const KHATAM_PRACTICAL_TIPS: KhatamTip[] = [
  {
    id: 'consistency',
    title: 'Sirrin Dawwama (Kar Ka Bari Ya Taru)',
    body: 'Karatu shafi 4 bayan kowace Sallah yana da sauƙi fiye da jiran dare a haɗa shafi 20 a lokaci ɗaya. Ko ka makara, ka cika a sallah ta gaba.',
  },
  {
    id: 'women-excuse',
    title: 'Tsari ga Mace Mai Haila / Biƙi',
    body: 'Tana iya ci gaba da bitar abin da ta haddace ko sauraron tilawa da fahimtar tafsirin ma’ana (ba ta rasa ladan alaƙa da Alƙur’ani ba!). Malaman fiƙihu da yawa sun bayar da izinin karatu daga waya ko da safar hannu ga mai buƙata.',
  },
  {
    id: 'workers',
    title: 'Ga Ma’aikata da Masu Kasuwa',
    body: 'Yi amfani da minti 10 kafin fitowa aiki (bayan Fajr) da minti 10 bayan Magrib. Sanya alamar shafi (bookmark) don kada ka ɓata lokaci wajen neman wurin da ka tsaya.',
  },
  {
    id: 'tadabbur',
    title: 'Karatu da Fahimta (Tadabburi)',
    body: 'Ba yawan sauka kawai ne manufa ba! Tsaya a ayoyin addu’a ka roƙi Allah, a ayoyin rahama ka yi fata, a ayoyin azaba ka nemi tsari. Ayah ɗaya da ta canza zuciyarka ta fi sauka ba tare da hankali ba.',
  },
];

export interface RamadanMistakeItem {
  id: string;
  mistake: string;
  correction: string;
  reference: string;
}

export const RAMADAN_COMMON_MISTAKES: RamadanMistakeItem[] = [
  {
    id: 'spoken-niyyah',
    mistake: 'Fadin “Nawaitu sauma ghadin...” a baki da ƙarfi kowane dare.',
    correction: 'Niyya a zuciya take. Tashi don yin sahur da nufin azumin gobe ya isar da niyya!',
    reference: 'Majmu’ul Fatawa · Ibn Taymiyyah',
  },
  {
    id: 'early-imsak',
    mistake: 'Barin ci da sha tun minti 20–30 kafin alfijir bisa tsoro.',
    correction: 'Sunnah ce a jinkirta sahur har kusa da kiran sallar Fajr (sai dai a kiyaye shigar alfijir).',
    reference: 'Sahihul Bukhari (1921)',
  },
  {
    id: 'late-iftar',
    mistake: 'Jinkirta buɗa-baki har sai an gama sallar Magrib.',
    correction: 'Sunnah ce a gaggauta buɗa-baki da dabino ko ruwa da zaran an tabbatar da faɗuwar rana, sannan a yi sallah.',
    reference: 'Sahihul Bukhari (1957)',
  },
  {
    id: 'over-eating',
    mistake: 'Cika ciki da abinci mai nauyi a buɗa-baki.',
    correction: 'Cin abinci kaɗan (kamar dabino 3 da ruwa/kunu) yana barin jiki da sauƙi don Sallar Magrib da Tarawih.',
    reference: 'Sunan at-Tirmizi (2380)',
  },
  {
    id: 'skip-prayer',
    mistake: 'Yin azumi amma ana barin salloli 5 ko barci har Azahar.',
    correction: 'Sallah ita ce ginshiƙin addini bayan Kalmar Shahada! Kada ka ɓata ladan azuminka da sakacin sallah.',
    reference: 'Sahih Muslim (82)',
  },
  {
    id: 'delay-fitr',
    mistake: 'Fitar da Zakatul Fitr bayan an kammala Sallar Idi.',
    correction: 'Dole a fitar da ita kafin Sallar Idi (ko kwana 1–2 kafin Idi). Idan ta wuce sallah ta zama sadaka kawai.',
    reference: 'Sunan Abi Dawud (1609)',
  },
];

export interface ShawwalPoint {
  id: string;
  title: string;
  body: string;
  source?: string;
}

export const SHAWWAL_GUIDE_POINTS: ShawwalPoint[] = [
  {
    id: 'virtue',
    title: 'Falalar Azumin Shekara Ɗaya Cikakkiya',
    body: 'Allah Yana ninka kyakkyawan aiki sau goma (10): Azumin Ramadan (30 × 10 = 300) da Azumi 6 na Shawwal (6 × 10 = 60) = kwanaki 360 — kamar ka yi azumin shekara gaba ɗaya!',
    source: 'Sahih Muslim (1164)',
  },
  {
    id: 'start-day',
    title: 'Lokacin Fara Shi (Bayan Ranar Idi)',
    body: 'Haramun ne a yi azumi a ranar Idi (1 ga Shawwal). Ana iya farawa tun daga ranar 2 ga Shawwal har zuwa ƙarshen watan Shawwal.',
    source: 'Sahihul Bukhari (1990)',
  },
  {
    id: 'split-or-join',
    title: 'A Jere Ko A Raba Cikin Watan?',
    body: 'Duk yadda ya sauƙaƙa maka: ana iya yin su kwana 6 a jere, ko a raba (misali Litinin da Alhamis). Muhimmin abu shi ne a kammala 6 kafin watan Shawwal ya ƙare.',
    source: 'Fatawar Malaman Sunnah',
  },
  {
    id: 'qada-first',
    title: 'Ramuwa (Qada) Kafin Shawwal?',
    body: 'Mafi yawan malamai sun fi so wanda ake bi azumin Ramadan (kamar mace mai haila ko matafiyi) ya fara rama wajibi kafin na Shawwal, domin hadisin ya ce “Wanda ya yi azumin Ramadan sannan ya biyo shi da shida na Shawwal.” Idan lokaci ya ƙure, ana iya yin na Shawwal da niyyarsu sannan a rama wajibi kafin Ramadan na gaba (bisa ra’ayin wasu malamai).',
    source: 'Al-Mughni · Majmu’ul Fatawa',
  },
  {
    id: 'intention-combine',
    title: 'Za A Haɗa Niyyar Ramuwa da Shawwal?',
    body: 'Mafi inganci: kada a haɗa niyyar farilla (Qada) da nafila (Shawwal) don samun cikakken ladan shekara guda — kowanne yana da nasa lokaci da ladansa na musamman.',
  },
  {
    id: 'sign-acceptance',
    title: 'Alamar Karɓuwar Ramadan',
    body: 'Magabata na ƙwarai sun ce: “Daga cikin alamun karɓuwar kyakkyawan aiki akwai ci gaba da aikata wani alherin bayansa.” Azumi 6 na Shawwal yana horar da zuciya kar ta koma lalaci bayan Ramadan!',
  },
];

export interface FastingExcuseCategory {
  id: string;
  title: string;
  ruling: string;
  summary: string;
  details: string[];
  source: string;
}

export const FASTING_EXCUSE_CATEGORIES: FastingExcuseCategory[] = [
  {
    id: 'sick-temp',
    title: 'Mara Lafiya (Ciwon Da Ake Sa Ran Warkewa)',
    ruling: 'Qada (Ramuwa)',
    summary: 'Zai sha azumi idan ya ji wahala ko zai ƙara ciwo, ya rama bayan warkewa.',
    details: [
      'Idan likita amintacce ko gogewa ta nuna azumi zai ƙara cuta ko jinkirta warkewa, an halatta (wani lokaci ma ya wajaba) ya sha.',
      'Ba ya fitar da abinci (Fidya) — zai ƙirga kwanakin da ya sha ya rama su bayan ya warke kafin Ramadan na gaba.',
      'Idan rashin lafiya mai sauƙi ce (kamar ɗan ciwon kai mara tsanani), ya ci gaba da azumi.',
    ],
    source: 'Suratul Baqarah (2:184–185)',
  },
  {
    id: 'traveler',
    title: 'Matafiyi (Tafiya Mai Nisa)',
    ruling: 'Zaɓi + Qada',
    summary: 'Yana da zaɓin ya yi azumi ko ya sha ya rama daga baya.',
    details: [
      'Ana la’akari da tafiya ta shari’a (kimanin kilomita 80–85 zuwa sama, bisa yawancin malamai).',
      'Idan azumi bai wahalar da shi ba, yin azumin yana da kyau don ya huta da bashi.',
      'Idan tafiya tana da wahala ko zafi mai tsanani, shan azumi shi ne Sunnah (Allah na son a karɓi rangwamenSa).',
    ],
    source: 'Sahihul Bukhari (1943) · Sahih Muslim (1121)',
  },
  {
    id: 'menstruation',
    title: 'Mace Mai Haila Ko Biƙi',
    ruling: 'Haramun ta yi + Qada',
    summary: 'Dole ta ajiye azumi (ko da minti 1 kafin Magrib ne), ta rama kwanakin daga baya.',
    details: [
      'Ba a halatta mace mai jinin haila ko biƙi ta yi azumi ba; idan ta yi bai inganta ba.',
      'Za ta rama azumin kawai (Qada), ba ta rama sallar da ta wuce a lokacin haila ba.',
      'Idan jinin ya ɗauke kafin alfijir, za ta yi niyya ta fara azumin ranar ko da bayan alfijir za ta yi wanka.',
    ],
    source: 'Sahihul Bukhari (304) · Sahih Muslim (335)',
  },
  {
    id: 'pregnant-nursing',
    title: 'Mai Ciki Ko Mai Shayarwa',
    ruling: 'Qada (ko Fidya)',
    summary: 'Idan ta ji tsoron cutuwa ga kanta ko ga jaririnta, za ta sha azumi.',
    details: [
      'A ra’ayin mafi yawan malaman fiƙihu (ciki har da Ibn Baz da Ibn Uthaimin): tana da hukunci kamar mara lafiya — za ta sha ta rama (Qada) daga baya lokacin da ta samu sauƙi.',
      'A ra’ayin wasu Sahabbai (kamar Ibn Abbas & Ibn Umar RA): idan tsoron na jaririn kaɗai ne, za ta ciyar da miskini (Fidya) maimakon ramuwa — don haka a tambayi malamin gari idan lamarin ya daɗe shekaru.',
    ],
    source: 'Sunan an-Nasa’i (2274) · Fatawar Malamai',
  },
  {
    id: 'elderly-chronic',
    title: 'Tsoho / Tsohuwa & Ciwo Mai Tsawo',
    ruling: 'Fidya (Ciyarwa)',
    summary: 'Ba su da ramuwa — za su ciyar da miskini 1 ga kowace rana.',
    details: [
      'Ga tsohon da ba zai iya azumi ba, ko mara lafiyar da ba a sa ran warkewarsa (bisa shaidar likita).',
      'Fidya: ciyar da miskini ɗaya a kowace rana — kimanin mudu 2 (rabin Sa’i ≈ 1.5 kg) na abincin gari (shinkafa, masara, gero) ko dafaffen abincin da zai ƙosar da mutum ɗaya.',
      'Ana iya fitarwa kullum ko a tara a bai wa miskini a ƙarshen watan.',
    ],
    source: 'Suratul Baqarah (2:184) · Sahihul Bukhari (4505)',
  },
  {
    id: 'deceased',
    title: 'Wanda Ya Mutu Ana Binsa Azumin Bashi',
    ruling: 'Waliyyi ya rama / Fidya',
    summary: 'Idan ya samu lokacin ramawa bai rama ba kafin rasuwarsa.',
    details: [
      'Annabi (ﷺ) ya ce: “Wanda ya mutu alhali ana binsa azumi, waliyyinsa zai iya yin azumin a madadinsa.”',
      'Idan waliyyi bai iya yin azumin ba, ana iya fitar da Fidya (ciyar da miskini ɗaya ga kowace rana) daga dukiyar mamacin.',
      'Idan ya rasu cikin rashin lafiya kafin ya sami ikon ramawa, babu bashi a kansa.',
    ],
    source: 'Sahihul Bukhari (1952) · Sahih Muslim (1147)',
  },
];

export interface OfflineDuaAudio {
  id: string;
  title: string;
  occasion: string;
  reciter: string;
  arabic: string;
  hausa: string;
  source: string;
  audioSrc: string;
}

export const OFFLINE_KHUSHUI_DUAS: OfflineDuaAudio[] = [
  {
    id: 'rabbana-atina',
    title: 'Addu’ar Alherin Duniya da Lahira',
    occasion: 'Addu’ar yau da kullum da kafin buɗa-baki',
    reciter: 'Mishary Rashid Alafasy',
    arabic:
      'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    hausa:
      'Ya Ubangijinmu! Ka ba mu kyakkyawa a duniya da kyakkyawa a lahira, Ka kuma tsare mu daga azabar wuta.',
    source: 'Suratul Baqarah (2:201)',
    audioSrc: '/audio/duas/rabbana-atina.mp3',
  },
  {
    id: 'rabbana-la-tuzigh',
    title: 'Addu’ar Tabbata Kan Shiriya',
    occasion: 'Don kar zuciya ta karkace bayan Ramadan',
    reciter: 'Mishary Rashid Alafasy',
    arabic:
      'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً ۚ إِنَّكَ أَنْتَ الْوَهَّابُ',
    hausa:
      'Ya Ubangijinmu! Kar Ka karkatar da zukatanmu bayan Ka shiryar da mu, kuma Ka ba mu rahama daga gare Ka; lallai Kai ne Mai yawan kyauta.',
    source: 'Suratul Ali Imrana (3:8)',
    audioSrc: '/audio/duas/rabbana-la-tuzigh.mp3',
  },
  {
    id: 'rabbana-samina',
    title: 'Addu’ar Neman Gafara da Khushu’i',
    occasion: 'Cikin kukan dare da Tahajjud',
    reciter: 'Mishary Rashid Alafasy',
    arabic:
      'رَبَّنَا إِنَّنَا سَمِعْنَا مُنَادِيًا يُنَادِي لِلْإِيمَانِ أَنْ آمِنُوا بِرَبِّكُمْ فَآمَنَّا ۚ رَبَّنَا فَاغْفِرْ لَنَا ذُنُوبَنَا وَكَفِّرْ عَنَّا سَيِّئَاتِنَا وَتَوَفَّنَا مَعَ الْأَبْرَارِ',
    hausa:
      'Ya Ubangijinmu! Mun ji mai kira yana kira zuwa imani cewa ku yi imani da Ubangijinku, sai muka yi imani. Ya Ubangijinmu! Ka gafarta mana zunubanmu, Ka kankare mana munanan ayyukanmu, Ka kuma karɓi rayukanmu tare da nagartattu.',
    source: 'Suratul Ali Imrana (3:193)',
    audioSrc: '/audio/duas/rabbana-samina.mp3',
  },
  {
    id: 'rabbana-ighfir-li',
    title: 'Addu’ar Gafara ga Iyaye da Muminai',
    occasion: 'Domin iyaye masu rai da waɗanda suka rasu',
    reciter: 'Mishary Rashid Alafasy',
    arabic:
      'رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ',
    hausa:
      'Ya Ubangijinmu! Ka gafarta min, da mahaifana, da muminai a ranar da za a tsayar da hisabi.',
    source: 'Suratul Ibrahim (14:41)',
    audioSrc: '/audio/duas/rabbana-ighfir-li.mp3',
  },
  {
    id: 'rabbana-la-tuakhidhna',
    title: 'Addu’ar Neman Sauƙi, Afuwa da Nasara',
    occasion: 'Addu’ar ƙarshen Suratul Baqarah (cikin dare)',
    reciter: 'Mishary Rashid Alafasy',
    arabic:
      'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
    hausa:
      'Allah ba Ya ɗora wa rai sai abin da yake da ikon yi... Ya Ubangijinmu! Kar Ka kama mu idan muka manta ko muka yi kuskure. Ya Ubangijinmu! Kar Ka ɗora mana nauyi... Ka yi mana afuwa, Ka gafarta mana, Ka ji ƙan mu; Kai ne Majibincinmu, Ka taimake mu a kan mutane kafirai.',
    source: 'Suratul Baqarah (2:286)',
    audioSrc: '/audio/duas/rabbana-la-tuakhidhna.mp3',
  },
];


