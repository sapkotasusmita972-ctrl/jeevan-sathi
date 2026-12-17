import { useRef } from 'react';
import { UploadCloud, Lock, Trash2, CheckCircle2 } from 'lucide-react';
import Select from '../ui/Select';

const SAMPLE_AVATARS = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
];

export default function Step6Photos({ data, errors, onChange }) {
  const fileInputRef = useRef(null);

  const handleFiles = (files) => {
    const file = files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onChange('photo', reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-charcoal">Profile Photo & Privacy</h2>
        <p className="text-sm text-charcoal-muted mt-1">
          Profiles with a clear portrait receive 4x more genuine responses. You control who sees it.
        </p>
      </div>

      {/* Upload Dropzone */}
      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFiles(e.dataTransfer.files);
        }}
        className="border-2 border-dashed border-burgundy/30 hover:border-burgundy bg-blush-light/40 rounded-2xl p-8 text-center cursor-pointer transition"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />

        {data.photo ? (
          <div className="flex flex-col items-center">
            <div className="relative w-36 h-36 rounded-2xl overflow-hidden shadow-card mb-3 border-2 border-burgundy">
              <img src={data.photo} alt="Profile preview" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange('photo', '');
                }}
                aria-label="Remove photo"
                className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 text-red-600 hover:bg-white shadow"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs font-medium text-emerald-700 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Photo ready! Click to replace.
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-white text-burgundy flex items-center justify-center shadow-sm mb-3">
              <UploadCloud className="w-7 h-7" />
            </div>
            <p className="text-sm font-medium text-charcoal">
              Drag & drop your portrait here, or <span className="text-burgundy underline">browse</span>
            </p>
            <p className="text-xs text-charcoal-muted mt-1">JPG, PNG or WebP (max 5MB)</p>
          </div>
        )}
      </div>

      {errors.photo && <p className="text-xs text-red-600">{errors.photo}</p>}

      {/* Quick Demo Portrait Picker */}
      <div>
        <p className="text-xs font-medium text-charcoal-muted mb-2.5">
          Or select a sample portrait for quick demo preview:
        </p>
        <div className="flex items-center gap-3">
          {SAMPLE_AVATARS.map((url, idx) => (
            <button
              key={url}
              type="button"
              onClick={() => onChange('photo', url)}
              className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition ${
                data.photo === url ? 'border-burgundy ring-2 ring-burgundy/30' : 'border-stone-200'
              }`}
            >
              <img src={url} alt={`Sample ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Privacy Control */}
      <div className="bg-ivory rounded-xl p-4 border border-blush flex items-start gap-3">
        <Lock className="w-5 h-5 text-burgundy shrink-0 mt-0.5" />
        <div className="flex-1">
          <Select
            id="reg-photo-privacy"
            label="Who can view your photos?"
            value={data.photoVisibility}
            onChange={(e) => onChange('photoVisibility', e.target.value)}
            options={[
              { value: 'all', label: 'All Verified Members' },
              { value: 'accepted', label: 'Only Accepted Interests & Shortlisted Matches' },
              { value: 'premium', label: 'Premium Members Only' },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
