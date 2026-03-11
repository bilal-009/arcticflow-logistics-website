import React, { useEffect } from 'react';
import Hero from '../components/sections/Hero';
import ServicesOverview from '../components/sections/ServicesOverview';
import Stats from '../components/sections/Stats';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import Testimonials from '../components/sections/Testimonials';
import CallToAction from '../components/sections/CallToAction';

const Home = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div>
            <Hero />
            <Stats />
            <ServicesOverview />
            <WhyChooseUs />
            <Testimonials />
            <CallToAction />
        </div>
    );
};

export default Home;
