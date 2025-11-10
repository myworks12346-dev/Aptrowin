
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { SparklesIcon, LoadingSpinnerIcon, FlagIcon, MapPinIcon } from './icons';

interface RoadmapPhase {
    phase: string;
    title: string;
    description: string;
    steps: string[];
}

const AnimatedSection: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className = '' }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = React.useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(ref.current!);
                }
            },
            { rootMargin: '0px', threshold: 0.1 }
        );
        if (ref.current) {
            observer.observe(ref.current);
        }
        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, []);

    return (
        <div ref={ref} className={`${className} transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {children}
        </div>
    );
};

const AiRoadmapperInteractive: React.FC = () => {
    const [skill, setSkill] = useState('');
    const [roadmap, setRoadmap] = useState<RoadmapPhase[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateRoadmap = async () => {
        if (!skill.trim()) {
            setError('Please enter a skill you want to learn.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setRoadmap([]);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const prompt = `Generate a detailed, step-by-step learning roadmap for someone wanting to master "${skill}". Structure the roadmap into 3-4 distinct phases. For each phase, provide a title, a short description, and a list of specific action steps or skills to learn.`;
            
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: {
                    responseMimeType: 'application/json',
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            roadmap: {
                                type: Type.ARRAY,
                                items: {
                                    type: Type.OBJECT,
                                    properties: {
                                        phase: { type: Type.STRING, description: "e.g., Phase 1" },
                                        title: { type: Type.STRING, description: "e.g., Foundational Skills" },
                                        description: { type: Type.STRING },
                                        steps: { type: Type.ARRAY, items: { type: Type.STRING } },
                                    },
                                    required: ['phase', 'title', 'description', 'steps'],
                                },
                            },
                        },
                        required: ['roadmap'],
                    },
                },
            });

            const jsonResponse = JSON.parse(response.text);
            setRoadmap(jsonResponse.roadmap || []);

        } catch (err) {
            console.error(err);
            setError('An error occurred while generating your roadmap. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AnimatedSection className="py-16 md:py-24 bg-gray-900/50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">Generate Your Learning Roadmap</h2>
                    <p className="mt-4 text-gray-400">
                        Enter any skill you want to learn, and our AI will chart a step-by-step path for you to master it.
                    </p>
                </div>

                <div className="mt-10 max-w-2xl mx-auto bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg">
                    <div className="grid grid-cols-1 gap-6">
                        <div>
                            <label htmlFor="skill-goal" className="block text-sm font-medium text-gray-300 mb-2">Enter a Skill</label>
                            <input
                                type="text"
                                id="skill-goal"
                                value={skill}
                                onChange={(e) => setSkill(e.target.value)}
                                className="w-full bg-gray-800 border border-gray-700 rounded-md p-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF8C00] transition"
                                placeholder="e.g., Python, Digital Marketing, UX Design"
                            />
                        </div>
                    </div>
                    <div className="mt-6 text-center">
                        <button
                            onClick={handleGenerateRoadmap}
                            disabled={isLoading}
                            className="glowing-button bg-[#FF8C00] text-black font-bold px-8 py-3 rounded-md text-lg w-full sm:w-auto inline-flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <>
                                    <LoadingSpinnerIcon className="h-5 w-5 mr-2" />
                                    Generating...
                                </>
                            ) : (
                                <>
                                    <SparklesIcon className="h-5 w-5 mr-2" />
                                    Generate My Roadmap
                                </>
                            )}
                        </button>
                    </div>
                </div>

                <div className="mt-12">
                    {error && <p className="text-center text-red-400">{error}</p>}
                    
                    {roadmap.length > 0 && (
                        <div className="space-y-8 relative pl-6 border-l-2 border-dashed border-gray-700">
                             <div className="absolute -top-4 -left-4 bg-gray-800 p-2 rounded-full border-2 border-gray-700">
                                <FlagIcon className="h-6 w-6 text-[#FF8C00]" />
                            </div>
                            {roadmap.map((phase, index) => (
                                <div key={index} className="relative">
                                    <div className="absolute -left-[34px] top-1.5 h-4 w-4 rounded-full bg-[#FF8C00] ring-8 ring-gray-900"></div>
                                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-[#FF8C00] transition-colors duration-300">
                                        <h3 className="text-sm font-semibold uppercase tracking-wider text-[#FF8C00]">{phase.phase}: {phase.title}</h3>
                                        <p className="mt-2 text-gray-400">{phase.description}</p>
                                        <ul className="mt-4 space-y-2">
                                            {phase.steps.map((step, i) => (
                                                <li key={i} className="flex items-start text-sm">
                                                    <MapPinIcon className="h-4 w-4 text-gray-500 mr-3 mt-0.5 flex-shrink-0" />
                                                    <span className="text-gray-300">{step}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AnimatedSection>
    );
};

export default AiRoadmapperInteractive;
