import { MusicDownloadGrid } from '../components/tagbeat/MusicDownloadGrid';
import { TrailerPlayer } from '../components/tagbeat/TrailerPlayer';
import { tagbeatTracks } from '../data/tagbeat';

export function TagbeatPage() {
  return (
    <main id="main-content">
      <TrailerPlayer />
      <MusicDownloadGrid tracks={tagbeatTracks} />
    </main>
  );
}
