import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-[614px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Atmospheric coffee shop"
            className="w-full h-full object-cover grayscale-[20%] brightness-75"
            data-alt="Interior of a premium coffee shop with warm wooden furniture, hanging Edison bulbs, and a soft morning mist visible through the windows"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqN3NNWd_2QSk-Z1h6_4nGChtKh3PgmtHDp2wyC63NpacY_0Nl7aAZIcVapN6uVien7MJR1fqn2NOY7AQUs7ifXyrmTFud_Xh3d3oPkBCJjZvTCPUnJBoIvwb2_MTlVwNOm3sF5pnMxnWFxeQl1YdOKYSxG3GpIzFJF6ZfrVaPnc2Q-awtQdEt-7U3gk6vDdXLmUdxUD5YlDUdKx8oi-8XegtEVThIHgQXOAuUolOQauZW8MPbjhiAjmEH68A_NqrCEea9bIYncI0"
          />
        </div>
        <div className="relative z-10 text-center px-6">
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-surface-bright editorial-anchor mb-6 tracking-tight">
            Beyond the <span className="italic font-normal">Standard</span> Roast
          </h1>
          <p className="font-body text-lg md:text-xl text-primary-fixed max-w-2xl mx-auto font-light leading-relaxed">
            A sanctuary for the modern alchemist, where every drop tells a story of origin, precision, and passion.
          </p>
        </div>
      </section>

      {/* Our Journey Section */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
            <div className="w-full md:w-1/2">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary-fixed opacity-20 rounded-full blur-2xl"></div>
                <img
                  alt="Coffee roasting process"
                  className="rounded-xl shadow-2xl relative z-10"
                  data-alt="Close-up of freshly roasted coffee beans cooling in a circular tray with metallic glints and soft steam rising"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBko_7QzeNStcHdeWcAr2wMOuECnWsX1ZImrpTmrXeF32Bn2a3MzUMcOw-S368u56IwuBhNaNq-TDrrTB78gpPhLs6CyMr8RzzVKnNBhZiY9iQy6nMAlISm35mK11ZBhZNHXsyqJuPoZn2PPZ6UGKVSY8IxAMwiAEFgBJ6wVEcX34KMgWgVSE5QHeNSS086Tc4g_xkwJW_iqnDnbGFVLE9VJiIuH1Z2VQdBHymKYM5nI2Fa6Z1Vptselcz8MpX1YhRDU-HMI9Gr6VY"
                />
              </div>
            </div>
            <div className="w-full md:w-1/2 space-y-8">
              <span className="text-secondary font-semibold tracking-widest uppercase text-xs">
                The Narrative
              </span>
              <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary editorial-anchor">
                Our Journey from Bean to Cup
              </h2>
              <p className="text-on-surface-variant leading-relaxed text-lg">
                It began in the high-altitude forests of Ethiopia, where our founder discovered the transformative power of a single heirloom bean. We believe coffee is a living medium—one that requires respect, patience, and a touch of alchemy to reveal its true character.
              </p>
              <p className="text-on-surface-variant leading-relaxed text-lg">
                Every batch we roast is a testament to this philosophy. We monitor temperature curves with scientific precision, yet we rely on the intuitive sense of our master roasters to know exactly when the bean has reached its peak potential.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-headline text-4xl font-bold text-primary">
              Crafted with Purpose
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Value 1 */}
            <div className="bg-surface-container-highest p-10 rounded-xl space-y-6 transition-transform hover:-translate-y-2 duration-300">
              <div className="w-14 h-14 bg-secondary-container rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-on-secondary-container text-3xl">
                  eco
                </span>
              </div>
              <h3 className="font-headline text-2xl font-bold text-primary">
                Quality Beans
              </h3>
              <p className="text-on-surface-variant leading-relaxed">
                We source only Grade 1 Arabica beans, scoring above 85 on the SCAA scale. Each harvest is cupped twice before it ever reaches our roasting floor.
              </p>
            </div>
            {/* Value 2 */}
            <div className="bg-surface-container-highest p-10 rounded-xl space-y-6 transition-transform hover:-translate-y-2 duration-300">
              <div className="w-14 h-14 bg-secondary-container rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-on-secondary-container text-3xl">
                  handshake
                </span>
              </div>
              <h3 className="font-headline text-2xl font-bold text-primary">
                Ethical Sourcing
              </h3>
              <p className="text-on-surface-variant leading-relaxed">
                Our "Direct-to-Farmer" initiative ensures that growers receive up to 50% above fair-trade market value, fostering sustainable communities.
              </p>
            </div>
            {/* Value 3 */}
            <div className="bg-surface-container-highest p-10 rounded-xl space-y-6 transition-transform hover:-translate-y-2 duration-300">
              <div className="w-14 h-14 bg-secondary-container rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-on-secondary-container text-3xl">
                  local_cafe
                </span>
              </div>
              <h3 className="font-headline text-2xl font-bold text-primary">
                The Café Experience
              </h3>
              <p className="text-on-surface-variant leading-relaxed">
                A sensory sanctuary designed to silence the noise. From the tactile ceramic cups to our curated vinyl selection, every detail is intentional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Narrative Section 2 (Alternating) */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row-reverse items-center gap-16 md:gap-24">
            <div className="w-full md:w-1/2">
              <div className="relative">
                <img
                  alt="Barista at work"
                  className="rounded-xl shadow-2xl relative z-10"
                  data-alt="Close-up of a barista's hands expertly pouring steamed milk into a dark ceramic cup to create intricate latte art, soft focus background"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLLTQRzYJ0FtrRVXWjKYlj9Yl1dKKG2aOywhkDosATHLvsaBk1B7s3E_1974Cy6ITtZIXRWyQp75Q-h5pGSoBSg0oypFLzFe6RT6Ac_94eEcr-uKIE96Vx3jKUfZZFzhkue3I7ee_ErkVJZhLWuxkmAjcITec5xbJnej9CfAtTnoXMZhkplZ51VGm1cQO73NEVN6LmgBvaZn885xHcLLbsClIZqisyiUQ8ZcithMHPZDfsMwCQZxCZuS2ULlCA_9T2DOAmZ1xFkoM"
                />
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary-container opacity-10 rounded-full blur-3xl"></div>
              </div>
            </div>
            <div className="w-full md:w-1/2 space-y-8">
              <span className="text-secondary font-semibold tracking-widest uppercase text-xs">
                The Craft
              </span>
              <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary editorial-anchor">
                Precision in Every Pour
              </h2>
              <p className="text-on-surface-variant leading-relaxed text-lg">
                Extraction is an art form of milliseconds and microns. Our baristas are trained artisans who understand the chemistry of water composition, grind size, and contact time.
              </p>
              <p className="text-on-surface-variant leading-relaxed text-lg">
                We don't just serve coffee; we serve a moment of clarity. Whether it's a meticulously brewed V60 pour-over or a velvet-textured flat white, the goal is always the same: total sensory immersion.
              </p>
              <div className="pt-4">
                <Link
                  className="inline-block px-10 py-4 bg-primary text-on-primary rounded-full font-bold hover:bg-primary-container transition-colors"
                  to="/"
                >
                  Explore Our Menu
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24 bg-primary-container text-surface-bright overflow-hidden">
        <div className="max-w-4xl mx-auto px-8 text-center relative">
          <span className="material-symbols-outlined text-7xl opacity-10 absolute -top-10 left-0">
            format_quote
          </span>
          <blockquote className="font-headline text-3xl md:text-4xl italic leading-snug mb-8">
            "Coffee is the common man's gold, and like gold, it brings to every person the feeling of luxury and nobility."
          </blockquote>
          <cite className="font-body text-primary-fixed-dim uppercase tracking-[0.2em] font-semibold not-italic">
            — Sheik-Abd-al-Kadir
          </cite>
        </div>
      </section>
    </main>
  );
};

export default About;
