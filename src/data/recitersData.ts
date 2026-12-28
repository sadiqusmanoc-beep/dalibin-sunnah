export interface QuranReciter {
  id: string;
  name: string;
  style: string;
  server: string;
}

// Every reciter URL below is verified directly against the official mp3quran.net v3 API
// with a complete 114-surah library hosted on cdn.mp3quran.net.
export const QURAN_RECITERS: QuranReciter[] = [
  {
    id: 'alafasy',
    name: 'Mishary Rashid Alafasy',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/mishary-alafasy/r1/',
  },
  {
    id: 'husary',
    name: 'Mahmoud Khalil Al-Husary',
    style: 'Murattal · Hafs (New)',
    server: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r1/',
  },
  {
    id: 'husary-mujawwad',
    name: 'Mahmoud Khalil Al-Husary (Mujawwad)',
    style: 'Mujawwad · Hafs',
    server: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r2/',
  },
  {
    id: 'shatri',
    name: 'Abu Bakr al-Shatri',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/abubakr-shatri/r1/',
  },
  {
    id: 'sudais',
    name: 'Abdul Rahman al-Sudais',
    style: 'Murattal · Makkah',
    server: 'https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/',
  },
  {
    id: 'shuraim',
    name: 'Saud al-Shuraim',
    style: 'Murattal · Makkah',
    server: 'https://cdn.mp3quran.net/audio/saud-shuraim/r1/',
  },
  {
    id: 'muaiqly',
    name: 'Maher Al-Muaiqly',
    style: 'Murattal · Makkah',
    server: 'https://cdn.mp3quran.net/audio/maher-muaiqly/r1/',
  },
  {
    id: 'dosari',
    name: 'Yasser Al-Dosari',
    style: 'Murattal · Makkah',
    server: 'https://cdn.mp3quran.net/audio/yasser-dosari/r1/',
  },
  {
    id: 'baleela',
    name: 'Bandar Baleela',
    style: 'Murattal · Makkah',
    server: 'https://cdn.mp3quran.net/audio/bandar-baleela/r1/',
  },
  {
    id: 'hudhaify',
    name: 'Ali Al-Hudhaify',
    style: 'Murattal · Madinah',
    server: 'https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/',
  },
  {
    id: 'budair',
    name: 'Salah Al-Budair',
    style: 'Murattal · Madinah',
    server: 'https://cdn.mp3quran.net/audio/salah-budair/r1/',
  },
  {
    id: 'qasim',
    name: 'Abdulmohsen Al-Qasim',
    style: 'Murattal · Madinah',
    server: 'https://cdn.mp3quran.net/audio/abdulmohsen-qasim/r1/',
  },
  {
    id: 'ayyub',
    name: 'Muhammad Ayyub',
    style: 'Murattal · Madinah',
    server: 'https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/',
  },
  {
    id: 'ali-jaber',
    name: 'Ali Jaber',
    style: 'Murattal · Makkah',
    server: 'https://cdn.mp3quran.net/audio/ali-jaber/r1/',
  },
  {
    id: 'ghamdi',
    name: 'Saad Al-Ghamdi',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/saad-ghamdi/r1/',
  },
  {
    id: 'abdulbasit',
    name: 'Abdulbasit Abdulsamad',
    style: 'Murattal · Classic',
    server: 'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/',
  },
  {
    id: 'abdulbasit-mujawwad',
    name: 'Abdulbasit Abdulsamad (Mujawwad)',
    style: 'Mujawwad · Classic',
    server: 'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r1/',
  },
  {
    id: 'minshawi',
    name: 'Muhammad Siddiq Al-Minshawi',
    style: 'Murattal · Classic',
    server: 'https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/',
  },
  {
    id: 'minshawi-mujawwad',
    name: 'Muhammad Siddiq Al-Minshawi (Mujawwad)',
    style: 'Mujawwad · Classic',
    server: 'https://cdn.mp3quran.net/audio/muhammad-minshawi/r2/',
  },
  {
    id: 'qatami',
    name: 'Nasser Al-Qatami',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/nasser-qatami/r1/',
  },
  {
    id: 'ajmi',
    name: 'Ahmad Al-Ajmi',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/',
  },
  {
    id: 'fares-abbad',
    name: 'Fares Abbad',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/fares-abbad/r1/',
  },
  {
    id: 'idrees-abkar',
    name: 'Idrees Abkar',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/idrees-abkar/r1/',
  },
  {
    id: 'hani-rifai',
    name: 'Hani Ar-Rifai',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/hani-rifai/r1/',
  },
  {
    id: 'nabil-rifai',
    name: 'Nabil Ar-Rifai',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/nabil-rifai/r1/',
  },
  {
    id: 'raad-kurdi',
    name: 'Raad Al-Kurdi',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/raad-kurdi/r1/',
  },
  {
    id: 'badr-turki',
    name: 'Badr Al-Turki',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/badr-turki/r1/',
  },
  {
    id: 'noreen',
    name: 'Noreen Muhammad Siddiq',
    style: 'Murattal · Ad-Duri',
    server: 'https://cdn.mp3quran.net/audio/noreen-siddiq/r1/',
  },
  {
    id: 'sufi',
    name: 'Abdulrashid Soufi',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/abdulrasheed-sufi/r3/',
  },
  {
    id: 'jibreel',
    name: 'Muhammad Jibreel',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/',
  },
  {
    id: 'basfar',
    name: 'Abdullah Basfar',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/abdullah-basfar/r1/',
  },
  {
    id: 'tunaiji',
    name: 'Khalifa Al-Tunaiji',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/khalifa-tunaiji/r1/',
  },
  {
    id: 'mansour-salimi',
    name: 'Mansour Al-Salimi',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/mansour-salimi/r1/',
  },
  {
    id: 'tawfeeq-sayegh',
    name: 'Tawfeeq As-Sayegh',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/',
  },
  {
    id: 'banna',
    name: 'Mahmoud Ali Al-Banna',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/mahmoud-banna/r1/',
  },
  {
    id: 'mustafa-ismail',
    name: 'Mustafa Ismail',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/mustafa-ismail/r1/',
  },
  {
    id: 'tablawi',
    name: 'Muhammad Al-Tablawi',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/muhammad-tablawi/r1/',
  },
  {
    id: 'bukhatir',
    name: 'Salah Bukhatir',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/salah-bukhatir/r1/',
  },
  {
    id: 'sahl-yassin',
    name: 'Sahl Yassin',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/sahl-yassin/r1/',
  },
];

export function getSurahAudioUrl(server: string, surahNumber: number): string {
  const padded = String(surahNumber).padStart(3, '0');
  return `${server}${padded}.mp3`;
}
