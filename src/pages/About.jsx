import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Target, Compass, Award } from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import CallToAction from '../components/sections/CallToAction';

const TeamMember = ({ name, role, image }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white rounded-xl overflow-hidden shadow-lg border border-slate-100 group"
    >
        <div className="h-72 overflow-hidden">
            <img
                src={image}
                alt={name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
        </div>
        <div className="p-6 text-center">
            <h4 className="text-xl font-heading font-bold text-slate-900">{name}</h4>
            <p className="text-accent font-medium text-sm mt-1">{role}</p>
        </div>
    </motion.div>
);

const About = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const team = [
        {
            name: "Marcus Vane",
            role: "Chief Executive Officer",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            name: "Elena Rostova",
            role: "VP of Operations",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            name: "David Chen",
            role: "Chief Technology Officer",
            image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            name: "Sarah Jenkins",
            role: "Director of Fleet Management",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        }
    ];

    return (
        <div className="bg-white">
            <PageHero
                title="About ArcticFlow"
                description="Pioneering the future of temperature-controlled supply chains since 2016."
                bgImage="https://images.unsplash.com/photo-1504285148011-314de0fa6a8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            />

            {/* Story Section */}
            <section className="py-20 lg:py-32">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-block p-4 bg-slate-50 rounded-full mb-4"
                    >
                        <Award className="w-12 h-12 text-accent" />
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-heading font-bold text-slate-900"
                    >
                        A Decade of Excellence
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-slate-600 leading-relaxed"
                    >
                        ArcticFlow Logistics was founded in 2016 to bridge a critical gap in the North American cold chain. Today, we stand as the premier partner for the pharmaceutical, food, and retail supply chains. Our continuous investment in refrigerated transport technologies and vast warehouse infrastructure secures absolute reliability across millions of miles per year.
                    </motion.p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20 bg-slate-50 border-y border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">

                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-white p-10 lg:p-12 rounded-2xl shadow-lg border border-slate-100"
                        >
                            <Target className="w-12 h-12 text-accent mb-6" />
                            <h3 className="text-2xl font-heading font-bold text-slate-900 mb-4">Our Mission</h3>
                            <p className="text-slate-600 text-lg leading-relaxed">
                                To deliver uncompromising, reliable temperature-controlled logistics solutions that empower our clients to scale securely while protecting consumer health worldwide.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-primary p-10 lg:p-12 rounded-2xl shadow-xl text-white relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-10">
                                <Compass className="w-48 h-48" />
                            </div>
                            <Compass className="w-12 h-12 text-accent mb-6 relative z-10" />
                            <h3 className="text-2xl font-heading font-bold mb-4 relative z-10">Our Vision</h3>
                            <p className="text-slate-300 text-lg leading-relaxed relative z-10">
                                To become the region’s most trusted and technologically advanced cold chain network, setting the global standard for sustainability, visibility, and operational excellence.
                            </p>
                        </motion.div>

                    </div>
                </div>
            </section>

            {/* Leadership */}
            <section className="py-20 lg:py-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Leadership</h2>
                        <h3 className="text-3xl md:text-5xl font-heading font-bold text-slate-900">
                            Meet Our Executive Team
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {team.map((member, idx) => (
                            <TeamMember key={idx} {...member} />
                        ))}
                    </div>
                </div>
            </section>

            <CallToAction />
        </div>
    );
};

export default About;
