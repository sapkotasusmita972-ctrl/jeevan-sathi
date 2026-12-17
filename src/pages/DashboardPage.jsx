import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Heart,
  Send,
  Inbox,
  Eye,
  Bell,
  MessageCircle,
  Check,
  X,
  Crown,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useMatrimony } from '../context/MatrimonyContext';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

export default function DashboardPage() {
  const { user } = useAuth();
  const {
    profiles,
    shortlistedIds,
    sentInterests,
    receivedInterests,
    visitors,
    notifications,
    conversations,
    respondToInterest,
    toggleShortlist,
    sendInterest,
    markNotificationsRead,
  } = useMatrimony();

  const [activeTab, setActiveTab] = useState('recommended');

  const completion = user?.profileCompletion || 82;
  const unreadNotifCount = notifications.filter((n) => n.unread).length;

  const recommendedProfiles = profiles.slice(0, 4);
  const shortlistedProfiles = profiles.filter((p) => shortlistedIds.includes(p.id));
  const sentProfiles = profiles.filter((p) => sentInterests.includes(p.id));
  const visitorProfiles = profiles.filter((p) => visitors.includes(p.id));

  const tabs = [
    { id: 'recommended', label: 'Recommended', count: recommendedProfiles.length, icon: Sparkles },
    { id: 'received', label: 'Interests Received', count: receivedInterests.length, icon: Inbox },
    { id: 'sent', label: 'Interests Sent', count: sentProfiles.length, icon: Send },
    { id: 'shortlisted', label: 'Shortlisted', count: shortlistedProfiles.length, icon: Heart },
    { id: 'visitors', label: 'Profile Visitors', count: visitorProfiles.length, icon: Eye },
  ];

  return (
    <section className="py-10 lg:py-14 bg-ivory">
      <div className="container-page space-y-8">
        {/* Welcome & Profile Completion Header */}
        <Card className="p-6 sm:p-8 bg-gradient-to-r from-white via-white to-blush-light/60">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <img
                src={user?.photo}
                alt={user?.fullName}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-burgundy/20 shadow-sm"
              />
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
                    Namaste, {user?.fullName || 'Member'}
                  </h1>
                  <Badge variant="gold">
                    <Crown className="w-3.5 h-3.5" /> {user?.membership || 'Free'} Plan
                  </Badge>
                </div>
                <p className="text-sm text-charcoal-muted mt-1">
                  {user?.profession} • {user?.location}
                </p>
              </div>
            </div>

            <div className="w-full lg:w-80 bg-ivory rounded-xl p-4 border border-blush">
              <div className="flex items-center justify-between text-xs font-medium mb-2">
                <span className="text-charcoal">Profile Completion</span>
                <span className="text-burgundy font-semibold">{completion}%</span>
              </div>
              <div className="w-full h-2 bg-blush rounded-full overflow-hidden mb-2">
                <div
                  className="h-full bg-burgundy rounded-full transition-all"
                  style={{ width: `${completion}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-charcoal-muted">
                <span>Add horoscope & ID for 100%</span>
                <Link to="/membership" className="text-burgundy font-medium hover:underline">
                  Upgrade Plan
                </Link>
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Card className="p-5">
            <span className="text-xs text-charcoal-muted">Interests Received</span>
            <p className="font-serif text-3xl font-bold text-burgundy mt-1">
              {receivedInterests.length}
            </p>
          </Card>
          <Card className="p-5">
            <span className="text-xs text-charcoal-muted">Interests Sent</span>
            <p className="font-serif text-3xl font-bold text-charcoal mt-1">
              {sentProfiles.length}
            </p>
          </Card>
          <Card className="p-5">
            <span className="text-xs text-charcoal-muted">Shortlisted</span>
            <p className="font-serif text-3xl font-bold text-gold-dark mt-1">
              {shortlistedProfiles.length}
            </p>
          </Card>
          <Card className="p-5">
            <span className="text-xs text-charcoal-muted">Profile Visitors</span>
            <p className="font-serif text-3xl font-bold text-charcoal mt-1">
              {visitorProfiles.length}
            </p>
          </Card>
        </div>

        {/* Main Content + Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Cols: Activity Tabs */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center gap-2 overflow-x-auto sm:flex-wrap pb-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition ${
                      active
                        ? 'bg-burgundy text-white shadow-sm'
                        : 'bg-white text-charcoal-muted border border-blush hover:text-burgundy'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[11px] ${
                        active ? 'bg-white/20 text-white' : 'bg-blush-light text-burgundy'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Tab Panels */}
            {activeTab === 'recommended' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {recommendedProfiles.map((p) => {
                  const sent = sentInterests.includes(p.id);
                  return (
                    <Card key={p.id} hover className="p-4 flex gap-4 items-center">
                      <img
                        src={p.photos[0]}
                        alt={p.name}
                        className="w-20 h-24 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <Link
                            to={`/profile/${p.id}`}
                            className="font-serif text-lg font-semibold text-charcoal hover:text-burgundy truncate"
                          >
                            {p.name}, {p.age}
                          </Link>
                          <Badge variant="blush">{p.matchScore}%</Badge>
                        </div>
                        <p className="text-xs text-charcoal-muted truncate mt-0.5">
                          {p.profession}
                        </p>
                        <p className="text-xs text-charcoal-muted truncate">{p.location}</p>
                        <div className="flex items-center gap-2 mt-3">
                          <Link to={`/profile/${p.id}`}>
                            <Button variant="outline" size="sm">
                              View
                            </Button>
                          </Link>
                          <Button
                            variant={sent ? 'subtle' : 'primary'}
                            size="sm"
                            disabled={sent}
                            onClick={() => sendInterest(p.id)}
                          >
                            {sent ? 'Sent' : 'Send Interest'}
                          </Button>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}

            {activeTab === 'received' && (
              <div className="space-y-4">
                {receivedInterests.map((item) => {
                  const p = profiles.find((prof) => prof.id === item.profileId);
                  if (!p) return null;
                  return (
                    <Card
                      key={item.profileId}
                      className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={p.photos[0]}
                          alt={p.name}
                          className="w-16 h-16 rounded-xl object-cover"
                        />
                        <div>
                          <Link
                            to={`/profile/${p.id}`}
                            className="font-serif text-lg font-semibold text-charcoal hover:text-burgundy"
                          >
                            {p.name}, {p.age}
                          </Link>
                          <p className="text-xs text-charcoal-muted">
                            {p.profession} • {p.location}
                          </p>
                          <p className="text-[11px] text-gold-dark mt-0.5">
                            Received {item.date}
                          </p>
                        </div>
                      </div>

                      {item.status === 'pending' ? (
                        <div className="flex items-center gap-2.5">
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => respondToInterest(p.id, 'accepted')}
                          >
                            <Check className="w-4 h-4" /> Accept
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => respondToInterest(p.id, 'declined')}
                          >
                            <X className="w-4 h-4" /> Decline
                          </Button>
                        </div>
                      ) : (
                        <Badge
                          variant={item.status === 'accepted' ? 'success' : 'neutral'}
                          className="capitalize self-start sm:self-center"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> {item.status}
                        </Badge>
                      )}
                    </Card>
                  );
                })}
              </div>
            )}

            {activeTab === 'sent' && (
              <div className="space-y-4">
                {sentProfiles.map((p) => (
                  <Card key={p.id} className="p-5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={p.photos[0]}
                        alt={p.name}
                        className="w-14 h-14 rounded-xl object-cover"
                      />
                      <div>
                        <Link
                          to={`/profile/${p.id}`}
                          className="font-serif text-lg font-semibold text-charcoal hover:text-burgundy"
                        >
                          {p.name}, {p.age}
                        </Link>
                        <p className="text-xs text-charcoal-muted">
                          {p.education} • {p.location}
                        </p>
                      </div>
                    </div>
                    <Badge variant="gold">Awaiting Response</Badge>
                  </Card>
                ))}
              </div>
            )}

            {activeTab === 'shortlisted' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {shortlistedProfiles.map((p) => (
                  <Card key={p.id} className="p-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={p.photos[0]}
                        alt={p.name}
                        className="w-14 h-14 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <Link
                          to={`/profile/${p.id}`}
                          className="font-serif font-semibold text-charcoal hover:text-burgundy block truncate"
                        >
                          {p.name}, {p.age}
                        </Link>
                        <p className="text-xs text-charcoal-muted truncate">{p.location}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleShortlist(p.id)}
                      className="text-xs text-burgundy hover:underline shrink-0"
                    >
                      Remove
                    </button>
                  </Card>
                ))}
              </div>
            )}

            {activeTab === 'visitors' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {visitorProfiles.map((p) => (
                  <Card key={p.id} className="p-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.photos[0]}
                        alt={p.name}
                        className="w-14 h-14 rounded-xl object-cover"
                      />
                      <div>
                        <Link
                          to={`/profile/${p.id}`}
                          className="font-serif font-semibold text-charcoal hover:text-burgundy"
                        >
                          {p.name}, {p.age}
                        </Link>
                        <p className="text-xs text-charcoal-muted">{p.profession}</p>
                      </div>
                    </div>
                    <Link to={`/profile/${p.id}`}>
                      <Button variant="subtle" size="sm">
                        View
                      </Button>
                    </Link>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Right 4 Cols: Recent Messages & Notifications */}
          <div className="lg:col-span-4 space-y-6">
            {/* Recent Messages */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-lg font-semibold text-charcoal flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-burgundy" /> Recent Messages
                </h2>
                <Link to="/messages" className="text-xs font-medium text-burgundy hover:underline">
                  Open Chat
                </Link>
              </div>
              <div className="space-y-3">
                {conversations.map((conv) => {
                  const lastMsg = conv.messages[conv.messages.length - 1];
                  return (
                    <Link
                      key={conv.id}
                      to={`/messages?conv=${conv.id}`}
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-blush-light/60 transition"
                    >
                      <img
                        src={conv.photo}
                        alt={conv.name}
                        className="w-11 h-11 rounded-full object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-charcoal truncate">
                            {conv.name}
                          </span>
                          {conv.unread > 0 && (
                            <span className="w-5 h-5 rounded-full bg-burgundy text-white text-[10px] flex items-center justify-center">
                              {conv.unread}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-charcoal-muted truncate">
                          {lastMsg?.text || 'Start a conversation'}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </Card>

            {/* Notifications */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-lg font-semibold text-charcoal flex items-center gap-2">
                  <Bell className="w-4 h-4 text-burgundy" /> Notifications
                  {unreadNotifCount > 0 && (
                    <Badge variant="burgundy">{unreadNotifCount}</Badge>
                  )}
                </h2>
                {unreadNotifCount > 0 && (
                  <button
                    type="button"
                    onClick={markNotificationsRead}
                    className="text-xs text-burgundy hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="space-y-3">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`p-3 rounded-xl text-xs border ${
                      n.unread
                        ? 'bg-blush-light/60 border-burgundy/20 text-charcoal'
                        : 'bg-ivory border-blush text-charcoal-muted'
                    }`}
                  >
                    <p className="leading-relaxed">{n.text}</p>
                    <span className="block text-[10px] text-charcoal-muted mt-1">{n.time}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
