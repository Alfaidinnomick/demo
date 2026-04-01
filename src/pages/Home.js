import React from 'react';

const Home = () => {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-[921px] w-full overflow-hidden flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            alt="Premium coffee brewing"
            className="w-full h-full object-cover"
            data-alt="Cinematic close-up of a barista performing a pour-over coffee with steam rising, warm golden morning light filtering through a cafe window"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdNDfCv0AOh_efePW4c_y9MBseWsbeO031FMrlAF-jqh6CBhoUTxm_wnIMBxzhdFFjGQcIYIkVaVMD96PmXdY-RfzoY98kuNplchjqK7x14T2fIy1I7lMKe55U1virrtp2OpQjLWvcOHzW2SUqokFtr-yMQt3XtDgZ7LgKcZsa5mhpxzW-PsYmJipoXUnDmFp7Vo6IlTx3ASD6GJy4AGssDBGC_v12cw-eJ-X8It90oV9C9oLuUttbHdzr6EHqxc22lcM4jN-uLZY"
          />
          <div className="absolute inset-0 hero-gradient"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
          <div className="max-w-2xl">
            <h1 className="font-headline text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
              Freshly Brewed Coffee, Every Day
            </h1>
            <p className="font-body text-xl md:text-2xl text-stone-200 mb-10 leading-relaxed font-light">
              Experience the art of the perfect pour with our ethically sourced, masterfully roasted beans.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-primary-fixed text-on-primary-fixed hover:opacity-90 px-10 py-5 rounded-full font-bold text-lg transition-transform active:scale-95 shadow-xl shadow-primary/20">
                Order Now
              </button>
              <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-full font-bold text-lg hover:bg-white/20 transition-all">
                View Menu
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Coffee Section */}
      <section className="py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
                Our Curated Selection
              </span>
              <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
                The Signature Brews
              </h2>
            </div>
            <p className="font-body text-on-surface-variant max-w-xs text-right hidden md:block">
              Each cup is a dialogue between the earth and our master roasters.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Card 1 */}
            <div className="group bg-surface-container-highest rounded-xl p-2 transition-all hover:-translate-y-2 duration-500">
              <div className="relative overflow-hidden rounded-xl h-[400px]">
                <img
                  alt="Signature Espresso"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  data-alt="Overhead shot of a rich espresso with perfect crema in a matte ceramic black cup on a dark stone surface"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXfepE3BD_xuqNBx8nLvExmJgsTQRuzlKVVgdmWlWov5JY4rnB6yVhkgORI583EDQtMHVK7_V6l4BalyKbm4VzvegwhxXfjFV2www1ywainU-CkmQYzSftcMlCiVBo9F4DOoTzU8M0fQBawL9XufKrOj6QmeT2BruGZWL_useWJ-6ES6K09vSXOMAL-d7_KkFbNjpHRQzaYolQUa5C56QKbST6aZoSbifmBHnzzvjtl231Eq75IQYo0SjtzHCqbMgLwKXj1fGjzuQ"
                />
                <div className="absolute top-4 right-4 bg-primary text-on-primary px-4 py-2 rounded-full font-bold shadow-lg">
                  $4.50
                </div>
              </div>
              <div className="p-8">
                <div className="flex gap-2 mb-4">
                  <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Dark Roast
                  </span>
                  <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Nutty
                  </span>
                </div>
                <h3 className="font-headline text-2xl font-bold text-primary mb-2">
                  Signature Espresso
                </h3>
                <p className="font-body text-on-surface-variant text-sm mb-8">
                  Full-bodied with notes of dark chocolate and toasted hazelnuts.
                </p>
                <button className="w-full flex justify-between items-center py-4 text-primary font-bold border-t border-outline-variant/20 group/btn">
                  <span>Add to Order</span>
                  <span
                    className="material-symbols-outlined transition-transform group-hover/btn:translate-x-2"
                    data-icon="arrow_forward"
                  >
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group bg-surface-container-highest rounded-xl p-2 transition-all hover:-translate-y-2 duration-500">
              <div className="relative overflow-hidden rounded-xl h-[400px]">
                <img
                  alt="Velvet Latte"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  data-alt="Close-up of latte art with a swan pattern in a creamy white ceramic mug, soft morning light hitting the steamed milk texture"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdqs9Yl_npzVcilOl4S-GecL1vq_D-e8OrZAb8GXGHRG2yqvyVek4ZX8CcOaYIvPzJrrxj6h9ey-JqSGQb-QdsItrLpzZlr1gyf2AuCzR61OSEhUqcCZsokEsccRokkoltGme-o_fhEWUu0OQPtREiv9Zy1Kt25rZmf9rBizFAS78ehgj6z-PbERyG57XnxEQGP0Zy-pAHE8iRROD9_5UxP4Fd4oVEugotq1xVTaVfxCbumDHPFb-ON7XjXHBWs9WXSFfaN0JY3Kc"
                />
                <div className="absolute top-4 right-4 bg-primary text-on-primary px-4 py-2 rounded-full font-bold shadow-lg">
                  $5.50
                </div>
              </div>
              <div className="p-8">
                <div className="flex gap-2 mb-4">
                  <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Smooth
                  </span>
                  <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Silk
                  </span>
                </div>
                <h3 className="font-headline text-2xl font-bold text-primary mb-2">
                  Velvet Latte
                </h3>
                <p className="font-body text-on-surface-variant text-sm mb-8">
                  Steamed organic milk poured over our signature double shot.
                </p>
                <button className="w-full flex justify-between items-center py-4 text-primary font-bold border-t border-outline-variant/20 group/btn">
                  <span>Add to Order</span>
                  <span
                    className="material-symbols-outlined transition-transform group-hover/btn:translate-x-2"
                    data-icon="arrow_forward"
                  >
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group bg-surface-container-highest rounded-xl p-2 transition-all hover:-translate-y-2 duration-500">
              <div className="relative overflow-hidden rounded-xl h-[400px]">
                <img
                  alt="Honey-Infused Cappuccino"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  data-alt="A cappuccino with thick foam dusted with cinnamon, a honey stirrer resting on the saucer of a deep brown cup"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCngHPxqk-lzXjPvW6khrpIjFzSV_wAjjdNYDC_5tiEhsjmXSOiowGKi3j47HJ6VkiK18FrYSwfT8RpAxlhrOBH1-FCJn5bunGv4Ao_J8s44UOsNroaZ53RebCUV0H03x7_6mVAb9Q6RDgAEPF0fJYo7nKxCAMGvMfmb6BD64nMj3GVDNUs0Nq3eH_J9ZZ2BG4Q7VSZ89X8cVhx_n1CKP7FRpO2bEkjFWvJV4Jraz-HMWHAOr9Vs7w3YyL5MSgBhYb2QLbtoqrVZng"
                />
                <div className="absolute top-4 right-4 bg-primary text-on-primary px-4 py-2 rounded-full font-bold shadow-lg">
                  $6.50
                </div>
              </div>
              <div className="p-8">
                <div className="flex gap-2 mb-4">
                  <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Sweet
                  </span>
                  <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Artisan
                  </span>
                </div>
                <h3 className="font-headline text-2xl font-bold text-primary mb-2">
                  Honey-Infused Cappuccino
                </h3>
                <p className="font-body text-on-surface-variant text-sm mb-8">
                  A delicate balance of wildflower honey and frothy espresso.
                </p>
                <button className="w-full flex justify-between items-center py-4 text-primary font-bold border-t border-outline-variant/20 group/btn">
                  <span>Add to Order</span>
                  <span
                    className="material-symbols-outlined transition-transform group-hover/btn:translate-x-2"
                    data-icon="arrow_forward"
                  >
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20">
            <h2 className="font-headline text-4xl font-bold text-primary mb-4 italic">
              Words from our Alchemists
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto rounded-full opacity-20"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {/* Testimonial 1 */}
            <div className="bg-surface p-10 rounded-xl shadow-sm border border-outline-variant/10">
              <div className="flex gap-1 text-secondary mb-6">
                <span
                  className="material-symbols-outlined"
                  data-icon="star"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined"
                  data-icon="star"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined"
                  data-icon="star"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined"
                  data-icon="star"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined"
                  data-icon="star"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
              </div>
              <p className="font-body text-lg italic text-primary mb-8 leading-relaxed">
                "The atmosphere is as rich as the coffee. It's my morning ritual that I wouldn't trade for anything."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container-highest">
                  <img
                    alt="Julianne Reed"
                    className="w-full h-full object-cover"
                    data-alt="Portrait of a young professional woman smiling warmly in soft daylight"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4cQgRN4N7SXtkRCoVJp33Vb1Tx1SHT6odxxKHz7WfkrPKsRijpFEqOFlgF6pVKuCDlzitruvEhwyQQMh8Predg4EVczcOP6wvW-B_JOuUSeGWxlhecbFIH6j8t4h4Y4Lm7-DjyPEhsBGVvNOB8yYBOAMgoSBoCuRUVSzu56ISKsUbRUrNjK7Ko1n9dfqjA8mwwv-1Itny3U6KONJ4yKpRHzvFVSR01dmSkPqy4mGnuSHeV0Xxp_Redx-R7R4CJvplqpDacUL6qg8"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-primary">Julianne Reed</h4>
                  <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">
                    Architect
                  </p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-surface p-10 rounded-xl shadow-sm border border-outline-variant/10 transform md:translate-y-12">
              <div className="flex gap-1 text-secondary mb-6">
                <span
                  className="material-symbols-outlined"
                  data-icon="star"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined"
                  data-icon="star"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined"
                  data-icon="star"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined"
                  data-icon="star"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined"
                  data-icon="star"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
              </div>
              <p className="font-body text-lg italic text-primary mb-8 leading-relaxed">
                "I've traveled the world for coffee, and The Sensory Pour rivals the best of Milan and Seattle."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container-highest">
                  <img
                    alt="Marcus Thorne"
                    className="w-full h-full object-cover"
                    data-alt="Portrait of a middle-aged man with a neat beard and glasses, aesthetic studio lighting"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvirMX1gjqAsSIL1D9fzPfZloce2I4Y6ixB3cvsmgYCtF7cQtTySZdtUlZZTppe1pvIzB-U5EpTB-udaw0GNwGB1_PsWL0tbhVEEQqc45_iicC8cZ9iNCFuemsIdostJ5PF08_vHI-nh46lkiNKbwo-7OCl-6KDVdr8g0g2UQh92_7L2mzpjj0JisYpcd1SBWKe2Z3LTLxGLxFpViOkyFj-GDWgRHYsjkA4vF-YDWoaUM-0wKkY9ZRmzdjzmcJTpQd5-2PT3dXe1g"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-primary">Marcus Thorne</h4>
                  <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">
                    Coffee Critic
                  </p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-surface p-10 rounded-xl shadow-sm border border-outline-variant/10">
              <div className="flex gap-1 text-secondary mb-6">
                <span
                  className="material-symbols-outlined"
                  data-icon="star"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined"
                  data-icon="star"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined"
                  data-icon="star"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined"
                  data-icon="star"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined"
                  data-icon="star"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
              </div>
              <p className="font-body text-lg italic text-primary mb-8 leading-relaxed">
                "The Honey-Infused Cappuccino is a religious experience. The detail in every pour is unmatched."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container-highest">
                  <img
                    alt="Elena Soprano"
                    className="w-full h-full object-cover"
                    data-alt="Portrait of a woman with elegant features in a cozy knit sweater, blurred warm cafe interior in background"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAiMc6Np1lv0Wlmhscx6rzhTnPZSD3bjsWhcUr6ZnOx-lJU7hOcLd8afZSD7NNIkYAsrjL25QDL4CqkYSE71gNLKwLL_6Ril1G8gEdcXu_bO0Pkmjw1pHYu3p9pLy8ExDoXlmteArqYHkFcFWUmf93hhPqqcGzZnRH2fLFb1Z7yDuxnCAud9CzYmTdSWoiCuHP6OUPMuK6rkHxj1IJnrJadnpxzI8NP_ca6qIo_eUxa5A1splYyCQT--8qUQEAknL4LT_9NjcDEQU"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-primary">Elena Soprano</h4>
                  <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">
                    Artist
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="py-24 bg-primary-container text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-8 relative z-10 flex flex-col items-center text-center">
          <h2 className="font-headline text-4xl md:text-5xl font-bold mb-6">
            Join the Sensory Club
          </h2>
          <p className="font-body text-stone-400 max-w-xl mb-12">
            Subscribe for early access to seasonal roasts, brewing guides, and exclusive cafe events.
          </p>
          <form className="w-full max-w-lg flex flex-col sm:flex-row gap-4">
            <input
              className="flex-1 bg-white/5 border-none border-b border-outline-variant/30 text-white placeholder:text-stone-600 focus:ring-0 focus:border-primary-fixed-dim transition-all rounded-full px-8 py-4"
              placeholder="Enter your email"
              type="email"
            />
            <button className="bg-primary-fixed text-on-primary-fixed px-10 py-4 rounded-full font-bold hover:opacity-90 transition-opacity">
              Subscribe
            </button>
          </form>
        </div>
        {/* Decorative circle */}
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
      </section>
    </main>
  );
};

export default Home;
