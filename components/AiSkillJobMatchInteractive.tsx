
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { BriefcaseIcon, CheckCircleIcon, LoadingSpinnerIcon, SparklesIcon } from './icons';

interface JobMatch {
    role: string;
    reasoning: string;
    responsibilities: string[];
    requiredSkills: string[];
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
            {
                rootMargin: '0px',
                threshold: 0.1
            }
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


const AiSkillJobMatchInteractive: React.FC = () => {
    const [skills, setSkills] = useState('');
    const [jobMatches, setJobMatches] = useState<JobMatch[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFindMatch = async () => {
        if (!skills.trim()) {
            setError('Please enter your skills and experience.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setJobMatches([]);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: `Analyze the following skills and experience and suggest 3 suitable job roles. For each role, provide a brief reasoning, 3 key responsibilities, and a list of the most relevant skills.\n\nUser Input: "${skills}"`,
                config: {
                    responseMimeType: 'application/json',
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            jobs: {
                                type: Type.ARRAY,
                                items: {
                                    type: Type.OBJECT,
                                    properties: {
                                        role: { type: Type.STRING },
                                        reasoning: { type: Type.STRING },
                                        responsibilities: { type: Type.ARRAY, items: { type: Type.STRING } },
                                        requiredSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                                    },
                                    required: ['role', 'reasoning', 'responsibilities', 'requiredSkills'],
                                },
                            },
                        },
                        required: ['jobs'],
                    },
                },
            });

            const jsonResponse = JSON.parse(response.text);
            setJobMatches(jsonResponse.jobs || []);

        } catch (err) {
            console.error(err);
            setError('An error occurred while fetching job matches. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AnimatedSection className="py-16 md:py-24 bg-gray-900/50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">Get Your Instant Job Matches</h2>
                    <p className="mt-4 text-gray-400">
                        Describe your skills, experience, or even a past project, and let our AI find the perfect roles for you.
                    </p>
                </div>

                <div className="mt-10 max-w-2xl mx-auto">
                    <div className="bg-gray-900 border border-gray-700 rounded-lg p-2 focus-within:border-[#FF8C00] transition-colors">
                        <textarea
                            value={skills}
                            onChange={(e) => setSkills(e.target.value)}
                            rows={5}
                            className="w-full bg-transparent text-gray-300 placeholder-gray-500 focus:outline-none resize-none p-2"
                            placeholder="e.g., Proficient in React, TypeScript, and Node.js with 5 years of experience building scalable web applications. Led a team to launch a new e-commerce platform..."
                            aria-label="Your skills and experience"
                        />
                    </div>
                    <div className="mt-6 text-center">
                        <button
                            onClick={handleFindMatch}
                            disabled={isLoading}
                            className="glowing-button bg-[#FF8C00] text-black font-bold px-8 py-3 rounded-md text-lg w-full sm:w-auto inline-flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <>
                                    <LoadingSpinnerIcon className="h-5 w-5 mr-2" />
                                    Analyzing...
                                </>
                            ) : (
                                <>
                                    <SparklesIcon className="h-5 w-5 mr-2" />
                                    Find My Match
                                </>
                            )}
                        </button>
                    </div>
                </div>

                <div className="mt-12">
                    {error && <p className="text-center text-red-400">{error}</p>}

                    {jobMatches.length > 0 && (
                        <div className="space-y-8">
                            <h3 className="text-2xl font-bold text-center text-white">Top Matches For You</h3>
                            {jobMatches.map((job, index) => (
                                <div key={index} className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-[#FF8C00] transition-all duration-300 shadow-lg shadow-black/20">
                                    <div className="flex items-center gap-4">
                                        <div className="flex-shrink-0 bg-gray-800 p-3 rounded-full">
                                            <BriefcaseIcon className="h-6 w-6 text-[#FF8C00]" />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-white">{job.role}</h4>
                                            <p className="text-sm text-gray-400 mt-1">{job.reasoning}</p>
                                        </div>
                                    </div>
                                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <h5 className="font-semibold text-gray-300 mb-3">Key Responsibilities</h5>
                                            <ul className="space-y-2">
                                                {job.responsibilities.map((resp, i) => (
                                                    <li key={i} className="flex items-start">
                                                        <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                                        <span className="text-gray-400 text-sm">{resp}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div>
                                            <h5 className="font-semibold text-gray-300 mb-3">Relevant Skills</h5>
                                            <div className="flex flex-wrap gap-2">
                                                {job.requiredSkills.map((skill, i) => (
                                                    <span key={i} className="bg-gray-800 text-[#FF8C00] text-xs font-medium px-2.5 py-1 rounded-full">
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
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

export default AiSkillJobMatchInteractive;