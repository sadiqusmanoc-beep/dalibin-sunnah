export type LearningModuleId = 'tauhidi' | 'tarihi' | 'tajweedi' | 'arabic';

export interface ModuleLesson {
  id: string;
  number: number;
  title: string;
  hausaTitle: string;
  arabicHighlight?: string;
  arabicLabel?: string;
  hausaSummary: string;
  englishSummary: string;
  keyPoints: Array<{
    label: string;
    arabic?: string;
    detailHausa: string;
    detailEnglish: string;
  }>;
}

export interface LearningModule {
  id: LearningModuleId;
  title: string;
  englishSubtitle: string;
  description: string;
  lessons: ModuleLesson[];
}

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: 'tauhidi',
    title: 'Tawhid',
    englishSubtitle: 'Islamic Creed · Tawhid',
    description:
      'Foundations of pure Islamic monotheism, the pillars of faith, and safeguarding belief from Shirk.',
    lessons: [
      {
        id: 'tauhidi-1',
        number: 1,
        title: 'Meaning and Three Categories of Tawhid',
        hausaTitle: 'Ma’anar Tauhidi da Rabe-Rabensa Guda Uku',
        arabicHighlight:
          'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
        arabicLabel: 'Surah Al-Ikhlas (112:1–4)',
        hausaSummary:
          'Tauhidi shi ne kaɗaita Allah Maɗaukaki a cikin abin da ya keɓanta da Shi na Rububiyya, da Uluhiyya (bauta), da SunayenSa da SiffofinSa kyawawa. Shi ne tushen Musulunci wanda duk manzanni suka yi kira zuwa gare shi.',
        englishSummary:
          'Tawhid is singling out Allah alone in Lordship, Worship, and His Beautiful Names and Attributes. It is the core foundation upon which every deed in Islam is accepted.',
        keyPoints: [
          {
            label: 'Tawhid ar-Rububiyyah (Oneness of Lordship)',
            detailHausa:
              'Tabbatar da cewa Allah Shi kaɗai ne Mahalicci, Mai azurtawa, Mai rayawa da Mai kashewa, Mai jujjuya dukkan al’amura a sama da ƙasa.',
            detailEnglish:
              'Affirming that Allah alone is the Creator, Sustainer, Provider, and Sovereign controller of all affairs.',
          },
          {
            label: 'Tawhid al-Uluhiyyah (Oneness of Worship)',
            detailHausa:
              'Kaɗaita Allah da dukkan nau’in bauta: Sallah, addu’a, yanka, alwashi, tsoro, fata da tawakkali; ba a bautawa kowa tare da Shi.',
            detailEnglish:
              'Directing every act of worship—prayer, supplication, sacrifice, hope, and reliance—exclusively to Allah.',
          },
          {
            label: 'Tawhid al-Asma was-Sifat (Names & Attributes)',
            detailHausa:
              'Imani da dukkan sunaye da siffofin Allah da suka zo a Alƙur’ani da ingantaccen Hadisi ba tare da karkatarwa ko kamanta Shi da halittu ba.',
            detailEnglish:
              'Affirming Allah’s Names and Attributes as revealed in the Qur’an and authentic Sunnah without distortion or likeness to creation.',
          },
        ],
      },
      {
        id: 'tauhidi-2',
        number: 2,
        title: 'The Two Testimonies of Faith (Shahadatayn)',
        hausaTitle: 'Kalmar Shahada Biyu da Ma’anoninsu',
        arabicHighlight:
          'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ',
        arabicLabel: 'The Testimony of Faith',
        hausaSummary:
          'Kalmar "La ilaha illAllah" tana kore cancanta bauta ga kowa banda Allah (Nafi), tana tabbatar da ita ga Allah Shi kaɗai (Ithbat). Shaidar Muhammadu Manzon Allah ne tana nufin biyayya ga umarninsa, gaskata labarinsa, da bauta wa Allah ta hanyar koyarwarsa.',
        englishSummary:
          'La ilaha illAllah negates all false objects of worship and affirms worship exclusively for Allah, while witnessing Muhammad ﷺ as His Messenger means obeying his commands and following his Sunnah.',
        keyPoints: [
          {
            label: 'Conditions of La ilaha illAllah',
            detailHausa:
              'Ilimi da ma’anarta, Yaƙini (rashin shakka), Karɓa da zuciya, Miƙa wuya, Gaskiya, Ikhlasi, da Soyayya ga kalmar da ma’abotanta.',
            detailEnglish:
              'Knowledge, certainty, acceptance, submission, truthfulness, sincerity, and love for Allah and His revelation.',
          },
          {
            label: 'Rights of Messenger Muhammad ﷺ',
            detailHausa:
              'Yi masa biyayya a abin da ya yi umarni, gaskata abin da ya ba da labari, nisantar abin da ya hana, da rashin yin ibada sai da shari’arsa.',
            detailEnglish:
              'Obeying his commands, believing his reports, avoiding what he forbade, and worshipping Allah only as he taught.',
          },
        ],
      },
      {
        id: 'tauhidi-3',
        number: 3,
        title: 'The Six Pillars of Iman',
        hausaTitle: 'Rukunan Imani Guda Shida',
        arabicHighlight:
          'أَنْ تُؤْمِنَ بِاللَّهِ، وَمَلَائِكَتِهِ، وَكُتُبِهِ، وَرُسُلِهِ، وَالْيَوْمِ الْآخِرِ، وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ',
        arabicLabel: 'Hadith of Jibril · Sahih Muslim',
        hausaSummary:
          'Imani cikakke yana tabbatuwa ne da ƙuduri a zuciya, furuci da harshe, da aiki da gaɓɓai; yana ƙaruwa da biyayya kuma yana raguwa da saɓo. Ginshiƙansa shida su ne tushen aƙidar kowane Musulmi.',
        englishSummary:
          'True Iman encompasses conviction of the heart, declaration of the tongue, and righteous action—anchored in the six foundational pillars of belief.',
        keyPoints: [
          {
            label: 'Allah, Angels, Books & Messengers',
            detailHausa:
              'Imani da Allah, Mala’iku halittu masu haske masu biyayya, Littattafan Allah (Alƙur’ani na ƙarshe), da Manzanni tun daga Nuh har Muhammadu ﷺ.',
            detailEnglish:
              'Belief in Allah, His obedient angels, revealed Scriptures culminating in the Qur’an, and all Messengers.',
          },
          {
            label: 'The Last Day & Divine Decree (Qadar)',
            detailHausa:
              'Imani da mutuwa, tambayar kabari, tashi, hisabi, Aljanna da Wuta, da ƙaddarar Allah mai daɗi da akasinsa tare da ɗaukar sababi na halal.',
            detailEnglish:
              'Belief in Resurrection, accountability, Paradise and Hellfire, and Allah’s eternal decree alongside human responsibility.',
          },
        ],
      },
      {
        id: 'tauhidi-4',
        number: 4,
        title: 'Guarding Against Shirk & Innovation',
        hausaTitle: 'Kare Tauhidi Daga Shirka da Bidi’a',
        arabicHighlight:
          'إِنَّ اللَّهَ لَا يَغْفِرُ أَنْ يُشْرَكَ بِهِ وَيَغْفِرُ مَا دُونَ ذَٰلِكَ لِمَنْ يَشَاءُ',
        arabicLabel: 'Surah An-Nisa (4:48)',
        hausaSummary:
          'Shirka (haɗa Allah da wani a cikin bauta ko abin da Ya keɓanta da Shi) ita ce mafi girman zunubi da ke rusa dukkan ayyuka idan mutum bai tuba ba. Haka nan ƙaramar shirka kamar riya tana rage lada.',
        englishSummary:
          'Associating partners with Allah (Major Shirk) invalidates deeds unless repented from before death, while Minor Shirk such as showing off (Riya) corrupts sincerity.',
        keyPoints: [
          {
            label: 'Major Shirk (Ash-Shirk al-Akbar)',
            detailHausa:
              'Kiran wani baya ga Allah a addu’a, yanka ga gumaka ko kaburbura, ko bauta wa wanin Allah; yana fitar da mutum daga Musulunci.',
            detailEnglish:
              'Supplicating to other than Allah, sacrificing to idols, or directing acts of worship to creation.',
          },
          {
            label: 'Minor Shirk (Ash-Shirk al-Asghar)',
            detailHausa:
              'Yin ibada don mutane su gani su yaba (riya), ko rantsuwa da wanin Allah; maganinsa shi ne tsarkake niyya da yawaita neman tsari.',
            detailEnglish:
              'Performing deeds for praise (riya) or swearing by other than Allah; remedied through sincerity and seeking refuge in Allah.',
          },
        ],
      },
    ],
  },
  {
    id: 'tarihi',
    title: 'Islamic History',
    englishSubtitle: 'Islamic History · Seerah',
    description:
      'Key milestones in the life of Prophet Muhammad ﷺ and the era of the Rightly Guided Caliphs.',
    lessons: [
      {
        id: 'tarihi-1',
        number: 1,
        title: 'Makkan Period & Beginning of Revelation',
        hausaTitle: 'Rayuwar Annabi ﷺ a Makka da Fara Saukar Wahayi',
        arabicHighlight:
          'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ۝ خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ',
        arabicLabel: 'First Revelation · Surah Al-Alaq (96:1–2)',
        hausaSummary:
          'An haifi Annabi Muhammadu ﷺ a Makka a Shekarar Giwa (570M). Mutanen Makka sun san shi da "As-Sadiq al-Amin" saboda gaskiyarsa da amanarsa. Yana da shekara 40 wahayi ya fara sauka a Kogon Hira ta hanyar Mala’ika Jibril.',
        englishSummary:
          'Born in Makkah in the Year of the Elephant, Prophet Muhammad ﷺ was renowned as Al-Sadiq Al-Amin (the Truthful and Trustworthy) before receiving the first revelation in Cave Hira at age 40.',
        keyPoints: [
          {
            label: 'First Believers & Secret Da’wah',
            detailHausa:
              'Khadija bint Khuwaylid, Abubakar as-Siddiq, Ali ɗan Abi Talib da Zayd ɗan Haritha su ne farkon masu imani; an yi kira a ɓoye na shekaru uku.',
            detailEnglish:
              'Khadijah, Abu Bakr, Ali, and Zayd (ra) were among the earliest believers during the first three years of discreet calling.',
          },
          {
            label: 'Steadfastness Under Persecution',
            detailHausa:
              'Sahabbai kamar Bilal, Yasir da Sumayya sun jure tsanani saboda Tauhidi, sannan wasu suka yi hijira zuwa Habasha don kare addininsu.',
            detailEnglish:
              'Early Muslims endured severe persecution in Makkah, leading to the protective migration to Abyssinia under King Negus.',
          },
        ],
      },
      {
        id: 'tarihi-2',
        number: 2,
        title: 'Isra wal-Mi’raj & Hijrah to Madinah',
        hausaTitle: 'Isra’i da Mi’iraji da Hijira Zuwa Madina',
        arabicHighlight:
          'سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا مِّنَ الْمَسْجِدِ الْحَرَامِ إِلَى الْمَسْجِدِ الْأَقْصَى',
        arabicLabel: 'Surah Al-Isra (17:1)',
        hausaSummary:
          'Bayan shekarar baƙin ciki (rasuwar Abu Talib da Khadija), Allah Ya girmama Annabi ﷺ da tafiyar Isra’i zuwa Baitul Maqdis da hawa sammai (Mi’iraji) inda aka farlanta salloli biyar. Daga baya ya yi Hijira tare da Abubakar zuwa Madina inda suka kafa al’ummar Musulmi.',
        englishSummary:
          'Following the Year of Sorrow, Allah honored the Prophet ﷺ with the Night Journey and Ascension where the five daily prayers were prescribed, followed by the historic Hijrah to Madinah.',
        keyPoints: [
          {
            label: 'Building Masjid an-Nabawi & Brotherhood',
            detailHausa:
              'Abu na farko da Annabi ﷺ ya yi a Madina shi ne gina Masallaci, haɗa ’yan’uwantaka tsakanin Muhajirun da Ansar, da kafa kundin zaman lafiya.',
            detailEnglish:
              'Upon arriving in Madinah, he established the Prophet’s Mosque, united the Muhajirun and Ansar, and authored the Charter of Madinah.',
          },
        ],
      },
      {
        id: 'tarihi-3',
        number: 3,
        title: 'Turning Points & Conquest of Makkah',
        hausaTitle: 'Manyan Yaƙoƙin Kare Addini da Buɗe Makka',
        hausaSummary:
          'Allah Ya ba wa Musulmi nasara a Yaƙin Badar (shekara ta 2H) duk da ƙarancin yawansu, ya koyar da biyayya a Uhud (3H), da haƙuri a Khandaq (5H). A shekara ta 8H aka buɗe Makka ba tare da zubar da jini ba, Annabi ﷺ ya yafe wa mutanen Makka.',
        englishSummary:
          'From the decisive victory at Badr (2 AH) and lessons of Uhud (3 AH) to the peaceful Conquest of Makkah (8 AH), Islam spread through mercy, justice, and prophetic forgiveness.',
        keyPoints: [
          {
            label: 'Farewell Pilgrimage (Hajjatul Wada’)',
            detailHausa:
              'A shekara ta 10H Annabi ﷺ ya yi huɗubar ban kwana a Arfa yana jaddada kare jini, dukiya, mutunci, haƙƙin mata, da riko da Alƙur’ani da Sunnah.',
            detailEnglish:
              'In 10 AH at Arafah, the Prophet ﷺ delivered his Farewell Sermon affirming human dignity, brotherhood, and adherence to the Qur’an and Sunnah.',
          },
        ],
      },
      {
        id: 'tarihi-4',
        number: 4,
        title: 'The Four Rightly Guided Caliphs',
        hausaTitle: 'Halifofi Huɗu Shiryayyu (Al-Khulafa ar-Rashidun)',
        hausaSummary:
          'Bayan wafatin Annabi ﷺ (11H), sahabbansa mafiya daraja suka jagoranci al’umma bisa adalci da Sunnah har tsawon shekaru 30: Abubakar as-Siddiq, Umar ɗan Khaṭṭāb, Uthman ɗan Affan, da Ali ɗan Abi Talib (ra).',
        englishSummary:
          'For thirty years after the Prophet ﷺ, the four Rightly Guided Caliphs led the Ummah with justice, preserving the Qur’an and expanding Islamic governance.',
        keyPoints: [
          {
            label: 'Abu Bakr as-Siddiq (11–13 AH) & Umar ibn al-Khattab (13–23 AH)',
            detailHausa:
              'Abubakar ya kare haɗin kan Musulunci ya tattara Alƙur’ani; Umar ya kafa tsarin shari’a, baitul mali, kalandar Hijira da adalci.',
            detailEnglish:
              'Abu Bakr preserved unity and compiled the Qur’an; Umar established public institutions, justice courts, and the Hijri calendar.',
          },
          {
            label: 'Uthman ibn Affan (23–35 AH) & Ali ibn Abi Talib (35–40 AH)',
            detailHausa:
              'Uthman ya rarraba kwafin Alƙur’ani guda ɗaya (Mushaf Uthmani) ga garuruwa; Ali ya tsaya a kan ilimi, adalci da hikimar shari’a.',
            detailEnglish:
              'Uthman standardized copies of the Qur’an across Muslim lands; Ali was renowned for deep jurisprudence, courage, and wisdom.',
          },
        ],
      },
    ],
  },
  {
    id: 'tajweedi',
    title: 'Tajweed',
    englishSubtitle: 'Qur’anic Recitation Rules',
    description:
      'Essential rules of Tajweed: articulation points, Noon & Meem Sakinah, Qalqalah, and elongation (Madd).',
    lessons: [
      {
        id: 'tajweedi-1',
        number: 1,
        title: 'Makharij al-Huruf (Articulation Points)',
        hausaTitle: 'Mafitar Haruffan Larabci (Makharij)',
        arabicHighlight: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
        arabicLabel: 'Sahih al-Bukhari 5027',
        hausaSummary:
          'Tajweedi shi ne bayar da hakkin kowane harafi na mafita (Makhraj) da siffarsa yayin karatun Alƙur’ani kamar yadda Annabi ﷺ ya karantar. Akwai manyan wuraren fitar haruffa guda biyar.',
        englishSummary:
          'Tajweed means giving each Arabic letter its rightful articulation point (Makhraj) and characteristics so the Qur’an is recited accurately as revealed.',
        keyPoints: [
          {
            label: '1. Al-Jawf (Oral & Throat Cavity)',
            arabic: 'ا و ي',
            detailHausa:
              'Wurin fitar haruffan jan sauti (Madd) guda uku: Alif, Wawu mai sukun bayan rufa, da Ya mai sukun bayan kasra.',
            detailEnglish:
              'Empty space of throat and mouth producing the three elongated vowel letters (Alif, Waw, Ya).',
          },
          {
            label: '2. Al-Halq (The Throat — 6 Letters)',
            arabic: 'ء هـ · ع ح · غ خ',
            detailHausa:
              'Ƙasan maƙogwaro (ء هـ), tsakiyar maƙogwaro (ع ح), da saman maƙogwaro (غ خ).',
            detailEnglish:
              'Deepest throat (ء هـ), middle throat (ع ح), and upper throat (غ خ).',
          },
          {
            label: '3. Al-Lisan, Ash-Shafatan & Al-Khayshum',
            arabic: 'ق ك ج ش ي ض ل ن ر ط د ت ص ز س ظ ذ ث · ف ب م و',
            detailHausa:
              'Harshe yana fitar da haruffa 18; leɓɓa biyu suna fitar da (ف ب م و); hanci (Khayshum) yana fitar da sautin Ghunnah (النون والميم).',
            detailEnglish:
              'The tongue articulates 18 letters, the lips produce (ف ب م و), and the nasal passage emits Ghunnah.',
          },
        ],
      },
      {
        id: 'tajweedi-2',
        number: 2,
        title: 'Rules of Noon Sakinah (نْ) & Tanween',
        hausaTitle: 'Hukunce-Hukuncen Nun Mai Sukuni da Tanwini',
        hausaSummary:
          'Duk lokacin da Nun mai sukuni (نْ) ko Tanwini (ً ٍ ٌ) suka haɗu da harafi na gaba, hukuncinsu yana kasuwa gida huɗu ne: Izhar, Idgham, Iqlab, da Ikhfa.',
        englishSummary:
          'Whenever an unvoweled Noon (نْ) or Tanween meets the next letter, four distinct rules govern its pronunciation.',
        keyPoints: [
          {
            label: '1. Izhar Halqi (Clear Pronunciation)',
            arabic: 'ء هـ ع ح غ خ',
            detailHausa:
              'Fito da sautin Nun a fili ba tare da jan hanci (ghunnah) ba idan ta haɗu da haruffan maƙogwaro shida (misali: مِنْ خَوْفٍ).',
            detailEnglish:
              'Pronounce Noon clearly without extra nasalization before the six throat letters.',
          },
          {
            label: '2. Idgham (Merging — ي ر م ل و ن)',
            arabic: 'يَرْمَلُونَ',
            detailHausa:
              'Shigar da Nun cikin harafin gaba: tare da ghunnah ga (ي ن م و) kamar (مَن يَعْمَلْ), kuma ba ghunnah ga (ل ر) kamar (مِن رَّبِّهِمْ).',
            detailEnglish:
              'Merge Noon into (ي ن م و) with nasalization, and cleanly into (ل ر) without nasalization.',
          },
          {
            label: '3. Iqlab (Conversion — ب) & 4. Ikhfa (Hiding — 15 letters)',
            arabic: 'مِنْ بَعْدِ · مِن شَرِّ',
            detailHausa:
              'Iqlab: mayar da Nun zuwa Meem mai ghunnah kafin (ب). Ikhfa: ɓoye sautin Nun da ghunnah haraka biyu a sauran haruffa 15.',
            detailEnglish:
              'Iqlab converts Noon into a light Meem before (ب); Ikhfa conceals Noon with a 2-count Ghunnah before the remaining 15 letters.',
          },
        ],
      },
      {
        id: 'tajweedi-3',
        number: 3,
        title: 'Meem Sakinah (مْ) & Ghunnah',
        hausaTitle: 'Hukunce-Hukuncen Mim Mai Sukuni da Gunna',
        hausaSummary:
          'Mim mai sukuni (مْ) tana da hukunce-hukunce uku kacal: Ikhfa Shafawi idan ta haɗu da (ب), Idgham Shafawi idan ta haɗu da (م), da Izhar Shafawi ga sauran haruffa.',
        englishSummary:
          'Unvoweled Meem (مْ) follows three labial rules: Ikhfa Shafawi before Baa, Idgham Shafawi before Meem, and Izhar Shafawi before all other letters.',
        keyPoints: [
          {
            label: 'Ghunnah on Shaddah (نّ / مّ)',
            arabic: 'إِنَّ · ثُمَّ',
            detailHausa:
              'Duk lokacin da Nun ko Mim suka zo da shaddah, wajibi ne a ja sautin hanci (Ghunnah) tsawon haraka biyu.',
            detailEnglish:
              'Whenever Noon or Meem carries a Shaddah (نّ / مّ), hold the nasal Ghunnah sound for two beats.',
          },
        ],
      },
      {
        id: 'tajweedi-4',
        number: 4,
        title: 'Madd (Elongation) & Qalqalah',
        hausaTitle: 'Hukunce-Hukuncen Ja (Madd) da Qalqalah',
        arabicHighlight: 'قُطْبُ جَدٍّ (ق ط ب ج د)',
        arabicLabel: 'The Five Qalqalah Letters',
        hausaSummary:
          'Madd shi ne tsawaita sautin haruffan (ا و ي) gwargwadon haraka 2 zuwa 6. Qalqalah kuwa ita ce girgiza sautin harafi mai sukuni (ق ط ب ج د) domin kada sautinsa ya maƙale.',
        englishSummary:
          'Madd regulates how long vowel letters are held (2 to 6 counts), while Qalqalah gives a crisp echoing bounce to the five letters (ق ط ب ج د) when unvoweled.',
        keyPoints: [
          {
            label: 'Natural Madd (2 counts) vs Secondary Madd (4–6 counts)',
            arabic: 'قَالَ · جَاءَ · الضَّالِّينَ',
            detailHausa:
              'Madd Tabi’i haraka biyu ne (قَالَ); Madd saboda Hamzah (جَاءَ) haraka 4 ko 5 ne; Madd saboda Sukun ko Shaddah (الضَّالِّينَ) haraka 6 ne.',
            detailEnglish:
              'Natural Madd is 2 counts; Madd caused by Hamzah is 4–5 counts; Madd Lazim followed by Shaddah/Sukun is 6 counts.',
          },
          {
            label: 'Qalqalah Levels (Minor & Major)',
            arabic: 'يَقْطَعُونَ · قُلْ هُوَ اللَّهُ أَحَدٌ',
            detailHausa:
              'Ƙaramar Qalqalah a tsakiyar kalma (يَقْطَعُونَ), babbar Qalqalah idan aka tsaya a ƙarshen kalma (أَحَدْ).',
            detailEnglish:
              'Minor bounce when paused mid-word, and stronger bounce when stopping at the end of a verse.',
          },
        ],
      },
    ],
  },
  {
    id: 'arabic',
    title: 'Arabic Learning',
    englishSubtitle: 'Learn Arabic Foundations',
    description:
      'Step-by-step introduction to the Arabic alphabet, short vowels (Harakat), daily phrases, and Qur’anic vocabulary.',
    lessons: [
      {
        id: 'arabic-1',
        number: 1,
        title: 'The 28 Arabic Letters (Al-Huruf al-Hijaiyyah)',
        hausaTitle: 'Haruffan Larabci Ashirin da Takwas (28)',
        arabicHighlight:
          'أ ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن هـ و ي',
        arabicLabel: 'Read from Right to Left',
        hausaSummary:
          'Ana karanta Larabci da rubuta shi daga dama zuwa hagu. Kowane harafi yana da suna da sauti kuma siffarsa takan sauya kaɗan a farko ko tsakiya ko ƙarshen kalma.',
        englishSummary:
          'Arabic is written and read from right to left. Mastering these 28 consonants is the gateway to reading the Qur’an and daily Arabic.',
        keyPoints: [
          {
            label: 'Group 1 (أ – خ)',
            arabic: 'أ (Alif) · ب (Ba) · ت (Ta) · ث (Tha) · ج (Jim) · ح (Ha) · خ (Kha)',
            detailHausa:
              'Bambance tsakanin (ح) mai sanyin maƙogwaro da (خ) mai kauri.',
            detailEnglish:
              'Notice the soft throat sound of Ha (ح) compared to heavy Kha (خ).',
          },
          {
            label: 'Group 2 (د – ض)',
            arabic: 'د (Dal) · ذ (Dhal) · ر (Ra) · ز (Zay) · س (Sin) · ش (Shin) · ص (Sad) · ض (Dad)',
            detailHausa:
              'Haruffan (ص ض) ana furta su da kauri (Tafkhim), sabanin (س د).',
            detailEnglish:
              'Sad (ص) and Dad (ض) are full-mouthed emphatic letters unlike Sin (س) and Dal (د).',
          },
          {
            label: 'Group 3 (ط – ي)',
            arabic: 'ط (Ta) · ظ (Zha) · ع (Ayn) · غ (Ghayn) · ف (Fa) · ق (Qaf) · ك (Kaf) · ل (Lam) · م (Mim) · ن (Nun) · هـ (Ha) · و (Waw) · ي (Ya)',
            detailHausa:
              'Ƙarshen jerin haruffa tare da kula da bambancin (ق) mai zurfin maƙogwaro da (ك).',
            detailEnglish:
              'Deep uvular Qaf (ق) vs light Kaf (ك), and deep throat Ayn (ع).',
          },
        ],
      },
      {
        id: 'arabic-2',
        number: 2,
        title: 'Short Vowels & Reading Marks (Harakat)',
        hausaTitle: 'Wasulla da Alamomin Karatu (Fathah, Kasrah, Dammah)',
        arabicHighlight: 'بَ (ba) · بِ (bi) · بُ (bu) · بْ (b) · بًّا (ban) · بّ (bb)',
        arabicLabel: 'Vowel Sounds on Letter Ba',
        hausaSummary:
          'Wasullan Larabci su ke ba wa harafi motsi da sauti: Fathah (a sama, sauti "a"), Kasrah (a ƙasa, sauti "i"), Dammah (a sama mai lanƙwasa, sauti "u"), da Sukun (rashin motsi).',
        englishSummary:
          'Diacritical marks above and below letters provide clear vowel sounds so any reader can pronounce words accurately.',
        keyPoints: [
          {
            label: 'Fathah (ـَ), Kasrah (ـِ), Dammah (ـُ)',
            arabic: 'كَتَبَ (kataba) · شَرِبَ (shariba) · كُتُبٌ (kutubun)',
            detailHausa:
              'Misali: كَتَبَ (ya rubuta), شَرِبَ (ya sha), كُتُبٌ (littattafai).',
            detailEnglish:
              'Fathah makes an "a" sound, Kasrah an "i" sound, and Dammah an "u" sound.',
          },
          {
            label: 'Shaddah (ـّ) & Tanween (ـً ـٍ ـٌ)',
            arabic: 'رَبٌّ · عِلْمًا · سَلَامٌ',
            detailHausa:
              'Shaddah tana ninka harafi sau biyu; Tanween yana ƙara sautin "n" a ƙarshen suna (an, in, un).',
            detailEnglish:
              'Shaddah doubles the consonant sound; Tanween adds an "-n" ending to indefinite nouns.',
          },
        ],
      },
      {
        id: 'arabic-3',
        number: 3,
        title: 'Everyday Islamic & Conversational Phrases',
        hausaTitle: 'Gaisuwa da Jumlolin Yau da Kullum',
        arabicHighlight: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ',
        arabicLabel: 'Peace Greeting',
        hausaSummary:
          'Fara koyon magana da Larabci ta hanyar amfani da gaisuwa da gajerun kalmomin da Musulmi ke amfani da su kowace rana.',
        englishSummary:
          'Build confidence speaking Arabic by practicing common greetings and polite expressions used daily.',
        keyPoints: [
          {
            label: 'Kayfa haluka? / Ana bikhayr, alhamdulillah',
            arabic: 'كَيْفَ حَالُكَ؟ — أَنَا بِخَيْرٍ، الْحَمْدُ لِلَّهِ',
            detailHausa:
              'Yaya kake? — Ina lafiya lau, godiya ta tabbata ga Allah.',
            detailEnglish:
              'How are you? — I am well, all praise is for Allah.',
          },
          {
            label: 'Ma’as-salamah / Shukran / Afwan',
            arabic: 'مَعَ السَّلَامَةِ · شُكْرًا لَكَ · عَفْوًا',
            detailHausa:
              'Sai an jima (cikin aminci) · Na gode maka · Ba komai / Yi haƙuri.',
            detailEnglish:
              'Go in peace (Goodbye) · Thank you · You are welcome / Excuse me.',
          },
          {
            label: 'Ma ismuka? / Ismi...',
            arabic: 'مَا اسْمُكَ؟ — اسْمِي...',
            detailHausa: 'Mene ne sunanka? — Sunana...',
            detailEnglish: 'What is your name? — My name is...',
          },
        ],
      },
      {
        id: 'arabic-4',
        number: 4,
        title: 'Core Qur’anic & Sunnah Vocabulary',
        hausaTitle: 'Muhimman Kalmomin Alƙur’ani da Sunnah',
        arabicHighlight: 'عِلْمٌ · قَلْبٌ · نُورٌ · رَحْمَةٌ · صَبْرٌ · شُكْرٌ',
        arabicLabel: 'Foundational Words',
        hausaSummary:
          'Sanin ma’anonin kalmomin da suka fi yawa a cikin Alƙur’ani yana taimaka wa ɗalibin ilimi ya fahimci karatunsa kai tsaye.',
        englishSummary:
          'Learning high-frequency Qur’anic words accelerates comprehension during recitation and prayer.',
        keyPoints: [
          {
            label: 'Kitab (كِتَاب) · Ilm (عِلْم) · Huda (هُدًى)',
            detailHausa:
              'Kitab: Littafi · Ilm: Ilimi · Huda: Shiriya.',
            detailEnglish:
              'Kitab: Book · Ilm: Knowledge · Huda: Guidance.',
          },
          {
            label: 'Qalb (قَلْب) · Rahmah (رَحْمَة) · Sabr (صَبْر)',
            detailHausa:
              'Qalb: Zuciya · Rahmah: Rahama da tausayi · Sabr: Haƙuri da juriya.',
            detailEnglish:
              'Qalb: Heart · Rahmah: Mercy · Sabr: Patience and perseverance.',
          },
          {
            label: 'Salah (صَلَاة) · Zakah (زَكَاة) · Jannah (جَنَّة)',
            detailHausa:
              'Salah: Sallah (Addu’a) · Zakah: Zakkah (Tsarki) · Jannah: Aljanna (Lambu).',
            detailEnglish:
              'Salah: Prayer · Zakah: Purification/Charity · Jannah: Paradise/Garden.',
          },
        ],
      },
    ],
  },
];
