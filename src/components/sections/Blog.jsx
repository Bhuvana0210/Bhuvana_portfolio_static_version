import React from 'react'
export default function Blog(){
return (
<section id="blog" className="rounded-2xl p-6 border border-gray-700">
<h3 className="text-xl font-semibold">Blog</h3>
<div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
{[1,2].map(i => (
<article key={i} className="rounded-lg overflow-hidden border border-gray-800 bg-gradient-to-b from-[#0f0f12] to-transparent">
<img src={`https://via.placeholder.com/800x400?text=Post+${i}`} alt={`post-${i}`} className="w-full h-40 object-cover"/>
<div className="p-4">
<h4 className="font-medium">Post Title {i}</h4>
<p className="text-gray-400 text-sm mt-2">Excerpt of the post. Replace with real content.</p>
</div>
</article>
))}
</div>
</section>
)
}