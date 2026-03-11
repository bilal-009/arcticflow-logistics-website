import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const CallToAction = () => {
    return (
        <section className="relative py-24 overflow-hidden bg-primary">
            {/* Background Graphic */}
            <div className="absolute inset-0 opacity-10">
                <svg fill="none" viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full text-white">
                    <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor"></path>
                </svg>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <motion.h2
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight"
                >
                    Ready to optimize your cold chain logistics?
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-slate-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto"
                >
                    Connect with our supply chain experts today for a customized quote tailored to your specific temperature-controlled requirements.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <Link
                        to="/quote"
                        className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white font-medium rounded-md hover:bg-orange-600 transition-colors shadow-lg shadow-accent/20 text-lg group"
                    >
                        Request a Quote
                        <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default CallToAction;
