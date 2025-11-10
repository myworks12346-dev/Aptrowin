
import React, { useEffect, useRef } from 'react';
import { UserGroupIcon, SparklesIcon, RocketLaunchIcon, GlobeAltIcon } from './icons';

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

const AboutPage: React.FC = () => {
    const values = [
        {
            icon: <UserGroupIcon className="h-10 w-10 text-[#FF8C00]" />,
            title: 'Student-Centric',
            description: 'Our users are at the heart of everything we build. We are committed to creating tools that genuinely help students succeed.'
        },
        {
            icon: <SparklesIcon className="h-10 w-10 text-[#FF8C00]" />,
            title: 'Innovation',
            description: 'We leverage cutting-edge AI and data-driven insights to create tools that make a real difference in career discovery.'
        },
        {
            icon: <RocketLaunchIcon className="h-10 w-10 text-[#FF8C00]" />,
            title: 'Empowerment',
            description: 'We provide the knowledge and confidence for individuals to take control of their future and make informed decisions.'
        },
        {
            icon: <GlobeAltIcon className="h-10 w-10 text-[#FF8C00]" />,
            title: 'Accessibility',
            description: 'Making high-quality career guidance available to everyone, everywhere, regardless of their background or location.'
        }
    ];

    const team = [
        { name: 'Naresh', title: 'Founder' },
        { name: 'Charan', title: 'Founder' },
        { name: 'Samyajith', title: 'Founder' },
    ];

    return (
        <div className="bg-black text-white">
            {/* Hero Section */}
            <AnimatedSection className="pt-24 pb-16 md:pt-32 md:pb-24 text-center">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-base font-semibold text-[#FF8C00] uppercase tracking-wider">About Aptrowin</p>
                    <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white">
                        To Empower Every Student to Build a Career They Love.
                    </h1>
                    <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-gray-300">
                        We believe that with the right guidance and tools, anyone can turn their passion into a profession. Aptrowin was built to be that guide.
                    </p>
                </div>
            </AnimatedSection>

            {/* Story Section */}
            <AnimatedSection className="py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
                        <div className="relative h-64 sm:h-80 lg:h-[500px] overflow-hidden rounded-2xl shadow-2xl shadow-[#FF8C00]/20">
                            <img className="absolute inset-0 w-full h-full object-cover" src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" alt="Aptrowin team working together" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent"></div>
                        </div>
                        <div className="mt-12 lg:mt-0">
                            <h2 className="text-3xl font-bold text-white">Our Story: From Confusion to Clarity</h2>
                            <p className="mt-4 text-gray-300">
                                Aptrowin was born from a simple but powerful observation: too many students graduate with talent and ambition but no clear direction. The traditional "one-size-fits-all" approach to career counseling is broken in a world of rapidly evolving industries.
                            </p>
                            <p className="mt-4 text-gray-300">
                                We saw an opportunity to change that. By harnessing the power of artificial intelligence, we set out to create a deeply personalized experience—a platform that doesn’t just give advice, but understands each user's unique skills, interests, and aspirations. Our mission is to replace career anxiety with confident, informed decision-making.
                            </p>
                        </div>
                    </div>
                </div>
            </AnimatedSection>

            {/* Values Section */}
            <AnimatedSection className="py-16 md:py-24 bg-gray-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-white">What Drives Us</h2>
                    <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Our values are the foundation of our product and our culture.</p>
                    <div className="mt-16 grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                        {values.map(value => (
                            <div key={value.title} className="bg-gray-900 p-8 rounded-2xl border border-gray-800 hover:border-[#FF8C00] transition-colors duration-300">
                                <div className="flex justify-center">{value.icon}</div>
                                <h3 className="mt-6 text-xl font-bold">{value.title}</h3>
                                <p className="mt-2 text-gray-400">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </AnimatedSection>

            {/* Team Section */}
            <AnimatedSection className="py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-white">The Team Behind Aptrowin</h2>
                    <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
                        We are a passionate team of educators, engineers, and designers dedicated to reshaping career guidance.
                    </p>
                    <div className="mt-16 grid gap-10 sm:grid-cols-1 md:grid-cols-3">
                        {team.map(member => (
                            <div key={member.name} className="bg-gray-900 p-10 rounded-2xl border border-gray-800 hover:border-[#FF8C00] transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#FF8C00]/20 text-center">
                                <h3 className="text-2xl font-bold text-white">{member.name}</h3>
                                <p className="mt-2 text-[#FF8C00] font-semibold tracking-wider uppercase text-sm">{member.title}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </AnimatedSection>
            
            {/* Final CTA */}
            <AnimatedSection className="bg-gray-900/50 py-20 sm:py-28">
                <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Join Our Mission</h2>
                    <p className="mt-4 text-lg leading-6 text-gray-300">
                        Ready to be part of the future of career education? Join our waitlist to get early access to the Aptrowin platform.
                    </p>
                    <button className="mt-8 w-full inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-black bg-[#FF8C00] glowing-button sm:w-auto">
                        Join the Waitlist
                    </button>
                </div>
            </AnimatedSection>
        </div>
    );
};

export default AboutPage;