// Central brand + contact details. Empty values are hidden in the UI.
export const site = {
  name: 'SpectraX AI',
  tagline: 'Intelligence, in full spectrum.',
  description:
    'SpectraX AI is an AI engineering company. We design, build and scale generative AI, data and cloud platforms — and the teams that run them.',
  email: 'hr@spectraxai.com',
  careersEmail: 'careers@spectraxai.com',
  phone: '',
  responseTime: 'We reply within one business day.',
  offices: [
    {
      city: 'Charlotte',
      country: 'United States',
      address: '10926 David Taylor Dr STE 120, Charlotte, NC 28262',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=10926+David+Taylor+Dr+STE+120%2C+Charlotte%2C+NC+28262%2C+United+States',
      mapsEmbed:
        'https://maps.google.com/maps?q=10926%20David%20Taylor%20Dr%20STE%20120%2C%20Charlotte%2C%20NC%2028262&z=15&output=embed',
    },
  ],
  socials: {
    linkedin: '',
    x: '',
    github: '',
  },
};

export const navigation = [
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services', menu: 'services' },
  { name: 'Industries', path: '/industries', menu: 'industries' },
  { name: 'Technologies', path: '/technologies', menu: 'technologies' },
  { name: 'Clients', path: '/clients' },
  { name: 'Careers', path: '/careers' },
  { name: 'Contact Us', path: '/contact' },
];
