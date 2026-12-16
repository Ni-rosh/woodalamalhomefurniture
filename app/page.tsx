"use client";

import Image from "next/image";
import { useState } from "react";

const whatsappUrl =
  "https://wa.me/971562839223?text=Hello%20Wood%20Al%20Amal%2C%20I%27m%20enquiring%20about%20custom%20furniture%20and%20interior%20woodwork.";

const products = [
  { name: "Bedroom Furniture", image: "photo-1616486338812-3dadae4b4ace", position: "center" },
  { name: "Wardrobes", image: "photo-1631679706909-1844bbd07221", position: "center" },
  { name: "Modular Kitchens", image: "photo-1600585154340-be6161a56a0c", position: "center" },
  { name: "Office Furniture", image: "photo-1497366754035-f200968a6e72", position: "center" },
  { name: "TV Units", image: "photo-1600210492486-724fe5c67fb0", position: "center" },
  { name: "Beds", image: "photo-1616594039964-ae9021a400a0", position: "center" },
  { name: "Dressing Tables", image: "photo-1616486029423-aaa4789e8c9a", position: "center" },
  { name: "Storage Solutions", image: "photo-1618221195710-dd6b41faaea6", position: "center" },
];

const gallery = [
  { image: "photo-1600210492486-724fe5c67fb0", label: "Thoughtful living spaces", wide: true },
  { image: "photo-1600607687939-ce8a6c25118c", label: "A place to unwind" },
  { image: "photo-1600566753086-00f18fb6b3ea", label: "Details made for you" },
  { image: "photo-1600607687920-4e2a09cf159d", label: "Warm, welcoming interiors" },
  { image: "photo-1600566753190-17f0baa2a6c3", label: "Crafted for everyday living", wide: true },
];

const imageUrl = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.1 11.8a8.1 8.1 0 0 1-12 7.1L3 20l1.2-5A8.1 8.1 0 1 1 20.1 11.8Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M8.2 7.9c.2-.4.5-.4.8-.4h.3c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4 0 .6l-.5.6c-.2.2-.2.4 0 .6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .3-.2 1.1-.7 1.5-.5.5-1.3.7-2 .5-1-.2-2.2-.8-3.5-2-1.5-1.4-2.4-3-2.6-4-.2-.9.1-1.5.4-1.9Z" fill="currentColor" />
    </svg>
  );
}

