import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Package, Navigation, Thermometer, Clock, CheckCircle2 } from 'lucide-react';
import PageHero from '../components/layout/PageHero';

const Tracking = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [trackingNumber, setTrackingNumber] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const [trackingResult, setTrackingResult] = useState(null);

    const handleSearch = (e) => {
        e.preventDefault();
        if (!trackingNumber.trim()) return;

        setIsSearching(true);
        setTrackingResult(null);

        // Simulate API call
        setTimeout(() => {
            setTrackingResult({
                id: trackingNumber.toUpperCase(),
                status: "In Transit",
                origin: "Chicago, IL (Dist Center 2)",
                destination: "Dallas, TX",
                temp: "-18.5°C",
                eta: "Tomorrow, 14:30 CST",
                lastUpdate: "30 minutes ago",
                history: [
                    { status: 'Departed Hub', location: 'St. Louis, MO', time: 'Today, 08:15 CST', active: true },
                    { status: 'Arrived at Hub', location: 'St. Louis, MO', time: 'Today, 06:40 CST', active: true },
                    { status: 'In Transit', location: 'Springfield, IL', time: 'Yesterday, 22:30 CST', active: true },
                    { status: 'Picked Up', location: 'Chicago, IL', time: 'Yesterday, 14:00 CST', active: true },
                    { status: 'Label Created', location: 'Chicago, IL', time: 'Yesterday, 09:15 CST', active: true }
                ]
            });
            setIsSearching(false);
        }, 1500);
    };

    return (
        <div className="bg-slate-50 min-h-screen">
            <PageHero
                title="Track Shipment"
                description="Real-time visibility into your cold chain cargo assets."
                bgImage="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            />

            <section className="py-20 -mt-24 relative z-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Search Box */}
                    <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 mb-12">
                        <h2 className="text-2xl font-heading font-bold text-slate-900 mb-6 text-center">
                            Enter Tracking Number
                        </h2>
                        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
                            <div className="relative flex-grow">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                <input
                                    type="text"
                                    value={trackingNumber}
                                    onChange={(e) => setTrackingNumber(e.target.value)}
                                    placeholder="e.g. CLX203948"
                                    className="w-full pl-12 pr-4 py-4 rounded-lg border border-slate-300 focus:ring-2 focus:ring-accent focus:border-accent transition-colors outline-none text-lg text-slate-800 uppercase"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={isSearching}
                                className="px-8 py-4 bg-primary text-white font-medium rounded-lg hover:bg-slate-800 transition-colors shadow-lg flex items-center justify-center min-w-[160px]"
                            >
                                {isSearching ? (
                                    <span className="flex items-center gap-2">
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        Locating...
                                    </span>
                                ) : 'Track Cargo'}
                            </button>
                        </form>
                        <p className="text-center text-sm text-slate-500 mt-4">
                            Try tracking with <span className="font-mono bg-slate-100 px-2 py-1 rounded text-primary">CLX203948</span> for a demo.
                        </p>
                    </div>

                    {/* Results Area */}
                    {trackingResult && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden"
                        >
                            <div className="bg-primary p-6 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                <div>
                                    <h3 className="text-xl font-heading font-bold mb-1">
                                        Shipment #{trackingResult.id}
                                    </h3>
                                    <div className="flex items-center gap-2 text-accent bg-white/10 px-3 py-1 rounded-full text-sm font-medium w-fit">
                                        <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
                                        {trackingResult.status}
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-slate-300 text-sm mb-1">Estimated Delivery</p>
                                    <p className="font-semibold text-lg">{trackingResult.eta}</p>
                                </div>
                            </div>

                            <div className="p-6 lg:p-10">
                                {/* Metrics Grid */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 pb-8 border-b border-slate-100">
                                    <div className="space-y-1">
                                        <p className="text-slate-500 text-sm flex items-center gap-2"><Navigation size={14} /> Origin</p>
                                        <p className="font-medium text-slate-900">{trackingResult.origin}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-slate-500 text-sm flex items-center gap-2"><Navigation size={14} className="rotate-90" /> Destination</p>
                                        <p className="font-medium text-slate-900">{trackingResult.destination}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-slate-500 text-sm flex items-center gap-2"><Thermometer size={14} className="text-blue-500" /> Current Temp</p>
                                        <p className="font-bold text-blue-600 font-mono text-lg">{trackingResult.temp}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-slate-500 text-sm flex items-center gap-2"><Clock size={14} /> Last Update</p>
                                        <p className="font-medium text-slate-900">{trackingResult.lastUpdate}</p>
                                    </div>
                                </div>

                                {/* Timeline */}
                                <h4 className="font-heading font-semibold text-lg text-slate-900 mb-6 flex items-center gap-2">
                                    <Package className="text-slate-400" /> Transit History
                                </h4>

                                <div className="space-y-8 pl-4 border-l-2 border-slate-100 relative">
                                    {trackingResult.history.map((item, index) => (
                                        <div key={index} className="relative pl-6">
                                            <div className={`absolute -left-[25px] top-1 p-1 rounded-full bg-white border-2 
                        ${index === 0 ? 'border-accent text-accent' : 'border-slate-300 text-slate-300'}`}
                                            >
                                                <CheckCircle2 size={16} className={index === 0 ? "text-accent" : "text-slate-300 fill-slate-100"} />
                                            </div>
                                            <div>
                                                <h5 className={`font-semibold ${index === 0 ? 'text-slate-900' : 'text-slate-700'}`}>
                                                    {item.status} - {item.location}
                                                </h5>
                                                <p className="text-slate-500 text-sm mt-1">{item.time}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                            </div>
                        </motion.div>
                    )}

                </div>
            </section>
        </div>
    );
};

export default Tracking;
