export const INITIAL_CONVERSATIONS = [
  {
    id: 'conv-1',
    profileId: 'js-101',
    name: 'Ananya Sharma',
    location: 'Mumbai',
    photo:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=400&q=80',
    online: true,
    unread: 2,
    messages: [
      {
        id: 'm1',
        sender: 'them',
        text: 'Namaste! Thank you for accepting my interest. Our families both hail from Rajasthan—lovely coincidence!',
        time: '10:15 AM',
      },
      {
        id: 'm2',
        sender: 'me',
        text: 'Namaste Ananya! Yes, it was wonderful reading your profile. How is your week going in Mumbai?',
        time: '10:22 AM',
      },
      {
        id: 'm3',
        sender: 'them',
        text: 'Busy with quarter-end work, but looking forward to a quiet weekend. Would love to know more about your family and work.',
        time: '10:30 AM',
      },
    ],
  },
  {
    id: 'conv-2',
    profileId: 'js-103',
    name: 'Meera Nair',
    location: 'Kochi',
    photo:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    online: false,
    unread: 0,
    messages: [
      {
        id: 'm4',
        sender: 'me',
        text: 'Hello Dr. Meera, admired your dedication to internal medicine and classical dance.',
        time: 'Yesterday',
      },
      {
        id: 'm5',
        sender: 'them',
        text: 'Thank you so much! Really appreciate your kind note. Let us connect over a call this Sunday if convenient.',
        time: 'Yesterday',
      },
    ],
  },
];
