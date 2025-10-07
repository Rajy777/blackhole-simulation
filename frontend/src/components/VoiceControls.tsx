import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface VoiceControlsProps {
  onVoiceQuery?: (query: string) => void;
}

const VoiceControls: React.FC<VoiceControlsProps> = ({ onVoiceQuery }) => {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [transcript, setTranscript] = useState('');

  useEffect(() => {
    // Check if speech recognition is supported
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    setIsSupported(!!SpeechRecognition);
  }, []);

  const startListening = () => {
    if (!isSupported) return;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      setTranscript('');
    };

    recognition.onresult = (event: any) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcriptPart = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcriptPart;
        } else {
          interimTranscript += transcriptPart;
        }
      }

      setTranscript(finalTranscript || interimTranscript);
    };

    recognition.onend = () => {
      setIsListening(false);
      if (transcript && onVoiceQuery) {
        onVoiceQuery(transcript);
      }
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
    };

    recognition.start();
  };

  const stopListening = () => {
    setIsListening(false);
  };

  if (!isSupported) {
    return (
      <div className="relative group">
        <button
          disabled
          className="p-2 bg-gray-600/50 border border-gray-500/50 rounded-lg 
                     text-gray-400 cursor-not-allowed"
        >
          🎤
        </button>
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2
                        bg-cosmic-black text-xs text-cosmic-silver p-2 rounded
                        opacity-0 group-hover:opacity-100 transition-opacity
                        pointer-events-none whitespace-nowrap">
          Speech recognition not supported in this browser
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {isListening && transcript && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2
                     bg-cosmic-black/90 backdrop-blur-sm border border-primary/30 
                     rounded-lg p-3 min-w-48 max-w-64"
        >
          <div className="text-xs font-space text-primary mb-1">
            🎤 Listening...
          </div>
          <div className="text-sm font-space text-white">
            {transcript || 'Speak now...'}
          </div>
        </motion.div>
      )}

      <button
        onClick={isListening ? stopListening : startListening}
        disabled={!isSupported}
        className={`p-2 border rounded-lg transition-all duration-300 ${
          isListening
            ? 'bg-warning/20 border-warning/50 text-warning animate-pulse'
            : 'bg-primary/20 hover:bg-primary/30 border-primary/50 hover:border-primary text-primary'
        }`}
      >
        <motion.div
          animate={isListening ? { scale: [1, 1.1, 1] } : {}}
          transition={isListening ? { duration: 1, repeat: Infinity } : {}}
        >
          🎤
        </motion.div>
      </button>

      {/* Status indicator */}
      {isListening && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-1 -right-1 w-3 h-3 bg-warning rounded-full 
                     border border-cosmic-black animate-pulse"
        />
      )}
    </div>
  );
};

export default VoiceControls;