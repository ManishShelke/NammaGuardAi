import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveReport, assessPriority, checkDuplicateReports } from '../utils/storage';
import { VisionAI } from '../components/VisionAI';
import { NammaVoice } from '../components/NammaVoice';
import { Report } from '../types';
import { MapPin, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export default function ReportWizard() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState<'flood' | 'waste' | 'traffic' | null>(null);
  const [subcategory, setSubcategory] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState<{ lat: number; lng: number; address: string } | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<{ detectedObjects: string[]; confidence: number; notes: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [duplicateWarning, setDuplicateWarning] = useState(false);

  const handleLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude, address: 'Current Location' });
      }, () => alert('Location permission denied. Please enter manually.'));
    } else {
      alert('Geolocation not supported.');
    }
  };

  const handleSubmit = () => {
    if (!category || !description || !location) return;
    setSubmitting(true);

    const duplicates = checkDuplicateReports(location.lat, location.lng, category);
    if (duplicates.length > 0) {
      setDuplicateWarning(true);
      setSubmitting(false);
      return;
    }

    const newReport: Report = {
      id: `NG-${Date.now()}`,
      category,
      subcategory: subcategory || 'General',
      description,
      location,
      timestamp: Date.now(),
      evidence: {},
      priority: assessPriority(category, description),
      aiAnalysis: aiAnalysis || undefined,
      status: 'Submitted',
      statusHistory: [{ status: 'Submitted', timestamp: Date.now(), note: 'Report submitted by citizen' }]
    };

    saveReport(newReport);
    setSubmitting(false);
    navigate('/dashboard');
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h2 className="text-3xl font-serif text-imperial-blue mb-6">Report an Issue</h2>

      {step === 1 && (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-semibold mb-4">Select Category</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {['flood', 'waste', 'traffic'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat as any)}
                className={`p-6 rounded-lg border-2 text-center font-medium transition-all ${category === cat ? 'border-imperial-blue bg-blue-50 text-imperial-blue' : 'border-gray-200 hover:border-blue-300'}`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
          <button
            onClick={() => category && setStep(2)}
            disabled={!category}
            className="bg-imperial-blue text-white px-6 py-3 rounded-lg disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 space-y-6">
          <h3 className="text-xl font-semibold mb-4">Provide Details & Evidence</h3>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Subcategory</label>
            <input
              value={subcategory}
              onChange={(e) => setSubcategory(e.target.value)}
              placeholder="e.g., Waterlogging, Garbage Dump, Helmet Violation"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-imperial-blue focus:border-imperial-blue"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              placeholder="Describe the issue..."
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-imperial-blue focus:border-imperial-blue"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <VisionAI onAnalyze={setAiAnalysis} />
            <NammaVoice onTranscript={(text) => setDescription((prev) => prev + ' ' + text)} />
          </div>

          <div className="flex gap-4 pt-4 border-t border-gray-100">
            <button onClick={() => setStep(1)} className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">Back</button>
            <button
              onClick={() => description && setStep(3)}
              disabled={!description}
              className="bg-imperial-blue text-white px-6 py-3 rounded-lg disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 space-y-6">
          <h3 className="text-xl font-semibold mb-4">Confirm Location & Submit</h3>

          <div className="flex items-center gap-4">
            <button onClick={handleLocation} className="flex items-center gap-2 bg-blue-50 text-imperial-blue px-4 py-2 rounded-lg hover:bg-blue-100">
              <MapPin className="w-5 h-5" /> Use Current Location
            </button>
            {location && <span className="text-sm font-medium text-green-700 flex items-center gap-1"><CheckCircle className="w-4 h-4" /> Location acquired</span>}
          </div>

          {location && (
            <div className="bg-white-convolvulus p-4 rounded-lg text-sm">
              <p><strong>Coordinates:</strong> {location.lat.toFixed(5)}, {location.lng.toFixed(5)}</p>
              <p><strong>Address:</strong> {location.address}</p>
            </div>
          )}

          {duplicateWarning && (
            <div className="bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-lg flex items-start gap-2">
              <AlertCircle className="w-5 h-5 mt-0.5" />
              <div>
                <p className="font-medium">Potential duplicate detected.</p>
                <p className="text-sm">A similar report already exists nearby. Please review before submitting.</p>
              </div>
            </div>
          )}

          <div className="flex gap-4 pt-4 border-t border-gray-100">
            <button onClick={() => setStep(2)} className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">Back</button>
            <button
              onClick={handleSubmit}
              disabled={!location || submitting}
              className="bg-imperial-blue text-white px-6 py-3 rounded-lg disabled:opacity-50 flex items-center gap-2"
            >
              {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
              Submit Report
            </button>
          </div>
        </div>
      )}
    </div>
  );
}