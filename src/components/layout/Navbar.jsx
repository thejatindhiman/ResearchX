import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';
import Button from '../ui/Button';

const Navbar = ({ className }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const links = [
        { name: "Features", path: "/features" },
        { name: "Solutions", path: "/solutions" },
        { name: "Resources", path: "/resources" },
        { name: "Pricing", path: "/pricing" }
    ];

    return (
        <>
            <nav className={cn(
                "fixed top-0 left-0 w-full z-[200] transition-all duration-300",
                "glass border-b border-white/5",
                className
            )}>
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    {/* Logo - Links to home */}
                    <Link to="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                        <span className="text-xl font-bold text-white hover:text-purple-400 transition-colors">
                            ResearchX
                        </span>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-8">
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="text-sm text-text-secondary hover:text-white transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Desktop CTA */}
                    <Link to="/dashboard" className="hidden md:block">
                        <Button className="text-sm px-6 py-2">
                            Get Started
                        </Button>
                    </Link>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden text-white p-2 relative z-[210]"
                        aria-label="Toggle menu"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            {mobileMenuOpen ? (
                                <path d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu Drawer */}
                {mobileMenuOpen && (
                    <div className="md:hidden absolute top-16 left-0 w-full border-b border-white/10 py-6 px-6 z-[205] backdrop-blur-2xl bg-[#0a0118]/98 shadow-2xl">
                        <div className="flex flex-col gap-5">
                            {links.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-base text-white/90 hover:text-white transition-colors py-2 font-medium"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                                <Button className="w-full text-sm px-6 py-2.5 mt-2">
                                    Get Started
                                </Button>
                            </Link>
                        </div>
                    </div>
                )}
            </nav>

            {/* Backdrop overlay when menu is open */}
            {mobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/60 z-[190] md:hidden backdrop-blur-sm"
                    onClick={() => setMobileMenuOpen(false)}
                />
            )}
        </>
    );
};

export default Navbar;
