import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const Testimonials = () => {
    const testimonials = [
        {
            quote: "ArcticFlow's cold chain transport kept our pharmaceutical shipments perfectly controlled across a 2,000-mile route. Their compliance standards are exactly what we needed.",
            author: "Sarah Jenkins",
            title: "Operations Director",
            company: "BioMed Pharmaceuticals",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
        },
        {
            quote: "Switching to their warehouse management system reduced our inventory spoilage by 40% in the first quarter. The real-time visibility into temperature zones is a game changer.",
            author: "Marcus Chen",
            title: "Supply Chain Manager",
            company: "FreshFoods National",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
        },
        {
            quote: "During peak season, we rely heavily on their refrigerated fleet and cross-docking capabilities. They scale with our demands seamlessly and never compromise on quality.",
            author: "Elena Rodriguez",
            title: "VP of Logistics",
            company: "Global Retailers Inc.",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
        }
    ];

    return (
        <section className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-primary font-semibold tracking-wide uppercase text-sm mb-3"
                    >
                        Client Success
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-6"
                    >
                        Trusted by Industry Leaders
                    </motion.h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 flex flex-col h-full relative"
                        >
                            <Quote className="absolute top-6 right-6 text-slate-100 h-16 w-16 -z-0" />
                            <div className="relative z-10 flex-grow">
                                <p className="text-slate-700 italic mb-8 relative z-10 text-lg leading-relaxed">
                                    "{item.quote}"
                                </p>
                            </div>

                            <div className="flex items-center gap-4 mt-auto border-t border-slate-100 pt-6">
                                <img
                                    src={item.image}
                                    alt={item.author}
                                    className="w-12 h-12 rounded-full object-cover shadow-sm ring-2 ring-slate-50"
                                />
                                <div>
                                    <h4 className="font-heading font-bold text-slate-900">{item.author}</h4>
                                    <p className="text-slate-500 text-sm">{item.title}, {item.company}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Testimonials;
