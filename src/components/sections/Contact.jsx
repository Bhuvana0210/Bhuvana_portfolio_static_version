import React from 'react'
export default function Contact(){
return (
<section id="contact" className="rounded-2xl p-6 border border-gray-700">
<h3 className="text-xl font-semibold">Contact</h3>
<form className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
<input className="form-input p-3 rounded-lg bg-transparent border border-gray-700" placeholder="Your name" />
<input className="form-input p-3 rounded-lg bg-transparent border border-gray-700" placeholder="Email" />
<textarea className="col-span-1 md:col-span-2 form-input p-3 rounded-lg bg-transparent border border-gray-700" rows={6} placeholder="Message"></textarea>
<button className="col-span-1 md:col-span-2 px-4 py-3 rounded-lg bg-yellow-400 text-black font-medium">Send Message</button>
</form>
</section>
)
}