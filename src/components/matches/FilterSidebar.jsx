import { RotateCcw, ShieldCheck } from 'lucide-react';
import Select from '../ui/Select';
import Button from '../ui/Button';

export default function FilterSidebar({ filters, onChange, onReset }) {
  return (
    <div className="bg-white rounded-2xl border border-blush p-6 shadow-card space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-blush">
        <h2 className="font-serif text-lg font-semibold text-charcoal">Filter Matches</h2>
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-medium text-burgundy hover:underline inline-flex items-center gap-1"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      {/* Verified Only Toggle */}
      <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-ivory border border-blush cursor-pointer">
        <span className="flex items-center gap-2 text-sm font-medium text-charcoal">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          Verified Profiles Only
        </span>
        <input
          type="checkbox"
          checked={filters.verifiedOnly}
          onChange={(e) => onChange('verifiedOnly', e.target.checked)}
          className="w-4 h-4 accent-burgundy rounded"
        />
      </label>

      <Select
        id="f-gender"
        label="Looking For"
        value={filters.lookingFor}
        onChange={(e) => onChange('lookingFor', e.target.value)}
        options={[
          { value: '', label: 'All Profiles' },
          { value: 'Bride', label: 'Brides' },
          { value: 'Groom', label: 'Grooms' },
        ]}
      />

      <Select
        id="f-age"
        label="Age Range"
        value={filters.ageRange}
        onChange={(e) => onChange('ageRange', e.target.value)}
        options={[
          { value: '', label: 'Any Age' },
          { value: '21-25', label: '21 – 25 yrs' },
          { value: '24-30', label: '24 – 30 yrs' },
          { value: '28-34', label: '28 – 34 yrs' },
          { value: '32-40', label: '32 – 40 yrs' },
        ]}
      />

      <Select
        id="f-location"
        label="Location"
        value={filters.location}
        onChange={(e) => onChange('location', e.target.value)}
        options={[
          { value: '', label: 'Any City' },
          'Mumbai',
          'Bengaluru',
          'Pune',
          'Hyderabad',
          'Kochi',
          'Ahmedabad',
        ]}
      />

      <Select
        id="f-religion"
        label="Religion"
        value={filters.religion}
        onChange={(e) => onChange('religion', e.target.value)}
        options={[
          { value: '', label: 'Any Religion' },
          'Hindu',
          'Muslim',
          'Jain',
          'Sikh',
          'Christian',
        ]}
      />

      <Select
        id="f-language"
        label="Mother Tongue"
        value={filters.language}
        onChange={(e) => onChange('language', e.target.value)}
        options={[
          { value: '', label: 'Any Language' },
          'Hindi',
          'Punjabi',
          'Malayalam',
          'Gujarati',
          'Urdu',
          'Marathi',
        ]}
      />

      <Select
        id="f-education"
        label="Education"
        value={filters.education}
        onChange={(e) => onChange('education', e.target.value)}
        options={[
          { value: '', label: 'Any Qualification' },
          { value: 'MBA', label: 'MBA / Finance' },
          { value: 'M.S.', label: 'M.S. / Engineering' },
          { value: 'MD', label: 'MD / Medical' },
          { value: 'B.Arch', label: 'Architecture' },
          { value: 'M.Des', label: 'Design' },
          { value: 'B.Tech', label: 'B.Tech / Data Science' },
        ]}
      />

      <Select
        id="f-marital"
        label="Marital Status"
        value={filters.maritalStatus}
        onChange={(e) => onChange('maritalStatus', e.target.value)}
        options={[
          { value: '', label: 'Any Status' },
          'Never Married',
          'Divorced',
          'Widowed',
        ]}
      />

      <Button type="button" variant="outline" size="sm" className="w-full" onClick={onReset}>
        Clear All Filters
      </Button>
    </div>
  );
}
