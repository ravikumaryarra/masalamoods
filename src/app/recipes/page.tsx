import { getAllRecipes } from "@/lib/recipes";
import Link from "next/link";
import Image from "next/image";

export const dynamic = "force-dynamic";

export default async function RecipesPage() {
  const recipes = await getAllRecipes(); // <-- FIXED

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      <h1 className="text-3xl font-extrabold mb-10 text-[var(--mm-text)] text-center">
        Explore Recipes from Across India
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {recipes.map((recipe: any) => (
          <Link
            key={recipe.slug}
            href={`/recipes/${recipe.slug}`}
            className="group block rounded-2xl overflow-hidden shadow-md border 
                       border-[rgba(255,247,237,0.5)] hover:shadow-xl 
                       hover:scale-[1.03] transition-all duration-300 bg-white/80"
          >
            <div className="relative w-full h-40 overflow-hidden">
              <Image
                src={recipe.image}
                alt={recipe.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            <div className="p-4">
              <h2 className="text-lg font-bold text-[var(--mm-text)]">
                {recipe.name}
              </h2>

              <p className="text-sm text-[var(--mm-text)] opacity-70 mt-1">
                {recipe.shortDescription}
              </p>

              <div className="flex justify-between mt-4 text-xs text-[var(--mm-text)]">
                <span className="px-2 py-1 rounded-full bg-[var(--mm-accent-light)]/20">
                  {recipe.time}
                </span>
                <span className="px-2 py-1 rounded-full bg-[var(--mm-accent-light)]/20">
                  {recipe.difficulty}
                </span>
                <span className="px-2 py-1 rounded-full bg-[var(--mm-accent-light)]/20">
                  {recipe.type}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
}
