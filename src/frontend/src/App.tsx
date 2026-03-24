import {
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Menu,
  Phone,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=651+Belmont+Ave+W+Kitchener+ON+N2M+1N7";

const REVIEWS = [
  {
    name: "Carolin O",
    text: "Hidden gem of a store filled with tons of Turkish goodies.. so glad I found it! From chocolates, to fresh baklava and pastries, honey varieties, frozen items and more.",
  },
  {
    name: "Valentina Malesevic",
    text: "I received such amazing service! I was honestly stunned — truly speechless. I had forgotten my wallet, and instead of making a fuss, they were completely understanding and simply encouraged me to come back and pay later.",
  },
  {
    name: "Melinda Aymont",
    text: "Tremendous behavior by the staff! They are extremely friendly and kind! This type of behaviour is unheard of!! Fully recommend shopping at this store!!!",
  },
  {
    name: "Ozlem Gece",
    text: "Amazing grocery store with a great selection of authentic products. Everything is fresh, the store is clean, and the staff is always welcoming and helpful.",
  },
  {
    name: "Solomon C",
    text: "It's great to find Turkish products in Canada at affordable prices. They offer a wide variety of quality products, and the staff are always friendly and helpful.",
  },
  {
    name: "Zehra Akarvardar",
    text: "One of my best experiences in Canada — amazing Turkish products, super friendly staff, and the baklava and şekerpare were out of this world.",
  },
  {
    name: "Natalie Vuong",
    text: "Great staff, great selection of products. Best borek in KW!",
  },
  {
    name: "Sebastian Carr",
    text: "Very nice people with great snacks and beverages that you can't get anywhere else around here 10/10",
  },
  {
    name: "Ikram Carpan",
    text: "They have various snacks from different cultures with cheap prices… provided us unlimited free tea. Thank you very much for everything.",
  },
  {
    name: "Arsalan Ali",
    text: "Best Middle Eastern Market… clean store and very reasonable prices definitely I would recommend to anyone.",
  },
];

const WHY_ITEMS = [
  "Family-owned — real people who care",
  "Genuine hospitality (not corporate service)",
  "Unique imported products you won't find elsewhere",
  "Affordable pricing on high-quality goods",
  "Clean, organized, welcoming space",
  'A true "hidden gem" in KW',
];

const PRODUCTS = [
  {
    emoji: "🥐",
    title: "Fresh Bakery & Pastries",
    desc: "Baklava, börek, and traditional sweets made fresh and full of flavor.",
    img: "/assets/generated/bakery-pastries.dim_600x500.jpg",
  },
  {
    emoji: "🧀",
    title: "Authentic Groceries",
    desc: "Cheeses, olives, spices, and pantry essentials you won't find in big chains.",
    img: "/assets/generated/authentic-groceries.dim_600x500.jpg",
  },
  {
    emoji: "🍬",
    title: "Snacks & Treats",
    desc: "Unique chocolates, candies, and drinks from around the world.",
    img: "/assets/generated/snacks-treats.dim_600x500.jpg",
  },
  {
    emoji: "🧊",
    title: "Frozen & Ready Meals",
    desc: "Quick, delicious meals like manti and more — ready when you are.",
    img: null,
  },
];

const HOURS = [
  { day: "Monday", time: "9 a.m. – 8 p.m." },
  { day: "Tuesday", time: "9 a.m. – 8 p.m." },
  { day: "Wednesday", time: "9 a.m. – 8 p.m." },
  { day: "Thursday", time: "9 a.m. – 8 p.m." },
  { day: "Friday", time: "9 a.m. – 8 p.m." },
  { day: "Saturday", time: "9 a.m. – 8 p.m." },
  { day: "Sunday", time: "9 a.m. – 8 p.m." },
];

// Map JS getDay() (0=Sun..6=Sat) to HOURS index (0=Mon..6=Sun)
const todayHoursIndex = (() => {
  const d = new Date().getDay();
  return d === 0 ? 6 : d - 1;
})();

const NAV_LINKS = ["home", "about", "products", "reviews", "location"] as const;

function StarRow({ size = 4 }: { size?: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`w-${size} h-${size} fill-gold text-gold`} />
      ))}
    </div>
  );
}

