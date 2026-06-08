import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AnimatedDiv } from '../components/ui/AnimatedSection';

const values = [
  {
    title: 'Craftsmanship',
    description: 'Every stitch is intentional. We work with master tailors who have honed their craft over decades, ensuring each garment meets the highest standards of construction.',
    image: 'https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg',
  },
  {
    title: 'Sustainable Luxury',
    description: 'True luxury is responsible. We source only ethically produced materials from certified suppliers, and our packaging is 100% recyclable.',
    image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
  },
  {
    title: 'Timeless Design',
    description: 'We design for the long term. Our collections transcend seasonal trends, creating pieces that become more personal and meaningful with each wear.',
    image: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg',
  },
];

const team = [
  { name: 'Etienne Moreau', role: 'Creative Director', image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg' },
  { name: 'Julian Hartmann', role: 'Head of Design', image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg' },
  { name: 'Marcus Chen', role: 'Materials Director', image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg' },
];

export function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <img
          src="https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg"
          alt="About Maison Noir"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-noir-950/50 via-transparent to-noir-950/60" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <p className="font-montserrat text-[10px] tracking-[0.5em] uppercase text-gold-300 mb-6">
              — Our Story —
            </p>
            <h1 className="font-cormorant font-light text-5xl md:text-7xl text-white leading-tight">
              Born in Paris,<br />
              <em className="italic text-gold-300">Worn Worldwide</em>
            </h1>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 md:py-28 px-4 sm:px-6 max-w-4xl mx-auto">
        <AnimatedDiv className="text-center">
          <p className="section-subtitle mb-6">Our Mission</p>
          <blockquote className="font-cormorant font-light text-3xl md:text-4xl lg:text-5xl text-noir-950 dark:text-white leading-relaxed italic">
            "We believe that the clothes you wear are an expression of your character — a silent autobiography written in fabric and form."
          </blockquote>
          <p className="font-montserrat text-xs tracking-[0.3em] uppercase text-gold-500 mt-6">
            — Etienne Moreau, Founder
          </p>
        </AnimatedDiv>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24 bg-noir-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <AnimatedDiv animation="slideInLeft">
              <p className="section-subtitle text-gold-500 mb-4">Est. 2009</p>
              <h2 className="font-cormorant font-light text-4xl md:text-5xl text-white mb-6 leading-tight">
                The Maison Noir Story
              </h2>
              <div className="space-y-4 font-dm text-sm text-noir-300 leading-relaxed">
                <p>
                  Maison Noir was born in a small atelier on Rue du Faubourg Saint-Honoré, Paris, where founder Etienne Moreau spent years perfecting the art of contemporary menswear. Armed with a vision to create clothing that honored the tradition of French tailoring while embracing modern sensibilities, he opened his doors in 2009.
                </p>
                <p>
                  What began as a collection of twelve bespoke pieces has grown into a globally recognized luxury brand, beloved by discerning gentlemen from New York to Tokyo. Yet our philosophy remains unchanged: create garments worthy of being worn for a lifetime.
                </p>
                <p>
                  Today, we collaborate with master craftspeople across Italy, Japan, and France, sourcing the finest materials to produce collections that celebrate both heritage and innovation.
                </p>
              </div>
              <Link to="/shop" className="btn-gold mt-8 inline-flex items-center gap-2">
                Explore the Collection <ArrowRight size={14} />
              </Link>
            </AnimatedDiv>

            <AnimatedDiv animation="slideInRight" className="grid grid-cols-2 gap-4">
              <img src="https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg" alt="Our atelier" className="w-full aspect-[3/4] object-cover mt-8" />
              <img src="https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg" alt="Our craft" className="w-full aspect-[3/4] object-cover -mt-8" />
            </AnimatedDiv>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 px-4 sm:px-6 max-w-7xl mx-auto">
        <AnimatedDiv className="text-center mb-14">
          <p className="section-subtitle mb-4">What We Stand For</p>
          <h2 className="section-title">Our Values</h2>
        </AnimatedDiv>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, i) => (
            <AnimatedDiv key={value.title} delay={i * 100} animation="fadeInUp">
              <div className="group">
                <div className="overflow-hidden aspect-[4/3] mb-6">
                  <img
                    src={value.image}
                    alt={value.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="w-8 h-px bg-gold-500 mb-4" />
                <h3 className="font-cormorant font-medium text-2xl text-noir-950 dark:text-white mb-3">
                  {value.title}
                </h3>
                <p className="font-dm text-sm text-noir-600 dark:text-noir-400 leading-relaxed">
                  {value.description}
                </p>
              </div>
            </AnimatedDiv>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-28 bg-noir-50 dark:bg-noir-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimatedDiv className="text-center mb-14">
            <p className="section-subtitle mb-4">The Visionaries</p>
            <h2 className="section-title">Meet Our Team</h2>
          </AnimatedDiv>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {team.map((member, i) => (
              <AnimatedDiv key={member.name} delay={i * 100} animation="scaleIn">
                <div className="text-center group">
                  <div className="relative overflow-hidden aspect-square w-40 mx-auto mb-4">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 rounded-full"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 rounded-full ring-1 ring-gold-500/20" />
                  </div>
                  <h3 className="font-cormorant font-medium text-xl text-noir-950 dark:text-white">
                    {member.name}
                  </h3>
                  <p className="font-montserrat text-[10px] tracking-[0.25em] uppercase text-gold-500 mt-1">
                    {member.role}
                  </p>
                </div>
              </AnimatedDiv>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { number: '2009', label: 'Founded in Paris' },
            { number: '45+', label: 'Master Artisans' },
            { number: '8', label: 'Countries Sourced' },
            { number: '100%', label: 'Sustainable Packaging' },
          ].map((stat, i) => (
            <AnimatedDiv key={i} delay={i * 80} className="text-center">
              <div className="font-cormorant font-light text-5xl text-gold-500 mb-2">{stat.number}</div>
              <div className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400">
                {stat.label}
              </div>
            </AnimatedDiv>
          ))}
        </div>
      </section>
    </div>
  );
}
