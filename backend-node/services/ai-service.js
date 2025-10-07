/**
 * 🤖 Advanced AI Service
 * Integrates with multiple AI providers for explanations, comparisons, and educational content
 */

const axios = require('axios');

class AIService {
    constructor() {
        this.openaiKey = process.env.OPENAI_API_KEY;
        this.anthropicKey = process.env.ANTHROPIC_API_KEY;
        this.providers = {
            openai: 'https://api.openai.com/v1/chat/completions',
            anthropic: 'https://api.anthropic.com/v1/messages'
        };
        
        // Fallback explanations for when AI is not available
        this.fallbackExplanations = {
            stellar: "Stellar-mass black holes form when massive stars (typically over 20-25 solar masses) reach the end of their lives and undergo core collapse.",
            supermassive: "Supermassive black holes contain millions to billions of times the mass of our Sun and are found at the centers of most galaxies.",
            intermediate: "Intermediate-mass black holes bridge the gap between stellar and supermassive black holes, though their formation mechanism remains mysterious.",
            ultramassive: "Ultramassive black holes are the largest known black holes, containing tens of billions of solar masses."
        };
    }

    /**
     * Generate advanced explanation using AI
     */
    async generateAdvancedExplanation(topic, data, complexity = 'intermediate', language = 'en') {
        try {
            const prompt = this.buildExplanationPrompt(topic, data, complexity, language);
            
            // Try OpenAI first
            if (this.openaiKey) {
                try {
                    const response = await this.queryOpenAI(prompt, complexity);
                    return this.formatResponse(response, topic, complexity);
                } catch (error) {
                    console.warn('OpenAI failed, trying Anthropic:', error.message);
                }
            }
            
            // Try Anthropic as backup
            if (this.anthropicKey) {
                try {
                    const response = await this.queryAnthropic(prompt, complexity);
                    return this.formatResponse(response, topic, complexity);
                } catch (error) {
                    console.warn('Anthropic failed, using fallback:', error.message);
                }
            }
            
            // Use fallback explanation
            return this.generateFallbackExplanation(topic, data, complexity);
        } catch (error) {
            console.error('AI explanation failed:', error);
            return this.generateFallbackExplanation(topic, data, complexity);
        }
    }

    /**
     * Generate explanation for black hole properties
     */
    async generateExplanation(blackHoleData, physicsData, complexity = 'intermediate') {
        const explanationSections = {
            overview: await this.generateOverviewExplanation(blackHoleData, physicsData, complexity),
            physics: await this.generatePhysicsExplanation(physicsData, complexity),
            visualization: await this.generateVisualizationExplanation(physicsData, complexity),
            comparisons: await this.generateComparisonExplanation(blackHoleData, physicsData, complexity)
        };

        return {
            sections: explanationSections,
            summary: await this.generateSummaryExplanation(blackHoleData, physicsData, complexity),
            keyPoints: this.extractKeyPoints(physicsData),
            difficulty: complexity,
            estimatedReadingTime: this.estimateReadingTime(explanationSections),
            relatedTopics: this.suggestRelatedTopics(blackHoleData.type)
        };
    }

    /**
     * Build comprehensive prompt for AI
     */
    buildExplanationPrompt(topic, data, complexity, language) {
        const complexityInstructions = {
            beginner: "Explain in simple terms suitable for high school students. Avoid complex mathematics and use analogies.",
            intermediate: "Provide a detailed explanation suitable for undergraduate physics students. Include some mathematical concepts but keep them accessible.",
            advanced: "Give a comprehensive explanation suitable for graduate students or researchers. Include detailed mathematics and current research perspectives."
        };

        const prompt = `
Act as an expert astrophysicist specializing in black holes. ${complexityInstructions[complexity]}

Topic: ${topic}
Data: ${JSON.stringify(data, null, 2)}
Language: ${language}

Please provide:
1. A clear explanation of the concept
2. The physical principles involved
3. How it relates to observations
4. Current research and open questions
5. Interesting facts or implications

Make the explanation engaging and scientifically accurate. Use analogies where appropriate for the ${complexity} level.
        `;

        return prompt;
    }

