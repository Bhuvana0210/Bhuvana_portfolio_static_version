import React from 'react'
export default function Hero(){
return (
<section id="home" className="rounded-2xl p-6 bg-gradient-to-tr from-[#0f0f12] to-transparent border border-[#262626]">
<div className="flex flex-col lg:flex-row items-start gap-6">
<div className="flex-1">
<h1 className="text-3xl lg:text-4xl font-bold">Hello, I'm <span className="text-yellow-400">Your Name</span></h1>
<p className="mt-4 text-gray-400 max-w-2xl">A modern front-end developer building beautiful and accessible web experiences. I like turning ideas into pixel-perfect UIs.</p>


<div className="mt-6 flex gap-3">
<a className="px-5 py-2 rounded-xl bg-yellow-400 text-black font-medium">Contact Me</a>
<a className="px-5 py-2 rounded-xl border border-gray-600">See Projects</a>
</div>
</div>


<div className="w-full lg:w-64">
<div className="rounded-xl overflow-hidden border border-gray-700">
<img src="https://via.placeholder.com/400x300" alt="hero" className="w-full h-48 object-cover"/>
</div>
</div>
</div>
</section>
)
}