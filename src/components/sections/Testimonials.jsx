import React from 'react'
export default function Testimonials(){
const items = [1,2,3]
return (
<section id="testimonials" className="rounded-2xl p-6 border border-gray-700">
<h3 className="text-xl font-semibold">Testimonials</h3>
<div className="mt-4 flex gap-4 overflow-x-auto pb-4">
{items.map(i => (
<div key={i} className="min-w-[280px] p-4 rounded-lg bg-gradient-to-b from-[#0e0e10] to-transparent border border-gray-800">
<div className="flex items-center gap-3">
<img src="https://via.placeholder.com/60" className="w-12 h-12 rounded-md" alt="avatar"/>
<div>
<div className="font-medium">Client {i}</div>
<div className="text-sm text-gray-400">Role</div>
</div>
</div>
<p className="mt-3 text-gray-400 text-sm">Great work delivering the project on time and with excellent polish.</p>
</div>
))}
</div>
</section>
)
}