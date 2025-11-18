import React, { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Main from './components/Main'


export default function App() {
const [dark, setDark] = useState(true)
const [sidebarOpen, setSidebarOpen] = useState(true)


// persist theme in localStorage
useEffect(() => {
const stored = localStorage.getItem('pref-theme')
if (stored) setDark(stored === 'dark')
}, [])


useEffect(() => {
document.documentElement.classList.toggle('dark', dark)
// set light class for a light-mode helper
document.documentElement.classList.toggle('light', !dark)
localStorage.setItem('pref-theme', dark ? 'dark' : 'light')
}, [dark])


return (
<div className={`min-h-screen ${dark ? 'bg-[#0b0b0d] text-gray-100' : 'bg-white text-gray-900'}`}>
<div className="container mx-auto px-4 lg:px-6">
<div className="flex flex-col lg:flex-row gap-6 py-6">
<aside className="lg:w-1/3">
<Sidebar
dark={dark}
setDark={setDark}
sidebarOpen={sidebarOpen}
setSidebarOpen={setSidebarOpen}
/>
</aside>


<main className="lg:w-2/3">
<Main />
</main>
</div>
</div>
</div>
)
}