    /**
     * Query OpenAI API
     */
    async queryOpenAI(prompt, complexity) {
        const response = await axios.post(this.providers.openai, {
            model: complexity === 'advanced' ? 'gpt-4' : 'gpt-3.5-turbo',
            messages: [
                {
                    role: 'system',
                    content: 'You are an expert astrophysicist specializing in black holes and general relativity.'
                },
                {
                    role: 'user',
                    content: prompt
                }
            ],
            max_tokens: complexity === 'advanced' ? 2000 : 1500,
            temperature: 0.7
        }, {
            headers: {
                'Authorization': `Bearer ${this.openaiKey}`,
                'Content-Type': 'application/json'
            }
        });

        return response.data.choices[0].message.content;
    }

    /**
     * Query Anthropic API
     */
    async queryAnthropic(prompt, complexity) {
        const response = await axios.post(this.providers.anthropic, {
            model: 'claude-3-sonnet-20240229',
            messages: [
                {
                    role: 'user',
                    content: prompt
                }
            ],
            max_tokens: complexity === 'advanced' ? 2000 : 1500,
            temperature: 0.7
        }, {
            headers: {
                'x-api-key': this.anthropicKey,
                'Content-Type': 'application/json'
            }
        });

        return response.data.content[0].text;
    }

    /**
     * Generate fallback explanation without AI
     */
    generateFallbackExplanation(topic, data, complexity) {
        const baseExplanation = this.fallbackExplanations[data.type] || 
                               "Black holes are regions of spacetime where gravity is so strong that nothing can escape.";

        const sections = {
            overview: this.generateFallbackOverview(data, complexity),
            physics: this.generateFallbackPhysics(data, complexity),
            visualization: this.generateFallbackVisualization(data, complexity),
            comparisons: this.generateFallbackComparison(data, complexity)
        };

        return {
            sections,
            summary: baseExplanation,
            keyPoints: this.extractKeyPoints(data),
            difficulty: complexity,
            estimatedReadingTime: 3,
            relatedTopics: this.suggestRelatedTopics(data.type),
            source: 'fallback'
        };
    }

    /**
     * Generate overview explanation
     */
    async generateOverviewExplanation(blackHoleData, physicsData, complexity) {
        const typeDescriptions = {
            stellar: "stellar-mass black hole formed from a collapsed massive star",
            intermediate: "intermediate-mass black hole, bridging stellar and supermassive scales",
            supermassive: "supermassive black hole, likely found at the center of a galaxy", 
            ultramassive: "ultramassive black hole, among the largest structures in the universe"
        };

        const description = typeDescriptions[physicsData.type] || "black hole";
        
        return `${physicsData.name} is a ${description} with a mass of ${physicsData.mass.solar_masses.toExponential(2)} times that of our Sun. ` +
               `Its event horizon has a radius of ${physicsData.geometry.schwarzschild_radius.km.toFixed(0)} kilometers, ` +
               `${complexity === 'beginner' ? 'which is the point of no return around the black hole.' : 
                 'marking the boundary beyond which spacetime curvature becomes so extreme that no information can escape.'}`;
    }

    /**
     * Generate physics explanation
     */
    async generatePhysicsExplanation(physicsData, complexity) {
        if (complexity === 'beginner') {
            return `The physics of this black hole involves extreme gravity that bends space and time. ` +
                   `The temperature from Hawking radiation is incredibly cold at ${physicsData.thermodynamics.hawking_temperature.nano_kelvin.toFixed(2)} nanokelvin, ` +
                   `much colder than space itself.`;
        } else if (complexity === 'intermediate') {
            return `This black hole exhibits fascinating relativistic effects. Its surface gravity is ${physicsData.dynamics.surface_gravity.earth_g.toExponential(2)} times Earth's gravity. ` +
                   `Hawking radiation predicts it will evaporate in ${physicsData.thermodynamics.lifetime.universe_ages.toExponential(2)} universe ages, ` +
                   `demonstrating the quantum nature of black holes.`;
        } else {
            return `The Schwarzschild metric describes this black hole's spacetime geometry. Key parameters include: ` +
                   `surface gravity κ = ${physicsData.dynamics.surface_gravity.m_s2.toExponential(2)} m/s², ` +
                   `Hawking temperature TH = ${physicsData.thermodynamics.hawking_temperature.kelvin.toExponential(2)} K, ` +
                   `and Bekenstein-Hawking entropy S = ${physicsData.thermodynamics.entropy.bits.toExponential(2)} bits. ` +
                   `The photon sphere at r = 1.5rs and ISCO at r = 3rs define critical orbits.`;
        }
    }

