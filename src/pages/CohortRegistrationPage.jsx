import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const FONT_STACK =
  "'Product Sans', 'Google Sans', Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

export default function CohortRegistrationPage() {
  return (
    <div
      className="min-h-screen bg-[#FAFAFA] text-[#090909] selection:bg-black selection:text-white flex flex-col font-product-sans"
      style={{ fontFamily: FONT_STACK }}
    >
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-5 sm:px-8 pt-24 pb-16 text-center">
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#090909] leading-tight font-product-sans">
          Registrations Opening Soon
        </h1>
      </main>

      <Footer />
    </div>
  );
}
