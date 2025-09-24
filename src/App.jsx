import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.js';

import {Container } from "react-bootstrap";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import './current.css';

import AppNavbar from "./HeadNavbar";
import Home from './Home';
import About from './About';
import Contact from './Contact';
import Services from './Services';
import Footer from './Footer';
function App() {
  return (
    <>
        <AppNavbar />
        
        <Container className="mt-5">
            <Routes>
               <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/Services" element={<Services />} />
                <Route path="*" element={<Navigate to="/" replace />} />
                
            </Routes>
        </Container>
        
        <Footer />
    </>
  );
}

export default App;