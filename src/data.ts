/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  ObjectiveItem,
  ThemeTopic,
  ImportantDate,
  ScheduleDay,
  ExpectedParticipationItem,
  RegistrationFee,
  SponsorTier,
  GalleryItem,
  SpeakerItem
} from './types';

export const CONFERENCE_INFO = {
  title: 'ICBSTI-2026',
  fullTitle: 'International Conference on Bamboo: Science, Technology and Innovation for Sustainable Development',
  shortTitle: 'International Conference on Bamboo 2026',
  dateString: '17–18 September 2026',
  timingNote: 'Coinciding with World Bamboo Day (18 September)',
  organizer: 'Bamboo Research and Training Centre (BRTC), Chichpalli',
  coOrganizer: 'Maharashtra Forest Department, Government of Maharashtra',
  venue: 'Bamboo Research & Training Centre (BRTC), Chichpalli, Chandrapur, Maharashtra, India',
  venueShort: 'BRTC Chichpalli, India',
  expectedDelegates: '210+',
  email: 'brtcchichpalli@gmail.com',
  phone: '+91-7172-272999',
  website: 'www.icbsti2026.org',
  address: 'Mul Road, Chichpalli, Chandrapur District, Maharashtra – 442401, India',
  gpsCoords: '20.0461, 79.4312'
};

export const DEADLINES: ImportantDate[] = [
  { activity: 'Website & Portal Launch', date: 'June 2026', isPassed: true },
  { activity: 'Call for Abstracts Open', date: 'June 2026', isPassed: true },
  { activity: 'Early Bird Registration Deadline', date: '31 July 2026', isImportant: true },
  { activity: 'Abstract Submission Deadline', date: '15 August 2026', isImportant: true },
  { activity: 'Acceptance Notification', date: '25 August 2026' },
  { activity: 'Final Registration Deadline', date: '05 September 2026', isImportant: true },
  { activity: 'Conference Conduction', date: '17-18 September 2026' }
];

export const OBJECTIVES: ObjectiveItem[] = [
  {
    id: 'obj1',
    title: 'Scientific Knowledge Exchange',
    description: 'Promote interdisciplinary research discussions on bamboo biology, genetics, ecology, materials, and processing technologies.'
  },
  {
    id: 'obj2',
    title: 'Industry Linkages',
    description: 'Connect bamboo enterprises, researchers, and innovative material developers to bridge academic findings with commercial products.'
  },
  {
    id: 'obj3',
    title: 'Capacity Building',
    description: 'Train students, young researchers, and rural entrepreneurs through targeted workshops, mentoring sessions, and poster presentations.'
  },
  {
    id: 'obj4',
    title: 'Policy Dialogue',
    description: 'Facilitate active collaboration dynamic among government forest agencies, industry giants, and global/international organizations like WBO and INBAR.'
  },
  {
    id: 'obj5',
    title: 'Institutional Development',
    description: "Position BRTC Chichpalli as India's premier National Bamboo Knowledge Hub and an international focal point for sustainable bamboo technologies."
  }
];

export const BRTC_HIGHLIGHTS = [
  { text: 'AICTE Approved 3-Year Diploma in Bamboo Technology', isPromo: true },
  { text: 'Successfully running MSBTE Diploma Programme since 2017' },
  { text: 'A gorgeous 30+ Bamboo Species Conservation Nursery' },
  { text: 'Stellar state-of-the-art Bamboo Treatment & Seasoning Plant' },
  { text: 'Advanced Common Facility Centre for rural development' },
  { text: 'High-throughput Industrial Bamboo Processing Workshop' },
  { text: 'Fully equipped high-capacity Conference Hall (200 Capacity)' },
  { text: 'Comfortable on-campus Hostel Facility for students & trainees' },
  { text: 'More than 2000+ local and national trained beneficiaries' }
];

