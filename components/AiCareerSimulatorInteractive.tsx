
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { SparklesIcon, LoadingSpinnerIcon, ClipboardDocumentListIcon, LightBulbIcon, PlayCircleIcon } from './icons';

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

const CAREER_OPTIONS = ["Software Engineer", "UX Designer", "Digital Marketer", "Data Analyst"];

const AiCareerSimulatorInteractive: React.FC = () => {
    const [selectedCareer, setSelectedCareer] = useState<string | null>(null);
    const [scenario, setScenario] = useState<string | null>(null);
    const [userResponse, setUserResponse] = useState('');
    const [feedback, setFeedback] = useState<string | null>(null);
    const [isLoadingScenario, setIsLoadingScenario] = useState(false);
    const [isLoadingFeedback, setIsLoadingFeedback] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleStartSimulation = async (career: string) => {
        setSelectedCareer(career);
        setIsLoadingScenario(true);
        setError(null);
        setScenario(null);
        setUserResponse('');
        setFeedback(null);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: `Generate a brief, realistic "day-in-the-life" scenario for a ${career}. The scenario should present a common problem or task they would need to solve. Keep it engaging and under 150 words.`,
            });
            setScenario(response.text);
        } catch (err) {
            console.error(err);
            setError('Failed to generate a scenario. Please try again.');
        } finally {
            setIsLoadingScenario(false);
        }
    };

    const handleGetFeedback = async () => {
        if (!userResponse.trim()) {
            setError('Please describe your approach before getting feedback.');
            return;
        }
        setIsLoadingFeedback(true);
        setError(null);
        setFeedback(null);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const prompt = `A user is simulating a day as a ${selectedCareer}.
            
            Here is the scenario they were given:
            "${scenario}"
            
            Here is their proposed solution:
            "${userResponse}"
            
            Analyze their response and provide constructive feedback. Evaluate their problem-solving approach, communication, and alignment with the role's typical mindset. Structure the feedback clearly with markdown using a "### Strengths" section and a "### Areas for Improvement" section.`;
            
            const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt });
            setFeedback(response.text);
        } catch (err) {
            console.error(err);
            setError('Failed to generate feedback. Please try again.');
        } finally {
            setIsLoadingFeedback(false);
        }
    };

    const renderContent = () => {
        if (isLoadingScenario) {
            return (
                <div className="text-center py-12">
                    <LoadingSpinnerIcon className="h-8 w-8 text-[#FF8C00] mx-auto" />
                    <p className="mt-4 text-gray-400">Generating a scenario for a {selectedCareer}...</p>
                </div>
            );
        }

        if (scenario) {
            return (
                <div className="space-y-6">
                    <div>
                        <h3 className="text-lg font-semibold text-white flex items-center gap-2"><ClipboardDocumentListIcon className="h-6 w-6 text-[#FF8C00]" /> Your Scenario: {selectedCareer}</h3>
                        <p className="mt-2 text-gray-300 bg-gray-900/50 p-4 rounded-lg border border-gray-700">{scenario}</p>
                    </div>
                    <div>
                         <label htmlFor="user-response" className="block text-sm font-medium text-gray-300 mb-2">How would you handle this?</label>
                         <textarea
                            id="user-response"
                            value={userResponse}
                            onChange={(e) => setUserResponse(e.target.value)}
                            rows={5}
                            className="w-full bg-gray-800 border border-gray-700 rounded-md p-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF8C00] transition"
                            placeholder="Describe your step-by-step approach..."
                        />
                    </div>
                    <div className="text-center">
                        <button onClick={handleGetFeedback} disabled={isLoadingFeedback || !userResponse.trim()} className="glowing-button bg-[#FF8C00] text-black font-bold px-6 py-3 rounded-md inline-flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed">
                            {isLoadingFeedback ? <><LoadingSpinnerIcon className="h-5 w-5 mr-2" /> Analyzing...</> : 'Get AI Feedback'}
                        </button>
                    </div>

                    {isLoadingFeedback && (
                        <div className="text-center py-6">
                            <LoadingSpinnerIcon className="h-6 w-6 text-[#FF8C00] mx-auto" />
                            <p className="mt-2 text-gray-400">Analyzing your response...</p>
                        </div>
                    )}

                    {feedback && (
                        <div className="pt-6 border-t border-gray-700">
                             <h3 className="text-lg font-semibold text-white flex items-center gap-2"><LightBulbIcon className="h-6 w-6 text-[#FF8C00]" /> AI Feedback</h3>
                             <div className="mt-2 text-gray-300 bg-gray-900/50 p-4 rounded-lg border border-gray-700 prose prose-invert prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: feedback.replace(/### (.*)/g, '<strong class="text-white font-bold block mt-2 mb-1">$1</strong>') }}></div>
                        </div>
                    )}
                </div>
            );
        }

        return (
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {CAREER_OPTIONS.map(career => (
                    <button
                        key={career}
                        onClick={() => handleStartSimulation(career)}
                        className="bg-gray-800 p-6 rounded-lg text-center hover:bg-[#FF8C00] hover:text-black transition-all duration-300 transform hover:scale-105 group"
                    >
                        <PlayCircleIcon className="h-10 w-10 mx-auto text-gray-400 group-hover:text-black" />
                        <p className="mt-3 font-semibold text-white group-hover:text-black">{career}</p>
                    </button>
                ))}
            </div>
        );
    };


    return (
        <AnimatedSection className="py-16 md:py-24 bg-gray-900/50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">Launch a Career Simulation</h2>
                    <p className="mt-4 text-gray-400">
                        Choose a role to receive a typical daily challenge, then get feedback on your solution.
                    </p>
                </div>

                <div className="mt-12 bg-gray-900 border border-gray-800 rounded-2xl p-6 md:p-8 shadow-2xl shadow-black/30">
                     {error && <p className="text-center text-red-400 mb-4">{error}</p>}
                    {renderContent()}
                </div>
            </div>
        </AnimatedSection>
    );
};

export default AiCareerSimulatorInteractive;
