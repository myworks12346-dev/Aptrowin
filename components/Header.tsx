import React, { useState, useEffect, useRef } from 'react';
import { Page } from '../types';
import { FeaturePageData } from '../constants';
import { MenuIcon, XIcon, ChevronDownIcon } from './icons';

interface HeaderProps {
    currentPage: Page;
    navigateTo: (page: Page) => void;
    navItems: { label: string; page: Page }[];
    featurePages: Record<string, FeaturePageData>;
}

const Header: React.FC<HeaderProps> = ({ currentPage, navigateTo, navItems, featurePages }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };

        if (isDropdownOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isDropdownOpen]);

    const featureNavItems = Object.values(featurePages);

    const NavLink: React.FC<{ page: Page; children: React.ReactNode; isButton?: boolean }> = ({ page, children, isButton = false }) => {
        const isActive = currentPage === page;
        const baseClasses = "px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300";
        const activeClasses = "text-white bg-[#FF8C00]";
        const inactiveClasses = "text-gray-300 hover:text-white hover:bg-gray-800";
        const buttonClasses = "glowing-button bg-[#FF8C00] text-black font-bold";

        return (
            <button onClick={() => { navigateTo(page); setIsMenuOpen(false); setIsDropdownOpen(false); }}
                    className={`${baseClasses} ${isButton ? buttonClasses : (isActive ? activeClasses : inactiveClasses)}`}>
                {children}
            </button>
        );
    };

    return (
        <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-lg border-b border-gray-800' : 'bg-transparent'}`}>
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center">
                        <button onClick={() => navigateTo(Page.Home)} className="flex-shrink-0 text-white flex items-center">
                            <span className="text-2xl font-bold tracking-wider">APTROWIN</span>
                        </button>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {navItems.map(item => (
                                <NavLink key={item.page} page={item.page}>{item.label}</NavLink>
                            ))}
                            <div className="relative" ref={dropdownRef}>
                                <button onClick={() => setIsDropdownOpen(prev => !prev)} className="text-gray-300 hover:text-white px-4 py-2 rounded-md text-sm font-medium flex items-center">
                                    Features <ChevronDownIcon className={`ml-1 h-4 w-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                                </button>
                                {isDropdownOpen && (
                                    <div className="absolute -left-4 mt-2 w-60 rounded-md shadow-lg bg-gray-900 ring-1 ring-black ring-opacity-5">
                                        <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                                            {featureNavItems.map((item: FeaturePageData) => (
                                                <button key={item.id} onClick={() => { navigateTo(item.id); setIsDropdownOpen(false); }}
                                                   className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-[#FF8C00] hover:text-black transition-colors duration-200">
                                                    {item.title}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="hidden md:block">
                        <button onClick={() => {}} className="glowing-button bg-[#FF8C00] text-black font-bold px-5 py-2 rounded-md text-sm">Join Waitlist</button>
                    </div>
                    <div className="-mr-2 flex md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="bg-gray-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white">
                            <span className="sr-only">Open main menu</span>
                            {isMenuOpen ? <XIcon className="block h-6 w-6" /> : <MenuIcon className="block h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </nav>

            {isMenuOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                         {navItems.map(item => (
                                <NavLink key={item.page} page={item.page}>{item.label}</NavLink>
                            ))}
                        <p className="text-gray-400 px-3 py-2 text-xs font-semibold uppercase">Features</p>
                         {featureNavItems.map((item: FeaturePageData) => (
                            <button key={item.id} onClick={() => { navigateTo(item.id); setIsMenuOpen(false); }} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700">{item.title}</button>
                         ))}
                    </div>
                    <div className="pt-4 pb-3 border-t border-gray-700">
                        <div className="px-2">
                            <button onClick={() => {}} className="w-full glowing-button bg-[#FF8C00] text-black font-bold px-5 py-3 rounded-md text-base">Join Waitlist</button>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;