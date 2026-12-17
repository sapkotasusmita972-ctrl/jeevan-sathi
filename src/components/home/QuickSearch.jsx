import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import Select from '../ui/Select';
import Button from '../ui/Button';

export default function QuickSearch() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    lookingFor: 'Bride',
    ageRange: '24-30',
    religion: '',
    location: '',
    education: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, val]) => {
      if (val) params.set(key, val);
    });
    navigate(`/matches?${params.toString()}`);
  };

  return (
    <section className="container-page relative z-20 -mt-12 mb-16">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-elevated border border-blush p-5 sm:p-7"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end">
          <Select
            id="qs-looking"
            label="Looking For"
            value={filters.lookingFor}
            onChange={(e) => setFilters({ ...filters, lookingFor: e.target.value })}
            options={['Bride', 'Groom']}
          />

          <Select
            id="qs-age"
            label="Age Range"
            value={filters.ageRange}
            onChange={(e) => setFilters({ ...filters, ageRange: e.target.value })}
            options={[
              { value: '21-25', label: '21 – 25 yrs' },
              { value: '24-30', label: '24 – 30 yrs' },
              { value: '28-34', label: '28 – 34 yrs' },
              { value: '32-40', label: '32 – 40 yrs' },
            ]}
          />

          <Select
            id="qs-religion"
            label="Religion (Optional)"
            value={filters.religion}
            onChange={(e) => setFilters({ ...filters, religion: e.target.value })}
            options={[
              { value: '', label: 'Any Religion' },
              { value: 'Hindu', label: 'Hindu' },
              { value: 'Muslim', label: 'Muslim' },
              { value: 'Jain', label: 'Jain' },
              { value: 'Sikh', label: 'Sikh' },
              { value: 'Christian', label: 'Christian' },
            ]}
          />

          <Select
            id="qs-location"
            label="Location"
            value={filters.location}
            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
            options={[
              { value: '', label: 'Any City' },
              { value: 'Mumbai', label: 'Mumbai' },
              { value: 'Bengaluru', label: 'Bengaluru' },
              { value: 'Pune', label: 'Pune' },
              { value: 'Hyderabad', label: 'Hyderabad' },
              { value: 'Kochi', label: 'Kochi' },
              { value: 'Ahmedabad', label: 'Ahmedabad' },
            ]}
          />

          <Select
            id="qs-education"
            label="Education"
            value={filters.education}
            onChange={(e) => setFilters({ ...filters, education: e.target.value })}
            options={[
              { value: '', label: 'Any Qualification' },
              { value: 'MBA', label: 'MBA / Management' },
              { value: 'M.S.', label: 'M.S. / M.Tech' },
              { value: 'MD', label: 'MD / Medical' },
              { value: 'B.Arch', label: 'Architecture / Design' },
              { value: 'B.Tech', label: 'Engineering' },
            ]}
          />

          <Button type="submit" variant="primary" size="md" className="w-full h-[42px]">
            <Search className="w-4 h-4" />
            Search Matches
          </Button>
        </div>
      </form>
    </section>
  );
}
