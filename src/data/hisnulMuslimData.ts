export type HisnSection =
  | 'Virtues'
  | 'Daily Routine'
  | 'Mosque & Prayer'
  | 'Morning & Evening'
  | 'Protection & Trials'
  | 'Family & Food'
  | 'Travel & Social'
  | 'Travel & Hajj';

export interface DhikrItem {
  id: string;
  number: number;
  arabic: string;
  hausa: string;
  hausaExplanation: string;
  english: string;
  transliteration?: string;
  repeat: number;
}

export interface HisnChapterMeta {
  id: string;
  number: number;
  title: string;
  hausaTitle: string;
  section: HisnSection;
  itemsCount: number;
}

export interface HisnChapter extends HisnChapterMeta {
  items: DhikrItem[];
}

export const HISN_CHAPTERS: HisnChapterMeta[] = [
  {
    "id": "hisn-ch-1",
    "number": 1,
    "title": "Virtues of Remembering Allah (Fadl adh-Dhikr)",
    "hausaTitle": "Falalar Zikiri da Ambaton Allah",
    "section": "Virtues",
    "itemsCount": 12
  },
  {
    "id": "hisn-ch-2",
    "number": 2,
    "title": "Upon Waking Up from Sleep",
    "hausaTitle": "Addu’o’in Tashi Daga Bacci",
    "section": "Daily Routine",
    "itemsCount": 4
  },
  {
    "id": "hisn-ch-3",
    "number": 3,
    "title": "When Putting On Garments",
    "hausaTitle": "Addu’ar Sanya Tufafi",
    "section": "Daily Routine",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-4",
    "number": 4,
    "title": "When Wearing New Clothing",
    "hausaTitle": "Addu’ar Sanya Sabon Tufafi",
    "section": "Daily Routine",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-5",
    "number": 5,
    "title": "Blessing Someone Wearing New Clothes",
    "hausaTitle": "Addu’ar Da Ake Yi Wa Wanda Ya Sanya Sabon Tufafi",
    "section": "Daily Routine",
    "itemsCount": 2
  },
  {
    "id": "hisn-ch-6",
    "number": 6,
    "title": "When Taking Off Garments",
    "hausaTitle": "Abin Da Ake Faɗa Lokacin Cire Tufafi",
    "section": "Daily Routine",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-7",
    "number": 7,
    "title": "Before Entering the Restroom",
    "hausaTitle": "Addu’ar Shiga Banɗaki",
    "section": "Daily Routine",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-8",
    "number": 8,
    "title": "Upon Leaving the Restroom",
    "hausaTitle": "Addu’ar Fita Daga Banɗaki",
    "section": "Daily Routine",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-9",
    "number": 9,
    "title": "Before Performing Ablution (Wudu)",
    "hausaTitle": "Abin Da Ake Faɗa Kafin Alwala",
    "section": "Daily Routine",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-10",
    "number": 10,
    "title": "Upon Completing Ablution (Wudu)",
    "hausaTitle": "Addu’ar Bayan Gama Alwala",
    "section": "Daily Routine",
    "itemsCount": 3
  },
  {
    "id": "hisn-ch-11",
    "number": 11,
    "title": "When Leaving the Home",
    "hausaTitle": "Addu’ar Fita Daga Gida",
    "section": "Daily Routine",
    "itemsCount": 2
  },
  {
    "id": "hisn-ch-12",
    "number": 12,
    "title": "When Entering the Home",
    "hausaTitle": "Addu’ar Shiga Gida",
    "section": "Daily Routine",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-13",
    "number": 13,
    "title": "When Going to the Mosque",
    "hausaTitle": "Addu’ar Tafiya Masallaci",
    "section": "Mosque & Prayer",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-14",
    "number": 14,
    "title": "Upon Entering the Mosque",
    "hausaTitle": "Addu’ar Shiga Masallaci",
    "section": "Mosque & Prayer",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-15",
    "number": 15,
    "title": "Upon Leaving the Mosque",
    "hausaTitle": "Addu’ar Fita Daga Masallaci",
    "section": "Mosque & Prayer",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-16",
    "number": 16,
    "title": "Upon Hearing the Adhan (Call to Prayer)",
    "hausaTitle": "Addu’o’in Lokacin Jin Kiran Sallah (Kiran Sallah)",
    "section": "Mosque & Prayer",
    "itemsCount": 5
  },
  {
    "id": "hisn-ch-17",
    "number": 17,
    "title": "Opening Supplications of Prayer (Istiftah)",
    "hausaTitle": "Addu’o’in Buɗe Sallah (Istiftah)",
    "section": "Mosque & Prayer",
    "itemsCount": 6
  },
  {
    "id": "hisn-ch-18",
    "number": 18,
    "title": "During Bowing in Prayer (Ruku)",
    "hausaTitle": "Zikirorin Cikin Ruku’i",
    "section": "Mosque & Prayer",
    "itemsCount": 5
  },
  {
    "id": "hisn-ch-19",
    "number": 19,
    "title": "Upon Rising from Bowing (Ruku)",
    "hausaTitle": "Addu’o’in Ɗagowa Daga Ruku’i",
    "section": "Mosque & Prayer",
    "itemsCount": 3
  },
  {
    "id": "hisn-ch-20",
    "number": 20,
    "title": "During Prostration (Sujud)",
    "hausaTitle": "Addu’o’in Cikin Sujjada",
    "section": "Mosque & Prayer",
    "itemsCount": 7
  },
  {
    "id": "hisn-ch-21",
    "number": 21,
    "title": "Sitting Between the Two Prostrations",
    "hausaTitle": "Addu’o’in Zama Tsakanin Sujjada Biyu",
    "section": "Mosque & Prayer",
    "itemsCount": 2
  },
  {
    "id": "hisn-ch-22",
    "number": 22,
    "title": "During Prostration of Qur’an Recitation",
    "hausaTitle": "Addu’ar Sujjadar Tilawar Alƙur’ani",
    "section": "Mosque & Prayer",
    "itemsCount": 2
  },
  {
    "id": "hisn-ch-23",
    "number": 23,
    "title": "Sitting for At-Tashahhud in Prayer",
    "hausaTitle": "Addu’ar Tahiyya (Tashahhud) a Cikin Sallah",
    "section": "Mosque & Prayer",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-24",
    "number": 24,
    "title": "Sending Blessings on the Prophet ﷺ After Tashahhud",
    "hausaTitle": "Salati Ga Annabi ﷺ Bayan Tahiyya",
    "section": "Mosque & Prayer",
    "itemsCount": 2
  },
  {
    "id": "hisn-ch-25",
    "number": 25,
    "title": "Supplications After the Final Tashahhud Before Salam",
    "hausaTitle": "Addu’o’in Bayan Tahiyyar Ƙarshe Kafin Sallama",
    "section": "Mosque & Prayer",
    "itemsCount": 11
  },
  {
    "id": "hisn-ch-26",
    "number": 26,
    "title": "Adhkar After Completing the Prayer",
    "hausaTitle": "Zikirori da Addu’o’in Bayan Sallama",
    "section": "Mosque & Prayer",
    "itemsCount": 8
  },
  {
    "id": "hisn-ch-27",
    "number": 27,
    "title": "Prayer of Seeking Counsel (Istikharah)",
    "hausaTitle": "Addu’ar Sallar Istikhara (Neman Zaɓin Allah)",
    "section": "Mosque & Prayer",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-28",
    "number": 28,
    "title": "Morning and Evening Adhkar",
    "hausaTitle": "Zikirorin Safiya da Maraice",
    "section": "Morning & Evening",
    "itemsCount": 24
  },
  {
    "id": "hisn-ch-29",
    "number": 29,
    "title": "Supplications Before Sleeping",
    "hausaTitle": "Addu’o’i da Zikirori Kafin Bacci",
    "section": "Morning & Evening",
    "itemsCount": 13
  },
  {
    "id": "hisn-ch-30",
    "number": 30,
    "title": "When Turning Over During the Night",
    "hausaTitle": "Addu’ar Juyawa Cikin Dare Yayin Bacci",
    "section": "Morning & Evening",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-31",
    "number": 31,
    "title": "When Frightened or Restless in Sleep",
    "hausaTitle": "Addu’ar Tsoro ko Firgita Cikin Bacci",
    "section": "Morning & Evening",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-32",
    "number": 32,
    "title": "Upon Seeing a Good Dream or Nightmare",
    "hausaTitle": "Abin Da Ake Yi Idan An Ga Mummunan Mafarki",
    "section": "Morning & Evening",
    "itemsCount": 2
  },
  {
    "id": "hisn-ch-33",
    "number": 33,
    "title": "Supplications for Qunut in Witr Prayer",
    "hausaTitle": "Addu’ar Qunuti a Cikin Sallar Wutiri",
    "section": "Mosque & Prayer",
    "itemsCount": 3
  },
  {
    "id": "hisn-ch-34",
    "number": 34,
    "title": "Immediately After Witr Prayer",
    "hausaTitle": "Zikirin Bayan Sallar Wutiri",
    "section": "Mosque & Prayer",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-35",
    "number": 35,
    "title": "In Times of Worry and Grief",
    "hausaTitle": "Addu’o’in Yaye Damuwa da Baƙin Ciki",
    "section": "Protection & Trials",
    "itemsCount": 2
  },
  {
    "id": "hisn-ch-36",
    "number": 36,
    "title": "In Times of Severe Anguish and Distress",
    "hausaTitle": "Addu’o’in Tsananin Bakin Ciki da Ƙunci",
    "section": "Protection & Trials",
    "itemsCount": 4
  },
  {
    "id": "hisn-ch-37",
    "number": 37,
    "title": "When Facing an Adversary or Powerful Ruler",
    "hausaTitle": "Addu’o’in Haɗuwa da Maƙiyi ko Shugaba Mai Iko",
    "section": "Protection & Trials",
    "itemsCount": 3
  },
  {
    "id": "hisn-ch-38",
    "number": 38,
    "title": "Protection Against Oppressive Rulers",
    "hausaTitle": "Addu’ar Tsoron Zaluncin Shugaba",
    "section": "Protection & Trials",
    "itemsCount": 2
  },
  {
    "id": "hisn-ch-39",
    "number": 39,
    "title": "Supplication Against an Enemy",
    "hausaTitle": "Addu’a Akan Maƙiya",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-40",
    "number": 40,
    "title": "When Fearing Harm from People",
    "hausaTitle": "Addu’ar Wanda Ya Tsoraci Wasu Mutane",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-41",
    "number": 41,
    "title": "When Afflicted by Doubts in Faith",
    "hausaTitle": "Addu’ar Wanda Waswasi Ya Same Shi a Imani",
    "section": "Protection & Trials",
    "itemsCount": 3
  },
  {
    "id": "hisn-ch-42",
    "number": 42,
    "title": "Supplications for Paying Off Debt",
    "hausaTitle": "Addu’o’in Biyan Bashi",
    "section": "Protection & Trials",
    "itemsCount": 2
  },
  {
    "id": "hisn-ch-43",
    "number": 43,
    "title": "Against Satan’s Distractions in Prayer & Recitation",
    "hausaTitle": "Addu’ar Waswasin Shaiɗan Cikin Sallah da Karatu",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-44",
    "number": 44,
    "title": "When an Affair Becomes Difficult",
    "hausaTitle": "Addu’ar Lokacin Da Abu Ya Yi Wuya",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-45",
    "number": 45,
    "title": "What to Say and Do After Committing a Sin",
    "hausaTitle": "Abin Da Ake Faɗa da Yi Idan An Yi Zunubi",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-46",
    "number": 46,
    "title": "Driving Away Shaytan and His Whisperings",
    "hausaTitle": "Addu’o’in Kore Shaiɗan da Waswasinsa",
    "section": "Protection & Trials",
    "itemsCount": 3
  },
  {
    "id": "hisn-ch-47",
    "number": 47,
    "title": "When Displeased or Overcome by an Outcome",
    "hausaTitle": "Abin Da Ake Faɗa Idan Abu Ya Fi Ƙarfi ko Ya Ƙi Yiwuwa",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-48",
    "number": 48,
    "title": "Congratulating New Parents and Their Reply",
    "hausaTitle": "Addu’ar Taya Murnar Haihuwa da Amsarta",
    "section": "Family & Food",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-49",
    "number": 49,
    "title": "Seeking Allah’s Protection for Children",
    "hausaTitle": "Addu’ar Neman Tsarin Allah Ga Yara",
    "section": "Family & Food",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-50",
    "number": 50,
    "title": "When Visiting the Sick",
    "hausaTitle": "Addu’o’in Gaida Marar Lafiya",
    "section": "Protection & Trials",
    "itemsCount": 2
  },
  {
    "id": "hisn-ch-51",
    "number": 51,
    "title": "Virtue of Visiting the Sick",
    "hausaTitle": "Falalar Gaida Marar Lafiya",
    "section": "Virtues",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-52",
    "number": 52,
    "title": "Supplications of the Critically Ill Patient",
    "hausaTitle": "Addu’ar Marar Lafiyar Da Ya Yanke Ƙaunar Rayuwa",
    "section": "Protection & Trials",
    "itemsCount": 3
  },
  {
    "id": "hisn-ch-53",
    "number": 53,
    "title": "Prompting the Dying Person (Talqin)",
    "hausaTitle": "Koyar da Kalmar Shahada Ga Mai Jin Mutuwa",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-54",
    "number": 54,
    "title": "When Calamity or Tragedy Strikes",
    "hausaTitle": "Addu’ar Lokacin Masifa da Rashi",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-55",
    "number": 55,
    "title": "When Closing the Eyes of the Deceased",
    "hausaTitle": "Addu’ar Rufe Idon Mamaci",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-56",
    "number": 56,
    "title": "Supplications for the Deceased in Funeral Prayer",
    "hausaTitle": "Addu’o’in Sallar Jana’iza Ga Mamaci",
    "section": "Protection & Trials",
    "itemsCount": 4
  },
  {
    "id": "hisn-ch-57",
    "number": 57,
    "title": "Supplications for a Child in Funeral Prayer",
    "hausaTitle": "Addu’ar Sallar Jana’iza Ga Ƙaramin Yaro",
    "section": "Protection & Trials",
    "itemsCount": 2
  },
  {
    "id": "hisn-ch-58",
    "number": 58,
    "title": "Offering Condolences to the Bereaved",
    "hausaTitle": "Addu’ar Ta’aziyya Ga Iyalan Mamaci",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-59",
    "number": 59,
    "title": "When Placing the Deceased in the Grave",
    "hausaTitle": "Addu’ar Sanya Mamaci a Cikin Kabari",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-60",
    "number": 60,
    "title": "After Burying the Deceased",
    "hausaTitle": "Addu’ar Bayan An Binne Mamaci",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-61",
    "number": 61,
    "title": "When Visiting Graves",
    "hausaTitle": "Addu’ar Ziyartar Kaburbura",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-62",
    "number": 62,
    "title": "When the Wind Blows",
    "hausaTitle": "Addu’o’in Lokacin Busowar Iska",
    "section": "Protection & Trials",
    "itemsCount": 2
  },
  {
    "id": "hisn-ch-63",
    "number": 63,
    "title": "Upon Hearing Thunder",
    "hausaTitle": "Addu’ar Jin Tsawa",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-64",
    "number": 64,
    "title": "Supplications for Rain (Istisqa)",
    "hausaTitle": "Addu’o’in Neman Ruwan Sama",
    "section": "Protection & Trials",
    "itemsCount": 3
  },
  {
    "id": "hisn-ch-65",
    "number": 65,
    "title": "When It Rains",
    "hausaTitle": "Addu’ar Lokacin Saukar Ruwan Sama",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-66",
    "number": 66,
    "title": "After the Rain Falls",
    "hausaTitle": "Zikirin Bayan Saukar Ruwan Sama",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-67",
    "number": 67,
    "title": "When Asking for Excessive Rain to Subside",
    "hausaTitle": "Addu’ar Tsayar da Yawan Ruwan Sama",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-68",
    "number": 68,
    "title": "Upon Sighting the New Crescent Moon",
    "hausaTitle": "Addu’ar Ganin Sabon Wata",
    "section": "Daily Routine",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-69",
    "number": 69,
    "title": "Upon Breaking the Fast (Iftar)",
    "hausaTitle": "Addu’o’in Buɗa Baki (Shan Ruwa)",
    "section": "Family & Food",
    "itemsCount": 2
  },
  {
    "id": "hisn-ch-70",
    "number": 70,
    "title": "Before Eating or Drinking",
    "hausaTitle": "Addu’o’in Kafin Cin Abinci ko Sha",
    "section": "Family & Food",
    "itemsCount": 2
  },
  {
    "id": "hisn-ch-71",
    "number": 71,
    "title": "After Completing a Meal",
    "hausaTitle": "Addu’o’in Bayan Cin Abinci",
    "section": "Family & Food",
    "itemsCount": 2
  },
  {
    "id": "hisn-ch-72",
    "number": 72,
    "title": "Guest’s Supplication for the Host",
    "hausaTitle": "Addu’ar Baƙo Ga Mai Masaukinsa",
    "section": "Family & Food",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-73",
    "number": 73,
    "title": "For Someone Who Offers Food or Drink",
    "hausaTitle": "Addu’a Ga Wanda Ya Ba Ka Abin Sha ko Abinci",
    "section": "Family & Food",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-74",
    "number": 74,
    "title": "For a Household Hosting One Breaking Fast",
    "hausaTitle": "Addu’a Ga Gidan Da Aka Yi Buɗa Baki a Cikinsa",
    "section": "Family & Food",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-75",
    "number": 75,
    "title": "When Fasting and Invited to a Meal",
    "hausaTitle": "Abin Da Mai Azumi Zai Yi Idan Aka Gayyace Shi Abinci",
    "section": "Family & Food",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-76",
    "number": 76,
    "title": "When Insulted While Fasting",
    "hausaTitle": "Abin Da Mai Azumi Zai Ce Idan Wani Ya Zage Shi",
    "section": "Family & Food",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-77",
    "number": 77,
    "title": "Upon Seeing Early Harvest or Fresh Fruit",
    "hausaTitle": "Addu’ar Ganin Sabon Amfani ko ’Ya’yan Itace",
    "section": "Family & Food",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-78",
    "number": 78,
    "title": "Etiquette and Supplications for Sneezing",
    "hausaTitle": "Addu’o’i da Ladubban Atishawa",
    "section": "Travel & Social",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-79",
    "number": 79,
    "title": "Reply When a Non-Muslim Sneezes and Praises Allah",
    "hausaTitle": "Amsar Wanda Ba Musulmi Ba Idan Ya Yi Atishawa Ya Gode Wa Allah",
    "section": "Travel & Social",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-80",
    "number": 80,
    "title": "Congratulating the Newlywed",
    "hausaTitle": "Addu’ar Taya Murna Ga Ango da Amarya",
    "section": "Family & Food",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-81",
    "number": 81,
    "title": "Spouse’s Supplication on the Wedding Night",
    "hausaTitle": "Addu’ar Ango a Daren Farko ko Lokacin Siyan Dabba",
    "section": "Family & Food",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-82",
    "number": 82,
    "title": "Before Marital Intimacy",
    "hausaTitle": "Addu’ar Kafin Saduwa da Iyali",
    "section": "Family & Food",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-83",
    "number": 83,
    "title": "When Feeling Angry",
    "hausaTitle": "Addu’ar Lokacin Fushi",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-84",
    "number": 84,
    "title": "Upon Seeing Someone Tested by Affliction",
    "hausaTitle": "Addu’ar Ganin Wanda Aka Jarraba da Wata Masifa",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-85",
    "number": 85,
    "title": "What to Recite in a Gathering",
    "hausaTitle": "Zikirin Da Ake Yi Cikin Majalisi (Zama)",
    "section": "Travel & Social",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-86",
    "number": 86,
    "title": "Closing a Gathering (Kaffarat al-Majlis)",
    "hausaTitle": "Addu’ar Kammala Zama (Kaffaratul Majlis)",
    "section": "Travel & Social",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-87",
    "number": 87,
    "title": "Reply to One Saying: May Allah Forgive You",
    "hausaTitle": "Amsar Wanda Ya Ce Maka: Allah Ya Gafarta Maka",
    "section": "Travel & Social",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-88",
    "number": 88,
    "title": "Thanking Someone Who Does Good to You",
    "hausaTitle": "Addu’ar Ga Wanda Ya Yi Maka Alheri",
    "section": "Travel & Social",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-89",
    "number": 89,
    "title": "Protection Against the Trial of Dajjal",
    "hausaTitle": "Addu’ar Neman Tsari Daga Fitinar Dujal",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-90",
    "number": 90,
    "title": "Reply When Told: I Love You for Allah’s Sake",
    "hausaTitle": "Amsar Wanda Ya Ce: Ina Son Ka Saboda Allah",
    "section": "Travel & Social",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-91",
    "number": 91,
    "title": "For Someone Who Offers You Wealth",
    "hausaTitle": "Addu’a Ga Wanda Ya Miƙa Maka Dukiyarsa",
    "section": "Travel & Social",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-92",
    "number": 92,
    "title": "When Repaying a Debt",
    "hausaTitle": "Addu’a Ga Wanda Ya Ba Ka Bashi Lokacin Biya",
    "section": "Travel & Social",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-93",
    "number": 93,
    "title": "Seeking Refuge from Hidden Polytheism (Shirk)",
    "hausaTitle": "Addu’ar Tsoron Shirka (Ɓoyayyiya da ta Zahiri)",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-94",
    "number": 94,
    "title": "Reply to: May Allah Bless You",
    "hausaTitle": "Amsar Wanda Ya Ce: Allah Ya Sa Maka Albarka",
    "section": "Travel & Social",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-95",
    "number": 95,
    "title": "Seeking Protection Against Evil Omens",
    "hausaTitle": "Addu’ar Kori Mummunan Camfi (Ṭiyarah)",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-96",
    "number": 96,
    "title": "When Boarding a Vehicle or Mount",
    "hausaTitle": "Addu’ar Hawa Mota ko Abin Hawa",
    "section": "Travel & Hajj",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-97",
    "number": 97,
    "title": "Supplication for Beginning a Journey",
    "hausaTitle": "Addu’ar Fita Tafiya",
    "section": "Travel & Hajj",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-98",
    "number": 98,
    "title": "Upon Entering a Town or City",
    "hausaTitle": "Addu’ar Shiga Gari ko Birni",
    "section": "Travel & Hajj",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-99",
    "number": 99,
    "title": "Upon Entering a Marketplace",
    "hausaTitle": "Addu’ar Shiga Kasuwa",
    "section": "Travel & Hajj",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-100",
    "number": 100,
    "title": "When a Vehicle or Mount Stumbles",
    "hausaTitle": "Addu’ar Lokacin Da Abin Hawa Ya Yi Tuntuɓe ko Ya Kasa",
    "section": "Travel & Hajj",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-101",
    "number": 101,
    "title": "Traveler’s Prayer for Those Left Behind",
    "hausaTitle": "Addu’ar Matafiyi Ga Waɗanda Ya Bari a Gida",
    "section": "Travel & Hajj",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-102",
    "number": 102,
    "title": "Resident’s Prayer for the Traveler",
    "hausaTitle": "Addu’ar Mazaunin Gida Ga Matafiyi",
    "section": "Travel & Hajj",
    "itemsCount": 2
  },
  {
    "id": "hisn-ch-103",
    "number": 103,
    "title": "Takbir and Tasbih During a Journey",
    "hausaTitle": "Kabbara da Tasbihi Yayin Tafiya (Hawa da Sauka)",
    "section": "Travel & Hajj",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-104",
    "number": 104,
    "title": "Traveler’s Supplication at Dawn",
    "hausaTitle": "Addu’ar Matafiyi a Lokacin Asuba (Sahur)",
    "section": "Travel & Hajj",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-105",
    "number": 105,
    "title": "When Stopping to Rest Along a Journey",
    "hausaTitle": "Addu’ar Sauka a Wani Wuri Yayin Tafiya",
    "section": "Travel & Hajj",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-106",
    "number": 106,
    "title": "Upon Returning from a Journey",
    "hausaTitle": "Addu’ar Dawowa Daga Tafiya",
    "section": "Travel & Hajj",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-107",
    "number": 107,
    "title": "Upon Receiving Pleasing or Displeasing News",
    "hausaTitle": "Abin Da Ake Faɗa Idan Labari Mai Daɗi ko Marar Daɗi Ya Zo",
    "section": "Daily Routine",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-108",
    "number": 108,
    "title": "Excellence of Sending Blessings on the Prophet ﷺ",
    "hausaTitle": "Falalar Yin Salati Ga Annabi ﷺ",
    "section": "Virtues",
    "itemsCount": 5
  },
  {
    "id": "hisn-ch-109",
    "number": 109,
    "title": "Spreading the Greeting of Peace (Salam)",
    "hausaTitle": "Falalar Yaɗa Sallama a Tsakanin Musulmi",
    "section": "Travel & Social",
    "itemsCount": 3
  },
  {
    "id": "hisn-ch-110",
    "number": 110,
    "title": "Replying to a Non-Muslim’s Greeting",
    "hausaTitle": "Yadda Ake Amsa Sallamar Wanda Ba Musulmi Ba",
    "section": "Travel & Social",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-111",
    "number": 111,
    "title": "Upon Hearing a Rooster Crow or Donkey Bray",
    "hausaTitle": "Addu’ar Jin Carar Zakara ko Kukan Jaki",
    "section": "Daily Routine",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-112",
    "number": 112,
    "title": "Upon Hearing Dogs Barking at Night",
    "hausaTitle": "Addu’ar Jin Haushin Karnuka da Daddare",
    "section": "Daily Routine",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-113",
    "number": 113,
    "title": "Praying for Someone You Have Wronged in Speech",
    "hausaTitle": "Addu’a Ga Wanda Ka Zaga ko Ka Yi Masa Ba Daɗi",
    "section": "Travel & Social",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-114",
    "number": 114,
    "title": "Proper Etiquette When Praising a Muslim",
    "hausaTitle": "Ladabin Yabon Musulmi Ga Ɗan’uwansa",
    "section": "Travel & Social",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-115",
    "number": 115,
    "title": "What to Say When One Is Praised",
    "hausaTitle": "Addu’ar Wanda Mutane Suka Yabe Shi",
    "section": "Travel & Social",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-116",
    "number": 116,
    "title": "The Talbiyah of the Pilgrim (Hajj & Umrah)",
    "hausaTitle": "Talbiyyar Mai Yin Hajji ko Umrah",
    "section": "Travel & Hajj",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-117",
    "number": 117,
    "title": "Saying Takbir When Passing the Black Stone",
    "hausaTitle": "Yin Kabbara Lokacin Wucewa Ta Hajarul Aswad",
    "section": "Travel & Hajj",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-118",
    "number": 118,
    "title": "Between the Yemeni Corner and the Black Stone",
    "hausaTitle": "Addu’ar Tsakanin Rukunin Yamani da Hajarul Aswad",
    "section": "Travel & Hajj",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-119",
    "number": 119,
    "title": "While Standing Upon Mount Safa and Marwah",
    "hausaTitle": "Addu’ar Tsayawa a Kan Dutsen Safa da Marwa",
    "section": "Travel & Hajj",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-120",
    "number": 120,
    "title": "Supplication on the Day of Arafah",
    "hausaTitle": "Addu’ar Ranar Arfa",
    "section": "Travel & Hajj",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-121",
    "number": 121,
    "title": "Remembrance at Al-Mash’ar al-Haram (Muzdalifah)",
    "hausaTitle": "Zikiri a Wurin Mash’aril Haram (Muzdalifah)",
    "section": "Travel & Hajj",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-122",
    "number": 122,
    "title": "Takbir When Stoning the Jamarat Pillars",
    "hausaTitle": "Yin Kabbara Yayin Jifan Shaiɗan (Jamarat)",
    "section": "Travel & Hajj",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-123",
    "number": 123,
    "title": "Upon Hearing Startling or Amazing News",
    "hausaTitle": "Zikirin Lokacin Mamaki ko Al’ajabi",
    "section": "Daily Routine",
    "itemsCount": 2
  },
  {
    "id": "hisn-ch-124",
    "number": 124,
    "title": "Prostration of Gratitude for Glad Tidings",
    "hausaTitle": "Sujjadar Godiya Ga Allah Idan Farin Ciki Ya Sameta",
    "section": "Daily Routine",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-125",
    "number": 125,
    "title": "When Feeling Pain Anywhere in the Body",
    "hausaTitle": "Addu’ar Jin Ciwo a Jiki",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-126",
    "number": 126,
    "title": "When Fearing One’s Gaze May Cause Evil Eye",
    "hausaTitle": "Addu’ar Tsoron Kama Wani Abu da Bakin Ido (Baki)",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-127",
    "number": 127,
    "title": "What to Say When Feeling Frightened",
    "hausaTitle": "Abin Da Ake Faɗa Lokacin Tsoro",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-128",
    "number": 128,
    "title": "When Slaughtering or Offering a Sacrifice",
    "hausaTitle": "Addu’ar Yanka ko Layya",
    "section": "Family & Food",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-129",
    "number": 129,
    "title": "Repelling the Plots of Rebellious Devils",
    "hausaTitle": "Addu’ar Ture Makircin Miyagun Shaiɗanu",
    "section": "Protection & Trials",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-130",
    "number": 130,
    "title": "Seeking Forgiveness and Repentance (Istighfar)",
    "hausaTitle": "Tuba da Neman Gafarar Allah (Istighfari)",
    "section": "Virtues",
    "itemsCount": 6
  },
  {
    "id": "hisn-ch-131",
    "number": 131,
    "title": "How the Prophet ﷺ Counted His Tasbih",
    "hausaTitle": "Yadda Annabi ﷺ Ya Kasance Yana Ƙirga Tasbihi",
    "section": "Virtues",
    "itemsCount": 1
  },
  {
    "id": "hisn-ch-132",
    "number": 132,
    "title": "Evening Etiquette and Safeguarding the Home",
    "hausaTitle": "Ladubban Maraice da Kare Gida da Iyali",
    "section": "Daily Routine",
    "itemsCount": 1
  }
];

