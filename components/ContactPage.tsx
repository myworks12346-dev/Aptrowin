
import React, { useEffect, useRef, useState } from 'react';
import {
    EnvelopeIcon,
    PhoneIcon,
    BuildingOffice2Icon,
    ClockIcon,
    BuildingOfficeIcon,
    ChatBubbleLeftRightIcon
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

const ContactPage: React.FC = () => {
    const [formSubmitted, setFormSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormSubmitted(true);
    };

    const contactDetails = [
        { icon: <EnvelopeIcon className="h-8 w-8 text-[#FF8C00]" />, label: 'Email', value: 'support@aptrowin.com' },
        { icon: <PhoneIcon className="h-8 w-8 text-[#FF8C00]" />, label: 'Phone', value: '+91 9XXXXXXXXX' },
        { icon: <BuildingOffice2Icon className="h-8 w-8 text-[#FF8C00]" />, label: 'Office', value: 'Presidency Launchpad, Presidency University, Bangalore' },
        { icon: <ClockIcon className="h-8 w-8 text-[#FF8C00]" />, label: 'Working Hours', value: 'Mon–Sat, 10:00 AM – 6:00 PM' }
    ];
    
    const faqs = [
        { q: 'How can I join Aptrowin as a student?', a: 'You can join the early-access waitlist from our homepage and get beta invites.' },
        { q: 'Do you provide personalized career mentorship?', a: 'Yes, Aptrowin includes an AI Career Mentor and connects students to human mentors.' },
        { q: 'Is Aptrowin available in regional languages?', a: 'Yes! We’re launching in English, Telugu, and Hindi soon.' },
        { q: 'How can I become a mentor or collaborator?', a: 'Fill out the partnership form above — our team will reach out personally.' }
    ];

    return (
        <div className="bg-black text-white">
            {/* Hero Section */}
            <AnimatedSection className="pt-24 pb-16 md:pt-32 md:pb-24 text-center">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white">
                        We’d Love to Hear From You!
                    </h1>
                    <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-300">
                        Have questions about your career journey, partnership opportunities, or collaborations? Our team at Aptrowin is here to help you every step of the way.
                    </p>
                </div>
            </AnimatedSection>
            
            {/* Contact Form & Info */}
            <AnimatedSection className="py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Form */}
                        <div className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800">
                            <h2 className="text-3xl font-bold text-white">Get in Touch</h2>
                            <p className="mt-3 text-gray-400">Fill out the form below and our team will get back to you within 24–48 hours.</p>
                            {formSubmitted ? (
                                <div className="mt-8 bg-green-900/50 border border-green-700 text-green-300 p-4 rounded-lg text-center">
                                    <p className="font-bold">Thanks for reaching out!</p>
                                    <p className="text-sm">Our team will contact you soon.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                                    <div>
                                        <label htmlFor="name" className="sr-only">Full Name</label>
                                        <input type="text" name="name" id="name" required className="w-full bg-gray-800 border border-gray-700 rounded-md p-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF8C00]" placeholder="Full Name*" />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="sr-only">Email Address</label>
                                        <input type="email" name="email" id="email" required className="w-full bg-gray-800 border border-gray-700 rounded-md p-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF8C00]" placeholder="Email Address*" />
                                    </div>
                                    <div>
                                        <label htmlFor="phone" className="sr-only">Phone Number</label>
                                        <input type="tel" name="phone" id="phone" className="w-full bg-gray-800 border border-gray-700 rounded-md p-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF8C00]" placeholder="Phone Number (optional)" />
                                    </div>
                                    <div>
                                        <label htmlFor="subject" className="sr-only">Subject</label>
                                        <input type="text" name="subject" id="subject" required className="w-full bg-gray-800 border border-gray-700 rounded-md p-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF8C00]" placeholder="Subject*" />
                                    </div>
                                    <div>
                                        <label htmlFor="message" className="sr-only">Message</label>
                                        <textarea name="message" id="message" rows={4} required className="w-full bg-gray-800 border border-gray-700 rounded-md p-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF8C00]" placeholder="Message*"></textarea>
                                    </div>
                                    <div>
                                        <button type="submit" className="w-full glowing-button bg-[#FF8C00] text-black font-bold px-6 py-3 rounded-md">Send Message</button>
                                    </div>
                                </form>
                            )}
                        </div>
                        {/* Contact Info */}
                        <div className="space-y-8">
                             <h2 className="text-3xl font-bold text-white">Reach Us Directly</h2>
                             <p className="mt-3 text-gray-400">Prefer a direct chat? Here’s how you can connect:</p>
                             {contactDetails.map(detail => (
                                <div key={detail.label} className="flex items-start gap-5">
                                    <div className="flex-shrink-0">{detail.icon}</div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-white">{detail.label}</h3>
                                        <p className="text-gray-400">{detail.value}</p>
                                    </div>
                                </div>
                             ))}
                        </div>
                    </div>
                </div>
            </AnimatedSection>
            
            {/* Partnership */}
            <AnimatedSection className="py-16 md:py-24 bg-gray-900/50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-white">For Partnerships, Collaborations & Media</h2>
                    <p className="mt-4 text-lg text-gray-300">We’re always open to collaborate with schools, colleges, career coaches, and organizations that share our vision of empowering students.</p>
                     <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
                        <button className="glowing-button bg-[#FF8C00] text-black font-bold px-8 py-3 rounded-md flex items-center gap-2">
                           <BuildingOfficeIcon className="h-5 w-5" /> Partner with Aptrowin
                        </button>
                         <button className="bg-gray-800 text-white font-bold px-8 py-3 rounded-md flex items-center gap-2 hover:bg-gray-700 transition-colors">
                            <ChatBubbleLeftRightIcon className="h-5 w-5" /> Request a Call Back
                        </button>
                    </div>
                </div>
            </AnimatedSection>

            {/* FAQ */}
            <AnimatedSection className="py-16 md:py-24">
                 <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="text-center">
                        <h2 className="text-3xl font-bold text-white">Need Instant Answers?</h2>
                    </div>
                    <div className="mt-12 space-y-6">
                        {faqs.map(faq => (
                            <div key={faq.q} className="bg-gray-900/50 p-6 rounded-lg border border-gray-800">
                                <h3 className="font-semibold text-white">{faq.q}</h3>
                                <p className="mt-2 text-gray-400">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                 </div>
            </AnimatedSection>

            {/* Map */}
            <AnimatedSection>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-white text-center mb-8">Find Us on Map</h2>
                    <div className="h-64 sm:h-96 bg-gray-800 rounded-2xl overflow-hidden border border-gray-700">
                        {/* Using a static image as a placeholder for an interactive map */}
                        <img src="https://picsum.photos/seed/map/1200/400" alt="Map to Presidency University, Bangalore" className="w-full h-full object-cover" />
                    </div>
                     <p className="text-center mt-4 text-gray-500 italic">"From Bangalore to Bharat — empowering every student with clarity.”</p>
                </div>
            </AnimatedSection>

             {/* Final CTA */}
            <AnimatedSection className="bg-black py-20 sm:py-28">
                <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Let’s Build the Future of Learning Together.</h2>
                    <p className="mt-4 text-lg leading-6 text-gray-300">
                        Whether you’re a student looking for guidance or an educator who believes in our mission — Aptrowin is just a message away.
                    </p>
                    <button className="mt-8 w-full inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-black bg-[#FF8C00] glowing-button sm:w-auto">
                       Contact Us Now
                    </button>
                </div>
            </AnimatedSection>
        </div>
    );
};

export default ContactPage;
