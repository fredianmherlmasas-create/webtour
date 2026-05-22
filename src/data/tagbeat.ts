export type MusicTrack = {
  id: string;
  title: string;
  artist: string;
  genre: string;
  duration: string;
  /** Path under /Timages/music/ — add .mp3 files to Timages/music/ folder */
  downloadUrl: string;
  coverColor: string;
};

export const tagbeatTracks: MusicTrack[] = [
  {
    id: 'saulog-avp-2026',
    title: 'Saulog AVP 2026 V3',
    artist: 'Tagbilaran City Tourism',
    genre: 'Festival',
    duration: '3:45',
    downloadUrl: '/Timages/music/SAULOG AVP 2026 V3.mp3',
    coverColor: '#008000',
  },
  {
    id: 'saulog-theme',
    title: 'Saulog (City Anthem Theme)',
    artist: 'Tagbilaran City Tourism',
    genre: 'Festival',
    duration: '4:12',
    downloadUrl: '/Timages/music/saulog-theme.mp3',
    coverColor: '#008000',
  },
  {
    id: 'sandugo-hymn',
    title: 'Sandugo Hymn of Friendship',
    artist: 'Boholano Artists Collective',
    genre: 'Heritage',
    duration: '3:48',
    downloadUrl: '/Timages/music/sandugo-hymn.mp3',
    coverColor: '#006400',
  },
  {
    id: 'kasingkasing-live',
    title: 'Kasingkasing Live Session',
    artist: 'Creative City Ensemble',
    genre: 'World / Folk',
    duration: '5:02',
    downloadUrl: '/Timages/music/kasingkasing-live.mp3',
    coverColor: '#32CD32',
  },
  {
    id: 'tagbeat-instrumental',
    title: 'TagBeat (Instrumental)',
    artist: 'Tagbilaran Sound Lab',
    genre: 'Instrumental',
    duration: '3:30',
    downloadUrl: '/Timages/music/tagbeat-instrumental.mp3',
    coverColor: '#228B22',
  },
  {
    id: 'peace-and-friendship',
    title: 'City of Peace and Friendship',
    artist: 'Tagbilaran Youth Choir',
    genre: 'Choral',
    duration: '4:05',
    downloadUrl: '/Timages/music/peace-and-friendship.mp3',
    coverColor: '#2E8B57',
  },
  {
    id: 'bohol-fiesta-remix',
    title: 'Bohol Fiesta (Remix)',
    artist: 'Visayas Beats',
    genre: 'Electronic',
    duration: '3:55',
    downloadUrl: '/Timages/music/bohol-fiesta-remix.mp3',
    coverColor: '#006400',
  },
];
