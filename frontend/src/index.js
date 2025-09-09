// import React from 'react';

// import ReactDOM from 'react-dom/client';
// import {BrowserRouter, Routes, Route} from 'react-router-dom';
// import './index.css';
// import HomePage from './landing_page/home/HomePage';
// import Signup from './landing_page/signup/Signup';
// import AboutPage from './landing_page/about/AboutPage';
// import ProductPage from './landing_page/products/ProductPage';
// import PricingPage from './landing_page/pricing/PricingPage';
// import SupportPage from './landing_page/support/SupportPage';
// import Navbar from './landing_page/Navbar';
// import Footer from './landing_page/Footer';
// import NotFound from './landing_page/NotFound';
// import Dashboard from './dash/dash';






// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//     <BrowserRouter>
//     <Navbar/>
//     <Routes>
//       <Route path='/' element={<HomePage/>}/>
//        <Route path='/signup' element={<Signup/>}/>
//        <Route path='/dash' element={<Dashboard/>}/> 
       
//         <Route path='/about' element={<AboutPage/>}/>
//          <Route path='/product' element={<ProductPage/>}/>
//           <Route path='/pricing' element={<PricingPage/>}/>
//            <Route path='/support' element={<SupportPage/>}/>
//            <Route path='/*' element={<NotFound/>}/>
          


//       </Routes>
//       <Footer/>
//       </BrowserRouter>
// );

import React from 'react';
import ReactDOM from 'react-dom/client';
// Make sure to import Outlet from react-router-dom
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'; 
import './index.css';
import HomePage from './landing_page/home/HomePage';
import Signup from './landing_page/signup/Signup';
import AboutPage from './landing_page/about/AboutPage';
import ProductPage from './landing_page/products/ProductPage';
import PricingPage from './landing_page/pricing/PricingPage';
import SupportPage from './landing_page/support/SupportPage';
import Navbar from './landing_page/Navbar';
import Footer from './landing_page/Footer';
import NotFound from './landing_page/NotFound';
import Dashboard from './dash/dash';

// This is our new Layout component for all public-facing pages
const PublicLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet /> {/* This special component will render the correct page (HomePage, AboutPage, etc.) */}
      <Footer />
    </>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* All public pages are now nested inside the PublicLayout route */}
        <Route element={<PublicLayout />}>
          <Route path='/' element={<HomePage />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/about' element={<AboutPage />} />
          <Route path='/product' element={<ProductPage />} />
          <Route path='/pricing' element={<PricingPage />} />
          <Route path='/support' element={<SupportPage />} />
        </Route>

        {/* The Dashboard route is now separate and has no Navbar or Footer */}
        {/* The "/*" is important to make your dashboard's internal links work! */}
        <Route path="/dash/*" element={<Dashboard />} />
        
        {/* This is a catch-all for any page that doesn't exist */}
        <Route path='*' element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);