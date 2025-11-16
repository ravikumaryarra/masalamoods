import Image from "next/image";
import stateData from "@/data/stateData.json";
export const dynamic = "force-dynamic";

// ---------- TYPE DEFINITIONS ----------
type StateInfo = {
  name: string;
  accentColor: string;
  heroImage: string;
  description: string;
  foodCulture: string;
  famousCities: string[];
  festivals: string[];
  popularDishes: string[];
  keyIngredients: string[];
  seoKeywords: string[];
  specialties: string[];
};

// ---------- SEO METADATA ----------
export async function generateMetadata({ params }: any) {
  const { stateSlug } = await params;
  const state = (stateData as Record<string, StateInfo>)[stateSlug];

  if (!state) {
    return {
      title: "State Information – MasalaMoods",
      description: "Explore cuisines and food cultures of Indian states.",
    };
  }

  return {
    title: `${state.name} Cuisine | Traditional Foods & Culture – MasalaMoods`,
    description: state.description.slice(0, 150) + "...",
  };
}

// ---------- MAIN PAGE COMPONENT ----------
export default async function StatePage({ params }: any) {
  const { stateSlug } = await params;
  const state = (stateData as Record<string, StateInfo>)[stateSlug];

  if (!state) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center text-xl text-[var(--mm-text)]">
        State details coming soon…
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">

      {/* ---------- HERO SECTION ---------- */}
      <div className="relative w-full h-72 md:h-80 lg:h-96 rounded-3xl overflow-hidden shadow-xl mb-10">
        <Image
          src={state.heroImage}
          alt={state.name}
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/70"></div>

        <h1
          className="absolute bottom-6 left-6 text-4xl md:text-5xl font-extrabold drop-shadow-xl"
          style={{ color: state.accentColor }}
        >
          {state.name}
        </h1>
      </div>

      {/* ---------- DESCRIPTION SECTION ---------- */}
      <div
        className="bg-white/85 backdrop-blur-md shadow-md border rounded-2xl p-6 mb-10"
        style={{ borderColor: state.accentColor }}
      >
        <p className="text-[var(--mm-text)] leading-relaxed text-lg">
          {state.description}
        </p>

        <p className="mt-6 text-[var(--mm-text)] opacity-90 leading-relaxed">
          {state.foodCulture}
        </p>
      </div>

      {/* ---------- MAIN GRID ---------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* ---------- Popular Dishes ---------- */}
        <div
          className="p-6 rounded-2xl bg-white/90 backdrop-blur-xl shadow-lg border"
          style={{ borderColor: state.accentColor }}
        >
          <h2
            className="text-xl font-bold mb-4"
            style={{ color: state.accentColor }}
          >
            Popular Dishes
          </h2>

          <ul className="space-y-3">
            {state.popularDishes.map((dish) => (
              <li
                key={dish}
                className="p-3 rounded-lg bg-white shadow text-[var(--mm-text)] border"
                style={{ borderColor: state.accentColor }}
              >
                {dish}
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- Key Ingredients ---------- */}
        <div
          className="p-6 rounded-2xl bg-white/90 backdrop-blur-xl shadow-lg border"
          style={{ borderColor: state.accentColor }}
        >
          <h2
            className="text-xl font-bold mb-4"
            style={{ color: state.accentColor }}
          >
            Key Ingredients
          </h2>

          <ul className="space-y-3">
            {state.keyIngredients.map((ing) => (
              <li
                key={ing}
                className="p-3 rounded-lg bg-white shadow text-[var(--mm-text)] border"
                style={{ borderColor: state.accentColor }}
              >
                {ing}
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* ---------- SPECIALTIES ---------- */}
      <div
        className="mt-10 p-6 rounded-2xl bg-white/90 backdrop-blur-xl shadow-md border"
        style={{ borderColor: state.accentColor }}
      >
        <h2
          className="text-xl font-bold mb-4"
          style={{ color: state.accentColor }}
        >
          State Specialties
        </h2>

        <ul className="space-y-2 text-[var(--mm-text)]">
          {state.specialties.map((item) => (
            <li
              key={item}
              className="p-3 bg-white rounded-lg shadow border"
              style={{ borderColor: state.accentColor }}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- FAMOUS FOOD CITIES ---------- */}
      <div
        className="mt-10 p-6 rounded-2xl bg-white/90 backdrop-blur-xl shadow-md border"
        style={{ borderColor: state.accentColor }}
      >
        <h2
          className="text-xl font-bold mb-4"
          style={{ color: state.accentColor }}
        >
          Famous Food Cities
        </h2>

        <ul className="space-y-2 text-[var(--mm-text)]">
          {state.famousCities.map((city) => (
            <li
              key={city}
              className="p-3 bg-white rounded-lg shadow border"
              style={{ borderColor: state.accentColor }}
            >
              {city}
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- FESTIVALS ---------- */}
      <div
        className="mt-10 p-6 rounded-2xl bg-white/90 backdrop-blur-xl shadow-md border mb-20"
        style={{ borderColor: state.accentColor }}
      >
        <h2
          className="text-xl font-bold mb-4"
          style={{ color: state.accentColor }}
        >
          Major Food Festivals
        </h2>

        <ul className="space-y-2 text-[var(--mm-text)]">
          {state.festivals.map((festival) => (
            <li
              key={festival}
              className="p-3 bg-white rounded-lg shadow border"
              style={{ borderColor: state.accentColor }}
            >
              {festival}
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}
