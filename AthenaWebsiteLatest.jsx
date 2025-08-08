// Athena Website 2 (fully restored and merged with backup)
import { useState, useEffect } from "react";

export default function AthenaWebsite2() {
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [showVenueInfo, setShowVenueInfo] = useState(false);

  const testimonials = [
    {
      quote: "They massively increased my sales, Partnering with them was a great decision!",
      author: "— Omar GM, The Feathers, Aylesbury"
    },
    {
      quote: "We just Started using Athena and Honestly I`m very delighted to have them onboard!",
      author: "— Leslie GM, Off the Wall, Luton"
    },
    {
      quote: "Our regulars loved it. We’ll definitely be booking Athena again.",
      author: "— Julie, The Fox & Hound"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <main className="bg-gradient-to-b from-blue-50 via-white to-blue-100 text-black min-h-screen font-sans scroll-smooth">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-950 via-blue-900 to-blue-800 shadow-lg py-6 px-4 flex justify-between items-center relative">
        <div className="flex items-center gap-4">
          <div>
            <span className="text-2xl font-extrabold text-yellow-400 block font-serif tracking-wider uppercase">ATHENA</span>
            <span className="text-xs tracking-widest text-white">RESOURCING SERVICES</span>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 text-sm text-white font-medium ml-auto pr-4">
          <a href="#" className="hover:text-yellow-400">Home</a>
          <a href="#how-it-works" className="hover:text-yellow-400">How It Works</a>
          <a href="#for-venues" className="hover:text-yellow-400">For Venues</a>
          <a href="mailto:athenarsuk@outlook.com" className="hover:text-yellow-400">Email Us</a>
        </nav>
        <button className="text-white focus:outline-none" onClick={() => {
          const menu = document.getElementById('mobile-menu');
          if (menu) menu.classList.toggle('hidden');
        }}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <nav id="mobile-menu" className="absolute top-full left-0 w-full bg-blue-900 text-white text-sm font-medium flex flex-col gap-4 p-4 hidden">
          <a href="#" className="hover:text-yellow-400">Home</a>
          <a href="#how-it-works" className="hover:text-yellow-400">How It Works</a>
          <a href="#for-venues" className="hover:text-yellow-400">For Venues</a>
          <a href="mailto:athenarsuk@outlook.com" className="hover:text-yellow-400">Email Us</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="text-center py-24 px-4 bg-[url('https://i.imgur.com/qFWZ3qN.jpg')] bg-cover bg-center text-white bg-blend-multiply">
        <h1 className="text-5xl md:text-7xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 tracking-tight drop-shadow-[0_2px_2px_rgba(0,0,0,0.6)]">Boost Your Bar Sales</h1>
        <p className="text-lg md:text-2xl mb-8 max-w-2xl mx-auto text-yellow-400 drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]">
          Partner with Athena Resourcing Services — The Shot Selling Experts
        </p>
        <button onClick={() => setShowForm(true)} className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 px-8 rounded-full text-lg shadow-lg transition">
          Book a Free Trial Night
        </button>
      </section>

      {/* Popup Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-lg relative">
            <button onClick={() => setShowForm(false)} className="absolute top-2 right-3 text-2xl text-gray-600 hover:text-red-500 cursor-pointer">&times;</button>
            <h3 className="text-xl font-bold text-blue-900 mb-4">Book a Free Trial Night</h3>
            {!formSubmitted ? (
              <form action="https://formspree.io/f/mkgzqokn" method="POST" className="space-y-4" onSubmit={() => setFormSubmitted(true)}>
                <input name="name" type="text" placeholder="Your Name" required className="w-full border p-3 rounded" />
                <input name="email" type="email" placeholder="Your Email" required className="w-full border p-3 rounded" />
                <input name="venue" type="text" placeholder="Your Venue Name" required className="w-full border p-3 rounded" />
                <input name="date" type="text" placeholder="Book a Date" required className="w-full border p-3 rounded" />
                <textarea name="message" rows="4" placeholder="Additional Details" className="w-full border p-3 rounded"></textarea>
                <button type="submit" className="bg-blue-900 text-white px-6 py-3 rounded shadow hover:bg-blue-800">Submit</button>
              </form>
            ) : (
              <p className="text-green-600 font-semibold text-center">Thank you! We’ve received your submission.</p>
            )}
          </div>
        </div>
      )}

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-6 md:px-16 bg-[url('https://www.transparenttextures.com/patterns/white-wall-3.png')] bg-cover bg-center">
        <h2 className="text-4xl font-bold text-center mb-16 text-blue-900">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-10 text-center">
          {["Schedule Nights", "Our Team Arrives", "We Serve Shots", "You Get Paid"].map((step, index) => (
            <div key={index} className="bg-blue-50 p-8 rounded-3xl shadow-md border-t-4 border-yellow-400">
              <div className="text-5xl font-bold text-yellow-500 mb-4">{index + 1}</div>
              <p className="text-blue-900 font-semibold text-lg">{step}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call To Action */}
      <section id="for-venues" className="py-20 px-6 md:px-16 bg-[url('https://www.transparenttextures.com/patterns/white-wall-3.png')] bg-cover bg-center">
        <h2 className="text-4xl font-bold text-center mb-10 text-blue-900">For Venue Owners</h2>
        <div className="text-center mt-6">
          <button
            onClick={() => setShowVenueInfo(!showVenueInfo)}
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 px-6 rounded-full shadow-md text-lg"
          >
            Click Here For More Info
          </button>
        </div>
        {showVenueInfo && (
          <div className="text-blue-700 max-w-2xl mx-auto space-y-4 text-base mt-10 bg-white bg-opacity-90 p-6 rounded-xl shadow">
            {[ 
              "We purchase bottles from your bar at full retail price and bring our own energy drinks — ensuring no cost or disruption to your operations.",
              "Our team handles all shot sales independently, easing pressure on your bar staff while boosting your overall sales.",
              "We operate on a commission-based model using our own card readers, so your staff and systems remain untouched.",
              "We offer trial nights so you can evaluate our service with no long-term commitment.",
              "All team members are carefully vetted, drawing on nearly a decade of industry experience — ensuring only the most professional staff represent your venue.",
              "As a partner, we’ll also support your venue’s promotion and marketing — because your success is our success. Everyone wins.",
              "If this sounds like a good fit, don’t hesitate to get in touch. You can email us directly or simply click the “Book a Free Trial Night” button and complete the short form."
            ].map((text, i) => (
              <div key={i} className="flex items-start gap-3 bg-blue-50 rounded-lg px-4 py-3 shadow">
                <span className="text-green-500 text-xl mt-1">✔️</span>
                <p>{text}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 md:px-16 bg-[url('https://www.transparenttextures.com/patterns/white-wall-3.png')] bg-cover bg-center text-blue-900">
        <h2 className="text-4xl font-bold text-center mb-12">What Our Partners Say</h2>
        <div className="max-w-3xl mx-auto text-center bg-blue-50 p-8 rounded-3xl shadow-lg min-h-[140px] transition-all duration-500 ease-in-out">
          <p className="text-xl italic mb-4">&quot;{testimonials[testimonialIndex].quote}&quot;</p>
          <p className="font-semibold">{testimonials[testimonialIndex].author}</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white text-sm py-8 px-6 md:px-16">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Athena Resourcing Services. All rights reserved.</p>
          <div className="flex space-x-4">
            <a href="https://www.facebook.com/profile.php?id=61579097488475" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400">
              Facebook
            </a>
            <a href="https://www.instagram.com/athenars25/" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400">
              Instagram
            </a>
            <a href="https://www.linkedin.com/in/carlene-meszaros-25577a378/" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
