export const SHORT_LESSON_TITLES: Record<string, string> = {
  // Tauhidi (14 lessons)
  'tauhidi-01': 'Ma’anar Tauhidi da Falalarsa',
  'tauhidi-02': 'Asali Uku (Usul ath-Thalathah)',
  'tauhidi-03': 'Tauhid ar-Rububiyyah',
  'tauhidi-04': 'Tauhid al-Uluhiyyah',
  'tauhidi-05': 'Sunaye da Siffofin Allah',
  'tauhidi-06': 'Sharuɗɗan Kalmar Shahada',
  'tauhidi-07': 'Nau’o’in Ibada',
  'tauhidi-08': 'Babbar da Ƙaramar Shirka',
  'tauhidi-09': 'Masu Warware Musulunci Goma',
  'tauhidi-10': 'Sihiri, Boka da Camfi',
  'tauhidi-11': 'Ka’idoji Huɗu na Tauhidi',
  'tauhidi-12': 'Rukunan Imani Guda Shida',
  'tauhidi-13': 'Ranar Ƙarshe da Ƙaddara',
  'tauhidi-14': 'Al-Wala wal-Bara da Sunnah',

  // Tarihi (14 lessons)
  'tarihi-01': 'Haifuwar Annabi ﷺ',
  'tarihi-02': 'Samartaka da Auren Khadijah',
  'tarihi-03': 'Saukar Wahayi a Hira',
  'tarihi-04': 'Kira a Bayyane da Habasha',
  'tarihi-05': 'Ta’if, Isra’i da Mi’iraji',
  'tarihi-06': 'Bai’atul Aqaba da Hijira',
  'tarihi-07': 'Kafa Al’ummar Madina',
  'tarihi-08': 'Yaƙin Badar da Uhud',
  'tarihi-09': 'Khandaq da Hudaibiyyah',
  'tarihi-10': 'Khaybar, Makka da Hunayn',
  'tarihi-11': 'Tabuk da Wafatin Annabi ﷺ',
  'tarihi-12': 'Abubakar da Umar (RA)',
  'tarihi-13': 'Uthman da Ali (RA)',
  'tarihi-14': 'Musulunci a Ƙasar Hausa',

  // Tajweedi (14 lessons)
  'tajweedi-01': 'Gabatarwar Ilmin Tajweedi',
  'tajweedi-02': 'Makharij: Jawf da Halq',
  'tajweedi-03': 'Mafitar Harshe (1)',
  'tajweedi-04': 'Harshe (2), Leɓɓa da Hanci',
  'tajweedi-05': 'Siffofi Masu Kishiyoyi',
  'tajweedi-06': 'Siffofi Marasa Kishiya',
  'tajweedi-07': 'Tafkhim da Tarqiq',
  'tajweedi-08': 'Izhar da Idgham',
  'tajweedi-09': 'Iqlab da Ikhfa Haqiqi',
  'tajweedi-10': 'Mim Mai Sukuni da Gunna',
  'tajweedi-11': 'Mutamathilayn da Mutajanisayn',
  'tajweedi-12': 'Madd Tabi’i (Haraka 2)',
  'tajweedi-13': 'Madd Saboda Hamzah da Sukuni',
  'tajweedi-14': 'Waqf, Saktah da Fatiha',

  // Koyon Larabci (14 lessons)
  'arabic-01': 'Haruffan Larabci 28',
  'arabic-02': 'Siffofin Haɗa Haruffa',
  'arabic-03': 'Wasulla, Sukuni da Shaddah',
  'arabic-04': 'Wasulla Masu Tsawo da Al-',
  'arabic-05': 'Suna, Aiki da Harafi',
  'arabic-06': 'Jinsi da Adadin Kalma',
  'arabic-07': 'Wakilin Suna da Tambayoyi',
  'arabic-08': 'Haruffan Jarr da Zarf',
  'arabic-09': 'Lokutan Aiki (Fi’l)',
  'arabic-10': 'Gina Jumla da Idafah',
  'arabic-11': 'Lambobi, Lokaci da Watanni',
  'arabic-12': 'Gaisuwa da Kasuwa',
  'arabic-13': 'Tattaunawa a Masallaci da Gida',
  'arabic-14': 'Kalmomin Alƙur’ani da Hadisi',
};

export function getShortLessonTitle(lessonId: string, fallback: string): string {
  return SHORT_LESSON_TITLES[lessonId] ?? fallback;
}
