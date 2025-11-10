
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { SparklesIcon, PaperAirplaneIcon } from './icons';

interface Message {
    sender: 'user' | 'ai';
    text: string;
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

const AiSkillTeacherInteractive: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([
        { sender: 'ai', text: "Hello! I'm your AI Skill Teacher. What would you like to learn about today? Just type in a topic, and we can get started!" }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const chatEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSendMessage = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { sender: 'user', text: input.trim() };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);
        setError(null);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: input.trim(),
                config: {
                    systemInstruction: "You are an expert AI Skill Teacher from Aptrowin. Your goal is to teach users new skills through personalized, interactive, and adaptive learning experiences. Break down complex topics into simple, understandable parts. Use examples, analogies, and practice questions to help users learn effectively. Use markdown for code blocks, lists, and emphasis.",
                },
            });

            const aiMessage: Message = { sender: 'ai', text: response.text };
            setMessages(prev => [...prev, aiMessage]);

        } catch (err) {
            console.error(err);
            const errorMessage: Message = { sender: 'ai', text: "I'm sorry, I encountered a problem while preparing your lesson. Please try asking again." };
            setMessages(prev => [...prev, errorMessage]);
            setError('An error occurred. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <AnimatedSection className="py-16 md:py-24 bg-gray-900/50">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold text-white">Start Your Lesson</h2>
                    <p className="mt-4 text-gray-400">
                        Ask me anything, from programming concepts to historical events.
                    </p>
                </div>
                
                <div className="bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl shadow-black/30 overflow-hidden flex flex-col h-[500px] md:h-[600px]">
                    <div className="flex-1 p-6 space-y-4 overflow-y-auto">
                        {messages.map((msg, index) => (
                             <div key={index} className={`flex items-end gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                {msg.sender === 'ai' && (
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
                                        <SparklesIcon className="w-5 h-5 text-[#FF8C00]" />
                                    </div>
                                )}
                                <div className={`max-w-md lg:max-w-lg px-4 py-3 rounded-2xl ${msg.sender === 'user' ? 'bg-[#FF8C00] text-black' : 'bg-gray-800 text-gray-200'}`}>
                                    <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                                </div>
                            </div>
                        ))}
                         {isLoading && (
                             <div className="flex items-end gap-3 justify-start">
                                 <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
                                     <SparklesIcon className="w-5 h-5 text-[#FF8C00]" />
                                 </div>
                                 <div className="max-w-md lg:max-w-lg px-4 py-3 rounded-2xl bg-gray-800 text-gray-200">
                                     <div className="flex items-center space-x-2">
                                         <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                                         <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                                         <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                                     </div>
                                 </div>
                             </div>
                        )}
                        <div ref={chatEndRef} />
                    </div>
                    <div className="p-4 bg-gray-900 border-t border-gray-800">
                        <div className="flex items-center bg-gray-800 rounded-lg">
                             <textarea
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={handleKeyPress}
                                rows={1}
                                className="w-full flex-1 bg-transparent text-gray-300 placeholder-gray-500 focus:outline-none resize-none p-3"
                                placeholder="e.g., Explain how React hooks work..."
                                aria-label="Chat input"
                            />
                            <button onClick={handleSendMessage} disabled={isLoading || !input.trim()} className="p-3 text-[#FF8C00] hover:bg-gray-700 disabled:text-gray-600 disabled:hover:bg-transparent transition-colors">
                                <PaperAirplaneIcon className="h-5 w-5" />
                            </button>
                        </div>
                        {error && <p className="text-xs text-red-400 mt-2 text-center">{error}</p>}
                    </div>
                </div>
            </div>
        </AnimatedSection>
    );
};

export default AiSkillTeacherInteractive;
