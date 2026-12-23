// One entry per activity page. Each entry becomes a page at /<slug>, a link
// in the menu and a card on the home page, in this order.
//
// Below its banner, each page shows its `sections` in order. A section's
// `type` picks how it looks:
// - featured:  one large video with a heading and a few lines of text
// - gallery:   a photo carousel, with an optional intro and videos under it
// - locations: tabs to switch between places, each with its own photos and
//              optional videos; section-wide videos go above the tabs
// - videos:    a list of videos with a description beside each; a row can
//              show `photos` instead of a video (side by side, or
//              `photoLayout: 'stacked'` for panoramas), or under its video
// - peakChart, peakTimeline: the summits from peaks.js, on an elevation
//              chart and on a timeline
// Leave `heroImage` / `cardImage` as null to show a placeholder until there
// are photos.

import { gallery, image } from './images'
import { videos } from './videos'

const VIDEOS_HEADING = { es: 'Videos', en: 'Videos' }

// Where to aim each photo (a CSS object-position) when a row crops it.
const aim = (photos, ...at) => photos.map((photo, i) => ({ ...photo, at: at[i] }))

// A Pequeños Senderistas outing tab, with the photos from its own folder.
const outing = (name, folder) => ({
  name,
  photos: gallery(`little-hikers-${folder}`, name),
})