export const THEMES: ThemeTopic[] = [
  {
    id: 'theme1',
    title: 'Theme 1: Bamboo Biology, Genetics and Ecology',
    topics: [
      'Species Diversity & Resource Mapping',
      'Genetic Improvement & Propagation Techniques',
      'Sustainable Silviculture Practices',
      'Ecosystem Services & Landscape Restoration',
      'Flowering, Regeneration & Nursery Safeguards'
    ]
  },
  {
    id: 'theme2',
    title: 'Theme 2: Bamboo Materials and Structural Engineering',
    topics: [
      'Engineered Bamboo (Glu-lam, Scrimber)',
      'Structural Design & Joint Mechanics',
      'Green Construction & Modular Units',
      'Bamboo Reinforced Concrete applications',
      'Seismic Resistant Civil Architecture structures'
    ]
  },
  {
    id: 'theme3',
    title: 'Theme 3: Bamboo Processing, Composites and Advanced Materials',
    topics: [
      'Chemical & Thermal Preservation Technologies',
      'Laminated Bamboo Panels & Flooring',
      'Bamboo Composites (Polymer, Natural matrix)',
      'Nanocellulose extraction & high-tech uses',
      'Eco-friendly Adhesives & Advanced Bonding'
    ]
  },
  {
    id: 'theme4',
    title: 'Theme 4: Bamboo Bioenergy and Environmental Applications',
    topics: [
      'Activated Carbon & Bamboo Charcoal',
      'Second-generation Bioethanol',
      'Biogas & Pyrolysis systems',
      'Carbon Sequestration & Carbon Offsetting potentials',
      'Climate Resilience & Sustainable Afforestation'
    ]
  },
  {
    id: 'theme5',
    title: 'Theme 5: Bamboo Handicrafts, Livelihoods and Entrepreneurship',
    topics: [
      'Contemporary Product Design & Handicrafts',
      'Rural Artisan Skill Development programs',
      'SHG (Self-Help Group) Enterprise Models',
      'Branding, Packaging & E-Commerce Integration',
      'Incubation & Bamboo Tech Startups'
    ]
  },
  {
    id: 'theme6',
    title: 'Theme 6: Bamboo Policy, Trade and Institutional Development',
    topics: [
      'National Bamboo Mission (NBM) Alignment',
      'Standardization & Certification Systems',
      'Export-Import Regulations & Barriers',
      'Supportive Policy Frameworks & Subsidies',
      'Global Market Demand & Fair Trade Development'
    ]
  }
];

export const SCHEDULE: ScheduleDay[] = [
  {
    dayName: 'Day 1 – Scientific Sessions',
    date: '17 September 2026',
    events: [
      {
        time: '08:30 AM – 09:30 AM',
        title: 'Registration & Welcome Tea',
        type: 'general',
        description: 'Collect badges, conference kit, and proceedings outline at the BRTC lobby.'
      },
      {
        time: '09:30 AM – 11:00 AM',
        title: 'Inaugural Session & Souvenir Release',
        type: 'inaugural',
        speakers: [
          'Honorable Minister of Forests, Govt. of Maharashtra (Chief Guest)',
          'Director, Bamboo Research & Training Centre (BRTC)',
          'President, World Bamboo Organization (WBO) (Guest of Honour)',
          'Principal Chief Conservator of Forests, Maharashtra'
        ],
        description: 'Lighting of Lamp, Dignitaries Address, Release of Conference Souvenir and Abstract Book.'
      },
      {
        time: '11:00 AM – 11:30 AM',
        title: 'Networking Coffee Break & Exhibition Preview',
        type: 'general',
        description: 'Explore the bamboo product showcase and network with fellow participants.'
      },
      {
        time: '11:30 AM – 01:15 PM',
        title: 'Technical Session 1: Bamboo Biology, Genetics & Material Science',
        type: 'technical',
        speakers: [
          'Dr. K. Shafeer (Associate Scientist, INBAR)',
          'Prof. S. R. Joshi (Department of Biotechnology, IIT Bombay)'
        ],
        description: 'Focus: Species Conservation, Tissue Culture breakthroughs, and Carbon Sequestration metrics.'
      },
      {
        time: '01:15 PM – 02:15 PM',
        title: 'Networking Buffet Lunch',
        type: 'general',
        description: 'Enjoy regional Maharashtrian organic cuisine in the main dining area.'
      },
      {
        time: '02:15 PM – 03:45 PM',
        title: 'Technical Session 2: Bamboo Structural Engineering & Green Construction',
        type: 'technical',
        speakers: [
          'Dr. Shaurya Pratap (Structural Engineer, Bamboo Academy)',
          'Mrs. Clara Miller (Architect, Sustainable Designs UK)'
        ],
        description: 'Focus: Engineered Laminated bamboo, Seismic-resistant designs, and eco-friendly concrete validation.'
      },
      {
        time: '03:45 PM – 05:00 PM',
        title: 'Poster Session & Evaluation (Young Researchers)',
        type: 'poster',
        description: 'Oral pitches and interactive presentation of 40+ research posters compiled by scholars and PhD students.'
      },
      {
        time: '05:00 PM – 06:15 PM',
        title: 'Plenary Session: Research Roadmap for India',
        type: 'plenary',
        speakers: [
          'Chairman, National Bamboo Mission Council',
          'Principal Scientific Adviser to Maharashtra Forest Dept'
        ],
        description: 'Interactive panel charting collaborative agendas, policy linkages, and national research fund mobilization.'
      },
      {
        time: '07:00 PM onwards',
        title: 'Conference Gala Dinner & Cultural Program',
        type: 'general',
        description: 'Featuring traditional Gondi folk dance performance on the campus green laws.'
      }
    ]
  },
  {
    dayName: 'Day 2 – World Bamboo Day Celebration',
    date: '18 September 2026',
    events: [
      {
        time: '09:00 AM – 09:30 AM',
        title: 'World Bamboo Day Special Address',
        type: 'general',
        speakers: ['World Bamboo Organization (WBO) Executives'],
        description: 'Paying homage to sustainable forestry and looking at the global bamboo transition.'
      },
      {
        time: '09:30 AM – 11:00 AM',
        title: 'Theme Session 5: Handicrafts, Livelihoods & Startups',
        type: 'industry',
        speakers: [
          'Shri. Madhav Chandran (Founder, Bamboo Craft Council)',
          'Mrs. Rukmini Bai (Leader, Chandrapur Women SHG Network)'
        ],
        description: 'Focus: Grassroot entrepreneurship models, design inputs, and national market access.'
      },
      {
        time: '11:00 AM – 11:30 AM',
        title: 'Coffee Break',
        type: 'general'
      },
      {
        time: '11:30 AM – 01:00 PM',
        title: 'Startup Showcase & B2B Matchmaking',
        type: 'startup',
        description: 'Innovative bamboo enterprises present products, composite floorings, bamboo fabrics, and charcoal filters with dynamic buyer-seller meets.'
      },
      {
        time: '01:00 PM – 02:00 PM',
        title: 'Lunch Break & Product Exhibits Tour',
        type: 'general'
      },
      {
        time: '02:00 PM – 03:45 PM',
        title: 'Hands-on Workshops & Demos',
        type: 'workshop',
        description: 'Station 1: Advanced Chemical Treatment (BRTC Plant), Station 2: Structural Bamboo Joinery & Knots, Station 3: Laser processing demonstration.'
      },
      {
        time: '03:45 PM – 05:30 PM',
        title: 'Guided Field & Processing Unit Visits',
        type: 'field-visit',
        description: 'Tour of Chichpalli high-yield plantation plot, bamboo propagation nursery, and local architectural models.'
      },
      {
        time: '05:30 PM – 06:30 PM',
        title: 'Valedictory Session & Awards',
        type: 'general',
        description: 'Awarding Best Poster Presentation, honorarium to young researchers, and voting of next action blueprint.'
      }
    ]
  }
];

