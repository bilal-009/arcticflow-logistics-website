import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Snowflake, Truck, Warehouse, TrendingUp, ArrowRight } from 'lucide-react';

const ServicesOverview = () => {
    const services = [
        {
            icon: <Snowflake className="h-10 w-10 text-accent mb-4" />,
            title: 'Cold Storage',
            description: 'State-of-the-art temperature-controlled storage spanning -20°C to +8°C with 24/7 monitoring capabilities.',
            link: '/services#storage'
        },
        {
            icon: <Truck className="h-10 w-10 text-accent mb-4" />,
            title: 'Refrigerated Transport',
            description: 'Modern fleet of reefer trucks equipped with real-time GPS tracking and temperature logging for absolute reliability.',
            link: '/services#transport'
        },
        {
            icon: <Warehouse className="h-10 w-10 text-accent mb-4" />,
            title: 'Warehouse Management',
            description: 'Comprehensive inventory tracking, cross-docking, and streamlined distribution services tailored to your needs.',
            link: '/services#warehouse'
        },
        {
            icon: <TrendingUp className="h-10 w-10 text-accent mb-4" />,
            title: 'Supply Chain Consulting',
            description: 'Expert analysis and optimization strategies to enhance efficiency and reduce overhead in your cold chain.',
            link: '/services#consulting'
        }
    ];

    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-primary font-semibold tracking-wide uppercase text-sm mb-3"
                    >
                        What We Do
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-6"
                    >
                        Comprehensive Logistics Services
                    </motion.h3>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-600 text-lg"
                    >
                        We provide end-to-end solutions combining robust infrastructure, modern technology, and deep industry expertise.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 + 0.3 }}
                            className="bg-slate-50 rounded-2xl p-8 hover:bg-white hover:shadow-xl transition-all duration-300 border border-slate-100 group"
                        >
                            <div className="bg-white w-16 h-16 rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>
                            <h4 className="text-xl font-heading font-bold text-slate-900 mb-3">{service.title}</h4>
                            <p className="text-slate-600 mb-6 line-clamp-3">
                                {service.description}
                            </p>
                            <Link
                                to={service.link}
                                className="inline-flex items-center text-accent font-medium hover:text-orange-600 transition-colors group-hover:gap-2"
                            >
                                Learn more <ArrowRight size={16} className="ml-1" />
                            </Link>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default ServicesOverview;
