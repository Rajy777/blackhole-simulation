/**
 * 🎓 Education Center
 * Interactive learning platform for black hole physics
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Topic {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  content?: string;
}

const EducationPanel: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [difficulty, setDifficulty] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');

  const topics: Topic[] = [
    {
      id: 'event_horizon',
      title: 'Event Horizon',
      description: 'The boundary beyond which nothing can escape',
      difficulty: 'beginner'
    },
    {
      id: 'hawking_radiation',
      title: 'Hawking Radiation',
      description: 'Quantum effects near black holes',
      difficulty: 'intermediate'
    },
    {
      id: 'gravitational_lensing',
      title: 'Gravitational Lensing',
      description: 'How black holes bend light',
      difficulty: 'intermediate'
    },
    {
      id: 'information_paradox',
      title: 'Information Paradox',
      description: 'The mystery of information in black holes',
      difficulty: 'advanced'
    },
    {
      id: 'formation',
      title: 'Black Hole Formation',
      description: 'How black holes are born',
      difficulty: 'beginner'
    },
    {
      id: 'types',
      title: 'Types of Black Holes',
      description: 'Stellar, supermassive, and beyond',
      difficulty: 'beginner'
    }
  ];

  const loadTopicContent = async (topic: Topic) => {
    try {
      const response = await fetch(`http://localhost:5000/api/education/topic/${topic.id}?level=${difficulty}`);
      const data = await response.json();
      setSelectedTopic({
        ...topic,
        content: data.content?.content || `Learn about ${topic.title} at the ${difficulty} level.`
      });
    } catch (error) {
      setSelectedTopic({
        ...topic,
        content: generateFallbackContent(topic, difficulty)
      });
    }
  };

  const generateFallbackContent = (topic: Topic, level: string) => {
    const content: { [key: string]: { [level: string]: string } } = {
      event_horizon: {
        beginner: "The event horizon is like a one-way door around a black hole. Once something crosses this invisible boundary, it can never escape - not even light! It's called the 'point of no return.'",
        intermediate: "The event horizon is defined by the Schwarzschild radius rs = 2GM/c², where G is the gravitational constant, M is the mass, and c is the speed of light. It represents the boundary where the escape velocity equals the speed of light.",
        advanced: "The event horizon is a null hypersurface in spacetime where the metric becomes singular in Schwarzschild coordinates. For a Kerr black hole, the horizon structure is more complex, with an outer and inner horizon determined by the angular momentum parameter."
      },
      hawking_radiation: {
        beginner: "Stephen Hawking discovered that black holes aren't completely black! They actually emit a tiny amount of radiation due to quantum effects near the event horizon. Smaller black holes are hotter than larger ones.",
        intermediate: "Hawking radiation arises from quantum field theory in curved spacetime. Virtual particle pairs near the event horizon can be separated, with one falling in and the other escaping. The temperature is inversely proportional to mass: T = ℏc³/(8πGMkB).",
        advanced: "The Hawking effect results from the Bogoliubov transformation between vacuum states in different spacetime regions. The resulting thermal spectrum has temperature TH = κ/(2π), where κ is the surface gravity, leading to black hole evaporation and the information paradox."
      }
    };

    return content[topic.id]?.[level] || `This is educational content about ${topic.title} for ${level} level students.`;
  };

  const filteredTopics = topics.filter(topic => 
    difficulty === 'beginner' ? true : 
    difficulty === 'intermediate' ? ['beginner', 'intermediate'].includes(topic.difficulty) :
    true
  );

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-4xl font-bold text-white mb-4">Education Center</h2>
        <p className="text-xl text-gray-300">Learn about black hole physics at your level</p>
      </motion.div>

      {/* Difficulty Selector */}
      <div className="flex justify-center mb-8">
        <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-2 border border-white/10">
          {(['beginner', 'intermediate', 'advanced'] as const).map((level) => (
            <button
              key={level}
              onClick={() => setDifficulty(level)}
              className={`px-6 py-2 rounded-xl transition-all ${
                difficulty === level
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {level.charAt(0).toUpperCase() + level.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Topics List */}
        <div className="lg:col-span-1">
          <h3 className="text-2xl font-bold text-white mb-4">Topics</h3>
          <div className="space-y-3">
            {filteredTopics.map((topic) => (
              <motion.div
                key={topic.id}
                whileHover={{ scale: 1.02 }}
                className={`p-4 rounded-xl cursor-pointer transition-all ${
                  selectedTopic?.id === topic.id
                    ? 'bg-blue-600/30 border border-blue-400'
                    : 'bg-black/40 backdrop-blur-sm border border-white/10 hover:bg-white/10'
                }`}
                onClick={() => loadTopicContent(topic)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-semibold">{topic.title}</h4>
                    <p className="text-gray-300 text-sm">{topic.description}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${
                    topic.difficulty === 'beginner' ? 'bg-green-600' :
                    topic.difficulty === 'intermediate' ? 'bg-yellow-600' : 'bg-red-600'
                  } text-white`}>
                    {topic.difficulty}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-2">
          {selectedTopic ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-black/40 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-3xl font-bold text-white">{selectedTopic.title}</h3>
                <span className={`px-4 py-2 rounded-xl text-sm font-semibold ${
                  difficulty === 'beginner' ? 'bg-green-600' :
                  difficulty === 'intermediate' ? 'bg-yellow-600' : 'bg-red-600'
                } text-white`}>
                  {difficulty} level
                </span>
              </div>
              
              <div className="prose prose-invert max-w-none">
                <p className="text-gray-200 leading-relaxed text-lg">
                  {selectedTopic.content}
                </p>
              </div>

              {/* Interactive Elements */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-xl">
                  <h4 className="text-white font-semibold mb-2">Key Concepts</h4>
                  <ul className="text-gray-300 text-sm space-y-1">
                    <li>• Gravitational effects</li>
                    <li>• Spacetime curvature</li>
                    <li>• Quantum mechanics</li>
                    <li>• General relativity</li>
                  </ul>
                </div>
                <div className="bg-white/5 p-4 rounded-xl">
                  <h4 className="text-white font-semibold mb-2">Applications</h4>
                  <ul className="text-gray-300 text-sm space-y-1">
                    <li>• Astrophysical observations</li>
                    <li>• Theoretical physics</li>
                    <li>• Cosmological models</li>
                    <li>• Space exploration</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex space-x-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors">
                  Take Quiz
                </button>
                <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-colors">
                  View Examples
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-8 border border-white/10 flex items-center justify-center min-h-[400px]">
              <div className="text-center">
                <div className="text-6xl mb-4">🎓</div>
                <h3 className="text-2xl font-bold text-white mb-2">Select a Topic</h3>
                <p className="text-gray-300">Choose a topic from the left to start learning</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EducationPanel;