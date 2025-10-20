import React from "react";
type NavbarProps = {
  lang: 'ar' | 'en';
};

export default function Navbar({ lang }: NavbarProps) {
  return (
    <nav className="navbar bg-base-100/80 backdrop-blur-lg rounded-none ml-0 mr-0 sm:mx-4 lg:mx-auto max-w-6xl shadow-lg fixed top-0 left-0 right-0 z-50 flex justify-between px-4">
      <div className="flex items-center gap-3 ml-2">
        <img src="/vibereach-logo.png" alt="VibeReach Logo" className="w-11" />
        <a
          className={`text-xl sm:text-2xl lg:text-3xl font-semibold poppins gradient-text tracking-tight ${
            lang === 'ar' ? 'font-extrabold' : ''
          }`}
        >
          {lang === 'ar' ? 'فايب ريتش' : 'VibeReach'}
        </a>
      </div>
      <ul className="menu menu-horizontal gap-2 px-1 hidden lg:flex text-lg font-medium">
        <li>
          <a href="#how-it-works" className="hover:bg-base-200 rounded-btn transition-colors px-2">
            {lang === 'ar' ? 'كيف تعمل' : 'How it works'}
          </a>
        </li>
        <li>
          <a href="#features" className="hover:bg-base-200 rounded-btn transition-colors px-2">
            {lang === 'ar' ? 'الميزات' : 'Features'}
          </a>
        </li>
        <li>
          <a href="#cta" className="hover:bg-base-200 rounded-btn transition-colors px-2">
            {lang === 'ar' ? 'كل شيء عن النسخة التجريبية' : 'All About the Beta'}
          </a>
        </li>
      </ul>
      <div className="navbar-end gap-2 flex items-center">
        <button className="btn btn-ghost btn-sm md:btn-md mx-1 md:mx-2">{lang === 'ar' ? 'EN' : 'ع'}</button>
        <a href="#early-access" className="btn btn-primary text-lg px-6 hidden md:inline-flex">
          {lang === 'ar' ? 'احصل على وصول مبكر' : 'Get Early Access'}
        </a>
        <div className="dropdown dropdown-end lg:hidden">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100/90 backdrop-blur-lg rounded-box z-[1] mt-3 w-52 p-2 shadow-xl border border-base-300"
          >
            <li>
              <a href="#how-it-works" className="text-base font-medium py-3">
                {lang === 'ar' ? 'كيف تعمل' : 'How it works'}
              </a>
            </li>
            <li>
              <a href="#features" className="text-base font-medium py-3">
                {lang === 'ar' ? 'الميزات' : 'Features'}
              </a>
            </li>
            <li>
              <a href="#cta" className="text-base font-medium py-3">
                {lang === 'ar' ? 'كل شيء عن النسخة التجريبية' : 'All About the Beta'}
              </a>
            </li>
            <li className="mt-2 pt-2 border-t border-base-300">
              <a href="#early-access" className="btn btn-primary btn-sm w-full">
                {lang === 'ar' ? 'احصل على وصول مبكر' : 'Get Early Access'}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
