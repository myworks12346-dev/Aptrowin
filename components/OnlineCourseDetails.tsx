
import React, { useEffect, useRef } from 'react';
import {
    CheckCircleIcon,
    LightBulbIcon,
    BeakerIcon,
    CogIcon,
    RocketLaunchIcon,
    ChartBarIcon,
    BuildingLibraryIcon,
    VideoCameraIcon,
    SparklesIcon,
    PencilSquareIcon,
    ChatBubbleLeftRightIcon,
    TrophyIcon,
    StarIcon
} from './icons';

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

const courses = [
    {
        icon: <BeakerIcon className="h-8 w-8 text-[#FF8C00]" />,
        title: 'How to Find Passion and Hidden Talent',
        imageUrl: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1974&auto=format&fit=crop',
        altText: "A person journaling at a desk, symbolizing self-discovery and finding passion.",
        description: "Learn powerful frameworks like Ikigai, Dharma, and Passion Mapping to uncover what truly drives you. Discover your natural strengths and hidden interests through guided exercises and AI insights.",
        keyTopics: ['Self-discovery frameworks', 'Understanding personality types', 'Identifying flow activities', 'Recognizing natural strengths'],
        cta: 'Start Module →'
    },
    {
        icon: <CogIcon className="h-8 w-8 text-[#FF8C00]" />,
        title: 'How to Turn Passion into Skill',
        imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop',
        altText: "A laptop with code on the screen, representing the process of learning a new technical skill.",
        description: "Passion is just the start — skill turns it into value. This module helps you identify the skills your passion needs and teaches how to start learning them effectively with Aptrowin’s AI Skill Teacher.",
        keyTopics: ['Skill mapping and skill gap analysis', 'Building micro-habits for skill growth', 'AI-guided personalized skill roadmap'],
        cta: 'Begin This Module →'
    },
    {
        icon: <RocketLaunchIcon className="h-8 w-8 text-[#FF8C00]" />,
        title: 'How to Turn Passion into Career',
        imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop',
        altText: "A diverse team collaborating over a project at a table, symbolizing turning skills into a career.",
        description: 'Transform your skill into a sustainable career. Learn how to research industries, build portfolios, and find real-world opportunities that align with your passion.',
        keyTopics: ['Industry and market analysis', 'Freelancing, jobs, and startup paths', 'Building proof of work', 'Showcasing your portfolio'],
        cta: 'Start Learning →'
    },
    {
        icon: <ChartBarIcon className="h-8 w-8 text-[#FF8C00]" />,
        title: 'How to Build Career and Career Planning',
        imageUrl: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?q=80&w=2070&auto=format&fit=crop',
        altText: "A desk with charts and graphs, symbolizing strategic career planning and growth.",
        description: "Learn to plan your career journey strategically. Set short-term and long-term goals, schedule your growth milestones, and stay on track with Aptrowin’s AI Roadmapper and AI Planner.",
        keyTopics: ['Goal setting & career vision', 'Creating a personalized roadmap', 'Overcoming confusion & burnout', 'Staying consistent and adaptive'],
        cta: 'Create My Career Plan →'
    },
    {
        icon: <BuildingLibraryIcon className="h-8 w-8 text-[#FF8C00]" />,
        title: 'Career Choices in Indian Education System',
        imageUrl: 'https://images.unsplash.com/photo-1588623259850-848e3a355648?q=80&w=1935&auto=format&fit=crop',
        altText: "An Indian student studying in a library, representing the Indian education system.",
        description: "Understand how India’s education and career ecosystem actually works — from traditional streams to modern paths like design, tech, and creator economy. Find what fits you best.",
        keyTopics: ['Overview of career streams (Science, Commerce, Arts)', 'Modern careers beyond academics', 'Government vs Private career paths', 'How to choose the right course after 10th/12th'],
        cta: 'Explore Indian Careers →'
    }
];

const features = [
    { icon: <VideoCameraIcon className="h-10 w-10 text-[#FF8C00]" />, title: 'Interactive Video Lessons', description: 'Learn through real-life stories, animations, and examples.' },
    { icon: <SparklesIcon className="h-10 w-10 text-[#FF8C00]" />, title: 'AI Mentor Guidance', description: 'Personalized insights & advice for your journey.' },
    { icon: <PencilSquareIcon className="h-10 w-10 text-[#FF8C00]" />, title: 'Self-Discovery Worksheets', description: 'Step-by-step guided exercises to apply what you learn.' },
    { icon: <ChatBubbleLeftRightIcon className="h-10 w-10 text-[#FF8C00]" />, title: 'Community Access', description: 'Discuss & share with other learners.' },
    { icon: <TrophyIcon className="h-10 w-10 text-[#FF8C00]" />, title: 'Certificate of Completion', description: 'Showcase your learning and growth.' }
];

