import React, { useState } from "react";

export default function Hero() {
    const [active, setActive] = useState("About");

    const tabs = ["About", "Resume", "Portfolio", "Blog", "Contact"];

    return (
        <section
            id="home"
            className="relative rounded-2xl p-6 bg-gradient-to-tr from-[#0f0f12] to-transparent border border-[#262626] min-h-[70vh]"
        >
            {/* ---- RIGHT SIDE TAB NAVBAR ---- */}
            <div className="absolute right-0 top-0">
                <div className="flex bg-[#1a1a1d] border border-[#2d2d30]
    rounded-tl-none rounded-br-none 
    rounded-tr-xl rounded-bl-2xl
    px-4 py-2 gap-6
    shadow-[0_0_20px_rgba(0,0,0,0.3)]
">                    {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActive(tab)}
                        className={`relative pb-1 text-sm font-medium transition text-gray-300
                                hover:text-yellow-400
                                ${active === tab ? "text-yellow-400" : ""}`}
                    >
                        {tab}
                    </button>
                ))}
                </div>
            </div>

            {/* ---- MAIN HERO CONTENT ---- */}
            <div className="flex flex-col lg:flex-row items-start gap-6 mt-20">
                <div className="flex-1">
                    <h1 className="text-3xl lg:text-4xl font-bold">
                        Hello, I'm <span className="text-yellow-400">Your Name</span>
                    </h1>

                    <p className="mt-4 text-gray-400 max-w-2xl">
                        A modern front-end developer building beautiful and intuitive web experiences.
                        Turning ideas into clean, pixel-perfect interfaces.
                    </p>

                    <div className="mt-6 flex gap-3">
                        <a className="px-5 py-2 rounded-xl bg-yellow-400 text-black font-medium">Contact Me</a>
                        <a className="px-5 py-2 rounded-xl border border-gray-600 text-gray-300">See Projects</a>
                    </div>
                </div>

                <div className="w-full lg:w-64">
                    <div className="rounded-xl overflow-hidden border border-gray-700">
                        <img
                            src="https://via.placeholder.com/400x300"
                            alt="hero"
                            className="w-full h-48 object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
