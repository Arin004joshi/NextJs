'use client'; // <-- CRITICAL FIX: Ensures component with 'onClick' runs on the client

import Link from 'next/link';

export default function Header() {
    const navItems = [
        { name: 'Home', href: '/' },
        { name: 'Dashboard (SSR)', href: '/dashboard' },
        { name: 'Admin (CSR)', href: '/admin' },
    ];

    return (
        <header className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-md">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

                {/* Branding (App Name/Logo) */}
                <Link href="/" className="text-3xl font-extrabold text-indigo-600 tracking-tight">
                    E-Comm PRO
                </Link>

                {/* Primary Navigation */}
                <nav className="hidden md:flex space-x-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="text-gray-600 hover:text-indigo-600 font-medium transition-colors"
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>

                {/* Cart Icon (Placeholder) */}
                <div className="relative">
                    <button
                        type="button"
                        className="p-2 rounded-full text-gray-400 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        aria-label="Shopping Cart"
                        // This onClick handler requires the component to be a Client Component
                        onClick={() => alert("Cart functionality coming soon!")}
                    >
                        {/* SVG placeholder for Cart icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.023.832l.24 1.405M4.5 18.75h14.25c.348 0 .68-.168.9-.444l4.5-6.75A1.5 1.5 0 0 0 22.125 10.5H6.375c-.51 0-.955-.343-1.023-.832L4.234 6.25a1.5 1.5 0 0 0-1.023-.832H2.25m15 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM12.75 18.75a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
                        </svg>
                    </button>
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">0</span>
                </div>
            </div>
        </header>
    );
}