const testimonials = [
    { quote: "I always thought I had no passion. Aptrowin helped me discover I love teaching and guided me to start my journey.", author: 'Kavya, 18', title: 'College Student' },
    { quote: "Finally, a course that actually makes you think about what you want — not what others tell you.", author: 'Rohit, Class 12', title: 'Student' }
];

const OnlineCourseDetails: React.FC = () => {
    return (
        <>
            {/* About the Course Section */}
            <AnimatedSection className="py-16 md:py-24">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-white flex items-center justify-center gap-3">
                        <LightBulbIcon className="w-8 h-8 text-[#FF8C00]" />
                        Why Take This Course?
                    </h2>
                    <p className="mt-6 text-lg text-gray-300">
                        Most students feel lost because nobody teaches them how to discover what truly excites them.
                        Aptrowin’s “Find Your Passion – From Interest to Career” course gives you structured guidance to explore your talents, build practical skills, and design a career you’ll love.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-gray-400">
                        <span className="flex items-center gap-2"><CheckCircleIcon className="w-5 h-5 text-green-500" /> Step-by-step modules</span>
                        <span className="flex items-center gap-2"><CheckCircleIcon className="w-5 h-5 text-green-500" /> AI-powered self-assessments</span>
                        <span className="flex items-center gap-2"><CheckCircleIcon className="w-5 h-5 text-green-500" /> Practical exercises</span>
                    </div>
                </div>
            </AnimatedSection>

            {/* Courses Grid Section */}
            <AnimatedSection className="py-16 md:py-24 bg-gray-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-white">Courses Included in This Program</h2>
                        <p className="mt-4 text-lg text-gray-400">Start with discovering yourself — end with designing your dream career.</p>
                    </div>
                    <div className="mt-16 space-y-12">
                        {courses.map((course, index) => (
                            <div key={index} className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                                <div className={`relative h-80 rounded-2xl overflow-hidden shadow-lg shadow-[#FF8C00]/10 ${index % 2 === 1 ? 'lg:order-last' : ''}`}>
                                    <img src={course.imageUrl} alt={course.altText} className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent"></div>
                                </div>
                                <div className="text-left">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="bg-gray-800 p-3 rounded-full">{course.icon}</div>
                                        <h3 className="text-2xl font-bold text-white">{course.title}</h3>
                                    </div>
                                    <p className="text-gray-400">{course.description}</p>
                                    <div className="mt-6">
                                        <h4 className="font-semibold text-gray-300 mb-3">Key Topics:</h4>
                                        <ul className="space-y-2">
                                            {course.keyTopics.map(topic => (
                                                <li key={topic} className="flex items-center gap-3 text-sm text-gray-400">
                                                    <CheckCircleIcon className="w-5 h-5 text-[#FF8C00] flex-shrink-0" />
                                                    <span>{topic}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <button className="mt-8 glowing-button bg-[#FF8C00] text-black font-bold px-6 py-2 rounded-md">
                                        {course.cta}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </AnimatedSection>

            {/* Features Section */}
            <AnimatedSection className="py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-white">What You’ll Get in Every Course</h2>
                    </div>
                    <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
                        {features.map(feature => (
                             <div key={feature.title} className="text-center">
                                <div className="flex justify-center items-center h-20">{feature.icon}</div>
                                <h3 className="mt-4 text-lg font-bold">{feature.title}</h3>
                                <p className="mt-1 text-gray-400 text-sm">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </AnimatedSection>

            {/* Testimonials Section */}
            <AnimatedSection className="py-16 md:py-24 bg-gray-900/50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-white">What Our Learners Say</h2>
                    </div>
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                        {testimonials.map(t => (
                            <div key={t.author} className="bg-gray-900 p-8 rounded-2xl border border-gray-800 text-center">
                                <div className="flex justify-center text-yellow-400">
                                    <StarIcon className="w-6 h-6" />
                                </div>
                                <blockquote className="mt-4 text-gray-300 italic">“{t.quote}”</blockquote>
                                <footer className="mt-6">
                                    <p className="font-semibold text-white">{t.author}</p>
                                    <p className="text-sm text-gray-500">{t.title}</p>
                                </footer>
                            </div>
                        ))}
                    </div>
                </div>
            </AnimatedSection>
            
            {/* Final CTA Section */}
            <AnimatedSection className="py-20 sm:py-28">
                <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                       Start Your Journey of Self-Discovery Today
                    </h2>
                    <p className="mt-6 text-xl text-gray-300">
                        Take the first step toward finding what you love and turning it into your life’s work.
                    </p>
                    <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
                        <button className="glowing-button animate-pulse-glow bg-[#FF8C00] text-black font-bold px-8 py-4 rounded-md text-lg w-full sm:w-auto">
                           Start Free Course Now
                        </button>
                         <button className="bg-gray-800 text-white font-bold px-8 py-4 rounded-md text-lg w-full sm:w-auto hover:bg-gray-700 transition-colors">
                            Join Waitlist for Full Access
                        </button>
                    </div>
                </div>
            </AnimatedSection>
        </>
    );
};

export default OnlineCourseDetails;
