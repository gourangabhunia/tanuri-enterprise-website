// Testing GitHub Update
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import {
  HardHat, ShieldCheck, Phone, Search, Menu, X, ArrowRight,
  Truck, Award, Headphones, Mail, MapPin, Clock, MessageCircle,
  Footprints, Hand, Glasses, Wind, Shirt, Shield, Ear,
  ChevronLeft, ChevronRight, Settings, PlayCircle,
  MailIcon,
} from "lucide-react";

const PHONE = "919836548737";
const WHATSAPP = `https://wa.me/${PHONE}`;
const image = (name) => `/products/${name}`;

const categories = [
  { name: "Broiler Suits & Coveralls", key: "suits", image: image("broiler-suits-coveralls (1).jpg"), icon: Shirt },
  { name: "Safety Helmets", key: "helmets", image: image("safety-helmets.jpg"), icon: HardHat },
  { name: "Safety Shoes", key: "shoes", image: image("safety-shoes (1).jpg"), icon: Footprints },
  { name: "Safety Gloves", key: "gloves", image: image("safety-gloves (1).jpg"), icon: Hand },
  { name: "Safety Goggles", key: "goggles", image: image("safety-goggles (1).jpg"), icon: Glasses },
  { name: "Respiratory Protection", key: "respirators", image: image("respiratory-protection (1).jpg"), icon: Wind },
  { name: "Safety Jackets", key: "jackets", image: image("safety-jackets.jpg"), icon: Shield },
  { name: "Fall Protection", key: "harness", image: image("fall-protection (1).jpg"), icon: ShieldCheck },
  { name: "Ear Protection", key: "ear", image: image("ear-protection.jpg"), icon: Ear },
  { name: "Road Safety Products", key: "road", image: image("road-safety-products (1).jpg"), icon: Shield },
];

const products = [
  { id: 1, name: "Safety Helmet", category: "Head Protection", key: "helmets", model: "Industrial protective headgear", image: image("safety-helmets.jpg") },
  { id: 2, name: "Yellow Safety Helmet", category: "Head Protection", key: "helmets", model: "Yellow industrial helmet", image: image("safety-helmets.jpg") },
  { id: 3, name: "White Safety Helmet", category: "Head Protection", key: "helmets", model: "White protective headgear", image: image("white-helmet.png") },
  { id: 4, name: "Safety Shoes", category: "Foot Protection", key: "shoes", model: "Industrial protective footwear", image: image("safety-shoes (1).jpg") },
  { id: 5, name: "Black Industrial Safety Shoes", category: "Foot Protection", key: "shoes", model: "Protective industrial footwear", image: image("black.png") },
  { id: 6, name: "Safety Gloves", category: "Hand Protection", key: "gloves", model: "Industrial hand protection", image: image("safety-gloves (1).jpg") },
  { id: 7, name: "Chemical Protection Gloves", category: "Hand Protection", key: "gloves", model: "Chemical resistant gloves", image: image("chemical.png") },
  { id: 8, name: "Safety Goggles", category: "Eye Protection", key: "goggles", model: "Industrial eye protection", image: image("safety-goggles (1).jpg") },
  { id: 9, name: "Respiratory Mask", category: "Respiratory Protection", key: "respirators", model: "Workplace respiratory protection", image: image("respiratory-protection (1).jpg") },
  { id: 10, name: "High Visibility Safety Jacket", category: "Body Protection", key: "jackets", model: "Reflective protective workwear", image: image("safety-jackets.jpg") },
  { id: 11, name: "Fall Protection Harness", category: "Fall Protection", key: "harness", model: "Personal fall protection equipment", image: image("fall-protection (1).jpg") },
  { id: 12, name: "Industrial Ear Protection", category: "Hearing Protection", key: "ear", model: "Hearing protection equipment", image: image("ear-protection.jpg") },
  { id: 13, name: "Traffic Safety Cones", category: "Road Safety", key: "road", model: "Road and workplace safety", image: image("traffic.png") },
  { id: 14, name: "Disposable Coverall Suit", category: "Broiler Suits & Coveralls", key: "suits", model: "Disposable protective coverall", image: image("disposable-coverall-suit.jpg") },
  { id: 15, name: "Chemical Protection Suit", category: "Broiler Suits & Coveralls", key: "suits", model: "Chemical protective workwear", image: image("chemical-protection-suit.jpg") },
  { id: 16, name: "Fire Retardant Suit", category: "Broiler Suits & Coveralls", key: "suits", model: "Fire resistant workwear", image: image("fire-retardant-suit.jpg") },
  { id: 17, name: "Reusable Workwear Suit", category: "Broiler Suits & Coveralls", key: "suits", model: "Industrial protective coverall", image: image("reusable-workwear-suit.jpg") },
  { id: 18, name: "Anti-Static Coverall Suit", category: "Broiler Suits & Coveralls", key: "suits", model: "Anti-static protective workwear", image: image("anti-static-coverall-suit.jpg") },
  { id: 19, name: "SMS Fabric Coverall Suit", category: "Broiler Suits & Coveralls", key: "suits", model: "SMS protective coverall", image: image("sms-fabric-coverall-suit.jpg") },
  { id: 20, name: "High Visibility Coverall Suit", category: "Broiler Suits & Coveralls", key: "suits", model: "Reflective industrial workwear", image: image("high-visibility-coverall-suit.jpg") },
  { id: 21, name: "Microporous Coverall Suit", category: "Broiler Suits & Coveralls", key: "suits", model: "Microporous protective clothing", image: image("microporous-coverall-suit.jpg") },
];

