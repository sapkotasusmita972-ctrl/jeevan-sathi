import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, Sparkles } from 'lucide-react';
import { useMatrimony } from '../context/MatrimonyContext';
import FilterSidebar from '../components/matches/FilterSidebar';
import ProfileCard from '../components/matches/ProfileCard';
import EmptyState from '../components/ui/EmptyState';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';

const DEFAULT_FILTERS = {
  lookingFor: '',
  ageRange: '',
  location: '',
  religion: '',
  language: '',
  education: '',
  maritalStatus: '',
  verifiedOnly: false,
};

export default function MatchesPage() {
  const [searchParams] = useSearchParams();
  const { profiles, blockedIds } = useMatrimony();

  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('recommended');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [filters, setFilters] = useState(() => ({
    ...DEFAULT_FILTERS,
    lookingFor: searchParams.get('lookingFor') || '',
    ageRange: searchParams.get('ageRange') || '',
    religion: searchParams.get('religion') || '',
    location: searchParams.get('location') || '',
    education: searchParams.get('education') || '',
  }));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS);
    setQuery('');
  };

  const filteredProfiles = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = profiles.filter((p) => {
      if (blockedIds.includes(p.id)) return false;
      if (filters.verifiedOnly && !p.verified) return false;
      if (filters.lookingFor && p.gender !== filters.lookingFor) return false;
      if (filters.religion && p.religion !== filters.religion) return false;
      if (filters.language && p.motherTongue !== filters.language) return false;
      if (filters.maritalStatus && p.maritalStatus !== filters.maritalStatus) return false;
      if (filters.location && !p.location.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }
      if (
        filters.education &&
        !p.education.toLowerCase().includes(filters.education.toLowerCase())
      ) {
        return false;
      }
      if (filters.ageRange) {
        const [minAge, maxAge] = filters.ageRange.split('-').map(Number);
        if (p.age < minAge || p.age > maxAge) return false;
      }
      if (q) {
        const haystack = `${p.name} ${p.location} ${p.education} ${p.profession} ${p.religion}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'recommended') {
      return [...list].sort((a, b) => b.matchScore - a.matchScore);
    }
    if (sortBy === 'age-asc') {
      return [...list].sort((a, b) => a.age - b.age);
    }
    return list;
  }, [profiles, blockedIds, filters, query, sortBy]);

  return (
    <section className="py-10 lg:py-14 bg-ivory">
      <div className="container-page">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
              <Sparkles className="w-3.5 h-3.5" /> Curated Matchmaking
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mt-1">
              Discover Compatible Matches
            </h1>
            <p className="text-sm text-charcoal-muted mt-1.5">
              Showing <strong className="text-burgundy">{filteredProfiles.length}</strong> verified
              and curated profiles matching your preferences.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-charcoal-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, city, profession..."
                className="w-full rounded-xl border border-stone-200 bg-white pl-10 pr-4 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-burgundy/25 focus:border-burgundy"
              />
            </div>

            <div className="w-44">
              <Select
                id="sort-matches"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                options={[
                  { value: 'recommended', label: 'Recommended' },
                  { value: 'age-asc', label: 'Age: Youngest First' },
                  { value: 'recent', label: 'Recently Active' },
                ]}
              />
            </div>

            <Button
              type="button"
              variant="outline"
              size="md"
              className="lg:hidden"
              onClick={() => setMobileFiltersOpen(true)}
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </Button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24">
            <FilterSidebar
              filters={filters}
              onChange={handleFilterChange}
              onReset={handleReset}
            />
          </aside>

          {/* Results Grid */}
          <div className="lg:col-span-9">
            {filteredProfiles.length === 0 ? (
              <EmptyState
                title="No matching profiles found"
                description="No profiles matched your current filter combination. Reset your filters to explore all verified members."
                actionLabel="Reset All Filters"
                onAction={handleReset}
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProfiles.map((profile) => (
                  <ProfileCard key={profile.id} profile={profile} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-charcoal/50 backdrop-blur-sm"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-full bg-ivory h-full overflow-y-auto p-4">
            <div className="flex items-center justify-between mb-4">
              <span className="font-serif text-lg font-semibold text-charcoal">Refine Matches</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-2 rounded-lg hover:bg-blush"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterSidebar
              filters={filters}
              onChange={handleFilterChange}
              onReset={handleReset}
            />
          </div>
        </div>
      )}
    </section>
  );
}