export const activities = [
  {
    slug: 'alta-montana',
    nav: { es: 'Montaña', en: 'Mountains' },
    title: { es: 'Alta montaña', en: 'Mountaineering' },
    summary: {
      es: 'Campamentos en la nieve y cumbres como el Monte Rainier.',
      en: 'Snow camping and summits like Mount Rainier.',
    },
    intro: {
      es: 'Cumbres de más de 14,000 pies, glaciares y campamentos en la nieve: subimos las montañas de Washington y de todo el país, siempre en grupo.',
      en: 'Summits over 14,000 feet, glaciers and snow camping: we climb the mountains of Washington and beyond, always as a group.',
    },
    heroImage: image('galleries/trips/10-rope-team'),
    cardImage: image('galleries/trips/16-summit-team'),
    // The peaks themselves are listed in peaks.js.
    sections: [{ type: 'peakChart' }, { type: 'peakTimeline' }],
  },

  {
    slug: 'senderismo',
    nav: { es: 'Senderismo', en: 'Hiking' },
    title: { es: 'Senderismo', en: 'Hiking' },
    summary: {
      es: 'Caminatas a lagos, cascadas y miradores, para todos los niveles.',
      en: 'Hikes to lakes, waterfalls and lookouts, for every level.',
    },
    intro: {
      es: 'Desde caminatas sencillas hasta rutas de todo el día como The Enchantments: recorremos los senderos de Washington en grupo y a nuestro ritmo.',
      en: 'From easy walks to all-day routes like The Enchantments, we explore the trails of Washington as a group, at our own pace.',
    },
    heroImage: image('galleries/trips/01-trailhead-group'),
    cardImage: image('galleries/outdoors/04-alpine-lake'),
    sections: [
      {
        type: 'videos',
        heading: { es: 'Nuestras caminatas', en: 'Our hikes' },
        items: [
          // 2026 hikes, newest first.
          {
            title: 'Wallace Falls',
            text: {
              es: ['Caminata a las cascadas de Wallace Falls, en Gold Bar, WA', '17 de octubre de 2026'],
              en: ['A hike to the Wallace Falls waterfalls in Gold Bar, WA', 'October 17, 2026'],
            },
            video: videos.wallaceFalls,
          },
          {
            title: 'Lake Ingalls',
            text: {
              es: ['Alerces dorados y la primera nevada de la temporada', '11 de octubre de 2026'],
              en: ['Golden larches and the first snow of the season', 'October 11, 2026'],
            },
            video: videos.lakeIngalls,
          },
          {
            title: 'Mount Pilchuck',
            text: {
              es: ['Caminata a Mount Pilchuck', '27 de septiembre de 2026'],
              en: ['Hiking Mount Pilchuck', 'September 27, 2026'],
            },
            video: videos.mountPilchuck,
          },
          {
            title: {
              es: 'The Enchantments (Los Lagos Encantados)',
              en: 'The Enchantments',
            },
            text: {
              es: [
                'Los Lagos Encantados es un recorrido por los lagos alpinos en Leavenworth, WA, con una elevación de 4,500 pies y 18 millas. Es un sendero difícil, pero su belleza impulsa a muchos a tomar el desafío con tal de ver las maravillas de la naturaleza',
                '20 de septiembre de 2026',
              ],
              en: [
                "The Enchantments is a route through the alpine lakes near Leavenworth, WA, with 4,500 feet of elevation gain over 18 miles. It's a tough trail, but its beauty inspires many to take on the challenge just to see the wonders of nature",
                'September 20, 2026',
              ],
            },
            video: videos.enchantments,
            // Shown in a strip under the video.
            photos: gallery('enchantments', { es: 'The Enchantments', en: 'The Enchantments' }),
          },
          {
            title: 'Granite Mountain Lookout',
            text: {
              es: ['Caminata hasta el mirador de Granite Mountain', '5 de septiembre de 2026'],
              en: ['Hiking up to the Granite Mountain lookout', 'September 5, 2026'],
            },
            video: videos.graniteMountain,
          },
          {
            title: 'Mount Pugh',
            text: {
              es: ['Caminata a Mount Pugh', '29 de agosto de 2026'],
              en: ['Hiking Mount Pugh', 'August 29, 2026'],
            },
            video: videos.mountPugh,
          },
          {
            title: 'Thunder Mountain',
            text: {
              es: ['Caminata a Thunder Mountain', '22 de agosto de 2026'],
              en: ['Hiking Thunder Mountain', 'August 22, 2026'],
            },
            video: videos.thunderMountain,
          },
          // No date yet, so it goes after the dated hikes.
          {
            title: 'Franklin Falls',
            text: {
              es: ['Caminata en la nieve a la cascada de Franklin Falls, cerca de Snoqualmie Pass, WA'],
              en: ['A snowy hike to Franklin Falls, near Snoqualmie Pass, WA'],
            },
            // Photos instead of a video, from src/assets/images/galleries/franklin-falls.
            photos: gallery('franklin-falls', { es: 'Franklin Falls', en: 'Franklin Falls' }),
          },
        ],
      },
      // Photos from any hike, from src/assets/images/galleries/hiking.
      {
        type: 'gallery',
        title: { es: 'Fotos de nuestras caminatas', en: 'Photos from our hikes' },
        intro: {
          es: 'Algunos de los momentos que nos llevamos de los senderos.',
          en: 'Some of the moments we brought home from the trails.',
        },
        photos: gallery('hiking', { es: 'Caminata', en: 'Hike' }),
      },
    ],
  },

  {
    slug: 'excursiones',
    nav: { es: 'Excursiones', en: 'Trips' },
    title: { es: 'Excursiones', en: 'Trips' },
    summary: {
      es: 'Viajes en grupo a parques nacionales y lugares por descubrir.',
      en: 'Group trips to national parks and places to discover.',
    },
    intro: {
      es: 'Salimos de Washington a conocer parques nacionales y paisajes nuevos, siempre en grupo.',
      en: 'We leave Washington to discover national parks and new landscapes, always as a group.',
    },
    // The banner text sits on the left: the ice cave has no faces there.
    heroImage: image('galleries/alaska/31-inside-the-ice-cave'),
    cardImage: image('galleries/crater-lake/01-group-at-the-south-entrance'),
    // One photo carousel per trip; each trip's photos go in
    // src/assets/images/galleries/<trip>.
    sections: [
      {
        type: 'gallery',
        title: 'Crater Lake National Park',
        intro: {
          es: 'Crater Lake, el lago más profundo de Estados Unidos, descansa dentro del cráter de un antiguo volcán en el sur de Oregón. Llegamos entre bosques nevados, posamos con nuestra bandera en la entrada sur y caminamos sobre la nieve hasta el borde del cráter, desde donde vimos Wizard Island asomarse sobre el agua azul oscuro.',
          en: 'Crater Lake, the deepest lake in the United States, rests inside the crater of an ancient volcano in southern Oregon. We arrived through snowy forests, posed with our flag at the south entrance and walked across the snow to the rim, where we watched Wizard Island rise from the deep blue water.',
        },
        photos: gallery('crater-lake', { es: 'Crater Lake', en: 'Crater Lake' }),
      },
      {
        type: 'gallery',
        title: 'Alaska',
        intro: {
          es: 'En Alaska recorrimos caminos nevados, llevamos nuestra bandera a Fairbanks y a North Pole, conocimos perros de trineo, brindamos con copas de hielo en un museo de hielo, nos relajamos en aguas termales, exploramos la cueva de hielo del glaciar Castner, caminamos con raquetas de nieve en el Parque Nacional Denali y vimos auroras boreales.',
          en: 'In Alaska we traveled snowy roads, took our flag to Fairbanks and North Pole, met sled dogs, toasted with ice glasses at an ice museum, relaxed in hot springs, explored the Castner Glacier ice cave, snowshoed in Denali National Park and watched the northern lights.',
        },
        photos: gallery('alaska', { es: 'Alaska', en: 'Alaska' }),
      },
      {
        type: 'gallery',
        title: { es: 'Gran Cañón', en: 'Grand Canyon' },
        intro: {
          es: 'Recorrimos el borde del Gran Cañón, bajamos por sus senderos hasta el río Colorado y nos quedamos sin palabras frente a Horseshoe Bend. Un viaje para sentirnos pequeños ante uno de los paisajes más impresionantes del mundo.',
          en: 'We walked the rim of the Grand Canyon, followed its trails down to the Colorado River and stood speechless above Horseshoe Bend. A trip that made us feel small in front of one of the most breathtaking landscapes in the world.',
        },
        photos: gallery('gran-canon', { es: 'Gran Cañón', en: 'Grand Canyon' }),
      },
      {
        type: 'gallery',
        title: 'Utah',
        intro: {
          es: 'En el Parque Nacional Arches manejamos entre enormes paredes de roca roja, nos tomamos fotos junto a Balanced Rock y contemplamos el famoso Delicate Arch. En Goblin Valley caminamos entre rocas con forma de duendes, encendidas de naranja por el sol. Utah parece de otro planeta.',
          en: 'In Arches National Park we drove between towering red rock walls, posed next to Balanced Rock and gazed at the famous Delicate Arch. In Goblin Valley we wandered among goblin-shaped rocks glowing orange in the sun. Utah feels like another planet.',
        },
        photos: gallery('utah', { es: 'Utah', en: 'Utah' }),
      },
      {
        type: 'gallery',
        title: 'Yosemite',
        intro: {
          es: 'En Yosemite posamos con nuestra bandera en la entrada del parque y nos asomamos a Tunnel View, donde El Capitán, Half Dome y Bridalveil Fall aparecían entre las nubes. Caminamos hasta el pie de las cataratas de Yosemite, que caían con toda su fuerza, y paseamos junto al agua entre paredes de granito. Al día siguiente nos tocó ponerle cadenas a la van en plena nevada, y terminamos el viaje en la costa, trepando rocas frente al mar.',
          en: 'In Yosemite we posed with our flag at the park entrance and stopped at Tunnel View, where El Capitan, Half Dome and Bridalveil Fall appeared through the clouds. We walked to the foot of Yosemite Falls, roaring at full strength, and strolled by the water between granite walls. The next day we put chains on the van in the middle of a snowfall, and we ended the trip on the coast, scrambling up rocks by the sea.',
        },
        photos: gallery('yosemite', { es: 'Yosemite', en: 'Yosemite' }),
      },
      {
        type: 'gallery',
        title: 'San Francisco',
        intro: {
          es: 'En San Francisco empezamos el día frente al Golden Gate, que se asomaba entre la neblina mientras posábamos junto a la bahía. Después hicimos fila para subirnos a los famosos tranvías de cable y viajamos colgados de los costados, como se debe, subiendo y bajando por sus calles empinadas. Un paseo lleno de risas por una de las ciudades más bonitas de la costa oeste.',
          en: "In San Francisco we started the day in front of the Golden Gate Bridge, peeking through the fog while we posed by the bay. Then we lined up to ride the famous cable cars and hung off the sides, the way it's meant to be done, rolling up and down the steep streets. A day full of laughs in one of the most beautiful cities on the West Coast.",
        },
        photos: gallery('san-francisco', { es: 'San Francisco', en: 'San Francisco' }),
      },
    ],
  },

  {
    slug: 'escalada',
    nav: { es: 'Escalada', en: 'Climbing' },
    title: { es: 'Escalada', en: 'Climbing' },
    summary: {
      es: 'Escalada en hielo, escalada con cuerda en Edgeworks y cursos de belay.',
      en: 'Ice climbing, rope climbing at Edgeworks and belay courses.',
    },
    intro: {
      es: 'Escalada en hielo en Ouray, Colorado, escalada con cuerda en los gimnasios Edgeworks de Seattle, Tacoma y Bellevue, y cursos de belay: aprendemos juntos, con cuerda y con confianza.',
      en: 'Ice climbing in Ouray, Colorado, rope climbing at the Edgeworks gyms in Seattle, Tacoma and Bellevue, and belay courses: we learn together, on rope and with confidence.',
    },
    heroImage: image('galleries/outdoors/06-frozen-waterfall-group'),
    cardImage: image('galleries/ice-climbing/04-flag-on-ice'),
    sections: [
      {
        type: 'gallery',
        title: { es: 'Escalada en hielo en Ouray, Colorado', en: 'Ice climbing in Ouray, Colorado' },
        photos: gallery('ice-climbing', { es: 'Escalada en hielo', en: 'Ice climbing' }),
        videos: [
          {
            video: videos.iceClimbing2026,
            caption: { es: 'Escalada en hielo · 7 de febrero de 2026', en: 'Ice climbing · February 7, 2026' },
          },
          {
            video: videos.ourayIcePark2025,
            caption: { es: 'Ouray Ice Park · 23 de febrero de 2025', en: 'Ouray Ice Park · February 23, 2025' },
          },
          {
            video: videos.ourayIcePark,
            caption: 'Ouray Ice Park, Colorado',
          },
        ],
      },
      {
        type: 'locations',
        heading: { es: 'Escalada con cuerda en Edgeworks', en: 'Rope climbing at Edgeworks' },
        intro: {
          es: 'Nos reunimos a escalar en los tres gimnasios de Edgeworks. Gracias a Edgeworks por abrirle este espacio a nuestra comunidad latina.',
          en: "We meet to climb at Edgeworks' three gyms. Thanks to Edgeworks for opening this space to our Latino community.",
        },
        // Shown above the tabs: not tied to one gym.
        videos: [
          {
            video: videos.climbingNightGroup,
            caption: { es: 'Toda la comunidad en una noche de escalada', en: 'The whole community at a climbing night' },
          },
          {
            video: videos.climbingNight,
            caption: { es: 'Noche de escalada', en: 'Climbing night' },
          },
        ],
        // Each gym's photos go in src/assets/images/galleries/edgeworks-<city>.
        places: [
          {
            name: 'Seattle',
            photos: gallery('edgeworks-seattle', { es: 'Edgeworks Seattle', en: 'Edgeworks Seattle' }, 4),
          },
          {
            name: 'Tacoma',
            photos: gallery('edgeworks-tacoma', { es: 'Edgeworks Tacoma', en: 'Edgeworks Tacoma' }, 4),
          },
          {
            name: 'Bellevue',
            photos: gallery('edgeworks-bellevue', { es: 'Edgeworks Bellevue', en: 'Edgeworks Bellevue' }, 4),
          },
        ],
      },
      {
        type: 'gallery',
        title: { es: 'Cursos de belay', en: 'Belay courses' },
        intro: {
          es: 'La seguridad es esencial. Por eso nos capacitamos como belayers, para cuidar a cada compañero que escala.',
          en: 'Safety is essential. That is why we train as belayers, to look after every partner who climbs.',
        },
        photos: gallery('belay-courses', { es: 'Curso de belay', en: 'Belay course' }),
      },
    ],
  },

  {
    slug: 'esqui-y-snowboard',
    // Short in the menu, like Montaña: the full name doesn't fit in one line at 1280px.
    nav: { es: 'Esquí', en: 'Ski' },
    title: { es: 'Esquí y snowboard', en: 'Ski & snowboard' },
    summary: {
      es: 'Días de nieve en las pistas, con esquís o con tabla.',
      en: 'Snow days on the slopes, on skis or on a board.',
    },
    intro: {
      es: 'Subimos a las pistas de las Cascadas a esquiar y a andar en snowboard. Grandes y chicos aprendemos juntos y nos animamos en la nieve.',
      en: 'We head up to the Cascade slopes to ski and snowboard. Kids and grown-ups learn together and cheer each other on in the snow.',
    },
    // No people in the banner, so its text covers no faces.
    heroImage: image('galleries/ski-snoqualmie/20-misty-peak'),
    cardImage: image('galleries/ski-snoqualmie/02-two-with-a-snowboard'),
    sections: [
      {
        type: 'gallery',
        title: { es: 'En The Summit at Snoqualmie', en: 'At The Summit at Snoqualmie' },
        intro: {
          es: 'Días de esquí y snowboard en The Summit at Snoqualmie, en el paso de Snoqualmie: aprendemos juntos, de las primeras caídas a las primeras vueltas, con lluvia, con nieve o con sol.',
          en: 'Ski and snowboard days at The Summit at Snoqualmie, on Snoqualmie Pass: we learn together, from the first falls to the first turns, rain, snow or sun.',
        },
        photos: gallery('ski-snoqualmie', {
          es: 'Esquí y snowboard en Snoqualmie',
          en: 'Skiing and snowboarding at Snoqualmie',
        }),
        videos: [
          {
            video: videos.skiSnowboardClass,
            caption: { es: 'Clase de snowboard y esquí', en: 'Snowboard and ski class' },
          },
        ],
      },
    ],
  },

  {
    slug: 'pequenos-senderistas',
    nav: { es: 'Pequeños Senderistas', en: 'Little Hikers' },
    title: { es: 'Pequeños Senderistas', en: 'Little Hikers' },
    summary: {
      es: 'Caminatas y eventos para niños y sus familias.',
      en: 'Hikes and events for kids and their families.',
    },
    intro: {
      es: 'Inculcar el amor por la naturaleza a temprana edad es la clave para un mejor futuro. Por eso organizamos caminatas y eventos para niños y sus familias.',
      en: "Teaching kids to love nature early is the key to a better future. That's why we organize hikes and events for children and their families.",
    },
    heroImage: image('galleries/little-hikers/26-5837'),
    cardImage: image('galleries/little-hikers/21-5848'),
    sections: [
      {
        type: 'gallery',
        title: {
          es: 'Porque los niños son lo más importante',
          en: 'Because kids are what matter most',
        },
        // Group photos with the Pequeños Senderistas flag.
        photos: gallery('little-hikers', { es: 'Pequeños Senderistas', en: 'Little Hikers' }),
      },
      {
        type: 'locations',
        heading: { es: 'Nuestras salidas', en: 'Our outings' },
        intro: { es: 'Elige una salida para ver sus fotos.', en: 'Pick an outing to see its photos.' },
        // Each outing's photos go in src/assets/images/galleries/little-hikers-<outing>.
        places: [
          outing({ es: 'Acuario de Seattle', en: 'Seattle Aquarium' }, 'aquarium'),
          outing({ es: 'Reforestación', en: 'Tree planting' }, 'tree-planting'),
          outing({ es: 'Senderos', en: 'Trails' }, 'trails'),
          outing({ es: 'Esclusas de Ballard', en: 'Ballard Locks' }, 'ballard-locks'),
          outing({ es: 'Paseo por Seattle', en: 'Around Seattle' }, 'seattle'),
          outing({ es: 'Playa y lago', en: 'Beach and lake' }, 'beach-lake'),
          outing({ es: 'Fiestas y convivios', en: 'Parties and get-togethers' }, 'celebrations'),
          outing({ es: 'En la nieve', en: 'In the snow' }, 'snow'),
        ],
      },
      {
        type: 'videos',
        heading: VIDEOS_HEADING,
        items: [
          {
            title: { es: 'Pequeños Senderistas en el acuario', en: 'Little Hikers at the aquarium' },
            text: {
              es: ['Visita al Acuario de Seattle', '18 de octubre de 2026'],
              en: ['A visit to the Seattle Aquarium', 'October 18, 2026'],
            },
            video: videos.seattleAquarium,
          },
          {
            title: { es: 'Algunos de nuestros eventos', en: 'Some of our events' },
            text: {
              es: ['Momentos de los eventos de Pequeños Senderistas'],
              en: ['Moments from our Little Hikers events'],
            },
            video: videos.kidsEvents,
          },
          {
            title: { es: 'Celebración del día del niño', en: "Children's Day celebration" },
            text: {
              es: [
                'Esta es la razón por la cual el grupo trabaja fuerte todos los días: la niñez es el futuro',
                '28 de abril de 2024',
              ],
              en: ['This is why our group works hard every day: children are the future', 'April 28, 2024'],
            },
            video: videos.kidsDay,
          },
          {
            title: 'Snoqualmie Falls',
            text: {
              es: ['Los Pequeños Senderistas en las cascadas de Snoqualmie Falls', '23 de marzo de 2024'],
              en: ['The Little Hikers at Snoqualmie Falls', 'March 23, 2024'],
            },
            video: videos.snoqualmieFalls,
          },
          {
            title: { es: 'Convivio en Wenatchee', en: 'Get-together in Wenatchee' },
            text: {
              es: ['Convivio con la comunidad de Wenatchee y los animalitos'],
              en: ['A get-together with the Wenatchee community, and some furry friends'],
            },
            video: videos.wenatcheeGathering,
          },
        ],
      },
    ],
  },

  {
    slug: 'comunidad',
    nav: { es: 'Comunidad', en: 'Community' },
    title: { es: 'Comunidad', en: 'Community' },
    summary: {
      es: 'Limpieza de senderos y playas, plantación de árboles y más.',
      en: 'Trail and beach cleanups, tree planting and more.',
    },
    intro: {
      es: 'Limpiamos parques y playas, plantamos árboles y abrimos senderos. Trabajamos para la comunidad que nos recibe.',
      en: 'We clean up parks and beaches, plant trees and clear trails, working for the community that welcomes us.',
    },
    heroImage: image('galleries/outdoors/02-sunset-flag'),
    cardImage: image('galleries/trips/03-group-with-flag'),
    sections: [
      {
        type: 'gallery',
        title: { es: 'Con Alex Honnold en Salt Lake City', en: 'With Alex Honnold in Salt Lake City' },
        intro: {
          es: 'Fuimos a la masterclass del escalador Alex Honnold en el TGA Travel, Gear & Adventure Show de Salt Lake City, Utah. Nos tomamos fotos con él y nos firmó nuestras camisetas. 23 de junio de 2026.',
          en: 'We went to climber Alex Honnold’s masterclass at the TGA Travel, Gear & Adventure Show in Salt Lake City, Utah. We took photos with him and he signed our shirts. June 23, 2026.',
        },
        photos: gallery('alex-honnold', { es: 'Con Alex Honnold', en: 'With Alex Honnold' }),
        videos: [
          {
            video: videos.alexHonnold,
            caption: { es: 'Alex Honnold · Salt Lake City, Utah', en: 'Alex Honnold · Salt Lake City, Utah' },
          },
        ],
      },
      {
        type: 'gallery',
        title: { es: 'Con NAMI Eastside', en: 'With NAMI Eastside' },
        intro: {
          es: 'El 9 de octubre de 2026, en la gala del Día Mundial de la Salud Mental de NAMI Eastside, que celebraba sus 25 años, recibimos “An Invitation to Hike”: una contribución en memoria de Girish Joshi, para que más personas disfruten de la paz que él encontraba en las montañas. También estuvimos en la 5ta Velada Familias Latinas de NAMI Eastside y King County, un espacio para conectar, aprender y acompañarnos.',
          en: 'On October 9, 2026, at the NAMI Eastside World Mental Health Day Gala, which celebrated its 25 years, we received “An Invitation to Hike”: a contribution in memory of Girish Joshi, so that more people can enjoy the peace he found in the mountains. We also joined the 5th Velada Familias Latinas by NAMI Eastside and King County, a space to connect, learn and support each other.',
        },
        photos: gallery('nami-eastside', { es: 'Con NAMI Eastside', en: 'With NAMI Eastside' }),
      },
      {
        type: 'videos',
        heading: { es: 'Trabajando para la comunidad', en: 'Working for the community' },
        items: [
          {
            title: { es: 'Caminata de concientización sobre el cáncer de mama', en: 'Breast cancer awareness walk' },
            text: {
              es: ['Caminamos juntos para crear conciencia sobre el cáncer de mama', '31 de octubre de 2026'],
              en: ['We walked together to raise awareness of breast cancer', 'October 31, 2026'],
            },
            video: videos.breastCancerWalk,
          },
          {
            title: { es: 'Comunidad en bicicleta', en: 'Community bike ride' },
            text: {
              es: ['Un paseo en bicicleta con el Centro Cultural Mexicano', '24 de octubre de 2026'],
              en: ['A bike ride with the Centro Cultural Mexicano', 'October 24, 2026'],
            },
            video: videos.communityBikeRide,
          },
          {
            title: { es: 'Reforestación en Hilltop Park', en: 'Reforestation at Hilltop Park' },
            text: {
              es: ['Plantando árboles para la comunidad', '15 de agosto de 2026'],
              en: ['Planting trees for the community', 'August 15, 2026'],
            },
            video: videos.hilltopPark,
          },
          {
            title: { es: 'Maratón de Seattle', en: 'Seattle Marathon' },
            text: {
              es: ['2025 UW Medicine Seattle Marathon y medio maratón', '30 de noviembre de 2025'],
              en: ['2025 UW Medicine Seattle Marathon and Half Marathon', 'November 30, 2025'],
            },
            video: videos.seattleMarathon2025,
          },
          {
            title: { es: 'Labor comunitario en Poo Poo Point', en: 'Community work at Poo Poo Point' },
            text: {
              es: ['Trabajo comunitario en el sendero de Poo Poo Point', 'Diciembre de 2024'],
              en: ['Community work on the Poo Poo Point trail', 'December 2024'],
            },
            video: videos.pooPooPointTrailWork,
          },
          {
            title: { es: 'Poo Poo Point después del ciclón bomba', en: 'Poo Poo Point after the bomb cyclone' },
            text: {
              es: ['Limpiando y cortando los árboles derribados por el ciclón bomba en el PNW', '1 de diciembre de 2024'],
              en: ['Clearing and cutting the trees brought down by the bomb cyclone in the PNW', 'December 1, 2024'],
            },
            video: videos.pooPooPointBombCyclone,
          },
          {
            title: { es: 'Limpieza en Poo Poo Point', en: 'Cleanup at Poo Poo Point' },
            text: {
              es: ['Despejamos el sendero de los árboles que cayeron sobre él'],
              en: ['We cleared the trail of the trees that had fallen across it'],
            },
            // Photos instead of a video, from src/assets/images/galleries/poo-poo-point.
            photos: gallery('poo-poo-point', { es: 'Limpieza en Poo Poo Point', en: 'Cleanup at Poo Poo Point' }),
          },
          {
            title: { es: 'Reforestación y servicio comunitario', en: 'Reforestation and community service' },
            text: {
              es: ['Celebramos nuestro 3er aniversario sirviendo a la comunidad'],
              en: ['We celebrated our 3rd anniversary by serving the community'],
            },
            video: videos.communityAnniversary,
          },
          {
            title: { es: 'Encuentro comunitario', en: 'Community gathering' },
            text: {
              es: ['Representamos a Montañistas de Washington en un encuentro con la comunidad'],
              en: ['We represented Montañistas de Washington at a community gathering'],
            },
            // Photos instead of a video, from src/assets/images/galleries/community-gathering.
            photos: aim(gallery('community-gathering', { es: 'Encuentro comunitario', en: 'Community gathering' }), '50% 50%', '30% 50%'),
          },
        ],
      },
      {
        type: 'gallery',
        title: { es: 'Explore the Outdoors Family Fair', en: 'Explore the Outdoors Family Fair' },
        intro: {
          es: 'Pusimos nuestra mesa en la feria familiar de Cascade PBS en Washington Hall, Seattle, para mostrar nuestro equipo y compartir con las familias que quieren explorar el aire libre. 1 de febrero de 2025.',
          en: 'We set up our table at the Cascade PBS family fair at Washington Hall, Seattle, to show our gear and share with families who want to explore the outdoors. February 1, 2025.',
        },
        photos: gallery('family-fair', { es: 'Feria familiar', en: 'Family fair' }),
        // The video is from the fair the year before.
        videos: [
          {
            video: videos.familyFair,
            caption: { es: 'Explore the Outdoors Family Fair · 2024', en: 'Explore the Outdoors Family Fair · 2024' },
          },
        ],
      },
    ],
  },
]
