import React from 'react';
import Avatar from './ui/Avatar';

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
    return (
        <div className="sticky top-6 p-6 rounded-2xl shadow-md bg-gradient-to-br from-[#121217] to-[#0b0b0d] border border-[#262626] transition-all">

            <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                    <Avatar />
                    <div>
                        <h2 className="text-xl font-semibold">Your Name</h2>
                        <div className="text-sm text-gray-400">Frontend Developer</div>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    {/* Mobile collapse button */}
                    <button
                        className="lg:hidden p-2 rounded-md bg-transparent border border-transparent hover:bg-gray-800/20"
                        onClick={() => setSidebarOpen(s => !s)}
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>

            <div className={`mt-6 transition-max-h overflow-hidden ${sidebarOpen ? 'max-h-[1200px]' : 'max-h-0'}`}>
                <div className="space-y-4">

                    {/* Contact & Location */}
                    <div className="grid grid-cols-1 gap-3">
                        <div className="px-4 py-3 rounded-lg bg-gradient-to-b from-[#111215] to-transparent border border-[#27272a]">
                            <div className="text-xs uppercase text-gray-400">Contact</div>
                            <div className="mt-2 text-sm">sinchanaodiyoor@gmail.com</div>
                            <div className="text-sm">+918762114585</div>
                        </div>

                        <div className="px-4 py-3 rounded-lg bg-gradient-to-b from-[#111215] to-transparent border border-[#27272a]">
                            <div className="text-xs uppercase text-gray-400">Location</div>
                            <div className="mt-2 text-sm">Puttur, India</div>
                        </div>
                    </div>

                    <div className="separator border-t border-gray-700" />

                    {/* Navigation */}
                    <nav className="space-y-2">
                        {[
                            'home', 'about', 'services', 'testimonials', 'clients',
                            'resume', 'skills', 'portfolio', 'blog', 'contact'
                        ].map((item) => (
                            <a
                                key={item}
                                href={`#${item}`}
                                className="block px-3 py-2 rounded-md hover:bg-gray-800/30 transition"
                            >
                                {item}
                            </a>
                        ))}
                    </nav>

                    <div className="separator border-t border-gray-700" />

                    {/* Buttons */}
                    <div className="flex gap-3 justify-center">
                        <a href="#" className="text-sm px-4 py-2 rounded-lg border border-gray-600">
                            Download CV
                        </a>
                        <a
                            href="#contact"
                            className="text-sm px-4 py-2 rounded-lg bg-yellow-400 text-black font-medium"
                        >
                            Hire Me
                        </a>
                    </div>

                </div>
            </div>

        </div>
    );
}
