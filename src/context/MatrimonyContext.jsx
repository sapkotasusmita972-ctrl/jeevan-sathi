import { createContext, useContext, useState, useEffect } from 'react';
import { PROFILES } from '../data/profiles';
import { INITIAL_CONVERSATIONS } from '../data/messages';

const MatrimonyContext = createContext(null);

const STORAGE_KEY = 'jeevansathi_state';

const DEFAULT_STATE = {
  shortlistedIds: ['js-101', 'js-103'],
  sentInterests: ['js-102'],
  receivedInterests: [
    { profileId: 'js-101', status: 'accepted', date: '2 days ago' },
    { profileId: 'js-105', status: 'pending', date: '5 hours ago' },
  ],
  visitors: ['js-101', 'js-103', 'js-105'],
  blockedIds: [],
  notifications: [
    {
      id: 'n-1',
      text: 'Zoya Siddiqui sent you a marriage interest.',
      time: '5 hours ago',
      unread: true,
    },
    {
      id: 'n-2',
      text: 'Ananya Sharma accepted your interest request.',
      time: '2 days ago',
      unread: true,
    },
    {
      id: 'n-3',
      text: 'Dr. Meera Nair viewed your profile.',
      time: '3 days ago',
      unread: false,
    },
  ],
  conversations: INITIAL_CONVERSATIONS,
  privacy: {
    showOnlineStatus: true,
    hidePhoneUntilAccepted: true,
    photoVisibility: 'all',
  },
};

export function MatrimonyProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...DEFAULT_STATE, ...JSON.parse(saved) } : DEFAULT_STATE;
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const toggleShortlist = (profileId) => {
    setState((prev) => {
      const exists = prev.shortlistedIds.includes(profileId);
      const shortlistedIds = exists
        ? prev.shortlistedIds.filter((id) => id !== profileId)
        : [...prev.shortlistedIds, profileId];
      return { ...prev, shortlistedIds };
    });
  };

  const sendInterest = (profileId) => {
    setState((prev) => {
      if (prev.sentInterests.includes(profileId)) return prev;
      const profile = PROFILES.find((p) => p.id === profileId);
      return {
        ...prev,
        sentInterests: [...prev.sentInterests, profileId],
        notifications: [
          {
            id: `n-${Date.now()}`,
            text: `You sent an interest to ${profile?.name || 'a member'}.`,
            time: 'Just now',
            unread: false,
          },
          ...prev.notifications,
        ],
      };
    });
  };

  const respondToInterest = (profileId, status) => {
    setState((prev) => ({
      ...prev,
      receivedInterests: prev.receivedInterests.map((item) =>
        item.profileId === profileId ? { ...item, status } : item
      ),
    }));
  };

  const sendMessage = (conversationId, text) => {
    if (!text.trim()) return;
    const now = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    setState((prev) => ({
      ...prev,
      conversations: prev.conversations.map((conv) =>
        conv.id === conversationId
          ? {
              ...conv,
              unread: 0,
              messages: [
                ...conv.messages,
                { id: `m-${Date.now()}`, sender: 'me', text: text.trim(), time: now },
              ],
            }
          : conv
      ),
    }));
  };

  const startConversation = (profile) => {
    const existing = state.conversations.find((c) => c.profileId === profile.id);
    if (existing) return existing.id;
    const newConv = {
      id: `conv-${Date.now()}`,
      profileId: profile.id,
      name: profile.name,
      location: profile.location.split(',')[0],
      photo: profile.photos[0],
      online: true,
      unread: 0,
      messages: [],
    };
    setState((prev) => ({
      ...prev,
      conversations: [newConv, ...prev.conversations],
    }));
    return newConv.id;
  };

  const blockProfile = (profileId) => {
    setState((prev) => ({
      ...prev,
      blockedIds: prev.blockedIds.includes(profileId)
        ? prev.blockedIds
        : [...prev.blockedIds, profileId],
    }));
  };

  const updatePrivacy = (updates) => {
    setState((prev) => ({
      ...prev,
      privacy: { ...prev.privacy, ...updates },
    }));
  };

  const markNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
    }));
  };

  return (
    <MatrimonyContext.Provider
      value={{
        profiles: PROFILES,
        ...state,
        toggleShortlist,
        sendInterest,
        respondToInterest,
        sendMessage,
        startConversation,
        blockProfile,
        updatePrivacy,
        markNotificationsRead,
      }}
    >
      {children}
    </MatrimonyContext.Provider>
  );
}

export function useMatrimony() {
  const ctx = useContext(MatrimonyContext);
  if (!ctx) {
    throw new Error('useMatrimony must be used within a MatrimonyProvider');
  }
  return ctx;
}
