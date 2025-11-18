import React from 'react'
export default function Clients(){
return (
<section id="clients" className="rounded-2xl p-6 border border-gray-700">
<h3 className="text-xl font-semibold">Clients</h3>
<div className="mt-4 flex gap-6 overflow-x-auto items-center">
{[1,2,3,4].map(i => (
<div key={i} className="min-w-[120px]">
<img src={`https://via.placeholder.com/200x80?text=Logo+${i}`} alt={`logo-${i}`} className="object-contain"/>
</div>
))}
</div>
</section>
)
}