import Input from '../ui/Input';
import Select from '../ui/Select';

export default function Step3Career({ data, errors, onChange }) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-serif text-2xl font-bold text-charcoal">Education & Career</h2>
        <p className="text-sm text-charcoal-muted mt-1">
          Your academic and professional journey helps build trust with prospective families.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          id="reg-education"
          label="Highest Qualification *"
          value={data.education}
          onChange={(e) => onChange('education', e.target.value)}
          error={errors.education}
          options={[
            { value: '', label: 'Select qualification' },
            'B.Tech / B.E.',
            'M.Tech / M.S.',
            'MBA / PGDM',
            'MBBS / MD',
            'B.Arch / M.Des',
            'CA / CS',
            'Bachelor’s Degree',
            'Master’s Degree',
            'Ph.D. / Doctorate',
          ]}
        />
        <Input
          id="reg-college"
          label="College / University"
          placeholder="e.g. IIT Bombay / IIM Indore"
          value={data.college}
          onChange={(e) => onChange('college', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          id="reg-profession"
          label="Profession / Designation *"
          placeholder="e.g. Senior Product Manager"
          value={data.profession}
          onChange={(e) => onChange('profession', e.target.value)}
          error={errors.profession}
        />
        <Input
          id="reg-company"
          label="Organization / Company"
          placeholder="e.g. Atlassian / Self-Employed"
          value={data.company}
          onChange={(e) => onChange('company', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          id="reg-income"
          label="Annual Income"
          value={data.income}
          onChange={(e) => onChange('income', e.target.value)}
          options={[
            'Prefer not to say',
            '5–10 LPA',
            '10–20 LPA',
            '20–35 LPA',
            '35–50 LPA',
            '50+ LPA',
          ]}
        />
        <Input
          id="reg-location"
          label="Current Work City *"
          placeholder="e.g. Bengaluru, Karnataka"
          value={data.location}
          onChange={(e) => onChange('location', e.target.value)}
          error={errors.location}
        />
      </div>
    </div>
  );
}
