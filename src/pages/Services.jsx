import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import CallToAction from '../components/sections/CallToAction';

const ServiceSection = ({ id, title, description, image, features, reverse = false }) => (
    <section id={id} className="py-20 lg:py-32 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-20`}>

                <motion.div
                    initial={{ opacity: 0, x: reverse ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="w-full lg:w-1/2"
                >
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                        <img
                            src={image}
                            alt={title}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: reverse ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="w-full lg:w-1/2 space-y-6"
                >
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">
                        {title}
                    </h2>
                    <p className="text-slate-600 text-lg leading-relaxed mb-8">
                        {description}
                    </p>

                    <div className="space-y-4 pt-4">
                        <h3 className="font-semibold text-slate-900 text-lg">Key Features & Capabilities:</h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
                            {features.map((feature, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <CheckCircle2 className="text-accent shrink-0 mt-0.5" size={20} />
                                    <span className="text-slate-700">{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>

            </div>
        </div>
    </section>
);

const Services = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const services = [
        {
            id: "storage",
            title: "Cold Storage Solutions",
            description: "Our expansive cold storage network is designed to preserve the integrity of highly sensitive goods. We operate state-of-the-art facilities across North America, equipped with redundant power systems and advanced climate control technologies.",
            image: "https://images.unsplash.com/photo-1553413077-190dd305871c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            features: [
                "-20°C to +8°C variable storage zones",
                "24/7 automated temperature monitoring",
                "HACCP and FDA compliant facilities",
                "Real-time pallet tracking systems",
                "Segregated pharmaceutical zones",
                "Redundant backup power generation"
            ]
        },
        {
            id: "transport",
            title: "Refrigerated Transport",
            description: "ArcticFlow operates one of the modern and reliable refrigerated transport fleets in the region. Our specialized reefers are constantly monitored from our central control tower, ensuring unbroken cold chain integrity during transit.",
            image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            features: [
                "Late-model reefer trucks",
                "Multi-temperature zone trailers",
                "Real-time GPS and telemetry tracking",
                "Continuous temperature logging",
                "Expedited nationwide routing",
                "Specialized driver qualifications"
            ],
            reverse: true
        },
        {
            id: "warehouse",
            title: "Warehouse Management",
            description: "Beyond simple storage, we offer comprehensive warehouse management solutions. Our advanced WMS seamlessly integrates with your ERP systems, providing complete transparency into your inventory from receiving to distribution.",
            image: "https://images.unsplash.com/photo-1586528116311-ad8ed7c663be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            features: [
                "High-density pallet racking",
                "Advanced inventory tracking (WMS)",
                "Efficient cross-docking operations",
                "Pick-and-pack fulfillment",
                "Customized reporting dashboards",
                "API integration capabilities"
            ]
        }
    ];

    return (
        <div className="bg-white">
            <PageHero
                title="Our Services"
                description="End-to-end temperature-controlled logistics capabilities designed to protect your sensitive cargo."
                bgImage="https://images.unsplash.com/photo-1519003722824-194d4455a60c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            />

            <div className="divide-y divide-slate-100">
                {services.map((service, index) => (
                    <ServiceSection key={index} {...service} />
                ))}
            </div>

            <CallToAction />
        </div>
    );
};

export default Services;
