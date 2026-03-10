import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const messages = [
    "INITIALIZING NEURAL NETS...",
    "ESTABLISHING SECURE CONNECTION...",
    "LOADING ASSETS...",
    "BOOTING SYSTEM..."
];

const Preloader = () => {
    const [loading, setLoading] = useState(true);
    const [progress, setProgress] = useState(0);
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const duration = 3000; // 3 seconds
        const intervalTime = 30; // 100 steps
        const steps = duration / intervalTime;
        let currentStep = 0;

        const progressInterval = setInterval(() => {
            currentStep++;
            const newProgress = Math.min((currentStep / steps) * 100, 100);
            setProgress(newProgress);

            if (currentStep >= steps) {
                clearInterval(progressInterval);
                setTimeout(() => {
                    setLoading(false);
                }, 400); // Pause briefly at 100%
            }
        }, intervalTime);

        const messageInterval = setInterval(() => {
            setMessageIndex((prev) => (prev + 1) % messages.length);
        }, 800); // Change message every 800ms

        return () => {
            clearInterval(progressInterval);
            clearInterval(messageInterval);
        };
    }, []);

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    key="preloader"
                    initial={{ y: 0 }}
                    exit={{
                        y: '-100vh',
                        transition: { duration: 1, ease: [0.76, 0, 0.24, 1] }
                    }}
                    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background overflow-hidden"
                >
                    {/* Animated Matrix/Grid Background lines (subtle) */}
                    <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />

                    {/* Glowing Ambient Background Elements */}
                    <motion.div
                        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vh] h-[60vh] bg-primary/10 rounded-full blur-[120px] pointer-events-none"
                    />

                    <div className="relative z-10 flex flex-col items-center">
                        {/* Spinning Neon Loader */}
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.5, type: 'spring' }}
                            className="w-20 h-20 relative mb-12"
                        >
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 border-[3px] border-primary/20 border-t-primary border-r-primary rounded-full shadow-[0_0_20px_hsl(187,100%,45%/0.4)]"
                            />
                            <motion.div
                                animate={{ rotate: -360 }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-3 border-[3px] border-purple-500/20 border-b-purple-500 border-l-purple-500 rounded-full"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_hsl(187,100%,45%)]" />
                            </div>
                        </motion.div>

                        {/* Dynamic Text Messages */}
                        <div className="h-6 mb-4 overflow-hidden flex justify-center w-full">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={messageIndex}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.2 }}
                                    className="font-mono text-primary/80 text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em]"
                                >
                                    {messages[messageIndex]}
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Progress Bar & Percentage */}
                        <div className="flex items-center gap-4 w-64 sm:w-80">
                            <div className="h-1 flex-1 bg-white/10 rounded-full overflow-hidden relative">
                                <motion.div
                                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-purple-500 shadow-[0_0_15px_hsl(187,100%,45%/0.8)]"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                    transition={{ duration: 0.5, ease: "linear" }}
                                />
                            </div>
                            <motion.div
                                className="font-mono text-sm font-bold text-foreground w-12 text-right tracking-wider"
                            >
                                {Math.floor(progress)}<span className="text-primary/60">%</span>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Preloader;
