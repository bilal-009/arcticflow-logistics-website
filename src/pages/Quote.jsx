import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, CheckCircle2 } from 'lucide-react';
import PageHero from '../components/layout/PageHero';

const Quote = () => {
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
            setTimeout(() => setFormStatus('idle'), 4000);
        }, 1500);
    };

    return (
        <div className="bg-slate-50 min-h-screen pb-20">
            <PageHero
                title="Request a Custom Quote"
                description="Tell us about your logistical needs, and our planning team will engineer the optimal cold chain solution."
                bgImage="https://images.unsplash.com/photo-1586528116311-ad8ed7c663be?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            />

            <section className="py-20 -mt-16 relative z-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
                        <div className="bg-primary/5 p-6 md:p-10 border-b border-slate-100 flex items-center gap-4">
                            <div className="bg-white p-3 rounded-xl shadow-sm">
                                <Calculator className="text-accent" size={28} />
                            </div>
                            <div>
                                <h2 className="text-2xl font-heading font-bold text-slate-900">Project Requirements</h2>
                                <p className="text-slate-600 text-sm mt-1">Please provide accurate details for the most precise estimate.</p>
                            </div>
                        </div>

                        <div className="p-6 md:p-10">
                            {formStatus === 'success' ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="bg-green-50 text-green-800 p-8 rounded-xl border border-green-200 text-center py-16"
                                >
                                    <CheckCircle2 size={64} className="mx-auto text-green-500 mb-6" />
                                    <h3 className="text-3xl font-heading font-bold mb-4">Quote Request Received!</h3>
                                    <p className="text-lg">Thank you for considering ArcticFlow. An account manager will review your requirements and contact you within 1 business day.</p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-8">

                                    {/* Company Info */}
                                    <div>
                                        <h3 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-100">1. Contact Information</h3>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-slate-700 mb-2">Full Name *</label>
                                                <input type="text" required className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-accent focus:border-accent outline-none bg-slate-50 focus:bg-white" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-slate-700 mb-2">Business Email *</label>
                                                <input type="email" required className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-accent focus:border-accent outline-none bg-slate-50 focus:bg-white" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-slate-700 mb-2">Company Name *</label>
                                                <input type="text" required className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-accent focus:border-accent outline-none bg-slate-50 focus:bg-white" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                                                <input type="tel" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-accent focus:border-accent outline-none bg-slate-50 focus:bg-white" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Shipment Details */}
                                    <div>
                                        <h3 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-100">2. Shipment Details</h3>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-slate-700 mb-2">Service Required *</label>
                                                <select required className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-accent focus:border-accent outline-none bg-slate-50 focus:bg-white text-slate-700">
                                                    <option value="">Select Service...</option>
                                                    <option>Refrigerated Transport (FTL)</option>
                                                    <option>Refrigerated Transport (LTL)</option>
                                                    <option>Cold Storage & Warehousing</option>
                                                    <option>Integrated Supply Chain / Consulting</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-slate-700 mb-2">Industry Sector *</label>
                                                <select required className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-accent focus:border-accent outline-none bg-slate-50 focus:bg-white text-slate-700">
                                                    <option value="">Select Industry...</option>
                                                    <option>Food & Grocery</option>
                                                    <option>Pharmaceuticals (GDP)</option>
                                                    <option>Agriculture / Floral</option>
                                                    <option>Retail / Cosmetics</option>
                                                    <option>Other</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-slate-700 mb-2">Origin City/Zip</label>
                                                <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-accent focus:border-accent outline-none bg-slate-50 focus:bg-white" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-slate-700 mb-2">Destination City/Zip</label>
                                                <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-accent focus:border-accent outline-none bg-slate-50 focus:bg-white" />
                                            </div>
                                            <div className="sm:col-span-2">
                                                <label className="block text-sm font-medium text-slate-700 mb-2">Target Temperature Range</label>
                                                <div className="flex gap-4">
                                                    <label className="flex items-center gap-2 cursor-pointer bg-slate-50 p-3 rounded-md border border-slate-200 flex-1 hover:bg-slate-100">
                                                        <input type="radio" name="temp" value="frozen" className="text-accent focus:ring-accent" />
                                                        <span className="text-sm font-medium">Frozen (&lt; 0°C)</span>
                                                    </label>
                                                    <label className="flex items-center gap-2 cursor-pointer bg-slate-50 p-3 rounded-md border border-slate-200 flex-1 hover:bg-slate-100">
                                                        <input type="radio" name="temp" value="chilled" className="text-accent focus:ring-accent" />
                                                        <span className="text-sm font-medium">Chilled (2°C to 8°C)</span>
                                                    </label>
                                                    <label className="flex items-center gap-2 cursor-pointer bg-slate-50 p-3 rounded-md border border-slate-200 flex-1 hover:bg-slate-100">
                                                        <input type="radio" name="temp" value="controlled" className="text-accent focus:ring-accent" />
                                                        <span className="text-sm font-medium">Controlled (15°C to 25°C)</span>
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Additional details */}
                                    <div>
                                        <h3 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-100">3. Additional Information</h3>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">Describe your shipment volume, frequency, and specific requirements *</label>
                                        <textarea required rows="4" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-accent focus:border-accent outline-none bg-slate-50 focus:bg-white resize-none"></textarea>
                                    </div>

                                    <div className="pt-4 border-t border-slate-100 space-y-4">
                                        <p className="text-xs text-slate-500">
                                            By submitting this form, you agree to ArcticFlow Logistics' terms and privacy policy regarding data collection for quoting purposes.
                                        </p>
                                        <button
                                            type="submit"
                                            disabled={formStatus === 'submitting'}
                                            className="w-full sm:w-auto px-10 py-4 bg-accent text-white font-medium rounded-lg hover:bg-orange-600 transition-colors shadow-lg shadow-accent/20 text-lg disabled:bg-slate-400 disabled:cursor-not-allowed"
                                        >
                                            {formStatus === 'submitting' ? 'Processing Request...' : 'Submit Quote Request'}
                                        </button>
                                    </div>

                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Quote;
