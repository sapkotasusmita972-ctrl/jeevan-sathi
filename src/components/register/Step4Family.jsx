import Input from '../ui/Input';
import Select from '../ui/Select';

export default function Step4Family({ data, errors, onChange }) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-serif text-2xl font-bold text-charcoal">Family Background</h2>
        <p className="text-sm text-charcoal-muted mt-1">
          Matrimony unites two families. Sharing your family values creates deeper mutual trust.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          id="reg-family-type"
          label="Family Type"
          value={data.familyType}
          onChange={(e) => onChange('familyType', e.target.value)}
          options={['Nuclear', 'Joint', 'Extended']}
        />
        <Select
          id="reg-family-values"
          label="Family Values"
          value={data.familyValues}
          onChange={(e) => onChange('familyValues', e.target.value)}
          options={['Traditional', 'Moderate', 'Liberal with Traditional Roots', 'Progressive']}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          id="reg-father"
          label="Father’s Occupation *"
          placeholder="e.g. Chartered Accountant / Business"
          value={data.fatherOccupation}
          onChange={(e) => onChange('fatherOccupation', e.target.value)}
          error={errors.fatherOccupation}
        />
        <Input
          id="reg-mother"
          label="Mother’s Occupation *"
          placeholder="e.g. Homemaker / Educator"
          value={data.motherOccupation}
          onChange={(e) => onChange('motherOccupation', e.target.value)}
          error={errors.motherOccupation}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          id="reg-siblings"
          label="Siblings"
          placeholder="e.g. 1 Elder Sister (Married)"
          value={data.siblings}
          onChange={(e) => onChange('siblings', e.target.value)}
        />
        <Input
          id="reg-hometown"
          label="Native Place / Hometown *"
          placeholder="e.g. Jaipur, Rajasthan"
          value={data.hometown}
          onChange={(e) => onChange('hometown', e.target.value)}
          error={errors.hometown}
        />
      </div>
    </div>
  );
}
