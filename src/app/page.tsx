'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useAnimation } from 'framer-motion';

import statesRaw from '../data/stateData.json';
import recipesRaw from '../data/recipeData.json';


// ---------------------------------------------------------
// TYPES
// ---------------------------------------------------------
type StateItem = {
  slug: string;
  name: string;
  heroImage?: string;
  accentColor?: string;
  description?: string;
  [key: string]: any;
};

type RecipeItem = {
  slug: string;
  name: string;
  image?: string;
  shortDescription?: string;
  [key: string]: any;
};

// ---------------------------------------------------------
// NORMALIZERS
// ---------------------------------------------------------
function normalizeStates(raw: any): StateItem[] {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;

  return Object.entries(raw).map(([slug, data]) => ({
    slug,
    ...(data as any),
  }));
}

function normalizeRecipes(raw: any): RecipeItem[] {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;

  return Object.values(raw) as RecipeItem[];
}

// ---------------------------------------------------------
// MAIN PAGE
// ---------------------------------------------------------
export default function Home() {
  const states = useMemo(() => normalizeStates(statesRaw), []);
  const recipes = useMemo(() => normalizeRecipes(recipesRaw), []);

  // -----------------------------------------------
  // FIXED CLIENT-ONLY RANDOMIZATION (SAFE)
  // -----------------------------------------------
  const [featuredRecipes, setFeaturedRecipes] = useState<RecipeItem[]>([]);

  useEffect(() => {
    if (!recipes.length) return;

    const shuffled = [...recipes]
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);

    setFeaturedRecipes(shuffled);
  }, [recipes]);

  // -----------------------------------------------
  // HERO PARALLAX
  // -----------------------------------------------
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => setOffset(Math.min(window.scrollY, 300));
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // -----------------------------------------------
  // SEARCH SYSTEM
  // -----------------------------------------------
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<{ states: StateItem[]; recipes: RecipeItem[] }>({
    states: [],
    recipes: [],
  });

  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      setResults({ states: [], recipes: [] });
      return;
    }

    setResults({
      states: states.filter((s) => s.name.toLowerCase().includes(q)),
      recipes: recipes.filter((r) => r.name.toLowerCase().includes(q)),
    });
  }, [query, states, recipes]);

  // -----------------------------------------------
  // FEATURED RECIPE CAROUSEL
  // -----------------------------------------------
  const [carouselIndex, setCarouselIndex] = useState(0);
  useEffect(() => {
    if (!featuredRecipes.length) return;
    const t = setInterval(() => {
      setCarouselIndex((i) => (i + 1) % featuredRecipes.length);
    }, 5000);
    return () => clearInterval(t);
  }, [featuredRecipes]);

  // -----------------------------------------------
  // REGION STRIP — PAUSE ON HOVER
  // -----------------------------------------------
  const regionControls = useAnimation();

  const startScrolling = () => {
    regionControls.start({
      x: ['0%', '-50%'],
      transition: {
        duration: 22,
        repeat: Infinity,
        ease: 'linear',
      },
    });
  };

  useEffect(() => {
    startScrolling();
  }, []);

  // -----------------------------------------------
  // ANIMATIONS
  // -----------------------------------------------
  const fadeUp = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0 },
  };

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
  };

  // ---------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------
  return (
    <div className="relative overflow-x-hidden bg-black text-[var(--mm-text)]">

      {/* =================================================== */}
      {/* HERO SECTION */}
      {/* =================================================== */}
      <section
        className="relative min-h-[72vh] flex items-center"
        style={{
          background:
            'linear-gradient(180deg, rgba(6,6,6,0.95) 0%, rgba(6,6,6,0.85) 70%, rgba(10,10,10,1) 100%)',
        }}
      >
        <div className="absolute inset-0 bg-[url('/textures/film-grain.png')] opacity-10" />

        <div
          className="w-full max-w-7xl mx-auto px-6 py-20 relative"
          style={{ transform: `translateY(${offset * -0.12}px)` }}
        >
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

              {/* TEXT SIDE */}
              <motion.div variants={fadeUp} className="space-y-6">

                <h1 className="text-5xl md:text-6xl font-extrabold leading-[1.15]">
                  <span className="text-white drop-shadow-xl">Rediscover</span><br/>
                  <span className="text-[var(--mm-accent)] drop-shadow-[0_0_18px_rgba(255,200,90,0.5)]">
                    India’s
                  </span>{' '}
                  <span className="text-[var(--mm-accent)] drop-shadow-[0_0_18px_rgba(255,200,90,0.5)]">
                    Forgotten Flavours
                  </span>
                </h1>

                <p className="text-lg max-w-xl text-white/70 drop-shadow-md">
                  An archival journey through lost recipes, heirloom ingredients,
                  and the stories that shaped them.
                </p>

                {/* BUTTONS */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/states">
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      className="px-6 py-3 rounded-full font-semibold shadow-lg 
                      bg-gradient-to-r from-[var(--mm-accent)] to-[#E89A00] text-black"
                    >
                      Explore Regions
                    </motion.button>
                  </Link>

                  <Link href="/recipes">
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      className="px-6 py-3 rounded-full font-semibold border border-white/20 
                      bg-white/5 text-white"
                    >
                      Browse Recipes
                    </motion.button>
                  </Link>
                </div>

                {/* SEARCH BAR */}
                <div className="mt-6 w-full max-w-2xl relative">
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search recipes, states, ingredients..."
                    className="
                      w-full px-5 py-3 rounded-full 
                      bg-white/5 border border-white/20 
                      text-white placeholder-white/40
                      focus:border-[var(--mm-accent)] focus:ring-2 
                      focus:ring-[var(--mm-accent)]/40 focus:outline-none
                      transition-all duration-300
                    "
                  />

                  {/* AUTOSUGGEST */}
                  {query && (results.states.length || results.recipes.length) > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="
                        absolute left-0 right-0 top-14 
                        bg-black/70 backdrop-blur-xl rounded-2xl 
                        border border-white/10 p-4 z-40
                        max-h-80 overflow-y-auto
                      "
                    >
                      {/* STATES */}
                      {results.states.length > 0 && (
                        <>
                          <div className="text-xs text-white/60 mb-2">States</div>
                          <div className="flex flex-col gap-2 mb-3">
                            {results.states.map((s) => (
                              <Link
                                key={s.slug}
                                href={`/states/${s.slug}`}
                                className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white"
                              >
                                {s.name}
                              </Link>
                            ))}
                          </div>
                        </>
                      )}

                      {/* RECIPES */}
                      {results.recipes.length > 0 && (
                        <>
                          <div className="text-xs text-white/60 mb-2">Recipes</div>
                          <div className="flex flex-col gap-2">
                            {results.recipes.map((r) => (
                              <Link
                                key={r.slug}
                                href={`/recipes/${r.slug}`}
                                className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white"
                              >
                                {r.name}
                              </Link>
                            ))}
                          </div>
                        </>
                      )}
                    </motion.div>
                  )}
                </div>
              </motion.div>

              {/* HERO IMAGE */}
              <motion.div variants={fadeUp} className="relative w-full flex justify-center md:justify-end">
                <div className="relative w-full max-w-[620px] rounded-3xl overflow-hidden shadow-2xl aspect-video">
                  <Image
                    src={featuredRecipes[0]?.image ?? '/placeholders/hero.jpg'}
                    alt={featuredRecipes[0]?.name ?? 'Hero Image'}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    priority
                  />
                </div>

                <div className="absolute -bottom-4 left-6 md:right-6 md:left-auto">
                  <div className="inline-block px-4 py-2 rounded-full font-semibold 
                    bg-gradient-to-r from-[var(--mm-accent)] to-[#E89A00] 
                    text-black shadow-lg">
                    Curated · Authentic
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =================================================== */}
      {/* PURPOSE SECTION */}
      {/* =================================================== */}

      <section className="max-w-6xl mx-auto px-6 py-20">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={stagger}
          className="grid md:grid-cols-2 gap-12 items-center"
        >

          {/* TEXT SIDE */}
          <motion.div variants={fadeUp} className="space-y-6">
            <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              <span className="text-[var(--mm-accent)] drop-shadow-[0_4px_8px_rgba(255,180,70,0.35)]">
                Our Purpose
              </span>
            </h3>

            <p className="text-white/80 leading-relaxed">
              MasalaMoods is a living archive — collecting, preserving and celebrating
              India’s forgotten culinary treasures...
            </p>

            <ul className="space-y-4 text-white/85">
              <li className="flex items-start gap-3">
                <span className="w-3 h-3 mt-2 rounded-full bg-[var(--mm-accent)]" />
                Community-sourced recipes and memories
              </li>

              <li className="flex items-start gap-3">
                <span className="w-3 h-3 mt-2 rounded-full bg-[var(--mm-accent)]" />
                Authentic techniques and heirloom cooking methods
              </li>

              <li className="flex items-start gap-3">
                <span className="w-3 h-3 mt-2 rounded-full bg-[var(--mm-accent)]" />
                Preserving regional food culture through visual & written archiving
              </li>
            </ul>
          </motion.div>

          {/* IMAGE SIDE */}
          <motion.div variants={fadeUp}>
            <div className="relative rounded-2xl overflow-hidden shadow-xl w-full aspect-video">
              <Image
                src="/placeholders/heritage-kitchen.jpg"
                alt="Heritage Kitchen"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* =================================================== */}
      {/* 3 FEATURE CARDS */}
      {/* =================================================== */}

      <section className="max-w-6xl mx-auto px-6 py-12">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={stagger}
          className="grid md:grid-cols-3 gap-8"
        >

          {/* CARD */}
          {[ 
            { title:'Ancient Ingredients', text:'Reviving heirloom grains, spices and lost ingredients.' },
            { title:'Regional Techniques', text:'Earthen pots, slow cooking, traditional hand methods.' },
            { title:'Stories & Memory', text:'Cultural stories behind festivals and dishes.' }
          ].map((card, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="relative group rounded-3xl p-8 backdrop-blur-xl bg-white/5 
              border border-white/10 shadow-[0_0_40px_rgba(255,200,90,0.08)]
              hover:shadow-[0_0_55px_rgba(255,200,90,0.5)]
              transition-all duration-300"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br 
                from-[var(--mm-accent)]/5 to-transparent opacity-0 
                group-hover:opacity-20 transition-opacity duration-300" />

              <h4 className="text-xl font-bold mb-3 text-white drop-shadow-sm">
                {card.title}
              </h4>

              <p className="text-white/70 leading-relaxed">
                {card.text}
              </p>
            </motion.div>
          ))}

        </motion.div>
      </section>
      {/* =================================================== */}
      {/* FEATURED REGIONS — INFINITE AUTO-SCROLL */}
      {/* =================================================== */}

      <section className="max-w-7xl mx-auto px-6 py-20 overflow-hidden">
        <h3
          className="
            text-4xl font-extrabold mb-10 
            text-[var(--mm-accent)]
            drop-shadow-[0_0_20px_rgba(255,200,90,0.35)]
            tracking-tight
          "
        >
          Featured Regions
        </h3>

        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-6 w-max"
            animate={regionControls}
            onHoverStart={() => regionControls.stop()}
            onHoverEnd={() => startScrolling()}
          >
            {[...states, ...states].map((s, index) => (
              <motion.div
                key={s.slug + '-' + index}
                whileHover={{ scale: 1.06, y: -5 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="
                  min-w-[260px] h-[180px]
                  bg-black/30 rounded-2xl overflow-hidden
                  relative cursor-pointer shadow-xl
                  hover:shadow-[0_0_25px_rgba(255,200,90,0.3)]
                  border border-white/10 hover:border-[var(--mm-accent)]
                "
              >
                <Link href={`/states/${s.slug}`}>
                  <Image
                    src={s.heroImage ?? '/placeholders/state.jpg'}
                    alt={s.name}
                    fill
                    className="object-cover opacity-80 hover:scale-110 transition-all duration-300"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                  <div className="absolute bottom-4 left-4">
                    <h4 className="text-xl font-bold text-white drop-shadow-lg">
                      {s.name}
                    </h4>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>


      {/* =================================================== */}
      {/* FEATURED RECIPES — PREMIUM + RESPONSIVE */}
      {/* =================================================== */}

      <section className="max-w-6xl mx-auto px-6 py-20">
        <h3
          className="
            text-4xl md:text-5xl font-extrabold mb-12
            text-[var(--mm-accent)]
            drop-shadow-[0_0_25px_rgba(255,200,90,0.35)]
            tracking-tight
          "
        >
          Featured Recipes
        </h3>

        <div className="relative">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">

            {featuredRecipes.map((r, idx) => {
              const active = idx === carouselIndex;

              return (
                <Link key={r.slug} href={`/recipes/${r.slug}`} className="block group">
                  <motion.div
                    initial={{ opacity: 0.85 }}
                    animate={{ opacity: active ? 1 : 0.75, scale: active ? 1 : 0.97 }}
                    transition={{ duration: 0.4 }}
                    className="
                      rounded-3xl overflow-hidden bg-white/5 
                      border border-white/10 
                      shadow-[0_0_40px_rgba(255,200,90,0.08)]
                      hover:shadow-[0_0_55px_rgba(255,200,90,0.45)]
                      backdrop-blur-xl
                      transition-all duration-300
                    "
                  >
                    <div className="relative w-full aspect-[4/3]">
                      <Image
                        src={r.image ?? '/placeholders/recipe.jpg'}
                        alt={r.name}
                        fill
                        className="
                          object-cover 
                          group-hover:scale-110 
                          transition-all duration-500
                        "
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
                    </div>

                    <div className="p-5">
                      <h4 className="text-xl font-bold text-white mb-2 drop-shadow-sm">{r.name}</h4>

                      <p className="text-white/70 text-sm line-clamp-2 leading-relaxed">
                        {r.shortDescription}
                      </p>

                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-sm font-semibold text-[var(--mm-accent)] group-hover:underline">
                          View Recipe →
                        </span>
                        <span className="text-xs text-white/50">Heritage</span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </div>

          {/* Carousel arrows */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-3">
            <button
              onClick={() =>
                setCarouselIndex((i) => (i - 1 + featuredRecipes.length) % featuredRecipes.length)
              }
              className="
                w-10 h-10 rounded-full bg-black/40 text-white
                hover:bg-black/60 transition
              "
            >
              ‹
            </button>

            <button
              onClick={() => setCarouselIndex((i) => (i + 1) % featuredRecipes.length)}
              className="
                w-10 h-10 rounded-full bg-black/40 text-white
                hover:bg-black/60 transition
              "
            >
              ›
            </button>
          </div>
        </div>
      </section>


      {/* =================================================== */}
      {/* CTA — FLOATING INGREDIENTS */}
      {/* =================================================== */}

      <section className="max-w-6xl mx-auto px-6 py-24 relative overflow-hidden">

        {/* FLOATING INGREDIENTS */}
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/textures/leaf.png"
            className="
              absolute top-6 left-10 w-32 opacity-50 
              animate-[float_9s_ease-in-out_infinite]
            "
          />
          <img
            src="/textures/chilli.png"
            className="
              absolute bottom-2 right-0 w-40 opacity-50
              animate-[float_12s_ease-in-out_infinite_reverse]
            "
          />
        </div>

        {/* CTA CARD */}
        <div
          className="
            relative z-10
            rounded-3xl 
            p-10 md:p-14 
            bg-white/5 backdrop-blur-xl 
            border border-white/10 
            shadow-[0_0_40px_rgba(255,200,90,0.08)]
            hover:shadow-[0_0_65px_rgba(255,200,90,0.25)]
            transition-all duration-500
            overflow-hidden
          "
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 hover:opacity-30 transition-opacity duration-700"></div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="text-center md:text-left space-y-2">
              <h4 className="text-3xl md:text-4xl font-extrabold text-white drop-shadow-xl">
                Begin Your Culinary Journey
              </h4>
              <p className="text-white/70 max-w-md">
                Explore, preserve and celebrate India’s food heritage.
              </p>
            </div>

            <div className="flex gap-5">
              <Link href="/submit">
                <button
                  className="
                    px-7 py-3 rounded-full font-semibold 
                    bg-gradient-to-r from-[var(--mm-accent)] to-[#E89A00] 
                    text-black shadow-lg
                    hover:shadow-[0_0_30px_rgba(255,200,90,0.6)]
                    transition-all duration-300
                  "
                >
                  Submit a Recipe
                </button>
              </Link>

              <Link href="/states">
                <button
                  className="
                    px-7 py-3 rounded-full font-semibold
                    border border-white/20 text-white 
                    bg-white/5 
                    hover:bg-white/10 hover:border-white/40
                    transition-all duration-300
                  "
                >
                  Explore States
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
}
