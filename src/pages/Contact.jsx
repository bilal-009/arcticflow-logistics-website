import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import PageHero from '../components/layout/PageHero';

const ContactInfoCard = ({ icon, title, details }) => (
    <div className="flex items-start gap-4">
        <div className="bg-slate-100 p-3 rounded-lg text-accent shrink-0">
            {icon}
        </div>
        <div>
            <h4 className="font-heading font-semibold text-slate-900 mb-1">{title}</h4>
            <div className="text-slate-600 text-sm space-y-1">
                {details.map((detail, idx) => (
                    <p key={idx}>{detail}</p>
                ))}
            </div>
        </div>
    </div>
);

const Contact = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [formStatus, setFormStatus] = useState('idle');

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormStatus('submitting');
        setTimeout(() => {
            setFormStatus('success');
            e.target.reset();
            setTimeout(() => setFormStatus('idle'), 3000);
        }, 1500);
    };

    return (
        <div className="bg-slate-50 min-h-screen pb-20">
            <PageHero
                title="Contact Us"
                description="Our logistics experts are available 24/7 to support your supply chain directly."
                bgImage="https://images.unsplash.com/photo-1578575437130-527eed3abbec?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-30">
                <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden flex flex-col lg:flex-row">

                    {/* Contact Details Side */}
                    <div className="w-full lg:w-1/3 bg-primary p-10 lg:p-12 text-white relative overflow-hidden">
                        <div className="absolute -bottom-24 -right-24 bg-white/5 w-64 h-64 rounded-full blur-3xl"></div>

                        <h3 className="text-3xl font-heading font-bold mb-8 relative z-10">Get in Touch</h3>

                        <div className="space-y-8 relative z-10">
                            <ContactInfoCard
                                icon={<MapPin size={24} />}
                                title="Global Headquarters"
                                details={["1200 Logistics Way", "Suite 400", "Chicago, Illinois 60601"]}
                            />
                            <ContactInfoCard
                                icon={<Phone size={24} />}
                                title="Phone Support"
                                details={["+1 (312) 555-0134 (Main)", "+1 (800) 555-COLD (Toll-Free)"]}
                            />
                            <ContactInfoCard
                                icon={<Mail size={24} />}
                                title="Email Directory"
                                details={["contact@arcticflowlogistics.com", "quotes@arcticflowlogistics.com"]}
                            />
                            <ContactInfoCard
                                icon={<Clock size={24} />}
                                title="Operating Hours"
                                details={["Dispatch: 24/7/365", "Office: Mon - Fri, 8AM - 6PM CST"]}
                            />
                        </div>
                    </div>

                    {/* Contact Form Side */}
                    <div className="w-full lg:w-2/3 p-10 lg:p-12">
                        <h3 className="text-2xl font-heading font-bold text-slate-900 mb-6">Send us a Message</h3>
                        <p className="text-slate-600 mb-8">Fill out the form below and one of our logistics coordinators will respond within 2 hours.</p>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                                    <input type="text" id="name" required className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-accent focus:border-accent transition-colors outline-none bg-slate-50 focus:bg-white" placeholder="John Doe" />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                                    <input type="email" id="email" required className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-accent focus:border-accent transition-colors outline-none bg-slate-50 focus:bg-white" placeholder="john@company.com" />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="company" className="block text-sm font-medium text-slate-700 mb-2">Company Name</label>
                                    <input type="text" id="company" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-accent focus:border-accent transition-colors outline-none bg-slate-50 focus:bg-white" placeholder="Your Company Ltd" />
                                </div>
                                <div>
                                    <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
                                    <select id="subject" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-accent focus:border-accent transition-colors outline-none bg-slate-50 focus:bg-white text-slate-700">
                                        <option>General Inquiry</option>
                                        <option>Careers</option>
                                        <option>Billing & Support</option>
                                        <option>Partnerships</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Your Message</label>
                                <textarea id="message" rows="5" required className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-accent focus:border-accent transition-colors outline-none bg-slate-50 focus:bg-white resize-none" placeholder="How can we help you?"></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={formStatus === 'submitting'}
                                className="w-full sm:w-auto px-8 py-4 bg-accent text-white font-medium rounded-lg hover:bg-orange-600 transition-colors shadow-lg shadow-accent/20 flex items-center justify-center gap-2 disabled:bg-slate-400"
                            >
                                {formStatus === 'submitting' ? 'Sending...' : formStatus === 'success' ? 'Message Sent!' : (
                                    <>Send Message <Send size={18} /></>
                                )}
                            </button>
                        </form>
                    </div>

                </div>
            </div>

            {/* Map Section */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-12 overflow-hidden rounded-2xl shadow-lg border border-slate-100 max-w-7xl h-96">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d190256.0986938991!2d-87.87223946445524!3d41.83339250000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e2c3cd0f4cbed%3A0xafe0a6ad09c0c000!2sChicago%2C%20IL!5e0!3m2!1sen!2sus!4v1709400000000!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Headquarters Map"
                ></iframe>
            </div>

        </div>
    );
};

export default Contact;
