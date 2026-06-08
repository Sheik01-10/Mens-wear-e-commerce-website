import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Instagram, Twitter } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { AnimatedDiv } from '../components/ui/AnimatedSection';

export function ContactPage() {
  const { showToast } = useStore();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Message sent! We\'ll respond within 24 hours.', 'success');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AnimatedDiv className="text-center mb-14">
          <p className="section-subtitle mb-4">Get in Touch</p>
          <h1 className="section-title">Contact Us</h1>
          <p className="font-dm text-sm text-noir-500 dark:text-noir-400 mt-4 max-w-md mx-auto">
            Our team of style advisors is available to assist you with any enquiries, personal styling consultations, or bespoke orders.
          </p>
        </AnimatedDiv>

        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20">
          {/* Form */}
          <AnimatedDiv animation="slideInLeft">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">Name *</label>
                  <input
                    className="input-luxury"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div>
                  <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">Email *</label>
                  <input
                    className="input-luxury"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">Subject *</label>
                <select
                  className="input-luxury cursor-pointer"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  required
                >
                  <option value="">Select a topic</option>
                  <option>Order Inquiry</option>
                  <option>Product Information</option>
                  <option>Return & Exchange</option>
                  <option>Bespoke Order</option>
                  <option>Personal Styling</option>
                  <option>Press & Media</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">Message *</label>
                <textarea
                  className="input-luxury resize-none"
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us how we can help..."
                  required
                />
              </div>

              <button type="submit" className="btn-primary flex items-center gap-2 w-full justify-center py-4">
                <Send size={14} />
                Send Message
              </button>
            </form>
          </AnimatedDiv>

          {/* Info */}
          <AnimatedDiv animation="slideInRight" className="space-y-8">
            <div>
              <h2 className="font-cormorant font-medium text-3xl text-noir-950 dark:text-white mb-6">
                We'd Love to Hear From You
              </h2>
              <p className="font-dm text-sm text-noir-600 dark:text-noir-400 leading-relaxed">
                Whether you're seeking style advice, need help with an order, or would like to discuss a bespoke commission — our team is here to assist with the personal attention you deserve.
              </p>
            </div>

            <div className="space-y-5">
              {[
                {
                  icon: MapPin,
                  title: 'Visit Our Atelier',
                  lines: ['24 Rue du Faubourg Saint-Honoré', 'Paris, France 75001'],
                },
                {
                  icon: Phone,
                  title: 'Call Us',
                  lines: ['+33 1 23 45 67 89', 'Mon–Fri, 9AM–7PM CET'],
                },
                {
                  icon: Mail,
                  title: 'Email Us',
                  lines: ['hello@maisonnoir.com', 'Response within 24 hours'],
                },
                {
                  icon: Clock,
                  title: 'Opening Hours',
                  lines: ['Monday–Saturday: 10AM–8PM', 'Sunday: 11AM–6PM'],
                },
              ].map(({ icon: Icon, title, lines }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-noir-950 dark:bg-white flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-white dark:text-noir-950" />
                  </div>
                  <div>
                    <p className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-700 dark:text-noir-300 mb-1">{title}</p>
                    {lines.map((line, i) => (
                      <p key={i} className="font-dm text-sm text-noir-600 dark:text-noir-400">{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="pt-6 border-t border-noir-100 dark:border-noir-800">
              <p className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 mb-4">
                Follow Us
              </p>
              <div className="flex items-center gap-3">
                {[Instagram, Twitter].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 border border-noir-200 dark:border-noir-700 flex items-center justify-center text-noir-500 hover:text-gold-500 hover:border-gold-500 transition-all duration-300"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </AnimatedDiv>
        </div>
      </div>
    </div>
  );
}
