import React from 'react';
import { Page } from '../types';
import { TwitterIcon, LinkedInIcon, GitHubIcon } from './icons';

interface FooterProps {
    navigateTo: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ navigateTo }) => {

    const mainLinks = [
        { label: 'About', page: Page.About },
        { label: 'Contact', page: Page.Contact },
        { label: 'Terms of Service', page: Page.Home },
        { label: 'Privacy Policy', page: Page.Home },
    ];

    const socialLinks = [
        { href: '#', icon: <TwitterIcon className="h-5 w-5" /> },
        { href: '#', icon: <GitHubIcon className="h-5 w-5" /> },
        { href: '#', icon: <LinkedInIcon className="h-5 w-5" /> },
    ];

    return (
        <footer className="bg-black border-t border-gray-800">
            <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                {/* Top section: Brand and Socials */}
                <div className="flex flex-col sm:flex-row justify-between items-center space-y-6 sm:space-y-0">
                    <div className="flex-shrink-0">
                        <button onClick={() => navigateTo(Page.Home)} className="text-white flex items-center">
                            <span className="text-2xl font-bold tracking-wider">APTROWIN</span>
                        </button>
                        <p className="mt-2 text-sm text-gray-500">
                            Discover Your Passion. Build Your Dream Career.
                        </p>
                    </div>
                    <div className="flex space-x-6">
                        {socialLinks.map((link, index) => (
                            <a key={index} href={link.href} className="text-gray-400 hover:text-[#FF8C00] transition-colors duration-300">
                                <span className="sr-only">Social Link</span>
                                {link.icon}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Bottom section: Copyright and Links */}
                <div className="mt-8 border-t border-gray-800 pt-6 flex flex-col-reverse sm:flex-row items-center justify-between space-y-4 space-y-reverse sm:space-y-0">
                    <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} Aptrowin. All rights reserved.</p>
                    <ul className="flex flex-wrap justify-center sm:justify-end gap-x-6 gap-y-2">
                        {mainLinks.map(link => (
                            <li key={link.label}>
                                <button onClick={() => navigateTo(link.page)} className="text-sm text-gray-400 hover:text-[#FF8C00] transition-colors duration-300">
                                    {link.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
