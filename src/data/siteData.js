export const SUCCESS_STORIES = [
  {
    id: 'story-1',
    couple: 'Aarav & Niharika',
    location: 'Mumbai & Pune',
    marriedDate: 'November 2025',
    image:
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80',
    quote:
      'Our families connected over shared values within the first week. Jeevansathi made every conversation feel respectful, unhurried, and genuine.',
  },
  {
    id: 'story-2',
    couple: 'Siddharth & Kavya',
    location: 'Bengaluru',
    marriedDate: 'February 2026',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
    quote:
      'We were both tired of superficial apps. Here, verified profiles and detailed family backgrounds gave us the confidence to meet—and the rest is history.',
  },
  {
    id: 'story-3',
    couple: 'Vikram & Ishita',
    location: 'New Delhi',
    marriedDate: 'December 2025',
    image:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80',
    quote:
      'From our first message to our wedding mandap, Jeevansathi’s thoughtful compatibility matching brought two families together forever.',
  },
];

export const TESTIMONIALS = [
  {
    id: 't-1',
    name: 'Dr. Rajesh & Sunita Kulkarni',
    role: 'Parents of Bride, Pune',
    quote:
      'As parents, privacy and authenticity mattered most to us. Every profile we interacted with was verified and serious about marriage.',
  },
  {
    id: 't-2',
    name: 'Pranav Joshi',
    role: 'Product Lead, Bengaluru',
    quote:
      'The interface feels dignified and calm—not like a noisy dating app. I met my fiancée within three months of joining.',
  },
  {
    id: 't-3',
    name: 'Simran Kaur',
    role: 'Architect, Chandigarh',
    quote:
      'Granular filters for family values, education, and location saved so much time and led to truly meaningful conversations.',
  },
];

export const FAQS = [
  {
    question: 'How does Jeevansathi verify member profiles?',
    answer:
      'Every member undergoes phone verification, email validation, and optional government ID & workplace verification. Verified profiles carry a trust badge so families can connect with complete peace of mind.',
  },
  {
    question: 'Who can view my photographs and contact details?',
    answer:
      'You have full privacy control. You can choose to show photos to all registered members, only to accepted interests, or keep contact details hidden until you mutually accept an introduction.',
  },
  {
    question: 'Can parents or siblings create a profile on someone’s behalf?',
    answer:
      'Yes. During registration, you can specify whether the profile is created for Self, Son, Daughter, Sibling, or Relative, and manage family details transparently.',
  },
  {
    question: 'What is included in the Free vs. Premium memberships?',
    answer:
      'Free members can create a complete profile, browse matches, and send interests. Premium and Elite memberships unlock unlimited messaging, direct contact views, priority profile visibility, and dedicated relationship assistance.',
  },
];

export const MEMBERSHIP_PLANS = [
  {
    id: 'free',
    name: 'Free Membership',
    tagline: 'Begin your search with essential tools',
    monthlyPrice: '₹0',
    annualPrice: '₹0',
    period: 'Forever Free',
    popular: false,
    cta: 'Start Free',
    features: [
      'Create detailed matrimonial profile',
      'Browse verified matches with filters',
      'Send up to 10 interests per month',
      'Shortlist favorite profiles',
      'Standard privacy controls',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Membership',
    tagline: 'Our most trusted plan for serious seekers',
    monthlyPrice: '₹2,499',
    annualPrice: '₹1,799',
    period: 'per month',
    popular: true,
    cta: 'Upgrade to Premium',
    features: [
      'Unlimited personalized interests & messages',
      'View verified phone & email contacts',
      'Priority placement in match searches',
      'See who viewed your profile',
      'Advanced photo & horoscope privacy',
    ],
  },
  {
    id: 'elite',
    name: 'Elite Membership',
    tagline: 'Bespoke assisted matchmaking for families',
    monthlyPrice: '₹5,999',
    annualPrice: '₹4,499',
    period: 'per month',
    popular: false,
    cta: 'Choose Elite',
    features: [
      'Everything in Premium Membership',
      'Dedicated Senior Relationship Advisor',
      'Curated handpicked introductions weekly',
      'Background & credential verification support',
      'Family meeting coordination assistance',
    ],
  },
];