function WelcomePopup({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
      onClick={onClose}
      data-ocid="welcome.modal"
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 24 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-muted transition-colors"
          aria-label="Close popup"
          data-ocid="welcome.close_button"
        >
          <X className="w-5 h-5 text-foreground/60" />
        </button>
        <div className="text-4xl mb-4">🌟</div>
        <h2 className="font-heading font-bold text-2xl text-deep-green mb-2">
          Welcome to Yes Market!
        </h2>
        <p className="text-foreground/70 mb-6 leading-relaxed">
          First time visiting? Discover something new today — from fresh baklava
          to hard-to-find imported goods straight from Turkey, the Middle East,
          and Europe.
        </p>
        <button
          type="button"
          onClick={() => {
            onClose();
            setTimeout(() => {
              document
                .getElementById("products")
                ?.scrollIntoView({ behavior: "smooth" });
            }, 200);
          }}
          className="w-full bg-gold text-gold-dark font-heading font-bold py-3 px-6 rounded-full hover:opacity-90 transition-opacity text-base"
          data-ocid="welcome.primary_button"
        >
          Explore the Store
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [showPopup, setShowPopup] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [reviewPage, setReviewPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(REVIEWS.length / perPage);

  useEffect(() => {
    if (!sessionStorage.getItem("ym-popup")) {
      const t = setTimeout(() => {
        setShowPopup(true);
        sessionStorage.setItem("ym-popup", "1");
      }, 2000);
      return () => clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const visibleReviews = REVIEWS.slice(
    reviewPage * perPage,
    reviewPage * perPage + perPage,
  );

  return (
    <div className="min-h-screen font-body">
      <AnimatePresence>
        {showPopup && <WelcomePopup onClose={() => setShowPopup(false)} />}
      </AnimatePresence>

      {/* Announcement Bar */}
      <div className="bg-deep-green text-white text-center py-2 px-4 text-sm font-medium sticky top-0 z-40 flex items-center justify-center gap-2">
        <Star className="w-4 h-4 fill-gold text-gold flex-shrink-0" />
        <span>Rated 5 Stars by KW Locals &mdash; Come See Why</span>
        <Star className="w-4 h-4 fill-gold text-gold flex-shrink-0" />
      </div>

      {/* Nav */}
      <nav
        className={`sticky top-9 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "bg-deep-green/95 backdrop-blur-sm shadow-lg"
            : "bg-deep-green"
        }`}
        data-ocid="nav.panel"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollTo("home")}
            className="flex items-center gap-2"
            data-ocid="nav.link"
          >
            <span className="text-gold text-xl">☪</span>
            <span className="font-heading font-bold text-xl text-white">
              Yes Market
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((id) => (
              <button
                type="button"
                key={id}
                onClick={() => scrollTo(id)}
                className="text-white/80 hover:text-gold capitalize font-medium transition-colors text-sm"
                data-ocid={`nav.${id}.link`}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            ))}
          </div>

          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 bg-gold text-gold-dark font-heading font-bold text-sm px-5 py-2 rounded-full hover:opacity-90 transition-opacity"
            data-ocid="nav.primary_button"
          >
            <MapPin className="w-4 h-4" />
            Get Directions
          </a>

          <button
            type="button"
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-deep-green border-t border-white/10 overflow-hidden"
            >
              <div className="px-4 py-4 flex flex-col gap-4">
                {NAV_LINKS.map((id) => (
                  <button
                    type="button"
                    key={id}
                    onClick={() => scrollTo(id)}
                    className="text-white/80 hover:text-gold capitalize font-medium text-left py-1"
                  >
                    {id.charAt(0).toUpperCase() + id.slice(1)}
                  </button>
                ))}
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 bg-gold text-gold-dark font-heading font-bold text-sm px-5 py-2.5 rounded-full"
                >
                  <MapPin className="w-4 h-4" /> Get Directions
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="relative min-h-[calc(100vh-72px)] flex items-center justify-center"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-baklava.dim_1200x700.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="absolute inset-0"
          style={{ background: "rgba(0,0,0,0.62)" }}
        />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto py-20">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6"
          >
            Experience a Taste of Home —{" "}
            <span className="text-gold">Right Here in Kitchener-Waterloo</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-white/85 text-lg sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Authentic Turkish, Middle Eastern &amp; European foods. Fresh
            pastries, hard-to-find groceries, and a warm, welcoming experience
            you won't find anywhere else.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-4"
          >
            <button
              type="button"
              onClick={() => scrollTo("location")}
              className="bg-gold text-gold-dark font-heading font-bold text-base px-8 py-3.5 rounded-full hover:opacity-90 transition-opacity shadow-lg"
              data-ocid="hero.primary_button"
            >
              👉 Visit Us Today
            </button>
            <button
              type="button"
              onClick={() => scrollTo("location")}
              className="border-2 border-white text-white font-heading font-semibold text-base px-8 py-3.5 rounded-full hover:bg-white/10 transition-colors"
              data-ocid="hero.secondary_button"
            >
              📍 Find Our Location
            </button>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="text-gold text-sm font-medium mb-10"
          >
            🔥 Fresh items and pastries sell out daily — come early!
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="flex flex-wrap justify-center gap-x-8 gap-y-3"
          >
            {[
              "5-Star Rated by Locals",
              "Family-Owned & Operated",
              "Fresh Products Daily",
              "Unique Imported Goods",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm text-white/90"
              >
                <Star className="w-4 h-4 fill-gold text-gold flex-shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-cream py-20 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="/assets/generated/store-shelves.dim_800x600.jpg"
              alt="Yes Market store shelves with authentic imported products"
              className="rounded-2xl w-full object-cover shadow-card"
              style={{ maxHeight: 480 }}
              loading="lazy"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gold uppercase text-xs font-heading font-bold tracking-widest mb-3">
              Our Story
            </p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-deep-green mb-6 leading-tight">
              More Than a Grocery Store
            </h2>
            <p className="text-foreground/70 text-base leading-relaxed mb-4">
              Yes Market isn&apos;t just a place to shop — it&apos;s a place to
              discover, connect, and feel at home.
            </p>
            <p className="text-foreground/70 text-base leading-relaxed mb-4">
              We&apos;re a family-run local market bringing authentic flavors
              from Turkey, the Middle East, and Europe to the KW community.
              Whether you&apos;re looking for nostalgic tastes from back home or
              something new to try, you&apos;ll always find something special
              here.
            </p>
            <p className="text-foreground/70 text-base leading-relaxed mb-8">
              From fresh-baked baklava and börek to specialty cheeses, spices,
              and imported pantry staples — everything here is chosen with care
              and offered with warmth.
            </p>
            <button
              type="button"
              onClick={() => scrollTo("products")}
              className="bg-deep-green text-white font-heading font-semibold px-7 py-3 rounded-full hover:opacity-90 transition-opacity"
              data-ocid="about.primary_button"
            >
              Discover Our Products
            </button>
          </motion.div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-20 px-4 bg-warm-beige">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-gold uppercase text-xs font-heading font-bold tracking-widest mb-3">
              What We Carry
            </p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-deep-green">
              A Store Full of Hidden Gems
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-6" data-ocid="products.list">
            {PRODUCTS.map((product, i) => (
              <motion.div
                key={product.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-card hover:-translate-y-1 hover:shadow-card-hover transition-all duration-300 group"
                data-ocid={`products.item.${i + 1}`}
              >
                {product.img ? (
                  <img
                    src={product.img}
                    alt={product.title}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                ) : (
                  <div
                    className="w-full h-52 flex items-center justify-center text-5xl"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.225 0.07 163) 0%, oklch(0.3 0.09 163) 60%, oklch(0.718 0.13 76) 100%)",
                    }}
                  >
                    {product.emoji}
                  </div>
                )}
                <div className="p-6">
                  <h3 className="font-heading font-bold text-xl text-deep-green mb-2">
                    {product.title}
                  </h3>
                  <p className="text-foreground/65 text-sm leading-relaxed">
                    {product.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-cream py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-gold uppercase text-xs font-heading font-bold tracking-widest mb-3">
              Customer Love
            </p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-deep-green mb-4">
              Why Everyone Loves Yes Market
            </h2>
            <div className="flex justify-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-5 h-5 fill-gold text-gold" />
              ))}
            </div>
          </motion.div>

          <div
            className="grid md:grid-cols-3 gap-6 mb-8"
            data-ocid="reviews.list"
          >
            <AnimatePresence mode="wait">
              {visibleReviews.map((review, i) => (
                <motion.div
                  key={`${reviewPage}-${review.name}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ delay: i * 0.07 }}
                  className="bg-white rounded-2xl p-6 shadow-card hover:-translate-y-1 hover:shadow-card-hover transition-all duration-300 flex flex-col"
                  data-ocid={`reviews.item.${i + 1}`}
                >
                  <StarRow />
                  <p className="text-foreground/70 text-sm leading-relaxed mt-3 mb-4 flex-1 line-clamp-5">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <p className="font-heading font-semibold text-deep-green text-sm">
                    &mdash; {review.name}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                setReviewPage((p) => (p === 0 ? totalPages - 1 : p - 1))
              }
              className="p-2 rounded-full border-2 border-deep-green text-deep-green hover:bg-deep-green hover:text-white transition-colors"
              aria-label="Previous reviews"
              data-ocid="reviews.pagination_prev"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {Array.from({ length: totalPages }, (_, i) => i).map((i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => setReviewPage(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    i === reviewPage ? "bg-gold" : "bg-deep-green/30"
                  }`}
                  aria-label={`Page ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                setReviewPage((p) => (p === totalPages - 1 ? 0 : p + 1))
              }
              className="p-2 rounded-full border-2 border-deep-green text-deep-green hover:bg-deep-green hover:text-white transition-colors"
              aria-label="Next reviews"
              data-ocid="reviews.pagination_next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-warm-beige">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-gold uppercase text-xs font-heading font-bold tracking-widest mb-3">
              Our Promise
            </p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-deep-green">
              What Makes Us Different
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-4">
            {WHY_ITEMS.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl p-5 shadow-card flex items-start gap-4"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-deep-green flex items-center justify-center mt-0.5">
                  <Check className="w-4 h-4 text-gold" />
                </div>
                <p className="font-heading font-semibold text-deep-green text-base leading-snug pt-1">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Callout */}
      <section className="py-24 px-4 bg-deep-green">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-gold/80 uppercase text-xs font-heading font-bold tracking-widest mb-6">
              The Yes Market Experience
            </p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-6">
              Step Inside Something Different
            </h2>
            <p className="text-white/75 text-lg leading-relaxed mb-4">
              From the moment you walk in, you&apos;ll notice the difference —
              friendly faces, the smell of fresh pastries, and shelves full of
              discoveries waiting for you.
            </p>
            <p className="text-white/75 text-lg leading-relaxed mb-6">
              This isn&apos;t a big-box store. This isn&apos;t a chain.
            </p>
            <p className="text-gold font-heading font-semibold text-xl">
              This is your neighborhood market — with soul.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Location */}
      <section id="location" className="bg-cream py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-gold uppercase text-xs font-heading font-bold tracking-widest mb-3">
              Find Us
            </p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-deep-green mb-3">
              Visit Yes Market
            </h2>
            <p className="text-foreground/60 mb-10">
              Come explore one of KW&apos;s best hidden gems.
            </p>
            <div
              className="bg-white rounded-2xl shadow-card p-8 text-left"
              data-ocid="location.card"
            >
              {/* Address */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-full bg-deep-green/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-deep-green" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-deep-green mb-1">
                    Address
                  </p>
                  <p className="text-foreground/65">
                    651 Belmont Ave W, Kitchener, ON N2M 1N7
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 mb-8">
                <div className="w-10 h-10 rounded-full bg-deep-green/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock className="w-5 h-5 text-deep-green" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <p className="font-heading font-semibold text-deep-green">
                      Hours
                    </p>
                    <span className="inline-flex items-center gap-1.5 bg-deep-green/10 text-deep-green text-xs font-heading font-bold px-2.5 py-1 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-deep-green inline-block" />
                      Open 7 days a week
                    </span>
                  </div>
                  <ul className="space-y-1.5">
                    {HOURS.map((row, i) => (
                      <li
                        key={row.day}
                        className={`flex justify-between items-center text-sm ${
                          i === todayHoursIndex
                            ? "font-semibold text-deep-green"
                            : "text-foreground/65"
                        }`}
                      >
                        <span>
                          {row.day}
                          {i === todayHoursIndex && (
                            <span className="ml-2 text-xs font-bold text-gold uppercase tracking-wide">
                              Today
                            </span>
                          )}
                        </span>
                        <span className="tabular-nums">{row.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-gold text-gold-dark font-heading font-bold py-3.5 px-6 rounded-full hover:opacity-90 transition-opacity"
                data-ocid="location.primary_button"
              >
                <MapPin className="w-4 h-4" /> Get Directions
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        className="py-24 px-4"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.718 0.13 76) 0%, oklch(0.65 0.12 72) 55%, oklch(0.58 0.11 68) 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-deep-green mb-4">
              Your New Favorite Market Awaits
            </h2>
            <p className="text-deep-green/75 text-lg mb-8 leading-relaxed">
              Whether you&apos;re shopping for essentials or discovering
              something new, Yes Market is the place you&apos;ll keep coming
              back to.
            </p>
            <button
              type="button"
              onClick={() => scrollTo("location")}
              className="bg-deep-green text-white font-heading font-bold text-base px-10 py-4 rounded-full hover:opacity-90 transition-opacity shadow-lg"
              data-ocid="cta.primary_button"
            >
              👉 Visit Us Today
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-deep-green text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-10 mb-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-gold text-xl">☪</span>
                <span className="font-heading font-bold text-xl">
                  Yes Market
                </span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed">
                Authentic flavors, warm hospitality. Your neighborhood market in
                Kitchener-Waterloo.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <p className="font-heading font-semibold text-gold uppercase text-xs tracking-widest mb-4">
                Quick Links
              </p>
              <div className="flex flex-col gap-2">
                {NAV_LINKS.map((id) => (
                  <button
                    type="button"
                    key={id}
                    onClick={() => scrollTo(id)}
                    className="text-white/60 hover:text-gold capitalize text-sm text-left transition-colors"
                    data-ocid={`footer.${id}.link`}
                  >
                    {id.charAt(0).toUpperCase() + id.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <p className="font-heading font-semibold text-gold uppercase text-xs tracking-widest mb-4">
                Contact
              </p>
              <div className="flex flex-col gap-2 text-white/60 text-sm">
                <p>651 Belmont Ave W</p>
                <p>Kitchener, ON N2M 1N7</p>
                <a
                  href="tel:+12269787289"
                  className="flex items-center gap-1.5 text-gold hover:underline"
                >
                  <Phone className="w-3.5 h-3.5" />
                  (226) 978-7289
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold hover:underline"
                >
                  Get Directions →
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-white/40 text-xs">
            <p>
              &copy; {new Date().getFullYear()} Yes Market. All rights reserved.
            </p>
            <p>
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
