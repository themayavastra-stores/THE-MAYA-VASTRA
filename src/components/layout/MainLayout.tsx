
"use client";

import React from 'react';
import { useApp } from '@/providers/AppProvider';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function MainLayout({ children }: { children: React.ReactNode }) {
    const { authAnimation } = useApp();

    const showMainContent = authAnimation === 'none';

    return (
        <>
            {showMainContent && (
                <>
                    <Header />
                    <main>{children}</main>
                    <Footer />
                </>
            )}
        </>
    );
}
