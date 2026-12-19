export interface HayatukaQA {
  num: string;
  questionAr: string;
  answerAr: string;
  questionHa: string;
  answerHa: string;
}

export interface HayatukaReflection {
  heading: string;
  question: string;
}

export interface HayatukaSection {
  id: string;
  orderLabel: string;
  title: string;
  arabicTitle: string;
  arabicTitleTranslation: string;
  bismillah?: string;
  arabicParagraphs?: string[];
  qaItems?: HayatukaQA[];
  evidenceAr?: string[];
  reflectionAr?: HayatukaReflection;
  hausaParagraphs?: string[];
  evidenceHa?: string[];
  reflectionHa?: HayatukaReflection;
  hausaExplanation: string;
}

export const HAYATUKA_SECTIONS: HayatukaSection[] = [
  {
    id: 'muqaddima',
    orderLabel: '00',
    title: 'Muƙaddima',
    arabicTitle: 'مُقَدِّمَةُ الْكِتَابِ',
    arabicTitleTranslation: 'Gabatarwar Littafi',
    bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    arabicParagraphs: [
      'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى نَبِيِّنَا مُحَمَّدٍ، وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ.',
      'أَمَّا بَعْدُ:',
      'يَا غُلَامُ، هَذَا كِتَابٌ صَغِيرٌ، جَمَعْتُ لَكَ فِيهِ جُمْلَةً مِنَ الْآدَابِ وَالْأَخْلَاقِ الْإِسْلَامِيَّةِ، لِتَتَعَلَّمَ دِينَكَ، وَتَحْسُنَ أَخْلَاقُكَ، وَتَكُونَ عَبْدًا صَالِحًا لِلَّهِ.',
      'سَتَتَعَلَّمُ فِيهِ مَحَبَّةَ اللَّهِ وَرَسُولِهِ، وَبِرَّ وَالِدَيْكَ، وَحُسْنَ مُعَامَلَةِ النَّاسِ، وَالصَّبْرَ، وَالتَّوَكُّلَ عَلَى اللَّهِ، وَشُكْرَهُ عَلَى نِعَمِهِ.',
      'فَاحْرِصْ عَلَى قِرَاءَتِهِ، وَالْعَمَلِ بِمَا تَتَعَلَّمُهُ فِيهِ.',
      'نَسْأَلُ اللَّهَ أَنْ يَنْفَعَكَ بِهَذَا الْكِتَابِ، وَأَنْ يَرْزُقَكَ الْعِلْمَ النَّافِعَ، وَالْعَمَلَ الصَّالِحَ، وَالْأَخْلَاقَ الْحَسَنَةَ. آمِينَ.',
      'الْمُؤَلِّفُ: صَادِقُ عُثْمَانَ مُحَمَّدٍ',
    ],
    hausaParagraphs: [
      'Da sunan Allah, Mai rahama, Mai jin ƙai.',
      'Godiya ta tabbata ga Allah Ubangijin talikai. Tsira da aminci su tabbata ga Annabinmu Muhammadu, da iyalansa da sahabbansa baki ɗaya.',
      'Bayan haka:',
      'Ya yaro (saurayi), wannan ƙaramin littafi ne da na tattara maka a cikinsa jimlar ɗabi’u da kyawawan halayen Musulunci, domin ka koyi addininka, halayenka su kyautatu, kuma ka zama bawa na gari a wajen Allah.',
      'Za ka koya a cikinsa son Allah da Manzonsa, da biyayya ga iyayenka, da kyautata mu’amala da mutane, da haƙuri, da dogaro ga Allah, da gode masa a kan ni’imominsa.',
      'Don haka ka ƙwadaitu wajen karanta shi da yin aiki da abin da ka koya a cikinsa.',
      'Muna roƙon Allah Ya amfanar da kai da wannan littafi, Ya kuma azurta ka da ilimi mai amfani, da aiki na gari, da kyawawan halaye. Amin.',
      'Marubuci: Sadiq Usman Muhammad',
    ],
    hausaExplanation:
      'Wannan muƙaddima tana buɗe mana ƙofar littafin Hayatuka Ya Ghulam (Rayuwarka Ya Yaro). Mawallafin ya fara da Bismillah, godiya ga Allah da salati ga Annabi (SAW) kamar yadda yake sunnar malamai wajen fara rubutu. Daga nan sai ya bayyana manufar littafin: tarbiyyantar da matashi da ɗalibin ilimi a kan kyawawan halaye, son Allah da Manzonsa, biyayya ga iyaye, haƙuri, tawakkali da godiya ga ni’imar Allah. Babban darasin muƙaddimar shi ne cewa ilimi ba kawai na karantawa ba ne, a’a an nemi shi ne domin a yi aiki da shi a rayuwa ta yau da kullum.',
  },
  {
    id: 'chapter-1',
    orderLabel: '01',
    title: 'Son Allah da Manzonsa',
    arabicTitle: 'مَحَبَّةُ اللَّهِ وَرَسُولِهِ',
    arabicTitleTranslation: 'Son Allah da Manzonsa',
    qaItems: [
      {
        num: '١',
        questionAr: 'س: مَنْ أَحَقُّ بِالْمَحَبَّةِ؟',
        answerAr: 'ج: اللَّهُ تَعَالَى، فَهُوَ أَحَقُّ مَنْ يُحَبُّ، وَأَعْظَمُهُمْ حَقًّا فِي ذَلِكَ.',
        questionHa: 'T: Wane ne ya fi cancanta da so?',
        answerHa: 'A: Allah Maɗaukaki, domin Shi ne wanda ya fi cancanta a so, kuma mafi girman haƙƙi a cikin hakan.',
      },
      {
        num: '٢',
        questionAr: 'س: كَيْفَ تُظْهِرُ مَحَبَّتَكَ لِلَّهِ؟',
        answerAr: 'ج: بِعِبَادَتِهِ وَطَاعَتِهِ وَامْتِثَالِ أَوَامِرِهِ.',
        questionHa: 'T: Ta yaya za ka nuna sonka ga Allah?',
        answerHa: 'A: Ta hanyar bauta masa, da yi masa ɗa’a, da bin umarninsa.',
      },
      {
        num: '٣',
        questionAr: 'س: كَيْفَ تُظْهِرُ مَحَبَّتَكَ لِرَسُولِ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ؟',
        answerAr: 'ج: بِاتِّبَاعِ سُنَّتِهِ وَطَاعَتِهِ وَالِاقْتِدَاءِ بِهِ.',
        questionHa: 'T: Ta yaya za ka nuna sonka ga Manzon Allah (ﷺ)?',
        answerHa: 'A: Ta hanyar bin Sunnarsa, da yi masa ɗa’a, da koyi da shi.',
      },
      {
        num: '٤',
        questionAr: 'س: مَاذَا قَالَ اللَّهُ تَعَالَى عَنْ مَحَبَّتِهِ؟',
        answerAr: 'ج: قَالَ اللَّهُ تَعَالَى:',
        questionHa: 'T: Me Allah Maɗaukaki Ya ce game da sonsa?',
        answerHa: 'A: Allah Maɗaukaki Ya ce:',
      },
    ],
    evidenceAr: [
      '﴿قُلْ إِنْ كُنْتُمْ تُحِبُّونَ اللَّهَ فَاتَّبِعُونِي يُحْبِبْكُمُ اللَّهُ وَيَغْفِرْ لَكُمْ ذُنُوبَكُمْ وَاللَّهُ غَفُورٌ رَحِيمٌ﴾ [آلِ عِمْرَانَ: ٣١].',
      'وَقَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى أَكُونَ أَحَبَّ إِلَيْهِ مِنْ وَالِدِهِ وَوَلَدِهِ وَالنَّاسِ أَجْمَعِينَ». مُتَّفَقٌ عَلَيْهِ.',
    ],
    evidenceHa: [
      '“Ka ce (ya Muhammad): Idan kun kasance kuna son Allah, to ku bi ni; Allah Ya so ku kuma Ya gafarta muku zunubanku. Kuma Allah Mai gafara ne, Mai jin ƙai.” [Suratul Ali Imrana: 31].',
      'Kuma Manzon Allah (ﷺ) ya ce: “Ɗayanku ba zai cika imani ba har sai na kasance mafi soyuwa a gare shi fiye da mahaifinsa, da ɗansa, da mutane baki ɗaya.” [Bukhari da Muslim sun ruwaito].',
    ],
    reflectionAr: {
      heading: 'يَا غُلَامُ، فَكِّرْ!',
      question:
        'السُّؤَالُ: كَيْفَ تَسْتَطِيعُ أَنْ تُظْهِرَ مَحَبَّتَكَ لِلَّهِ وَرَسُولِهِ فِي حَيَاتِكَ الْيَوْمِيَّةِ؟',
    },
    reflectionHa: {
      heading: 'Ya Yaro, Ka Yi Tunani!',
      question:
        'Tambaya: Ta yaya za ka iya nuna sonka ga Allah da Manzonsa a cikin rayuwarka ta yau da kullum?',
    },
    hausaExplanation:
      'Son Allah da Manzonsa (ﷺ) su ne ginshiƙin imani da tushen dukkan kyawawan ayyuka. Musulmi ba ya taƙaita so a baki kawai ba; gaskiyar son Allah tana bayyana ne ta hanyar ibada, bin dokokinsa da nisantar abin da ya hana. Haka ma son Annabi (ﷺ) ba ya tabbata sai an bi Sunnarsa aka yi koyi da halayensa da shiriyarsa. A cikin ayar Ali Imrana ta 31, Allah Ya sanya bin Annabi (ﷺ) a matsayin sharadin samun son Allah da gafarar zunubai. Saboda haka, kowane ɗalibin ilimi ya kamata ya riƙa auna son da yake wa Allah da Manzon Allah ta yawan biyayyarsa a sallah, gaskiya, girmama iyaye da kiyaye Sunnah.',
  },
  {
    id: 'chapter-2',
    orderLabel: '02',
    title: 'Biye wa Allah da Manzonsa',
    arabicTitle: 'طَاعَةُ اللَّهِ وَرَسُولِهِ',
    arabicTitleTranslation: 'Ɗa’a ga Allah da Manzonsa',
    qaItems: [
      {
        num: '١',
        questionAr: 'س: مَنْ يَجِبُ عَلَيْنَا أَنْ نُطِيعَ؟',
        answerAr: 'ج: يَجِبُ عَلَيْنَا أَنْ نُطِيعَ اللَّهَ وَرَسُولَهُ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ.',
        questionHa: 'T: Wane ne ya wajaba a kanmu mu yi masa ɗa’a?',
        answerHa: 'A: Ya wajaba a kanmu mu yi wa Allah da Manzonsa (ﷺ) ɗa’a.',
      },
      {
        num: '٢',
        questionAr: 'س: كَيْفَ نُطِيعُ اللَّهَ تَعَالَى؟',
        answerAr: 'ج: بِامْتِثَالِ أَوَامِرِهِ وَاجْتِنَابِ نَوَاهِيهِ.',
        questionHa: 'T: Ta yaya muke yi wa Allah Maɗaukaki ɗa’a?',
        answerHa: 'A: Ta hanyar bin umarninsa da nisantar abubuwan da ya hana.',
      },
      {
        num: '٣',
        questionAr: 'س: كَيْفَ نُطِيعُ رَسُولَ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ؟',
        answerAr: 'ج: بِاتِّبَاعِ سُنَّتِهِ وَالْعَمَلِ بِهَدْيِهِ.',
        questionHa: 'T: Ta yaya muke yi wa Manzon Allah (ﷺ) ɗa’a?',
        answerHa: 'A: Ta hanyar bin Sunnarsa da yin aiki da shiriyarsa.',
      },
      {
        num: '٤',
        questionAr: 'س: مَاذَا يَجِبُ عَلَيْنَا إِذَا أَمَرَنَا اللَّهُ وَرَسُولُهُ بِأَمْرٍ؟',
        answerAr: 'ج: يَجِبُ عَلَيْنَا السَّمْعُ وَالطَّاعَةُ.',
        questionHa: 'T: Me ya wajaba a kanmu idan Allah da Manzonsa suka umarce mu da wani abu?',
        answerHa: 'A: Ya wajaba a kanmu ji da ɗa’a (biyayya).',
      },
    ],
    evidenceAr: [
      'قَالَ اللَّهُ تَعَالَى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا أَطِيعُوا اللَّهَ وَأَطِيعُوا الرَّسُولَ﴾ [النِّسَاءِ: ٥٩].',
    ],
    evidenceHa: [
      'Allah Maɗaukaki Ya ce: “Ya ku waɗanda suka yi imani! Ku yi ɗa’a ga Allah, kuma ku yi ɗa’a ga Manzo.” [Suratun Nisa’i: 59].',
    ],
    reflectionAr: {
      heading: 'يَا غُلَامُ، فَكِّرْ!',
      question:
        'السُّؤَالُ: مَاذَا تَفْعَلُ إِذَا أَمَرَكَ وَالِدَاكَ بِأَمْرٍ يُوَافِقُ طَاعَةَ اللَّهِ؟',
    },
    reflectionHa: {
      heading: 'Ya Yaro, Ka Yi Tunani!',
      question:
        'Tambaya: Me za ka yi idan iyayenka suka umarce ka da wani abu da ya dace da ɗa’ar Allah?',
    },
    hausaExplanation:
      'Biyayya (ɗa’a) ga Allah da Manzonsa (ﷺ) ita ce alamar gaskiya ta son su. Allah ba Ya umartar bayinsa da wani abu sai abin da yake da alheri a gare su a duniya da lahira, kuma ba Ya hana wani abu sai abin da ke da cutarwa. Idan umarnin Allah ko na Annabi (ﷺ) ya zo wa mumini, ba ya neman uzuri ko musu; yana karɓa da “Sami’na wa aṭa’na” (mun ji kuma mun bi). Tambayar tunanin da ke ƙarshen babin tana koya mana dangantakar da ke tsakanin ɗa’ar iyaye da ɗa’ar Allah: idan iyaye suka umurci ɗa da aikin alheri, ya wajaba ya yi musu biyayya da gaggawa da ladabi.',
  },
  {
    id: 'chapter-3',
    orderLabel: '03',
    title: 'Biyayya ga Iyaye',
    arabicTitle: 'بِرُّ الْوَالِدَيْنِ وَالرَّحْمَةُ بِهِمَا',
    arabicTitleTranslation: 'Biyayya ga Iyaye da Jinƙai a Gare su',
    qaItems: [
      {
        num: '١',
        questionAr: 'س: مَنْ أَحَقُّ النَّاسِ بِحُسْنِ صَحَابَتِي؟',
        answerAr: 'ج: أُمِّي، ثُمَّ أُمِّي، ثُمَّ أُمِّي، ثُمَّ أَبِي.',
        questionHa: 'T: Wane ne ya fi kowa cancanta da kyautata zamantakewa a wajena?',
        answerHa: 'A: Mahaifiyata, sannan mahaifiyata, sannan mahaifiyata, sannan mahaifina.',
      },
      {
        num: '٢',
        questionAr: 'س: كَيْفَ أُحْسِنُ إِلَى وَالِدَيَّ؟',
        answerAr: 'ج: بِطَاعَتِهِمَا فِي الْمَعْرُوفِ، وَاحْتِرَامِهِمَا، وَخِدْمَتِهِمَا، وَالدُّعَاءِ لَهُمَا.',
        questionHa: 'T: Ta yaya zan kyautata wa iyayena?',
        answerHa: 'A: Ta hanyar yi musu ɗa’a a cikin alheri, da girmama su, da hidima a gare su, da yi musu addu’a.',
      },
      {
        num: '٣',
        questionAr: 'س: هَلْ يَجُوزُ لِي أَنْ أَرْفَعَ صَوْتِي عَلَى وَالِدَيَّ؟',
        answerAr: 'ج: لَا يَجُوزُ لِي أَنْ أُؤْذِيَهُمَا بِقَوْلٍ أَوْ فِعْلٍ.',
        questionHa: 'T: Shin ya halatta in ɗaga murya a kan iyayena?',
        answerHa: 'A: Bai halatta in cuce su ko in ɓata musu rai da magana ko aiki ba.',
      },
      {
        num: '٤',
        questionAr: 'س: مَاذَا أَفْعَلُ إِذَا كَبِرَ وَالِدَايَ؟',
        answerAr: 'ج: أَرْحَمُهُمَا، وَأَخْدُمُهُمَا، وَأُحْسِنُ إِلَيْهِمَا.',
        questionHa: 'T: Me zan yi idan iyayena suka tsufa?',
        answerHa: 'A: Zan ji tausayinsu, in yi musu hidima, kuma in kyautata musu.',
      },
    ],
    evidenceAr: [
      'قَالَ اللَّهُ تَعَالَى: ﴿وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا﴾ [الْإِسْرَاءِ: ٢٣].',
      'وَقَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «أُمُّكَ، ثُمَّ أُمُّكَ، ثُمَّ أُمُّكَ، ثُمَّ أَبُوكَ». مُتَّفَقٌ عَلَيْهِ.',
    ],
    evidenceHa: [
      'Allah Maɗaukaki Ya ce: “Kuma Ubangijinka Ya hukunta cewa kada ku bauta wa kowa sai Shi, kuma ga iyaye ku yi kyautatawa.” [Suratul Isra’i: 23].',
      'Kuma Manzon Allah (ﷺ) ya ce: “Mahaifiyarka, sannan mahaifiyarka, sannan mahaifiyarka, sannan mahaifinka.” [Bukhari da Muslim sun ruwaito].',
    ],
    reflectionAr: {
      heading: 'يَا غُلَامُ، فَكِّرْ!',
      question:
        'السُّؤَالُ: كَيْفَ تُدْخِلُ السُّرُورَ عَلَى قَلْبِ وَالِدَيْكَ كُلَّ يَوْمٍ؟',
    },
    reflectionHa: {
      heading: 'Ya Yaro, Ka Yi Tunani!',
      question:
        'Tambaya: Ta yaya za ka sanya farin ciki a zukatan iyayenka a kowace rana?',
    },
    hausaExplanation:
      'Kyautata wa iyaye yana daga cikin manyan ayyukan da Allah Ya haɗa su kusa da bautarsa shi kaɗai (Tauhidi). Saboda girman wahalar da uwa take sha wajen ɗaukar ciki, haihuwa, shayarwa da raino, Annabi (ﷺ) ya maimaita “mahaifiyarka” har sau uku kafin uba. Biyayya ga iyaye ta ƙunshi tausasa murya, girmama su, taimaka musu da aikin gida, da yawan yi musu addu’ar rahama (Rabbir-ḥamhumā kamā rabbayānī ṣaghīrā). Musamman lokacin da suka tsufa, suna buƙatar haƙuri da tausayi fiye da kowane lokaci. Kuma kada a manta: babu ɗa’a ga kowa idan ya umarci abin da yake saɓo ne ga Allah, amma ko a lokacin ma ana mu’amala da iyaye da ladabi da mutunci.',
  },
  {
    id: 'chapter-4',
    orderLabel: '04',
    title: 'Kiyaye Ibada',
    arabicTitle: 'الْمُحَافَظَةُ عَلَى الْعِبَادَةِ',
    arabicTitleTranslation: 'Kiyaye Ibada',
    qaItems: [
      {
        num: '١',
        questionAr: 'س: لِمَاذَا خَلَقَنَا اللَّهُ تَعَالَى؟',
        answerAr: 'ج: خَلَقَنَا لِنَعْبُدَهُ وَحْدَهُ لَا شَرِيكَ لَهُ.',
        questionHa: 'T: Me ya sa Allah Maɗaukaki Ya halicce mu?',
        answerHa: 'A: Ya halicce mu ne domin mu bauta masa Shi kaɗai, ba tare da abokin tarayya ba.',
      },
      {
        num: '٢',
        questionAr: 'س: مَا أَعْظَمُ الْعِبَادَاتِ بَعْدَ الشَّهَادَتَيْنِ؟',
        answerAr: 'ج: الصَّلَوَاتُ الْخَمْسُ.',
        questionHa: 'T: Wace ce mafi girman ibadu bayan kalmomin shahada guda biyu?',
        answerHa: 'A: Salloli biyar na farilla.',
      },
      {
        num: '٣',
        questionAr: 'س: هَلْ يَجُوزُ لِي تَرْكُ الصَّلَاةِ؟',
        answerAr: 'ج: لَا يَجُوزُ لِي تَرْكُهَا، بَلْ أُحَافِظُ عَلَيْهَا فِي أَوْقَاتِهَا.',
        questionHa: 'T: Shin ya halatta in bar sallah?',
        answerHa: 'A: Bai halatta in bar ta ba, sai dai in kiyaye ta a lokutanta.',
      },
      {
        num: '٤',
        questionAr: 'س: مَا بَعْضُ الْعِبَادَاتِ الَّتِي أَتَقَرَّبُ بِهَا إِلَى اللَّهِ؟',
        answerAr: 'ج: الصَّلَاةُ، وَالصِّيَامُ، وَالدُّعَاءُ، وَقِرَاءَةُ الْقُرْآنِ، وَالذِّكْرُ.',
        questionHa: 'T: Waɗanne ne wasu daga cikin ibadun da zan kusanci Allah da su?',
        answerHa: 'A: Sallah, da azumi, da addu’a, da karatun Alƙur’ani, da ambaton Allah (zikiri).',
      },
    ],
    evidenceAr: [
      'قَالَ اللَّهُ تَعَالَى: ﴿وَمَا خَلَقْتُ الْجِنَّ وَالْإِنْسَ إِلَّا لِيَعْبُدُونِ﴾ [الذَّارِيَاتِ: ٥٦].',
      'وَقَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ». مُتَّفَقٌ عَلَيْهِ.',
    ],
    evidenceHa: [
      'Allah Maɗaukaki Ya ce: “Ban halicci aljanu da mutane ba sai domin su bauta mini.” [Suratuz Zariyat: 56].',
      'Kuma Manzon Allah (ﷺ) ya ce: “Mafi soyuwar ayyuka a wajen Allah su ne waɗanda aka fi dawwama a kansu ko da kuwa kaɗan ne.” [Bukhari da Muslim sun ruwaito].',
    ],
    reflectionAr: {
      heading: 'يَا غُلَامُ، فَكِّرْ!',
      question:
        'السُّؤَالُ: مَا الْعِبَادَةُ الَّتِي تُحَافِظُ عَلَيْهَا كُلَّ يَوْمٍ، وَكَيْفَ تَزِيدُ مِنْهَا؟',
    },
    reflectionHa: {
      heading: 'Ya Yaro, Ka Yi Tunani!',
      question:
        'Tambaya: Wace ibada ce kake kiyaye ta a kowace rana, kuma ta yaya za ka ƙara kaimi a kanta?',
    },
    hausaExplanation:
      'Babbar hikimar halittar ɗan Adam da aljanu ita ce bauta wa Allah shi kaɗai (Tauhidi). Sallah ita ce ginshiƙin addini kuma mafi girman ibada bayan shahada, don haka bai kamata musulmi ya yi wasa da ita ko ya jinkirta ta ba. Bayan farillai, bawa yana ƙara kusantar Allah ta hanyar azumi, addu’a, karatun Alƙur’ani da azkar na safe da yamma. Hadisin Annabi (ﷺ) ya koya mana babbar ƙa’ida: aikin alheri mai ɗorewa ko da kaɗan ne (kamar shafukan Alƙur’ani guda biyu ko zikiri kaɗan kowace rana) ya fi soyuwa a wajen Allah fiye da aiki mai yawa da za a bari bayan ’yan kwanaki.',
  },
  {
    id: 'chapter-5',
    orderLabel: '05',
    title: 'Kyautata Mu’amala',
    arabicTitle: 'حُسْنُ مُعَامَلَةِ النَّاسِ',
    arabicTitleTranslation: 'Kyautata Mu’amala da Mutane',
    qaItems: [
      {
        num: '١',
        questionAr: 'س: كَيْفَ يُعَامِلُ الْمُسْلِمُ النَّاسَ؟',
        answerAr: 'ج: يُعَامِلُهُمْ بِاللُّطْفِ وَالِاحْتِرَامِ وَالْأَخْلَاقِ الْحَسَنَةِ.',
        questionHa: 'T: Ta yaya Musulmi yake mu’amala da mutane?',
        answerHa: 'A: Yana mu’amala da su da tausasawa, da girmamawa, da kyawawan halaye.',
      },
      {
        num: '٢',
        questionAr: 'س: مَاذَا أَقُولُ عِنْدَمَا أَلْقَى إِخْوَانِي؟',
        answerAr: 'ج: أُفْشِي السَّلَامَ، وَأَتَبَسَّمُ فِي وُجُوهِهِمْ، وَأُكَلِّمُهُمْ بِطِيبِ الْكَلَامِ.',
        questionHa: 'T: Me zan ce idan na haɗu da ’yan’uwana?',
        answerHa: 'A: Zan yaɗa sallama, in yi murmushi a fuskokinsu, kuma in yi musu magana mai daɗi.',
      },
      {
        num: '٣',
        questionAr: 'س: هَلْ يَجُوزُ لِي أَنْ أُؤْذِيَ جِيرَانِي أَوْ زُمَلَائِي؟',
        answerAr: 'ج: لَا يَجُوزُ لِي أَنْ أُؤْذِيَ أَحَدًا بِلِسَانِي أَوْ يَدِي.',
        questionHa: 'T: Shin ya halatta in cuci maƙwabtana ko abokan karatuna?',
        answerHa: 'A: Bai halatta in cuci kowa da harshena ko da hannuna ba.',
      },
      {
        num: '٤',
        questionAr: 'س: مَا ثَمَرَةُ حُسْنِ الْخُلُقِ؟',
        answerAr: 'ج: مَحَبَّةُ اللَّهِ، وَمَحَبَّةُ النَّاسِ، وَثِقَلُ الْمِيزَانِ يَوْمَ الْقِيَامَةِ.',
        questionHa: 'T: Mene ne amfanin kyawawan halaye?',
        answerHa: 'A: Samun son Allah, da soyayyar mutane, da nauyin mizani a ranar Alƙiyama.',
      },
    ],
    evidenceAr: [
      'قَالَ اللَّهُ تَعَالَى: ﴿وَقُولُوا لِلنَّاسِ حُسْنًا﴾ [الْبَقَرَةِ: ٨٣].',
      'وَقَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ». رَوَاهُ التِّرْمِذِيُّ.',
    ],
    evidenceHa: [
      'Allah Maɗaukaki Ya ce: “Kuma ku faɗi kyakkyawar magana ga mutane.” [Suratul Baƙara: 83].',
      'Kuma Manzon Allah (ﷺ) ya ce: “Ka ji tsoron Allah a duk inda kake, kuma ka bi mummunan aiki da kyakkyawa sai ya shafe shi, kuma ka yi mu’amala da mutane da kyawawan halaye.” [Tirmizi ya ruwaito].',
    ],
    reflectionAr: {
      heading: 'يَا غُلَامُ، فَكِّرْ!',
      question:
        'السُّؤَالُ: مَا الْكَلِمَةُ الطَّيِّبَةُ أَوِ الْمُسَاعَدَةُ الَّتِي تُقَدِّمُهَا لِغَيْرِكَ الْيَوْمَ؟',
    },
    reflectionHa: {
      heading: 'Ya Yaro, Ka Yi Tunani!',
      question:
        'Tambaya: Wace magana ce mai daɗi ko taimako da za ka yi wa wani a yau?',
    },
    hausaExplanation:
      'Addinin Musulunci addini ne na kyawawan halaye da zamantakewa mai tsafta. Musulmi na gari ba ya cutar da maƙwabtansa, ba ya zagin mutane, kuma ba ya wulaƙanta ƙanana ko tsofaffi. Yaɗa sallama, sakin fuska, tausasawa wajen magana da taimakon mai buƙata suna jawo soyayyar Allah da amincin al’umma. Saboda haka, ka kiyaye harshenka daga ɓatanci da gulma, ka zama mai haɗa kai da yafiya ga ’yan’uwanka.',
  },
  {
    id: 'chapter-6',
    orderLabel: '06',
    title: 'Haƙuri da Juriya',
    arabicTitle: 'الصَّبْرُ وَالْحِلْمُ',
    arabicTitleTranslation: 'Haƙuri da Juriya',
    qaItems: [
      {
        num: '١',
        questionAr: 'س: مَا هُوَ الصَّبْرُ؟',
        answerAr: 'ج: حَبْسُ النَّفْسِ عَلَى طَاعَةِ اللَّهِ، وَعَنْ مَعْصِيَتِهِ، وَعَلَى أَقْدَارِهِ الْمُؤْلِمَةِ.',
        questionHa: 'T: Mene ne haƙuri?',
        answerHa: 'A: Kame kai a kan ɗa’ar Allah, da barin saɓonsa, da juriya a kan ƙaddarorinsa masu zafi.',
      },
      {
        num: '٢',
        questionAr: 'س: مَاذَا يَفْعَلُ الْمُؤْمِنُ إِذَا أَصَابَتْهُ مُصِيبَةٌ؟',
        answerAr: 'ج: يَصْبِرُ وَيَقُولُ: إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ.',
        questionHa: 'T: Me mumini yake yi idan masifa ta same shi?',
        answerHa: 'A: Yana yin haƙuri ya ce: “Innā lillāhi wa innā ilayhi rāji’ūn” (Daga Allah muke kuma zuwa gare Shi za mu koma).',
      },
      {
        num: '٣',
        questionAr: 'س: كَيْفَ أَتَصَرَّفُ عِنْدَ الْغَضَبِ؟',
        answerAr: 'ج: أَكْظِمُ غَيْظِي، وَأَتَعَوَّذُ بِاللَّهِ مِنَ الشَّيْطَانِ، وَأَتَجَنَّبُ الْإِسَاءَةَ.',
        questionHa: 'T: Yaya zan yi idan na yi fushi?',
        answerHa: 'A: Zan haɗiye fushina, in nemi tsarin Allah daga Shaiɗan, kuma in guji yin mugun aiki.',
      },
      {
        num: '٤',
        questionAr: 'س: مَا جَزَاءُ الصَّابِرِينَ؟',
        answerAr: 'ج: مَعِيَّةُ اللَّهِ وَمَحَبَّتُهُ وَالْأَجْرُ الْعَظِيمُ فِي الْجَنَّةِ.',
        questionHa: 'T: Mene ne sakamakon masu haƙuri?',
        answerHa: 'A: Kasancewar Allah tare da su, da sonsa, da lada mai girma a cikin Aljanna.',
      },
    ],
    evidenceAr: [
      'قَالَ اللَّهُ تَعَالَى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ﴾ [الْبَقَرَةِ: ١٥٣].',
      'وَقَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ، وَلَيْسَ ذَاكَ لِأَحَدٍ إِلَّا لِلْمُؤْمِنِ، إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ». رَوَاهُ مُسْلِمٌ.',
    ],
    evidenceHa: [
      'Allah Maɗaukaki Ya ce: “Ya ku waɗanda suka yi imani! Ku nemi taimako da haƙuri da sallah. Lallai Allah yana tare da masu haƙuri.” [Suratul Baƙara: 153].',
      'Kuma Manzon Allah (ﷺ) ya ce: “Abin mamaki ne ga al’amarin mumini! Lallai dukkan al’amarinsa alheri ne, kuma hakan ba ya samuwa ga kowa sai mumini: idan farin ciki ya same shi sai ya gode wa Allah, sai ya zama alheri gare shi; idan kuma tsanani ya same shi sai ya yi haƙuri, sai ya zama alheri gare shi.” [Muslim ya ruwaito].',
    ],
    reflectionAr: {
      heading: 'يَا غُلَامُ، فَكِّرْ!',
      question:
        'السُّؤَالُ: كَيْفَ تَضْبِطُ نَفْسَكَ إِذَا أَغْضَبَكَ أَحَدُ أَصْدِقَائِكَ؟',
    },
    reflectionHa: {
      heading: 'Ya Yaro, Ka Yi Tunani!',
      question:
        'Tambaya: Ta yaya za ka mallaki zuciyarka idan wani abokinka ya fusata ka?',
    },
    hausaExplanation:
      'Haƙuri yana da fuskoki uku: haƙuri a kan yin ibada (kamar sallah da azumi da neman ilimi), haƙuri a kan barin zunubai, da haƙuri a kan jarrabawar rayuwa kamar rashin lafiya ko rashi ko cutarwar mutane. Hakika rayuwa ba ta tafiya a kan jin daɗi kullum; sai an haɗa da juriya da danne fushi. Duk wanda ya koya wa kansa haƙuri tun yana ƙarami, zai girma da natsuwa, hikima da kusanci ga Allah.',
  },
  {
    id: 'chapter-7',
    orderLabel: '07',
    title: 'Dogaro ga Allah',
    arabicTitle: 'التَّوَكُّلُ عَلَى اللَّهِ',
    arabicTitleTranslation: 'Dogaro ga Allah',
    qaItems: [
      {
        num: '١',
        questionAr: 'س: مَا مَعْنَى التَّوَكُّلِ عَلَى اللَّهِ؟',
        answerAr: 'ج: صِدْقُ اعْتِمَادِ الْقَلْبِ عَلَى اللَّهِ تَعَالَى مَعَ الْأَخْذِ بِالْأَسْبَابِ.',
        questionHa: 'T: Mene ne ma’anar dogaro ga Allah (Tawakkali)?',
        answerHa: 'A: Gaskiyar dogaron zuciya ga Allah Maɗaukaki tare da yin sababi (ƙoƙari).',
      },
      {
        num: '٢',
        questionAr: 'س: هَلْ يَتْرُكُ الْمُتَوَكِّلُ الْعَمَلَ وَالسَّعْيَ؟',
        answerAr: 'ج: لَا، بَلْ يَجْتَهِدُ فِي دُرُوسِهِ وَعَمَلِهِ ثُمَّ يَتَوَكَّلُ عَلَى اللَّهِ.',
        questionHa: 'T: Shin mai tawakkali yana barin aiki da nema?',
        answerHa: 'A: A’a, yana ƙoƙari a karatunsa da aikinsa sannan ya dogara ga Allah.',
      },
      {
        num: '٣',
        questionAr: 'س: مَاذَا أَقُولُ عِنْدَ الْخُرُوجِ مِنَ الْبَيْتِ؟',
        answerAr: 'ج: بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.',
        questionHa: 'T: Me zan ce idan ina fita daga gida?',
        answerHa: 'A: “Bismillāh, tawakkaltu ‘alallāh, wa lā ḥawla wa lā quwwata illā billāh.”',
      },
      {
        num: '٤',
        questionAr: 'س: مَا فَائِدَةُ التَّوَكُّلِ عَلَى اللَّهِ؟',
        answerAr: 'ج: يَكْفِي اللَّهُ الْعَبْدَ وَيَحْفَظُهُ وَيَرْزُقُهُ الطُّمَأْنِينَةَ.',
        questionHa: 'T: Mene ne amfanin dogaro ga Allah?',
        answerHa: 'A: Allah Yana isar wa bawa, Ya kare shi, kuma Ya ba shi natsuwar zuciya.',
      },
    ],
    evidenceAr: [
      'قَالَ اللَّهُ تَعَالَى: ﴿وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ﴾ [الطَّلَاقِ: ٣].',
      'وَقَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «لَوْ أَنَّكُمْ تَتَوَكَّلُونَ عَلَى اللَّهِ حَقَّ تَوَكُّلِهِ لَرَزَقَكُمْ كَمَا يَرْزُقُ الطَّيْرَ، تَغْدُو خِمَاصًا وَتَرُوحُ بِطَانًا». رَوَاهُ التِّرْمِذِيُّ.',
    ],
    evidenceHa: [
      'Allah Maɗaukaki Ya ce: “Kuma duk wanda ya dogara ga Allah, to Shi ne mai isar masa.” [Suratuṭ Ṭalaƙ: 3].',
      'Kuma Manzon Allah (ﷺ) ya ce: “Da kun kasance kuna dogara ga Allah haƙiƙanin dogaro, da Ya azurta ku kamar yadda Yake azurta tsuntsaye; suna fita da safe da yunwa, su dawo da yamma a ƙoshe.” [Tirmizi ya ruwaito].',
    ],
    reflectionAr: {
      heading: 'يَا غُلَامُ، فَكِّرْ!',
      question:
        'السُّؤَالُ: كَيْفَ تَجْمَعُ بَيْنَ الِاجْتِهَادِ فِي الْمُذَاكَرَةِ وَالتَّوَكُّلِ عَلَى اللَّهِ قَبْلَ الِامْتِحَانِ؟',
    },
    reflectionHa: {
      heading: 'Ya Yaro, Ka Yi Tunani!',
      question:
        'Tambaya: Ta yaya za ka haɗa tsakanin ƙoƙarin karatu da dogaro ga Allah kafin jarabawa?',
    },
    hausaExplanation:
      'Tawakkali ba ya nufin kasala ko zama a gida ba tare da aiki ba. Tsuntsaye ma suna tashi da sassafe don neman abinci, sannan Allah Yana ba su rabo. Haka ɗalibin ilimi: yana yin bitar karatunsa sosai, yana kiyaye lafiyarsa, kuma yana addu’a da dogaro cewa nasara tana hannun Allah Shi kaɗai. Wanda zuciyarsa take dogare ga Allah ba ya tsoron talauci ko gazawa, domin ya san Allah ba Ya tozarta wanda ya dogara gare Shi.',
  },
  {
    id: 'chapter-8',
    orderLabel: '08',
    title: 'Gode wa Allah',
    arabicTitle: 'شُكْرُ اللَّهِ عَلَى نِعَمِهِ',
    arabicTitleTranslation: 'Gode wa Allah a Kan Ni’imominsa',
    qaItems: [
      {
        num: '١',
        questionAr: 'س: مَا هِيَ نِعَمُ اللَّهِ عَلَيْنَا؟',
        answerAr: 'ج: نِعَمُ اللَّهِ كَثِيرَةٌ لَا تُحْصَى، كَالْإِسْلَامِ وَالصِّحَّةِ وَالْعَقْلِ وَالرِّزْقِ.',
        questionHa: 'T: Waɗanne ne ni’imomin Allah a kanmu?',
        answerHa: 'A: Ni’imomin Allah suna da yawa ba sa ƙirguwa, kamar Musulunci, da lafiya, da hankali, da arziki.',
      },
      {
        num: '٢',
        questionAr: 'س: كَيْفَ نَشْكُرُ اللَّهَ تَعَالَى؟',
        answerAr: 'ج: بِالِاعْتِرَافِ بِالْقَلْبِ، وَالْحَمْدِ بِاللِّسَانِ، وَطَاعَةِ اللَّهِ بِالْجَوَارِحِ.',
        questionHa: 'T: Ta yaya muke gode wa Allah Maɗaukaki?',
        answerHa: 'A: Ta hanyar shaida ni’imar a zuciya, da gode masa da harshe (Alhamdulillāh), da yin ɗa’a da gaɓɓai.',
      },
      {
        num: '٣',
        questionAr: 'س: هَلْ نَشْكُرُ النَّاسَ إِذَا أَحْسَنُوا إِلَيْنَا؟',
        answerAr: 'ج: نَعَمْ، نَشْكُرُهُمْ وَنَدْعُو لَهُمْ وَنَقُولُ: جَزَاكُمُ اللَّهُ خَيْرًا.',
        questionHa: 'T: Shin muna gode wa mutane idan suka kyautata mana?',
        answerHa: 'A: Na’am, muna gode musu, muna yi musu addu’a muna cewa: “Jazākumullāhu khayran.”',
      },
      {
        num: '٤',
        questionAr: 'س: مَاذَا وَعَدَ اللَّهُ الشَّاكِرِينَ؟',
        answerAr: 'ج: وَعَدَهُمْ بِالْمَزِيدِ مِنَ النِّعَمِ وَالْبَرَكَةِ.',
        questionHa: 'T: Me Allah Ya yi wa masu godiya alƙawari?',
        answerHa: 'A: Ya yi musu alƙawarin ƙarin ni’imomi da albarka.',
      },
    ],
    evidenceAr: [
      'قَالَ اللَّهُ تَعَالَى: ﴿وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ﴾ [إِبْرَاهِيمَ: ٧].',
      'وَقَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «مَنْ لَا يَشْكُرِ النَّاسَ لَا يَشْكُرِ اللَّهَ». رَوَاهُ التِّرْمِذِيُّ.',
    ],
    evidenceHa: [
      'Allah Maɗaukaki Ya ce: “Kuma a lokacin da Ubangijinku Ya sanar cewa: Lallai idan kun gode, haƙiƙa Zan ƙara muku.” [Suratu Ibrahim: 7].',
      'Kuma Manzon Allah (ﷺ) ya ce: “Wanda ba ya gode wa mutane, ba ya gode wa Allah.” [Tirmizi ya ruwaito].',
    ],
    reflectionAr: {
      heading: 'يَا غُلَامُ، فَكِّرْ!',
      question:
        'السُّؤَالُ: اذْكُرْ ثَلَاثَ نِعَمٍ أَنْعَمَ اللَّهُ بِهَا عَلَيْكَ الْيَوْمَ، وَكَيْفَ تَشْكُرُهُ عَلَيْهَا؟',
    },
    reflectionHa: {
      heading: 'Ya Yaro, Ka Yi Tunani!',
      question:
        'Tambaya: Ka ambaci ni’imomi uku da Allah Ya yi maka a yau, kuma ta yaya za ka gode masa a kansu?',
    },
    hausaExplanation:
      'Godiya (Shukru) ita ce maɓallin kiyaye ni’ima da jawo ƙarin albarka. Shukru ba yana tsayawa a faɗin “Alhamdulillāh” da baki kawai ba; yana nufin amfani da kowace ni’ima a abin da Allah Yake so: idanu su kalli alheri, kunnuwa su ji karatu da wa’azi, dukiya ta taimaki marasa ƙarfi, lafiya kuma ta taimaka wajen ibada. Haka nan girmama mutanen da Allah Ya sanya su silar alheri a gare mu—kamar iyaye da malamai—yana cikin cikar godiya ga Allah.',
  },
  {
    id: 'chapter-9',
    orderLabel: '09',
    title: 'Gaskiya da Amana',
    arabicTitle: 'الصِّدْقُ وَالْأَمَانَةُ',
    arabicTitleTranslation: 'Gaskiya da Riƙon Amana',
    qaItems: [
      {
        num: '١',
        questionAr: 'س: مَا هُوَ الصِّدْقُ؟',
        answerAr: 'ج: مُطَابَقَةُ الْقَوْلِ لِلْحَقِيقَةِ، وَالْإِخْلَاصُ فِي الْعَمَلِ.',
        questionHa: 'T: Mene ne gaskiya?',
        answerHa: 'A: Daidaituwar magana da abin da yake haƙiƙa, da ikhlasi a cikin aiki.',
      },
      {
        num: '٢',
        questionAr: 'س: هَلْ يَكْذِبُ الْمُؤْمِنُ؟',
        answerAr: 'ج: لَا، لِأَنَّ الْكَذِبَ مِنْ صِفَاتِ الْمُنَافِقِينَ وَيَهْدِي إِلَى الْفُجُورِ.',
        questionHa: 'T: Shin mumini yana yin ƙarya?',
        answerHa: 'A: A’a, domin ƙarya tana daga cikin halayen munafukai kuma tana jawo ɓarna.',
      },
      {
        num: '٣',
        questionAr: 'س: كَيْفَ أَكُونُ أَمِينًا؟',
        answerAr: 'ج: بِأَدَاءِ الْحُقُوقِ، وَحِفْظِ الْأَسْرَارِ، وَعَدَمِ الْغِشِّ فِي الْعَمَلِ وَالدِّرَاسَةِ.',
        questionHa: 'T: Ta yaya zan zama mai riƙon amana?',
        answerHa: 'A: Ta hanyar sauke haƙƙoƙi, da kiyaye sirri, da rashin yin ha’inci a aiki da karatu.',
      },
      {
        num: '٤',
        questionAr: 'س: إِلَى أَيْنَ يَهْدِي الصِّدْقُ صَاحِبَهُ؟',
        answerAr: 'ج: يَهْدِي إِلَى الْبِرِّ وَإِلَى الْجَنَّةِ.',
        questionHa: 'T: Ina ne gaskiya take shiryar da ma’abocinta?',
        answerHa: 'A: Tana shiryarwa zuwa ga aikin alheri da kuma Aljanna.',
      },
    ],
    evidenceAr: [
      'قَالَ اللَّهُ تَعَالَى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَكُونُوا مَعَ الصَّادِقِينَ﴾ [التَّوْبَةِ: ١١٩].',
      'وَقَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «إِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ، وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ». مُتَّفَقٌ عَلَيْهِ.',
    ],
    evidenceHa: [
      'Allah Maɗaukaki Ya ce: “Ya ku waɗanda suka yi imani! Ku ji tsoron Allah kuma ku kasance tare da masu gaskiya.” [Suratut Tawba: 119].',
      'Kuma Manzon Allah (ﷺ) ya ce: “Lallai gaskiya tana shiryarwa zuwa ga aikin alheri, kuma aikin alheri yana shiryarwa zuwa ga Aljanna.” [Bukhari da Muslim sun ruwaito].',
    ],
    reflectionAr: {
      heading: 'يَا غُلَامُ، فَكِّرْ!',
      question:
        'السُّؤَالُ: لِمَاذَا يَنْبَغِي لَكَ أَنْ تَقُولَ الصِّدْقَ وَلَوْ أَخْطَأْتَ؟',
    },
    reflectionHa: {
      heading: 'Ya Yaro, Ka Yi Tunani!',
      question:
        'Tambaya: Me ya sa ya kamata ka faɗi gaskiya ko da kuwa ka yi kuskure?',
    },
    hausaExplanation:
      'Gaskiya da amana su ne ado mafi girma a rayuwar Annabi Muhammadu (ﷺ), har mutanen Makka suna kiransa “Aṣ-Ṣādiqul-Amīn” (Mai gaskiya, Mai amana) tun kafin a aiko shi da annabta. Yaro ko ɗalibi da yake faɗin gaskiya kuma ba ya satar amsa ko yaudara a jarabawa, Allah Yana sanya albarka a iliminsa da rayuwarsa, kuma mutane su amince masa. A koda yaushe gaskiya ita ce mafita ko da a lokacin da ake jin tsoron fuskantar gaskiyar.',
  },
  {
    id: 'chapter-10',
    orderLabel: '10',
    title: 'Ladabin Neman Ilimi',
    arabicTitle: 'طَلَبُ الْعِلْمِ وَأَدَبُهُ',
    arabicTitleTranslation: 'Neman Ilimi da Ladabinsa',
    qaItems: [
      {
        num: '١',
        questionAr: 'س: مَا فَضْلُ طَلَبِ الْعِلْمِ النَّافِعِ؟',
        answerAr: 'ج: يَرْفَعُ اللَّهُ بِهِ الدَّرَجَاتِ، وَيُسَهِّلُ بِهِ الطَّرِيقَ إِلَى الْجَنَّةِ.',
        questionHa: 'T: Mene ne falalar neman ilimi mai amfani?',
        answerHa: 'A: Allah Yana ɗaukaka darajoji da shi, kuma Ya sauƙaƙe hanyar zuwa Aljanna.',
      },
      {
        num: '٢',
        questionAr: 'س: لِمَاذَا نَطْلُبُ الْعِلْمَ؟',
        answerAr: 'ج: لِرِضَا اللَّهِ تَعَالَى، وَلِنَعْبُدَهُ عَلَى بَصِيرَةٍ، وَلِنَنْفَعَ النَّاسَ.',
        questionHa: 'T: Saboda me muke neman ilimi?',
        answerHa: 'A: Don neman yardar Allah, da bauta masa bisa sani, da amfanar da mutane.',
      },
      {
        num: '٣',
        questionAr: 'س: كَيْفَ يَتَأَدَّبُ الطَّالِبُ مَعَ مُعَلِّمِهِ؟',
        answerAr: 'ج: يَحْتَرِمُهُ، وَيُنْصِتُ إِلَيْهِ، وَيَدْعُو لَهُ بِالْخَيْرِ.',
        questionHa: 'T: Ta yaya ɗalibi yake nuna ladabi ga malaminsa?',
        answerHa: 'A: Yana girmama shi, yana saurarensa da natsuwa, kuma yana yi masa addu’ar alheri.',
      },
      {
        num: '٤',
        questionAr: 'س: مَا ثَمَرَةُ الْعِلْمِ الصَّحِيحِ؟',
        answerAr: 'ج: الْخَشْيَةُ مِنَ اللَّهِ، وَالتَّوَاضُعُ، وَالْعَمَلُ الصَّالِحُ.',
        questionHa: 'T: Mene ne sakamakon ilimi na gaskiya?',
        answerHa: 'A: Tsoron Allah, da ƙasƙantar da kai, da yin aiki na gari.',
      },
    ],
    evidenceAr: [
      'قَالَ اللَّهُ تَعَالَى: ﴿وَقُلْ رَبِّ زِدْنِي عِلْمًا﴾ [طَهَ: ١١٤].',
      'وَقَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ». رَوَاهُ مُسْلِمٌ.',
    ],
    evidenceHa: [
      'Allah Maɗaukaki Ya ce: “Kuma ka ce: Ya Ubangijina, Ka ƙara mini ilimi.” [Suratu Ṭaha: 114].',
      'Kuma Manzon Allah (ﷺ) ya ce: “Wanda ya bi wata hanya yana neman ilimi a cikinta, Allah zai sauƙaƙe masa hanya zuwa Aljanna saboda ita.” [Muslim ya ruwaito].',
    ],
    reflectionAr: {
      heading: 'يَا غُلَامُ، فَكِّرْ!',
      question:
        'السُّؤَالُ: كَيْفَ تَسْتَفِيدُ مِنْ وَقْتِكَ كُلَّ يَوْمٍ فِي تَعَلُّمِ الْقُرْآنِ وَالسُّنَّةِ؟',
    },
    reflectionHa: {
      heading: 'Ya Yaro, Ka Yi Tunani!',
      question:
        'Tambaya: Ta yaya za ka amfana da lokacinka a kowace rana wajen koyon Alƙur’ani da Sunnah?',
    },
    hausaExplanation:
      'Ilimi haske ne da yake shiryar da ɗan Adam a cikin duhun jahilci. Duk ɗalibin da yake son albarka a karatunsa ya tsarkake niyyarsa don Allah, ya girmama malaminsa, ya kiyaye lokacinsa, kuma ya yi aiki da abin da ya koya. Ladabi shi ne riga mafi kyau ga ilimi; idan ilimi ya haɗu da ladabi da tawali’u, yana zama sanadin shiriya da ɗaukaka a duniya da lahira.',
  },
  {
    id: 'chapter-11',
    orderLabel: '11',
    title: 'Kiyaye Harshe',
    arabicTitle: 'حِفْظُ اللِّسَانِ وَاجْتِنَابُ الْغِيبَةِ',
    arabicTitleTranslation: 'Kiyaye Harshe da Nisantar Gulma',
    qaItems: [
      {
        num: '١',
        questionAr: 'س: لِمَاذَا يَجِبُ عَلَيَّ حِفْظُ لِسَانِي؟',
        answerAr: 'ج: لِأَنَّ كُلَّ كَلِمَةٍ أَنْطِقُ بِهَا مَكْتُوبَةٌ عِنْدَ اللَّهِ، وَسَأُحَاسَبُ عَلَيْهَا.',
        questionHa: 'T: Me ya sa ya wajaba in kiyaye harshena?',
        answerHa: 'A: Domin kowace kalma da na furta ana rubuta ta a wajen Allah, kuma za a yi mini hisabi a kanta.',
      },
      {
        num: '٢',
        questionAr: 'س: مَاذَا أَجْتَنِبُ مِنْ آفَاتِ اللِّسَانِ؟',
        answerAr: 'ج: أَجْتَنِبُ الْكَذِبَ، وَالْغِيبَةَ، وَالنَّمِيمَةَ، وَالسَّبَّ، وَالِاسْتِهْزَاءَ.',
        questionHa: 'T: Waɗanne cututtuka na harshe ya kamata in guje musu?',
        answerHa: 'A: Zan guji ƙarya, da gulma, da annamimanci, da zagi, da izgili.',
      },
      {
        num: '٣',
        questionAr: 'س: بِمَاذَا أَسْتَعْمِلُ لِسَانِي فِي الْخَيْرِ؟',
        answerAr: 'ج: بِذِكْرِ اللَّهِ، وَتِلَاوَةِ الْقُرْآنِ، وَالصِّدْقِ، وَالْكَلِمَةِ الطَّيِّبَةِ.',
        questionHa: 'T: Da me zan yi amfani da harshena wajen alheri?',
        answerHa: 'A: Da ambaton Allah, da karatun Alƙur’ani, da gaskiya, da kyakkyawar magana.',
      },
      {
        num: '٤',
        questionAr: 'س: مَاذَا أَفْعَلُ إِذَا لَمْ يَكُنْ عِنْدِي كَلَامٌ نَافِعٌ؟',
        answerAr: 'ج: أَصْمُتُ، لِأَنَّ الصَّمْتَ سَلَامَةٌ وَحِكْمَةٌ.',
        questionHa: 'T: Me zan yi idan ba ni da magana mai amfani?',
        answerHa: 'A: Zan yi shiru, domin shiru aminci ne kuma hikima ne.',
      },
    ],
    evidenceAr: [
      'قَالَ اللَّهُ تَعَالَى: ﴿مَا يَلْفِظُ مِنْ قَوْلٍ إِلَّا لَدَيْهِ رَقِيبٌ عَتِيدٌ﴾ [ق: ١٨].',
      'وَقَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ». مُتَّفَقٌ عَلَيْهِ.',
    ],
    evidenceHa: [
      'Allah Maɗaukaki Ya ce: “Ba ya furta wata magana sai akwai mai tsaro a kusa da shi, halartacce.” [Suratu Ƙaf: 18].',
      'Kuma Manzon Allah (ﷺ) ya ce: “Wanda yake yin imani da Allah da ranar Lahira, to ya faɗi alheri ko ya yi shiru.” [Bukhari da Muslim sun ruwaito].',
    ],
    reflectionAr: {
      heading: 'يَا غُلَامُ، فَكِّرْ!',
      question:
        'السُّؤَالُ: كَيْفَ تَحْفَظُ لِسَانَكَ إِذَا سَمِعْتَ مَنْ يَتَكَلَّمُ فِي غَيْرِهِ بِسُوءٍ؟',
    },
    reflectionHa: {
      heading: 'Ya Yaro, Ka Yi Tunani!',
      question:
        'Tambaya: Ta yaya za ka kiyaye harshenka idan ka ji wani yana gulmar ɗan’uwansa?',
    },
    hausaExplanation:
      'Harshe ƙaramar gaɓa ce a jikin mutum, amma tana da girman haɗari ko girman alheri. Mala’iku suna rubuta dukkan abin da muke faɗa ko muke rubutawa. Gulma (faɗar aibin mutum bayan idonsa), zagi da yaɗa jita-jita suna cinye ladan ayyukan alheri. Saboda haka, ɗalibin ilimi ya saba da kyakkyawar magana, idan kuma magana ba ta da amfani ya zaɓi shiru don kare mutuncinsa da addininsa.',
  },
  {
    id: 'chapter-12',
    orderLabel: '12',
    title: 'Kunya da Tawali’u',
    arabicTitle: 'الْحَيَاءُ وَالتَّوَاضُعُ',
    arabicTitleTranslation: 'Kunya da Ƙasƙantar da Kai',
    qaItems: [
      {
        num: '١',
        questionAr: 'س: مَا هُوَ الْحَيَاءُ؟',
        answerAr: 'ج: خُلُقٌ يَدْعُو إِلَى تَرْكِ الْقَبِيحِ وَفِعْلِ الْجَمِيلِ، وَهُوَ شُعْبَةٌ مِنَ الْإِيمَانِ.',
        questionHa: 'T: Mene ne kunya (Haya’)?',
        answerHa: 'A: Dabi’a ce da take kira zuwa ga barin mummunan abu da aikata kyakkyawa, kuma tana cikin rassan imani.',
      },
      {
        num: '٢',
        questionAr: 'س: مِمَّنْ يَسْتَحْيِي الْمُسْلِمُ أَوَّلًا؟',
        answerAr: 'ج: يَسْتَحْيِي مِنَ اللَّهِ تَعَالَى أَنْ يَرَاهُ عَلَى مَعْصِيَةٍ.',
        questionHa: 'T: Wa ya fi cancanta Musulmi ya ji kunyarsa da farko?',
        answerHa: 'A: Ya ji kunyar Allah Maɗaukaki don kada Ya gan shi yana saɓo.',
      },
      {
        num: '٣',
        questionAr: 'س: مَا مَعْنَى التَّوَاضُعِ؟',
        answerAr: 'ج: لِينُ الْجَانِبِ لِلنَّاسِ، وَقَبُولُ الْحَقِّ، وَتَرْكُ الْكِبْرِ وَالْفَخْرِ.',
        questionHa: 'T: Mene ne ma’anar ƙasƙantar da kai (Tawali’u)?',
        answerHa: 'A: Sauƙin hali ga mutane, da karɓar gaskiya, da barin girman kai da alfahari.',
      },
      {
        num: '٤',
        questionAr: 'س: مَا عَاقِبَةُ الْمُتَوَاضِعِ؟',
        answerAr: 'ج: يَرْفَعُهُ اللَّهُ فِي الدُّنْيَا وَالْآخِرَةِ، وَيُحِبُّهُ النَّاسُ.',
        questionHa: 'T: Mene ne ƙarshen mai ƙasƙantar da kai?',
        answerHa: 'A: Allah Yana ɗaukaka shi a duniya da lahira, kuma mutane suna son sa.',
      },
    ],
    evidenceAr: [
      'قَالَ اللَّهُ تَعَالَى: ﴿وَعِبَادُ الرَّحْمَٰنِ الَّذِينَ يَمْشُونَ عَلَى الْأَرْضِ هَوْنًا﴾ [الْفُرْقَانِ: ٦٣].',
      'وَقَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «الْحَيَاءُ لَا يَأْتِي إِلَّا بِخَيْرٍ». مُتَّفَقٌ عَلَيْهِ.',
    ],
    evidenceHa: [
      'Allah Maɗaukaki Ya ce: “Kuma bayin Mai rahama su ne waɗanda suke tafiya a kan ƙasa cikin natsuwa da tawali’u.” [Suratul Furƙan: 63].',
      'Kuma Manzon Allah (ﷺ) ya ce: “Kunya ba ta kawo komai sai alheri.” [Bukhari da Muslim sun ruwaito].',
    ],
    reflectionAr: {
      heading: 'يَا غُلَامُ، فَكِّرْ!',
      question:
        'السُّؤَالُ: كَيْفَ تَتَوَاضَعُ مَعَ أَصْحَابِكَ وَلَا تَتَكَبَّرُ عَلَى أَحَدٍ؟',
    },
    reflectionHa: {
      heading: 'Ya Yaro, Ka Yi Tunani!',
      question:
        'Tambaya: Ta yaya za ka nuna ƙasƙantar da kai ga abokanka ba tare da ka yi wa kowa girman kai ba?',
    },
    hausaExplanation:
      'Kunya tana hana mutum aikata abin kunya a fili da a ɓoye, domin ya san Allah Yana ganin sa a ko’ina. Haka kuma tawali’u yana kare zuciya daga girman kai—halin da ya halaka Shaiɗan. Wanda ya ƙasƙantar da kansa saboda Allah ba ya raina talaka ko ƙarami, kuma idan aka nuna masa gaskiya yana karɓa da hannu biyu.',
  },
  {
    id: 'chapter-13',
    orderLabel: '13',
    title: 'Tsafta da Tsarki',
    arabicTitle: 'النَّظَافَةُ وَالطَّهَارَةُ',
    arabicTitleTranslation: 'Tsafta da Tsarki',
    qaItems: [
      {
        num: '١',
        questionAr: 'س: مَا مَكَانَةُ الطَّهَارَةِ فِي الْإِسْلَامِ؟',
        answerAr: 'ج: الطَّهَارَةُ شَطْرُ الْإِيمَانِ وَشَرْطٌ لِصِحَّةِ الصَّلَاةِ.',
        questionHa: 'T: Wane matsayi tsarki yake da shi a Musulunci?',
        answerHa: 'A: Tsarki rabin imani ne kuma sharadi ne na ingancin sallah.',
      },
      {
        num: '٢',
        questionAr: 'س: مَاذَا أُنَظِّفُ كُلَّ يَوْمٍ؟',
        answerAr: 'ج: أُنَظِّفُ بَدَنِي، وَثِيَابِي، وَفَمِي بِالسِّوَاكِ، وَمَكَانَ نَوْمِي وَدِرَاسَتِي.',
        questionHa: 'T: Me ya kamata in tsaftace a kowace rana?',
        answerHa: 'A: Zan tsaftace jikina, da tufafina, da bakina da asuwaki, da wurin kwana da karatu.',
      },
      {
        num: '٣',
        questionAr: 'س: كَيْفَ أُحَافِظُ عَلَى نَظَافَةِ الْمَسْجِدِ وَالْمَدْرَسَةِ؟',
        answerAr: 'ج: لَا أَرْمِي الْأَوْسَاخَ، وَأُمِيطُ الْأَذَى عَنِ الطَّرِيقِ.',
        questionHa: 'T: Ta yaya zan kiyaye tsaftar masallaci da makaranta?',
        answerHa: 'A: Ba zan zubar da shara ba, kuma zan kawar da abin cutarwa daga hanya.',
      },
      {
        num: '٤',
        questionAr: 'س: مَا طَهَارَةُ الْقَلْبِ؟',
        answerAr: 'ج: سَلَامَتُهُ مِنَ الشِّرْكِ، وَالْحَسَدِ، وَالْحِقْدِ، وَالْغِلِّ.',
        questionHa: 'T: Mene ne tsarkin zuciya?',
        answerHa: 'A: Kuɓutarta daga shirka, da hassada, da ƙiyayya, da ƙullaci.',
      },
    ],
    evidenceAr: [
      'قَالَ اللَّهُ تَعَالَى: ﴿إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ﴾ [الْبَقَرَةِ: ٢٢٢].',
      'وَقَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «الطُّهُورُ شَطْرُ الْإِيمَانِ». رَوَاهُ مُسْلِمٌ.',
    ],
    evidenceHa: [
      'Allah Maɗaukaki Ya ce: “Lallai Allah Yana son masu yawan tuba, kuma Yana son masu yawan tsarkake kansu.” [Suratul Baƙara: 222].',
      'Kuma Manzon Allah (ﷺ) ya ce: “Tsarki rabin imani ne.” [Muslim ya ruwaito].',
    ],
    reflectionAr: {
      heading: 'يَا غُلَامُ، فَكِّرْ!',
      question:
        'السُّؤَالُ: كَيْفَ تَجْمَعُ بَيْنَ نَظَافَةِ الظَّاهِرِ وَطَهَارَةِ الْقَلْبِ؟',
    },
    reflectionHa: {
      heading: 'Ya Yaro, Ka Yi Tunani!',
      question:
        'Tambaya: Ta yaya za ka haɗa tsaftar jiki da tufafi tare da tsarkin zuciya?',
    },
    hausaExplanation:
      'Musulunci ya wajabta tsafta a jiki, tufafi da muhalli ta hanyar alwala, wanka, asuwaki da kawar da ƙazanta. A gefe guda kuma, tsarkin zuciya daga hassada, ƙarya da ƙiyayya shi ne tushen hasken ibada. Yaro mai tsafta a jiki da zuciya yana samun lafiya, ƙaunar Allah da girmamawa daga jama’a.',
  },
  {
    id: 'chapter-14',
    orderLabel: '14',
    title: 'Kiyaye Lokaci',
    arabicTitle: 'حِفْظُ الْوَقْتِ وَصُحْبَةُ الْأَخْيَارِ',
    arabicTitleTranslation: 'Kiyaye Lokaci da Abota da Mutanen Kirki',
    qaItems: [
      {
        num: '١',
        questionAr: 'س: مَا قِيمَةُ الْوَقْتِ فِي حَيَاةِ الْمُسْلِمِ؟',
        answerAr: 'ج: الْوَقْتُ هُوَ الْحَيَاةُ، وَنِعْمَةٌ عَظِيمَةٌ سَيُسْأَلُ عَنْهَا الْإِنْسَانُ يَوْمَ الْقِيَامَةِ.',
        questionHa: 'T: Wace ƙima lokaci yake da ita a rayuwar Musulmi?',
        answerHa: 'A: Lokaci shi ne rayuwa, kuma babbar ni’ima ce da za a tambayi mutum a kanta ranar Alƙiyama.',
      },
      {
        num: '٢',
        questionAr: 'س: فِيمَ أَقْضِي وَقْتِي كُلَّ يَوْمٍ؟',
        answerAr: 'ج: فِي طَاعَةِ اللَّهِ، وَالْمُذَاكَرَةِ، وَمُسَاعَدَةِ أَهْلِي، وَالرَّاحَةِ الْمُبَاحَةِ.',
        questionHa: 'T: A me zan ciyar da lokacina a kowace rana?',
        answerHa: 'A: A ɗa’ar Allah, da karatu, da taimaka wa iyalina, da hutu na halal.',
      },
      {
        num: '٣',
        questionAr: 'س: مَنْ أَخْتَارُ لِلصُّحْبَةِ؟',
        answerAr: 'ج: أَخْتَارُ الصَّالِحِينَ الَّذِينَ يُذَكِّرُونَنِي بِاللَّهِ وَيُعِينُونَنِي عَلَى الْخَيْرِ.',
        questionHa: 'T: Wa zan zaɓa don abota?',
        answerHa: 'A: Zan zaɓi mutanen kirki waɗanda suke tunatar da ni Allah suna taimaka mini a kan alheri.',
      },
      {
        num: '٤',
        questionAr: 'س: مِمَّنْ أَحْذَرُ فِي الصُّحْبَةِ؟',
        answerAr: 'ج: أَحْذَرُ مِنْ جَلِيسِ السُّوءِ الَّذِي يُضَيِّعُ وَقْتِي وَيَدْعُونِي إِلَى الشَّرِّ.',
        questionHa: 'T: Wa zan kiyaye kaina da shi wajen abota?',
        answerHa: 'A: Zan guji mugun aboki wanda yake ɓata mini lokaci yana kira na zuwa ga sharri.',
      },
    ],
    evidenceAr: [
      'قَالَ اللَّهُ تَعَالَى: ﴿وَالْعَصْرِ ۝ إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ ۝ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ﴾ [الْعَصْرِ: ١-٣].',
      'وَقَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ: الصِّحَّةُ وَالْفَرَاغُ». رَوَاهُ الْبُخَارِيُّ.',
    ],
    evidenceHa: [
      'Allah Maɗaukaki Ya ce: “Ina rantsuwa da zamani (lokaci). Lallai mutum yana cikin hasara. Sai waɗanda suka yi imani kuma suka aikata ayyuka na gari.” [Suratul Asr: 1–3].',
      'Kuma Manzon Allah (ﷺ) ya ce: “Ni’imomi biyu da mutane da yawa suke yin hasararsu: lafiya da lokacin hutu.” [Bukhari ya ruwaito].',
    ],
    reflectionAr: {
      heading: 'يَا غُلَامُ، فَكِّرْ!',
      question:
        'السُّؤَالُ: كَيْفَ تُنَظِّمُ وَقْتَكَ بَيْنَ الصَّلَاةِ وَالدِّرَاسَةِ وَاللَّعِبِ الْمُبَاحِ؟',
    },
    reflectionHa: {
      heading: 'Ya Yaro, Ka Yi Tunani!',
      question:
        'Tambaya: Ta yaya za ka tsara lokacinka tsakanin sallah, da karatu, da wasa na halal?',
    },
    hausaExplanation:
      'Lokaci kamar zinariya yake; duk ranar da ta wuce ba ta dawowa har abada. Aboki nagari yana taimaka maka wajen sallah, karatu da kiyaye lokaci, yayin da mugun aboki yake jan mutum zuwa wasa da sakaci. Saboda haka, ka tsara jadawalin rayuwarka tun kana ƙarami, ka rage ɓata lokaci a waya ko wasannin da ba su da amfani.',
  },
  {
    id: 'chapter-15',
    orderLabel: '15',
    title: 'Tuba da Rufe Littafi',
    arabicTitle: 'التَّوْبَةُ وَخَاتِمَةُ الْكِتَابِ',
    arabicTitleTranslation: 'Tuba da Kammala Littafi',
    qaItems: [
      {
        num: '١',
        questionAr: 'س: مَاذَا أَفْعَلُ إِذَا وَقَعْتُ فِي خَطَأٍ أَوْ ذَنْبٍ؟',
        answerAr: 'ج: أُسَارِعُ إِلَى التَّوْبَةِ وَالِاسْتِغْفَارِ، وَلَا أَيَأْسُ مِنْ رَحْمَةِ اللَّهِ.',
        questionHa: 'T: Me zan yi idan na faɗa cikin kuskure ko zunubi?',
        answerHa: 'A: Zan gaggauta yin tuba da istigfari, kuma ba zan yanke ƙauna daga rahamar Allah ba.',
      },
      {
        num: '٢',
        questionAr: 'س: مَا شُرُوطُ التَّوْبَةِ الصَّادِقَةِ؟',
        answerAr: 'ج: الْإِقْلَاعُ عَنِ الذَّنْبِ، وَالنَّدَمُ عَلَيْهِ، وَالْعَزْمُ عَلَى عَدَمِ الْعَوْدِ إِلَيْهِ.',
        questionHa: 'T: Waɗanne ne sharuɗɗan tuba ta gaskiya?',
        answerHa: 'A: Barin zunubin, da nadama a kansa, da ƙudurin rashin komawa gare shi.',
      },
      {
        num: '٣',
        questionAr: 'س: مَا وَاجِبِي بَعْدَ قِرَاءَةِ هَذَا الْكِتَابِ؟',
        answerAr: 'ج: أَنْ أَعْمَلَ بِمَا تَعَلَّمْتُهُ، وَأَسْأَلَ اللَّهَ الثَّبَاتَ عَلَى الدِّينِ.',
        questionHa: 'T: Mene ne wajibina bayan karanta wannan littafi?',
        answerHa: 'A: Yin aiki da abin da na koya, da roƙon Allah tabbatuwa a kan addini.',
      },
      {
        num: '٤',
        questionAr: 'س: بِمَاذَا نَخْتِمُ هَذَا الْكِتَابَ الْمُبَارَكَ؟',
        answerAr: 'ج: بِالدُّعَاءِ لِأَنْفُسِنَا وَوَالِدِينَا وَالْمُسْلِمِينَ، وَالْحَمْدِ لِلَّهِ رَبِّ الْعَالَمِينَ.',
        questionHa: 'T: Da me za mu rufe wannan littafi mai albarka?',
        answerHa: 'A: Da addu’a ga kanmu, da iyayenmu, da Musulmai, da godiya ga Allah Ubangijin talikai.',
      },
    ],
    evidenceAr: [
      'قَالَ اللَّهُ تَعَالَى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا تُوبُوا إِلَى اللَّهِ تَوْبَةً نَصُوحًا﴾ [التَّحْرِيمِ: ٨].',
      'وَقَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «كُلُّ ابْنِ آدَمَ خَطَّاءٌ، وَخَيْرُ الْخَطَّائِينَ التَّوَّابُونَ». رَوَاهُ التِّرْمِذِيُّ.',
    ],
    evidenceHa: [
      'Allah Maɗaukaki Ya ce: “Ya ku waɗanda suka yi imani! Ku tuba zuwa ga Allah tuba ta gaskiya.” [Suratut Tahrim: 8].',
      'Kuma Manzon Allah (ﷺ) ya ce: “Duk ɗan Adam mai yawan kuskure ne, kuma mafificin masu kuskure su ne masu yawan tuba.” [Tirmizi ya ruwaito].',
    ],
    reflectionAr: {
      heading: 'يَا غُلَامُ، فَكِّرْ!',
      question:
        'السُّؤَالُ: مَا أَجْمَلُ دَرْسٍ تَعَلَّمْتَهُ مِنْ هَذَا الْكِتَابِ وَتَعْزِمُ عَلَى الْعَمَلِ بِهِ؟',
    },
    reflectionHa: {
      heading: 'Ya Yaro, Ka Yi Tunani!',
      question:
        'Tambaya: Wane darasi ne ya fi burge ka a cikin wannan littafi da kake ƙudurin yin aiki da shi?',
    },
    hausaExplanation:
      'Kowane ɗan Adam yana iya yin kuskure, amma abin da Allah Yake so shi ne saurin komawa gare Shi da tuba da istigfari. Idan kuma haƙƙin wani mutum aka taɓa, ana mayar masa ko a nemi gafararsa. A ƙarshen wannan littafi na Hayatuka Ya Ghulam, muna roƙon Allah Ya amfanar da mai karatu da mawallafi da waɗanda suka taimaka wajen yaɗa wannan ilimi, Ya sanya mu cikin bayinsa na gari.\n\nAlhamdulillāhi Rabbil-‘Ālamīn.\n\nMarubuci: Sadiq Usman Muhammad',
  },
];
