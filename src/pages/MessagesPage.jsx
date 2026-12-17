import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  Send,
  ShieldAlert,
  Ban,
  Lock,
  CheckCheck,
  MessageSquare,
} from 'lucide-react';
import { useMatrimony } from '../context/MatrimonyContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';

const ICEBREAKERS = [
  'Namaste! Loved reading about your family values.',
  'Would you and your family be open to a call this weekend?',
  'Hi! Notice we share similar interests—how is your week going?',
];

export default function MessagesPage() {
  const [searchParams] = useSearchParams();
  const {
    conversations,
    blockedIds,
    privacy,
    sendMessage,
    blockProfile,
    updatePrivacy,
  } = useMatrimony();

  const visibleConversations = conversations.filter(
    (c) => !blockedIds.includes(c.profileId)
  );

  const [activeId, setActiveId] = useState(
    () => searchParams.get('conv') || visibleConversations[0]?.id || ''
  );
  const [search, setSearch] = useState('');
  const [draft, setDraft] = useState('');
  const [reportOpen, setReportOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [reportReason, setReportReason] = useState('Inappropriate behavior');
  const [reportSent, setReportSent] = useState(false);

  useEffect(() => {
    const paramConv = searchParams.get('conv');
    if (paramConv) setActiveId(paramConv);
  }, [searchParams]);

  const filteredConvs = visibleConversations.filter((c) =>
    c.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  const activeConv =
    visibleConversations.find((c) => c.id === activeId) || visibleConversations[0];

  const handleSend = (e) => {
    e.preventDefault();
    if (!activeConv || !draft.trim()) return;
    sendMessage(activeConv.id, draft);
    setDraft('');
  };

  const handleBlock = () => {
    if (!activeConv) return;
    blockProfile(activeConv.profileId);
  };

  const handleReportSubmit = (e) => {
    e.preventDefault();
    setReportSent(true);
    setTimeout(() => {
      setReportOpen(false);
      setReportSent(false);
    }, 1500);
  };

  return (
    <section className="py-8 lg:py-12 bg-ivory">
      <div className="container-page max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="font-serif text-3xl font-bold text-charcoal">Messages</h1>
            <p className="text-sm text-charcoal-muted">
              Private, respectful conversations with your accepted matches.
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={() => setPrivacyOpen(true)}>
            <Lock className="w-4 h-4" /> Privacy Controls
          </Button>
        </div>

        <Card className="overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[560px]">
          {/* Conversation Sidebar */}
          <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-blush flex flex-col bg-white">
            <div className="p-4 border-b border-blush">
              <div className="relative">
                <Search className="w-4 h-4 text-charcoal-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search conversations..."
                  className="w-full rounded-xl border border-stone-200 bg-ivory pl-9 pr-3 py-2 text-xs focus:outline-none focus:border-burgundy"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-blush/50">
              {filteredConvs.length === 0 ? (
                <p className="p-6 text-center text-xs text-charcoal-muted">
                  No conversations found.
                </p>
              ) : (
                filteredConvs.map((conv) => {
                  const last = conv.messages[conv.messages.length - 1];
                  const isActive = activeConv?.id === conv.id;
                  return (
                    <button
                      key={conv.id}
                      type="button"
                      onClick={() => setActiveId(conv.id)}
                      className={`w-full text-left p-4 flex items-center gap-3 transition ${
                        isActive ? 'bg-blush-light/80' : 'hover:bg-ivory'
                      }`}
                    >
                      <div className="relative shrink-0">
                        <img
                          src={conv.photo}
                          alt={conv.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        {conv.online && privacy.showOnlineStatus && (
                          <span className="w-3 h-3 rounded-full bg-emerald-500 border-2 border-white absolute bottom-0 right-0" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-medium text-sm text-charcoal truncate">
                            {conv.name}
                          </span>
                          <span className="text-[10px] text-charcoal-muted shrink-0">
                            {last?.time || ''}
                          </span>
                        </div>
                        <p className="text-xs text-charcoal-muted truncate mt-0.5">
                          {last?.text || 'Say Namaste to begin'}
                        </p>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Chat Window */}
          <div className="md:col-span-8 flex flex-col bg-ivory/40">
            {activeConv ? (
              <>
                {/* Chat Header */}
                <div className="px-6 py-4 bg-white border-b border-blush flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={activeConv.photo}
                      alt={activeConv.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <Link
                        to={`/profile/${activeConv.profileId}`}
                        className="font-serif text-lg font-semibold text-charcoal hover:text-burgundy"
                      >
                        {activeConv.name}
                      </Link>
                      <p className="text-xs text-charcoal-muted">
                        {activeConv.location} •{' '}
                        {activeConv.online && privacy.showOnlineStatus ? 'Online now' : 'Offline'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setReportOpen(true)}
                      className="text-charcoal-muted hover:text-amber-700"
                    >
                      <ShieldAlert className="w-4 h-4" />
                      <span className="hidden sm:inline">Report</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleBlock}
                      className="text-charcoal-muted hover:text-red-600"
                    >
                      <Ban className="w-4 h-4" />
                      <span className="hidden sm:inline">Block</span>
                    </Button>
                  </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 p-6 space-y-4 overflow-y-auto max-h-[380px]">
                  {activeConv.messages.length === 0 ? (
                    <div className="text-center py-8">
                      <MessageSquare className="w-8 h-8 text-burgundy/40 mx-auto mb-2" />
                      <p className="text-sm text-charcoal-muted mb-4">
                        Start a warm, respectful conversation with {activeConv.name}.
                      </p>
                      <div className="flex flex-wrap justify-center gap-2">
                        {ICEBREAKERS.map((prompt) => (
                          <button
                            key={prompt}
                            type="button"
                            onClick={() => setDraft(prompt)}
                            className="text-xs px-3 py-1.5 rounded-full bg-white border border-blush text-burgundy hover:bg-blush-light transition"
                          >
                            {prompt}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    activeConv.messages.map((msg) => {
                      const isMe = msg.sender === 'me';
                      return (
                        <div
                          key={msg.id}
                          className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                              isMe
                                ? 'bg-burgundy text-white rounded-br-sm'
                                : 'bg-white text-charcoal border border-blush rounded-bl-sm'
                            }`}
                          >
                            <p className="leading-relaxed">{msg.text}</p>
                            <div
                              className={`flex items-center justify-end gap-1 mt-1 text-[10px] ${
                                isMe ? 'text-white/75' : 'text-charcoal-muted'
                              }`}
                            >
                              <span>{msg.time}</span>
                              {isMe && <CheckCheck className="w-3 h-3" />}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Input Bar */}
                <form
                  onSubmit={handleSend}
                  className="p-4 bg-white border-t border-blush flex items-center gap-3"
                >
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={`Write a message to ${activeConv.name}...`}
                    className="flex-1 rounded-xl border border-stone-200 bg-ivory px-4 py-2.5 text-sm focus:outline-none focus:border-burgundy"
                  />
                  <Button type="submit" variant="primary" size="md">
                    <Send className="w-4 h-4" /> Send
                  </Button>
                </form>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center p-10 text-center text-sm text-charcoal-muted">
                Select a conversation or send a message from any match profile.
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Report Modal */}
      <Modal isOpen={reportOpen} onClose={() => setReportOpen(false)} title="Report Member">
        {reportSent ? (
          <p className="text-sm text-emerald-700 py-4">
            Thank you. Our trust & safety team has received your report and will review it promptly.
          </p>
        ) : (
          <form onSubmit={handleReportSubmit} className="space-y-4">
            <p className="text-xs text-charcoal-muted">
              Your safety is our highest priority. Reports are strictly confidential.
            </p>
            <select
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
            >
              <option>Inappropriate behavior</option>
              <option>Suspected fake or misleading profile</option>
              <option>Commercial solicitation / spam</option>
            </select>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setReportOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Submit Report
              </Button>
            </div>
          </form>
        )}
      </Modal>

      {/* Privacy Controls Modal */}
      <Modal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} title="Chat Privacy Controls">
        <div className="space-y-4 text-sm">
          <label className="flex items-center justify-between p-3 rounded-xl bg-ivory border border-blush cursor-pointer">
            <span>Show my online status</span>
            <input
              type="checkbox"
              checked={privacy.showOnlineStatus}
              onChange={(e) => updatePrivacy({ showOnlineStatus: e.target.checked })}
              className="w-4 h-4 accent-burgundy"
            />
          </label>
          <label className="flex items-center justify-between p-3 rounded-xl bg-ivory border border-blush cursor-pointer">
            <span>Hide phone number until interest is accepted</span>
            <input
              type="checkbox"
              checked={privacy.hidePhoneUntilAccepted}
              onChange={(e) => updatePrivacy({ hidePhoneUntilAccepted: e.target.checked })}
              className="w-4 h-4 accent-burgundy"
            />
          </label>
          <div className="flex justify-end pt-2">
            <Button variant="primary" size="sm" onClick={() => setPrivacyOpen(false)}>
              Save Preferences
            </Button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
