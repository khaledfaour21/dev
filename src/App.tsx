import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
// import Navbar from "./components/Navbar";
import HomeEn from "./pages/HomeEn";
import HomeAr from "./pages/HomeAr";
import WhatsappAr from "./pages/WhatsappAr";
import WhatsappEn from "./pages/WhatsappEn";
import BlogEn from "./pages/BlogEn";
import BlogAr from "./pages/BlogAr";
import LinkedinEn from "./pages/LinkedinEn";
import LinkedinAr from "./pages/LinkedinAr";


export default function App() {
  const location = useLocation();
  const lang = location.pathname.includes("/en/") ? "en" : "ar";
  return (
    <>
    {/*<Navbar lang={lang} />*/}
    <Routes>
      {/* Landing Pages */}
      <Route path="/email/" element={<HomeAr />} />
      <Route path="/email/en/" element={<HomeEn />} />

      {/* Whatsapp Pages */}
      <Route path="/whatsapp/" element={<WhatsappAr />} />
      <Route path="/whatsapp/en/" element={<WhatsappEn />} />

      {/* Linkedin Pages */}
      <Route path="/linkedin/" element={<LinkedinAr />} />
      <Route path="/linkedin/en/" element={<LinkedinEn />} />

      {/* Blog Pages */}
      <Route path="/blog/" element={<BlogAr />} />
      <Route path="/blog/en/" element={<BlogEn />} />

      {/* Redirect all unknown routes to Arabic Landing Page */}
      <Route path="*" element={<Navigate to="/email/" replace />} />
    </Routes>
    </>
  );
}
