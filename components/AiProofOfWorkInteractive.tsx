
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { SparklesIcon, LoadingSpinnerIcon, DocumentCheckIcon, CheckCircleIcon, TagIcon, ClipboardDocumentIcon } from './icons';

interface ProofOfWork {
    title: string;
    summary: string;
    achievements: string[];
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

const AiProofOfWorkInteractive: React.FC = () => {
    const [projectDescription, setProjectDescription] = useState('');
    const [skillsUsed, setSkillsUsed] = useState('');
    const [proofOfWork, setProofOfWork] = useState<ProofOfWork | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [copySuccess, setCopySuccess] = useState('');

    const handleGenerateProof = async () => {
        if (!projectDescription.trim() || !skillsUsed.trim()) {
            setError('Please describe your project and the skills you used.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setProofOfWork(null);
        setCopySuccess('');

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const prompt = `Act as a professional career coach. A user has provided a description of a project they worked on and a list of skills they used. Your task is to transform this into a polished "Proof of Work" entry for a resume or portfolio.
            
            User's Project Description:
            "${projectDescription}"
            
            User's Skills:
            "${skillsUsed}"
            
            Generate a response that includes a professional title for the project, a concise summary, a bulleted list of 3-4 key achievements, and a curated list of the most relevant skills demonstrated.`;
            
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: {
                    responseMimeType: 'application/json',
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            title: { type: Type.STRING, description: "A professional title for the project." },
                            summary: { type: Type.STRING, description: "A 1-2 sentence summary of the project." },
                            achievements: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of key accomplishments." },
                            skills: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of skills demonstrated." },
                        },
                        required: ['title', 'summary', 'achievements', 'skills'],
                    },
                },
            });

            const jsonResponse = JSON.parse(response.text);
            setProofOfWork(jsonResponse);

        } catch (err) {
            console.error(err);
            setError('An error occurred while generating your proof of work. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleCopyToClipboard = () => {
        if (!proofOfWork) return;

        const textToCopy = `
**${proofOfWork.title}**

*${proofOfWork.summary}*

**Key Achievements:**
${proofOfWork.achievements.map(a => `- ${a}`).join('\n')}

**Skills Demonstrated:** ${proofOfWork.skills.join(', ')}
        `.trim();
        
        navigator.clipboard.writeText(textToCopy).then(() => {
            setCopySuccess('Copied to clipboard!');
            setTimeout(() => setCopySuccess(''), 2000);
        }, (err) => {
            console.error('Could not copy text: ', err);
            setCopySuccess('Failed to copy.');
        });
    };

    return (
        <AnimatedSection className="py-16 md:py-24 bg-gray-900/50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">Generate Your Proof of Work</h2>
                    <p className="mt-4 text-gray-400">
                        Describe a project, and let our AI craft a professional summary to showcase your skills.
                    </p>
                </div>

                <div className="mt-10 max-w-2xl mx-auto bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg space-y-6">
                    <div>
                        <label htmlFor="project-desc" className="block text-sm font-medium text-gray-300 mb-2">Project Description</label>
                        <textarea
                            id="project-desc"
                            value={projectDescription}
                            onChange={(e) => setProjectDescription(e.target.value)}
                            rows={5}
                            className="w-full bg-gray-800 border border-gray-700 rounded-md p-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF8C00] transition"
                            placeholder="e.g., I built a personal blog using Next.js to share my thoughts on web development. It features dynamic routing, markdown rendering, and a dark mode toggle."
                        />
                    </div>
                    <div>
                        <label htmlFor="skills-used" className="block text-sm font-medium text-gray-300 mb-2">Skills Used</label>
                        <textarea
                            id="skills-used"
                            value={skillsUsed}
                            onChange={(e) => setSkillsUsed(e.target.value)}
                            rows={2}
                            className="w-full bg-gray-800 border border-gray-700 rounded-md p-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF8C00] transition"
                            placeholder="e.g., React, Next.js, Tailwind CSS, TypeScript, Vercel"
                        />
                    </div>
                    <div className="text-center">
                        <button
                            onClick={handleGenerateProof}
                            disabled={isLoading}
                            className="glowing-button bg-[#FF8C00] text-black font-bold px-8 py-3 rounded-md text-lg w-full sm:w-auto inline-flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? <><LoadingSpinnerIcon className="h-5 w-5 mr-2" /> Generating...</> : <><SparklesIcon className="h-5 w-5 mr-2" /> Create My Proof</>}
                        </button>
                    </div>
                </div>

                <div className="mt-12">
                    {error && <p className="text-center text-red-400">{error}</p>}
                    
                    {proofOfWork && (
                        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 relative">
                             <div className="absolute top-4 right-4">
                                <button onClick={handleCopyToClipboard} className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-sm bg-gray-800 px-3 py-1.5 rounded-md">
                                    <ClipboardDocumentIcon className="h-4 w-4" />
                                    {copySuccess ? copySuccess : 'Copy'}
                                </button>
                            </div>

                            <h3 className="text-xl font-bold text-white flex items-center gap-3">
                                <DocumentCheckIcon className="h-6 w-6 text-[#FF8C00]" />
                                {proofOfWork.title}
                            </h3>
                            <p className="mt-3 text-gray-300 italic">{proofOfWork.summary}</p>
                            
                            <div className="mt-5">
                                <h4 className="font-semibold text-gray-200">Key Achievements:</h4>
                                <ul className="mt-2 space-y-2">
                                    {proofOfWork.achievements.map((item, index) => (
                                        <li key={index} className="flex items-start">
                                            <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                            <span className="text-gray-400">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            
                            <div className="mt-5">
                                <h4 className="font-semibold text-gray-200">Skills Demonstrated:</h4>
                                <div className="mt-2 flex flex-wrap gap-2">
                                    {proofOfWork.skills.map((skill, index) => (
                                        <span key={index} className="bg-gray-800 text-[#FF8C00] text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1.5">
                                            <TagIcon className="h-3 w-3" />
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AnimatedSection>
    );
};

export default AiProofOfWorkInteractive;