function SectionHeading({ eyebrow, title, copy, light = false }: { eyebrow: string; title: string; copy?: string; light?: boolean }) {
  return (
    <div className="max-w-2xl">
      <span className={`eyebrow ${light ? "!text-[#d9b7a5]" : ""}`}>{eyebrow}</span>
      <h2 className={`display-title mt-5 text-5xl sm:text-6xl ${light ? "!text-white" : ""}`}>{title}</h2>
      {copy && <p className={`mt-5 max-w-xl text-[.96rem] leading-7 ${light ? "text-white/70" : "text-[#69747a]"}`}>{copy}</p>}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Our Work", href: "#work" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <main>
      <header className="sticky top-0 z-30 border-b border-[#e9e4dc] bg-[#fbfaf7]/95 shadow-[0_3px_14px_rgba(21,43,60,.06)] backdrop-blur-md">
        <div className="mx-auto flex min-h-[86px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
          <a href="#home" onClick={closeMenu} className="flex shrink-0 items-center gap-3" aria-label="Wood Al Amal home">
            <Image src="/logo.png" alt="Wood Al Amal monogram logo" width={76} height={60} priority className="h-14 w-[68px] object-contain" />
            <span className="max-w-[190px] text-[.56rem] font-extrabold uppercase leading-[1.25] tracking-[.045em] text-[#d7232a] sm:max-w-[320px] sm:text-[.8rem] sm:tracking-[.055em]">
              Wood Al Amal Home Furniture <span className="mt-0.5 block text-[.53rem] font-extrabold tracking-[.075em] text-[#24245e] sm:text-[.72rem]">Manufacturing L.L.C.S.P</span>
              <span className="mt-1 hidden text-[.6rem] font-semibold uppercase tracking-[.12em] text-[#343447] md:block">Your space, our craftsmanship</span>
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex xl:gap-9">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-base font-semibold text-[#34434d] transition-colors hover:text-burgundy">{link.label}</a>
            ))}
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="primary-button !min-h-[46px] !px-5">
              <WhatsAppIcon /> WhatsApp
            </a>
          </nav>

          <button type="button" className="flex h-11 w-11 items-center justify-center text-navy lg:hidden" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span className="text-2xl leading-none" aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>
        {menuOpen && (
          <nav aria-label="Mobile navigation" className="absolute inset-x-0 top-full border-t border-[#e9e4dc] bg-[#fbfaf7] px-6 py-5 shadow-lg lg:hidden">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu} className="block border-b border-[#e9e4dc] py-3.5 text-sm font-semibold text-navy">{link.label}</a>
            ))}
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="primary-button mt-5 w-full"><WhatsAppIcon /> WhatsApp enquiry</a>
          </nav>
        )}
      </header>

      <section id="home" className="hero-image relative flex min-h-[650px] items-center sm:min-h-[740px]">
        <div className="mx-auto w-full max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20">
          <div className="hero-content max-w-[760px]">
            <span className="eyebrow !text-[#ead2bf]">Made for your space</span>
            <h1 className="display-title mt-7 max-w-[740px] text-6xl !leading-[.94] !text-white sm:text-7xl lg:text-[88px]">We Design.<br />We Create.<br /><span className="text-[#e7c7ad]">We Deliver.</span></h1>
            <p className="mt-7 text-lg font-light tracking-wide text-white/85 sm:text-xl">Your Space, Our Craftsmanship.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#work" className="primary-button">Explore Our Work <ArrowIcon /></a>
              <a href="#contact" className="outline-button">Contact Us</a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 right-7 hidden items-center gap-3 text-[.62rem] font-semibold uppercase tracking-[.24em] text-white/75 md:flex"><span className="h-px w-12 bg-white/70" /> Sharjah · United Arab Emirates</div>
      </section>

      <section id="about" className="bg-ivory px-6 py-24 sm:px-10 sm:py-32 lg:px-20">
        <div className="mx-auto grid max-w-[1240px] items-center gap-14 lg:grid-cols-[.95fr_1.05fr] lg:gap-24">
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="absolute -bottom-5 -left-5 h-2/3 w-2/3 bg-sand" />
            <div className="relative aspect-[4/4.5] overflow-hidden">
              <Image src={imageUrl("photo-1600607687939-ce8a6c25118c", 1000)} alt="Calm modern living room with bespoke wood accents" fill sizes="(max-width: 1024px) 90vw, 40vw" className="object-cover" />
            </div>
            <div className="absolute -right-4 bottom-8 bg-burgundy px-6 py-5 text-white sm:-right-8 sm:px-8 sm:py-6">
              <p className="font-display text-2xl">Made with care</p><p className="mt-1 text-[.62rem] uppercase tracking-[.17em] text-white/75">For the way you live</p>
            </div>
          </div>
          <div className="py-4 lg:py-10">
            <span className="eyebrow">A little about us</span>
            <h2 className="display-title mt-5 text-5xl sm:text-6xl">Spaces that feel<br className="hidden sm:block" /> like <span className="text-burgundy">yours.</span></h2>
            <p className="mt-7 text-[.98rem] leading-8 text-[#69747a]">At Wood Al Amal, we manufacture customized MDF furniture and interior woodwork shaped around your space, your taste and the way you live. From the first idea to the finishing details, we bring thoughtful design and skilled making together.</p>
            <p className="mt-4 text-[.98rem] leading-8 text-[#69747a]">Our work is made for homes, offices, hotels and commercial spaces—bringing beauty, function and considered storage into everyday surroundings.</p>
            <a href="#contact" className="mt-8 inline-flex items-center gap-3 border-b border-burgundy pb-2 text-[.72rem] font-bold uppercase tracking-[.14em] text-burgundy">Let’s talk about your space <ArrowIcon /></a>
          </div>
        </div>
      </section>

      <section id="work" className="bg-sand px-6 py-24 sm:px-10 sm:py-28 lg:px-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="Made for the way you live" title="Our furniture" copy="Considered pieces and custom solutions for the spaces you call your own." />
            <a href="#contact" className="mb-1 inline-flex shrink-0 items-center gap-3 border-b border-navy pb-2 text-[.7rem] font-bold uppercase tracking-[.13em] text-navy">Discuss a project <ArrowIcon /></a>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <a href="#contact" key={product.name} className="product-card group block">
                <div className="relative aspect-[4/4.6] overflow-hidden bg-[#e1d9ce]">
                  <Image src={imageUrl(product.image, 700)} alt={`${product.name} custom furniture inspiration`} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 22vw" className="object-cover" style={{ objectPosition: product.position }} />
                  <span className="absolute bottom-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#fbfaf7] text-navy"><ArrowIcon className="product-arrow" /></span>
                </div>
                <h3 className="mt-4 font-display text-[1.7rem] leading-tight text-navy">{product.name}</h3>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy px-6 py-24 sm:px-10 sm:py-28 lg:px-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow !text-[#d9b7a5]">The Wood Al Amal touch</span>
            <h2 className="display-title mt-5 text-5xl !text-white sm:text-6xl">Our MDF Woodwork Services <span className="text-[#e7c7ad]">&amp; Why Choose Us</span></h2>
            <p className="mx-auto mt-5 max-w-2xl text-[.96rem] leading-7 text-white/70">Thoughtful furniture and interior woodwork, made to suit your space.</p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 md:gap-7">
            <article className="group border-t-4 border-burgundy bg-[#fbfaf7] p-7 shadow-lg transition-transform duration-300 hover:-translate-y-1 sm:p-9">
              <span className="text-[.66rem] font-bold uppercase tracking-[.19em] text-burgundy">Made for your space</span>
              <h3 className="display-title mt-3 text-4xl sm:text-[2.65rem]">Our MDF Woodwork Services</h3>
              <ul className="mt-7 grid gap-x-5 gap-y-4 sm:grid-cols-2">
                {[
                  "Modular MDF Kitchen Cabinets",
                  "Custom-Made Wardrobes",
                  "Inbuilt Wardrobes",
                  "Single & Double-Decker Beds",
                  "Bedside Tables & Tea Tables",
                  "TV Tables & TV Units",
                  "Dressing Tables",
                  "Office Furniture & Workstations",
                  "Hotel Furniture",
                  "Custom-Made Cabinets & Storage Units",
                ].map((service) => (
                  <li key={service} className="flex items-start gap-3 text-sm leading-6 text-[#536068]">
                    <span className="mt-[.55rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-burgundy" />{service}
                  </li>
                ))}
              </ul>
            </article>

            <article className="group border-t-4 border-[#d6b79f] bg-sand p-7 shadow-lg transition-transform duration-300 hover:-translate-y-1 sm:p-9">
              <span className="text-[.66rem] font-bold uppercase tracking-[.19em] text-burgundy">The details make a difference</span>
              <h3 className="display-title mt-3 text-4xl sm:text-[2.65rem]">Why Choose Our MDF Works?</h3>
              <ul className="mt-7 grid gap-4">
                {[
                  "Customized sizes and designs",
                  "Variety of colours and finishes",
                  "Classic and modern styles",
                  "Neat and elegant finishing",
                  "Functional storage solutions",
                  "Attention to detail",
                ].map((reason) => (
                  <li key={reason} className="flex items-start gap-3 text-sm leading-6 text-[#536068]">
                    <span className="mt-[.55rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-burgundy" />{reason}
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/20 pt-9 text-center sm:flex-row sm:text-left">
            <p className="max-w-3xl font-display text-3xl leading-tight text-white sm:text-4xl">Contact us today for customized MDF furniture and quotations.</p>
            <a href="#contact" className="primary-button shrink-0">Contact Us <ArrowIcon /></a>
          </div>
        </div>
      </section>

      <section className="bg-ivory px-6 py-24 sm:px-10 sm:py-28 lg:px-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="Spaces & details" title="A look at our world" copy="A little inspiration for the spaces we shape and the details we love." />
            <a href="https://www.instagram.com/infowoodamalfurniture/" target="_blank" rel="noreferrer" className="mb-1 inline-flex items-center gap-2 border-b border-burgundy pb-2 text-[.7rem] font-bold uppercase tracking-[.12em] text-burgundy">Follow along <ArrowIcon /></a>
          </div>
          <div className="mt-11 grid auto-rows-[220px] grid-cols-2 gap-3 sm:auto-rows-[260px] sm:grid-cols-3 sm:gap-4 lg:auto-rows-[290px]">
            {gallery.map((item, index) => (
              <div key={item.image} className={`gallery-image relative overflow-hidden bg-sand ${item.wide ? "col-span-2" : ""} ${index === 1 ? "sm:row-span-2" : ""}`}>
                <Image src={imageUrl(item.image, 1000)} alt={item.label} fill sizes="(max-width: 640px) 90vw, 50vw" className="object-cover" />
                <span className="absolute bottom-5 left-5 z-10 font-display text-2xl text-white sm:bottom-6 sm:left-6 sm:text-3xl">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#f0e9df] px-6 py-24 sm:px-10 sm:py-28 lg:px-20">
        <div className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[1fr_.85fr] lg:gap-24">
          <div>
            <SectionHeading eyebrow="We’re here to help" title="Let’s make room for something lovely." copy="Tell us a little about your space or what you have in mind. We’d be happy to hear from you." />
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="primary-button mt-8"><WhatsAppIcon /> Enquire on WhatsApp</a>
          </div>
          <div className="border-t border-[#d8cec2] pt-7">
            <div className="grid gap-7 sm:grid-cols-2">
              <div>
                <h3 className="text-[.66rem] font-bold uppercase tracking-[.19em] text-burgundy">Call us</h3>
                <div className="mt-4 flex flex-col gap-3 text-[.96rem] font-medium text-navy">
                  <a className="hover:text-burgundy" href="tel:+971562839223">+971 56 283 9223</a>
                  <a className="hover:text-burgundy" href="tel:+971568634375">+971 56 863 4375</a>
                  <a className="hover:text-burgundy" href="tel:+971501964248">+971 50 196 4248</a>
                </div>
              </div>
              <div>
                <h3 className="text-[.66rem] font-bold uppercase tracking-[.19em] text-burgundy">Email</h3>
                <a className="mt-4 inline-block break-all text-[.94rem] font-medium text-navy hover:text-burgundy" href="mailto:infowoodamalfurniture@gmail.com">infowoodamalfurniture@gmail.com</a>
              </div>
              <div className="sm:col-span-2">
                <h3 className="text-[.66rem] font-bold uppercase tracking-[.19em] text-burgundy">Visit us</h3>
                <p className="mt-4 max-w-md text-[.94rem] leading-7 text-navy">Unit No. 2, Industrial Area 4,<br />Al Wahda Road, Sharjah, UAE.</p>
              </div>
              <div>
                <h3 className="text-[.66rem] font-bold uppercase tracking-[.19em] text-burgundy">Follow along</h3>
                <div className="mt-4 flex flex-col gap-3 text-sm font-medium text-navy">
                  <a href="https://www.instagram.com/infowoodamalfurniture/" target="_blank" rel="noreferrer" className="hover:text-burgundy">Instagram <span aria-hidden="true">↗</span></a>
                  {/* Temporarily hidden; restore the Facebook link when needed.
                  <a href="https://www.facebook.com/infowoodamalfurniture" target="_blank" rel="noreferrer" className="hover:text-burgundy">Facebook <span aria-hidden="true">↗</span></a>
                  */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#102331] px-6 py-5 text-white sm:px-10 lg:px-20">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="Wood Al Amal logo" width={64} height={48} className="h-10 w-[54px] rounded-sm bg-white object-contain p-1" />
            <div><p className="text-[.72rem] font-bold uppercase tracking-[.11em]">Wood Al Amal</p><p className="mt-0.5 max-w-[270px] text-[.61rem] leading-4 text-white/60">Home Furniture Manufacturing L.L.C.S.P</p></div>
          </div>
          <div className="flex flex-col gap-1 text-[.72rem] leading-5 text-white/70 sm:items-end">
            <p><a href="tel:+971562839223" className="hover:text-white">+971 56 283 9223</a><span className="px-2">·</span><a href="mailto:infowoodamalfurniture@gmail.com" className="hover:text-white">Email us</a></p>
            <p>
              <a href="https://www.instagram.com/infowoodamalfurniture/" target="_blank" rel="noreferrer" className="hover:text-white">Instagram</a>
              {/* Temporarily hidden; restore the Facebook link when needed.
              <span className="px-2">·</span><a href="https://www.facebook.com/infowoodamalfurniture" target="_blank" rel="noreferrer" className="hover:text-white">Facebook</a>
              */}
            </p>
            <p className="text-white/55">© {new Date().getFullYear()} Wood Al Amal. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat with Wood Al Amal on WhatsApp" className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#238b62] text-white shadow-[0_8px_24px_rgba(16,35,49,.28)] transition hover:-translate-y-1 hover:bg-[#1d7754]">
        <WhatsAppIcon className="!h-7 !w-7" />
      </a>
    </main>
  );
}
