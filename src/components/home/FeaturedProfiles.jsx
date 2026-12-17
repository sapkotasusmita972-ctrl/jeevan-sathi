import { Link } from 'react-router-dom';
import { BadgeCheck, MapPin, GraduationCap, Briefcase, ArrowRight } from 'lucide-react';
import { useMatrimony } from '../../context/MatrimonyContext';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

export default function FeaturedProfiles() {
  const { profiles } = useMatrimony();
  const featured = profiles.slice(0, 4);

  return (
    <section className="py-16 lg:py-20">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
              Curated Introductions
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal mt-1.5">
              Featured Verified Profiles
            </h2>
            <p className="text-sm sm:text-base text-charcoal-muted mt-2 max-w-xl">
              Discover accomplished, family-oriented individuals who are genuinely seeking a
              meaningful lifelong partnership.
            </p>
          </div>
          <Link to="/matches">
            <Button variant="outline" size="sm">
              View All Profiles <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((profile) => (
            <Card key={profile.id} hover className="overflow-hidden flex flex-col">
              <div className="relative h-64 overflow-hidden bg-blush-light">
                <img
                  src={profile.photos[0]}
                  alt={profile.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  {profile.verified && (
                    <Badge variant="success" className="bg-white/95 backdrop-blur-sm shadow-sm">
                      <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" />
                      Verified
                    </Badge>
                  )}
                </div>
                <div className="absolute bottom-3 right-3">
                  <Badge variant="burgundy" className="shadow-sm">
                    {profile.matchScore}% Match
                  </Badge>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <div className="mb-3">
                  <h3 className="font-serif text-xl font-semibold text-charcoal">
                    {profile.name}, <span className="text-burgundy">{profile.age}</span>
                  </h3>
                  <p className="text-xs text-charcoal-muted flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                    {profile.location}
                  </p>
                </div>

                <div className="space-y-1.5 text-xs text-charcoal-muted mb-5 flex-1">
                  <p className="flex items-center gap-2">
                    <GraduationCap className="w-3.5 h-3.5 text-burgundy shrink-0" />
                    <span className="truncate">{profile.education}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Briefcase className="w-3.5 h-3.5 text-burgundy shrink-0" />
                    <span className="truncate">{profile.profession}</span>
                  </p>
                </div>

                <Link to={`/profile/${profile.id}`} className="block">
                  <Button variant="subtle" size="sm" className="w-full">
                    View Profile
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
