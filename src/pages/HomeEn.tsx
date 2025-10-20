import React from "react";

export default function HomeEn() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-base-200 to-base-300">


      {/* Hero Section */}
      <main className="container mx-auto px-6 py-16 bg-stars container-custom relative pt-24 max-w-7xl">
        <div className="hero min-h-[85vh] relative">
          <div className="hero-content flex-col lg:flex-row-reverse gap-16 max-w-7xl pt-14 lg:pt-0 relative z-10">
            <div className="flex-1 flex justify-center order-1 lg:order-none mobile-hero-image-container">
              <img src="/hero.webp" alt="Hero" className="w-full max-w-md lg:max-w-none mobile-hero-image" />
            </div>
            <div className="flex-1 text-center lg:text-left mobile-hero-content">
              <div className="badge badge-primary badge-outline text-base p-3 mb-4 hidden md:inline-flex product-sans">
                🚀 B2B OUTREACH REVOLUTION
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold gradient-text mb-6 leading-tight product-sans">
                Turn Cold Emails Into <span className="text-primary">Hot Leads</span>
              </h1>
              <p className="text-xl text-base-content/80 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0 product-sans">
                Personalized Outreach at Scale...<br />
                Send tailored cold emails that land in the inbox, not spam. Segment your leads, personalize messages with dynamic fields, and schedule campaigns — all while tracking opens, clicks, replies, and conversions in one place.
              </p>

              {/* Benefits Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 product-sans">
                <div className="flex items-center gap-3 hidden md:inline-flex">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <i className="fas fa-brain text-primary" />
                  </div>
                  <span className="">Move on numbers</span>
                </div>
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                    <i className="fas fa-chart-line text-secondary" />
                  </div>
                  <span className="">Outreach at Scale</span>
                </div>
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                    <i className="fas fa-clock text-accent" />
                  </div>
                  <span className="">Save 10+ Hours Weekly</span>
                </div>
                <div className="flex items-center gap-3 hidden md:inline-flex">
                  <div className="w-10 h-10 bg-info/10 rounded-full flex items-center justify-center">
                    <i className="fas fa-bullseye text-info" />
                  </div>
                  <span className="">Reach your leads inbox</span>
                </div>
              </div>

              {/* Call to Action */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start product-sans">
                <a href="#early-access" className="btn btn-primary btn-lg gap-2 hover:scale-105 transition-transform shadow-lg">
                  <i className="fas fa-rocket" />
                  Join Waitlist
                </a>
                <a href="https://gataraai.zohobookings.com/#/ceo-call" className="btn btn-outline btn-lg gap-2 mobile-visible-btn">
                  <i className="fas fa-play" />
                  Book Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
