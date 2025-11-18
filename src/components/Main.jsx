import React from 'react'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Testimonials from './sections/Testimonials'
import Clients from './sections/Clients'
import Resume from './sections/Resume'
import Skills from './sections/Skills'
import Portfolio from './sections/Portfolio'
import Blog from './sections/Blog'
import Contact from './sections/Contact'
import Footer from './sections/Footer'


export default function Main(){
return (
<div className="space-y-10">
<Hero />
<About />
<Services />
<Testimonials />
<Clients />
<Resume />
<Skills />
<Portfolio />
<Blog />
<Contact />
<Footer />
</div>
)
}