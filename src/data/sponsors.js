// "Patrocinadores" page: the sponsor logos, then one section per moment
// shared with a sponsor. It is drawn like an activity page, so its sections
// use the same types as activities.js, plus `sponsors` for the logo band.

import { gallery, image } from './images'

export const sponsorsPage = {
  path: '/patrocinadores',
  nav: { es: 'Patrocinadores', en: 'Sponsors' },
  title: { es: 'Patrocinadores', en: 'Sponsors' },
  intro: {
    es: 'Las marcas que apoyan a Montañistas de Washington y los momentos que hemos compartido con ellas.',
    en: 'The brands that support Montañistas de Washington, and the moments we have shared with them.',
  },
  // The storefront has no people, so the banner text covers no faces.
  heroImage: image('galleries/black-diamond-seattle/01-our-table-at-black-diamond-seattle'),
  sections: [
    { type: 'sponsors' },
    {
      type: 'gallery',
      title: { es: 'Estreno de Shared Peaks en Black Diamond Seattle', en: 'Shared Peaks premiere at Black Diamond Seattle' },
      intro: {
        es: 'Black Diamond nos abrió las puertas de su tienda de Seattle, en Fremont, para el estreno de Shared Peaks, el cortometraje de Kinetic Village sobre la montaña, el café y nuestra comunidad. También vimos el reportaje de FOX 13 de nuestra cumbre en el Monte Rainier, compartimos nuestras historias con el público y celebramos con tacos y pastel.',
        en: 'Black Diamond opened the doors of its Seattle store, in Fremont, for the premiere of Shared Peaks, Kinetic Village’s short film about the climb, the coffee and our community. We also watched the FOX 13 story on our Mount Rainier summit, shared our stories with the audience and celebrated with tacos and cake.',
      },
      photos: gallery('black-diamond-seattle', { es: 'Black Diamond Seattle', en: 'Black Diamond Seattle' }),
    },
    {
      type: 'gallery',
      title: { es: 'En vivo desde Black Diamond Seattle', en: 'Live from Black Diamond Seattle' },
      intro: {
        es: 'También hicimos una transmisión en vivo desde la tienda de Black Diamond en Seattle. Montamos micrófonos, luces y cámaras frente a nuestro logo en la pantalla grande, conversamos con nuestra comunidad y aprovechamos para conocer el equipo de la tienda.',
        en: 'We also did a live broadcast from the Black Diamond store in Seattle. We set up microphones, lights and cameras in front of our logo on the big screen, talked with our community and took the chance to try out the gear in the store.',
      },
      photos: gallery('black-diamond-seattle-live', { es: 'En vivo desde Black Diamond Seattle', en: 'Live from Black Diamond Seattle' }),
    },
    {
      type: 'gallery',
      title: { es: 'Visita a Black Diamond en Salt Lake City', en: 'Visiting Black Diamond in Salt Lake City' },
      intro: {
        es: 'Visitamos la sede de Black Diamond en Salt Lake City, Utah. Conocimos a su equipo, recorrimos sus oficinas y su Test Lab, donde ponen a prueba el equipo, y también pasamos por Black Diamond ReRoute.',
        en: 'We visited Black Diamond’s headquarters in Salt Lake City, Utah. We met their team, toured their offices and their Test Lab, where they put the gear to the test, and also stopped by Black Diamond ReRoute.',
      },
      photos: gallery('black-diamond-salt-lake', { es: 'Black Diamond en Salt Lake City', en: 'Black Diamond in Salt Lake City' }),
    },
  ],
}
