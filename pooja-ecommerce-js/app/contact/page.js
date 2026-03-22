'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-amber-50/30">
      <div className="hero-gradient py-20 px-6 text-center">
        <p className="text-amber-300 font-sans text-sm uppercase tracking-widest mb-2">Get In Touch</p>
        <h1 className="font-display text-5xl text-white mb-3">Contact Us</h1>
        <p className="text-amber-100/70 font-sans max-w-xl mx-auto">
          We are here to help with any questions about our products, wholesale inquiries, or custom orders.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12">
        {/* Info */}
        <div>
          <h2 className="font-display text-3xl text-maroon-900 mb-8">Reach Us Directly</h2>
          <div className="space-y-6 mb-10">
            {[
              { icon: MapPin, title: 'Factory & Office', lines: ['Plot No. 42, MIDC Industrial Area', 'Akola, Maharashtra 444 001'] },
              { icon: Phone, title: 'Call / WhatsApp', lines: ['+91 98765 43210', '+91 72345 67890 (WhatsApp)'] },
              { icon: Mail, title: 'Email', lines: ['info@poojamanufacturing.in', 'orders@poojamanufacturing.in'] },
              { icon: Clock, title: 'Business Hours', lines: ['Mon – Sat: 9:00 AM – 6:30 PM', 'Sunday: Closed'] },
            ].map(({ icon: Icon, title, lines }) => (
              <div key={title} className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-maroon-100 flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-maroon-700" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-maroon-900 mb-1">{title}</h3>
                  {lines.map((line) => (
                    <p key={line} className="text-stone-600 font-sans text-sm">{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl overflow-hidden border border-amber-200 bg-amber-100 h-56 flex items-center justify-center">
            <div className="text-center">
              <MapPin size={32} className="text-maroon-600 mx-auto mb-2" />
              <p className="font-sans text-sm text-stone-600 font-medium">Akola, Maharashtra</p>
              <p className="font-sans text-xs text-stone-500">MIDC Industrial Area</p>
            </div>
          </div>

          <div className="mt-6 bg-gradient-to-br from-maroon-900 to-maroon-800 rounded-2xl p-6 text-white">
            <h3 className="font-serif font-bold text-xl mb-2">Wholesale & Bulk Orders</h3>
            <p className="text-amber-200/80 font-sans text-sm mb-3">
              Looking for bulk orders or B2B supply? We offer special rates for temples, retailers, and distributors.
            </p>
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 bg-amber-500 text-white px-4 py-2 rounded-full text-sm font-sans font-semibold hover:bg-amber-400 transition-colors"
            >
              <Phone size={14} /> Call for Wholesale Enquiry
            </a>
          </div>
        </div>

        {/* Form */}
        <div>
          {submitted ? (
            <div className="bg-white rounded-3xl shadow-xl border border-amber-100 p-12 text-center h-full flex flex-col items-center justify-center">
              <CheckCircle size={64} className="text-green-500 mb-4" />
              <h3 className="font-display text-3xl text-maroon-900 mb-3">Message Sent!</h3>
              <p className="text-stone-500 font-sans mb-6">
                Thank you for reaching out. Our team will get back to you within 24 hours.
              </p>
              <button
                onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }}
                className="px-6 py-3 bg-maroon-800 text-white font-sans font-semibold rounded-full hover:bg-maroon-700 transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-3xl shadow-xl border border-amber-100 p-8">
              <h2 className="font-display text-3xl text-maroon-900 mb-6">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-sans font-medium text-stone-700 mb-1.5">Full Name *</label>
                    <input required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your full name" className="w-full px-4 py-3 border border-amber-200 rounded-xl font-sans text-sm focus:outline-none focus:border-maroon-400" />
                  </div>
                  <div>
                    <label className="block text-sm font-sans font-medium text-stone-700 mb-1.5">Phone Number</label>
                    <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" className="w-full px-4 py-3 border border-amber-200 rounded-xl font-sans text-sm focus:outline-none focus:border-maroon-400" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-sans font-medium text-stone-700 mb-1.5">Email Address *</label>
                  <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" className="w-full px-4 py-3 border border-amber-200 rounded-xl font-sans text-sm focus:outline-none focus:border-maroon-400" />
                </div>
                <div>
                  <label className="block text-sm font-sans font-medium text-stone-700 mb-1.5">Subject</label>
                  <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full px-4 py-3 border border-amber-200 rounded-xl font-sans text-sm focus:outline-none">
                    <option value="">Select a topic</option>
                    <option>Product Enquiry</option>
                    <option>Order Status</option>
                    <option>Wholesale / Bulk Order</option>
                    <option>Return / Refund</option>
                    <option>Custom Order</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-sans font-medium text-stone-700 mb-1.5">Message *</label>
                  <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us how we can help you..." className="w-full px-4 py-3 border border-amber-200 rounded-xl font-sans text-sm focus:outline-none focus:border-maroon-400 resize-none" />
                </div>
                <button type="submit" className="w-full py-4 bg-maroon-800 hover:bg-maroon-700 text-white font-sans font-bold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md">
                  <Send size={18} /> Send Message
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
