import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const WhyChooseUs = () => {
    const points = [
        'Real-time temperature monitoring',
        'GPS fleet tracking systems',
        '24/7 logistics expert support',
        'Nationwide delivery coverage',
        'HACCP compliant facilities',
        'Customized reporting and analytics'
    ];

    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="w-full lg:w-1/2"
                    >
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                alt="Logistics operations"
                                className="w-full h-[500px] object-cover"
                            />
                            <div className="absolute inset-0 bg-primary/20" />

                            {/* Glass overlay stat */}
                            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-xl border border-white/50 shadow-lg">
                                <div className="flex items-center gap-4">
                                    <div className="bg-accent rounded-full p-3 text-white">
                                        <CheckCircle2 size={24} />
                                    </div>
                                    <div>
                                        <p className="font-heading font-bold text-slate-900 text-lg">99.9% On-Time Delivery</p>
                                        <p className="text-slate-600 text-sm">Industry-leading reliability metric.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="w-full lg:w-1/2 space-y-8"
                    >
                        <div>
                            <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Our Advantage</h2>
                            <h3 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-6">
                                Why Industry Leaders Choose ArcticFlow
                            </h3>
                            <p className="text-slate-600 text-lg">
                                We don't just move freight; we protect your brand's reputation. Our commitment to technology, transparency, and operational excellence sets the standard in modern cold chain logistics.
                            </p>
                        </div>

                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {points.map((point, index) => (
                                <li key={index} className="flex items-center gap-3">
                                    <CheckCircle2 className="text-accent shrink-0" size={20} />
                                    <span className="text-slate-700 font-medium">{point}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="pt-4">
                            <Link to="/about" className="text-primary font-semibold hover:text-accent transition-colors flex items-center gap-2">
                                Learn more about our company
                            </Link>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
