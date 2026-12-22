export const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
  if (!path) return BASE_PATH ? `${BASE_PATH}/` : '/';
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('tel:') ||
    path.startsWith('mailto:') ||
    path.startsWith('#')
  ) {
    return path;
  }
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (BASE_PATH && clean.startsWith(`${BASE_PATH}/`)) return clean;
  if (BASE_PATH && clean === BASE_PATH) return `${BASE_PATH}/`;
  return `${BASE_PATH}${clean}`;
}

export const SITE = {
  name: 'Swaralaya Speech Therapy and Rehabilitation Centre',
  shortName: 'Swaralaya',
  altName: 'Swaralaya Child Development & Rehabilitation Centre',
  tagline: 'Progress at Every Age',
  origin: 'https://marketdoor10-darsh.github.io',
  url: 'https://marketdoor10-darsh.github.io/swaralaya-speech-therapy-centre',
  phoneDisplay: '8861958686',
  phoneFormatted: '+91 88619 58686',
  phoneHref: 'tel:+918861958686',
  whatsappHref: 'https://wa.me/918861958686',
  whatsappEnquiryHref:
    'https://wa.me/918861958686?text=Hello%20Swaralaya%20Team%2C%20I%20would%20like%20to%20enquire%20about%20therapy%20services.',
  address: {
    street: '155, 19th Main Road, 2nd Block',
    locality: 'Rajajinagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    postalCode: '560010',
    country: 'India',
    full: '155, 19th Main Road, 2nd Block, Rajajinagar, Bengaluru, Karnataka – 560010, India.',
  },
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=155+19th+Main+Road+2nd+Block+Rajajinagar+Bengaluru+Karnataka+560010',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=155,+19th+Main+Road,+2nd+Block,+Rajajinagar,+Bengaluru,+Karnataka+560010&output=embed',
  serviceAreas: [
    'Rajajinagar',
    'Basaveshwaranagar',
    'Vijayanagar',
    'Mahalakshmipuram',
    'Mahakavi Kuvempu Nagar',
    'Gayathrinagar',
    'Subramanya Nagar',
    'Mahalakshmi Layout',
  ],
  deliveryModes: [
    'Centre-based therapy',
    'Home-based therapy',
    'Online therapy',
  ],
};

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us/' },
  {
    label: 'Services',
    href: '/services/',
    children: [
      {
        label: 'Speech and Language Therapy',
        href: '/services/speech-language-therapy/',
        description: 'Child & adult speech, language, OPT, and feeding therapy',
      },
      {
        label: 'Occupational Therapy',
        href: '/services/occupational-therapy/',
        description: 'Sensory integration, motor skills, self-care & adult rehab',
      },
      {
        label: 'Behavioural Therapy',
        href: '/services/behavioural-therapy/',
        description: 'ABA therapy, behaviour management & parent training',
      },
      {
        label: 'Physiotherapy',
        href: '/services/physiotherapy/',
        description: 'Paediatric, neurodevelopmental & mobility rehabilitation',
      },
      {
        label: 'Early Intervention',
        href: '/services/early-intervention/',
        description: 'Early developmental support for infants & young children',
      },
    ],
  },
  { label: 'Our Approach', href: '/our-approach/' },
  { label: 'Contact Us', href: '/contact-us/' },
];

export const ALL_SERVICE_LINKS = [
  { label: 'All Therapy Services', href: '/services/' },
  { label: 'Speech and Language Therapy', href: '/services/speech-language-therapy/' },
  { label: 'Child Speech Therapy', href: '/services/child-speech-therapy/' },
  { label: 'Adult Speech Therapy', href: '/services/adult-speech-therapy/' },
  { label: 'Oral Placement Therapy (OPT)', href: '/services/oral-placement-therapy/' },
  { label: 'Feeding Therapy', href: '/services/feeding-therapy/' },
  { label: 'Occupational Therapy', href: '/services/occupational-therapy/' },
  { label: 'Child Occupational Therapy', href: '/services/child-occupational-therapy/' },
  { label: 'Adult Occupational Therapy', href: '/services/adult-occupational-therapy/' },
  { label: 'Behavioural Therapy', href: '/services/behavioural-therapy/' },
  { label: 'ABA Therapy', href: '/services/aba-therapy/' },
  { label: 'Behaviour Management', href: '/services/behaviour-management/' },
  { label: 'Physiotherapy', href: '/services/physiotherapy/' },
  { label: 'Early Intervention', href: '/services/early-intervention/' },
];
