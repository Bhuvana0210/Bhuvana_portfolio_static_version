import React from 'react'
export default function Services(){
const services = [
{title: 'UI Development', text: 'Pixel-perfect UIs using React'},
{title: 'Responsive Design', text: 'Mobile-first, accessible layouts'},
{title: 'Performance', text: 'Optimized bundles & images'}
]
return (
<section id="services" className="rounded-2xl p-6 border border-gray-700">
<h3 className="text-xl font-semibold">Services</h3>
<div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
{services.map(s => (
<article key={s.title} className="p-4 rounded-lg bg-gradient-to-b from-[#0f0f12] to-transparent border border-gray-800">
<h4 className="font-medium">{s.title}</h4>
<p className="mt-2 text-gray-400 text-sm">{s.text}</p>
</article>
))}
</div>
</section>
)
}