export const WHO_SHOULD_ATTEND = [
  'Scientists & Academic Researchers',
  'Postgraduate Students & PhD Scholars',
  'Forest Officers & Policymakers',
  'Bamboo Artisans, Farmers & Green Entrepreneurs',
  'Self-Help Groups (SHGs) under Livelihood Schemes',
  'Adhesives, Structural Material & Composites Manufacturers',
  'Green Architects & Civil Engineers',
  'International Forestry Delegates & NGO Coordinators'
];

export const EXPECTED_PARTICIPATION: ExpectedParticipationItem[] = [
  { category: 'International Experts', count: 10 },
  { category: 'Scientists & Faculty', count: 40 },
  { category: 'Young Researchers', count: 70 },
  { category: 'Industry Delegates', count: 25 },
  { category: 'Artisans / Farmers', count: 30 },
  { category: 'Government & Forest Officials', count: 15 },
  { category: 'Students', count: 20 }
];

export const REGISTRATION_FEES: RegistrationFee[] = [
  { category: 'Early Bird (Until 31 July)', feeINR: 1500, isWaived: false },
  { category: 'Regular Rate', feeINR: 2000, isWaived: false },
  { category: 'Industry Delegate', feeINR: 3000, isWaived: false },
  { category: 'International Delegate', feeINR: 5000, isWaived: false },
  { category: 'Student / Research Scholar', feeINR: 500, isWaived: false },
  { category: 'Artisans & Farmers', feeINR: 0, isWaived: true, notes: 'Fully Waived' },
  { category: 'Invited Speakers & Session Chairs', feeINR: 0, isWaived: true, notes: 'Fully Waived' }
];

