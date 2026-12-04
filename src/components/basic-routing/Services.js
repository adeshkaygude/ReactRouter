import React from 'react';
import { MenuLink } from './Header';
import { Route, Routes } from 'react-router';
import Designing from './Designing';
import Legal from './Legal';
import Marketing from './Marketing';
import NotFound from './NotFound';
const Services = () => {
    return ( 
        <>
        <h3>Welcome to Services</h3>
        <p>{"Services content".repeat(90)}</p>
        <hr />
        <MenuLink end to="/services">Designing</MenuLink>
        <MenuLink to="/services/marketing">Marketing</MenuLink>
        <MenuLink to="/services/legal">Legal</MenuLink>

        <section>
            <Routes>
                <Route index element={<Designing/>} />
                <Route path="legal" element={<Legal/>} />
                <Route path='marketing' element = {<Marketing/>} />
                <Route path="*" element={<NotFound/>} />
            </Routes>
        </section>
        </>
     );
};
 
export default Services;