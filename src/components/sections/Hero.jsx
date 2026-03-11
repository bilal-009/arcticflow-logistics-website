import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative pt-24 pb-12 lg:pt-32 lg:pb-24 overflow-hidden min-h-[90vh] flex items-center">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1586528116311-ad8ed7c663be?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                    alt="Logistics warehouse and trucks"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/40 z-10" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-accent/20 text-accent font-semibold text-sm mb-6 border border-accent/30 backdrop-blur-sm">
                            Premium Logistics Network
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold text-white leading-tight mb-6"
                    >
                        Reliable <span className="text-accent text-glow">Cold Chain</span> & Logistics Solutions
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed"
                    >
                        Temperature-controlled transportation and warehouse services across the region. Ensuring the integrity of your sensitive cargo from origin to destination.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <Link
                            to="/quote"
                            className="px-8 py-4 rounded-md bg-accent text-white font-medium hover:bg-orange-600 transition-all shadow-lg hover:shadow-accent/30 flex items-center justify-center gap-2 text-lg"
                        >
                            Get a Quote <ArrowRight size={20} />
                        </Link>
                        <Link
                            to="/services"
                            className="px-8 py-4 rounded-md bg-white/10 text-white font-medium hover:bg-white/20 border border-white/20 transition-all backdrop-blur-sm flex items-center justify-center text-lg"
                        >
                            Explore Services
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
