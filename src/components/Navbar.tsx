import React from "react";
type NavbarProps = {
  lang: 'ar' | 'en';
};

export default function Navbar({ lang }: NavbarProps) {
  return (
        // <!-- Responsive Sticky Navbar -->
<div class="navbar bg-base-100/80 backdrop-blur-lg rounded-none ml-0 mr-0 sm:mx-4 lg:mx-auto max-w-6xl shadow-lg fixed top-0 left-0 right-0 z-50 mobile-navbar">
    {/*<!-- Logo/Brand - Left side -->*/}
    <div class="navbar-start">
        {/*<!-- Logo container with your styling but adapted for navbar -->*/}
        <div class="flex items-center gap-3 ml-2">
            <img src="/static/vibereach-logo.png" alt="VibeReach Logo" class="w-11">
            <a class="text-xl sm:text-2xl lg:text-3xl font-semibold poppins gradient-text tracking-tight">
                Vibe<span class="font-bold">Reach</span>
            </a>
        </div>
    </div>
    
    {/*<!-- Desktop menu - Center -->*/}
    <div class="navbar-center hidden lg:flex">
        <ul class="menu menu-horizontal gap-2 px-1">
            <li><a href="#how-it-works" class="text-lg font-medium hover:bg-base-200 rounded-btn transition-colors">How it works</a></li>
            <li><a href="#features" class="text-lg font-medium hover:bg-base-200 rounded-btn transition-colors">Features</a></li>
            <li><a href="#cta" class="text-lg font-medium hover:bg-base-200 rounded-btn transition-colors">All About the Beta</a></li>
        </ul>
    </div>
    
    {/*<!-- Right side - CTA Button + Mobile Menu -->*/}
    <div class="navbar-end gap-2">
        {/*<!-- Arabic Toggle Button - Always visible next to hamburger on mobile -->*/}
        <button class="btn btn-ghost btn-sm md:btn-md mx-1 md:mx-2">
            ع
        </button>

        {/*<!-- CTA Button - hidden on very small screens, visible on sm and up -->*/}
        <a href="#early-access" class="btn btn-primary text-lg px-6 hidden md:inline-flex">Get Early Access</a>
    
        {/*<!-- Mobile hamburger menu -->*/}
        <div class="dropdown dropdown-end lg:hidden">
            <div tabindex="0" role="button" class="btn btn-ghost btn-circle">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h8m-8 6h16" />
                </svg>
            </div>
            {/*<!-- Mobile menu dropdown -->*/}
            <ul tabindex="0" class="menu menu-sm dropdown-content bg-base-100/90 backdrop-blur-lg rounded-box z-[1] mt-3 w-52 p-2 shadow-xl border border-base-300">
                <li><a href="#how-it-works" class="text-base font-medium py-3">How it works</a></li>
                <li><a href="#features" class="text-base font-medium py-3">Features</a></li>
                <li><a href="#cta" class="text-base font-medium py-3">All About the Beta</a></li>
                <li class="mt-2 pt-2 border-t border-base-300">
                    <a href="#early-access" class="btn btn-primary btn-sm w-full">Get Early Access</a>
                </li>
            </ul>
        </div>
    </div>
</div>
  );
}
