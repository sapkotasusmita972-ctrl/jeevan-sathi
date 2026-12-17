import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  BadgeCheck,
  MapPin,
  Ruler,
  GraduationCap,
  Briefcase,
  Heart,
  Send,
  MessageCircle,
  Users,
  Sparkles,
  Check,
  Utensils,
} from 'lucide-react';
import { useMatrimony } from '../context/MatrimonyContext';
import { useAuth } from '../context/AuthContext';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';

export default function ProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const {
    profiles,
    shortlistedIds,
    sentInterests,
    toggleShortlist,
    sendInterest,
    startConversation,
  } = useMatrimony();

  const profile = profiles.find((p) => p.id === id);
  const [activePhoto, setActivePhoto] = useState(0);

  useEffect(() => {
    setActivePhoto(0);
    window.scrollTo(0, 0);
  }, [id]);

  if (!profile) {
    return (
      <section className="py-16 container-page">
        <EmptyState
          title="Profile not found"
          description="This member profile may have been removed or is currently unavailable."
          actionLabel="Back to Matches"
          onAction={() => navigate('/matches')}
        />
      </section>
    );
  }

  const isShortlisted = shortlistedIds.includes(profile.id);
  const interestSent = sentInterests.includes(profile.id);

  const handleMessage = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/profile/${profile.id}` } });
      return;
    }
    const convId = startConversation(profile);
    navigate(`/messages?conv=${convId}`);
  };

  return (
    <section className="py-10 lg:py-14 bg-ivory">
      <div className="container-page max-w-6xl">
        <Link
          to="/matches"
          className="inline-flex items-center gap-2 text-sm font-medium text-burgundy hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to All Matches
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Photo Gallery & Quick Actions */}
          <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
            <Card className="overflow-hidden p-3">
              <div className="relative h-96 sm:h-[440px] rounded-xl overflow-hidden bg-blush-light">
                <img
                  src={profile.photos[activePhoto] || profile.photos[0]}
                  alt={profile.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  {profile.verified && (
                    <Badge variant="success" className="bg-white/95 shadow-sm">
                      <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" />
                      ID Verified
                    </Badge>
                  )}
                </div>
                <div className="absolute bottom-3 right-3">
                  <Badge variant="burgundy" className="shadow-sm">
                    {profile.matchScore}% Compatibility
                  </Badge>
                </div>
              </div>

              {profile.photos.length > 1 && (
                <div className="grid grid-cols-4 gap-2.5 mt-3">
                  {profile.photos.map((photo, index) => (
                    <button
                      key={photo}
                      type="button"
                      onClick={() => setActivePhoto(index)}
                      className={`h-20 rounded-xl overflow-hidden border-2 transition ${
                        activePhoto === index
                          ? 'border-burgundy ring-2 ring-burgundy/25'
                          : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo}
                        alt={`${profile.name} ${index + 1}`}
                        className="w-full h-full object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              )}
            </Card>

            {/* Primary Action Bar */}
            <Card className="p-5 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant={interestSent ? 'subtle' : 'primary'}
                  onClick={() => sendInterest(profile.id)}
                  disabled={interestSent}
                  className="w-full"
                >
                  {interestSent ? (
                    <>
                      <Check className="w-4 h-4" /> Interest Sent
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Send Interest
                    </>
                  )}
                </Button>

                <Button
                  variant={isShortlisted ? 'secondary' : 'outline'}
                  onClick={() => toggleShortlist(profile.id)}
                  className="w-full"
                >
                  <Heart className={`w-4 h-4 ${isShortlisted ? 'fill-white' : ''}`} />
                  {isShortlisted ? 'Shortlisted' : 'Shortlist'}
                </Button>
              </div>

              <Button variant="subtle" onClick={handleMessage} className="w-full">
                <MessageCircle className="w-4 h-4" /> Send Message
              </Button>
            </Card>
          </div>

          {/* Right Column: Detailed Profile Information */}
          <div className="lg:col-span-7 space-y-6">
            {/* Header Summary */}
            <Card className="p-7">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h1 className="font-serif text-3xl font-bold text-charcoal">
                      {profile.name}, <span className="text-burgundy">{profile.age}</span>
                    </h1>
                    <Badge variant="gold">{profile.maritalStatus}</Badge>
                  </div>
                  <p className="text-sm text-charcoal-muted flex items-center gap-1.5 mt-1.5">
                    <MapPin className="w-4 h-4 text-burgundy" />
                    {profile.location} • {profile.religion}, {profile.motherTongue}
                  </p>
                </div>
                <span className="text-xs text-charcoal-muted bg-ivory px-3 py-1.5 rounded-full border border-blush">
                  {profile.lastActive}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-blush text-sm">
                <div className="flex items-center gap-2.5">
                  <Ruler className="w-4 h-4 text-gold-dark shrink-0" />
                  <div>
                    <span className="block text-[11px] text-charcoal-muted">Height</span>
                    <strong className="text-charcoal font-medium">{profile.height}</strong>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="w-4 h-4 text-gold-dark shrink-0" />
                  <div>
                    <span className="block text-[11px] text-charcoal-muted">Education</span>
                    <strong className="text-charcoal font-medium">{profile.education}</strong>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Briefcase className="w-4 h-4 text-gold-dark shrink-0" />
                  <div>
                    <span className="block text-[11px] text-charcoal-muted">Profession</span>
                    <strong className="text-charcoal font-medium">{profile.profession}</strong>
                  </div>
                </div>
              </div>
            </Card>

            {/* About Me */}
            <Card className="p-7">
              <h2 className="font-serif text-xl font-semibold text-charcoal mb-3">About Me</h2>
              <p className="text-sm text-charcoal-muted leading-relaxed">{profile.about}</p>
            </Card>

            {/* Education & Career */}
            <Card className="p-7">
              <h2 className="font-serif text-xl font-semibold text-charcoal mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-burgundy" /> Education & Career
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-3.5 rounded-xl bg-ivory">
                  <span className="text-xs text-charcoal-muted block">Qualification</span>
                  <strong className="font-medium text-charcoal">{profile.education}</strong>
                </div>
                <div className="p-3.5 rounded-xl bg-ivory">
                  <span className="text-xs text-charcoal-muted block">Role & Organization</span>
                  <strong className="font-medium text-charcoal">
                    {profile.profession} at {profile.company}
                  </strong>
                </div>
                <div className="p-3.5 rounded-xl bg-ivory">
                  <span className="text-xs text-charcoal-muted block">Annual Income</span>
                  <strong className="font-medium text-charcoal">{profile.income}</strong>
                </div>
                <div className="p-3.5 rounded-xl bg-ivory">
                  <span className="text-xs text-charcoal-muted block">Work Location</span>
                  <strong className="font-medium text-charcoal">{profile.location}</strong>
                </div>
              </div>
            </Card>

            {/* Lifestyle */}
            <Card className="p-7">
              <h2 className="font-serif text-xl font-semibold text-charcoal mb-4 flex items-center gap-2">
                <Utensils className="w-5 h-5 text-burgundy" /> Lifestyle & Interests
              </h2>
              <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                <div className="p-3 rounded-xl bg-ivory">
                  <span className="text-xs text-charcoal-muted block">Diet</span>
                  <strong className="font-medium">{profile.lifestyle.diet}</strong>
                </div>
                <div className="p-3 rounded-xl bg-ivory">
                  <span className="text-xs text-charcoal-muted block">Smoking</span>
                  <strong className="font-medium">{profile.lifestyle.smoking}</strong>
                </div>
                <div className="p-3 rounded-xl bg-ivory">
                  <span className="text-xs text-charcoal-muted block">Drinking</span>
                  <strong className="font-medium">{profile.lifestyle.drinking}</strong>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {profile.lifestyle.hobbies.map((hobby) => (
                  <Badge key={hobby} variant="blush">
                    {hobby}
                  </Badge>
                ))}
              </div>
            </Card>

            {/* Family Background */}
            <Card className="p-7">
              <h2 className="font-serif text-xl font-semibold text-charcoal mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-burgundy" /> Family Background
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-3.5 rounded-xl bg-ivory">
                  <span className="text-xs text-charcoal-muted block">Family Type & Values</span>
                  <strong className="font-medium">
                    {profile.family.type} • {profile.family.values}
                  </strong>
                </div>
                <div className="p-3.5 rounded-xl bg-ivory">
                  <span className="text-xs text-charcoal-muted block">Native Place</span>
                  <strong className="font-medium">{profile.family.hometown}</strong>
                </div>
                <div className="p-3.5 rounded-xl bg-ivory">
                  <span className="text-xs text-charcoal-muted block">Father’s Occupation</span>
                  <strong className="font-medium">{profile.family.fatherOccupation}</strong>
                </div>
                <div className="p-3.5 rounded-xl bg-ivory">
                  <span className="text-xs text-charcoal-muted block">Mother’s Occupation</span>
                  <strong className="font-medium">{profile.family.motherOccupation}</strong>
                </div>
                <div className="sm:col-span-2 p-3.5 rounded-xl bg-ivory">
                  <span className="text-xs text-charcoal-muted block">Siblings</span>
                  <strong className="font-medium">{profile.family.siblings}</strong>
                </div>
              </div>
            </Card>

            {/* Partner Preferences */}
            <Card className="p-7">
              <h2 className="font-serif text-xl font-semibold text-charcoal mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-gold-dark" /> Partner Preferences
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                <div className="p-3 rounded-xl bg-blush-light/60">
                  <span className="text-xs text-charcoal-muted block">Age</span>
                  <strong className="font-medium text-burgundy">
                    {profile.preferences.ageRange}
                  </strong>
                </div>
                <div className="p-3 rounded-xl bg-blush-light/60">
                  <span className="text-xs text-charcoal-muted block">Height</span>
                  <strong className="font-medium text-burgundy">
                    {profile.preferences.heightRange}
                  </strong>
                </div>
                <div className="p-3 rounded-xl bg-blush-light/60">
                  <span className="text-xs text-charcoal-muted block">Religion</span>
                  <strong className="font-medium text-burgundy">
                    {profile.preferences.religion}
                  </strong>
                </div>
                <div className="p-3 rounded-xl bg-blush-light/60">
                  <span className="text-xs text-charcoal-muted block">Education</span>
                  <strong className="font-medium text-burgundy">
                    {profile.preferences.education}
                  </strong>
                </div>
                <div className="p-3 rounded-xl bg-blush-light/60 col-span-2">
                  <span className="text-xs text-charcoal-muted block">Preferred Cities</span>
                  <strong className="font-medium text-burgundy">
                    {profile.preferences.location}
                  </strong>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
