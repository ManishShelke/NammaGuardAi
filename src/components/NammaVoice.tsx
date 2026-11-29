import React, { useState } from 'react';
import { Mic, Square, Volume2 } from 'lucide-react';

interface NammaVoiceProps {
  onTranscript: (text: string) => void;
}

export const NammaVoice: React.FC<NammaVoiceProps> = ({ onTranscript }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);

  const startListening = () => {
    setError(null);
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-IN'; // or kn-IN / hi-IN

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        let current = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          current += event.results[i][0].transcript;
        }
        setTranscript(current);
      };

      recognition.onerror = (event: any) => {
        setError(`Voice error: ${event.error}`);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        if (transcript) {
          onTranscript(transcript);
        }
      };

      recognition.start();
    } catch (e: any) {
      setError(`Failed to start voice recognition: ${e.message}`);
      setIsListening(false);
    }
  };

  const speak = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-IN';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
      <h3 className="text-xl font-serif text-imperial-blue mb-2">Namma Voice Assistant</h3>
      <p className="text-sm text-gray-600 mb-4 text-center">Speak your complaint in English, Kannada, or Hindi. Namma Voice will transcribe and prepare your report.</p>

      <div className="flex gap-4 mb-4">
        {!isListening ? (
          <button
            onClick={startListening}
            className="flex items-center gap-2 bg-imperial-blue text-white px-6 py-3 rounded-full hover:bg-blue-900 transition-colors shadow-md"
          >
            <Mic className="w-5 h-5" /> Start Speaking
          </button>
        ) : (
          <button
            onClick={() => setIsListening(false)}
            className="flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-full hover:bg-red-700 transition-colors shadow-md animate-pulse"
          >
            <Square className="w-5 h-5" /> Stop Listening
          </button>
        )}
      </div>

      {error && <p className="text-red-600 text-sm mb-2">{error}</p>}

      {transcript && (
        <div className="w-full bg-white-convolvulus p-4 rounded-lg mt-2 border border-gray-200">
          <p className="text-xs text-gray-500 font-semibold mb-1">Live Transcript:</p>
          <p className="text-gray-800 text-sm">{transcript}</p>
          <button
            onClick={() => speak(transcript)}
            className="mt-2 text-imperial-blue text-xs flex items-center gap-1 font-medium hover:underline"
          >
            <Volume2 className="w-4 h-4" /> Listen back
          </button>
        </div>
      )}
    </div>
  );
};