    /**
     * Generate visualization explanation
     */
    async generateVisualizationExplanation(physicsData, complexity) {
        return `The 3D visualization shows the black hole's key features: the black event horizon, ` +
               `the glowing photon sphere where light can orbit, and ${physicsData.mass.solar_masses > 1000 ? 'relativistic jets extending far into space' : 'the region where matter falls in'}. ` +
               `${complexity !== 'beginner' ? 'Gravitational lensing effects bend background starlight, creating the characteristic "shadow" we observe.' : ''}`;
    }

    /**
     * Generate comparison explanation
     */
    async generateComparisonExplanation(blackHoleData, physicsData, complexity) {
        const sgrA = physicsData.comparison.vs_sagittarius_a_star;
        const earth = physicsData.comparison.vs_earth;
        
        return `Compared to Sagittarius A* (our galaxy's central black hole), this black hole is ` +
               `${sgrA.mass_ratio > 1 ? `${sgrA.mass_ratio.toFixed(1)} times more massive` : `${(1/sgrA.mass_ratio).toFixed(1)} times less massive`}. ` +
               `Its mass is ${earth.mass_ratio.toExponential(2)} times that of Earth.`;
    }

    /**
     * Generate summary explanation
     */
    async generateSummaryExplanation(blackHoleData, physicsData, complexity) {
        return `${physicsData.name} represents a ${physicsData.type} black hole showcasing the extreme physics of curved spacetime. ` +
               `With its ${physicsData.geometry.schwarzschild_radius.km.toFixed(0)}km event horizon and ${physicsData.thermodynamics.hawking_temperature.nano_kelvin.toFixed(2)}nK Hawking temperature, ` +
               `it demonstrates both classical general relativity and quantum field theory in curved spacetime.`;
    }

    /**
     * Generate comparison between multiple black holes
     */
    async generateComparison(blackHoles, analysisType = 'comprehensive') {
        try {
            const prompt = this.buildComparisonPrompt(blackHoles, analysisType);
            
            if (this.openaiKey) {
                try {
                    const response = await this.queryOpenAI(prompt, 'intermediate');
                    return this.formatComparisonResponse(response, blackHoles);
                } catch (error) {
                    console.warn('AI comparison failed, using fallback');
                }
            }
            
            return this.generateFallbackComparison(blackHoles, analysisType);
        } catch (error) {
            console.error('Comparison generation failed:', error);
            return this.generateFallbackComparison(blackHoles, analysisType);
        }
    }

    /**
     * Answer questions about black holes
     */
    async answerQuestion(question, context = {}, language = 'en') {
        try {
            const prompt = `
As an expert astrophysicist, answer this question about black holes: "${question}"

Context: ${JSON.stringify(context, null, 2)}

Provide a clear, accurate answer that:
1. Directly addresses the question
2. Uses the provided context when relevant
3. Explains the underlying physics
4. Mentions any limitations or uncertainties
5. Is scientifically rigorous but accessible

Answer in ${language}.
            `;

            if (this.openaiKey) {
                const response = await this.queryOpenAI(prompt, 'intermediate');
                return {
                    answer: response,
                    confidence: 'high',
                    sources: ['AI-generated with scientific principles'],
                    relatedQuestions: this.generateRelatedQuestions(question)
                };
            }
            
            return this.generateFallbackAnswer(question, context);
        } catch (error) {
            console.error('Question answering failed:', error);
            return this.generateFallbackAnswer(question, context);
        }
    }

    /**
     * Generate educational content
     */
    async generateEducationalContent(topic, level) {
        try {
            const prompt = `
Create educational content about "${topic}" suitable for ${level} level students.

Include:
1. Clear definition and explanation
2. Key concepts and principles
3. Real-world examples
4. Common misconceptions
5. Practice questions or thought experiments
6. Further reading suggestions

Make it engaging and pedagogically sound.
            `;

            if (this.openaiKey) {
                const response = await this.queryOpenAI(prompt, level);
                return this.formatEducationalContent(response, topic, level);
            }
            
            return this.generateFallbackEducationalContent(topic, level);
        } catch (error) {
            console.error('Educational content generation failed:', error);
            return this.generateFallbackEducationalContent(topic, level);
        }
    }

