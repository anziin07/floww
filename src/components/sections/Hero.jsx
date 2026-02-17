import React, { useRef } from 'react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Hero() {
    const ref = useRef(null);
    const navigate = useNavigate();

    return (
        <section ref={ref} className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Video Background */}
            <div className="absolute inset-0 w-full h-full -z-10">
                <div className="absolute inset-0 bg-brand-black/70 z-10" />
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                >
                    <source src="/hero-video.mp4" type="video/mp4" />
                </video>
            </div>

            <Container className="relative z-10">
                <div className="max-w-4xl">
                    {/* Headline: Fade in + Upward motion (Y: 20px -> 0px), Duration: 0.8s */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-6xl md:text-8xl font-serif font-medium tracking-tight leading-[1.1] mb-8"
                    >
                        Build momentum for<br />
                        <span className="text-gradient-blue">your digital presence.</span>
                    </motion.h1>

                    {/* Subheading: Appears 150ms after headline */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
                        className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl leading-relaxed"
                    >
                        We design and develop high-performance websites and digital systems that help brands grow — without noise.
                    </motion.p>

                    {/* CTAs: Appear last with subtle scale-in (0.95 -> 1) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <Button
                            variant="primary"
                            className="group flex items-center justify-center gap-2"
                            onClick={() => navigate('/contact')}
                        >
                            Start a Project
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                        <Button variant="secondary" onClick={() => document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' })}>
                            View Pricing
                        </Button>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}
