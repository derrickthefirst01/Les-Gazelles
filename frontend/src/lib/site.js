export const SCHOOL = {
  name: 'Les Gazelles Nursery and Primary School',
  shortName: 'Les Gazelles',
  email: 'apape2007@gmail.com',
  phoneDisplay: '+250 788 530 824',
  phoneHref: 'tel:+250788530824',
  address: 'Musamvu, Karenge, Kibungo, Ngoma, Eastern Province, Rwanda',
  addressShort: 'Musamvu, Karenge, Kibungo, Ngoma',
  whatsapp:
    'https://wa.me/250788530824?text=' +
    encodeURIComponent(
      'Hello Les Gazelles Nursery and Primary School. I would like to know more about admission requirements.'
    ),
  directions:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(
      'Les Gazelles Nursery and Primary School, Musamvu, Karenge, Kibungo, Ngoma, Rwanda'
    ),
};

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about/',
    children: [
      { label: 'Our School', href: '/about/' },
      { label: 'Mission & Vision', href: '/mission-vision/' },
      { label: 'School Life', href: '/school-life/' },
    ],
  },
  {
    label: 'Academics',
    href: '/academics/',
    children: [
      { label: 'Academics Overview', href: '/academics/' },
      { label: 'Pre-Primary (PPR)', href: '/pre-primary/' },
      { label: 'Primary (PR)', href: '/primary/' },
    ],
  },
  { label: 'Teachers', href: '/teachers/' },
  { label: 'Admissions', href: '/admissions/' },
  { label: 'News & Events', href: '/news/' },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'Contact', href: '/contact/' },
];

export const CATEGORIES = [
  'School Environment',
  'Pre-Primary',
  'Primary',
  'Classrooms',
  'Learning Activities',
  'Events',
];

export const DEMO_NOTICE =
  'This is a temporary demonstration image. It is not an actual photograph of Les Gazelles and is clearly labelled until authentic school photos are uploaded.';

export const PAGE_PATHS = [
  '/about/',
  '/mission-vision/',
  '/academics/',
  '/pre-primary/',
  '/primary/',
  '/teachers/',
  '/admissions/',
  '/apply/',
  '/school-life/',
  '/news/',
  '/gallery/',
  '/contact/',
  '/admin/',
  '/admin/photos/',
  '/admin/enquiries/',
  '/admin/applications/',
];
