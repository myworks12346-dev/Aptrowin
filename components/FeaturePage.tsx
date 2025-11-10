
import React, { useEffect, useRef } from 'react';
import { FeaturePageData } from '../constants';
import { Page } from '../types';
import { CheckCircleIcon } from './icons';
import AiSkillJobMatchInteractive from './AiSkillJobMatchInteractive';
import AiCareerMentorInteractive from './AiCareerMentorInteractive';
import OnlineCourseInteractive from './OnlineCourseInteractive';
import OnlineCourseDetails from './OnlineCourseDetails';
import AiRoadmapperInteractive from './AiRoadmapperInteractive';
import AiSkillTeacherInteractive from './AiSkillTeacherInteractive';
import AiCareerSimulatorInteractive from './AiCareerSimulatorInteractive';
import AiProofOfWorkInteractive from './AiProofOfWorkInteractive';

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

const FeaturePage: React.FC<FeaturePageData> = ({ id, header, description, sections, cta, imageUrl }) => {
    
    const renderInteractiveComponent = () => {
        switch (id) {
            case Page.AiSkillJobMatch:
                return <AiSkillJobMatchInteractive />;
            case Page.AiCareerMentor:
                return <AiCareerMentorInteractive />;
            case Page.OnlineCourse:
                return null;
            case Page.AiRoadmapper:
                return <AiRoadmapperInteractive />;
            case Page.AiSkillTeacher:
                return <AiSkillTeacherInteractive />;
            case Page.AiCareerSimulator:
                return <AiCareerSimulatorInteractive />;
            case Page.AiProofOfWork:
                return <AiProofOfWorkInteractive />;
            default:
                return null;
        }
    };

    const renderDetailsComponent = () => {
        if (id === Page.OnlineCourse) {
            return <OnlineCourseDetails />;
        }
        return null;
    }

    return (
        <div className="bg-black text-white">
            {/* Hero Section */}
            <AnimatedSection className="pt-24 pb-16 md:pt-32 md:pb-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="text-center lg:text-left lg:order-last">
                            <div className="relative h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-2xl shadow-[#FF8C00]/20 animate-float">
                                <img className="absolute inset-0 w-full h-full object-cover" src={imageUrl} alt={header} />
                                 <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent"></div>
                            </div>
                        </div>
                        <div className="text-center lg:text-left">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
                                {header}
                            </h1>
                            <p className="mt-6 max-w-2xl mx-auto lg:mx-0 text-lg md:text-xl text-gray-300">
                                {description}
                            </p>
                            {sections.length > 0 && (
                                <div className="mt-8 space-y-4 text-left max-w-xl mx-auto lg:mx-0">
                                    {sections.map((section, index) => (
                                        <div key={index} className="flex items-start">
                                            <CheckCircleIcon className="flex-shrink-0 h-6 w-6 text-green-500 mr-3 mt-1" />
                                            <div>
                                                <h3 className="font-semibold text-white">{section.title}</h3>
                                                <p className="text-gray-400 text-sm">{section.content}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </AnimatedSection>

            {/* Interactive Section */}
            {renderInteractiveComponent()}
            
            {/* Details Section (e.g., for Online Course) */}
            {renderDetailsComponent()}

            {/* Final CTA Section */}
            <AnimatedSection className="py-20 sm:py-28 bg-gray-900/50">
                <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                       Ready to Get Started?
                    </h2>
                    <p className="mt-6 text-lg sm:text-xl text-gray-300">
                        Take the next step in your career journey with our powerful AI tools.
                    </p>
                    <div className="mt-10">
                        <button className="glowing-button bg-[#FF8C00] text-black font-bold px-8 py-4 rounded-md text-lg">
                           {cta}
                        </button>
                    </div>
                </div>
            </AnimatedSection>
        </div>
    );
};

export default FeaturePage;
