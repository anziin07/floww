import React, { useState, useEffect } from 'react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isActive = (path) => {
        return location.pathname === path;
    };

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-black/80 backdrop-blur-md py-4' : 'bg-transparent py-6'
                }`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8 }}
        >
            <Container className="flex items-center justify-between">
                <Link to="/" className="text-2xl font-bold font-sans tracking-tighter">
                    flow.
                </Link>

                <div className="hidden md:flex items-center space-x-8">
                    {['Home', 'Services', 'Work', 'Pricing', 'About', 'Contact'].map((item) => {
                        const path = item === 'Home' ? '/' : `/${item.toLowerCase()}`;
                        return (
                            <Link
                                key={item}
                                to={path}
                                className="relative group text-sm font-medium text-gray-300 hover:text-white transition-colors"
                            >
                                {item}
                                <span className={`absolute -bottom-1 left-1/2 h-[2px] bg-brand-cyan shadow-[0_0_8px_rgba(6,182,212,0.8)] rounded-full transition-all duration-300 -translate-x-1/2 ${isActive(path) ? 'w-3/4 opacity-100' : 'w-0 opacity-0 group-hover:w-3/4 group-hover:opacity-100'}`} />
                            </Link>
                        );
                    })}
                </div>

                <Button
                    variant="primary"
                    className="hidden md:inline-flex py-2 px-6 text-xs"
                    onClick={() => navigate('/contact')}
                >
                    Start a Project
                </Button>
            </Container>
        </motion.nav>
    );
}
