import { Link } from 'react-router-dom';
import {
  BadgeCheck,
  MapPin,
  GraduationCap,
  Briefcase,
  Heart,
  Send,
  Check,
} from 'lucide-react';
import { useMatrimony } from '../../context/MatrimonyContext';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

export default function ProfileCard({ profile }) {
  const { shortlistedIds, sentInterests, toggleShortlist, sendInterest } = useMatrimony();

  const isShortlisted = shortlistedIds.includes(profile.id);
  const interestSent = sentInterests.includes(profile.id);

  return (
    <Card hover className="overflow-hidden flex flex-col">
      <div className="relative h-64 bg-blush-light overflow-hidden">
        <Link to={`/profile/${profile.id}`}>
          <img
            src={profile.photos[0]}
            alt={profile.name}
            className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          {profile.verified && (
            <Badge variant="success" className="bg-white/95 backdrop-blur-sm shadow-sm">
              <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" />
              Verified
            </Badge>
          )}
        </div>

        {/* Shortlist Heart */}
        <button
          type="button"
          onClick={() => toggleShortlist(profile.id)}
          aria-label={isShortlisted ? 'Remove from shortlist' : 'Shortlist profile'}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition ${
            isShortlisted
              ? 'bg-burgundy text-white'
              : 'bg-white/90 text-charcoal-muted hover:text-burgundy'
          }`}
        >
          <Heart className={`w-4 h-4 ${isShortlisted ? 'fill-white' : ''}`} />
        </button>

        {/* Match Score */}
        <div className="absolute bottom-3 left-3">
          <Badge variant="burgundy" className="shadow-sm">
            {profile.matchScore}% Match
          </Badge>
        </div>
        <div className="absolute bottom-3 right-3">
          <span className="px-2.5 py-1 rounded-full bg-charcoal/70 text-white text-[11px] backdrop-blur-sm">
            {profile.lastActive}
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="mb-3">
          <Link to={`/profile/${profile.id}`} className="hover:text-burgundy transition">
            <h3 className="font-serif text-xl font-semibold text-charcoal">
              {profile.name}, <span className="text-burgundy">{profile.age}</span>
            </h3>
          </Link>
          <p className="text-xs text-charcoal-muted flex items-center gap-1 mt-1">
            <MapPin className="w-3.5 h-3.5 text-gold-dark shrink-0" />
            {profile.location} • {profile.height}
          </p>
        </div>

        <div className="space-y-1.5 text-xs text-charcoal-muted mb-5 flex-1">
          <p className="flex items-center gap-2">
            <GraduationCap className="w-3.5 h-3.5 text-burgundy shrink-0" />
            <span className="truncate">{profile.education}</span>
          </p>
          <p className="flex items-center gap-2">
            <Briefcase className="w-3.5 h-3.5 text-burgundy shrink-0" />
            <span className="truncate">
              {profile.profession} • {profile.company}
            </span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <Link to={`/profile/${profile.id}`}>
            <Button variant="outline" size="sm" className="w-full">
              View Profile
            </Button>
          </Link>
          <Button
            variant={interestSent ? 'subtle' : 'primary'}
            size="sm"
            onClick={() => sendInterest(profile.id)}
            disabled={interestSent}
            className="w-full"
          >
            {interestSent ? (
              <>
                <Check className="w-3.5 h-3.5" /> Sent
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" /> Interest
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
}
