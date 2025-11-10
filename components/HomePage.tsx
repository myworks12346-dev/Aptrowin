
import React, { useEffect, useRef, useState } from 'react';
import { Page } from '../types';
import { FEATURE_PAGES } from '../constants';
import { ArrowRightIcon, AcademicCapIcon, UserGroupIcon, BuildingOfficeIcon, SparklesIcon, QuoteIcon, CheckCircleIcon } from './icons';

// AnimatedSection for fade-in-up effect on scroll
const AnimatedSection: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({ children, className = '', delay = 0 }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = React.useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    if (ref.current) {
                        observer.unobserve(ref.current);
                    }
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
        <div ref={ref} className={`${className} transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${delay}ms` }}>
            {children}
        </div>
    );
};


interface HomePageProps {
    navigateTo: (page: Page) => void;
}

const HomePage: React.FC<HomePageProps> = ({ navigateTo }) => {
    const features = Object.values(FEATURE_PAGES).slice(0, 6);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let particles: Particle[] = [];

        const setCanvasSize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };
        
        class Particle {
            x: number;
            y: number;
            radius: number;
            color: string;
            vx: number;
            vy: number;

            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.radius = Math.random() * 1.5 + 0.5;
                this.color = `rgba(255, 140, 0, ${Math.random() * 0.5 + 0.3})`;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
            }

            draw() {
                if(!ctx) return;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }
        }

        const connect = () => {
             if(!ctx) return;
            for (let i = 0; i < particles.length; i++) {
                for (let j = i; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 100) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(255, 140, 0, ${1 - distance / 100})`;
                        ctx.lineWidth = 0.2;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                        ctx.closePath();
                    }
                }
            }
        };

        const init = () => {
            particles = [];
            const numberOfParticles = (canvas.width * canvas.height) / 9000;
            for (let i = 0; i < numberOfParticles; i++) {
                particles.push(new Particle());
            }
        };

        const animate = () => {
            if(!ctx) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            connect();
            animationFrameId = requestAnimationFrame(animate);
        };

        const handleResize = () => {
            setCanvasSize();
            init();
        };

        setCanvasSize();
        init();
        animate();

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    const audience = [
        {
            icon: <AcademicCapIcon className="h-12 w-12 text-[#FF8C00]" />,
            title: 'Students & Graduates',
            description: 'Navigate the transition from education to employment with clarity and confidence.'
        },
        {
            icon: <UserGroupIcon className="h-12 w-12 text-[#FF8C00]" />,
            title: 'Career Changers',
            description: 'Explore new fields and leverage your existing skills to make a successful pivot.'
        },
        {
            icon: <BuildingOfficeIcon className="h-12 w-12 text-[#FF8C00]" />,
            title: 'Professionals',
            description: 'Identify opportunities for growth, upskilling, and advancement in your current career.'
        }
    ];

    const testimonials = [
        {
            quote: "Aptrowin's AI Mentor was a game-changer. It helped me identify my core strengths and connected me with a career path I'm genuinely passionate about.",
            author: 'Jessica M.',
            title: 'Recent Graduate'
        },
        {
            quote: "The AI Roadmapper gave me a clear, actionable plan to transition into a tech role. I felt supported and guided every step of the way.",
            author: 'David L.',
            title: 'Career Changer'
        },
        {
            quote: "As a professional looking to upskill, the AI Skill Teacher provided personalized learning that fit my busy schedule. Highly recommended!",
            author: 'Sarah K.',
            title: 'Marketing Manager'
        }
    ];

    return (
        <div className="bg-black text-white overflow-x-hidden">
            {/* Hero Section */}
            <div className="relative pt-24 pb-20 md:pt-40 md:pb-32 text-center overflow-hidden">
                 <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full z-0"></canvas>

                <div className="relative z-10">
                    <AnimatedSection>
                        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white">
                                Discover Your Passion. <br />
                                <span className="text-[#FF8C00]">Build Your Dream Career.</span>
                            </h1>
                            <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-300">
                                Aptrowin is your personal AI-powered guide, helping you navigate the complexities of the modern job market to find a career you'll love.
                            </p>
                            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                                <button className="w-full sm:w-auto glowing-button animate-pulse-glow bg-[#FF8C00] text-black font-bold px-6 py-3 sm:px-8 sm:py-4 rounded-md text-base sm:text-lg">
                                    Join Waitlist
                                </button>
                                <button onClick={() => navigateTo(Page.OnlineCourse)} className="w-full sm:w-auto bg-gray-800 text-white font-bold px-6 py-3 sm:px-8 sm:py-4 rounded-md text-base sm:text-lg hover:bg-gray-700 transition-colors">
                                    Explore Features
                                </button>
                            </div>
                        </div>
                    </AnimatedSection>

                    <AnimatedSection className="mt-24 max-w-4xl mx-auto px-4" delay={200}>
                        <div className="bg-gray-900/40 border border-gray-800 rounded-2xl shadow-2xl shadow-[#FF8C00]/10 p-6 backdrop-blur-md">
                            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                                <div className="text-left">
                                    <h3 className="font-bold text-white text-lg">Your Personalized Dashboard</h3>
                                    <p className="text-gray-400 mt-1">A glimpse into your AI-powered career journey.</p>
                                </div>
                                <div className="w-full md:w-auto grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                                    <div className="bg-gray-800/50 p-4 rounded-lg">
                                        <p className="text-sm text-gray-400">Next Step</p>
                                        <p className="font-semibold text-white">Career Roadmap</p>
                                    </div>
                                    <div className="bg-gray-800/50 p-4 rounded-lg">
                                         <p className="text-sm text-gray-400">Key Insight</p>
                                        <p className="font-semibold text-white">Skill Analysis</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </div>

            {/* Who is it for? Section */}
            <AnimatedSection className="py-20 sm:py-28 bg-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl md:text-4xl font-bold">Your Career Journey, Reimagined</h2>
                        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
                            Whether you're just starting out, seeking a change, or aiming higher, Aptrowin is designed for you.
                        </p>
                    </div>
                     <div className="mt-16 grid gap-10 md:grid-cols-3">
                        {audience.map((item, index) => (
                            <div key={index} className="bg-gray-900/50 p-8 rounded-2xl text-center border border-gray-800 hover:border-[#FF8C00] hover:scale-105 transition-all duration-300">
                                <div className="flex justify-center">{item.icon}</div>
                                <h3 className="mt-6 text-xl font-bold">{item.title}</h3>
                                <p className="mt-2 text-gray-400">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </AnimatedSection>
            
            {/* Features Section */}
            <AnimatedSection className="py-20 sm:py-28 bg-gray-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl md:text-4xl font-bold">A Solution for Every Step</h2>
                        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
                            Our suite of AI-powered tools provides comprehensive support for your entire career journey.
                        </p>
                    </div>
                    <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {features.map((feature) => (
                            <div key={feature.id} className="bg-gray-900 p-6 rounded-2xl border border-gray-800 transition-all duration-300 hover:shadow-lg hover:shadow-[#FF8C00]/20 hover:-translate-y-2">
                                <SparklesIcon className="h-8 w-8 text-[#FF8C00]" />
                                <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                                <p className="mt-2 text-sm text-gray-400 h-10">{feature.description.split('.')[0] + '.'}</p>
                                <button onClick={() => navigateTo(feature.id)} className="mt-4 text-sm font-semibold text-[#FF8C00] hover:text-white flex items-center group">
                                    Learn More <ArrowRightIcon className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </AnimatedSection>
            
            {/* Testimonials Section */}
            <AnimatedSection className="py-20 sm:py-28 bg-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl md:text-4xl font-bold">Trusted by Ambitious Individuals</h2>
                         <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
                           See how Aptrowin is making a difference in people's careers.
                        </p>
                    </div>
                    <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800">
                                <QuoteIcon className="h-8 w-8 text-gray-600" />
                                <blockquote className="mt-6 text-gray-300">
                                    <p>“{testimonial.quote}”</p>
                                </blockquote>
                                <footer className="mt-6">
                                    <p className="font-semibold text-white">{testimonial.author}</p>
                                    <p className="text-gray-400">{testimonial.title}</p>
                                </footer>
                            </div>
                        ))}
                    </div>
                </div>
            </AnimatedSection>
            
            {/* Final CTA Section */}
            <AnimatedSection className="py-20 sm:py-28">
                <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                     <div className="relative inline-block">
                        <SparklesIcon className="absolute -top-4 -left-4 h-8 w-8 text-[#FF8C00]/70" />
                        <SparklesIcon className="absolute -bottom-4 -right-4 h-8 w-8 text-[#FF8C00]/70" />
                        <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                           Ready to Build Your Future?
                        </h2>
                    </div>
                    <p className="mt-6 text-lg sm:text-xl text-gray-300">
                        Don't leave your career to chance. Join the waitlist and be the first to experience the future of career discovery with Aptrowin.
                    </p>
                    <div className="mt-10">
                        <button className="glowing-button bg-[#FF8C00] text-black font-bold px-6 py-3 sm:px-8 sm:py-4 rounded-md text-base sm:text-lg w-full sm:w-auto">
                           Join the Early Access Waitlist
                        </button>
                    </div>
                </div>
            </AnimatedSection>
        </div>
    );
};

export default HomePage;
