import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  const filePath = path.join(process.cwd(), "src/data/recipeData.json");

  const file = fs.readFileSync(filePath, "utf8");
  const json = JSON.parse(file);

  return NextResponse.json(json);
}
