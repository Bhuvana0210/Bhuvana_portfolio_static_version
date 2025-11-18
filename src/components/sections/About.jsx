import React from 'react'
export default function About() {
    return (
        <section id="about" className="rounded-2xl p-6 border border-gray-700">
            <div className="article-title"><h3 className="text-xl font-semibold">About</h3></div>
            <p className="text-gray-400 mt-4 leading-relaxed">I am a frontend developer with a background in ... (replace with your story). I work with HTML, CSS, JavaScript, React and Tailwind to build accessible and performant web apps.</p>
            <span className="absolute -bottom-[6px] left-0 right-0 mx-auto w-8 h-[2px] bg-yellow-400 rounded-full"></span>

        </section>
    )
}