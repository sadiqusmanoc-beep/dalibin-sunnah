export interface TauhidiDalili {
  arabic: string;
  source: string;
  hausaTranslation: string;
}

export interface TauhidiSection {
  heading: string;
  dalili?: TauhidiDalili;
  paragraphs: string[];
  bullets?: Array<{
    title: string;
    arabic?: string;
    explanation: string;
  }>;
}

export interface TauhidiLesson {
  id: string;
  number: number;
  hausaTitle: string;
  englishSubtitle: string;
  summary: string;
  mainDalili: TauhidiDalili;
  sections: TauhidiSection[];
  practicalTakeaways: string[];
}

export const TAUHIDI_LESSONS: TauhidiLesson[] = [
  {
    id: 'tauhidi-01',
    number: 1,
    hausaTitle: 'Ma’anar Tauhidi, Hikimar Halitta da Falalarsa',
    englishSubtitle: 'Meaning of Tawhid, Purpose of Creation & Virtues',
    summary:
      'Sanin tushen da ya sa Allah Ya halicci aljanu da mutane, ma’anar Tauhidi a harshe da shari’a, da manyan falalolin da Allah Ya tanadar wa ma’abota Tauhidi a duniya da lahira.',
    mainDalili: {
      arabic: 'وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ',
      source: 'Surah Adh-Dhariyat (51:56)',
      hausaTranslation:
        '“Kuma Ban halicci aljanu da mutane ba sai domin su bauta Mini (su kaɗaita Ni da bauta).”',
    },
    sections: [
      {
        heading: '1. Ma’anar Tauhidi a Harshen Larabci da Shari’a',
        paragraphs: [
          'Kalmar Tauhidi (التَّوْحِيد) a harshen Larabci tana nufin sanya abu ya zama guda ɗaya tak, ba tare da haɗa shi da wani ba (إفراد الشيء). A shari’ar Musulunci kuwa, Tauhidi shi ne kaɗaita Allah Maɗaukaki a cikin abin da Ya keɓanta da Shi na Rububiyya (Ubangijintaka), da Uluhiyya (cancantar bauta), da SunayenSa da SiffofinSa kyawawa.',
          'Malaman Sunnah kamar Imam Ibn Abbas (ra) sun fassara faɗin Allah “sai domin su bauta Mini” da “sai domin su kaɗaita Ni da bauta”. Don haka babu wata manufa da ta fi girma a rayuwar ɗan Adam kamar sanin Mahaliccinsa da bautawa Shi kaɗai ba tare da abokin tarayya ba.',
          'Dukkan manzanni tun daga Annabi Nuhu, Ibrahim, Musa, Isa har zuwa cikamakin Annabawa Muhammadu ﷺ, abu na farko da suka fara kira zuwa gare shi shi ne Tauhidi. Allah Ya ce a cikin Alƙur’ani: “Hakika Mun aika manzo a cikin kowace al’umma (yana cewa): Ku bauta wa Allah kuma ku nisanci ɗagutu (duk abin da ake bautawa koma bayan Allah).” (An-Nahl: 36).',
        ],
      },
      {
        heading: '2. Haƙƙin Allah a Kan BayinSa (Hadisin Mu’adh bn Jabal)',
        dalili: {
          arabic:
            'حَقُّ اللَّهِ عَلَى الْعِبَادِ أَنْ يَعْبُدُوهُ وَلَا يُشْرِكُوا بِهِ شَيْئًا، وَحَقُّ الْعِبَادِ عَلَى اللَّهِ أَنْ لَا يُعَذِّبَ مَنْ لَا يُشْرِكُ بِهِ شَيْئًا',
          source: 'Sahih al-Bukhari (2856) da Sahih Muslim (30)',
          hausaTranslation:
            '“Haƙƙin Allah a kan bayi shi ne su bauta Masa kuma kada su haɗa Shi da komai; haƙƙin bayi kuwa a kan Allah (na falala da rahamarSa) shi ne kada Ya azabtar da wanda ba ya haɗa Shi da komai.”',
        },
        paragraphs: [
          'Wannan hadisi mai girma yana nuna cewa babban haƙƙin da Allah ke nema daga gare mu ba kuɗi ba ne, ba mulki ba ne, ba kuma ƙarfi ba ne; illa dai mu bauta Masa Shi kaɗai kuma mu tsarkake ibadarmu daga kowace irin shirka.',
          'A yayin da bawa ya tsare wannan haƙƙi na Tauhidi, Allah Ya yi alƙawarin tseratar da shi daga dawwama a Wuta, kuma Ya ba shi aminci cikakke a ranar Alƙiyama.',
        ],
      },
      {
        heading: '3. Manyan Falalolin Tauhidi a Duniya da Lahira',
        paragraphs: [
          'Tauhidi shi ne mafi girman ni’ima da Allah ke ba wa bawa. Idan ya zauna a zuciya da gaskiya, yana haifar da haske, nutsuwa, da ƙarfafa imani. Ga wasu daga cikin falalolinsa:',
        ],
        bullets: [
          {
            title: 'Kankare Zunubai da Shafe Kurakurai',
            explanation:
              'Allah Ya ce waɗanda suka yi imani ba su cakuda imaninsu da zalunci (wato shirka) ba, su ne suke da aminci kuma su ne shiryayyu (Al-An’am: 82). Hadisin Ubadah bn Samit yana tabbatar da cewa duk wanda ya shaida Tauhidi da gaskiya, Allah zai shigar da shi Aljanna a kan duk halin da ya mutu a kai na ayyuka.',
          },
          {
            title: 'Shiga Aljanna Ba Tare da Hisabi ko Azaba Ba',
            explanation:
              'Annabi ﷺ ya ba da labarin mutane dubu saba’in (70,000) daga al’ummarsa da za su shiga Aljanna ba hisabi ba azaba: su ne waɗanda ba sa neman a yi musu ruqya saboda yawan tawakkali, ba sa yin lallen wuta (kaiyi), ba sa camfi, kuma ga Ubangijinsu kaɗai suke dogara.',
          },
          {
            title: 'Samun Ceton Annabi Muhammadu ﷺ (Shafa’ah)',
            explanation:
              'Lokacin da Abu Huraira (ra) ya tambayi Annabi ﷺ game da wanda ya fi kowa rabauta da cetonsa a ranar Alƙiyama, sai ya ce: “Wanda ya fi kowa farin ciki da cetona shi ne wanda ya faɗi La ilaha illAllah da tsarkin zuciyarsa.”',
          },
          {
            title: 'Yalwar Zuciya da Daina Tsoron Halittu',
            explanation:
              'Mai Tauhidi na gaskiya ya san cewa amfani da cutarwa suna hannun Allah kaɗai; don haka ba ya roƙon mutum ko aljani ko kabari, ba ya kuma tsoron wani mai mulki ko boka matuƙar yana tare da Allah.',
          },
        ],
      },
    ],
    practicalTakeaways: [
      'Ka sanya neman ilimin Tauhidi a gaban kowane ilimi domin shi ne tushen da ake gina dukkan ayyuka a kansa.',
      'Ka riƙa sabunta niyya a kowace ibada (Sallah, azumi, sadaƙa, karatun Alƙur’ani) cewa kana yi ne don Allah kaɗai.',
      'Ka gode wa Allah a kullum da Ya shiryar da kai zuwa ga Tauhidi, ka kuma yawaita addu’ar tabbatuwa a kansa.',
    ],
  },
  {
    id: 'tauhidi-02',
    number: 2,
    hausaTitle: 'Asali Uku (Al-Usul ath-Thalathah): Tambayoyin Kabari',
    englishSubtitle: 'The Three Fundamental Principles Every Muslim Must Know',
    summary:
      'Cikakken bayani game da ginshiƙai uku waɗanda ake tambayar kowane bawa a kansu cikin kabari: Sanin Ubangiji, Sanin Addinin Musulunci da dalilai, da Sanin Annabi Muhammadu ﷺ.',
    mainDalili: {
      arabic:
        'فَيَأْتِيهِ مَلَكَانِ فَيُجْلِسَانِهِ فَيَقُولَانِ لَهُ: مَنْ رَبُّكَ؟ وَمَا دِينُكَ؟ وَمَنْ نَبِيُّكَ؟',
      source: 'Hadisin Al-Bara’ ibn Azib · Abu Dawud da Ahmad (Ingantacce)',
      hausaTranslation:
        '“Mala’iku biyu za su zo masa su zaunar da shi su ce masa: Wane ne Ubangijinka? Mene ne addininka? Wane ne Annabinka?”',
    },
    sections: [
      {
        heading: '1. Asali na Farko: Sanin Ubangijinka (Ma’rifatur-Rabb)',
        paragraphs: [
          'Idan aka tambaye ka: Wane ne Ubangijinka? Amsarka ita ce: Ubangijina shi ne Allah wanda Ya rene ni kuma Ya reni dukkan halittu da ni’imominSa. Shi ne abin bautata, ba ni da wani abin bauta koma bayanSa.',
          'Ta yaya ake sanin Allah? Ana sanin Allah ta hanyar ayoyinSa na halitta (kamar dare da rana, rana da wata, sammai da ƙasa, ruwan sama da tsirrai) da kuma abubuwan da Ya halitta masu ban mamaki, tare da ayoyinSa na wahayi wato Alƙur’ani Mai Girma.',
          'Ubangiji shi ne wanda ya cancanci a bauta Masa domin Shi ya halicce mu lokacin da ba mu komai, Ya azurta mu, Ya ba mu lafiya da hankali, Ya kuma aiko mana da Manzanni su nuna mana hanya.',
        ],
      },
      {
        heading: '2. Asali na Biyu: Sanin Addinin Musulunci da Dalilai',
        paragraphs: [
          'Ma’anar Musulunci (الإسلام) ita ce: Miƙa wuya ga Allah da Tauhidi, da yin biyayya gare Shi da aiki, da barranta daga shirka da ma’abotanta. Addinin Musulunci yana da matakai guda uku (Hadisin Jibril):',
        ],
        bullets: [
          {
            title: 'Mataki na 1: Al-Islam (Rukunai 5)',
            explanation:
              'Shaidawa babu abin bautawa da gaskiya sai Allah kuma Muhammadu Manzon Allah ne, tsayar da Sallah, bayar da Zakka, Azumin watan Ramadan, da Hajji ga wanda ya sami iko.',
          },
          {
            title: 'Mataki na 2: Al-Iman (Rukunai 6)',
            explanation:
              'Imani da Allah, da Mala’ikunSa, da LittattafanSa, da ManzanninSa, da Ranar Ƙarshe, da Imani da Ƙaddara mai daɗi da marar daɗi.',
          },
          {
            title: 'Mataki na 3: Al-Ihsan (Kyautatawa)',
            explanation:
              'Ka bauta wa Allah kamar kana ganinSa; domin ko da ba ka ganinSa, lallai Shi yana ganinka.',
          },
        ],
      },
      {
        heading: '3. Asali na Uku: Sanin Annabinka Muhammadu ﷺ',
        paragraphs: [
          'Shi ne Muhammadu ɗan Abdullahi ɗan Abdul-Muṭṭalib ɗan Hashim. Hashim yana cikin ƙabilar Ƙuraishawa, Ƙuraishawa kuwa suna cikin Larabawa, Larabawa kuwa zuriyar Annabi Isma’il ɗan Annabi Ibrahim al-Khalil ne (aminci ya tabbata a gare su).',
          'An haife shi a Makka (570M), ya rayu shekara 63: shekara 40 kafin annabta, da shekara 23 a matsayin Annabi kuma Manzo (13 a Makka yana kira zuwa Tauhidi, 10 a Madina inda aka kammala shari’ar Musulunci). Allah Ya aiko shi ga dukkan mutane da aljanu baki ɗaya.',
          'Wajibi ne mu ƙaunace shi fiye da iyayenmu, ’ya’yanmu, da kawunanmu; mu yi masa biyayya a dukkan abin da ya umarta, mu gaskata labaransa, mu guji abin da ya hana, kuma kada mu yi wa Allah ibada sai ta hanyar Sunnarsa.',
        ],
      },
    ],
    practicalTakeaways: [
      'Amsar tambayoyin kabari ba a haddace su da baki kaɗai ba; ana amsawa ne ta hanyar imani da aiki da su a rayuwar duniya.',
      'Koyar da iyalanka da ’ya’yanka waɗannan asalai guda uku cikin sauƙi tun suna ƙanana.',
    ],
  },
  {
    id: 'tauhidi-03',
    number: 3,
    hausaTitle: 'Tauhid ar-Rububiyyah: Kaɗaita Allah a Cikin AyyukanSa',
    englishSubtitle: 'Oneness of Allah’s Lordship, Creation & Sovereignty',
    summary:
      'Cikakken bayani game da Tauhid ar-Rububiyyah, dalilansa daga Alƙur’ani, da dalilin da ya sa yarda da shi kaɗai ba ya sanya mutum Musulmi har sai ya haɗa da Tauhid al-Uluhiyyah.',
    mainDalili: {
      arabic: 'أَلَا لَهُ الْخَلْقُ وَالْأَمْرُ ۗ تَبَارَكَ اللَّهُ رَبُّ الْعَالَمِينَ',
      source: 'Surah Al-A’raf (7:54)',
      hausaTranslation:
        '“Ku saurara! Halitta da umarni (mulki da juya al’amura) nasa ne Shi kaɗai. Albarkar Allah Ubangijin talikai ta yawaita.”',
    },
    sections: [
      {
        heading: '1. Menene Tauhid ar-Rububiyyah?',
        paragraphs: [
          'Tauhid ar-Rububiyyah shi ne mutum ya ƙudura a zuciyarsa cewa Allah Shi kaɗai ne Ubangiji: Shi ne Mahalicci, Mai rayawa, Mai kashewa, Mai azurtawa, Mai warkarwa, Mai saukar da ruwan sama, Mai ba da mulki ga wanda Ya so kuma Mai ƙwace shi daga wanda Ya so.',
          'Babu wani abin halitta—ko mala’ika, ko annabi, ko waliyyi, ko aljani, ko tauraro—da yake da iko na kansa a cikin halitta ko taimako ko cutarwa sai abin da Allah Ya ƙaddara.',
        ],
      },
      {
        heading: '2. Mushirikan Makka Sun Yarda da Rububiyyah!',
        dalili: {
          arabic:
            'وَلَئِن سَأَلْتَهُم مَّنْ خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ لَيَقُولُنَّ اللَّهُ',
          source: 'Surah Luqman (31:25)',
          hausaTranslation:
            '“Kuma lallai idan ka tambaye su wane ne Ya halicci sammai da ƙasa, lallai za su ce: Allah ne.”',
        },
        paragraphs: [
          'Wannan wata muhimmiyar ƙa’ida ce da ya kamata kowane ɗalibin Tauhidi ya fahimta sosai: Kafiran Ƙuraishawa a zamanin Annabi ﷺ ba su musanta cewa Allah ne Ya halicci sammai da ƙasa ko Ya ke azurta su ba; sun san haka kuma suna faɗa!',
          'Duk da wannan ikirari nasu na Rububiyyah, bai shigar da su Musulunci ba, kuma Annabi ﷺ ya yaƙe su saboda sun ƙi kaɗaita Allah a cikin bauta (Tauhid al-Uluhiyyah), sun riƙa roƙon gumaka da matattu tare da Allah.',
          'Haka ma a yau: idan mutum ya yarda Allah ne Mahalicci, amma yana zuwa yana roƙon kabari, ko yana yanka ga aljani, ko yana sanya laya yana cewa tana tsare shi, to yardarsa da Rububiyyah ba za ta tseratar da shi ba har sai ya bar waɗannan ya bauta wa Allah kaɗai.',
        ],
      },
      {
        heading: '3. Tasirin Tauhid ar-Rububiyyah a Rayuwar Musulmi',
        bullets: [
          {
            title: 'Gamsuwa da Ƙaddarar Allah da Haƙuri a Lokacin Jarrabawa',
            explanation:
              'Wanda ya san Allah ne Mai juya al’amura ba ya fushi da hukuncin Allah idan rashi ko cuta suka same shi; yana cewa “Inna lillahi wa inna ilayhi raji’un”.',
          },
          {
            title: 'Ƙarfafa Dogaro (Tawakkali) a Neman Arziki',
            explanation:
              'Ka yi aiki tukuru na halal, amma ka sa a ranka cewa Allah ne Mai azurtawa ba aiki ko maigida ba.',
          },
          {
            title: 'Tsarkake Zuciya Daga Hassada',
            explanation:
              'Mai hassada kamar yana jayayya ne da rabon da Allah Ya yi wa bayinSa. Sanin Rububiyyah yana sa mutum ya yarda Allah ne Mai hikima a duk rabonSa.',
          },
        ],
        paragraphs: [],
      },
    ],
    practicalTakeaways: [
      'Kada ka taɓa danganta ruwan sama, arziki, ko lafiya ga taurari ko wani abu na halitta; ka danganta dukkan ni’ima ga Allah.',
      'Ka tuna cewa yarda Allah ne Mahalicci mataki ne na farko; cikar Tauhidi ita ce ka bauta Masa Shi kaɗai.',
    ],
  },
  {
    id: 'tauhidi-04',
    number: 4,
    hausaTitle: 'Tauhid al-Uluhiyyah: Kaɗaita Allah a Cikin Bauta',
    englishSubtitle: 'Oneness of Worship — The Core Message of All Prophets',
    summary:
      'Mafi muhimmancin rabe-raben Tauhidi: ma’anar Uluhiyyah, dalilin da ya sa dukkan manzanni suka fara da ita, rukunanta, da sharuɗɗan karɓar kowace ibada.',
    mainDalili: {
      arabic: 'وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ حُنَفَاءَ',
      source: 'Surah Al-Bayyinah (98:5)',
      hausaTranslation:
        '“Kuma ba a umarce su da komai ba sai don su bauta wa Allah suna masu tsarkake addini gare Shi, masu karkata zuwa gaskiya.”',
    },
    sections: [
      {
        heading: '1. Menene Tauhid al-Uluhiyyah (Tauhid al-Ibadah)?',
        paragraphs: [
          'Tauhid al-Uluhiyyah shi ne kaɗaita Allah Maɗaukaki a cikin dukkan ayyukan bayinSa waɗanda ake yin su don neman kusanci zuwa gare Shi: kamar Sallah, Azumi, Zakka, Hajji, Addu’a, Neman taimako (Isti’anah), Neman tsari (Isti’azah), Yanka, Alwashi, Tsoro, Fata, Ƙauna, da Tawakkali.',
          'A wannan ɓangaren ne saɓani ya faru tsakanin Annabawa da al’ummominsu. Babu wata al’umma da ta yi musun cewa akwai Mahalicci, amma suna cewa: “Me ya sa za mu bauta wa Allah kaɗai ba tare da masu ceto ba?” Sai Allah Ya ƙaryata su ya bayyana cewa Ibada haƙƙinSa ne Shi kaɗai.',
        ],
      },
      {
        heading: '2. Ma’anar Ibada a Shari’ar Musulunci',
        paragraphs: [
          'Shaykh al-Islam Ibn Taymiyyah ya bayyana Ibada da cewa: “Sunan ne da ke tattare dukkan abin da Allah ke so kuma Ya yarda da shi na maganganu da ayyuka na zahiri da na baɗini.”',
          'Kenan ibada ba ta tsaya a Sallah da Azumi kaɗai ba: addu’a ibada ce, yanka ibada ce, tsoron zuciya ibada ce, biyayya ga iyaye ibada ce, gaskiya a ciniki ibada ce idan an yi ta don Allah.',
        ],
      },
      {
        heading: '3. Sharuɗɗan Karɓar Kowace Ibada Guda Biyu',
        dalili: {
          arabic:
            'فَمَن كَانَ يَرْجُو لِقَاءَ رَبِّهِ فَلْيَعْمَلْ عَمَلًا صَالِحًا وَلَا يُشْرِكْ بِعِبَادَةِ رَبِّهِ أَحَدًا',
          source: 'Surah Al-Kahf (18:110)',
          hausaTranslation:
            '“Duk wanda ke fatan haɗuwa da Ubangijinsa, to ya yi aiki na ƙwarai, kuma kada ya haɗa kowa a cikin bautar Ubangijinsa.”',
        },
        paragraphs: [
          'Ibada ba ta karɓuwa a wurin Allah sai ta cika sharuɗɗa biyu masu girma. Idan ɗaya ya ɓace, aikin ya lalace:',
        ],
        bullets: [
          {
            title: 'Sharaɗi na 1: Ikhlasi (Tsarkake Niyya ga Allah Kaɗai)',
            explanation:
              'Wato aikin ya zama don neman yardar Allah ne ba don riya (mutane su yaba) ko neman suna ko dukiya ba. Wannan yana gyara zuciya ya kore shirka.',
          },
          {
            title: 'Sharaɗi na 2: Mutaba’ah (Dacewa da Sunnar Annabi ﷺ)',
            explanation:
              'Wato hanyar da aka bi wajen yin ibadar ta zama yadda Annabi Muhammadu ﷺ ya karantar ne. Annabi ﷺ ya ce: “Duk wanda ya aikata wani aiki da babu umarninmu a kansa, to an mayar masa da shi (ba a karɓa ba).” (Sahih Muslim). Wannan yana kore bidi’a.',
          },
        ],
      },
      {
        heading: '4. Shubuha ta Masu Neman Kusanci Ta Hanyar Matattu ko Waliyai',
        paragraphs: [
          'Wasu mutane suna yin kuskure su ce: “Mu mun san Allah ne Mahalicci, amma mun yi waɗannan waliyai ko bayin Allah matsakaita domin su kai mana buƙatunmu wurin Allah.”',
          'Alƙur’ani ya ba da amsar wannan magana kai tsaye a Surah Az-Zumar (39:3), inda Allah Ya faɗi cewa mushirikan farko ma irin wannan maganar suka faɗa: “Ba ma bauta musu sai domin su kusantar da mu zuwa ga Allah.” Allah Ya kira hakan kafirci da ƙarya! Saboda Allah Yana kusa da bayinSa; idan ka kira Shi kai tsaye Yana ji kuma Yana amsawa ba tare da buƙatar wani matsakaici ba.',
        ],
      },
    ],
    practicalTakeaways: [
      'A kowace raka’ar Sallah kana cewa “Iyyaka na’budu wa iyyaka nasta’in” (Kai kaɗai muke bautawa kuma Kai kaɗai muke neman taimako); ka tabbatar da wannan alƙawari a wajen Sallah.',
      'Kafin ka yi wata ibada, ka yi tambayoyi biyu: Shin don Allah ne? Shin haka Annabi ﷺ ya yi?',
    ],
  },
  {
    id: 'tauhidi-05',
    number: 5,
    hausaTitle: 'Tauhid al-Asma was-Sifat: Sunayen Allah da SiffofinSa',
    englishSubtitle: 'Oneness of Allah’s Beautiful Names & Attributes',
    summary:
      'Ka’idojin Ahlus-Sunnah wal-Jama’ah wajen imani da Sunayen Allah da SiffofinSa, kuskuren ƙungiyoyin da suka karkace, da yadda Musulmi ke amfani da Sunayen Allah a rayuwa da addu’a.',
    mainDalili: {
      arabic: 'لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ',
      source: 'Surah Ash-Shura (42:11)',
      hausaTranslation:
        '“Babu wani abu mai kama da Shi; kuma Shi ne Mai ji, Mai gani.”',
    },
    sections: [
      {
        heading: '1. Ma’anar Tauhid al-Asma was-Sifat',
        paragraphs: [
          'Shi ne tabbatar da dukkan Sunaye da Siffofin da Allah Ya tabbatar wa KanSa a cikin Alƙur’ani, ko AnnabinSa Muhammadu ﷺ Ya tabbatar Masa a cikin ingantaccen Hadisi, da kuma kore dukkan aibi ko nakasu daga Allah Maɗaukaki.',
          'Allah Maɗaukaki Yana da Sunaye Kyawawa (Al-Asma al-Husna). Annabi ﷺ ya ce: “Allah Yana da sunaye casa’in da tara (ɗari ba ɗaya); duk wanda ya kiyaye su (ya san su, ya gaskata su, ya bauta wa Allah da su, ya yi aiki da hukuncinsu), zai shiga Aljanna.” (Bukhari da Muslim).',
        ],
      },
      {
        heading: '2. Ka’idoji Huɗu na Ahlus-Sunnah wal-Jama’ah',
        paragraphs: [
          'Surah Ash-Shura aya ta 11 ta haɗa abubuwa biyu: kore kamanta Allah da halittu (“Babu wani abu mai kama da Shi”), da tabbatar da siffofi (“kuma Shi ne Mai ji, Mai gani”). Don haka Ahlus-Sunnah suna tabbatar da siffofin Allah ba tare da kuskure guda huɗu ba:',
        ],
        bullets: [
          {
            title: '1. Ba Tahrif (Karkatar da Ma’ana)',
            explanation:
              'Ba a sauya ma’anar sunan Allah ko siffarSa zuwa wata ma’ana da ba ta zo a larabci da wahayi ba (kamar karkatar da “Istawa ala al-Arsh” zuwa “Istawla”).',
          },
          {
            title: '2. Ba Ta’til (Kore Siffofin Allah)',
            explanation:
              'Ba a musanta siffofin Allah kamar Ji, Gani, Rahama, Hannu, ko Daukaka a sama da Al’arshi. Kore siffofin Allah yana kaiwa ga siffanta Shi da rashi.',
          },
          {
            title: '3. Ba Takyif (Tambayar Yadda Siffar Take)',
            explanation:
              'Ba mu san yadda haƙiƙanin siffofin Allah suke ba domin ba mu taɓa ganinSa ba, ba kuma a iya kwatanta zatinSa da hankali. Imam Malik ya ce: “Istiwa’ sananne ne, yadda yake kuwa ba a sani ba, imani da shi wajibi ne, tambaya game da yanayinsa bidi’a ce.”',
          },
          {
            title: '4. Ba Tamthil (Kamanta Allah da Halittu)',
            explanation:
              'Duk da cewa muna da ji da gani, kuma Allah Mai ji ne Mai gani, jin Allah ba ya kama da jin halittu ko kaɗan; siffar Allah ta dace da girmanSa, siffar halitta kuma ta dace da rauninta.',
          },
        ],
      },
      {
        heading: '3. Bauta wa Allah da SunayenSa Kyawawa',
        dalili: {
          arabic: 'وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا',
          source: 'Surah Al-A’raf (7:180)',
          hausaTranslation:
            '“Kuma Allah ne ke da Sunaye Kyawawa; don haka ku roƙe Shi da su.”',
        },
        paragraphs: [
          'Amfanin sanin Sunayen Allah a rayuwa yana da girma: idan ka san Allah Ar-Raqib ne (Mai tsaro kuma Mai kallo), za ka ji kunyar yin saɓo a ɓoye. Idan ka san Allah Al-Ghafur Ar-Rahim ne, za ka yi gaggawar tuba ba za ka yanke ƙauna ba. Idan ka san Allah Ash-Shafi ne, za ka roƙe Shi waraka.',
          'Haka nan a addu’a, yana da kyau ka roƙi Allah da sunan da ya dace da buƙatarka: “Ya Razzaq azurta ni”, “Ya Ghaffar gafarta mini”, “Ya Hadi shiryar da ni”.',
        ],
      },
    ],
    practicalTakeaways: [
      'Ka yi imani da dukkan siffofin Allah kamar yadda suka zo a Alƙur’ani da ingantaccen Hadisi ba tare da cirewa ko kamantawa da mutane ba.',
      'Ka yi amfani da Sunayen Allah Kyawawa a cikin addu’o’inka na yau da kullum.',
    ],
  },
  {
    id: 'tauhidi-06',
    number: 6,
    hausaTitle: 'Kalmar Shahada (La ilaha illAllah): Rukunai da Sharuɗɗanta 8',
    englishSubtitle: 'Pillars & Eight Conditions of La ilaha illAllah',
    summary:
      'Ba furuci da baki kaɗai ake nufi da La ilaha illAllah ba; tana da rukunai biyu (Nafi da Ithbat) da sharuɗɗa takwas da suka zama maƙullan Aljanna.',
    mainDalili: {
      arabic: 'فَاعْلَمْ أَنَّهُ لَا إِلَٰهَ إِلَّا اللَّهُ وَاسْتَغْفِرْ لِذَنبِكَ',
      source: 'Surah Muhammad (47:19)',
      hausaTranslation:
        '“To ka sani (da ilimi da yaƙini) cewa babu abin bautawa da gaskiya sai Allah, kuma ka nemi gafara ga zunubinka.”',
    },
    sections: [
      {
        heading: '1. Ma’anar “La ilaha illAllah” da Rukunanta Biyu',
        paragraphs: [
          'Kuskure ne babba a fassara “La ilaha illAllah” da “Babu Allah sai Allah” kawai, domin wannan fassara ba ta nuna ma’anar bauta ba. Haƙiƙanin ma’anarta ita ce: “Babu wani abin bautawa da gaskiya sai Allah (لا معبود بحق إلا الله).” Akwai abubuwan da mutane ke bautawa na ƙarya (gumaka, rana, kabari, shaiɗan), amma Allah Shi kaɗai ne ya cancanci bauta da gaskiya.',
          'Kalmar tana da rukunai biyu: (1) Nafi (Korewa): “La ilaha” — yana kore cancanta bauta daga kowa koma bayan Allah. (2) Ithbat (Tabbatarwa): “illAllah” — yana tabbatar da cancanta bauta ga Allah Shi kaɗai.',
        ],
      },
      {
        heading: '2. Sharuɗɗan Kalmar Shahada Takwas (8)',
        paragraphs: [
          'An tambayi Wahb bn Munabbih: Shin La ilaha illAllah ba ita ce maɓullin Aljanna ba? Ya ce: “Lallai haka ne, amma babu wani maɓulli sai yana da haƙora; idan ka zo da maɓulli mai haƙora za a buɗe maka, idan ba shi da haƙora ba zai buɗe ba.” Haƙoran wannan maɓulli su ne sharuɗɗa takwas:',
        ],
        bullets: [
          {
            title: '1. Al-Ilm (Sanin Ma’anarta)',
            explanation:
              'Sanin abin da take korewa (bauta wa wanin Allah) da abin da take tabbatarwa (kaɗaita Allah), sabanin jahilci.',
          },
          {
            title: '2. Al-Yaqin (Yaƙini Ba Tare da Shakka Ba)',
            explanation:
              'Zuciya ta natsu da gaskiyarta ba tare da kokwanto ko shakka ba. Allah Ya siffanta muminai da cewa ba su yi shakka ba (Al-Hujurat: 15).',
          },
          {
            title: '3. Al-Qabul (Karɓa da Zuciya da Harshe)',
            explanation:
              'Karɓar dukkan abin da kalmar ke hukuntawa ba tare da girman kai ko kin gaskiya ba (Saffat: 35).',
          },
          {
            title: '4. Al-Inqiyad (Miƙa Wuya da Biyayya)',
            explanation:
              'Bin umarnin Allah da hane-hanenSa da aiki, ba maganar baki kawai ba (Luqman: 22).',
          },
          {
            title: '5. As-Sidq (Gaskiya Sabanin Munafunci)',
            explanation:
              'Faɗar kalmar daga zuciya da gaskiya ba kamar munafukai da bakinsu ke faɗa amma zukatansu sun ƙi ba.',
          },
          {
            title: '6. Al-Ikhlas (Tsarkake Niyya)',
            explanation:
              'Tsarkake ibada daga dukkan shirka da riya; ayi komai don neman yardar Allah kaɗai.',
          },
          {
            title: '7. Al-Mahabbah (Soyayya ga Allah da Kalmar)',
            explanation:
              'Son Allah, da son AnnabinSa, da son muminai masu aiki da Tauhidi, da ƙin abin da Allah Ya ƙi (Al-Baqarah: 165).',
          },
          {
            title: '8. Al-Kufr bit-Taghut (Kafirce wa Ɗagutu)',
            explanation:
              'Barranta daga duk wanda ake bautawa koma bayan Allah ya yarda, kamar yadda aya ta 256 a Suratul Baqarah ta nuna.',
          },
        ],
      },
      {
        heading: '3. Ma’anar Shaidar “Muhammadur Rasulullah”',
        paragraphs: [
          'Cikar Shahada tana tabbatuwa ne da shaidar Annabi Muhammadu ﷺ. Haƙƙoƙin wannan shaida guda huɗu ne: (1) Yi masa biyayya a abin da ya umarta, (2) Gaskata dukkan labaran da ya bayar (game da gaibi, Aljanna, Wuta, da tarihi), (3) Nisantar abin da ya hana ko ya tsawatar, (4) Rashin bauta wa Allah sai da irin shari’ar da ya zo da ita.',
        ],
      },
    ],
    practicalTakeaways: [
      'Ka bincika kanka a kan sharuɗɗan Shahada takwas; duk inda akwai rauni kamar ƙarancin ilimi ko jinkirin biyayya, ka yi ƙoƙari ka gyara.',
      'Kada ka bar furucin La ilaha illAllah ya zama al’adar baki kawai ba tare da bin abin da take buƙata na Tauhidi da Sunnah ba.',
    ],
  },
  {
    id: 'tauhidi-07',
    number: 7,
    hausaTitle: 'Nau’o’in Ibada da Ba A Yi Wa Kowa Sai Allah Kaɗai',
    englishSubtitle: 'Acts of Worship Exclusive to Allah Alone',
    summary:
      'Bayani dalla-dalla kan ibadun zuciya da na gaɓɓai da mutane kan yi kuskure su karkatar da su ga wanin Allah: Addu’a, Istighathah, Tsoro, Fata, Tawakkali, Yanka, da Alwashi.',
    mainDalili: {
      arabic: 'قُلْ إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ',
      source: 'Surah Al-An’am (6:162)',
      hausaTranslation:
        '“Ka ce: Lallai Sallata da yankana (ibadata) da rayuwata da mutuwata na Allah Ubangijin talikai ne.”',
    },
    sections: [
      {
        heading: '1. Addu’a da Neman Agaji (Ad-Du’a, Al-Isti’azah, Al-Istighathah)',
        paragraphs: [
          'Annabi ﷺ ya ce: “Addu’a ita ce ibada.” (Tirmidhi). Allah Ya ce: “Kuma kada ka roƙi wani koma bayan Allah abin da ba ya amfanar da kai kuma ba ya cutar da kai; idan ka aikata haka to lallai kana cikin azzalumai (masu shirka).” (Yunus: 106).',
          'Neman tsari (Al-Isti’azah) da neman agaji a cikin tsanani (Al-Istighathah) ba a yin su ga matattu ko halittun da ba sa wurin (kamar roƙon aljanu ko waliyai da suka rasu ko cewa “Ya fulani ka cece ni”). Sai dai ya halatta ka nemi taimakon mutum mai rai da ke kusa da kai a kan abin da Allah Ya ba shi ikon yi (kamar taimakon aiki ko ceto daga gobara).',
        ],
      },
      {
        heading: '2. Ibadun Zuciya: Tsoro (Khauf), Fata (Raja’), da Tawakkali',
        bullets: [
          {
            title: 'Tsoron Ibada (Khauf as-Sirr)',
            explanation:
              'Tsoron cewa wani abu na ɓoye (kamar aljani ko boka ko kabari) zai cutar da kai ba tare da sababi na zahiri ba. Wannan tsoro haƙƙin Allah ne kaɗai: “Kada ku ji tsoronsu, ku ji tsoroNa idan kun kasance muminai.” (Al Imran: 175). Amma tsoron halitta na ɗabi’a (kamar tsoron zaki ko wuta ko ɓarawo) ba shirka ba ne.',
          },
          {
            title: 'Fata da Ƙauna (Ar-Raja’ wal-Mahabbah)',
            explanation:
              'Sanya fata da tsammanin rahama da gafara da shigar Aljanna ba a yin su sai ga Allah. Haka nan soyayyar bauta da ƙasƙantar da kai ga Allah take.',
          },
          {
            title: 'Tawakkali (Dogaro ga Allah)',
            explanation:
              '“Ga Allah kaɗai ku dogara idan kun kasance muminai.” (Al-Ma’idah: 23). Mutum zai yi sababi na halal (kamar neman magani ko kasuwanci), amma zuciyarsa za ta dogara ga Allah kaɗai don samun nasara.',
          },
        ],
        paragraphs: [],
      },
      {
        heading: '3. Yanka (Adh-Dhabh) da Alwashi (An-Nadhr)',
        paragraphs: [
          'Yanka don neman kusanci ko kariya ibada ce mai girma: “Ka yi Sallah ga Ubangijinka kuma ka yi yanka (gare Shi).” (Al-Kawthar: 2). Annabi ﷺ ya ce: “Allah Ya tsine wa wanda ya yi yanka ga wanin Allah.” (Sahih Muslim). Don haka yin yankan dabba ga aljani (kamar lokacin ginin sabon gida ko saboda bori) babbar shirka ce.',
          'Haka nan Alwashi (Nadhr) ba a ɗauka wa kabari ko waliyyi ko wani abu sai Allah kaɗai, kamar yadda Allah Ya yabi muminai: “Suna cika alwashi (da suka ɗaukar wa Allah)...” (Al-Insan: 7).',
        ],
      },
    ],
    practicalTakeaways: [
      'Ka roƙi Allah kaɗai a kowace buƙata—babba da ƙarama—domin Shi ne Mai wadatarwa.',
      'Idan za ka koma sabon gida ko bude shago, ka yi addu’a da zikiri da sadaƙa ga mabuƙata don Allah, ka guji kowace irin al’ada ta yanka don aljanu.',
    ],
  },
  {
    id: 'tauhidi-08',
    number: 8,
    hausaTitle: 'Babbar Shirka da Ƙaramar Shirka da Illolinsu',
    englishSubtitle: 'Major & Minor Shirk: Definitions, Forms & Dangers',
    summary:
      'Cikakken bambanci tsakanin Babbar Shirka (mai fitar da mutum daga Musulunci) da Ƙaramar Shirka (kamar Riya da rantsuwa da wanin Allah), da yadda ake tsarkake kai daga dukkan nau’o’insu.',
    mainDalili: {
      arabic:
        'إِنَّ اللَّهَ لَا يَغْفِرُ أَن يُشْرَكَ بِهِ وَيَغْفِرُ مَا دُونَ ذَٰلِكَ لِمَن يَشَاءُ',
      source: 'Surah An-Nisa (4:48)',
      hausaTranslation:
        '“Lallai Allah ba Ya gafarta a yi masa shirka (idan mutum ya mutu bai tuba ba), amma Yana gafarta abin da yake ƙasa da haka ga wanda Ya so.”',
    },
    sections: [
      {
        heading: '1. Ma’anar Shirka da Girman Laifinta',
        paragraphs: [
          'Shirka ita ce sanya wa Allah abokin tarayya a cikin abin da Ya keɓanta da Shi na Rububiyya, ko Uluhiyyah (bauta), ko SunayenSa da SiffofinSa. Shirka ita ce mafi girman zalunci da laifi a doron ƙasa, domin daidaita Mahalicci Mai iko ne da halitta mai rauni.',
          'Lokacin da Luqman ke wa ɗansa wa’azi sai ya fara da: “Ya ɗana! Kada ka haɗa Allah da wani; lallai shirka babban zalunci ne mai girma.” (Luqman: 13). Shirka tana rusa dukkan kyawawan ayyuka idan ba a tuba kafin mutuwa ba.',
        ],
      },
      {
        heading: '2. Babbar Shirka (Ash-Shirk al-Akbar)',
        paragraphs: [
          'Babbar Shirka ita ce karkatar da kowace irin ibada zuwa ga wanin Allah. Illolinta sun haɗa da: fitar da mutum daga Musulunci, rusa dukkan ayyukan alheri, haramta wa mutum Aljanna, da dawwama a Wuta idan ya mutu bai tuba ba.',
        ],
        bullets: [
          {
            title: 'Shirkar Addu’a (Roƙon Wanin Allah)',
            explanation:
              'Kiran matattu, waliyai, mala’iku, ko gumaka a lokacin tsanani ko jin daɗi don su biya buƙata ko su tunkude bala’i.',
          },
          {
            title: 'Shirkar Niyya da Fatan Duniya Kaɗai',
            explanation:
              'Mutum ya zama dukkan ayyukansa na addini don duniya ne kawai ba ya fatan Allah ko Ranar Ƙarshe ko kaɗan.',
          },
          {
            title: 'Shirkar Biyayya (Taa’ah)',
            explanation:
              'Yi wa malamai ko shugabanni biyayya wajen halatta abin da Allah Ya haramta ko haramta abin da Allah Ya halatta tare da sanin cewa sun saɓa wa shari’ar Allah.',
          },
          {
            title: 'Shirkar Soyayya (Mahabbah)',
            explanation:
              'Ƙaunar wani mutum ko wani abu kamar yadda ake ƙaunar Allah ko fiye da Allah (Al-Baqarah: 165).',
          },
        ],
      },
      {
        heading: '3. Ƙaramar Shirka (Ash-Shirk al-Asghar) da Misalanta',
        dalili: {
          arabic:
            'إِنَّ أَخْوَفَ مَا أَخَافُ عَلَيْكُمُ الشِّرْكُ الْأَصْغَرُ... الرِّيَاءُ',
          source: 'Musnad Ahmad (Ingantacce)',
          hausaTranslation:
            '“Abinda na fi ji muku tsoro shi ne ƙaramar shirka...” Sai suka ce: Menene ƙaramar shirka ya Manzon Allah? Ya ce: “Riya (yin ibada don mutane su gani).”',
        },
        paragraphs: [
          'Ƙaramar Shirka ba ta fitar da mutum daga Musulunci, amma babban zunubi ne da ya fi manyan zunubai kamar zina da sata girma, kuma tana lalata ladar aikin da ta shiga cikinsa. Misalantan sun haɗa da:',
        ],
        bullets: [
          {
            title: 'Riya da Sum’ah (Nuna Aiki ko Ji da Kai)',
            explanation:
              'Kyautata Sallah ko karatun Alƙur’ani ko sadaƙa saboda mutane su gani su yaba, ko yaɗa ayyukan alheri don neman suna.',
          },
          {
            title: 'Rantsuwa da Wanin Allah',
            explanation:
              'Annabi ﷺ ya ce: “Duk wanda ya rantse da wanin Allah to ya kafirta ko ya yi shirka (ƙarama).” (Abu Dawud da Tirmidhi). Ba a rantsuwa da iyaye, ko annabi, ko ka’aba, ko rayuwa; sai da Allah kaɗai ko siffofinSa.',
          },
          {
            title: 'Daidaita Halitta da Allah a Kalma',
            explanation:
              'Kamar cewa: “In Allah Ya so kuma kai ka so” (da harafin “wa” mai nuna daidaito). Maimakon haka a ce: “In Allah Ya so, sannan (thumma) wane.” Ko cewa “Ba don Allah da wane ba da na halaka.”',
          },
        ],
      },
      {
        heading: '4. Addu’ar Neman Tsari Daga Shirka (Kullum)',
        dalili: {
          arabic:
            'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ وَأَنَا أَعْلَمُ، وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ',
          source: 'Al-Adab al-Mufrad (Bukhari)',
          hausaTranslation:
            '“Ya Allah, ina neman tsarinKa daga in haɗa Ka da wani alhali ina sani, kuma ina neman gafararKa ga abin da ban sani ba.”',
        },
        paragraphs: [
          'Wannan ita ce addu’ar da Annabi ﷺ ya koyar da Abubakar as-Siddiq (ra) domin shirka a cikin al’umma ta fi tafiyar tururuwa baƙa a kan baƙin dutse a cikin duhun dare ɓuya.',
        ],
      },
    ],
    practicalTakeaways: [
      'Kiyaye harshenka: ka daina rantsuwa da kowa sai Allah (Wallahi, Billahi, Tallahi).',
      'Haddace addu’ar neman tsari daga shirka ka riƙa karanta ta kullum da safe da yamma.',
    ],
  },
  {
    id: 'tauhidi-09',
    number: 9,
    hausaTitle: 'Abubuwan da Ke Warware Musulunci Goma (Nawaqid al-Islam)',
    englishSubtitle: 'The Ten Nullifiers of Islam & Principles of Caution',
    summary:
      'Sanin abubuwa goma waɗanda malamai suka haɗu a kan cewa suna warware Musuluncin bawa don guje musu, tare da ƙa’idojin Ahlus-Sunnah na rashin gaggawar hukunta mutane.',
    mainDalili: {
      arabic:
        'وَلَقَدْ أُوحِيَ إِلَيْكَ وَإِلَى الَّذِينَ مِن قَبْلِكَ لَئِنْ أَشْرَكْتَ لَيَحْبَطَنَّ عَمَلُكَ',
      source: 'Surah Az-Zumar (39:65)',
      hausaTranslation:
        '“Kuma haƙiƙa an yi wahayi zuwa gare ka da zuwa ga waɗanda suka gabace ka cewa: Lallai idan ka yi shirka, haƙiƙa aikinka zai lalace.”',
    },
    sections: [
      {
        heading: '1. Muhimmancin Sanin Abubuwan da Ke Warware Musulunci',
        paragraphs: [
          'Kamar yadda Alwala take da abubuwan da ke warware ta kuma Sallah take da abubuwan da ke ɓata ta, haka ma addinin Musulunci yana da abubuwan da idan bawa ya aikata su da gangan ba tare da tilastawa ko kuskure ba, yana warware imaninsa. Sanin sharri ba don aikatawa ba ne, sai don a kiyaye shi!',
        ],
      },
      {
        heading: '2. Jerin Abubuwan da Ke Warware Musulunci Guda Goma',
        bullets: [
          {
            title: '1. Shirka a Cikin Bautar Allah',
            explanation:
              'Kamar roƙon matattu, neman agaji wurinsu, ko yin yanka ga aljani ko kabari.',
          },
          {
            title: '2. Sanya Matsakaita Tsakanin Mutum da Allah',
            explanation:
              'Wanda ya sanya matsakaita yana roƙonsu, yana neman cetonsu, kuma yana dogara gare su a matsayin masu isar da buƙata wurin Allah.',
          },
          {
            title: '3. Rashin Kafirta Mushrikai ko Shakka a Batar Addininsu',
            explanation:
              'Mutum ya ce duk addinai gaskiya ne ko ya yi shakka a kan cewa bautar gumaka da addinan shirka ɓata ne bayan Allah Ya aiko Annabi ﷺ.',
          },
          {
            title: '4. Ƙudurta Cewa Shiriyar Wanin Annabi ﷺ Ta Fi Tasa Cika',
            explanation:
              'Ko kuma cewa hukuncin wani ɗan Adam ya fi hukuncin Allah da ManzonSa kyau da adalci.',
          },
          {
            title: '5. Ƙin Wani Abu Daga Cikin Abin da Annabi ﷺ Ya Zo Da Shi',
            explanation:
              'Ko da mutum yana aikata abin da zahiri, amma yana ƙin shari’ar Allah a zuciyarsa (Muhammad: 9).',
          },
          {
            title: '6. Yi wa Addinin Allah, Lada, ko AzabarSa Ba’a (Istihza’)',
            explanation:
              'Yin izgili da Alƙur’ani, Sallah, Sunnar Annabi ﷺ, ko Aljanna da Wuta ko da da sunan wasa (At-Tawbah: 65–66).',
          },
          {
            title: '7. Sihiri (Tsafi)',
            explanation:
              'Yin sihiri (kamar raba tsakanin miji da mata ko karkatar da hankalin mutum da taimakon shaiɗanu) ko yarda da shi.',
          },
          {
            title: '8. Taimakon Mushrikai a Kan Musulmai',
            explanation:
              'Goyon bayan kafirai da yaƙi tare da su don rusa Musulunci da cutar da muminai (Al-Ma’idah: 51).',
          },
          {
            title: '9. Ƙudurta Cewa Wani Zai Iya Fita Daga Shari’ar Annabi ﷺ',
            explanation:
              'Kamar iƙirarin cewa wasu “waliyai” sun kai wani matsayi da ba sa yin Sallah ko bin haram da halal.',
          },
          {
            title: '10. Juya Baya Daga Addinin Allah Gaba Ɗaya',
            explanation:
              'Rashin koyon tushen addini da rashin aiki da shi baki ɗaya saboda ƙi da watsi (As-Sajdah: 22).',
          },
        ],
        paragraphs: [],
      },
      {
        heading: '3. Gargaɗi Mai Muhimmanci: Ka’idar Takfir (Kafirta Mutum)',
        paragraphs: [
          'Kamar yadda yake wajibi mu san waɗannan abubuwa don mu kiyaye kawunanmu, haka yake haramun talakan Musulmi ko ɗalibin ilimi ya riƙa gaggawar kafirta Musulmai. Akwai bambanci tsakanin cewa “wannan aikin kafirci ne” da cewa “wane ya zama kafiri”.',
          'Malaman Sunnah sun tanadi sharuɗɗa kafin a zartar da hukunci a kan mutum guda: sai an kafa masa hujja, an tabbatar ba jahili ba ne, ba kuskure ya yi ba, ba tilasta shi aka yi ba, kuma ba mummunar fassara (ta’wil) ya yi ba. Alƙalai da manyan malamai su ke da alhakin zartar da hukunci.',
        ],
      },
    ],
    practicalTakeaways: [
      'Kiyaye harshenka daga wasa ko ba’a da ayoyin Allah, Sallah, rashi, ko sunnar Annabi ﷺ.',
      'Idan ka ga kuskure wurin ɗan’uwa, ka yi masa nasiha da hikima da ilimi, ba gaggawar kafirtawa ba.',
    ],
  },
  {
    id: 'tauhidi-10',
    number: 10,
    hausaTitle: 'Kare Hanyar Tauhidi: Sihiri, Boka, Laya, Tsubbu da Camfi',
    englishSubtitle: 'Protecting Tawhid: Magic, Fortune-Telling, Amulets & Omens',
    summary:
      'Yadda shari’a ta toshe dukkan ƙofofin da ke kaiwa zuwa shirka, hukuncin zuwa wurin boka ko mai duba, sanya laya da kambu, camfi, da ingantaccen maganin shari’a (Ruqyah).',
    mainDalili: {
      arabic:
        'مَنْ أَتَى عَرَّافًا أَوْ كَاهِنًا فَصَدَّقَهُ بِمَا يَقُولُ فَقَدْ كَفَرَ بِمَا أُنزِلَ عَلَى مُحَمَّدٍ',
      source: 'Musnad Ahmad da Abu Dawud (Ingantacce)',
      hausaTranslation:
        '“Duk wanda ya je wurin mai duba ko boka, sannan ya gaskata abin da yake faɗa, to haƙiƙa ya kafirce wa abin da aka saukar wa Muhammadu ﷺ.”',
    },
    sections: [
      {
        heading: '1. Zuwa Wurin Boka, Mai Duba, da Masu Duba Taurari (Horoscope)',
        paragraphs: [
          'Babu wanda ya san gaibi (abin da zai faru gobe ko abin da ya ɓuya) sai Allah Shi kaɗai (An-Naml: 65). Masu duba ƙasa, ko masu duba taurari (Zodiac/Horoscope), ko masu amfani da aljanu su ce za su faɗi abin da zai faru gobe ko su gano ɓarawo, duk maƙaryata ne.',
          'Annabi ﷺ ya yi gargaɗi guda biyu: wanda ya je wurin boka ya tambaye shi kawai (ko bai gaskata shi ba), ba za a karɓi Sallarsa ta kwana arba’in ba (Sahih Muslim). Wanda kuwa ya je ya gaskata shi cewa ya san gaibi, to ya kafirce wa Alƙur’ani.',
        ],
      },
      {
        heading: '2. Rataya Laya, Kambu, Guru, da Zobuna Don Kariya (Tama’im)',
        dalili: {
          arabic: 'مَنْ عَلَّقَ تَمِيمَةً فَقَدْ أَشْرَكَ',
          source: 'Musnad Ahmad (Ingantacce)',
          hausaTranslation: '“Duk wanda ya rataya laya to haƙiƙa ya yi shirka.”',
        },
        paragraphs: [
          'Laya ko guru ko zare ko farar ƙasa da ake ɗaura wa yaro ko babba a wuya ko a kugu ko a rataya a mota ko gida da nufin ya tsare daga kambun baka ko aljanu ko ya kawo kasuwa, haramun ne kuma yana cikin shirka! Saboda sanya abin da Allah bai sanya shi sababi na shari’a ko na kimiyya ba ne ya zama abin dogaro.',
          'Mafi yawan malamai (ciki har da Ibn Mas’ud da Ibn Abbas) sun hana kowace irin laya ko da rubutun Alƙur’ani ne a ciki, don toshe hanyar shirka da kare Alƙur’ani daga wulaƙanta a banɗaki ko cikin dauda.',
        ],
      },
      {
        heading: '3. Camfi da Fatan Mummunan Sa’a (At-Tiyarah)',
        paragraphs: [
          'Camfi shi ne mutum ya fasa tafiya ko kasuwanci ko aure saboda ya ga wani tsuntsu, ko mujiya ta yi kuka, ko ya ci karo da mutum mai ido ɗaya, ko ranar Laraba/Sati, ko ganin baƙar mage. Annabi ﷺ ya ce: “Camfi shirka ne, camfi shirka ne!” (Abu Dawud).',
          'Maganin camfi idan ya zo wa mutum a zuciya shi ne ya faɗi addu’ar da Annabi ﷺ ya koyar: “Allahumma la khayra illa khayruka, wa la tayra illa tayruka, wa la ilaha ghayruka”, sannan ya ci gaba da aikinsa yana dogara ga Allah.',
        ],
      },
      {
        heading: '4. Ruqyah ta Shari’a — Madadin Laya da Boka',
        paragraphs: [
          'Musulunci bai bar mu ba tare da kariya da magani ba. Allah Ya ba mu Ruqyah ta shari’a wadda ta halatta idan ta cika sharuɗɗa uku: (1) Ta kasance da kalaman Allah (Alƙur’ani kamar Fatiha, Ayatul Kursi, Mu’awwidhat) ko addu’o’in Sunnah; (2) Ta kasance da harshen Larabci ko wanda ake fahimtar ma’anarsa (ba surkulle ko sunayen aljanu ba); (3) A ƙudurta cewa Ruqyar sababi ne kawai, Allah ne Mai warkarwa.',
        ],
      },
    ],
    practicalTakeaways: [
      'Idan kana da laya, guru, ko kambu a jikinka ko motarka ko gidanka, ka cire ka ƙone ka dogara ga Allah da Azkar.',
      'Kiyaye Azkar na safe da yamma da Ayatul Kursi da Surah Al-Baqarah a gida; su ne mafi ƙarfin garkuwa daga sihiri da shaiɗanu.',
    ],
  },
  {
    id: 'tauhidi-11',
    number: 11,
    hausaTitle: 'Ka’idoji Huɗu na Fahimtar Tauhidi da Shirka (Al-Qawa’id al-Arba’)',
    englishSubtitle: 'The Four Principles Distinguishing Tawhid from Shirk',
    summary:
      'Cikakken sharhin Ka’idoji huɗu masu haske waɗanda ke bayyana bambancin aƙidar Tauhidi ta gaskiya da hujjojin da masu shirka na da da na yanzu suke kafa wa kansu.',
    mainDalili: {
      arabic:
        'فَاعْلَمْ أَنَّ الْعِبَادَةَ لَا تُسَمَّى عِبَادَةً إِلَّا مَعَ التَّوْحِيدِ، كَمَا أَنَّ الصَّلَاةَ لَا تُسَمَّى صَلَاةً إِلَّا مَعَ الطَّهَارَةِ',
      source: 'Gabatarwar Al-Qawa’id al-Arba’',
      hausaTranslation:
        '“Ka sani cewa ibada ba a kiran ta ibada sai tare da Tauhidi, kamar yadda Sallah ba a kiran ta Sallah sai tare da tsarki (alwala).”',
    },
    sections: [
      {
        heading: 'Ka’ida ta 1: Kafirai Sun San Allah Ne Mahalicci, Amma Bai Isar Musu Ba',
        paragraphs: [
          'Kafiran da Annabi Muhammadu ﷺ ya yaƙa sun tabbatar da cewa Allah Maɗaukaki Shi ne Mahalicci, Mai rayawa, Mai kashewa, Mai azurtawa, kuma Mai juya dukkan al’amura (Yunus: 31). Amma duk da haka hakan bai shigar da su Musulunci ba domin sun haɗa wani da Allah a cikin bauta.',
        ],
      },
      {
        heading: 'Ka’ida ta 2: Hujjar Masu Shirka Ita Ce “Neman Kusanci da Ceto”',
        paragraphs: [
          'Mushirikan Makka ba su ce gumakansu ne suka halicci sammai da ƙasa ba; sun ce: “Mun karkata zuwa gare su ne kawai domin su kusantar da mu zuwa ga Allah kuma su cece mu a wurinSa!” (Az-Zumar: 3, Yunus: 18).',
          'Sai Allah Ya bayyana cewa wannan shi ne ainihin kafirci da shirka, domin Ceto (Shafa’ah) na Allah ne gaba ɗaya; ba wanda zai yi ceto sai da izininSa (Al-Baqarah: 255), kuma ga wanda Allah Ya yarda da shi kawai—wato ma’abocin Tauhidi.',
        ],
      },
      {
        heading: 'Ka’ida ta 3: Bambancin Abubuwan da Mushrikai Suka Bautawa Bai Hana Su Zama Shirka Ɗaya Ba',
        paragraphs: [
          'Annabi ﷺ ya sami mutane suna bautawa abubuwa daban-daban: wasu na bautar rana da wata, wasu na bautar mala’iku, wasu na bautar annabawa da salihan bayi (kamar Annabi Isa ko Uzairu), wasu na bautar itatuwa da duwatsu da gumaka.',
          'Annabi ﷺ bai bambance tsakanin wanda ke roƙon waliyyi salihi da wanda ke roƙon gunki ba! Dukkansu ya yaƙe su har sai bauta ta zama ta Allah Shi kaɗai. Saboda ibada haƙƙin Allah ce; ko wa aka ba wa ita—ko da mala’ika ne ko annabi—to an yi shirka.',
        ],
      },
      {
        heading: 'Ka’ida ta 4: Shirkar Mutanen Yanzu Ta Fi ta Jahiliyya Tsauri',
        paragraphs: [
          'Mushirikan farko sun kasance suna yin shirka ne a lokacin jin daɗi, amma idan tsanani da haɗari suka same su (kamar idan jirginsu zai nutse a teku) sai su manta da gumakansu su tsarkake addu’a ga Allah Shi kaɗai (Al-Ankabut: 65).',
          'Amma wasu mutane a wannan zamanin idan tsanani da bala’i suka same su, a lokacin ne ma suke ƙara kiran “Ya fulani ka cece ni!” maimakon komawa ga Allah! Wannan shi ya sa malamai suka ce kuskuren da ake yi a yanzu ya fi na jahiliyyar da ta gabata nauyi idan ba a koyi Tauhidi ba.',
        ],
      },
    ],
    practicalTakeaways: [
      'A lokacin tsanani ko jarabawa ko rashin lafiya, gaggauta komawa ga Allah kaɗai; kada ka nemi taimako ta haramtacciyar hanya.',
      'Kiyaye tsarkin Tauhidi domin shirka tana ɓata ayyuka kamar yadda kariya (hadas) ke ɓata alwala.',
    ],
  },
  {
    id: 'tauhidi-12',
    number: 12,
    hausaTitle: 'Rukunan Imani Guda Shida: Imani da Allah, Mala’iku, Littattafai da Manzanni',
    englishSubtitle: 'Pillars of Iman (Part 1): Allah, Angels, Books & Messengers',
    summary:
      'Ma’anar Imani a wurin Ahlus-Sunnah wal-Jama’ah, yadda yake ƙaruwa da biyayya da raguwa da saɓo, da cikakken bayani a kan rukunan imani huɗu na farko.',
    mainDalili: {
      arabic:
        'آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ',
      source: 'Surah Al-Baqarah (2:285)',
      hausaTranslation:
        '“Manzo ya yi imani da abin da aka saukar masa daga Ubangijinsa, da muminai ma; kowannensu ya yi imani da Allah, da Mala’ikunSa, da LittattafanSa, da ManzanninSa.”',
    },
    sections: [
      {
        heading: '1. Haƙiƙanin Imani a Wurin Ahlus-Sunnah wal-Jama’ah',
        paragraphs: [
          'Imani a wurin Ahlus-Sunnah shi ne: Ƙudurin zuciya, da furuci da harshe, da aiki da gaɓɓai. Yana ƙaruwa ta hanyar ɗa’a (biyayya ga Allah), kuma yana raguwa ta hanyar saɓo da aikata zunubai.',
          'Babu wani Musulmi da ake fitarwa daga Musulunci saboda aikata babban zunubi (kamar sata ko zina ko shan giya) matuƙar bai halatta zunubin ba kuma bai faɗa cikin shirka ba; yana ƙarƙashin nufin Allah: in Ya so Ya gafarta masa, in Ya so Ya yi masa azaba daidai da laifinsa sannan Ya fitar da shi zuwa Aljanna.',
        ],
      },
      {
        heading: '2. Rukunai Huɗu na Farko dalla-dalla',
        bullets: [
          {
            title: '1. Imani da Allah',
            explanation:
              'Ya ƙunshi abubuwa huɗu: Imani da samuwar Allah, Imani da RububiyyarSa, Imani da UluhiyyarSa, da Imani da SunayenSa da SiffofinSa.',
          },
          {
            title: '2. Imani da Mala’iku',
            explanation:
              'Halittu ne na gaibi da Allah Ya halitta daga haske; ba sa saɓa wa Allah abin da Ya umarce su. Suna da ayyuka daban-daban: Jibril (mai saukar wahayi), Mika’il (mai ruwan sama da tsirrai), Israfil (mai busa ƙaho), Malak al-Mawt (mai karɓar rayuka), da Mala’ikun da ke rubuta ayyukanmu (Kiram al-Katibin).',
          },
          {
            title: '3. Imani da Littattafan Allah',
            explanation:
              'Gaskata cewa Allah Ya saukar da littattafai ga ManzanninSa don shiryar da halittu: Suhuf na Ibrahim, Attaura (Musa), Zabura (Dawud), Injila (Isa), da cikamakin su Alƙur’ani Mai Girma wanda Ya shafe hukunce-hukuncen da suka gabata kuma Allah Ya kare shi daga sauyi.',
          },
          {
            title: '4. Imani da Manzanni',
            explanation:
              'Gaskata dukkan annabawa da manzanni tun daga Adam (as) da Nuhu (as) har zuwa cikamakinsu Muhammadu ﷺ. Dukkansu ’yan Adam ne masu gaskiya, ba su da wani abu na Ubangijintaka; na farkonsu cikin Manzanni shi ne Nuhu, na ƙarshensu shi ne Muhammadu ﷺ, kuma mafifitansu su ne Ulul-Azmi biyar: Nuhu, Ibrahim, Musa, Isa, da Muhammadu ﷺ.',
          },
        ],
        paragraphs: [],
      },
    ],
    practicalTakeaways: [
      'Ka san cewa Mala’iku suna tare da kai suna rubuta kowace kalma da kake faɗa (Qaf: 18), don haka ka faɗi alheri ko ka yi shiru.',
      'Ka riƙa karatun Alƙur’ani kullum tare da fassararsa domin shi ne littafin shiriya na ƙarshe.',
    ],
  },
  {
    id: 'tauhidi-13',
    number: 13,
    hausaTitle: 'Imani da Ranar Ƙarshe da Ƙaddara (Al-Yawm al-Akhir wal-Qadar)',
    englishSubtitle: 'Belief in the Last Day & Divine Decree (Al-Qadar)',
    summary:
      'Matakan rayuwa bayan mutuwa (kabari, tashi, hisabi, mizani, siradi, Aljanna da Wuta), da matakai huɗu na Imani da Ƙaddara tare da amsa tambayoyin da ke zuwa wa mutane.',
    mainDalili: {
      arabic: 'إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ',
      source: 'Surah Al-Qamar (54:49)',
      hausaTranslation: '“Lallai Mu Mun halicci kowane abu ne da ƙaddara (auna da tsari).”',
    },
    sections: [
      {
        heading: '1. Imani da Ranar Ƙarshe (Al-Yawm al-Akhir)',
        paragraphs: [
          'Imani da Ranar Ƙarshe ya ƙunshi gaskata duk abin da Allah da ManzonSa suka ba da labari zai faru bayan mutuwa:',
        ],
        bullets: [
          {
            title: 'Rayuwar Kabari (Al-Barzakh)',
            explanation:
              'Tambayar Mala’iku biyu (Munkar da Nakir), da ni’imar kabari ga muminai da azabarsa ga kafirai da masu saɓo.',
          },
          {
            title: 'Tashi da Tattaruwa (Al-Ba’th wal-Hashr)',
            explanation:
              'Bayan busa ƙaho na biyu, mutane za su tashi daga kaburburansu tsirara ba takalmi, a tara su a filin Hisabi, rana ta matso kusa, kuma kowa zai sha rana gwargwadon ayyukansa.',
          },
          {
            title: 'Hisabi, Mizani, Tafkin Kauthar, da Siradi',
            explanation:
              'Kowa zai karɓi littafin ayyukansa (daga dama ko hagu/baya), a auna ayyuka a Mizani, muminai su sha ruwan Tafkin Kauthar, sannan a wuce kan gadar Siradi da aka shimfiɗa a saman Wutar Jahannama.',
          },
          {
            title: 'Aljanna da Wuta',
            explanation:
              'Makoma ta har abada: Aljanna ta ni’ima mai dawwama ga masu Tauhidi da taƙawa (mafificiyar ni’imarta ita ce ganin fuskar Allah), da Wuta ta azaba ga kafirai da munafukai.',
          },
        ],
      },
      {
        heading: '2. Matakai Huɗu na Imani da Ƙaddara (Al-Qadar)',
        paragraphs: [
          'Imanin mutum da Ƙaddara ba ya cika sai ya yi imani da matakai huɗu (Maratib al-Qadar):',
        ],
        bullets: [
          {
            title: '1. Al-Ilm (Ilimin Allah na Azal)',
            explanation:
              'Allah Ya san duk abin da ya faru, da abin da ke faruwa, da abin da zai faru har abada, gaba ɗaya da dalla-dalla.',
          },
          {
            title: '2. Al-Kitabah (Rubutawa a Lawhul Mahfuz)',
            explanation:
              'Allah Ya rubuta ƙaddarar dukkan halittu a cikin Lawhul Mahfuz shekara dubu hamsin (50,000) kafin Ya halicci sammai da ƙasa (Sahih Muslim).',
          },
          {
            title: '3. Al-Mashi’ah (Nufin Allah)',
            explanation:
              'Duk abin da Allah Ya so shi ne yake kasancewa, wanda bai so ba kuwa ba zai kasance ba (At-Takwir: 29).',
          },
          {
            title: '4. Al-Khalq (Halitta)',
            explanation:
              'Allah Shi ne Mahaliccin kowane abu da ayyukan halittu, tare da cewa Allah Ya ba mutum zabi da nufi da iko na yin abin da ya zaɓa don a yi masa hisabi bisa adalci.',
          },
        ],
      },
      {
        heading: '3. Shin Ƙaddara Tana Hana Yin Aiki ko Neman Magani?',
        paragraphs: [
          'A’a! Ko kaɗan. Musulmi ba ya kafa hujja da ƙaddara wajen yin saɓo ko kasala; yana kafa hujja da ƙaddara ne a kan masifu bayan sun faru don ya yi haƙuri. A cikin ayyuka na alheri da neman rayuwa kuwa, wajibi ne ya yi Sallah, ya nemi ilimi, ya nemi magani, ya yi sana’a, sannan ya dogara ga Allah.',
        ],
      },
    ],
    practicalTakeaways: [
      'A kowane lokaci ka tuna da hisabi; hakan zai sa ka ji tsoron zaluntar wani ko cin haƙƙin mutane.',
      'Idan bala’i ya same ka ka ce: “Qaddarallahu wa ma sha’a fa’al” (Allah Ya ƙaddara kuma abin da Ya so Ya aikata); kada ka ce “da na yi kaza da ba haka ba”.',
    ],
  },
  {
    id: 'tauhidi-14',
    number: 14,
    hausaTitle: 'Tsarin Ahlus-Sunnah: Al-Wala wal-Bara, Sahabbai da Nisantar Bidi’a',
    englishSubtitle: 'Loyalty & Disavowal, Reverence for Companions & Guarding Against Innovation',
    summary:
      'Yadda Musulmi ke tafiyar da soyayya da ƙiyayya saboda Allah bisa adalci, matsayin Sahabban Annabi ﷺ da Ahlul-Bayt, da ma’anar Bidi’a da illarta ga addini.',
    mainDalili: {
      arabic:
        'الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي وَرَضِيتُ لَكُمُ الْإِسْلَامَ دِينًا',
      source: 'Surah Al-Ma’idah (5:3)',
      hausaTranslation:
        '“A yau Na cika muku addininku, kuma Na cika ni’imaTa a kanku, kuma Na yarda muku da Musulunci ya zama addini.”',
    },
    sections: [
      {
        heading: '1. Al-Wala wal-Bara (Soyayya da Barranta Saboda Allah)',
        paragraphs: [
          'Daga cikin mafi ƙarfin igiyoyin imani akwai soyayya saboda Allah da ƙiyayya saboda Allah. Musulmi yana ƙaunar Allah da ManzonSa da muminai masu Tauhidi da taimakon su, yana kuma ƙin shirka da kafirci da saɓo.',
          'Amma hakan ba ya hana yin adalci da kyautatawa ga waɗanda ba Musulmi ba da ba sa yaƙar Musulunci (Al-Mumtahanah: 8); Musulunci addini ne na adalci da kyawawan ɗabi’u ga kowa, yayin da soyayyar zuciya ta imani take ga muminai.',
        ],
      },
      {
        heading: '2. Matsayin Sahabban Annabi ﷺ da Iyalansa (Ahlul-Bayt)',
        paragraphs: [
          'Sahabbai su ne mutanen da suka haɗu da Annabi ﷺ suka yi imani da shi suka mutu a kan Musulunci. Su ne mafificiyar al’umma bayan Annabawa, kuma Allah Ya yabe su a cikin Alƙur’ani (At-Tawbah: 100).',
          'Wajibi ne a ƙaunace su, a nemi yardar Allah gare su (Radiyallahu anhum), a kare mutuncinsu, kuma a guji zagin su ko maganar ɓatanci a kansu. Haka nan muna ƙaunar Ahlul-Bayt (iyalan gidan Annabi ﷺ da matansa Uwayen Muminai) da biyayya ga wasiyyar Annabi ﷺ.',
        ],
      },
      {
        heading: '3. Haɗarin Bidi’a a Cikin Addini da Riko da Sunnah',
        dalili: {
          arabic:
            'فَعَلَيْكُمْ بِسُنَّتِي وَسُنَّةِ الْخُلَفَاءِ الرَّاشِدِينَ الْمَهْدِيِّينَ... وَإِيَّاكُمْ وَمُحْدَثَاتِ الْأُمُورِ',
          source: 'Hadisin Al-Irbad ibn Sariyah · Abu Dawud da Tirmidhi',
          hausaTranslation:
            '“Ku riƙi Sunnata da Sunnar Halifofi shiryayyu... Kuma ku nisanci ƙirƙirarrun al’amura (a addini), domin kowace bidi’a ɓata ce.”',
        },
        paragraphs: [
          'Bidi’a a addini ita ce ƙirƙiro wata sabuwar hanyar ibada ko aƙida da ba ta zo a Alƙur’ani da Sunnah ko fahimtar Sahabbai ba, da nufin bauta wa Allah da ita. Allah Ya riga Ya cika addini (Al-Ma’idah: 3); don haka duk abin da bai zama addini a zamanin Annabi ﷺ da Sahabbansa ba, ba zai zama addini yau ba.',
          'Amma abubuwan rayuwa da ci gaban fasaha (kamar waya, mota, jirgi, littattafai, ko manhajar Ɗalibin Sunnah don yada ilimi) ba sa cikin bidi’ar addini; waɗannan kayan aiki ne na duniya da ake amfani da su don hidimar gaskiya.',
        ],
      },
    ],
    practicalTakeaways: [
      'A kowace mas’ala ta addini, ka fara tambayar: “Wane dalili yake akwai daga Alƙur’ani da ingantaccen Hadisi?”',
      'Ka riki ɗabi’ar son muminai, girmama malamai na Sunnah, da tausayi ga al’ummar Musulmi.',
    ],
  },
];
