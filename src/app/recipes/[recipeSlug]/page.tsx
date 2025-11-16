import Image from "next/image";
import { getRecipeBySlug } from "@/lib/recipes";

export const dynamic = "force-dynamic";

// ---------- METADATA ----------
export async function generateMetadata({ params }: any) {
  const { recipeSlug } = await params;
  const recipe = await getRecipeBySlug(recipeSlug);

  if (!recipe) {
    return {
      title: "Recipe Not Found – MasalaMoods",
      description: "This recipe does not exist."
    };
  }

  return {
    title: `${recipe.name} – MasalaMoods`,
    description: recipe.shortDescription
  };
}

// ---------- PAGE ----------
export default async function RecipePage({ params }: any) {
  const { recipeSlug } = await params;
  const recipe = await getRecipeBySlug(recipeSlug);

  if (!recipe) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center text-xl text-gray-600">
        Recipe not found.
      </div>
    );
  }

  const accent = "#e0a043";

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">

      {/* HERO */}
      <div className="relative w-full h-80 md:h-96 rounded-3xl overflow-hidden shadow-2xl mb-12 group">
        <Image
          src={recipe.image || "/recipes/placeholder.jpg"}
          alt={recipe.name}
          fill
          className="object-cover group-hover:scale-105 transition-all duration-500"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/40 to-black/70"></div>

        <div className="absolute bottom-6 left-6 text-white">
          <h1 className="text-3xl md:text-5xl font-extrabold drop-shadow-lg group-hover:scale-[1.02] transition-all duration-300">
            {recipe.name}
          </h1>
          <p className="mt-2 text-lg opacity-80 max-w-xl group-hover:opacity-100 transition-all duration-300">
            {recipe.shortDescription}
          </p>
        </div>
      </div>

      {/* INFO BADGES */}
      <div className="flex flex-wrap gap-4 justify-start mb-10">
        <AnimatedBadge>⏱ {recipe.time}</AnimatedBadge>
        <AnimatedBadge>⭐ {recipe.difficulty}</AnimatedBadge>
        <AnimatedBadge>🥗 {recipe.type}</AnimatedBadge>

        <div
          className="
            px-5 py-2 rounded-full text-sm font-semibold border bg-white shadow
            transition-all duration-300 hover:shadow-xl hover:-translate-y-1
          "
          style={{ borderColor: accent, color: accent }}
        >
          📍 {recipe.state?.toUpperCase()}
        </div>
      </div>
{/* INGREDIENTS */}
<Section title="Ingredients">
  <ul className="space-y-4">
    {recipe.ingredients.map((ing: string, i: number) => (
      <li
        key={i}
        className="
          bg-white p-4 rounded-xl shadow border 
          transition-all duration-200 
          hover:shadow-xl hover:-translate-y-1 hover:bg-[rgba(255,250,240,100)]
          text-gray-900 font-medium
        "
      >
        {ing}
      </li>
    ))}
  </ul>
</Section>

      {/* STEPS — Animated */}
      <Section title="Steps">
        <ol className="space-y-4">
          {recipe.steps.map((step: string, i: number) => (
            <li
              key={i}
              className="
                group bg-white p-4 md:p-5 rounded-xl shadow-sm border 
                flex items-start gap-4 
                transition-all duration-300 
                hover:-translate-y-1 hover:shadow-xl hover:bg-[rgba(255,250,240,0.95)]
              "
            >
              <span
                className="
                  font-bold text-[var(--mm-accent-light)] text-lg flex-shrink-0
                  transition-all duration-300 group-hover:text-[var(--mm-accent)]
                "
              >
                {i + 1}.
              </span>

              <span className="text-gray-900 leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </Section>
    </div>
  );
}

// ---------- SMALL COMPONENTS ----------

// Animated Badge
function AnimatedBadge({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="
        px-5 py-2 text-sm rounded-full bg-white border shadow text-gray-800 font-semibold
        transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:bg-[rgba(255,250,240,0.9)]
      "
    >
      {children}
    </div>
  );
}

// Section container
function Section({ title, children }: any) {
  return (
    <div className="mb-12 p-6 md:p-8 rounded-3xl bg-white shadow-xl border transition-all duration-300 hover:shadow-2xl">

      <h2
        className="text-2xl font-extrabold mb-6 text-gray-900 border-l-4 pl-3"
        style={{ borderColor: "#e0a043" }}
      >
        {title}
      </h2>

      {children}
    </div>
  );
}
