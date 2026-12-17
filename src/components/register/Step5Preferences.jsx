import Input from '../ui/Input';
import Select from '../ui/Select';

export default function Step5Preferences({ data, onChange }) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-serif text-2xl font-bold text-charcoal">Partner Preferences</h2>
        <p className="text-sm text-charcoal-muted mt-1">
          Tell us what you value in a life partner so we can curate relevant introductions.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          id="reg-pref-age"
          label="Preferred Age Range"
          value={data.prefAgeRange}
          onChange={(e) => onChange('prefAgeRange', e.target.value)}
          options={['22 – 26 yrs', '24 – 29 yrs', '26 – 31 yrs', '28 – 34 yrs', '30 – 38 yrs']}
        />
        <Select
          id="reg-pref-height"
          label="Preferred Height Range"
          value={data.prefHeightRange}
          onChange={(e) => onChange('prefHeightRange', e.target.value)}
          options={[
            '5\'2" – 5\'7"',
            '5\'4" – 5\'9"',
            '5\'7" – 6\'1"',
            '5\'9" – 6\'3"',
            'No Preference',
          ]}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          id="reg-pref-location"
          label="Preferred Cities / Countries"
          placeholder="e.g. Mumbai, Bengaluru, Pune"
          value={data.prefLocation}
          onChange={(e) => onChange('prefLocation', e.target.value)}
        />
        <Select
          id="reg-pref-education"
          label="Preferred Education"
          value={data.prefEducation}
          onChange={(e) => onChange('prefEducation', e.target.value)}
          options={[
            'Any Graduate',
            'Graduate / Postgraduate',
            'Postgraduate / Professional',
            'Doctorate / Medical / IIT-IIM',
          ]}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          id="reg-pref-religion"
          label="Preferred Religion"
          value={data.prefReligion}
          onChange={(e) => onChange('prefReligion', e.target.value)}
          options={['Same as mine', 'Open to all', 'Hindu', 'Muslim', 'Jain', 'Sikh', 'Christian']}
        />
        <Select
          id="reg-pref-marital"
          label="Preferred Marital Status"
          value={data.prefMaritalStatus}
          onChange={(e) => onChange('prefMaritalStatus', e.target.value)}
          options={['Never Married', 'Open to Divorced / Widowed']}
        />
      </div>
    </div>
  );
}
