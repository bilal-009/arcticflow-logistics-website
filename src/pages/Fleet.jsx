import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Truck, Warehouse, ThermometerSnowflake, Activity } from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import CallToAction from '../components/sections/CallToAction';

const FeatureCard = ({ icon, title, description, features, image }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 flex flex-col md:flex-row h-full group"
    >
        <div className="w-full md:w-2/5 relative overflow-hidden h-64 md:h-auto">
            <img
                src={image}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-primary/20" />
        </div>

        <div className="w-full md:w-3/5 p-8 lg:p-10 flex flex-col justify-center">
            <div className="bg-slate-50 w-14 h-14 rounded-xl flex items-center justify-center mb-6 shadow-sm">
                {icon}
            </div>
            <h3 className="text-2xl font-heading font-bold text-slate-900 mb-4">{title}</h3>
            <p className="text-slate-600 mb-8 leading-relaxed">
                {description}
            </p>

            <div className="mt-auto">
                <h4 className="font-semibold text-sm text-slate-900 uppercase tracking-wider mb-4">Core Specifications</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
                    {features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-slate-700 text-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent mr-3 shrink-0" />
                            {feature}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </motion.div>
);

const Fleet = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const infrastructureData = [
        {
            icon: <Truck className="h-7 w-7 text-accent" />,
            title: "Refrigerated Truck Fleet",
            description: "Our modern fleet consists of over 150 late-model refrigerated trucks equipped with redundant cooling systems. Each unit undergoes rigorous maintenance protocols to ensure zero downtime during critical transit paths.",
            image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            features: ["Multi-temp zones per trailer", "CARB compliant emission standards", "Air-ride suspension", "Anti-microbial interiors"]
        },
        {
            icon: <Warehouse className="h-7 w-7 text-accent" />,
            title: "Warehouse Facilities",
            description: "Strategically located near major shipping ports and transportation hubs, our 4 primary distribution centers offer rapid cross-docking capabilities and high-density storage solutions tailored for rapid order fulfillment.",
            image: "https://images.unsplash.com/photo-1586528116311-ad8ed7c663be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            features: ["4 Primary Distribution Hubs", "24/7 Security & Surveillance", "Automated sorter systems", "Secure access controls"]
        },
        {
            icon: <ThermometerSnowflake className="h-7 w-7 text-accent" />,
            title: "Cold Storage Units",
            description: "Precision-engineered storage environments capable of maintaining temperatures with an accuracy of ±0.5°C. Built for FDA compliance, these units secure high-value pharmaceuticals and deep-frozen food items alike.",
            image: "https://images.unsplash.com/photo-1553413077-190dd305871c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            features: ["Blast freezing tunnels", "Deep freeze (-20°C)", "Chilled staging areas (+8°C)", "Backup power generators"]
        },
        {
            icon: <Activity className="h-7 w-7 text-accent" />,
            title: "Monitoring Technology",
            description: "Our central command center utilizes satellite telematics to monitor global operations in real-time. Automated alerts notify our teams of temperature deviations milliseconds after they occur.",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            features: ["Real-time GPS tracking", "IoT temperature sensors", "Blockchain data logging", "Client data portal access"]
        }
    ];

    return (
        <div className="bg-slate-50 min-h-screen">
            <PageHero
                title="Fleet & Infrastructure"
                description="A look inside the physical and digital assets powering our premium logistics network."
                bgImage="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            />

            <section className="py-20 lg:py-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                    {infrastructureData.map((item, index) => (
                        <FeatureCard key={index} {...item} />
                    ))}
                </div>
            </section>

            <CallToAction />
        </div>
    );
};

export default Fleet;
