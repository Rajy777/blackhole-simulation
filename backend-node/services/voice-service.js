/**
 * 🎤 Advanced Voice Service
 * Text-to-speech synthesis and voice command analysis
 */

const fs = require('fs');
const path = require('path');
const gtts = require('gtts');

class VoiceService {
    constructor() {
        this.audioDir = path.join(__dirname, '..', 'audio');
        this.voices = {
            cosmic: { speed: 1.0, pitch: 0.8 },
            narrator: { speed: 0.9, pitch: 1.0 },
            robotic: { speed: 1.2, pitch: 1.2 },
            gentle: { speed: 0.8, pitch: 0.9 }
        };
        
        // Ensure audio directory exists
        if (!fs.existsSync(this.audioDir)) {
            fs.mkdirSync(this.audioDir, { recursive: true });
        }
    }

    /**
     * Synthesize text to speech
     */
    async synthesizeText(text, options = {}) {
        try {
            const {
                voice = 'cosmic',
                language = 'en',
                speed = 1.0
            } = options;
            
            const filename = `speech_${Date.now()}_${Math.random().toString(36).substr(2, 9)}.mp3`;
            const filePath = path.join(this.audioDir, filename);
            
            // Use gtts for synthesis
            const tts = new gtts(text, language);
            
            return new Promise((resolve, reject) => {
                tts.save(filePath, (error) => {
                    if (error) {
                        console.error('TTS synthesis failed:', error);
                        reject(new Error('Voice synthesis failed'));
                    } else {
                        resolve(filename);
                    }
                });
            });
        } catch (error) {
            console.error('Voice synthesis error:', error);
            throw new Error(`Voice synthesis failed: ${error.message}`);
        }
    }

    /**
     * Analyze voice command (simplified)
     */
    async analyzeVoiceCommand(audioData) {
        try {
            // In a real implementation, this would use speech recognition services
            // For now, return a structured analysis
            return {
                transcript: "Show me Sagittarius A star",
                confidence: 0.85,
                intent: 'query_black_hole',
                entities: {
                    blackHole: 'Sagittarius A*',
                    action: 'show',
                    type: 'information'
                },
                analysisTime: Date.now(),
                source: 'simulated'
            };
        } catch (error) {
            throw new Error(`Voice analysis failed: ${error.message}`);
        }
    }

    /**
     * Get available voices
     */
    getAvailableVoices() {
        return Object.keys(this.voices).map(name => ({
            name,
            properties: this.voices[name],
            description: this.getVoiceDescription(name)
        }));
    }

    /**
     * Get voice description
     */
    getVoiceDescription(voiceName) {
        const descriptions = {
            cosmic: 'Deep, resonant voice perfect for cosmic explanations',
            narrator: 'Clear, professional voice for educational content',
            robotic: 'Synthetic voice with digital characteristics',
            gentle: 'Soft, approachable voice for beginners'
        };
        
        return descriptions[voiceName] || 'Standard voice';
    }

    /**
     * Clean up old audio files
     */
    cleanupAudioFiles(maxAge = 3600000) { // 1 hour default
        try {
            const files = fs.readdirSync(this.audioDir);
            const now = Date.now();
            
            files.forEach(file => {
                const filePath = path.join(this.audioDir, file);
                const stats = fs.statSync(filePath);
                
                if (now - stats.mtime.getTime() > maxAge) {
                    fs.unlinkSync(filePath);
                }
            });
        } catch (error) {
            console.error('Audio cleanup failed:', error);
        }
    }
}

module.exports = VoiceService;