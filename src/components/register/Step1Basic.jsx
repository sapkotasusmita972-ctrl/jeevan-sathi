import Input from '../ui/Input';
import Select from '../ui/Select';

export default function Step1Basic({ data, errors, onChange }) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-serif text-2xl font-bold text-charcoal">Basic Information</h2>
        <p className="text-sm text-charcoal-muted mt-1">
          Let’s start with who this profile is for and your account credentials.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          id="reg-for"
          label="Profile Created For"
          value={data.profileFor}
          onChange={(e) => onChange('profileFor', e.target.value)}
          options={['Self', 'Son', 'Daughter', 'Sibling', 'Relative']}
        />
        <Select
          id="reg-gender"
          label="Gender"
          value={data.gender}
          onChange={(e) => onChange('gender', e.target.value)}
          options={[
            { value: 'Bride', label: 'Bride (Female)' },
            { value: 'Groom', label: 'Groom (Male)' },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          id="reg-name"
          label="Full Name *"
          placeholder="e.g. Aarav Sharma"
          value={data.fullName}
          onChange={(e) => onChange('fullName', e.target.value)}
          error={errors.fullName}
        />
        <Input
          id="reg-dob"
          type="date"
          label="Date of Birth *"
          value={data.dob}
          onChange={(e) => onChange('dob', e.target.value)}
          error={errors.dob}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          id="reg-email"
          type="email"
          label="Email Address *"
          placeholder="you@example.com"
          value={data.email}
          onChange={(e) => onChange('email', e.target.value)}
          error={errors.email}
        />
        <Input
          id="reg-phone"
          type="tel"
          label="Mobile Number *"
          placeholder="+91 98765 43210"
          value={data.phone}
          onChange={(e) => onChange('phone', e.target.value)}
          error={errors.phone}
        />
      </div>

      <Input
        id="reg-password"
        type="password"
        label="Create Password *"
        placeholder="Minimum 6 characters"
        value={data.password}
        onChange={(e) => onChange('password', e.target.value)}
        error={errors.password}
      />
    </div>
  );
}
