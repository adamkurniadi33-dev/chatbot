import React from 'react';
import { Outlet } from 'react-router-dom';
import TopNavBar from '../components/TopNavBar';
import ChatInterface from '../components/ChatInterface';

const MainLayout = () => {
    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display">
            <TopNavBar />
            <main className="flex-grow w-full flex flex-col items-center pb-20">
                <Outlet />
            </main>
            {/* Chatbot Interface - Fixed Position */}
            <div className="fixed bottom-4 right-4 z-50">
                <ChatInterface />
            </div>
        </div>
    );
};

export default MainLayout;
