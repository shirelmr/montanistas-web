// "En los medios" page: TV, radio and video stories about the group, and
// events we were invited to.

import { gallery, image } from './images'
import { videos } from './videos'

export const mediaPage = {
  path: '/en-los-medios',
  nav: { es: 'Medios', en: 'Media' },
  title: { es: 'En los medios', en: 'In the media' },
  intro: {
    es: 'Reportajes, entrevistas y videos sobre Montañistas de Washington.',
    en: 'News stories, interviews and videos about Montañistas de Washington.',
  },
  heroImage: image('galleries/trips/17-crater-rim-team'),
}

// Each report shows its line of text above its video, one after the other.
export const foxReport = {
  heading: { es: 'Reportajes Fox Local News', en: 'Fox Local News reports' },
  reports: [
    {
      subtitle: {
        es: 'Reportaje de Q13 Fox News haciendo cima en la montaña Rainier a los 14,410 pies de altura. Pablo Gaviria (reportero)',
        en: 'Q13 Fox News story on reaching the summit of Mount Rainier at 14,410 feet. Pablo Gaviria (reporter)',
      },
      video: videos.foxSummit,
    },
    {
      subtitle: {
        es: 'Reportaje de FOX 13: montañistas latinos entrenan a la próxima generación de senderistas',
        en: 'FOX 13 story: Latino mountaineers train the next generation of hikers',
      },
      video: videos.foxNextGeneration,
    },
  ],
}

// Each row holds one (full width) or two (side by side) interviews. An
// item can show `photos` instead of a video: the first one, cropped to the
// video's size and aimed at its `at` point, opens large with the rest when
// clicked.
export const interviews = {
  heading: { es: 'Entrevistas', en: 'Interviews' },
  rows: [
    [
      {
        title: { es: 'Seguridad en la montaña', en: 'Mountain safety' },
        text: {
          es: 'VT Radio Universal presenta a Montañistas de Washington hablando de seguridad en la montaña',
          en: 'VT Radio Universal features Montañistas de Washington talking about mountain safety',
        },
        video: videos.mountainSafetyRadio,
      },
      {
        title: { es: 'En VT Radio Universal', en: 'At VT Radio Universal' },
        text: {
          es: 'Nuestras visitas a Voice Tacoma Radio Universal: celebramos con el certificado del Secretario de Estado de Washington, posamos con nuestra bandera, partimos pastel con nuestro logo y les entregamos un reconocimiento de agradecimiento',
          en: 'Our visits to Voice Tacoma Radio Universal: we celebrated with the Washington Secretary of State certificate, posed with our flag, cut cakes with our logo and gave them a certificate of thanks',
        },
        photos: gallery('vt-radio-universal', {
          es: 'Montañistas de Washington en VT Radio Universal',
          en: 'Montañistas de Washington at VT Radio Universal',
        }).map((photo, i) => (i ? photo : { ...photo, at: '50% 60%' })),
      },
    ],
    [
      {
        title: { es: 'Rompiendo barreras', en: 'Breaking barriers' },
        text: {
          es: 'Centro Cultural Mexicano Radio conversa con Marcos Bueno y Alicia Tapia sobre cómo acercar las actividades al aire libre a la comunidad hispanohablante',
          en: 'Centro Cultural Mexicano Radio talks with Marcos Bueno and Alicia Tapia about bringing the outdoors to the Spanish-speaking community',
        },
        video: videos.ccmRadio,
      },
      {
        title: 'Shared Peaks',
        text: {
          es: 'Un video de Kinetic Village sobre la montaña, el café y la comunidad de Montañistas de Washington',
          en: 'A video by Kinetic Village about the climb, the coffee and the community of Montañistas de Washington',
        },
        video: videos.sharedPeaks,
      },
    ],
    [
      {
        title: { es: 'Entrevista con Sol Castro', en: 'Interview with Sol Castro' },
        text: {
          es: 'Podcast con Sol Castro, alpinista profesional de México',
          en: 'A podcast with Sol Castro, a professional mountaineer from Mexico',
        },
        video: videos.solCastroPodcast,
      },
    ],
  ],
}

// Drawn like the community videos: the video beside a short description.
export const events = {
  heading: { es: 'Eventos', en: 'Events' },
  items: [
    {
      title: 'Alex Honnold',
      text: {
        es: ['Montañistas de Washington con el escalador Alex Honnold en Salt Lake City, Utah'],
        en: ['Montañistas de Washington with climber Alex Honnold in Salt Lake City, Utah'],
      },
      video: videos.alexHonnold,
    },
    {
      title: 'Explore the Outdoors Family Fair',
      text: {
        es: ['Montañistas de Washington en la feria familiar de Cascade PBS para explorar el aire libre'],
        en: ['Montañistas de Washington at the Cascade PBS family fair about exploring the outdoors'],
      },
      video: videos.familyFair,
    },
  ],
}
