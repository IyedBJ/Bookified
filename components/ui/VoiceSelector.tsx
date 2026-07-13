'use client';

import React from 'react';

type VoiceType = 'dave' | 'daniel' | 'chris' | 'rachel' | 'sarah' | null;

interface VoiceSelectorProps {
  selectedVoice: VoiceType;
  onChange: (voice: VoiceType) => void;
}

const maleVoices = [
  { id: 'dave', name: 'Dave', desc: 'Young male, British-Essex, casual & conversational' },
  { id: 'daniel', name: 'Daniel', desc: 'Middle-aged male, British, authoritative but warm' },
  { id: 'chris', name: 'Chris', desc: 'Male casual & easy-going' },
];

const femaleVoices = [
  { id: 'rachel', name: 'Rachel', desc: 'Young female, American, calm & clear' },
  { id: 'sarah', name: 'Sarah', desc: 'Young female, American, soft & approachable' },
];

const VoiceSelector: React.FC<VoiceSelectorProps> = ({ selectedVoice, onChange }) => {
  return (
    <div className="mb-8">
      <label className="block text-sm font-semibold text-gray-800 mb-4">
        Choose Assistant Voice
      </label>

      {/* Male Voices */}
      <div className="mb-6">
        <p className="text-xs font-medium text-gray-600 mb-3">Male Voices</p>
        <div className="grid grid-cols-3 gap-3">
          {maleVoices.map((voice) => (
            <label
              key={voice.id}
              className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition ${
                selectedVoice === voice.id
                  ? 'border-amber-500 bg-amber-50'
                  : 'border-gray-300 bg-white hover:border-gray-400'
              }`}
            >
              <input
                type="radio"
                name="voice"
                value={voice.id}
                checked={selectedVoice === voice.id}
                onChange={(e) => onChange(e.target.value as VoiceType)}
                className="mr-3"
              />
              <div>
                <p className="font-medium text-sm text-gray-900">{voice.name}</p>
                <p className="text-xs text-gray-500">{voice.desc}</p>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Female Voices */}
      <div>
        <p className="text-xs font-medium text-gray-600 mb-3">Female Voices</p>
        <div className="grid grid-cols-2 gap-3">
          {femaleVoices.map((voice) => (
            <label
              key={voice.id}
              className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition ${
                selectedVoice === voice.id
                  ? 'border-amber-500 bg-amber-50'
                  : 'border-gray-300 bg-white hover:border-gray-400'
              }`}
            >
              <input
                type="radio"
                name="voice"
                value={voice.id}
                checked={selectedVoice === voice.id}
                onChange={(e) => onChange(e.target.value as VoiceType)}
                className="mr-3"
              />
              <div>
                <p className="font-medium text-sm text-gray-900">{voice.name}</p>
                <p className="text-xs text-gray-500">{voice.desc}</p>
              </div>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VoiceSelector;
