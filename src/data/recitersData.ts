export interface QuranReciter {
  id: string;
  name: string;
  style: string;
  server: string;
}

export const QURAN_RECITERS: QuranReciter[] = [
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
    id: 'ali-jaber',
    name: 'Ali Jaber',
    style: 'Murattal · Makkah',
    server: 'https://cdn.mp3quran.net/audio/ali-jaber/r1/',
  },
  {
    id: 'alafasy',
    name: 'Mishary Rashid Alafasy',
    style: 'Murattal · Hafs',
    server: 'https://cdn.mp3quran.net/audio/mishary-alafasy/r1/',
  },
  {
    id: 'muaiqly',
    name: 'Maher Al-Muaiqly',
    style: 'Murattal · Makkah',
    server: 'https://cdn.mp3quran.net/audio/maher-muaiqly/r1/',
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
    id: 'minshawi',
    name: 'Muhammad Siddiq Al-Minshawi',
    style: 'Murattal · Classic',
    server: 'https://cdn.mp3quran.net/audio/muhammad-minshawi/r4/',
  },
  {
    id: 'husary',
    name: 'Mahmoud Khalil Al-Husary',
    style: 'Murattal · Classic',
    server: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r6/',
  },
  {
    id: 'dosari',
    name: 'Yasser Al-Dosari',
    style: 'Murattal · Makkah',
    server: 'https://cdn.mp3quran.net/audio/yasser-dosari/r1/',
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
    id: 'budair',
    name: 'Salah Al-Budair',
    style: 'Murattal · Madinah',
    server: 'https://cdn.mp3quran.net/audio/salah-budair/r1/',
  },
];

export function getSurahAudioUrl(server: string, surahNumber: number): string {
  const padded = String(surahNumber).padStart(3, '0');
  return `${server}${padded}.mp3`;
}
