

import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { SparklesIcon, LoadingSpinnerIcon, BookOpenIcon, TagIcon } from './icons';

interface CourseModule {
    title: string;
    description: string;
    skills: string[];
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

const OnlineCourseInteractive: React.FC = () => {
    const [interests, setInterests] = useState('');
    const [modules, setModules] = useState<CourseModule[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGeneratePath = async () => {
        if (!interests.trim()) {
            setError('Please describe your interests to generate a learning path.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setModules([]);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: `Based on the user's interests described below, suggest 3 introductory course modules to help them explore their passion. For each module, provide a title, a short description, and a list of 3-5 key skills they will learn.\n\nUser Interests: "${interests}"`,
                config: {
                    responseMimeType: 'application/json',
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            modules: {
                                type: Type.ARRAY,
                                items: {
                                    type: Type.OBJECT,
                                    properties: {
                                        title: { type: Type.STRING, description: "The title of the course module." },
                                        description: { type: Type.STRING, description: "A brief, one-sentence description of the module." },
                                        skills: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of key skills learned in the module." },
                                    },
                                    required: ['title', 'description', 'skills'],
                                },
                            },
                        },
                        required: ['modules'],
                    },
                },
            });

            const jsonResponse = JSON.parse(response.text);
            setModules(jsonResponse.modules || []);

        } catch (err) {
            console.error(err);
            setError('An error occurred while generating your learning path. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AnimatedSection className="py-16 md:py-24 bg-gray-900/50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">Discover Your Personalized Learning Path</h2>
                    <p className="mt-4 text-gray-400">
                        Tell us what you're passionate about, and our AI will craft a set of introductory courses to get you started.
                    </p>
                </div>

                <div className="mt-10 max-w-2xl mx-auto">
                    <div className="bg-gray-900 border border-gray-700 rounded-lg p-2 focus-within:border-[#FF8C00] transition-colors">
                        <textarea
                            value={interests}
                            onChange={(e) => setInterests(e.target.value)}
                            rows={4}
                            className="w-full bg-transparent text-gray-300 placeholder-gray-500 focus:outline-none resize-none p-2"
                            placeholder="e.g., I love visual design and storytelling, I'm good at problem-solving, and I'm curious about how websites are built..."
                            aria-label="Your interests and hobbies"
                        />
                    </div>
                    <div className="mt-6 text-center">
                        <button
                            onClick={handleGeneratePath}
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
                                    Generate My Path
                                </>
                            )}
                        </button>
                    </div>
                </div>

                <div className="mt-12">
                    {error && <p className="text-center text-red-400">{error}</p>}

                    {modules.length > 0 && (
                        <div className="space-y-8">
                            <h3 className="text-2xl font-bold text-center text-white">Your Recommended First Steps</h3>
                            {modules.map((module, index) => (
                                <div key={index} className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-[#FF8C00] transition-all duration-300 shadow-lg shadow-black/20">
                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0 bg-gray-800 p-3 rounded-full">
                                            <BookOpenIcon className="h-6 w-6 text-[#FF8C00]" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="text-xl font-bold text-white">{module.title}</h4>
                                            <p className="text-sm text-gray-400 mt-1">{module.description}</p>
                                        </div>
                                    </div>
                                    <div className="mt-5 pl-14">
                                        <h5 className="font-semibold text-gray-300 text-sm mb-3">Key Skills You'll Learn:</h5>
                                        <div className="flex flex-wrap gap-2">
                                            {module.skills.map((skill, i) => (
                                                <span key={i} className="bg-gray-800 text-[#FF8C00] text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1.5">
                                                    <TagIcon className="h-3 w-3" />
                                                    {skill}
                                                </span>
                                            ))}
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

export default OnlineCourseInteractive;
