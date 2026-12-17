import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import StepIndicator from '../components/register/StepIndicator';
import Step1Basic from '../components/register/Step1Basic';
import Step2Personal from '../components/register/Step2Personal';
import Step3Career from '../components/register/Step3Career';
import Step4Family from '../components/register/Step4Family';
import Step5Preferences from '../components/register/Step5Preferences';
import Step6Photos from '../components/register/Step6Photos';

const DRAFT_KEY = 'jeevansathi_reg_draft';

const INITIAL_DATA = {
  profileFor: 'Self',
  gender: 'Groom',
  fullName: '',
  dob: '',
  email: '',
  phone: '',
  password: '',
  height: '',
  maritalStatus: 'Never Married',
  religion: '',
  motherTongue: '',
  diet: 'Vegetarian',
  smoking: 'Non-smoker',
  drinking: 'Does not drink',
  about: '',
  education: '',
  college: '',
  profession: '',
  company: '',
  income: '20–35 LPA',
  location: '',
  familyType: 'Nuclear',
  familyValues: 'Moderate',
  fatherOccupation: '',
  motherOccupation: '',
  siblings: '',
  hometown: '',
  prefAgeRange: '24 – 29 yrs',
  prefHeightRange: '5\'4" – 5\'9"',
  prefLocation: 'Mumbai, Bengaluru, Pune',
  prefEducation: 'Graduate / Postgraduate',
  prefReligion: 'Same as mine',
  prefMaritalStatus: 'Never Married',
  photo: '',
  photoVisibility: 'all',
};

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      return saved ? { ...INITIAL_DATA, ...JSON.parse(saved) } : INITIAL_DATA;
    } catch {
      return INITIAL_DATA;
    }
  });
  const [errors, setErrors] = useState({});
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (!completed) {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(formData));
    }
  }, [formData, completed]);

  useEffect(() => {
    if (!completed) return;
    const timer = setTimeout(() => {
      navigate('/dashboard', { replace: true });
    }, 2000);
    return () => clearTimeout(timer);
  }, [completed, navigate]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateStep = (currentStep) => {
    const nextErrors = {};
    if (currentStep === 1) {
      if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
        nextErrors.fullName = 'Please enter a valid full name.';
      }
      if (!formData.dob) {
        nextErrors.dob = 'Date of birth is required.';
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        nextErrors.email = 'Please enter a valid email address.';
      }
      if (!formData.phone.trim() || formData.phone.trim().length < 8) {
        nextErrors.phone = 'Please enter a valid mobile number.';
      }
      if (!formData.password || formData.password.length < 6) {
        nextErrors.password = 'Password must be at least 6 characters.';
      }
    } else if (currentStep === 2) {
      if (!formData.height) nextErrors.height = 'Please select height.';
      if (!formData.religion) nextErrors.religion = 'Please select religion.';
      if (!formData.motherTongue) nextErrors.motherTongue = 'Please select mother tongue.';
    } else if (currentStep === 3) {
      if (!formData.education) nextErrors.education = 'Please select highest qualification.';
      if (!formData.profession.trim()) nextErrors.profession = 'Please enter profession.';
      if (!formData.location.trim()) nextErrors.location = 'Please enter current city.';
    } else if (currentStep === 4) {
      if (!formData.fatherOccupation.trim()) {
        nextErrors.fatherOccupation = 'Please enter father’s occupation.';
      }
      if (!formData.motherOccupation.trim()) {
        nextErrors.motherOccupation = 'Please enter mother’s occupation.';
      }
      if (!formData.hometown.trim()) {
        nextErrors.hometown = 'Please enter hometown / native place.';
      }
    } else if (currentStep === 6) {
      if (!formData.photo) {
        nextErrors.photo = 'Please upload a photo or select a sample portrait.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(6, s + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
  };

  const handleComplete = (e) => {
    e.preventDefault();
    if (!validateStep(6)) return;
    const birthYear = formData.dob ? new Date(formData.dob).getFullYear() : 1997;
    const age = Math.max(21, new Date().getFullYear() - birthYear);

    register({
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      gender: formData.gender,
      age,
      location: formData.location.trim(),
      education: formData.education,
      profession: formData.profession.trim(),
      photo: formData.photo,
    });
    localStorage.removeItem(DRAFT_KEY);
    setCompleted(true);
  };

  return (
    <section className="py-12 lg:py-16 bg-ivory">
      <div className="container-page max-w-3xl">
        <div className="text-center mb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
            Begin Your Journey
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mt-1.5">
            Create Your Matrimonial Profile
          </h1>
          <p className="text-sm text-charcoal-muted mt-2">
            Complete all 6 thoughtful steps to receive curated, verified match recommendations.
          </p>
        </div>

        <Card className="p-6 sm:p-10">
          <StepIndicator currentStep={step} onStepClick={setStep} />

          <form onSubmit={handleComplete} noValidate>
            {step === 1 && <Step1Basic data={formData} errors={errors} onChange={handleChange} />}
            {step === 2 && (
              <Step2Personal data={formData} errors={errors} onChange={handleChange} />
            )}
            {step === 3 && <Step3Career data={formData} errors={errors} onChange={handleChange} />}
            {step === 4 && <Step4Family data={formData} errors={errors} onChange={handleChange} />}
            {step === 5 && <Step5Preferences data={formData} onChange={handleChange} />}
            {step === 6 && <Step6Photos data={formData} errors={errors} onChange={handleChange} />}

            <div className="mt-8 pt-6 border-t border-blush flex items-center justify-between gap-4">
              {step > 1 ? (
                <Button type="button" variant="outline" onClick={handleBack}>
                  <ArrowLeft className="w-4 h-4" /> Previous
                </Button>
              ) : (
                <span className="text-xs text-charcoal-muted">
                  Already registered?{' '}
                  <Link to="/login" className="text-burgundy font-medium underline">
                    Sign In
                  </Link>
                </span>
              )}

              {step < 6 ? (
                <Button key="next-btn" type="button" variant="primary" onClick={handleNext}>
                  Save & Continue <ArrowRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button key="submit-btn" type="submit" variant="secondary" size="lg">
                  <Sparkles className="w-4 h-4" /> Complete Profile
                </Button>
              )}
            </div>
          </form>
        </Card>
      </div>

      {completed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/50 backdrop-blur-sm p-4">
          <div className="bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-8 max-w-md w-full text-center shadow-elevated">
            <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto mb-4 shadow-md">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-emerald-900 mb-2">
              Profile Created Successfully! ❤️
            </h3>
            <p className="text-sm text-emerald-800">
              Welcome to Jeevansathi. Taking you to your personalized dashboard...
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
