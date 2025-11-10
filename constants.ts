import { Page } from './types';
import React from 'react';

export interface FeaturePageData {
    id: Page;
    title: string;
    header: string;
    description: string;
    sections: { title: string; content: string; }[];
    cta: string;
    imageUrl: string;
}

export const NAV_ITEMS = [
    { label: 'Home', page: Page.Home },
    { label: 'About', page: Page.About },
    { label: 'Contact', page: Page.Contact },
];

export const FEATURE_PAGES: Record<string, FeaturePageData> = {
    [Page.OnlineCourse]: {
        id: Page.OnlineCourse,
        title: 'Online Course',
        header: 'Learn How to Find, Build, and Live Your Passion.',
        description: 'Discover 5 interactive video courses that guide you step-by-step — from uncovering your passion to turning it into a successful career.',
        sections: [],
        cta: 'Start Learning for Free',
        imageUrl: 'https://picsum.photos/seed/course/1200/800',
    },
    [Page.AiCareerMentor]: {
        id: Page.AiCareerMentor,
        title: 'AI Career Mentor',
        header: 'Meet Your Personal AI Mentor, Available 24/7',
        description: 'Get personalized career advice, resume feedback, and mock interview practice anytime you need it. Our AI Mentor uses advanced algorithms to provide guidance tailored to your unique profile.',
        sections: [
            { title: 'Skill & Interest Analysis', content: 'Our AI analyzes your profile to provide tailored career suggestions.' },
            { title: 'Mock Interviews', content: 'Practice interviews with an AI that gives you real-time feedback on your answers.' },
            { title: 'Predictive Career Suggestions', content: 'Discover emerging career paths that align with your skills and interests.' },
        ],
        cta: 'Try AI Mentor Demo',
        imageUrl: 'https://images.unsplash.com/photo-1677756119517-756a188d2d94?q=80&w=1974&auto=format&fit=crop',
    },
    [Page.AiRoadmapper]: {
        id: Page.AiRoadmapper,
        title: 'AI Roadmapper',
        header: 'Empowering Education in the Digital Age',
        description: 'AI Roadmapper is a smart education platform that leverages AI to provide a personalized and adaptive learning experience. Enter any skill, and our AI will generate an optimized learning path to help you achieve your goals efficiently.',
        sections: [
            { title: 'Visual Timelines', content: 'See your entire learning path laid out visually, from today to mastery.' },
            { title: 'Milestone Tracking', content: 'Set and track key milestones, like completing a course or building a project.' },
            { title: 'Optimized Learning', content: 'Our AI suggests the most efficient path to help you learn faster.' },
        ],
        cta: 'Generate a Learning Path',
        imageUrl: 'https://images.unsplash.com/photo-1634017835447-35e4782a9549?q=80&w=2070&auto=format&fit=crop',
    },
    [Page.AiSkillTeacher]: {
        id: Page.AiSkillTeacher,
        title: 'AI Skill Teacher',
        header: 'Your Personal AI Tutor for Any Skill',
        description: 'The AI Skill Teacher is an intelligent learning assistant designed to teach users new skills through personalized, interactive, and adaptive learning experiences. Just ask, and start learning.',
        sections: [
            { title: 'Personalized Lessons', content: 'Creates customized lessons and practice exercises based on your learning speed and preferences.' },
            { title: 'Real-time Feedback', content: 'Provides real-time feedback on your progress and identifies areas for improvement.' },
            { title: 'Adaptive Learning', content: 'Recommends the best learning resources to make your skill development efficient and engaging.' },
        ],
        cta: 'Start a Lesson',
        imageUrl: 'https://images.unsplash.com/photo-1679403750058-add6fed53c1f?q=80&w=1972&auto=format&fit=crop',
    },
    [Page.AiSkillJobMatch]: {
        id: Page.AiSkillJobMatch,
        title: 'AI Skill & Job Match',
        header: 'Find Jobs That Truly Match Your Skills',
        description: 'Stop wasting time on irrelevant job postings. Our AI scans millions of job listings to find opportunities that perfectly match your unique skill set, experience, and career aspirations.',
        sections: [
            { title: 'Intelligent Matching', content: 'Our AI looks beyond keywords to understand the true context of your skills and job roles.' },
            { title: 'Job Suggestion Grid', content: 'View a curated list of top job matches with a matching score for each.' },
            { title: 'Real-time Alerts', content: 'Get notified as soon as a new job that fits your profile is posted.' },
        ],
        cta: 'Get My Job Matches',
        imageUrl: 'https://picsum.photos/seed/jobmatch/1200/800',
    },
    [Page.AiCareerSimulator]: {
        id: Page.AiCareerSimulator,
        title: 'AI Career Simulator',
        header: 'Test-Drive Your Future Career',
        description: 'The AI Career Simulator is an interactive platform that allows users to virtually experience different career paths. It simulates real-world job environments and tasks to help users understand what a specific career feels like before pursuing it.',
        sections: [
            { title: 'Realistic Job Scenarios', content: 'Experience real-world tasks and decision-making challenges tailored to your chosen career path.' },
            { title: 'Instant AI Feedback', content: 'Receive personalized feedback on your problem-solving approach, helping you understand the skills required for the role.' },
            { title: 'Risk-Free Exploration', content: 'Explore various professions in an engaging, simulated environment to make more informed career choices.' },
        ],
        cta: 'Launch a Simulation',
        imageUrl: 'https://picsum.photos/seed/simulator/1200/800',
    },
    [Page.AiProofOfWork]: {
        id: Page.AiProofOfWork,
        title: 'AI Skill to Proof of Work',
        header: 'Transform Skills into Tangible Proof of Work',
        description: 'An intelligent platform that transforms your learned skills into verifiable, real-world project outputs, bridging the gap between learning and employability by creating AI-validated evidence of your capabilities.',
        sections: [
            { title: 'AI Project Generation', content: 'Analyzes your skill set to generate tailored project ideas, allowing you to apply your knowledge practically.' },
            { title: 'AI-Verified Portfolio', content: 'Evaluates your completed work to create a digital portfolio showcasing verified skills and achievements.' },
            { title: 'Showcase Your Capabilities', content: 'Generate compelling summaries and portfolio entries that bridge the gap between learning and employability.' },
        ],
        cta: 'Create My Proof of Work',
        imageUrl: 'https://picsum.photos/seed/proof/1200/800',
    },
};