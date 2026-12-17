import Select from '../ui/Select';

export default function Step2Personal({ data, errors, onChange }) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-serif text-2xl font-bold text-charcoal">Personal & Lifestyle Details</h2>
        <p className="text-sm text-charcoal-muted mt-1">
          Share your cultural background and everyday lifestyle so compatible matches can connect.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          id="reg-height"
          label="Height *"
          value={data.height}
          onChange={(e) => onChange('height', e.target.value)}
          error={errors.height}
          options={[
            { value: '', label: 'Select height' },
            '5\'0" (152 cm)',
            '5\'2" (157 cm)',
            '5\'4" (163 cm)',
            '5\'6" (168 cm)',
            '5\'8" (173 cm)',
            '5\'10" (178 cm)',
            '6\'0" (183 cm)',
            '6\'2" (188 cm)',
          ]}
        />
        <Select
          id="reg-marital"
          label="Marital Status"
          value={data.maritalStatus}
          onChange={(e) => onChange('maritalStatus', e.target.value)}
          options={['Never Married', 'Divorced', 'Widowed', 'Awaiting Divorce']}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          id="reg-religion"
          label="Religion *"
          value={data.religion}
          onChange={(e) => onChange('religion', e.target.value)}
          error={errors.religion}
          options={[
            { value: '', label: 'Select religion' },
            'Hindu',
            'Muslim',
            'Christian',
            'Sikh',
            'Jain',
            'Buddhist',
            'Parsi',
          ]}
        />
        <Select
          id="reg-tongue"
          label="Mother Tongue *"
          value={data.motherTongue}
          onChange={(e) => onChange('motherTongue', e.target.value)}
          error={errors.motherTongue}
          options={[
            { value: '', label: 'Select language' },
            'Hindi',
            'Marathi',
            'Gujarati',
            'Punjabi',
            'Tamil',
            'Telugu',
            'Malayalam',
            'Bengali',
            'Kannada',
            'Urdu',
            'English',
          ]}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Select
          id="reg-diet"
          label="Dietary Preference"
          value={data.diet}
          onChange={(e) => onChange('diet', e.target.value)}
          options={['Vegetarian', 'Non-Vegetarian', 'Eggetarian', 'Vegan', 'Jain']}
        />
        <Select
          id="reg-smoking"
          label="Smoking"
          value={data.smoking}
          onChange={(e) => onChange('smoking', e.target.value)}
          options={['Non-smoker', 'Occasionally', 'Regularly']}
        />
        <Select
          id="reg-drinking"
          label="Drinking"
          value={data.drinking}
          onChange={(e) => onChange('drinking', e.target.value)}
          options={['Does not drink', 'Occasionally', 'Socially']}
        />
      </div>

      <div>
        <label htmlFor="reg-about" className="block text-sm font-medium text-charcoal mb-1.5">
          About Yourself (Optional)
        </label>
        <textarea
          id="reg-about"
          rows={3}
          placeholder="Describe your personality, interests, and what matters most to you in life..."
          value={data.about}
          onChange={(e) => onChange('about', e.target.value)}
          className="w-full rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:outline-none focus:ring-2 focus:ring-burgundy/25 focus:border-burgundy"
        />
      </div>
    </div>
  );
}
