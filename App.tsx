import React, { useState, useCallback, useEffect } from 'react';
import { Page } from './types';
import { FEATURE_PAGES, NAV_ITEMS } from './constants';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import FeaturePage from './components/FeaturePage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import { ChatBotIcon } from './components/icons';

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
    const [scrollProgress, setScrollProgress] = useState(0);

    const navigateTo = useCallback((page: Page) => {
        setCurrentPage(page);
        window.scrollTo(0, 0);
    }, []);

    const handleScroll = () => {
        const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const renderPage = () => {
        if (currentPage === Page.Home) {
            return <HomePage navigateTo={navigateTo} />;
        }
        if (currentPage === Page.About) {
            return <AboutPage />;
        }
        if (currentPage === Page.Contact) {
            return <ContactPage />;
        }
        const featurePageData = FEATURE_PAGES[currentPage];
        if (featurePageData) {
            return <FeaturePage {...featurePageData} />;
        }
        return <HomePage navigateTo={navigateTo} />; // Fallback to home
    };

    return (
        <div className="bg-black min-h-screen">
            <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }}></div>
            <Header currentPage={currentPage} navigateTo={navigateTo} navItems={NAV_ITEMS} featurePages={FEATURE_PAGES} />
            <main>{renderPage()}</main>
            <Footer navigateTo={navigateTo} />
            
            {/* Floating Chatbot Icon */}
            <button className="fixed bottom-6 right-6 bg-[#FF8C00] text-black p-4 rounded-full shadow-lg shadow-[#FF8C00]/50 glowing-button z-40">
                <ChatBotIcon className="h-8 w-8" />
            </button>
        </div>
    );
};

export default App;