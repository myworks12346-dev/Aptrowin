
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, LiveSession, LiveServerMessage, Modality, Blob as GenAI_Blob } from '@google/genai';
import { SparklesIcon, PaperAirplaneIcon, MicrophoneIcon, StopCircleIcon, LoadingSpinnerIcon } from './icons';

// --- Audio Helper Functions ---

function encode(bytes: Uint8Array) {
    let binary = '';
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}

function decode(base64: string) {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
}

async function decodeAudioData(
    data: Uint8Array,
    ctx: AudioContext,
    sampleRate: number,
    numChannels: number,
): Promise<AudioBuffer> {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

    for (let channel = 0; channel < numChannels; channel++) {
        const channelData = buffer.getChannelData(channel);
        for (let i = 0; i < frameCount; i++) {
            channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
        }
    }
    return buffer;
}

function createBlob(data: Float32Array): GenAI_Blob {
    const l = data.length;
    const int16 = new Int16Array(l);
    for (let i = 0; i < l; i++) {
        int16[i] = data[i] * 32768;
    }
    return {
        data: encode(new Uint8Array(int16.buffer)),
        mimeType: 'audio/pcm;rate=16000',
    };
}


// --- React Component ---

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


const AiCareerMentorInteractive: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([
        { sender: 'ai', text: "Hello! I'm your AI Career Mentor. Ask me anything about resumes, interviews, career paths, or skill development. You can type or use the microphone to talk." }
    ]);
    const [input, setInput] = useState('');
    const [isTextLoading, setIsTextLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const chatEndRef = useRef<HTMLDivElement>(null);

    // Voice Chat State
    const [isVoiceActive, setIsVoiceActive] = useState(false);
    const [isConnecting, setIsConnecting] = useState(false);
    const [liveTranscription, setLiveTranscription] = useState('');
    const sessionPromiseRef = useRef<Promise<LiveSession> | null>(null);
    const mediaStreamRef = useRef<MediaStream | null>(null);
    const inputAudioContextRef = useRef<AudioContext | null>(null);
    const outputAudioContextRef = useRef<AudioContext | null>(null);
    const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);
    const mediaStreamSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
    const currentInputTranscriptionRef = useRef('');
    const currentOutputTranscriptionRef = useRef('');
    const nextStartTimeRef = useRef(0);
    const sourcesRef = useRef(new Set<AudioBufferSourceNode>());

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages, liveTranscription]);

    const stopVoiceChat = React.useCallback(() => {
        setIsVoiceActive(false);
        setIsConnecting(false);
    
        sessionPromiseRef.current?.then(session => session.close()).catch(() => {});
        sessionPromiseRef.current = null;
    
        mediaStreamRef.current?.getTracks().forEach(track => track.stop());
        mediaStreamRef.current = null;
        
        if (scriptProcessorRef.current) {
            scriptProcessorRef.current.disconnect();
            scriptProcessorRef.current.onaudioprocess = null;
            scriptProcessorRef.current = null;
        }
        if (mediaStreamSourceRef.current) {
            mediaStreamSourceRef.current.disconnect();
            mediaStreamSourceRef.current = null;
        }
    
        if (inputAudioContextRef.current && inputAudioContextRef.current.state !== 'closed') {
            inputAudioContextRef.current.close().catch(console.error);
        }
        inputAudioContextRef.current = null;

        if (outputAudioContextRef.current && outputAudioContextRef.current.state !== 'closed') {
            outputAudioContextRef.current.close().catch(console.error);
        }
        outputAudioContextRef.current = null;
        
        sourcesRef.current.forEach(source => source.stop());
        sourcesRef.current.clear();
        nextStartTimeRef.current = 0;
    }, []);

    const startVoiceChat = async () => {
        setIsConnecting(true);
        setError(null);
        setLiveTranscription('');
        currentInputTranscriptionRef.current = '';
        currentOutputTranscriptionRef.current = '';
        nextStartTimeRef.current = 0;
        sourcesRef.current.clear();
        
        try {
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                throw new Error('Your browser does not support audio recording.');
            }

            mediaStreamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });

            // FIX: Cast window to `any` to access vendor-prefixed `webkitAudioContext` for Safari compatibility.
            inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
            // FIX: Cast window to `any` to access vendor-prefixed `webkitAudioContext` for Safari compatibility.
            outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });

            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

            sessionPromiseRef.current = ai.live.connect({
                model: 'gemini-2.5-flash-native-audio-preview-09-2025',
                callbacks: {
                    onopen: () => {
                        setIsVoiceActive(true);
                        setIsConnecting(false);
                        const source = inputAudioContextRef.current!.createMediaStreamSource(mediaStreamRef.current!);
                        mediaStreamSourceRef.current = source;
                        
                        const scriptProcessor = inputAudioContextRef.current!.createScriptProcessor(4096, 1, 1);
                        scriptProcessorRef.current = scriptProcessor;
                        
                        scriptProcessor.onaudioprocess = (audioProcessingEvent) => {
                            const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
                            const pcmBlob = createBlob(inputData);
                            sessionPromiseRef.current?.then((session) => {
                                session.sendRealtimeInput({ media: pcmBlob });
                            });
                        };
                        source.connect(scriptProcessor);
                        scriptProcessor.connect(inputAudioContextRef.current!.destination);
                    },
                    onmessage: async (message: LiveServerMessage) => {
                        if (message.serverContent?.outputTranscription) {
                            const text = message.serverContent.outputTranscription.text;
                            currentOutputTranscriptionRef.current += text;
                            setLiveTranscription(currentOutputTranscriptionRef.current);
                        } else if (message.serverContent?.inputTranscription) {
                            const text = message.serverContent.inputTranscription.text;
                            currentInputTranscriptionRef.current += text;
                        }

                        if (message.serverContent?.turnComplete) {
                            const fullInput = currentInputTranscriptionRef.current.trim();
                            const fullOutput = currentOutputTranscriptionRef.current.trim();
                            const newMessages: Message[] = [];
                            if (fullInput) {
                                newMessages.push({ sender: 'user', text: fullInput });
                            }
                             if (fullOutput) {
                                newMessages.push({ sender: 'ai', text: fullOutput });
                            }
                            if(newMessages.length > 0) {
                                setMessages(prev => [...prev, ...newMessages]);
                            }
                            currentInputTranscriptionRef.current = '';
                            currentOutputTranscriptionRef.current = '';
                            setLiveTranscription('');
                        }

                        const base64EncodedAudioString = message.serverContent?.modelTurn?.parts[0]?.inlineData.data;
                        if (base64EncodedAudioString && outputAudioContextRef.current) {
                            nextStartTimeRef.current = Math.max(
                                nextStartTimeRef.current,
                                outputAudioContextRef.current.currentTime,
                            );
                            const audioBuffer = await decodeAudioData(
                                decode(base64EncodedAudioString),
                                outputAudioContextRef.current,
                                24000,
                                1,
                            );
                            const source = outputAudioContextRef.current.createBufferSource();
                            source.buffer = audioBuffer;
                            source.connect(outputAudioContextRef.current.destination);
                            source.addEventListener('ended', () => {
                                sourcesRef.current.delete(source);
                            });

                            source.start(nextStartTimeRef.current);
                            nextStartTimeRef.current = nextStartTimeRef.current + audioBuffer.duration;
                            sourcesRef.current.add(source);
                        }
                    },
                    onerror: (e: ErrorEvent) => {
                        console.error('Live session error:', e);
                        setError('A voice connection error occurred. Please try again.');
                        stopVoiceChat();
                    },
                    onclose: () => {
                        stopVoiceChat();
                    },
                },
                config: {
                    responseModalities: [Modality.AUDIO],
                    outputAudioTranscription: {},
                    inputAudioTranscription: {},
                    systemInstruction: "You are a friendly and helpful AI Career Mentor from Aptrowin. Your goal is to provide personalized career advice, resume feedback, and mock interview practice. Be encouraging and supportive.",
                },
            });
            await sessionPromiseRef.current;
        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : 'An unknown error occurred while starting voice chat.');
            setIsConnecting(false);
            setIsVoiceActive(false);
        }
    };
    
    const handleSendTextMessage = async () => {
        if (!input.trim() || isTextLoading) return;

        const userMessage: Message = { sender: 'user', text: input.trim() };
        setMessages(prev => [...prev, userMessage]);
        const currentInput = input.trim();
        setInput('');
        setIsTextLoading(true);
        setError(null);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: currentInput,
                config: {
                    systemInstruction: "You are a friendly and helpful AI Career Mentor from Aptrowin. Your goal is to provide personalized career advice, resume feedback, and mock interview practice. Be encouraging and supportive. Use markdown for formatting.",
                },
            });
            const aiMessage: Message = { sender: 'ai', text: response.text };
            setMessages(prev => [...prev, aiMessage]);
        } catch (err) {
            console.error(err);
            const errorMessage: Message = { sender: 'ai', text: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment." };
            setMessages(prev => [...prev, errorMessage]);
            setError('Failed to get a response from the AI.');
        } finally {
            setIsTextLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendTextMessage();
        }
    };

    return (
        <AnimatedSection className="py-16 md:py-24 bg-gray-900/50">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold text-white">Talk with Your AI Mentor</h2>
                    <p className="mt-4 text-gray-400">
                        Practice interviews, get resume feedback, or ask any career-related question.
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
                         {liveTranscription && (
                            <div className="flex items-end gap-3 justify-start">
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
                                    <SparklesIcon className="w-5 h-5 text-[#FF8C00]" />
                                </div>
                                <div className="max-w-md lg:max-w-lg px-4 py-3 rounded-2xl bg-gray-800 text-gray-400 italic">
                                    <p className="text-sm">{liveTranscription}</p>
                                </div>
                            </div>
                        )}
                        {isTextLoading && (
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
                                placeholder={isVoiceActive ? "Listening..." : "Type your question here..."}
                                aria-label="Chat input"
                                disabled={isVoiceActive || isConnecting}
                            />
                            <button onClick={handleSendTextMessage} disabled={isTextLoading || !input.trim() || isVoiceActive} className="p-3 text-[#FF8C00] hover:bg-gray-700 disabled:text-gray-600 disabled:hover:bg-transparent transition-colors">
                                <PaperAirplaneIcon className="h-5 w-5" />
                            </button>
                            {isVoiceActive ? (
                                <button onClick={stopVoiceChat} className="p-3 text-red-500 hover:bg-gray-700 rounded-full transition-colors">
                                    <StopCircleIcon className="h-6 w-6" />
                                </button>
                            ) : (
                                <button onClick={startVoiceChat} disabled={isConnecting} className="p-3 text-[#FF8C00] hover:bg-gray-700 rounded-full transition-colors disabled:text-gray-600">
                                    {isConnecting ? <LoadingSpinnerIcon className="h-6 w-6" /> : <MicrophoneIcon className="h-6 w-6" />}
                                </button>
                            )}
                        </div>
                        {error && <p className="text-xs text-red-400 mt-2 text-center">{error}</p>}
                    </div>
                </div>
            </div>
        </AnimatedSection>
    );
};

export default AiCareerMentorInteractive;