    /**
     * Extract key points from physics data
     */
    extractKeyPoints(physicsData) {
        return [
            `Type: ${physicsData.type} black hole`,
            `Mass: ${physicsData.mass.solar_masses.toExponential(2)} solar masses`,
            `Event horizon radius: ${physicsData.geometry.schwarzschild_radius.km.toFixed(0)} km`,
            `Hawking temperature: ${physicsData.thermodynamics.hawking_temperature.nano_kelvin.toFixed(2)} nK`,
            `Surface gravity: ${physicsData.dynamics.surface_gravity.earth_g.toExponential(2)} times Earth's gravity`
        ];
    }

    /**
     * Estimate reading time
     */
    estimateReadingTime(sections) {
        const totalWords = Object.values(sections).join(' ').split(' ').length;
        return Math.ceil(totalWords / 200); // 200 words per minute
    }

    /**
     * Suggest related topics
     */
    suggestRelatedTopics(blackHoleType) {
        const topics = {
            stellar: ['Neutron Stars', 'Supernovae', 'Binary Systems'],
            intermediate: ['Globular Clusters', 'Tidal Disruption Events', 'X-ray Sources'],
            supermassive: ['Active Galactic Nuclei', 'Galaxy Formation', 'Quasars'],
            ultramassive: ['Galaxy Mergers', 'Cosmic Evolution', 'Dark Matter']
        };
        
        return topics[blackHoleType] || ['General Relativity', 'Event Horizons', 'Hawking Radiation'];
    }

    /**
     * Format AI response
     */
    formatResponse(response, topic, complexity) {
        return {
            content: response,
            topic,
            complexity,
            generatedAt: new Date().toISOString(),
            source: 'AI-generated'
        };
    }

    /**
     * Format comparison response
     */
    formatComparisonResponse(response, blackHoles) {
        return {
            comparison: response,
            subjects: blackHoles.map(bh => bh.name || 'Unknown'),
            generatedAt: new Date().toISOString(),
            source: 'AI-generated'
        };
    }

    /**
     * Format educational content
     */
    formatEducationalContent(response, topic, level) {
        return {
            content: response,
            topic,
            level,
            generatedAt: new Date().toISOString(),
            source: 'AI-generated'
        };
    }

    /**
     * Build comparison prompt
     */
    buildComparisonPrompt(blackHoles, analysisType) {
        return `
Compare these black holes in detail:
${blackHoles.map((bh, i) => `${i+1}. ${JSON.stringify(bh, null, 2)}`).join('\n')}

Analysis type: ${analysisType}

Provide a comprehensive comparison covering:
1. Mass and size differences
2. Physical properties comparison
3. Formation and evolution differences
4. Observational characteristics
5. Scientific significance
6. Interesting contrasts and similarities

Be specific with numbers and scientific insights.
        `;
    }

    /**
     * Generate fallback answers and content
     */
    generateFallbackAnswer(question, context) {
        return {
            answer: "I'd be happy to help with your black hole question, but I need AI services to provide detailed answers. Please check the API configuration.",
            confidence: 'low',
            sources: ['Fallback response'],
            relatedQuestions: []
        };
    }

    generateFallbackEducationalContent(topic, level) {
        return {
            content: `Educational content about ${topic} for ${level} level would be generated here with AI services.`,
            topic,
            level,
            generatedAt: new Date().toISOString(),
            source: 'fallback'
        };
    }

    generateFallbackOverview(data, complexity) {
        return `This is a ${data.type} black hole with significant gravitational influence.`;
    }

    generateFallbackPhysics(data, complexity) {
        return "The physics involves extreme gravitational fields and relativistic effects.";
    }

    generateFallbackVisualization(data, complexity) {
        return "The visualization shows the key geometric features including the event horizon.";
    }

    generateFallbackComparison(data, complexity) {
        return "This black hole can be compared to other known black holes in our universe.";
    }

    generateRelatedQuestions(question) {
        return [
            "What is the event horizon?",
            "How do black holes form?",
            "What is Hawking radiation?",
            "Can anything escape a black hole?"
        ];
    }
}

module.exports = AIService;