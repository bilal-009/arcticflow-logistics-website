import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Counter = ({ end, duration = 2, suffix = "" }) => {
    const [count, setCount] = useState(0);
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });

    useEffect(() => {
        if (inView) {
            let startTime;
            let animationFrame;

            const updateCount = (timestamp) => {
                if (!startTime) startTime = timestamp;
                const progress = timestamp - startTime;

                // Easing function for smooth deceleration
                const elementProgress = Math.min(progress / (duration * 1000), 1);
                const easeOutQuart = 1 - Math.pow(1 - elementProgress, 4);

                const currentCount = Math.floor(easeOutQuart * end);
                setCount(currentCount);

                if (progress < duration * 1000) {
                    animationFrame = requestAnimationFrame(updateCount);
                } else {
                    setCount(end);
                }
            };

            animationFrame = requestAnimationFrame(updateCount);

            return () => cancelAnimationFrame(animationFrame);
        }
    }, [end, duration, inView]);

    return (
        <div ref={ref} className="text-4xl lg:text-5xl font-heading font-bold text-primary mb-2">
            {count}{suffix}
        </div>
    );
};

const Stats = () => {
    const statsData = [
        { label: 'Deliveries Completed', end: 5000, suffix: '+' },
        { label: 'Corporate Clients', end: 200, suffix: '+' },
        { label: 'Refrigerated Vehicles', end: 120, suffix: '+' },
        { label: 'Years Experience', end: 15, suffix: '+' },
    ];

    return (
        <section className="py-20 bg-slate-50 border-y border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
                    {statsData.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="text-center"
                        >
                            <Counter end={stat.end} suffix={stat.suffix} />
                            <p className="text-slate-600 font-medium">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
