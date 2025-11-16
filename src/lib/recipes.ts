// src/lib/recipes.ts
import fs from "fs";
import path from "path";

export function getAllRecipes() {
  const filePath = path.join(process.cwd(), "src/data/recipeData.json");
  const json = fs.readFileSync(filePath, "utf8");
  const data = JSON.parse(json);

  if (!Array.isArray(data)) {
    console.error("❌ recipeData.json is NOT an array");
    return [];
  }

  return data;
}

export function getRecipeBySlug(slug: string) {
  const all = getAllRecipes();

  if (!Array.isArray(all)) {
    console.error("❌ recipeData.json is not an array");
    return null;
  }

  return all.find((r: any) => r.slug === slug) ?? null;
}
