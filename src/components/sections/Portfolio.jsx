import React from 'react'
export default function Portfolio(){
const projects = [1,2,3,4,5,6]
return (
<section id="portfolio" className="rounded-2xl p-6 border border-gray-700">
<h3 className="text-xl font-semibold">Projects</h3>
<div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
{projects.map(p => (
<article key={p} className="rounded-xl overflow-hidden border border-gray-800 bg-gradient-to-b from-[#0f0f12] to-transparent">
<div className="project-img w-full h-40 overflow-hidden">
<img src={`https://via.placeholder.com/600x400?text=Project+${p}`} alt={`project-${p}`} className="w-full h-full object-cover"/>
</div>
<div className="p-4">
<h4 className="font-medium">Project {p}</h4>
<p className="text-sm text-gray-400 mt-2">Short description of the project.</p>
</div>
</article>
))}
</div>
</section>
)
}