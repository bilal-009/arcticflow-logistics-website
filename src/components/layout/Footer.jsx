import { Link } from 'react-router-dom';
import { Snowflake, MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-primary text-slate-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">

                    {/* Brand Info */}
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center gap-2 text-white">
                            <Snowflake className="h-8 w-8 text-accent" />
                            <span className="font-heading font-bold text-2xl tracking-tight">ArcticFlow</span>
                        </Link>
                        <p className="text-sm leading-relaxed mt-4">
                            Temperature-controlled logistics and cold chain solutions. Delivering reliable pharmaceutical, food, and retail supply chains since 2016.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                <Linkedin size={20} />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                <Instagram size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-heading font-semibold text-lg mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link to="/about" className="hover:text-accent transition-colors">About Us</Link></li>
                            <li><Link to="/services" className="hover:text-accent transition-colors">Our Services</Link></li>
                            <li><Link to="/industries" className="hover:text-accent transition-colors">Industries Served</Link></li>
                            <li><Link to="/fleet" className="hover:text-accent transition-colors">Fleet & Facilities</Link></li>
                            <li><Link to="/tracking" className="hover:text-accent transition-colors">Track Shipment</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-white font-heading font-semibold text-lg mb-4">Core Services</h3>
                        <ul className="space-y-2">
                            <li><Link to="/services" className="hover:text-accent transition-colors">Cold Storage</Link></li>
                            <li><Link to="/services" className="hover:text-accent transition-colors">Refrigerated Transport</Link></li>
                            <li><Link to="/services" className="hover:text-accent transition-colors">Warehouse Management</Link></li>
                            <li><Link to="/services" className="hover:text-accent transition-colors">Supply Chain Consulting</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white font-heading font-semibold text-lg mb-4">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-accent shrink-0 mt-1" size={18} />
                                <span className="text-sm">Head Office<br />Chicago, Illinois</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-accent shrink-0" size={18} />
                                <span className="text-sm">+1 (312) 555-0134</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="text-accent shrink-0" size={18} />
                                <span className="text-sm">contact@arcticflowlogistics.com</span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
                    <p>© {currentYear} ArcticFlow Logistics. All rights reserved.</p>
                    <div className="flex space-x-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
