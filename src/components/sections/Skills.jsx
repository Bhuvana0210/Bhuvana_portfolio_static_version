import React from 'react'
export default function Skills(){
const skills = [
{name: 'HTML', pct: 90},
{name: 'CSS', pct: 85},
{name: 'JavaScript', pct: 75},
{name: 'React', pct: 70}
]
return (
<section id="skills" className="rounded-2xl p-6 border border-gray-700">
<h3 className="text-xl font-semibold">Skills</h3>
<div className="mt-4 space-y-4">
{skills.map(s => (
<div key={s.name}>
<div className="flex justify-between">
<div className="text-sm">{s.name}</div>
<div className="text-sm text-gray-400">{s.pct}%</div>
</div>
<div className="w-full bg-gray-800 rounded-full h-2 mt-2">
<div className="h-2 rounded-full" style={{width: `${s.pct}%`, background: 'linear-gradient(90deg,#f7c948,#f5b84a)'}}></div>
</div>
</div>
))}
</div>
</section>
)
}