const benefits = [
  { icon: Award, title: "Quality Products", text: "Explore industrial safety products for workplace requirements." },
  { icon: Truck, title: "Pan India Supply", text: "Discuss delivery options and product availability with our team." },
  { icon: Headphones, title: "Dedicated Support", text: "Get assistance choosing suitable safety products." },
  { icon: Settings, title: "Wide Product Range", text: "Multiple industrial safety categories in one place." },
];

function EnquireButton({ product = "Industrial safety products", className = "" }) {
  const message = encodeURIComponent(
    `Hello Tanusri Enterprise, I want to enquire about ${product}. Please share product details and availability.`
  );

  return (
    <a
      href={`${WHATSAPP}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex min-h-9 items-center justify-center gap-2 rounded-md bg-[#ff520b] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#e94700] ${className}`}
    >
      <MessageCircle size={15} />
      Enquire Now
    </a>
  );
}

/* PRODUCT DETAILS POPUP */
function ProductDetailsModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${product.name} details`}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-white text-slate-800 shadow-md hover:bg-orange-50"
        >
          <X size={22} />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div className="flex min-h-[260px] items-center justify-center bg-slate-50 p-5 sm:min-h-[400px]">
            <img
              src={product.image}
              alt={product.name}
              className="max-h-[360px] w-full object-contain"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          </div>

          <div className="flex flex-col justify-center p-5 sm:p-8">
            <span className="mb-3 inline-flex w-fit rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-[#ff520b]">
              {product.category || "Industrial Safety Product"}
            </span>

            <h2 className="text-2xl font-black leading-tight text-slate-900 sm:text-3xl">
              {product.name}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {product.model || "Industrial safety product for workplace protection."}
            </p>

            <div className="mt-5 space-y-3 border-y border-slate-100 py-4">
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <ShieldCheck size={18} className="shrink-0 text-[#ff520b]" />
                Industrial safety product
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-700">
                <MessageCircle size={18} className="shrink-0 text-[#ff520b]" />
                Contact us for price and availability
              </div>
            </div>

            <EnquireButton
              product={product.name}
              className="mt-5 min-h-12 w-full text-sm"
            />

            <button
              type="button"
              onClick={onClose}
              className="mt-3 min-h-10 w-full rounded-lg border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Header({ onOpenCatalog }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const links = [
    ["Home", "#home"],
    ["Products", "#products"],
    ["Broiler Suits", "#broiler-suits"],
    ["Categories", "#categories"],
    ["About Us", "#about"],
    ["Contact", "#contact"],
  ];

  function searchProducts(event) {
    event.preventDefault();
    onOpenCatalog("all", search);
  }

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex min-h-16 w-[calc(100%-28px)] max-w-[1200px] items-center justify-between gap-4 sm:w-[calc(100%-48px)]">
        <a href="#home" className="flex shrink-0 items-center gap-2.5">
          <div className="grid h-11 w-11 place-items-center rounded-full bg-orange-50 text-[#ff520b]">
            <a href="#home" className="flex shrink-0 items-center">
              <img
                src="/tanushri-logo.png"
                alt="TANUSHRI ENTERPRISE"
                className="h-12 w-auto max-w-[280px] object-contain"
              />
            </a>
          </div>

          <div>
            <strong className="block text-sm font-black tracking-wide text-slate-900">
              TANUSRI <span className="text-[#ff520b]">ENTERPRISE</span>
            </strong>
            <small className="text-[10px] text-slate-500">Your Safety Our Priority</small>
          </div>
        </a>

        <nav className="hidden items-center gap-4 lg:flex">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="text-xs font-bold text-slate-700 transition hover:text-[#ff520b]">
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <form onSubmit={searchProducts} className="flex h-9 w-44 items-center gap-2 rounded-lg bg-slate-100 px-3">
            <input
              aria-label="Search products"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products..."
              className="min-w-0 w-full bg-transparent text-xs outline-none"
            />
            <button type="submit" aria-label="Search">
              <Search size={17} />
            </button>
          </form>

          <a
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#ff520b] px-3 text-xs font-bold text-white"
            href={`tel:+${PHONE}`}
          >
            <Phone size={16} />
            <span>Call Us<br />+91 9836548737</span>
          </a>
        </div>

        <button
          className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-orange-50 text-[#ff520b] md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {menuOpen && (
        <nav className="grid gap-1 border-t border-slate-200 bg-white p-3 md:hidden">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-semibold hover:bg-orange-50"
            >
              {label}
            </a>
          ))}
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="rounded-md px-3 py-2 text-sm font-semibold text-[#ff520b]">
            Call / WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}

const heroImages = [
  "/hero/industrial-factory.jpg",
  "/hero/construction-site.jpg",
  "/hero/industrial-warehouse.jpg",
  "/hero/welding-workshop.jpg",
  "/hero/industrial-plant.jpg",
  "/hero/machine-maintenance.jpg",
];

function Hero() {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImage((current) => (current + 1) % heroImages.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative mx-auto my-4 min-h-[340px] w-[calc(100%-28px)] max-w-[1500px] overflow-hidden rounded-2xl border border-slate-200 sm:my-6 sm:min-h-[390px] sm:w-[calc(100%-64px)] lg:w-[calc(100%-100px)]"
    >
      {heroImages.map((src, index) => (
        <div
          key={src}
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out"
          style={{
            backgroundImage: `url("${src}")`,
            opacity: activeImage === index ? 1 : 0,
            zIndex: 0,
          }}
        />
      ))}

      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-white/95 via-white/65 to-transparent" />

      <div className="relative z-[2] mx-auto flex min-h-[340px] w-full items-center px-4 py-8 sm:min-h-[390px] sm:px-8 lg:px-10">
        <motion.div
          className="w-full max-w-xl text-[#101a2b]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-2 inline-block text-[11px] font-black tracking-wider text-[#ff520b]">
            TANUSRI ENTERPRISE
          </span>

          <h1 className="text-4xl font-black leading-[1.04] tracking-tight sm:text-5xl">
            Complete Industrial
            <span className="block text-[#ff520b]">Safety Solutions</span>
          </h1>

          <p className="my-4 max-w-md text-sm leading-relaxed text-slate-700">
            High quality protective wear, broiler suits and industrial safety products for a safer and more secure workplace.
          </p>

          <div className="flex flex-wrap gap-x-4 gap-y-3 text-xs font-bold text-slate-700">
            <span className="flex items-center gap-1.5"><ShieldCheck size={16} className="text-[#ff520b]" /> Premium Quality</span>
            <span className="flex items-center gap-1.5"><Truck size={16} className="text-[#ff520b]" /> Pan India Supply</span>
            <span className="flex items-center gap-1.5"><Headphones size={16} className="text-[#ff520b]" /> Dedicated Support</span>
            <span className="flex items-center gap-1.5"><Settings size={16} className="text-[#ff520b]" /> Wide Product Range</span>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <a href="#products" className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#ff520b] px-4 text-xs font-extrabold text-white transition hover:bg-[#e94700]">
              Explore Products <ArrowRight size={17} />
            </a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white/90 px-4 text-xs font-extrabold text-slate-900 transition hover:bg-orange-50">
              <PlayCircle size={19} /> Contact Our Team
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProductShelf({ title, eyebrow, items, onViewAll, onSelect }) {
  const track = useRef(null);

  function scroll(direction) {
    if (!track.current) return;

    track.current.scrollBy({
      left: direction * track.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  }

  return (
    <section className="border-b border-slate-100 py-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          {eyebrow && (
            <span className="mb-1 ml-4 block text-[9px] font-black tracking-widest text-[#ff520b]">
              {eyebrow}
            </span>
          )}

          <h2 className="border-l-4 border-[#ff520b] pl-3 text-xl font-black leading-tight sm:text-2xl">
            {title}
          </h2>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-extrabold text-[#e94700] hover:text-[#a83200] sm:text-xs"
        >
          {title === "Shop by Category"
            ? "View All Categories"
            : title === "Broiler Suit Collection"
              ? "View All Broiler Suits"
              : "View All Products"}
          <ArrowRight size={15} />
        </button>
      </div>

      <div className="relative min-w-0">
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label="Scroll left"
          className="absolute left-0 top-1/2 z-10 grid h-9 w-9 -translate-x-1/3 -translate-y-1/2 place-items-center rounded-full bg-[#ff520b] text-white shadow-md hover:bg-[#e94700]"
        >
          <ChevronLeft size={22} />
        </button>

        <div ref={track} className="shelf-track px-1 py-2">
          {items.map((item) => (
            <motion.button
              key={item.id ?? item.key ?? item.name}
              type="button"
              onClick={() => onSelect(item)}
              className="shelf-card flex flex-col items-center justify-between rounded-xl border border-slate-200 bg-white text-slate-900 transition hover:border-[#ff520b] hover:shadow-md"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <div className="shelf-image">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              </div>

              <span className="flex min-h-10 w-full items-center justify-center px-1 text-center text-[10px] font-extrabold leading-tight sm:text-xs">
                {item.name}
              </span>
            </motion.button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label="Scroll right"
          className="absolute right-0 top-1/2 z-10 grid h-9 w-9 translate-x-1/3 -translate-y-1/2 place-items-center rounded-full bg-[#ff520b] text-white shadow-md hover:bg-[#e94700]"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </section>
  );
}

function CatalogPage({
  view,
  searchTerm,
  onBack,
  onSelectCategory,
  onSelectProduct,
}) {
  const [search, setSearch] = useState(searchTerm || "");

  const selectedCategory = categories.find((item) => item.key === view);

  const title = selectedCategory
    ? selectedCategory.name
    : view === "suits"
      ? "Broiler Suit Collection"
      : view === "categories"
        ? "All Safety Categories"
        : "All Safety Products";

  const filtered = products.filter((product) => {
    const matchesCategory =
      view === "all" || view === "categories" || !view
        ? true
        : product.key === view;

    const matchesSearch =
      `${product.name} ${product.category} ${product.model}`
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="mx-auto min-h-[70vh] w-[calc(100%-28px)] max-w-[1200px] py-8 pb-16 sm:w-[calc(100%-48px)]">
      <button onClick={onBack} className="inline-flex items-center gap-2 py-2 text-xs font-extrabold text-[#e94700]">
        <ChevronLeft size={18} /> Back to Homepage
      </button>

      <div className="my-5">
        <span className="text-[10px] font-black tracking-widest text-[#ff520b]">TANUSRI ENTERPRISE</span>
        <h1 className="mt-1 text-3xl font-black leading-tight sm:text-4xl">{title}</h1>
        <p className="mt-2 text-sm text-slate-600">
          Explore products and contact us for specifications and availability.
        </p>
      </div>

      {view === "categories" && (
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                key={category.key}
                className="flex flex-col items-center gap-2 rounded-lg border border-slate-200 bg-white p-4 text-center transition hover:border-[#ff520b] hover:shadow-md"
                onClick={() => onSelectCategory(category.key)}
              >
                <Icon size={28} className="text-[#ff520b]" />
                <span className="text-sm font-bold">{category.name}</span>
                <ArrowRight size={16} />
              </button>
            );
          })}
        </div>
      )}

      <label className="my-5 flex min-h-11 w-full max-w-lg items-center gap-2.5 rounded-lg border border-slate-200 px-3">
        <Search size={18} />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={`Search ${title.toLowerCase()}...`}
          className="min-w-0 w-full bg-transparent text-sm outline-none"
        />
        {search && (
          <button onClick={() => setSearch("")} type="button" aria-label="Clear search">
            <X size={17} />
          </button>
        )}
      </label>

      <p className="mb-3 text-xs text-slate-500">{filtered.length} products found</p>

      {filtered.length ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {filtered.map((product) => (
            <article key={product.id} className="min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                aria-label={`View details for ${product.name}`}
                className="product-image-wrap relative w-full cursor-pointer bg-white text-left"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
                <span className="absolute left-2 top-2 rounded bg-orange-50 px-2 py-1 text-[8px] font-black text-[#e94700]">
                  SAFETY PRODUCT
                </span>
                <span className="absolute bottom-2 right-2 rounded bg-white/95 px-2 py-1 text-[10px] font-bold text-[#ff520b] shadow">
                  View Details
                </span>
              </button>

              <div className="p-3">
                <span className="text-[9px] font-extrabold text-[#e94700]">{product.category}</span>
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="my-1.5 block w-full text-left text-xs font-bold leading-snug text-slate-900 hover:text-[#ff520b] sm:text-sm"
                >
                  {product.name}
                </button>
                <p className="text-xs leading-relaxed text-slate-500">{product.model}</p>
                <div className="mt-3 border-t border-slate-100 pt-2.5">
                  <EnquireButton product={product.name} className="w-full" />
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid place-items-center py-16 text-center text-slate-500">
          <Search size={30} />
          <h3 className="mt-3 font-bold">No products found</h3>
          <p className="mt-1 text-sm">Try another search term.</p>
        </div>
      )}
    </section>
  );
}

function WhyUs() {
  return (
    <section className="bg-[#fff4ec] py-7">
      <div className="mx-auto grid w-[calc(100%-28px)] max-w-[1200px] grid-cols-1 gap-6 sm:w-[calc(100%-48px)] lg:grid-cols-[0.8fr_2fr]">
        <div className="border-b border-[#ffccb0] pb-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-5">
          <h2 className="text-2xl font-black leading-tight">
            Why Choose<br />
            <span className="text-[#ff520b]">TANUSRI ENTERPRISE?</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
          {benefits.map(({ icon: Icon, title, text }) => (
            <div className="flex items-start gap-3" key={title}>
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-orange-50 text-[#ff520b]">
                <Icon size={23} />
              </div>
              <div>
                <h3 className="text-xs font-extrabold">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-8">
      <div className="mx-auto grid w-[calc(100%-28px)] max-w-[1200px] grid-cols-1 items-center gap-6 sm:w-[calc(100%-48px)] md:grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr]">
        <div className="overflow-hidden rounded-lg">
          <img
            className="h-64 w-full object-cover sm:h-80"
            src={image("industry photo.png")}
            alt="Industrial workplace"
            loading="lazy"
          />
        </div>

        <div className="min-w-0">
          <span className="text-[10px] font-black tracking-widest text-[#ff520b]">ABOUT US</span>
          <h2 className="my-2 text-2xl font-black">
            TANUSRI <span className="text-[#ff520b]">ENTERPRISE</span>
          </h2>
          <p className="mb-3 text-sm leading-relaxed text-slate-600">
            TANUSRI ENTERPRISE is committed to providing industrial safety products, protective workwear, broiler suits and PPE solutions for a safer and more secure workplace.
          </p>
          <p className="mb-4 text-sm leading-relaxed text-slate-600">
            We aim to support different industries with product variety and dedicated customer assistance.
          </p>
          <a href="#contact" className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#ff520b] px-4 text-xs font-extrabold text-white transition hover:bg-[#e94700]">
            Know More About Us <ArrowRight size={17} />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-orange-100 pt-4 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
          <div className="flex items-center gap-3">
            <Truck className="shrink-0 text-[#ff520b]" />
            <span><strong className="block text-xs">Wide Range of Products</strong><small className="text-xs text-slate-500">Industrial safety categories</small></span>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="shrink-0 text-[#ff520b]" />
            <span><strong className="block text-xs">Quality Assurance</strong><small className="text-xs text-slate-500">Safety-focused selection</small></span>
          </div>
          <div className="flex items-center gap-3">
            <Headphones className="shrink-0 text-[#ff520b]" />
            <span><strong className="block text-xs">Customer Support</strong><small className="text-xs text-slate-500">Quick enquiry response</small></span>
          </div>
          <div className="flex items-center gap-3">
            <Truck className="shrink-0 text-[#ff520b]" />
            <span><strong className="block text-xs">Supply Enquiries</strong><small className="text-xs text-slate-500">Discuss your requirements</small></span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-[#fff5ed] py-6">
      <div className="mx-auto w-[calc(100%-28px)] max-w-[1200px] sm:w-[calc(100%-48px)]">
        <div className="mb-4">
          <h2 className="text-2xl font-black">Get <span className="text-[#ff520b]">in Touch</span></h2>
          <p className="mt-1 text-sm text-slate-600">For any queries or support, feel free to contact us.</p>
        </div>

        <div className="grid grid-cols-1 overflow-hidden rounded-lg border border-orange-100 bg-white sm:grid-cols-2 lg:grid-cols-4">
          <a className="flex min-w-0 items-center gap-3 border-b border-orange-100 p-4 sm:border-r lg:border-b-0" href={`tel:+${PHONE}`}>
            <Phone className="shrink-0 text-[#ff520b]" />
            <div><small className="block text-xs text-slate-500">WhatsApp / Call</small><strong className="text-sm">+91 9836548737</strong></div>
          </a>

          <a className="flex min-w-0 items-center gap-3 border-b border-orange-100 p-4 lg:border-r lg:border-b-0" href={WHATSAPP} target="_blank" rel="noreferrer">
            <Mail className="shrink-0 text-[#ff520b]" />
            <div><small className="block text-xs text-slate-500">Business Enquiry</small><strong className="text-sm">Message our team</strong></div>
          </a>

          <div className="flex min-w-0 items-center gap-3 border-b border-orange-100 p-4 sm:border-r lg:border-b-0">
            <MapPin className="shrink-0 text-[#ff520b]" />
            <div><small className="block text-xs text-slate-500">Business Location</small><strong className="text-sm">Contact for location details</strong></div>
          </div>

          <div className="flex min-w-0 items-center gap-3 p-4">
            <Clock className="shrink-0 text-[#ff520b]" />
            <div><small className="block text-xs text-slate-500">Working Hours</small><strong className="text-sm">Contact for availability</strong></div>
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <EnquireButton product="Industrial safety products" />
        </div>
      </div>
    </section>
  );
}

function Footer({ onOpenCatalog }) {
  return (
    <footer className="bg-[#0c1725] text-white">
      <div className="mx-auto grid w-[calc(100%-28px)] max-w-[1200px] grid-cols-2 gap-6 py-8 sm:w-[calc(100%-48px)] md:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr_0.8fr]">
        <div className="col-span-2 lg:col-span-1">
          <a href="#home" className="flex items-center gap-2.5">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-orange-50 text-[#ff520b]">
              <a href="#home" className="inline-flex items-center">
                <img
                  src="/tanushri-logo.png"
                  alt="TANUSHRI ENTERPRISE"
                  className="h-14 w-auto max-w-[280px] object-contain"
                />
              </a>
            </div>
            <div>
              <strong className="block text-sm">TANUSRI <span className="text-[#ff8b4c]">ENTERPRISE</span></strong>
              <small className="text-[10px] text-slate-300">Your Safety Our Priority</small>
            </div>
          </a>

          <p className="my-4 text-xs leading-relaxed text-slate-300">
            Industrial safety products and protective workwear for workplace requirements.
          </p>

          <a className="inline-flex items-center gap-2 text-xs font-bold text-[#ff8b4c]" href={`tel:+${PHONE}`}>
            <Phone size={15} />9836548737
            <MailIcon size={15} />tanusri.entr@gmail.com
          </a>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="mb-1 text-sm font-bold">Quick Links</h3>
          <a className="text-xs text-slate-300 hover:text-white" href="#home">Home</a>
          <a className="text-xs text-slate-300 hover:text-white" href="#products">Products</a>
          <a className="text-xs text-slate-300 hover:text-white" href="#broiler-suits">Broiler Suits</a>
          <a className="text-xs text-slate-300 hover:text-white" href="#categories">Categories</a>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="mb-1 text-sm font-bold">Useful Links</h3>
          <a className="text-xs text-slate-300 hover:text-white" href="#about">About Us</a>
          <a className="text-xs text-slate-300 hover:text-white" href="#contact">Contact</a>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="mb-1 text-sm font-bold">Our Products</h3>
          {categories.slice(1, 5).map((category) => (
            <button
              key={category.key}
              onClick={() => onOpenCatalog(category.key)}
              className="text-left text-xs text-slate-300 hover:text-white"
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="mb-1 text-sm font-bold">Contact</h3>
          <a className="inline-flex items-center gap-2 text-xs text-slate-300 hover:text-white" href={WHATSAPP} target="_blank" rel="noreferrer">
            <MessageCircle size={15} /> WhatsApp Us
          </a>
          <a className="inline-flex items-center gap-2 text-xs text-slate-300 hover:text-white" href={`tel:+${PHONE}`}>
            <Phone size={15} /> Call Us
          </a>
        </div>
      </div>

      <div className="border-t border-slate-700">
        <div className="mx-auto flex min-h-10 w-[calc(100%-28px)] max-w-[1200px] items-center justify-between gap-4 py-3 text-[10px] text-slate-400 sm:w-[calc(100%-48px)] max-sm:flex-col max-sm:items-start">
          <p>© {new Date().getFullYear()} TANUSRI ENTERPRISE. All Rights Reserved.</p>
          <a href="#home">Designed for a Safer Tomorrow</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [catalogView, setCatalogView] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  function openCatalog(view, term = "") {
    setCatalogView(view);
    setSearchTerm(term);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function backToHome() {
    setCatalogView(null);
    setSearchTerm("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function selectProduct(item) {
    if (item.id) {
      setSelectedProduct(item);
      return;
    }

    if (item.key) {
      openCatalog(item.key);
    } else {
      openCatalog("all", item.name);
    }
  }

  const suitProducts = products.filter((product) => product.key === "suits");
  const popularProducts = products.filter((product) => product.key !== "suits");

  return (
    <div className="min-h-screen scroll-smooth bg-white font-sans text-[#101a2b] antialiased [&_*]:box-border [&_button]:cursor-pointer [&_a]:no-underline [&_img]:block [&_img]:max-w-full">
      <Header onOpenCatalog={openCatalog} />

      {catalogView ? (
        <CatalogPage
          view={catalogView}
          searchTerm={searchTerm}
          onBack={backToHome}
          onSelectCategory={(category) => openCatalog(category)}
          onSelectProduct={(product) => setSelectedProduct(product)}
        />
      ) : (
        <main>
          <Hero />

          <div className="mx-auto w-[calc(100%-28px)] max-w-[1200px] sm:w-[calc(100%-48px)]">
            <div id="categories" className="scroll-mt-24">
              <ProductShelf
                title="Shop by Category"
                items={categories}
                onViewAll={() => openCatalog("categories")}
                onSelect={selectProduct}
              />
            </div>

            <div id="broiler-suits" className="scroll-mt-24">
              <ProductShelf
                eyebrow="FEATURED COLLECTION"
                title="Broiler Suit Collection"
                items={suitProducts}
                onViewAll={() => openCatalog("suits")}
                onSelect={selectProduct}
              />
            </div>

            <div id="products" className="scroll-mt-24">
              <ProductShelf
                title="Popular Safety Products"
                items={popularProducts}
                onViewAll={() => openCatalog("all")}
                onSelect={selectProduct}
              />
            </div>
          </div>

          <WhyUs />
          <About />
          <Contact />
        </main>
      )}

      <Footer onOpenCatalog={openCatalog} />

      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <a
        className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-[#19bd65] text-white shadow-lg transition hover:scale-110"
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp enquiry"
      >
        <MessageCircle size={27} />
      </a>
    </div>
  );
}
