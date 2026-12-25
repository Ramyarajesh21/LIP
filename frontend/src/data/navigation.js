
export const navigation = [
  {
    label: 'Home',
    href: '/',
  },

  {
    label: 'About Us',
    href: '/about',
    children: [
      {
        label: 'Why LIVE IN PEACE',
        href: '/about/why-live-in-peace',
        page: 2,
      },
      {
        label: 'Vision, Mission & Core Values',
        href: '/about/vision-mission-values',
        page: 3,
      },
      {
        label: 'Founder’s Message',
        href: '/about/founders-message',
        page: 28,
      },
      {
        label: 'Roadmap',
        href: '/about/roadmap',
        page: 29,
      },
      {
        label: 'Transparency & Governance',
        href: '/about/transparency-governance',
        page: 25,
      },
      {
        label: 'Impact',
        href: '/about/impact',
        page: 24,
      },
    ],
  },

  {
    label: 'Human Development',
    href: '/human-development',
    children: [
      {
        label: 'Human Development Framework',
        href: '/human-development',
        page: 4,
      },
      {
        label: 'Lifelong Human Development Journey',
        href: '/human-development/lifelong-journey',
        page: 5,
      },
      {
        label: 'Individuals & Self-Development',
        href: '/human-development/individuals',
        page: 6,
      },
      {
        label: 'Families & Parenthood',
        href: '/human-development/families',
        page: 7,
      },
    ],
  },

  {
    label: 'Programmes',
    href: '/programmes',
    megaMenu: true,
    children: [
      {
        label: 'Schools & Educational Institutions',
        href: '/programmes/schools',
        page: 8,
        group: 'serve',
      },
      {
        label: 'Teachers & Educators',
        href: '/programmes/teachers',
        page: 9,
        group: 'serve',
      },
      {
        label: 'Healthcare Professionals',
        href: '/programmes/healthcare-professionals',
        page: 10,
        group: 'serve',
      },
      {
        label: 'Corporates',
        href: '/programmes/corporates',
        page: 11,
        group: 'serve',
      },
      {
        label: 'Communities',
        href: '/programmes/communities',
        page: 12,
        group: 'serve',
      },
      {
        label: 'Youth',
        href: '/programmes/youth',
        page: 13,
        group: 'serve',
      },
      {
        label: 'LIVE IN PEACE Club',
        href: '/programmes/clubs',
        page: 15,
        group: 'engage',
      },
      {
        label: 'LIVE IN PEACE Educator',
        href: '/programmes/educators',
        page: 16,
        group: 'engage',
      },
      {
        label: 'Volunteer Network',
        href: '/programmes/volunteers',
        page: 17,
        group: 'engage',
      },
    ],
  },

  {
    label: 'Get Involved',
    href: '/get-involved',
    children: [
      {
        label: 'Join Membership',
        href: '/get-involved/membership',
        page: 22,
      },
      {
        label: 'Get Involved',
        href: '/get-involved',
        page: 23,
      },
      {
        label: 'Partnerships',
        href: '/get-involved/partnerships',
        page: 18,
      },
      {
        label: 'Recognition, Awards & Certification',
        href: '/get-involved/recognition',
        page: 19,
      },
    ],
  },

  {
    label: 'Learning Centre',
    href: '/learning-centre',
    children: [
      {
        label: 'Learning Centre & Knowledge Library',
        href: '/learning-centre',
        page: 20,
      },
      {
        label: 'Learning Resources',
        href: '/learning-centre#learning-resources',
      },
      {
        label: 'Educational Programmes',
        href: '/learning-centre#educational-programmes',
      },
      {
        label: 'Educator Resources',
        href: '/learning-centre#educator-resources',
      },
    ],
  },

  {
    label: 'Global Vision',
    href: '/global-vision',
    children: [
      {
        label: 'Humanity & Global Peace',
        href: '/global-vision/humanity-global-peace',
        page: 14,
      },
      {
        label: 'Global Movement',
        href: '/global-vision/global-movement',
        page: 21,
      },
      {
        label: 'Future Civilization',
        href: '/global-vision/future-civilization',
        page: 30,
      },
    ],
  },

  {
    label: 'Contact',
    href: '/contact',
    children: [
      {
        label: 'Contact & Enquiry',
        href: '/contact',
        page: 26,
      },
      {
        label: 'FAQ',
        href: '/contact/faq',
        page: 27,
      },
    ],
  },
];
