import type {TauhidiLesson} from './tauhidiData';

export const TAJWEEDI_LESSONS: TauhidiLesson[] = [
  {
    id: 'tajweedi-01',
    number: 1,
    hausaTitle: 'Gabatarwa zuwa Ilmin Tajweedi, Hukuncinsa da Matakan Karatu',
    englishSubtitle: 'Introduction to Tajweed, Rulings, Errors & Recitation Paces',
    summary:
      'Ma’anar Tajweedi a harshe da shari’a, hukuncin koyon Tajweedi da aiki da shi, bambancin Lahn Jali da Lahn Khafi, matakan saurin karatu guda huɗu, da yadda ake haɗa Isti’adhah da Basmalah.',
    mainDalili: {
      arabic: 'وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا',
      source: 'Surah Al-Muzzammil (73:4)',
      hausaTranslation:
        '“Kuma ka rera karatun Alƙur’ani rera wa (cikin natsuwa da cika haƙƙin kowane harafi).”',
    },
    sections: [
      {
        heading: '1. Ma’anar Tajweedi da Hukuncinsa a Shari’a',
        paragraphs: [
          'Kalmar Tajweed (التَّجْوِيد) a harshen Larabci tana nufin kyautatawa da ingantawa. A ilimin karatun Alƙur’ani kuwa, tana nufin fitar da kowane harafi daga ainihin mafitarsa (Makhraj) tare da ba shi dukkan siffofinsa na asali da waɗanda ke zuwa saboda haɗuwa da wasu haruffa (kamar Ghunnah, Madd, da Tafkhim).',
          'Malaman Alƙur’ani sun raba hukuncin Tajweedi gida biyu: (1) Koyon ƙa’idojinsa a ka’ida (ilimi): Fard Kifayah ne (idan wasu a al’umma suka koya ya wadata). (2) Yin aiki da Tajweedi wajen karanta Alƙur’ani (musamman abin da zai hana canza harafi ko ma’ana): Fard Ayn ne a kan kowane Musulmi gwargwadon ikonsa, domin haka aka saukar da Alƙur’ani kuma haka Annabi ﷺ ya karantar.',
        ],
      },
      {
        heading: '2. Kuskure a Karatu: Lahn Jali (Babba) da Lahn Khafi (Ƙarami)',
        bullets: [
          {
            title: 'Lahn Jali (Kuskure Bayyananne)',
            explanation:
              'Shi ne kuskuren da ke canza harafi zuwa wani (kamar karanta “ت” a matsayin “ط” ko “ص” a matsayin “س”) ko canza wasali (kamar mayar da “أَنْعَمْتَ” zuwa “أَنْعَمْتُ”). Wannan haramun ne idan mutum ya yi da gangan ko ya ƙi koyo, domin yana iya ɓata ma’ana ko Sallah.',
          },
          {
            title: 'Lahn Khafi (Kuskure Ɓoyayye)',
            explanation:
              'Shi ne rashin cika ƙa’idojin kyautatawa kamar rage tsawon Ghunnah ko Madd ko rashin fito da Qalqalah yadda ya dace ba tare da an canza harafin ba. Wajibi ne ɗalibi ya gyara shi wajen malami.',
          },
        ],
        paragraphs: [],
      },
      {
        heading: '3. Matakan Saurin Karatun Alƙur’ani da Isti’adhah/Basmalah',
        paragraphs: [
          'Akwai matakai huɗu da malamai suka ruwaito wajen saurin karatu: (1) At-Tahqiq: karatu a hankali sosai don koyo da koya wa yara. (2) At-Tartil: karatu cikin natsuwa da tadabburi (mafi falala). (3) At-Tadwir: tsaka-tsaki tsakanin natsuwa da sauri. (4) Al-Hadr: karatu da sauri tare da kiyaye dukkan hukunce-hukuncen Tajweedi.',
          'Idan za a fara karatu a farkon Surah (banda Surah At-Tawbah da ba ta da Basmalah), ya halatta a haɗa Isti’adhah, Basmalah, da farkon Surah ta hanyoyi huɗu: tsayawa a kowannensu; ko tsayawa a Isti’adhah sannan a haɗa Basmalah da aya; ko haɗa Isti’adhah da Basmalah sannan a tsaya; ko haɗa duka ukun a numfashi ɗaya.',
        ],
      },
    ],
    practicalTakeaways: [
      'A koda yaushe a nemi malami mai gwaninta (Talaqqi) ya saurari karatunka don gyara Lahn Jali da Khafi.',
      'Kada saurin karatu (Hadr) ya sa ka haɗiye haruffa ko ka rage ghunnah da madd.',
    ],
  },
  {
    id: 'tajweedi-02',
    number: 2,
    hausaTitle: 'Mafitar Haruffa (Makharij): Al-Jawf da Al-Halq',
    englishSubtitle: 'Articulation Points: Oral/Throat Cavity & The Throat',
    summary:
      'Sanin manyan wuraren fitar haruffa guda biyar (17 a daki-daki), tare da cikakken bayani kan Al-Jawf (ا و ي) da sasannin maƙogwaro uku (Al-Halq: ء هـ · ع ح · غ خ).',
    mainDalili: {
      arabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
      source: 'Sahih al-Bukhari (5027)',
      hausaTranslation:
        '“Mafificinku shi ne wanda ya koyi Alƙur’ani kuma ya koyar da shi.”',
    },
    sections: [
      {
        heading: '1. Yadda Ake Gane Mafitar Kowane Harafi (Makhraj)',
        paragraphs: [
          'Makhraj (مَخْرَج) shi ne ainihin wurin da sautin harafi ke fita kuma yake tsayawa. Hanya mafi sauƙi ta gwada mafitar kowane harafi ita ce: ka sanya masa sukuni (ko shaddah) sannan ka sanya Hamzah mai wasali a gabansa, misali: (أَبْ، أَتْ، أَعْ، أَخْ). Daidai inda sautin ya tsaya, nan ne makhrajinsa!',
          'Malaman Tajweedi (kamar Imam Ibn al-Jazari) sun tattara mafitar haruffan Larabci cikin manyan yankuna biyar: (1) Al-Jawf (fanko ciki/baki), (2) Al-Halq (maƙogwaro), (3) Al-Lisan (harshe), (4) Ash-Shafatan (leɓɓa biyu), da (5) Al-Khayshum (hanci).',
        ],
      },
      {
        heading: '2. Al-Jawf (Fanko Tsakanin Maƙogwaro da Baki) — Haruffa 3',
        paragraphs: [
          'Al-Jawf yana fitar da haruffan Madd guda uku (حروف المد الثلاثة): (1) Alif mai sukuni bayan Fathah (قَالَ), (2) Wawu mai sukuni bayan Dammah (يَقُولُ), da (3) Ya mai sukuni bayan Kasrah (قِيلَ). Ana kiran su haruffan iska saboda sautinsu ba ya tsayawa a wuri guda sai idan numfashi ya ƙare. Kuskuren da ake yawan yi shi ne tura sautinsu zuwa hanci (Ghunnah) maimakon barin baki a buɗe.',
        ],
      },
      {
        heading: '3. Al-Halq (Maƙogwaro) — Mafitoci 3, Haruffa 6',
        bullets: [
          {
            title: 'Ƙasan Maƙogwaro (Adnal-Halq? A’a: Aqsal-Halq)',
            arabic: 'ء · هـ',
            explanation:
              'Wurin da ya fi kusa da ƙirji (ƙasan maƙogwaro) yana fitar da Hamzah (ء) da Ha’ (هـ). A kula kada Ha’ ta zama mai nauyi ko ta ɓace idan tana da sukuni kamar “اهْدِنَا”.',
          },
          {
            title: 'Tsakiyar Maƙogwaro (Wasatul-Halq)',
            arabic: 'ع · ح',
            explanation:
              'Yana fitar da Ayn (ع) da Ha’ mai sanyi (ح). A kula kada (ع) ta kusa kama da (ء), kuma (ح) kada ta koma (هـ) ko (خ).',
          },
          {
            title: 'Saman Maƙogwaro (Adnal-Halq)',
            arabic: 'غ · خ',
            explanation:
              'Wurin da ya fi kusa da harshe yana fitar da Ghayn (غ) da Kha’ (خ). Dukansu haruffa ne masu kauri (Tafkhim), sai dai a guji yawan gurnani mai wuce gona da iri a (خ).',
          },
        ],
        paragraphs: [],
      },
    ],
    practicalTakeaways: [
      'Gwada furta “أَعْ، أَحْ، أَغْ، أَخْ” a gaban madubi ko wurin malami don tabbatar da bambancin maƙogwaro.',
      'Idan kana jan “آ” ko “و” ko “ي” na Madd, ka tabbata sautin yana fitowa ta baki ne ba ta hanci ba.',
    ],
  },
  {
    id: 'tajweedi-03',
    number: 3,
    hausaTitle: 'Mafitar Haruffan Harshe (Al-Lisan) — Kashi na 1',
    englishSubtitle: 'Tongue Articulation Points (Part 1): Qaf to Ra’',
    summary:
      'Cikakken bayani kan haruffan da ke fitowa daga tushen harshe, tsakiyar harshe, gefen harshe, da saman harshe (ق ك ج ش ي ض ل ن ر ط د ت).',
    mainDalili: {
      arabic: 'وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ',
      source: 'Surah Al-Qamar (54:17)',
      hausaTranslation:
        '“Kuma haƙiƙa Mun sauƙaƙe Alƙur’ani don tunawa; to shin akwai mai tunawa?”',
    },
    sections: [
      {
        heading: '1. Tushen Harshe da Tsakiyar Harshe (Aqsa & Wasat al-Lisan)',
        bullets: [
          {
            title: 'Qaf (ق) da Kaf (ك)',
            arabic: 'ق · ك',
            explanation:
              'Qaf yana fita daga tushen harshe na ciki tare da laushin rufin baki na sama (yana da kauri da Qalqalah idan ya yi sukuni: يَقْطَعُونَ). Kaf kuwa yana fita a gaban Qaf kaɗan a wajen ƙashin rufin baki (yana da iska mai laushi wato Hams).',
          },
          {
            title: 'Jim (ج), Shin (ش), da Ya’ (ي) ba ta Madd ba',
            arabic: 'ج · ش · ي',
            explanation:
              'Suna fita daga tsakiyar harshe tare da abin da ke fuskantarsa na rufin baki. Jim (ج) yana buƙatar rufe wurin sosai (ba a ce masa “j” mai iska kamar “zh” ba); Shin (ش) yana bazuwar iska a baki (Tafasshi).',
          },
        ],
        paragraphs: [],
      },
      {
        heading: '2. Gefen Harshe (Hafat al-Lisan): Dad (ض) da Lam (ل)',
        bullets: [
          {
            title: 'Harafin Dad (ض) — Mafi Wuya a Harsuna',
            arabic: 'ض',
            explanation:
              'Yana fita daga gefen harshe (dama ko hagu ko duka biyun) yayin da ya haɗu da haƙoran tauna na sama (Adras). Yana da siffar Istitalah (tsawon sauti). Kada a canza shi zuwa (ظ) ko (د)! Misali: “وَلَا الضَّالِّينَ”.',
          },
          {
            title: 'Harafin Lam (ل)',
            arabic: 'ل',
            explanation:
              'Yana fita daga ƙarshen gefen harshe na gaba har zuwa saman haƙoran gaba na sama. Yana da sauƙi da guduwar sauti.',
          },
        ],
        paragraphs: [],
      },
      {
        heading: '3. Saman Harshe (Taraf al-Lisan): Nun (ن) da Ra’ (ر)',
        paragraphs: [
          'Nun (ن) tana fita daga kan harshe kusa da dasashin haƙoran gaba tare da haɗuwa da sautin hanci (Ghunnah). Ra’ (ر) kuwa tana fita kusa da mafitar Nun amma ta shiga ciki kaɗan zuwa bayan saman harshe. A kula kada Ra’ ta riƙa rawa sau da yawa (Takrir) kamar mota idan tana da shaddah kamar “الرَّحْمَنِ”.',
        ],
      },
    ],
    practicalTakeaways: [
      'Ka yi ƙoƙari sosai wajen bambance (ض) da (ظ) a cikin kalmomi kamar “ضَلَّ” (ya ɓace) da “ظَلَّ” (ya wuni).',
      'Kiyaye mafitar (ج) ba tare da iska mai bazuwa ba: “أَجْ، أَلْحَمْدُ، الرَّحْمَٰنِ”.',
    ],
  },
  {
    id: 'tajweedi-04',
    number: 4,
    hausaTitle: 'Mafitar Harshe (Kashi na 2), Leɓɓa (Ash-Shafatan) da Hanci',
    englishSubtitle: 'Tongue Tip, Lips & Nasal Passage Articulation Points',
    summary:
      'Kammala mafitocin harshe (ط د ت · ص ز س · ظ ذ ث), mafitocin leɓɓa biyu guda huɗu (ف · ب م و), da mafitar hanci (Al-Khayshum) inda Ghunnah ke fita.',
    mainDalili: {
      arabic: 'لِسَانٌ عَرَبِيٌّ مُّبِينٌ',
      source: 'Surah Ash-Shu’ara (26:195)',
      hausaTranslation: '“Da harshen Larabci bayyananne.”',
    },
    sections: [
      {
        heading: '1. Haƙoran Gaba: Al-Huruf an-Nit’iyyah da Asaliyyah da Lithawiyyah',
        bullets: [
          {
            title: 'ط · د · ت (Saman Harshe da Tushen Haƙoran Gaba na Sama)',
            arabic: 'ط · د · ت',
            explanation:
              'Ta’ mai kauri (ط) yana da kauri da cika baki; Dal (د) yana da ƙarfi; Ta’ siriri (ت) yana da Hams (fitar iska kaɗan). Bambance “تَبَّتْ” da “طَبَقًا”.',
          },
          {
            title: 'ص · ز · س (Haruffan Safir / Fito)',
            arabic: 'ص · ز · س',
            explanation:
              'Suna fita tsakanin kan harshe da haƙoran gaba na ƙasa tare da sautin fito mai kaifi. Sad (ص) mai kauri ne; Sin (س) da Zay (ز) sirara ne.',
          },
          {
            title: 'ظ · ذ · ث (Kan Harshe da Bakin Haƙoran Gaba na Sama)',
            arabic: 'ظ · ذ · ث',
            explanation:
              'Ana ɗan fito da kan harshe kaɗan ya taɓa gefen haƙoran sama na gaba. Kada a karanta (ث) kamar (س), ko (ذ) kamar (ز), ko (ظ) kamar (ز)! Misali: “ذَٰلِكَ” ba “زالك” ba.',
          },
        ],
        paragraphs: [],
      },
      {
        heading: '2. Mafitar Leɓɓa Biyu (Ash-Shafatan): ف · و · ب · م',
        paragraphs: [
          'Leɓɓa biyu suna da mafitoci guda biyu: (1) Fa’ (ف): tana fita daga cikin leɓen ƙasa tare da bakin haƙoran gaba na sama. (2) Ba’ (ب), Mim (م), da Waw (و) marar Madd: Ba’ tana fita da rufe leɓɓa da ƙarfi; Mim da rufe leɓɓa cikin laushi tare da Ghunnah; Waw kuma da tura leɓɓa gaba a zagaye ba tare da an rufe su ba.',
        ],
      },
      {
        heading: '3. Mafitar Hanci (Al-Khayshum)',
        paragraphs: [
          'Al-Khayshum shi ne ramin hanci na ciki da ke haɗuwa da maƙogwaro. Daga nan ne sautin Ghunnah (سَوْتُ الغُنَّة) ke fita a kowane lokaci ga haruffan Nun (ن) da Mim (م). Idan ka toshe hancinka ka furta “نّ” ko “مّ”, sautin zai katse nan take!',
        ],
      },
    ],
    practicalTakeaways: [
      'Ka tabbatar kana taɓa kan harshenka da haƙoran gaba na sama a haruffan (ث ذ ظ) domin hakan na daga cikin kurakuran da aka fi yi.',
      'A harafin Waw (و), ka tura leɓɓa gaba a zagaye sosai don ya bambanta da sautin iska.',
    ],
  },
  {
    id: 'tajweedi-05',
    number: 5,
    hausaTitle: 'Siffofin Haruffa Masu Kishiyoyi (Sifat al-Huruf al-Mutadaddah)',
    englishSubtitle: 'Paired Characteristics of Arabic Letters',
    summary:
      'Sanin siffofi goma masu kishiya (biyar da kishiyoyinsu biyar) waɗanda ke bambance haruffan da suka fito daga wuri guda, kamar (ت) da (د) ko (س) da (ص).',
    mainDalili: {
      arabic: 'وَاتْلُ عَلَيْهِمْ نَبَأَ ابْنَيْ آدَمَ بِالْحَقِّ',
      source: 'Surah Al-Ma’idah (5:27)',
      hausaTranslation:
        '“Kuma ka karanta musu labarin ’ya’yan Adam guda biyu da gaskiya.”',
    },
    sections: [
      {
        heading: '1. Me Ya Sa Siffofin Haruffa Suke da Muhimmanci?',
        paragraphs: [
          'Haruffa da yawa suna fita daga wuri (Makhraj) guda—kamar (ط د ت) ko (ظ ذ ث). Abin da ke hana su zama abu ɗaya shi ne Siffofinsu! Idan ka cire siffar kauri daga (ط) sai ta zama (ت); idan ka cire Hams daga (ث) sai ta kusa kama da (ذ).',
        ],
      },
      {
        heading: '2. Rukunai Biyar na Siffofi Masu Kishiyoyi (10)',
        bullets: [
          {
            title: '1. Al-Hams (Fitar Numfashi) vs Al-Jahr (Riƙe Numfashi)',
            arabic: 'فَحَثَّهُ شَخْصٌ سَكَتَ',
            explanation:
              'Haruffa 10 na (فحثه شخص سكت) suna da Hams (numfashi yana gudu tare da harafin, musamman a sukuni). Sauran haruffa 19 suna da Jahr (numfashi yana tsayawa sosai).',
          },
          {
            title: '2. Ash-Shiddah vs At-Tawassut vs Ar-Rakhawah (Guduwar Sauti)',
            arabic: 'أَجِدْ قَطٍ بَكَتْ · لِنْ عُمَرْ',
            explanation:
              'Shiddah (أجد قط بكت): sauti yana tsayawa ƙyam idan harafi ya yi sukuni. Tawassut (لن عمر): sauti yana gudu kaɗan tsaka-tsaki. Sauran haruffa 16 suna da Rakhawah: sauti yana gudu cikin sakewa.',
          },
          {
            title: '3. Al-Isti’la (Ƙauri/Ɗagawa) vs Al-Istifal (Sirantawa)',
            arabic: 'خُصَّ ضَغْطٍ قِظْ',
            explanation:
              'Haruffan (خص ضغط قظ) guda 7 suna da Isti’la—tushen harshe yana ɗagawa sama don ba harafin kauri (Tafkhim) a ko’ina. Sauran suna da Istifal (sirantawa).',
          },
          {
            title: '4. Al-Itbaq (Manne Harshe) vs Al-Infitah (Buɗewa)',
            arabic: 'ص ض ط ظ',
            explanation:
              'Haruffa huɗu (ص ض ط ظ) ne suka fi kauri saboda harshe yana manne rufin baki ya kulle sauti a ciki.',
          },
          {
            title: '5. Al-Idhlaq (Sauƙin Fita) vs Al-Ismat',
            arabic: 'فِرَّ مِنْ لُبٍّ',
            explanation:
              'Siffar nahawu da sarfu ce da ke nuna sauƙin fitar haruffa 6 (فر من لب) daga kan harshe ko leɓɓa.',
          },
        ],
        paragraphs: [],
      },
    ],
    practicalTakeaways: [
      'Haddace baitin haruffan Shiddah (أَجِدْ قَطٍ بَكَتْ), Hams (فَحَثَّهُ شَخْصٌ سَكَتَ), da Isti’la (خُصَّ ضَغْطٍ قِظْ).',
      'A haruffan (ت) da (ك) masu sukuni, fito da Hams a hankali ba tare da ƙara motsin wasali ba (misali: يَتْلُونَ، يَكْتُبُ).',
    ],
  },
  {
    id: 'tajweedi-06',
    number: 6,
    hausaTitle: 'Siffofi Marasa Kishiya: Qalqalah, Safir, Lin da Sauransu',
    englishSubtitle: 'Unpaired Letter Characteristics: Qalqalah, Safir & More',
    summary:
      'Cikakken bayani kan siffofi bakwai marasa kishiya, musamman ƙa’idojin Qalqalah (ق ط ب ج د) da matakanta, Safir, Lin, Inhiraf, Takrir, Tafasshi, da Istitalah.',
    mainDalili: {
      arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ',
      source: 'Surah Al-Ikhlas (112:1–2)',
      hausaTranslation:
        '“Ka ce: Shi Allah Makaɗaici ne. Allah Wannan da ake nufi da dukkan buƙatu.”',
    },
    sections: [
      {
        heading: '1. Qalqalah (قُطْبُ جَدٍّ) da Matakanta',
        paragraphs: [
          'Haruffan (ق ط ب ج د) sun haɗa siffar Shiddah (tsayuwar sauti) da Jahr (tsayuwar numfashi). Idan sun yi sukuni, sautin yana maƙalewa a maƙogwaro ko baki sai a buɗe shi da ɗan girgizawa—wannan ne Qalqalah. A kula: Qalqalah ba ta da wasalin Fathah ko Kasrah ko Dammah; girgiza ce ta tsaye ba karkata zuwa wani wasali ba.',
        ],
        bullets: [
          {
            title: 'Ƙaramar Qalqalah (Qalqalah Sughra)',
            arabic: 'يَقْطَعُونَ · يَدْخُلُونَ',
            explanation:
              'Idan harafin Qalqalah ya zo mai sukuni a tsakiyar kalma ko tsakiyar karatu ba a tsaya a kansa ba.',
          },
          {
            title: 'Babbar Qalqalah (Qalqalah Kubra)',
            arabic: 'أَحَدٌ · الْفَلَقِ · الْبُرُوجِ',
            explanation:
              'Idan aka tsaya a ƙarshen kalmar da ke ƙarewa da harafin Qalqalah (ko da yana da wasali a rubutu, tunda tsayawa yana mayar da shi sukuni).',
          },
          {
            title: 'Mafi Girman Qalqalah (Akbar — Mai Shaddah)',
            arabic: 'الْحَقُّ · تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ',
            explanation:
              'Idan aka tsaya a kan harafin Qalqalah mai shaddah, ana dan dakatawa na kashin daƙiƙa sannan a sake shi da ƙarfi.',
          },
        ],
      },
      {
        heading: '2. Sauran Siffofi Shida Marasa Kishiya',
        bullets: [
          {
            title: 'As-Safir (ص ز س) da Al-Lin (وْ يْ bayan Fathah)',
            explanation:
              'Safir: sautin fito mai kaifi a (ص ز س). Lin: fitar Wawu da Ya’ mai sukuni bayan Fathah cikin taushi (خَوْفٍ، قُرَيْشٍ).',
          },
          {
            title: 'Al-Inhiraf (ل ر) da At-Takrir (ر)',
            explanation:
              'Inhiraf: karkatar sauti a Lam da Ra’. Takrir: rawar kan harshe a Ra’—ana koyon sa ne don a GUJI yawan rawar, a bar girgiza ɗaya tak a ɓoye!',
          },
          {
            title: 'At-Tafasshi (ش) da Al-Istitalah (ض)',
            explanation:
              'Tafasshi: bazuwar iska a baki ga Shin (ش). Istitalah: miƙewar sauti a gefen harshe ga Dad (ض) ba tare da Qalqalah ba.',
          },
        ],
        paragraphs: [],
      },
    ],
    practicalTakeaways: [
      'A ƙarshen Surah Al-Ikhlas da Al-Falaq da Al-Masad, ka kiyaye fitar da babbar Qalqalah a fili.',
      'Kada ka sake wa Ra’ mai shaddah kamar “الرَّحِيمِ” ta riƙa yin rawa “rrrr”; riƙe kan harshe a taɓe da rufin baki.',
    ],
  },
  {
    id: 'tajweedi-07',
    number: 7,
    hausaTitle: 'Kauri da Siranta Haruffa: Tafkhim da Tarqiq (ا، ل، ر)',
    englishSubtitle: 'Heaviness (Tafkhim) & Lightness (Tarqiq) Rules',
    summary:
      'Rabe-raben haruffa zuwa masu kauri koyaushe (خص ضغط قظ), masu siranci koyaushe, da haruffa uku da ke canzawa tsakanin kauri da siranci (Alif, Lam na sunan Allah, da Ra’).',
    mainDalili: {
      arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      source: 'Surah Al-Fatihah (1:1)',
      hausaTranslation:
        '“Da sunan Allah, Mai rahama, Mai jin ƙai.”',
    },
    sections: [
      {
        heading: '1. Alif (ا) da Lam (ل) na Sunan Allah',
        paragraphs: [
          'Haruffan (خ ص ض غ ط ق ظ) suna da kauri (Tafkhim) a ko’ina, ko da suna da Kasrah (kamar قِيلَ, suna samun mafi ƙarancin kaurinsu amma ba sa sirancewa gaba ɗaya).',
          'Alif ta Madd tana bin harafin da ke gabanta ne: idan harafin gabanta mai kauri ne (قَالَ، الصَّالِحَاتِ) Alif tana yin kauri; idan siriri ne (كَانَ، النَّاسِ) Alif tana yin siranci.',
          'Lam na sunan Allah (اللَّهُ / اللَّهُمَّ): Yana yin KAURI idan Fathah ko Dammah ne suka zo gabansa (قَالَ اللَّهُ، عَبْدُ اللَّهِ، نَصْرُ اللَّهِ). Yana yin SIRANCI idan Kasrah ta zo gabansa (بِسْمِ اللَّهِ، قُلِ اللَّهُمَّ).',
        ],
      },
      {
        heading: '2. Hukunce-Hukuncen Harafin Ra’ (ر) — Kauri vs Siranci',
        bullets: [
          {
            title: 'Yaushe Ra’ Take Yin Kauri (Tafkhim)?',
            arabic: 'رَبِّ · رُزِقْنَا · الْقُرْآنُ · فِرْقَةٍ',
            explanation:
              'Idan Ra’ tana da Fathah ko Dammah; idan tana da sukuni bayan Fathah ko Dammah; idan tana da sukuni bayan Hamzatul Wasl (ارْجِعِي); ko bayan Kasrah marar asali; ko bayan Kasrah kuma harafin kauri marar Kasrah ya biyo ta a kalma ɗaya (قِرْطَاسٍ، مِرْصَادًا).',
          },
          {
            title: 'Yaushe Ra’ Take Yin Siranci (Tarqiq)?',
            arabic: 'رِزْقًا · فِرْعَوْنَ · قَدِيرٌ · خَبِيرٌ',
            explanation:
              'Idan Ra’ tana da Kasrah; idan tana da sukuni bayan Kasrah ta asali kuma babu harafin kauri a gabanta a kalma ɗaya (فِرْعَوْنَ، مِرْيَةٍ); ko idan an tsaya a kanta bayan Ya’ mai sukuni (قَدِيرٌ، خَيْرٌ).',
          },
        ],
        paragraphs: [],
      },
    ],
    practicalTakeaways: [
      'A kalmomi kamar “مُخْمَصَةٍ” ko “أَعُوذُ”, ka kiyaye sirancin siraran haruffa kada kaurin makwabcinsu ya shafe su.',
      'A kalmar “بِسْمِ اللَّهِ” ka siranta Lam domin Kasrah ce ta zo kafin sunan Allah.',
    ],
  },
  {
    id: 'tajweedi-08',
    number: 8,
    hausaTitle: 'Nun Mai Sukuni da Tanwini (Kashi na 1): Izhar da Idgham',
    englishSubtitle: 'Noon Sakinah & Tanween: Clear Pronunciation & Merging',
    summary:
      'Cikakken bayani kan Izhar Halqi da haruffansa shida, Idgham mai Ghunnah (ي ن م و) da mara Ghunnah (ل ر), da kebantattun kalmomi huɗu (Izhar Mutlaq).',
    mainDalili: {
      arabic: 'مَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ',
      source: 'Surah Az-Zalzalah (99:7)',
      hausaTranslation:
        '“Duk wanda ya aikata nauyin zarra na alheri zai gan shi.”',
    },
    sections: [
      {
        heading: '1. Menene Nun Mai Sukuni (نْ) da Tanwini (ـً ـٍ ـٌ)?',
        paragraphs: [
          'Nun mai sukuni ita ce Nun da ba ta da wasalin Fathah, Kasrah, ko Dammah, kuma tana tabbata a rubutu da karatu (a tsakiya ko ƙarshen kalma). Tanwini kuwa shi ne ƙarin sautin Nun mai sukuni da ke zuwa a furuci a ƙarshen suna (kamar عَليمٌ، غَفُورًا) ba a rubutu ba.',
        ],
      },
      {
        heading: '2. Hukunci na 1: Al-Izhar al-Halqi (Bayyanawa)',
        dalili: {
          arabic: 'سَلَامٌ هِيَ · مَنْ آمَنَ · مِنْ خَوْفٍ · عَلِيمٌ حَكِيمٌ',
          source: 'Misalai daga Alƙur’ani',
          hausaTranslation: 'Bayyana sautin Nun a fili ba tare da jan hanci (Ghunnah) fiye da asalinsa ba.',
        },
        paragraphs: [
          'Idan ɗaya daga cikin haruffan maƙogwaro shida (ء هـ ع ح غ خ) ya zo bayan Nun mai sukuni ko Tanwini (a kalma ɗaya ko kalmomi biyu), ana furta Nun a fili ba tare da tsayawa ko ƙarin Ghunnah ba.',
        ],
      },
      {
        heading: '3. Hukunci na 2: Al-Idgham (Shigarwa — Haruffan يَرْمَلُونَ)',
        bullets: [
          {
            title: 'Idgham Bi-Ghunnah (Tare da Jan Hanci — ي ن م و)',
            arabic: 'يَنْمُو : مَن يَقُولُ · مِن نِّعْمَةٍ · مِّن مَّاءٍ · مِّن وَالٍ',
            explanation:
              'Ana shigar da Nun cikin harafin gaba haraka biyu da sautin Ghunnah daga hanci. Sai dai idan Nun da (ي) ko (و) suka haɗu a KALMA ƊAYA, ba a yin Idgham sai a bayyana (Izhar Mutlaq)! Waɗannan kalmomi huɗu ne kawai a Alƙur’ani: دُنْيَا، بُنْيَانٌ، قِنْوَانٌ، صِنْوَانٌ.',
          },
          {
            title: 'Idgham Bi-Ghayri Ghunnah (Ba Jan Hanci — ل ر)',
            arabic: 'مِن رَّبِّهِمْ · هُدًى لِّلْمُتَّقِينَ',
            explanation:
              'Ana shigar da Nun cikin Lam ko Ra’ gaba ɗaya har Nun ta ɓace, ba a barin wani sautin hanci ko kaɗan.',
          },
        ],
        paragraphs: [],
      },
    ],
    practicalTakeaways: [
      'A karanta “دُنْيَا” da “بُنْيَانٌ” da Izhar a fili, kada a shigar da Nun cikin Ya’!',
      'A “مِن رَّبِّهِمْ”, ka tabbata babu sautin hanci ya fita yayin shigar da Nun cikin Ra’.',
    ],
  },
  {
    id: 'tajweedi-09',
    number: 9,
    hausaTitle: 'Nun Mai Sukuni da Tanwini (Kashi na 2): Iqlab da Ikhfa Haqiqi',
    englishSubtitle: 'Noon Sakinah & Tanween: Conversion (Iqlab) & Concealment (Ikhfa)',
    summary:
      'Yadda ake karanta Iqlab kafin harafin (ب) da yadda ake rufe leɓɓa ba tare da matsewa ba, da haruffa goma sha biyar na Ikhfa Haqiqi da bambancin Ghunnah mai kauri da siriri.',
    mainDalili: {
      arabic: 'وَاللَّهُ عَلِيمٌ بِذَاتِ الصُّدُورِ · مِن شَرِّ مَا خَلَقَ',
      source: 'Surah Al Imran (3:119) da Al-Falaq (113:2)',
      hausaTranslation:
        '“Kuma Allah Masani ne ga abin da ke cikin ƙiraza.” / “Daga sharrin abin da Ya halitta.”',
    },
    sections: [
      {
        heading: '1. Hukunci na 3: Al-Iqlab (Mayar da Nun zuwa Mim — ب)',
        paragraphs: [
          'Idan harafin Ba’ (ب) ya zo bayan Nun mai sukuni ko Tanwini (a kalma ɗaya kamar أَنبِئْهُمْ ko kalmomi biyu kamar مِن بَعْدِ، سَمِيعٌ بَصِيرٌ), sai a mayar da sautin Nun ya koma Mim (م) ɓoyayyiya tare da Ghunnah haraka biyu.',
          'A kula a yayin furta Iqlab: ana taɓa leɓɓa biyu a hankali cikin taushi ba tare da matse su da ƙarfi ba (don kar Mim ta bayyana kamar Izhar). Ana gane Iqlab a Mushafi da ƙaramar Mim (مـ) a saman harafin!',
        ],
      },
      {
        heading: '2. Hukunci na 4: Al-Ikhfa al-Haqiqi (Ɓoye Nun — Haruffa 15)',
        paragraphs: [
          'Sauran haruffa 15 (بayan 6 na Izhar, 6 na Idgham, da 1 na Iqlab) dukansu haruffan Ikhfa ne: (ص ذ ث ك ج ش ق س د ط ز ف ت ض ظ).',
          'Yadda ake yin Ikhfa: kana furta sauti tsakanin Izhar da Idgham—ba ka matse kan harshe a mafitar Nun ba; a maimakon haka harshe yana kusantar mafitar harafin da ke gaba alhali Ghunnah tana gudana ta hanci haraka biyu!',
        ],
        bullets: [
          {
            title: 'Ghunnah ta Ikhfa Mai Kauri (Tafkhim)',
            arabic: 'مِن طِينٍ · يَنطِقُ · مَنصُورًا · مِن قَبْلُ · مَن ضَلَّ',
            explanation:
              'Idan harafin da ke gaba mai kauri ne (ص ض ط ظ ق), to sautin Ghunnah na Ikhfa shima yana yin KAURI!',
          },
          {
            title: 'Ghunnah ta Ikhfa Siririya (Tarqiq)',
            arabic: 'مِن شَرِّ · أَنتُمْ · كُنتُمْ · إِنسَانٌ · مِن دُونِ',
            explanation:
              'Idan harafin da ke gaba siriri ne (saura haruffa 10 kamar ت ث ج د ذ ز س ش ف ك), to Ghunnah tana yin SIRIRIYA.',
          },
        ],
      },
    ],
    practicalTakeaways: [
      'A Ikhfa kada ka matse harshenka a saman dasashi kamar yadda kake yi a “ن”, bar harshe ya shirya wa harafin gaba.',
      'Kula da kaurin Ghunnah kafin (ق ط ظ ض ص) kamar “مِن قَبْلُ” da “يَنطِقُونَ”.',
    ],
  },
  {
    id: 'tajweedi-10',
    number: 10,
    hausaTitle: 'Hukunce-Hukuncen Mim Mai Sukuni (مْ) da Gunna (نّ / مّ)',
    englishSubtitle: 'Rules of Meem Sakinah & Nasalization on Mushaddad Letters',
    summary:
      'Hukunce-hukuncen Mim mai sukuni guda uku: Ikhfa Shafawi, Idgham Shafawi, da Izhar Shafawi (tare da gargaɗi ga و da ف), da wajabcin Gunna a kan نّ da مّ.',
    mainDalili: {
      arabic: 'تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ · أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ',
      source: 'Surah Al-Fil (105:4) da Ash-Sharh (94:1)',
      hausaTranslation:
        '“Suna jifan su da duwatsu na yumbu.” / “Ashe Ba Mu buɗe maka ƙirjinka ba?”',
    },
    sections: [
      {
        heading: '1. Hukunce-Hukuncen Mim Mai Sukuni (مْ) Guda Uku',
        bullets: [
          {
            title: '1. Al-Ikhfa ash-Shafawi (Kafin Harafin ب)',
            arabic: 'تَرْمِيهِم بِحِجَارَةٍ · وَمَا هُم بِمُؤْمِنِينَ',
            explanation:
              'Idan Ba’ (ب) ta zo bayan Mim mai sukuni (yana faruwa ne a kalmomi biyu kawai), ana ɓoye Mim da Ghunnah haraka biyu tare da taɓa leɓɓa cikin laushi.',
          },
          {
            title: '2. Al-Idgham ash-Shafawi (Kafin Harafin م)',
            arabic: 'لَهُم مَّغْفِرَةٌ · أَطْعَمَهُم مِّن جُوعٍ',
            explanation:
              'Idan Mim mai wasali ta zo bayan Mim mai sukuni, ana shigar da ta farko cikin ta biyu su zama Mim ɗaya mai shaddah tare da Ghunnah haraka biyu.',
          },
          {
            title: '3. Al-Izhar ash-Shafawi (Kafin Sauran Haruffa 26)',
            arabic: 'أَنْعَمْتَ عَلَيْهِمْ غَيْرِ · هُمْ فِيهَا · عَلَيْهِمْ وَلَا',
            explanation:
              'Ana bayyana Mim a fili ba tare da ƙarin Ghunnah ba. A kula sosai idan (و) ko (ف) suka zo bayan Mim mai sukuni (kamar “عَلَيْهِمْ وَلَا” da “هُمْ فِيهَا”) kada a ɓoye Mim saboda kusancin leɓɓa!',
          },
        ],
        paragraphs: [],
      },
      {
        heading: '2. Nun da Mim Masu Shaddah (نّ / مّ) da Matsayin Gunna',
        paragraphs: [
          'Duk inda Nun mai shaddah (إِنَّ، النَّاسِ، جَنَّةٍ) ko Mim mai shaddah (ثُمَّ، عَمَّ، أُمَّةً) suka zo a Alƙur’ani, wajibi ne a ja sautin Ghunnah haraka biyu cikkaku. Ana kiran wannan “Harful Ghunnah al-Mushaddad”.',
        ],
      },
    ],
    practicalTakeaways: [
      'A Suratul Fatiha “عَلَيْهِمْ وَلَا الضَّالِّينَ”, ka rufe leɓɓanka kaɗan ka bayyana Mim kafin ka buɗe zuwa Wawu.',
      'A kowace “إِنَّ” da “ثُمَّ”, ka ba ta cikakkiyar haraka biyu na Ghunnah.',
    ],
  },
  {
    id: 'tajweedi-11',
    number: 11,
    hausaTitle: 'Shigar Haruffa: Idgham Mutamathilayn, Mutajanisayn da Mutaqaribayn',
    englishSubtitle: 'Merging Identical, Homorganic & Proximate Letters',
    summary:
      'Yadda wasu haruffa masu sukuni ke shiga cikin na gaba a karatun Hafs an Asim, tare da kebantattun kalmomi a Alƙur’ani.',
    mainDalili: {
      arabic: 'قُل رَّبِّ زِدْنِي عِلْمًا · اذْهَب بِّكِتَابِي هَٰذَا',
      source: 'Surah Taha (20:114) da An-Naml (27:28)',
      hausaTranslation:
        '“Ka ce: Ya Ubangijina Ka ƙara mini ilimi.” / “Ka tafi da wannan wasiƙar tawa.”',
    },
    sections: [
      {
        heading: '1. Al-Mutamathilayn (Haruffa Biyu Masu Kama Ɗaya)',
        paragraphs: [
          'Idan harafi mai sukuni ya haɗu da irinsa mai wasali (kamar بْ + ب، دْ + د، كْ + ك، تْ + ت), ana shigar da na farko cikin na biyu kai tsaye: “اضْرِب بِّعَصَاكَ”, “قَد دَّخَلُوا”, “رَبِحَت تِّجَارَتُهُمْ”.',
          'Sai dai banda haruffan Madd guda biyu: “فِي يَوْمٍ” ko “قَالُوا وَهُمْ” — a nan ba a yin Idgham domin kada Madd ya ɓace!',
        ],
      },
      {
        heading: '2. Al-Mutajanisayn (Mafita Ɗaya, Siffofi Daban)',
        bullets: [
          {
            title: 'تْ + د / دْ + ت / تْ + ط',
            arabic: 'قَد تَّبَيَّنَ · أُجِيبَت دَّعْوَتُكُمَا · وَدَّت طَّائِفَةٌ',
            explanation: 'Ana shigar da na farko cikin na biyu gaba ɗaya (Idgham Kamil).',
          },
          {
            title: 'طْ + ت (Shigarwa Mara Cika — Idgham Naqis)',
            arabic: 'أَحَطتُ · بَسَطتَ · فَرَّطتُمْ',
            explanation:
              'Saboda (ط) ya fi (ت) kauri, ana riƙe kaurin (ط) sannan a furta (ت) ba tare da Qalqalah a (ط) ba!',
          },
          {
            title: 'ذْ + ظ / ثْ + ذ / بْ + م (اِرْكَب مَّعَنَا)',
            arabic: 'إِذ ظَّلَمُوا · يَلْهَث ذَّٰلِكَ · ارْكَب مَّعَنَا',
            explanation:
              'Ana shigar da Dhal cikin Zha’, Tha’ cikin Dhal, da Ba’ cikin Mim (a Hud: 42).',
          },
        ],
        paragraphs: [],
      },
      {
        heading: '3. Al-Mutaqaribayn (Mafita da Siffofi Masu Kusa)',
        paragraphs: [
          'Misalansu a ruwayar Hafs: (1) Lam cikin Ra’: “قُل رَّبِّ” da “بَل رَّفَعَهُ اللَّهُ” (banda “بَلْ رَانَ” saboda Saktah!). (2) Qaf cikin Kaf: “أَلَمْ نَخْلُقكُّم” (Surah Al-Mursalat: 20) inda Qaf ke shiga cikin Kaf.',
        ],
      },
    ],
    practicalTakeaways: [
      'A Mushafin Madina idan harafi na farko ba shi da sukun kuma na gaba yana da shaddah, hakan alama ce ta Idgham Kamil.',
      'A “أَحَطتُ” ka kula kada ka yi Qalqalah a (ط) ko ka mayar da shi (ت) tsantsa; furta shi da kauri sannan ka fito da (ت).',
    ],
  },
  {
    id: 'tajweedi-12',
    number: 12,
    hausaTitle: 'Hukunce-Hukuncen Ja: Madd Tabi’i da Karinsa (Haraka 2)',
    englishSubtitle: 'Natural Elongation (Madd Tabi’i) & Its 2-Count Branches',
    summary:
      'Ma’anar Madd, haruffansa uku, ma’aunin haraka biyu, da rabe-raben Madd na asali: Madd Tabi’i, Madd Badal, Madd Iwad, Madd Silah Sughra, da Madd Tamkin.',
    mainDalili: {
      arabic: 'ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ',
      source: 'Surah Al-Baqarah (2:2)',
      hausaTranslation:
        '“Wancan ne Littafi babu shakka a cikinsa, shiriya ce ga masu taƙawa.”',
    },
    sections: [
      {
        heading: '1. Ma’anar Madd da Haruffansa Uku',
        paragraphs: [
          'Madd shi ne tsawaita sautin harafin Madd ko na Lin fiye da haraka ɗaya. Haruffan Madd uku ne an haɗa su a kalmar (نُوحِيهَا): Alif mai sukuni bayan Fathah, Wawu mai sukuni bayan Dammah, da Ya’ mai sukuni bayan Kasrah.',
          'Madd Tabi’i (Na Asali) shi ne wanda babu Hamzah ko Sukuni a bayansa ko gabansa. Ana jan sa haraka BIYU kacal (daidai da buɗewa ko lankwasa yatsa a hankali). Rage shi haramun ne domin yana iya canza ma’ana (kamar “قَالَا” ya koma “قَالَ”), ƙara masa tsayi ba dalili kuma kuskure ne.',
        ],
      },
      {
        heading: '2. Rabe-Raben Madd Masu Haraka Biyu (2 Counts)',
        bullets: [
          {
            title: '1. Madd al-Badal (Hamzah Ta Gabaci Harafin Madd)',
            arabic: 'آمَنُوا · إِيمَانًا · أُوتُوا',
            explanation:
              'A ruwayar Hafs an Asim, ana jan sa haraka biyu kamar Madd Tabi’i.',
          },
          {
            title: '2. Madd al-Iwad (Tsayawa Kan Tanwinin Fathah)',
            arabic: 'عَلِيمًا حَكِيمًا ← عَلِيمًا حَكِيمَا',
            explanation:
              'Idan aka tsaya a kalmar da ke ƙarewa da Tanwinin Fathah (ـًا), sai a canza Tanwinin zuwa Alif a ja haraka biyu (banda Ta’ Marbutah kamar رَحْمَةً inda take komawa هْ!).',
          },
          {
            title: '3. Madd as-Silah as-Sughra (Ha’ ta Wakilin Suna)',
            arabic: 'إِنَّهُ كَانَ · بِهِ بَصِيرًا',
            explanation:
              'Idan Ha’ ta namiji (هـ) ta shiga tsakanin haruffa biyu masu wasali (ba Hamzah a gabanta ba) a ci gaban karatu, ana jan ta haraka biyu.',
          },
          {
            title: '4. Madd at-Tamkin',
            arabic: 'حُيِّيتُمْ · فِي يَوْمَيْنِ',
            explanation:
              'Idan Ya’ biyu suka haɗu (ɗaya mai shaddah da kasrah, ɗaya ta madd) ko Wawu biyu, ana tabbatar da haraka biyu don kar a haɗiye ɗaya.',
          },
        ],
        paragraphs: [],
      },
    ],
    practicalTakeaways: [
      'Ka raba tsakanin “مَالِكِ” (haraka 2) da “مَلِكِ” (haraka 1) — haraka ɗaya tana canza ma’ana!',
      'A ƙarshen ayoyin da ke ƙarewa da “عَلِيمًا” ko “حَكِيمًا”, ka tsaya da Alif haraka biyu (Alimaa / Hakimaa) ba da “n” ba.',
    ],
  },
  {
    id: 'tajweedi-13',
    number: 13,
    hausaTitle: 'Madd Saboda Hamzah da Sukuni (Haraka 4, 5, da 6)',
    englishSubtitle: 'Secondary Elongations: Muttasil, Munfasil, Arid & Madd Lazim',
    summary:
      'Cikakken sharhin Madd Far’i: Madd Wajib Muttasil, Madd Ja’iz Munfasil, Madd Arid lis-Sukun, Madd Lin, da nau’o’in Madd Lazim guda huɗu tare da haruffan farkon Surori.',
    mainDalili: {
      arabic: 'وَلَا الضَّالِّينَ · الم · ق · إِذَا جَاءَ نَصْرُ اللَّهِ',
      source: 'Misalai daga Surorin Alƙur’ani',
      hausaTranslation:
        'Aunawa tsakanin haraka 4, 5, da 6 gwargwadon dalilin Hamzah ko Sukuni.',
    },
    sections: [
      {
        heading: '1. Madd Saboda Hamzah (Muttasil & Munfasil)',
        bullets: [
          {
            title: 'Madd Wajib Muttasil (A Kalma Ɗaya — Haraka 4 ko 5)',
            arabic: 'السَّمَاءِ · جَاءَ · سِيئَتْ · قُرُوءٍ',
            explanation:
              'Idan harafin Madd da Hamzah suka haɗu a KALMA ƊAYA, wajibi ne a ja shi haraka 4 ko 5 (har 6 idan an tsaya a ƙarshensa).',
          },
          {
            title: 'Madd Ja’iz Munfasil (A Kalmomi Biyu — Haraka 4 ko 5)',
            arabic: 'يَا أَيُّهَا · إِنَّا أَعْطَيْنَاكَ · قُوا أَنفُسَكُمْ',
            explanation:
              'Idan harafin Madd yana ƙarshen kalma, Hamzah tana farkon kalma ta gaba. A karatun Hafs (Tariq ash-Shatibiyyah) ana jan sa haraka 4 ko 5 a daidaita.',
          },
        ],
        paragraphs: [],
      },
      {
        heading: '2. Madd Saboda Sukuni (Arid lis-Sukun & Madd Lazim)',
        bullets: [
          {
            title: 'Madd Arid lis-Sukun & Madd Lin (2, 4, ko 6)',
            arabic: 'الْعَالَمِينَ · الرَّحِيمِ · خَوْفٍ · قُرَيْشٍ',
            explanation:
              'Idan ka tsaya a kan harafin ƙarshen aya kuma harafin Madd ko Lin (وْ يْ bayan Fathah) ya zo gabansa, za ka iya jan sa haraka 2, 4, ko 6 (4 ya fi shahara kuma a daidaita a duk karatun).',
          },
          {
            title: 'Madd Lazim Kalimi Muthaqqal & Mukhaffaf (Haraka 6 Wajibi)',
            arabic: 'الضَّالِّينَ · الطَّامَّةُ · آلْآنَ',
            explanation:
              'Idan sukuni na asali ko shaddah ya zo bayan harafin Madd a cikin kalma (kamar الضَّالِّينَ), wajibi ne a ja haraka 6 cikkaku sannan a sauka kan shaddah.',
          },
          {
            title: 'Madd Lazim Harfi (Haruffan Farkon Surori — كَمْ عَسَلْ نَقَصَ)',
            arabic: 'الم · المص · يس · طس · حم · ق · ن',
            explanation:
              'Haruffan farkon Surori 14 suna rabe zuwa: (1) Alif (ا) — ba shi da Madd; (2) ح ي ط هـ ر — haraka 2 kawai; (3) س ن ق ص ع ل ك م (نَقَصَ عَسَلُكُمْ) — haraka 6 wajibi (banda ع a Maryam da Shura da ke ɗaukar 4 ko 6).',
          },
        ],
        paragraphs: [],
      },
    ],
    practicalTakeaways: [
      'A Suratul Fatiha “وَلَا الضَّالِّينَ”, ka ja “ضَا” haraka 6 cikkaku kafin ka matsa “لِّيـ” mai shaddah.',
      'Kiyaye daidaiton tsawon Madd Arid (misali haraka 4) a dukkan ƙarshen ayoyi.',
    ],
  },
  {
    id: 'tajweedi-14',
    number: 14,
    hausaTitle: 'Tsayawa da Farawa (Al-Waqf wal-Ibtida’), Saktah da Kuskuren Fatiha',
    englishSubtitle: 'Stopping, Starting, Saktah & Avoiding Mistakes in Al-Fatihah',
    summary:
      'Alamomin tsayawa a Mushafi (م، لا، ج، صلى، قلى، ∴), nau’o’in tsayawa, Hamzatul Wasl, wuraren Saktah a Hafs, da muhimman gyare-gyare a karatun Suratul Fatiha.',
    mainDalili: {
      arabic:
        'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
      source: 'Surah Al-Fatihah (1:6–7)',
      hausaTranslation:
        '“Ka shiryar da mu tafarki madaidaici. Tafarkin waɗanda Ka yi ni’ima a kansu, ba na waɗanda aka yi fushi da su ba, kuma ba na ɓatattu ba.”',
    },
    sections: [
      {
        heading: '1. Alamomin Tsayawa a Mushafin Madina (Waqf)',
        bullets: [
          {
            title: 'مـ (Waqf Lazim) & لا (Mamnu’ — Kada Ka Tsaya)',
            explanation:
              'مـ: dole ka tsaya domin ci gaba yana haɗa ma’anar da ba ta dace ba. لا: kada ka tsaya a nan (idan ka tsaya saboda numfashi, koma kalma ɗaya ko biyu baya ka haɗa).',
          },
          {
            title: 'قلى (Tsayawa Ta Fi) vs صلى (Haɗawa Ta Fi) vs ج (Duka Biyu Daidai)',
            explanation:
              'قلى: tsayawa ta fi kyau. صلى: ci gaba ya fi kyau. ج: za a iya tsayawa ko a wuce. ∴ ... ∴ (Mu’anaqah): idan ka tsaya a ɗaya, kada ka tsaya a na biyun.',
          },
        ],
        paragraphs: [],
      },
      {
        heading: '2. Wuraren Saktah (Tsayawa Na Ɗan Lokaci Ba Tare da Numfashi Ba)',
        paragraphs: [
          'A karatun Hafs an Asim, akwai wurare huɗu wajibai na Saktah (dakatawa haraka biyu ba tare da ɗaukar numfashi ba): (1) Suratul Kahf aya 1–2: “عِوَجَا ۜ قَيِّمًا”; (2) Surah Yasin aya 52: “مِن مَّرْقَدِنَا ۜ هَٰذَا”; (3) Suratul Qiyamah aya 27: “وَقِيلَ مَنْ ۜ رَاقٍ”; (4) Suratul Mutaffifin aya 14: “كَلَّا ۖ بَلْ ۜ رَانَ”.',
        ],
      },
      {
        heading: '3. Kuskuren da Aka Fi Yi a Suratul Fatiha (A Kiyaye!)',
        bullets: [
          {
            title: 'Kiyaye Shaddah 14 a Fatiha',
            explanation:
              'Shaddah tana wakiltar haruffa biyu; barin shaddah a “إِيَّاكَ” yana nufin “hasken rana” maimakon “Kai kaɗai”! A nuna shaddar “الرَّحْمَٰنِ، الرَّحِيمِ، الدِّينِ، إِيَّاكَ، الصِّرَاطَ، الضَّالِّينَ”.',
          },
          {
            title: 'Bambance “أَنْعَمْتَ” da “الْمَغْضُوبِ” da “الضَّالِّينَ”',
            explanation:
              'Karanta “أَنْعَمْتَ” da Fathah a kan (تَ), ba “تُ” ba; ka fito da Ghayn (غ) a “غَيْرِ” da “الْمَغْضُوبِ” kada ta koma (ق) ko (خ); ka karanta “الضَّالِّينَ” da (ض) mai cika baki ba (د) ko (ظ) ba, sannan ka ja “ضَا” haraka 6 kafin shaddar Lam.',
          },
        ],
        paragraphs: [],
      },
    ],
    practicalTakeaways: [
      'A kowace Sallah muna karanta Fatiha; gyara kuskuren Fatiha yana gyara Sallarmu gaba ɗaya!',
      'Idan numfashi ya ƙare a tsakiyar aya, tsaya kan kalma mai kyau sannan ka koma baya da kalma ɗaya ko biyu ka haɗa ma’anar.',
    ],
  },
];
