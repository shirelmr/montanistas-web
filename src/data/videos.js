// Every video on the site, in one place. Pages refer to these by name, so a
// YouTube ID pasted here shows up everywhere that video is used.
//
// To connect a video, paste the ID from its link
// (youtube.com/watch?v=THIS_PART) into `youtubeId`. Videos without an ID
// show a placeholder. Titles are the names of the videos on YouTube, so
// they aren't translated, but they're written in normal letters, not all
// capitals, like the rest of the site.
//
// Short clips that aren't on YouTube are hosted with the site: the .mp4 goes
// in src/assets/videos and a still frame for its cover in
// src/assets/images/videos.

import { image } from './images'
import climbingNightGroupFile from '../assets/videos/climbing-night-group.mp4'

const video = (title, youtubeId = null) => ({ title, youtubeId })
const clip = (title, src, poster) => ({ title, src, poster })

export const videos = {
  // Mountaineering and hiking
  foxSummit: video('Montañistas de Washington summitting the highest peak - #fox13', '63m9PjP6OiE'),
  foxNextGeneration: video('Fox 13 News', '68vXiB_OQA8'),
  summitCrew: video('Mount Rainier Summit- July 5th-2026 | Montañistas De Washington', 'tr1iGc9_i5c'),

  // 2026 hikes
  wallaceFalls: video('Wallace Falls _ October 17-2026', 's0Z0ObgXhCY'),
  lakeIngalls: video('Lake Ingalls -Golden Larches and First Snow ❄️ 10-11-2026', 'epkQ_zt2tl8'),
  mountPilchuck: video('Mount Pilchuck -September -27-2026', 'IXQL10fjjm8'),
  enchantments: video('The Enchantments September-20-2026', 'hRGQQC_u1TU'),
  graniteMountain: video('Granite Mountain Lookout - September-5-2026', 'a2jJ3a4kdjc'),
  mountPugh: video('Mount Pugh -August-29-2026', 'H4tUHlsDpyw'),
  thunderMountain: video('Thunder mountain August 22_2026', 'Kl6uJJNeTdE'),

  // Climbing
  iceClimbing2026: video('Ice Climbing -February 7-2026', 'tijQ_b9h3V0'),
  ourayIcePark: video('Ouray Ice Park- Ice Climbing', 'dj-DhHRcIGk'),
  ourayIcePark2025: video('Ouray Ice Park- Ice Climbing -February -23-2025', 'Xx1-LYQLdcI'),
  climbingNight: video('Noche De Escalada-Indoor Rock Climbing', 'rW0jV8HxCeY'),
  climbingNightGroup: clip(
    'Noche de escalada en Edgeworks',
    climbingNightGroupFile,
    image('videos/climbing-night-group'),
  ),

  // Little Hikers
  seattleAquarium: video('Seattle Acuario-October _18-2026', '_r9tvT_iTR0'),
  kidsEvents: video('Pequeños Senderistas - Eventos', '-ABYYkkMzJo'),
  kidsDay: video('Pequeños Senderistas | Celebración del día del niño 4-28-2024', 'OPFYHGZ_hoY'),
  snoqualmieFalls: video('Pequeños Senderistas | Snoqualmie Falls 3-23-2024', '5OjU_aX_B90'),
  wenatcheeGathering: video(
    'Pequeños Senderistas | Convivió con la comunidad de Wenatchee y los animalitos 🦖🐼🧸',
    'Z2ywA9XCE3k',
  ),

  // Ski and snowboard
  skiSnowboardClass: video('Clase de Snowboard y Ski', '4aBfKxaPKQ8'),

  // Community
  breastCancerWalk: video('Caminata de concientizaciòn sobre el cancer de mama October 31-2026', 'uahcK9eb39o'),
  communityBikeRide: video('Comunidad en Bicicleta -@centroculturalmexicano -October-24-2026', '4eK49Bu5zAk'),
  hilltopPark: video('Reforestaciòn in Hilltop Park -August-15-2026', 'Hk4Gunps0MA'),
  communityAnniversary: video('3er aniversario-Reforestacion y Servicio Comunitario', 'jR1_kjOCyUo'),
  seattleMarathon2025: video('2025 UW Medicine Seattle Marathon and Half Nov-30-2025', 'UxiWbK7lJjU'),
  pooPooPointTrailWork: video('Poo Poo Point- Labor Comunitario', '3UXJdcpwc14'),
  pooPooPointBombCyclone: video('Poo Poo Point- Labor Comunitario —Bomb Ciclone December-1-2024', 'd7PlnPUvTBw'),

  // Interviews
  mountainSafetyRadio: video(
    'Seguridad en la montaña, VT Radio Universal Presenta a Los montañistas de Washington.',
    'PXxQn5V6LE0',
  ),
  solCastroPodcast: video('Podcast con Sol Castro Alpinista Profesional 🇲🇽', '4OVYlZre3SA'),
  ccmRadio: video(
    'Centro Cultural Mexicano Radio Ep. 11 | Rompiendo Barreras con Montañistas de Washington',
    'MqO_cUFz0g0',
  ),
  sharedPeaks: video('Shared Peaks: The Climb, the Coffee, the Community', 'Uh4Zd3WCs44'),

  // Events
  alexHonnold: video('Alex Honnold Salt Lake City Utah-@alexhonnold9601', 'ZhIBXn8TVUA'),
  familyFair: video('Explore The Outdoors Family Fair |  Cascade PBS Montañistas De Washington', 'sHCKhf7IxGI'),
}