export const SPONSOR_TIERS: SponsorTier[] = [
  {
    id: 'title',
    name: 'Title Sponsor',
    feeRange: '₹3,00,000 – ₹5,00,000',
    color: 'emerald',
    benefits: [
      'Prominent Title branding prefix across all conference materials ("ICBSTI-2026 sponsored by...")',
      'Exclusive complimentary premium Exhibition Stall in Prime Location (Covering 18 sqm)',
      'Highly visible logo on main backdrop, brochure, invitations, badges, and proceedings cover',
      'Special VIP recognition during the Inaugural & Valedictory session',
      '10 free passes for organization delegates including Gala Dinner',
      'Full-page feature section in the Souvenir booklet'
    ]
  },
  {
    id: 'co-sponsor',
    name: 'Co-Sponsor',
    feeRange: '₹1,00,000',
    color: 'teal',
    benefits: [
      'Valued program recognition and high logo inclusion in second line of banner',
      'Complimentary medium Exhibition Stall (Covering 9 sqm)',
      'Logo on the official website website with hyperlink and the proceeding book',
      '5 free delegate passes including standard conference tea & Gala Dinner',
      'Half-page feature inside the Souvenir booklet'
    ]
  },
  {
    id: 'industry-partner',
    name: 'Industry Partner',
    feeRange: '₹50,000',
    color: 'amber',
    benefits: [
      'Co-branding banner placement across the technical session halls',
      'Access to exclusive B2B Startup Matchmaking & networking list',
      'Logo displayed on national bamboo market catalogs and digital booklets',
      '2 free professional delegate passes'
    ]
  },
  {
    id: 'exhibitor',
    name: 'Exhibition Stall Holder',
    feeRange: '₹25,000',
    color: 'slate',
    benefits: [
      'Dedicated product display table with basic electrical fittings',
      '1 premium banner display inside exhibition dome',
      'Listing in Exhibitor Directory shared with participants',
      '1 free delegate pass'
    ]
  }
];

export const EXPECTED_OUTCOMES = [
  'Highly Peer-Reviewed ISBN Conference Proceedings & Abstract Souvenir',
  'Launch of national "Indian Bamboo Research Network" at BRTC',
  'Strategic MoUs signed for Industry-Academia Laminated Bamboo R&D',
  'Detailed Policy Recommendation booklet for National Bamboo Mission',
  'Incubation mentorship program launched for Rural Bamboo Startups',
  'Global visibility and knowledge hub status consolidated for BRTC Chichpalli'
];

export const GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Nursery Conservation',
    category: 'nursery',
    imageUrl: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=600&q=80',
    description: 'Our extensive nursery conserving 30+ native and foreign high-yielding bamboo species.'
  },
  {
    id: 'g2',
    title: 'Advanced Treatment Plant',
    category: 'workshops',
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80',
    description: 'Industrial-grade seasoning autoclave chambers ensuring high insect resistance & bamboo durability.'
  },
  {
    id: 'g3',
    title: 'Artisan Workshop Training',
    category: 'artisans',
    imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80',
    description: 'Rural youth and tribal artisans learning precision machine crafting and modern joinery.'
  },
  {
    id: 'g4',
    title: 'Common Facility Centre',
    category: 'campus',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80',
    description: 'Our central conference space and collaborative innovation offices.'
  },
  {
    id: 'g5',
    title: 'Engineered Bamboo Boards',
    category: 'products',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    description: 'AESTHETIC and heavy-duty pre-fabricated panels engineered directly in the BRTC workshop.'
  },
  {
    id: 'g6',
    title: 'Traditional Bamboo Pavilion',
    category: 'campus',
    imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80',
    description: 'On-site structural demo utilizing natural organic curves and seismically secure foundations.'
  }
];

export const SPEAKERS: SpeakerItem[] = [
  {
    id: 'sp1',
    name: 'Dr. Susanne Lucas',
    designation: 'Executive Director Emeritus',
    organization: 'World Bamboo Organization (WBO)',
    role: 'Keynote Speaker',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp2',
    name: 'Dr. Ram Prasad, IFS (Retd)',
    designation: 'Former PCCF & Bamboo Silviculture Advisor',
    organization: 'Chairman National Advisory Committee',
    role: 'Advisory Board',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp3',
    name: 'Prof. Hans-Peter Leimer',
    designation: 'Professor for Building Physics & Composites',
    organization: 'University of Applied Sciences, Germany',
    role: 'Keynote Speaker',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp4',
    name: 'Shri. S. G. Chandrasekhar, IFS',
    designation: 'Director',
    organization: 'Bamboo Research and Training Centre (BRTC)',
    role: 'Organizing Committee',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp5',
    name: 'Dr. Lalit Kumar',
    designation: 'Senior Principal Scientist - Biomaterials',
    organization: 'CSIR-AMPRI, Bhopal',
    role: 'Guest Speaker',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp6',
    name: 'Smt. Ashvini Deshpande',
    designation: 'Joint Director, Skill Development',
    organization: 'Maharashtra Forest Department',
    role: 'Organizing Committee',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80'
  }
];
