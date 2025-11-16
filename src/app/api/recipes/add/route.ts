import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: Request) {
  try {
    const newRecipe = await request.json();

    // ---- Path to JSON file ----
    const filePath = path.join(process.cwd(), "src/data/recipeData.json");

    // ---- Read existing recipes ----
    const file = fs.readFileSync(filePath, "utf8");
    const json = JSON.parse(file);

    // ---- Push new recipe ----
    json.push(newRecipe);

    // ---- Save updated file ----
    fs.writeFileSync(filePath, JSON.stringify(json, null, 2));

    return NextResponse.json({ success: true, recipe: newRecipe });
  } catch (error) {
    console.error("ADD RECIPE ERROR:", error);
    return NextResponse.json(
      { error: "Failed to save recipe" },
      { status: 500 }
    );
  }
}
