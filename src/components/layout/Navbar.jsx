import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Snowflake } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    const toggleMenu = () => setIsOpen(!isOpen);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: 'Fleet', path: '/fleet' },
        { name: 'Industries', path: '/industries' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${isScrolled
                    ? 'bg-white/90 backdrop-blur-md shadow-lg py-2'
                    : 'bg-primary text-white py-4'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-12">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="flex items-center gap-2">
                            <Snowflake className={`h-8 w-8 ${isScrolled ? 'text-primary' : 'text-accent'}`} />
                            <span className={`font-heading font-bold text-2xl tracking-tight ${isScrolled ? 'text-primary' : 'text-white'}`}>
                                ArcticFlow
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`font-medium transition-colors hover:text-accent ${location.pathname === link.path
                                        ? 'text-accent'
                                        : isScrolled
                                            ? 'text-slate-700'
                                            : 'text-slate-200'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Call to action & Phone (Desktop) */}
                    <div className="hidden md:flex items-center space-x-4">
                        <div className={`flex items-center gap-2 text-sm font-semibold ${isScrolled ? 'text-slate-800' : 'text-slate-100'}`}>
                            <Phone size={16} className="text-accent" />
                            <span>(312) 555-0134</span>
                        </div>
                        <Link
                            to="/quote"
                            className="px-5 py-2.5 rounded-md bg-accent text-white font-medium hover:bg-orange-600 transition-colors shadow-md"
                        >
                            Get Quote
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={toggleMenu}
                            className={`p-2 rounded-md ${isScrolled ? 'text-primary' : 'text-white'} hover:bg-slate-200/20`}
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100">
                    <div className="px-4 py-4 space-y-1 flex flex-col">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`block px-3 py-3 rounded-md text-base font-medium ${location.pathname === link.path
                                        ? 'bg-slate-50 text-accent'
                                        : 'text-slate-700 hover:bg-slate-50 hover:text-accent'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="pt-4 mt-2 border-t border-slate-100 flex flex-col gap-3 px-3">
                            <div className="flex items-center gap-2 text-slate-600 font-medium">
                                <Phone size={18} className="text-accent" />
                                <span>(312) 555-0134</span>
                            </div>
                            <Link
                                to="/quote"
                                className="w-full text-center px-4 py-3 rounded-md bg-accent text-white font-medium hover:bg-orange-600"
                            >
                                Get a Quote
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
