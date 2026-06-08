/* All site words live here so it's easy to edit. */
window.SITE_CONTENT = {
  meta: {
    mapsQuery: 'Scotch Plains Public Library 1927 Bartle Ave Scotch Plains NJ',
    googleFormUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLScDFsD2152FNQxAB9Ov6mk9WoEgdV2L4tz3K5jfUZnP_Y07pQ/viewform',
    siteCredit: 'Made By Sivasarana With Effort',
  },

  hero: {
    pill: 'Summer Math • Middle School • SPF',
    title: 'Horizon Scholars of SPF',
    subtitle:
      'A summer tutoring program built to help students get ahead in middle school math and feel confident going into the school year.',
    primaryCta: 'See sign up info',
    secondaryCta: 'View pricing',
    stats: [
      { num: '6', label: 'Units per grade level' },
      { num: '3', label: 'Sessions per unit' },
      { num: '$90', label: 'Per unit (3 sessions)' },
    ],
    card: {
      badge: 'Summer intensive',
      headline: 'Small, focused sessions that feel clear, fast, and fun.',
      highlights: [
        'Choose 1 grade level and the units you want (up to 6).',
        'Clear skills progression + lots of practice problems.',
        'Hosted at Scotch Plains Public Library.',
      ],
      note:
        'ELA + VoTech tutoring are coming soon. This page is focused on the summer math program.',
      cta: 'Jump to sign up →',
    },
  },

  program: {
    title: 'Program overview',
    intro:
      "For each grade level there are 6 units, and each unit contains 3 lessons (sessions). Students can sign up for 1 grade level and choose as many units as they'd like from the 6 available.",
    cards: [
      {
        title: 'Flexible sign up',
        body: 'Pick your grade level, then choose 1–6 units depending on your goals and schedule.',
      },
      {
        title: 'Designed for momentum',
        body: 'Two classes per week. One unit takes 3 classes, so it typically completes over about 2 weeks.',
      },
      {
        title: 'Real Algebra 1 prep',
        body: 'Our 8th Grade/Algebra 1 intensive is advanced and helps students prepare for a real high-school level Algebra 1 course.',
      },
    ],
  },

  pricing: {
    title: 'Pricing',
    intro:
      "Each unit includes 3 sessions and costs $90. Your total depends on how many units you choose within your grade level (up to 6).",
    eyebrow: 'Simple pricing',
    headline: '$90 per unit (3 sessions)',
    sub: 'Use the slider to preview totals.',
    calcLabel: 'How many units?',
    calcUnitsWord: 'units',
    fineprint:
      'Pricing shown is per student for the number of units selected (within one grade level).',
    tableCol1: 'Units',
    tableCol2: 'Total',
    scheduleTitle: 'Schedule pace',
    scheduleBody:
      'For each grade level, there are 2 classes per week. Since one unit takes 3 classes, it usually stretches over about 2 weeks.',
    rows: [
      { units: 1, total: 90 },
      { units: 2, total: 180 },
      { units: 3, total: 270 },
      { units: 4, total: 360 },
      { units: 5, total: 450 },
      { units: 6, total: 540, label: 'All 6 units' },
    ],
  },

  syllabus: {
    title: 'Summer Intensive Syllabi',
    intro:
      'Browse each grade-level intensive below. Every course has 6 units (3 sessions per unit).',
    datesNote: 'All Dates/Units/And Times (PLEASE READ CAREFULLY!!!)',
    courses: [
      {
        id: 'syllabus-6th',
        title: '6th Grade Summer Intensive Sign Up',
        intro:
          'The 6th Grade Summer Intensive Course is an advanced Course that helps prepare students for a real 7th Grade or Pre-algebra course.',
        units: [
          'Unit 1: The basics of exponents',
          'Unit 2: The basics of inequalities',
          'Unit 3: Operations with fractions and ratios',
          'Unit 4: Prime and Composite Numbers',
          'Unit 5: Analyzing a data set (mean, median, mode, and range)',
          'Unit 6: PEMDAS',
        ],
        prerequisitesTitle: 'Pre-Requisites:',
        prerequisites: [
          'Successful completion of 4th grade is needed at the very minimum.',
          'Successful completion of 5th grade is recommended.',
        ],
        ageRequirements:
          'For this course students must be at least 10-12 years of age and going into 5th or 6th grade.',
      },
      {
        id: 'syllabus-7th',
        title: '7th Grade/Pre-Algebra Summer Intensive Sign Up',
        intro:
          'The 7th Grade/Pre-Algebra Summer Intensive Course is an advanced Course that helps prepare students for a real 7th Grade or Pre-Algebra course.',
        units: [
          'Unit 1: Solving equations and inequalities in terms of x',
          'Unit 2: Linear equation formula (y=mx+b)',
          'Unit 3: Graphing equations and inequalities',
          'Unit 4: Scale factor and proportions',
          'Unit 5: Basic Probability',
          'Unit 6: Basics of Middle School Geometry',
        ],
        prerequisitesTitle: 'Pre Requisites:',
        prerequisites: ['Students must know the basic concepts of math (not Algebra).'],
        ageRequirements:
          'For this course students must be at least 11-13 years of age and going into 6th, 7th, or 8th grade.',
      },
      {
        id: 'syllabus-8th',
        title: '8th Grade/Algebra 1 Summer Intensive Sign Up',
        intro:
          'The 8th Grade/Algebra 1 Summer Intensive Course is an advanced Course that helps prepare students for a real Algebra 1 class. Algebra 1 is a high school-level course.',
        units: [
          'Unit 1: Simplifying Expressions (7th grade/Pre-Algebra Recap)',
          'Unit 2: Perfect Squares and the Pythagorean Theorem',
          'Unit 3: Inequalities and Systems of Equations and Graphing',
          'Unit 4: Linear, Exponential, and Quadratic Functions',
          'Unit 5: Intro to Functions and Function Transformations',
          'Unit 6: Exponent Rules, Simplifying Radicals and Expressions (Geometry Prep)',
        ],
        prerequisitesTitle: '"Pre Requisites"',
        prerequisites: ['A student is advised to know the concepts of Pre-Algebra.'],
        prerequisitesAsText: true,
        ageRequirements:
          'For this course students must be at least 12-14 years of age and going into 7th, 8th, or 9th grade.',
      },
    ],
  },

  materials: {
    title: 'Materials',
    intro: 'Bring these to every session so you're ready to work.',
    cards: [
      {
        title: 'Charged iPad',
        body: 'Students are required to bring their CHARGED school‑issued iPads to each session.',
      },
      {
        title: 'Pencils + eraser',
        body: 'We recommend multiple pencils and an eraser for quick practice and corrections.',
      },
      {
        title: 'Notebook',
        body: 'A notebook is needed for writing and solving problems, and it's useful to reuse for future classes.',
      },
    ],
  },

  location: {
    title: 'Location',
    intro: 'Hosted in-person in Scotch Plains-Fanwood.',
    cardTitle: 'Scotch Plains Public Library',
    address: '1927 Bartle Ave, Scotch Plains, NJ',
    body:
      'Classes will be held at the Scotch Plains Public Library. You can use the button to open directions.',
    cta: 'Sign up info',
    detailsTitle: 'Program details',
    details: [
      'Summer tutoring program (Math).',
      'Students select a grade level and units (1–6).',
      'Two classes per week; each unit is 3 sessions.',
    ],
    comingSoonTitle: 'Coming soon',
    comingSoonBody:
      'ELA tutoring and VoTech tutoring are coming soon. This page will be updated as those options launch.',
  },

  about: {
    title: 'About Horizon Scholars of SPF',
    intro: 'Tutoring for middle school mathematics — built by students who love math and want others to succeed.',
    arnav: {
      name: 'Arnav Raut',
      tag: 'Founder • Middle school math + Algebra enthusiast',
      bio:
        'Arnav Raut is a Distinguished Honor Roll student on track to graduating Malcolm. E. Nettingham Middle School in Scotch Plains near the top of his class. In September of 2026, he will be joining as a member of the AIT Class of 2030 at UCVTS. Arnav is a Boy Scout and has reached his Star Rank as of May 2026. He plans to get to the Eagle Scout Rank before the end of high school. Math has been one of Arnav\'s best subjects and he enjoyed learning Algebra throughout middle school. Arnav and Vyom have been going to the same middle school, and he is extremely thrilled and excited to tutor anyone who joins this program.',
    },
    vyom: {
      name: 'Vyom Bhosle',
      tag: 'Founder • Straight-A • Loves teaching',
      bio:
        'Vyom is a Straight‑A/Distinguished Honor Roll student located in Nettingham Middle School in Scotch Plains, NJ. He has participated in the Nettingham Jazz Band for 2 years, Nettingham Crimson Choir for 1 year, Nettingham PALS in 8th Grade, and the NPAC program for 3 years. In the 2026–2027 school year he will be joining the UCVTS School District and going to the Union County Magnet High School. He and Arnav created this program to give others the chance to get ahead, learn more, and excel in studies. He is so happy to teach others, and he hopes that anyone who decides to join the program will learn and have fun this summer!',
    },
  },

  contact: {
    title: 'Contact & FAQs',
    intro: 'Have a question? Reach out to a customer service advisor — we\'re happy to help.',
    email: 'horizonscholars2@gmail.com',
    phone: '1-352-502-6528',
    emailLabel: 'Email us',
    phoneLabel: 'Call us',
    note: 'Either option works for reaching a customer service advisor. We\'ll get back to you as soon as possible.',
    faqs: [
      {
        q: 'How do I sign up?',
        a: 'Fill out the Google Form in the Sign Up section above. We\'ll follow up with dates, times, and payment details.',
      },
      {
        q: 'Can my child take more than one grade level?',
        a: 'Students sign up for one grade level per program. If you have questions about placement, reach out to us directly.',
      },
      {
        q: 'What if we need to cancel or reschedule?',
        a: 'Contact us by email or phone as soon as possible and we\'ll do our best to accommodate.',
      },
      {
        q: 'Is there a discount for signing up for all 6 units?',
        a: 'Pricing is $90 per unit regardless of how many you select. The total for all 6 units is $540.',
      },
    ],
  },

  signup: {
    title: 'Sign up',
    body: 'Complete the official Google Form below to register for the summer program.',
    steps: [
      'Choose your grade level and course on the form.',
      'Fill in student and guardian information.',
      'Submit — we'll follow up with dates, times, and next steps.',
    ],
    openFormLabel: 'Open Google Form to sign up',
    button: 'Open Google Form',
  },

  footer: {
    title: 'Horizon Scholars of SPF',
    sub: 'Summer tutoring • Middle school mathematics • Scotch Plains-Fanwood',
  },
};
