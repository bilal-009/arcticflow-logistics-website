import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Apple, Pill, ShoppingBag, Leaf } from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import CallToAction from '../components/sections/CallToAction';

const IndustrySection = ({ icon, title, description, paragraphs, imageSrc }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100"
    >
        <div className="h-64 relative overflow-hidden">
            <img src={imageSrc} alt={title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                <div className="flex items-center gap-4 text-white">
                    <div className="bg-accent/90 p-3 rounded-lg backdrop-blur-sm">
                        {icon}
                    </div>
                    <h2 className="text-3xl font-heading font-bold">{title}</h2>
                </div>
            </div>
        </div>

        <div className="p-8 lg:p-10 space-y-6">
            <p className="text-lg font-medium text-slate-800 border-l-4 border-accent pl-4">
                {description}
            </p>
            <div className="text-slate-600 space-y-4">
                {paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                ))}
            </div>
        </div>
    </motion.div>
);

const Industries = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const industriesData = [
        {
            icon: <Apple size={32} />,
            title: "Food & Beverage",
            description: "Preserving peak freshness from farm to table with uncompromising temperature standards.",
            imageSrc: "https://images.unsplash.com/photo-1605370213038-f9cfd0bb8de5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            paragraphs: [
                "In the food and beverage sector, margins are tight and shelf life is everything. ArcticFlow Logistics partners with major agricultural producers, dairy distributors, and grocery retailers to ensure perishable goods arrive in pristine condition.",
                "Our specialized cooling protocols prevent premature ripening and spoilage, utilizing distinct temperature zones for produce, dairy, frozen meats, and delicate baked goods. Furthermore, our strict sanitation procedures eliminate the risk of cross-contamination.",
                "By leveraging our predictive routing algorithms, we minimize transit times for fresh goods, securing an extended shelf life for your products and enhancing ultimate consumer satisfaction."
            ]
        },
        {
            icon: <Pill size={32} />,
            title: "Pharmaceuticals",
            description: "Regulatory compliant biopharma logistics engineered for zero-defect tolerance.",
            imageSrc: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            paragraphs: [
                "The transportation of life-saving medications and vaccines leaves no room for error. ArcticFlow maintains rigorous GDP (Good Distribution Practice) compliant operations with specialized vehicles mapping to tightly controlled temperature ranges (e.g., 2°C to 8°C).",
                "We employ active data loggers logging thermal data securely to the blockchain, providing regulators and healthcare providers with irrefutable proof of cold chain integrity. Our drivers undergo extensive training in handling hazardous biological materials and emergency recovery procedures.",
                "From clinical trial samples to mass-market vaccine distributions, our dedicated pharma-fleet stands ready to support vital healthcare supply chains across the continent."
            ]
        },
        {
            icon: <ShoppingBag size={32} />,
            title: "Retail Distribution",
            description: "Agile, just-in-time logistics supporting fast-moving consumer goods.",
            imageSrc: "https://images.unsplash.com/photo-1555529771-835f59bfc5de?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            paragraphs: [
                "Modern retail requires remarkable flexibility. Seasonal peaks, promotional rollouts, and rapidly shifting consumer trends demand a logistics partner capable of sudden scalability. ArcticFlow provides high-velocity cross-docking and regional distribution tailored for big box retailers and boutique chains alike.",
                "We handle cosmetic products requiring climate control, high-value electronics requiring secure handling, and general retail goods requiring optimized consolidation. Our direct-to-store delivery programs eliminate the need for intermediary staging, reducing capital tied up in inventory.",
                "With precise delivery windows scheduled dynamically, we ensure your store associates can plan labor effectively around incoming shipments."
            ]
        },
        {
            icon: <Leaf size={32} />,
            title: "Agriculture & Floral",
            description: "Delivering vibrant, stress-free agricultural products spanning thousands of miles.",
            imageSrc: "https://images.unsplash.com/photo-1628189851722-4c28f6e80b6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            paragraphs: [
                "The floral and live plant industry faces unique logistical hurdles where even slight heat stress can destroy product value entirely. ArcticFlow utilizes specialized humidity-controlled trailers that mitigate dehydration during extended transits.",
                "We support seasonal agricultural surges, rapidly deploying temporary cooling infrastructure and expanded trailer pools during regional harvests. Our custom rack-loading methodologies maximize trailer capacity while preventing crushing or physical damage.",
                "Our expertise guarantees that orchids from tropical climates or seasonal berries from coastal farms arrive with the same vibrant quality as the day they were harvested."
            ]
        }
    ];

    return (
        <div className="bg-slate-50 min-h-screen">
            <PageHero
                title="Industries Served"
                description="Specialized logistical expertise across highly regulated and time-sensitive vertical markets."
                bgImage="https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            />

            <section className="py-20 lg:py-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        {industriesData.map((data, idx) => (
                            <IndustrySection key={idx} {...data} />
                        ))}
                    </div>
                </div>
            </section>

            <CallToAction />
        </div>
    );
};

export default Industries;