export const BUNDLED_HISN_CHAPTER_ONE: HisnChapter = {
  "id": "hisn-ch-1",
  "number": 1,
  "title": "Virtues of Remembering Allah (Fadl adh-Dhikr)",
  "hausaTitle": "Falalar Zikiri da Ambaton Allah",
  "section": "Virtues",
  "itemsCount": 12,
  "items": [
    {
      "id": "hisn-254",
      "number": 1,
      "arabic": "قَالَ صلى الله عليه وسلم مَنْ قَالَ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ فِي يَوْمٍ مِائَةَ مَرَّةٍ حُطَّتْ خَطَايَاهُ وَلَوْ كَانَتْ مِثْلَ زَبَدِ الْبَحْر.",
      "hausa": "Manzon Allah ﷺ ya ce: \"Duk wanda ya faɗi 'Subhanallahi wa bihamdihi' (Tsarki ya tabbata ga Allah tare da godiya gare Shi) sau ɗari a rana, za a shafe laifuffukansa ko da sun kai yawan kumfar teku.\"",
      "hausaExplanation": "Wannan zikiri yana da sauƙin faɗa a harshe amma yana da nauyi mai girma wajen kankare ƙananan zunubai. Ana karanta shi da safe ko da rana sau 100.",
      "english": "(Whoever says:(How perfect Allah is and I praise Him.) a hundred times during the day, his sins are wiped away, even if they are like the foam of the sea.)",
      "transliteration": "(Whoever says:(Subhanal-lahi wabihamdih.) a hundred times during the day, his sins are wiped away, even if they are like the foam of the sea.)",
      "repeat": 100
    },
    {
      "id": "hisn-255",
      "number": 2,
      "arabic": "وَقَالَ صلى الله عليه وسلم: مَنْ قَالَ لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ، وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ عَشْرَ مِرَارٍ، كَانَ كَمَنْ أَعْتَقَ أَرْبَعَةَ أَنْفُسٍ مِنْ وَلَدِ إِسْمَاعِيلَ.",
      "hausa": "Abu Hurayrah (Allah ya ƙara masa yarda) ya ruwaito cewa Manzon Allah ﷺ ya ce: \"Duk wanda ya faɗi: 'La ilaha illallahu wahdahu la sharika lah, lahul mulku wa lahul hamdu wa huwa ala kulli shay'in qadir' sau ɗari a rana, zai samu ladan 'yanta bayi goma, a rubuta masa kyawawan ayyuka ɗari, a shafe masa munana ɗari, kuma zai zama kariya gare shi daga Shaiɗan a wannan ranar har zuwa maraice; kuma babu wanda zai zo da abin da ya fi shi sai wanda ya aikata fiye da haka.\" (A wata ruwaya ta 10: kamar ya 'yanta bayi huɗu daga 'ya'yan Isma'ila).",
      "hausaExplanation": "Wannan zikiri yana koya mana Tauhidi da godiya tare da ba da kariya ta yau da kullum daga sharrin Shaiɗan. Ko sau 100 a rana ko sau 10 yana da lada mai ɗumbin yawa.",
      "english": "(Abu Hurayrah reported that the Messenger of Allah said: ‘Whoever says: (None has the right to be worshipped except Allah, alone, without partner. To Him belongs all sovereignty and praise and He is over all things omnipotent.) a hundred times during the day, has the reward of freeing ten slaves, a hundred good deeds are recorded for him and a hundred bad deeds are wiped away and he has gained refuge from the devil that day until evening and none shall come with anything better except someone who has done more.)",
      "transliteration": "(Abu Hurayrah reported that the Messenger of Allah said: ‘Whoever says: (La ilaha illal-lahu wahdahu la shareeka lah, lahul-mulku walahul-hamd, wahuwa `ala kulli shayin qadeer.) a hundred times during the day, has the reward of freeing ten slaves, a hundred good deeds are recorded for him and a hundred bad deeds are wiped away and he has gained refuge from the devil that day until evening and none shall come with anything better except someone who has done more.)",
      "repeat": 10
    },
    {
      "id": "hisn-256",
      "number": 3,
      "arabic": "وَقَالَ صلى الله عليه وسلم: كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحانَ اللَّهِ الْعَظِيمِ.",
      "hausa": "Annabi ﷺ ya ce: \"Kalmomi biyu ne masu sauƙi a kan harshe, masu nauyi a kan ma'auni, kuma masu soyuwa ga Allah Mai Rahama: 'Subhanallahi wa bihamdihi, Subhanallahil Azim' (Tsarki ya tabbata ga Allah tare da yabonSa, Tsarki ya tabbata ga Allah Mai Girma).\"",
      "hausaExplanation": "Wannan tasbihi ya fi dacewa a yawaita shi a kowane lokaci domin yana nauyaya ma'aunin kyawawan ayyuka Ranar Alƙiyama kuma Allah Yana ƙaunar mai yinsa.",
      "english": "(Aboo Hurayrah reported that the Messenger of Allah said:’(There are) Two words, (which are ) light on the tongue, heavy on the Scale and beloved to The Most Gracious: (How perfect Allah is and I praise Him. How perfect Allah is, The Supreme.\"",
      "transliteration": "(Aboo Hurayrah reported that the Messenger of Allah said:’(There are) Two words, (which are ) light on the tongue, heavy on the Scale and beloved to The Most Gracious: (Subhanal-lahi wabihamdih, wasubhanal-lahil-`atheem.\"",
      "repeat": 1
    },
    {
      "id": "hisn-257",
      "number": 4,
      "arabic": "وَقَالَ صلى الله عليه وسلم: لَأَنْ أَقُولَ سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلاَ إِلَهَ إِلاَّ اللَّهُ، وَاللَّهُ أَكْبَرُ، أَحَبُّ إِلَيَّ مِمَّا طَلَعَتْ عَلَيْهِ الشَّمسُ.",
      "hausa": "Annabi ﷺ ya ce: \"In faɗi 'Subhanallahi, walhamdulillahi, wa la ilaha illallahu, wallahu akbar' ya fi soyuwa a gare ni fiye da duk abin da rana ta fito a kansa (wato duniya da abin da ke cikinta).\"",
      "hausaExplanation": "Waɗannan kalmomi huɗu su ne mafi falalar zikiri bayan Alƙur'ani kuma sun fi dukkan dukiyar duniya daraja a wurin Allah.",
      "english": "(Aboo Hurayrah reported that the Messenger of Allah said: ‘Saying: (How perfect Allah is, and all praise is for Allah. None has the right to be worshipped except Allah, and Allah is the greatest.) is more beloved to me than everything the sun has risen over.)",
      "transliteration": "(Aboo Hurayrah reported that the Messenger of Allah said: ‘Saying: (Subhanal-lah, walhamdu lillah, la ilaha illal-lah wallahu akbar.) is more beloved to me than everything the sun has risen over.)",
      "repeat": 1
    },
    {
      "id": "hisn-258",
      "number": 5,
      "arabic": "وَقَالَ صلى الله عليه وسلم: أَيَعْجِزُ أَحَدُكُم أَنْ يَكْسِبَ كُلَّ يَوْمٍ أَلْفَ حَسَنَةٍ فَسَأَلَهُ سَائِلٌ مِنْ جُلَسَائِهِ كَيْفَ يَكْسِبُ أَحَدُنَا أَلْفَ حَسَنَةٍ؟ قَالَ: يُسَبِّحُ مِائَةَ تَسْبِيحَةٍ، فَيُكتَبُ لَهُ أَلْفُ حَسَنَةٍ أَوْ يُحَطُّ عَنْهُ أَلْفُ خَطِيئَةٍ.",
      "hausa": "Sa'd (Allah ya ƙara masa yarda) ya ce: Muna zaune wurin Manzon Allah ﷺ sai ya ce: \"Shin ɗayanku zai kasa samun kyawawan ayyuka dubu a kowace rana?\" Sai wani ya tambaya: \"Ta yaya zai samu lada dubu?\" Ya ce: \"Ya yi tasbihi (Subhanallah) sau ɗari, za a rubuta masa lada dubu ko a kankare masa zunubi dubu.\"",
      "hausaExplanation": "Saboda kowane kyakkyawan aiki ana rubanya shi ninki goma (100 × 10 = 1,000), wannan yana nuna yalwar rahamar Allah ga mai tasbihi.",
      "english": "(Sa’d said: ‘We were sitting with the Messenger of Allah , and he said: ‘Are any of you unable to gain a thousand good deeds each day?’ Somebody then asked him : How does one achieve a thousand good deeds? He replied: ‘He should say: (How perfect Allah is.) one hundred times, for a thousand good deeds are recorded for him or a thousand bad deeds are wiped away.)",
      "transliteration": "(Sa’d said: ‘We were sitting with the Messenger of Allah , and he said: ‘Are any of you unable to gain a thousand good deeds each day?’ Somebody then asked him : How does one achieve a thousand good deeds? He replied: ‘He should say: (Subhanal-lah.) one hundred times, for a thousand good deeds are recorded for him or a thousand bad deeds are wiped away.)",
      "repeat": 100
    },
    {
      "id": "hisn-259",
      "number": 6,
      "arabic": "مَنْ قَالَ: سُبْحَانَ اللَّهِ الْعَظِيمِ وَبِحَمْدِهِ غُرِسَتْ لَهُ نَخْلَةٌ فِي الْجَنَّةِ.",
      "hausa": "Jabir (Allah ya ƙara masa yarda) ya ruwaito daga Annabi ﷺ ya ce: \"Duk wanda ya faɗi 'Subhanallahil Azimi wa bihamdihi', za a dasa masa bishiyar dabino a Aljanna.\"",
      "hausaExplanation": "Zikiri yana gina wa mumini gidan Aljanna da bishiyoyinta; duk lokacin da ka faɗi wannan kalma ana dasa maka itace a Aljanna.",
      "english": "(Jabbir related that the Prophet said: ‘Whoever says: (How perfect Allah is . The Supreme, and I praise Him.) a palm tree is planted for him in paradise.)",
      "transliteration": "(Jabbir related that the Prophet said: ‘Whoever says: (Subhanal-lahil-`atheemi wabihamdih.) a palm tree is planted for him in paradise.)",
      "repeat": 1
    },
    {
      "id": "hisn-260",
      "number": 7,
      "arabic": "وَقَالَ صلى الله عليه وسلم: يَا عَبْدَ اللَّهِ بْنَ قَيْسٍ أَلاَ أَدُلُّكَ عَلَى كَنْزٍ مِنْ كُنُوزِ الْجَنَّةِ؟ فَقُلْتُ: بَلَى يَا رَسُولَ اللَّهِ، قَالَ: قُلْ لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ.",
      "hausa": "Annabi ﷺ ya ce wa Abdullahi ɗan Qais: \"Ashe ba zan nuna maka wata taska daga taskokin Aljanna ba? Ka ce: 'La hawla wa la quwwata illa billah' (Babu dabara kuma babu ƙarfi sai da Allah).\"",
      "hausaExplanation": "Wannan kalma tana nufin miƙa wuya ga Allah da sanin cewa babu abin da mutum zai iya yi na alheri ko kare sharri sai da taimakon Allah.",
      "english": "(`abdullah Ibn Qays related that the Prophet said to him: ‘ O ‘`abdullah Ibn Qays, shall I not inform you of a treasure from the treasures of paradise?’ He then said: ‘Say: (There is no might nor power except with Allah.\"",
      "transliteration": "(`abdullah Ibn Qays related that the Prophet said to him: ‘ O ‘`abdullah Ibn Qays, shall I not inform you of a treasure from the treasures of paradise?’ He then said: ‘Say: (La hawla wala quwwata illa billah.\"",
      "repeat": 1
    },
    {
      "id": "hisn-261",
      "number": 8,
      "arabic": "وَقَالَ صلى الله عليه وسلم: أَحَبُّ الْكَلاَمِ إِلَى اللَّهِ أَرْبَعٌ: سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلاَ إِلَهَ إِلاَّ اللَّهُ، وَاللَّهُ أَكْبَرُ، لاَ يَضُرُّكَ بِأَيِّهِنَّ بَدَأتَ.",
      "hausa": "Annabi ﷺ ya ce: \"Maganganun da Allah Ya fi so guda huɗu ne: Subhanallah, Alhamdulillah, La ilaha illallah, Allahu Akbar; ba laifi da kowanne ka fara.\"",
      "hausaExplanation": "Waɗannan su ne 'Al-Baqiyatus-Salihat' masu wanzar da lada. Yana da kyau Musulmi ya riƙa yawaita su a gida, a hanya, ko a wurin aiki.",
      "english": "(the most beloved words to Allah are four: (How perfect Allah is, all praise is for Allah. None has the right to be worshipped except Allah and Allah is the greatest.\"(it does not matter which of them you start with.)",
      "transliteration": "(the most beloved words to Allah are four: (Subhanal-lah, walhamdu lillah, wala ilaha illal-lah, wallahu akbar.\"(it does not matter which of them you start with.)",
      "repeat": 1
    },
    {
      "id": "hisn-262",
      "number": 9,
      "arabic": "جَاءَ أَعْرَابِيٌّ إِلَى رَسُولِ اللَّهِ صلى الله عليه وسلم فَقَالَ: عَلِّمْنِي كَلاماً أَقُولُهُ: قَالَ: قُلْ: لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، اللَّهُ أَكْبَرُ كَبِيراً، وَالْحَمْدُ لِلَّهِ كَثِيراً، سُبْحَانَ اللَّهِ رَبِّ العَالَمِينَ، لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ الْعَزِيزِ الْحَكِيمِ قَالَ: فَهَؤُلاَءِ لِرَبِّي، فَمَا لِي؟ قَالَ: قُلْ: اللَّهُمَّ اغْفِرْ لِي، وَارْحَمْنِي، وَاهْدِنِي، وَارْزُقْنِي.",
      "hausa": "Wani Balaraben ƙauye ya ce wa Manzon Allah ﷺ: \"Koya mini wani zikiri da zan riƙa faɗa.\" Ya ce: \"Ka ce: 'La ilaha illallahu wahdahu la sharika lah, Allahu akbaru kabira, walhamdulillahi kathira, subhanallahi Rabbil alamin, la hawla wa la quwwata illa billahil Azizil Hakim.'\" Sai mutumin ya ce: \"Waɗannan na Ubangijina ne, ina nawa?\" Ya ce: \"Ka ce: 'Allahummaghfir li warhamni wahdini warzuqni' (Ya Allah Ka gafarta mini, Ka ji ƙaina, Ka shiryar da ni, Ka azurta ni).\"",
      "hausaExplanation": "Wannan yana koyar da kyakkyawan tsarin addu'a: a fara da yabon Allah da Tauhidi sannan a biyo da roƙon buƙatun kai.",
      "english": "(S`Ad Ibn Abee Waqqas narrated that a man came to the Messenger of Allah and said to him: ‘Teach me something which I should say?’ He said: ‘Say: (None has the right to be worshipped except Allah, alone without partener. Allah is most great and much praise is for Allah. How perfect Allah is, Lord of the worlds. There is no might nor power except with Allah, The Exalted in might, The Wise.) the man then said: ‘These are for my Lord, and what is for me?’ He replied: ‘Say:(O Allah, forgive me, have mercy upon me, guide me and grant me sustenance.\"",
      "transliteration": "(S`Ad Ibn Abee Waqqas narrated that a man came to the Messenger of Allah and said to him: ‘Teach me something which I should say?’ He said: ‘Say: (La ilaha illal-lah, wahdahu la shareeka lah, Allahu akbaru kabeera, walhamdu lillahi katheera, subhanal-lahi rabbil-`alameen, la hawla wala quwwata illa billahil-`azeezil-hakeem.) the man then said: ‘These are for my Lord, and what is for me?’ He replied: ‘Say:(Allahummagh-fir lee, warhamnee, wahdinee, warzuqnee.\"",
      "repeat": 1
    },
    {
      "id": "hisn-263",
      "number": 10,
      "arabic": "كَانَ الرَّجُلُ إِذَا أَسْلَمَ عَلَّمَهُ النَّبيُّ صلى الله عليه وسلم الصَّلاَةَ ثُمَّ أَمَرَهُ أَنْ يَدْعُوَ بِهَؤُلاَءِ الْكَلِمَاتِ: اللَّهُمَّ اغْفِرِ لِي، وَارْحَمْنِي، وَاهْدِنِي، وَعَافِنِي وَارْزُقْنِي.",
      "hausa": "Tariq al-Ashja'i ya ce: Idan mutum ya musulunta, Annabi ﷺ yana koya masa sallah sannan ya umarce shi ya yi addu'a da waɗannan kalmomi: \"Ya Allah Ka gafarta mini, Ka ji ƙaina, Ka shiryar da ni, Ka ba ni lafiya, kuma Ka azurta ni.\"",
      "hausaExplanation": "Waɗannan buƙatu guda biyar sun tattara dukkan alherin duniya da lahira ga kowane Musulmi.",
      "english": "(Tariq Al-Ashj`Aee said: ‘When someone would embrace Islam, the Prophet would teach him how to perform prayer and then order him to supplicate with the following words: (O Allah, forgive me, have mercy upon me, guide me, give me health and grant me sustenance.\"",
      "transliteration": "(Tariq Al-Ashj`Aee said: ‘When someone would embrace Islam, the Prophet would teach him how to perform prayer and then order him to supplicate with the following words: (Allahummagh-fir lee, warhamnee, wahdinee, w`Aafinee warzuqnee.\"",
      "repeat": 1
    },
    {
      "id": "hisn-264",
      "number": 11,
      "arabic": "إِنَّ أَفْضَلَ الدُّعَاءِ الْحَمْدُ لِلَّهِ، وَأَفْضَلَ الذِّكْرِ لاَ إِلَهَ إِلاَّ اللَّهُ.",
      "hausa": "Manzon Allah ﷺ ya ce: \"Mafi falalar addu'a ita ce 'Alhamdulillah', kuma mafi falalar zikiri shi ne 'La ilaha illallah'.\"",
      "hausaExplanation": "Gode wa Allah ita ce hanyar ƙarin ni'ima, kalmar Tauhidi kuwa ita ce jigon imani da mabuɗin Aljanna.",
      "english": "(Jabir Ibn ‘`abdullah related that the Messenger of Allah said: ‘Verily, the best supplication is: (All praise is for Allah.) and indeed, the best form of remembrance is: (None has the right to be worshipped except Allah.\"",
      "transliteration": "(Jabir Ibn ‘`abdullah related that the Messenger of Allah said: ‘Verily, the best supplication is: (Alhamdu lillah) and indeed, the best form of remembrance is: (La ilaha illal-lah.\"",
      "repeat": 1
    },
    {
      "id": "hisn-265",
      "number": 12,
      "arabic": "الباقيات الصالحات : سبحان الله والحمد لله ، ولا إله إلا الله ،والله أكبر ،و لا حول ولا قوة إلا بالله",
      "hausa": "Annabi ﷺ ya ce: \"Ayyukan da ke wanzuwa na ƙwarai su ne: Subhanallah, walhamdulillah, wa la ilaha illallah, wallahu akbar, wa la hawla wa la quwwata illa billah.\"",
      "hausaExplanation": "Waɗannan kalmomi biyar su ne fassarar ayar Alƙur'ani ta 'Al-Baqiyatus-Salihat' waɗanda ladansu ke zama wa bawa har a Lahira.",
      "english": "The good deeds which endure are 'Glorified is Allah', and 'The praise is for Allah', and 'but There is none worthy of worship Allah', and 'Allah is the Most Great', and 'There is no power and no might except by Allah'",
      "transliteration": "The good deeds which endure are 'Subhaanallaah.', and 'Walhamdulillaah.', and 'Wa laa ilaaha illallaah'., and 'Wallaahu Akbar',and 'Wa laa hawla wa laa guwawala illaa billaah'.",
      "repeat": 1
    }
  ]
};
