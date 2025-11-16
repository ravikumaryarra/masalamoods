"use client";

import { useEffect, useMemo, useState } from "react";
import stateData from "@/data/stateData.json";
const states = stateData as Record<string, any>;

/**
 * Enhanced Submit Recipe Page
 * Paste into: src/app/submit/page.tsx
 */

type Draft = {
  name: string;
  slug: string;
  state: string;
  type: string;
  time: string;
  difficulty: string;
  shortDescription: string;
  longDescription: string;
  ingredients: string[];
  steps: string[];
  tags: string[];
  imageDataUrl?: string | null;
};

const LOCAL_KEY = "masalamoods:submit-draft:v1";

function slugify(s = "") {
  return s
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\- ]+/g, "")
    .replace(/\s+/g, "-")
    .replace(/\-+/g, "-");
}

async function uploadToCloudinary(file: File): Promise<string> {
  const form = new FormData();
  form.append("file", file);
  form.append(
    "upload_preset",
    process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || ""
  );

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  if (!cloudName) {
    console.error("❌ Missing Cloudinary Cloud Name");
    return "";
  }

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: "POST",
      body: form,
    }
  );

  if (!res.ok) {
    console.error("❌ Cloudinary Upload Failed");
    return "";
  }

  const data = await res.json();
  return data.secure_url;
}

export default function SubmitRecipePage() {
  const initialDraft: Draft = {
    name: "",
    slug: "",
    state: "",
    type: "Vegetarian",
    time: "30 mins",
    difficulty: "Medium",
    shortDescription: "",
    longDescription: "",
    ingredients: [""],
    steps: [""],
    tags: [],
    imageDataUrl: null,
  };

  const [draft, setDraft] = useState<Draft>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      if (raw) return JSON.parse(raw) as Draft;
    } catch {}
    return initialDraft;
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const statesList = useMemo(
    () =>
      Object.keys(stateData).sort((a, b) =>
        (states[a]?.name ?? a).localeCompare(states[b]?.name ?? b)
      ),
    []
  );

  // Autosave draft
  useEffect(() => {
    const id = setTimeout(() => {
      try {
        localStorage.setItem(LOCAL_KEY, JSON.stringify(draft));
        setMessage("Draft saved locally");
      } catch {}
    }, 600);
    return () => clearTimeout(id);
  }, [draft]);

  // Auto-generate slug
  useEffect(() => {
    const auto = slugify(draft.name);
    if (!draft.slug || slugify(draft.slug) === auto) {
      setDraft((s) => ({ ...s, slug: auto }));
    }
  }, [draft.name]);

  const update = (patch: Partial<Draft>) =>
    setDraft((d) => ({ ...d, ...patch }));

  // Ingredients
  const setIngredient = (index: number, value: string) =>
    setDraft((d) => {
      const copy = [...d.ingredients];
      copy[index] = value;
      return { ...d, ingredients: copy };
    });

  const addIngredient = (index?: number) =>
    setDraft((d) => {
      const copy = [...d.ingredients];
      copy.splice(index == null ? copy.length : index + 1, 0, "");
      return { ...d, ingredients: copy };
    });

  const removeIngredient = (index: number) =>
    setDraft((d) => {
      const copy = [...d.ingredients];
      if (copy.length === 1) return d;
      copy.splice(index, 1);
      return { ...d, ingredients: copy };
    });

  // Steps
  const setStep = (index: number, value: string) =>
    setDraft((d) => {
      const copy = [...d.steps];
      copy[index] = value;
      return { ...d, steps: copy };
    });

  const addStep = (index?: number) =>
    setDraft((d) => {
      const copy = [...d.steps];
      copy.splice(index == null ? copy.length : index + 1, 0, "");
      return { ...d, steps: copy };
    });

  const removeStep = (index: number) =>
    setDraft((d) => {
      const copy = [...d.steps];
      if (copy.length === 1) return d;
      copy.splice(index, 1);
      return { ...d, steps: copy };
    });

  // Tags
  const addTag = (tag: string) =>
    setDraft((d) => ({ ...d, tags: Array.from(new Set([...d.tags, tag])) }));

  const removeTag = (tag: string) =>
    setDraft((d) => ({ ...d, tags: d.tags.filter((t) => t !== tag) }));

  // File Upload
  const handleFile = async (file: File | null) => {
    if (!file) return;

    const localPreview = URL.createObjectURL(file);
    update({ imageDataUrl: localPreview });

    const cloudUrl = await uploadToCloudinary(file);
    update({ imageDataUrl: cloudUrl });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!e.dataTransfer.files?.length) return;
    handleFile(e.dataTransfer.files[0]);
  };

  const prevent = (e: React.DragEvent) => e.preventDefault();

  const validate = () => {
    const err: Record<string, string> = {};

    if (!draft.name.trim()) err.name = "Recipe name is required";
    if (!draft.slug.trim()) err.slug = "Slug cannot be empty";
    if (!draft.state.trim()) err.state = "Please choose a state";
    if (!draft.shortDescription.trim())
      err.shortDescription = "Short description is required";
    if (!draft.ingredients.length)
      err.ingredients = "Add at least one ingredient";
    if (!draft.steps.length) err.steps = "Add at least one step";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!validate()) {
      setMessage("Fix validation errors before submitting");
      return;
    }

    setSaving(true);
    setMessage(null);

    try {
      const payload = { ...draft, createdAt: new Date().toISOString() };

      const res = await fetch("/api/recipes/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!data.success) {
        setMessage("❌ Failed to save recipe");
        return;
      }

      setMessage("✅ Recipe saved successfully!");
      localStorage.removeItem(LOCAL_KEY);
    } catch (err) {
      console.error(err);
      setMessage("An error occurred while preparing submission.");
    } finally {
      setSaving(false);
    }
  };

  const clearDraft = () => {
    localStorage.removeItem(LOCAL_KEY);
    setDraft(initialDraft);
    setMessage("Draft cleared");
  };

  const tagOptions = [
    "spicy",
    "festival",
    "street-food",
    "snack",
    "breakfast",
    "dessert",
    "vegetarian",
    "non-veg",
  ];

  return (
    <div className="relative max-w-7xl mx-auto px-6 py-12">
      <div className="fixed inset-0 bg-black/35 backdrop-blur-sm pointer-events-none -z-10"></div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT FORM */}
        <form
          className="lg:col-span-2 space-y-6 relative"
          onSubmit={handleSubmit}
          onDrop={handleDrop}
          onDragOver={prevent}
        >
          {/* Header */}
          <div className="rounded-3xl p-6 bg-gradient-to-b from-white/95 to-white/88 backdrop-blur-2xl border border-white/30 shadow-2xl">
            <h2 className="text-2xl font-extrabold mb-2 text-[var(--mm-text)]">
              Submit a Recipe
            </h2>
            <p className="text-[var(--mm-text)] opacity-90">
              Your submission will be saved locally until backend integration.
            </p>
          </div>

          {/* Title & Slug */}
          <div className="rounded-3xl p-6 bg-gradient-to-b from-white/95 to-white/88 backdrop-blur-2xl border border-white/30 shadow-2xl space-y-4">
            <label className="block">
              <div className="flex justify-between mb-1">
                <span className="font-semibold text-[var(--mm-text)]">
                  Recipe Title
                </span>
                {errors.name && (
                  <span className="text-sm text-red-500">{errors.name}</span>
                )}
              </div>
              <input
                value={draft.name}
                onChange={(e) => update({ name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/95 text-[var(--mm-text)]"
                placeholder="e.g. Pesarattu"
              />
            </label>

            <label className="block">
              <div className="flex justify-between mb-1">
                <span className="font-semibold text-[var(--mm-text)]">
                  Slug (URL)
                </span>
                {errors.slug && (
                  <span className="text-sm text-red-500">{errors.slug}</span>
                )}
              </div>
              <input
                value={draft.slug}
                onChange={(e) => update({ slug: slugify(e.target.value) })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/95 text-[var(--mm-text)]"
                placeholder="auto-generated"
              />
            </label>
          </div>

          {/* META SECTION: STATE / DIFFICULTY / TIME */}
          <div className="rounded-3xl p-6 bg-gradient-to-b from-white/95 to-white/88 backdrop-blur-2xl border border-white/30 shadow-2xl grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* STATE SELECT (FIXED HERE) */}
            <label className="block md:col-span-2">
              <div className="mb-1 font-semibold text-[var(--mm-text)]">
                State / UT
              </div>
              <select
                value={draft.state}
                onChange={(e) => update({ state: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/95 text-[var(--mm-text)]"
              >
                <option value="">Choose state</option>
                {statesList.map((s) => (
                  <option key={s} value={s}>
                    {states[s]?.name ?? s}
                  </option>
                ))}
              </select>
              {errors.state && (
                <div className="text-red-500 text-sm mt-1">
                  {errors.state}
                </div>
              )}
            </label>

            <label className="block">
              <div className="mb-1 font-semibold text-[var(--mm-text)]">
                Type
              </div>
              <select
                value={draft.type}
                onChange={(e) => update({ type: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/95 text-[var(--mm-text)]"
              >
                <option>Vegetarian</option>
                <option>Non-Veg</option>
                <option>Vegan</option>
              </select>
            </label>

            <label className="block">
              <div className="mb-1 font-semibold text-[var(--mm-text)]">
                Time
              </div>
              <input
                value={draft.time}
                onChange={(e) => update({ time: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/95 text-[var(--mm-text)]"
              />
            </label>

            <label className="block md:col-span-4">
              <div className="mb-1 font-semibold text-[var(--mm-text)]">
                Difficulty
              </div>
              <select
                value={draft.difficulty}
                onChange={(e) => update({ difficulty: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/95 text-[var(--mm-text)]"
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </label>
          </div>

          {/* SHORT + LONG DESCRIPTION */}
          <div className="rounded-3xl p-6 bg-gradient-to-b from-white/95 to-white/88 backdrop-blur-2xl border border-white/30 shadow-2xl space-y-4">
            <label>
              <div className="flex justify-between mb-1 font-semibold text-[var(--mm-text)]">
                Short Description
                {errors.shortDescription && (
                  <span className="text-sm text-red-500">
                    {errors.shortDescription}
                  </span>
                )}
              </div>
              <input
                value={draft.shortDescription}
                onChange={(e) => update({ shortDescription: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/95 text-[var(--mm-text)]"
              />
            </label>

            <label>
              <div className="mb-1 font-semibold text-[var(--mm-text)]">
                Long Description
              </div>
              <textarea
                value={draft.longDescription}
                onChange={(e) => update({ longDescription: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 min-h-[120px] bg-white/95 text-[var(--mm-text)] resize-vertical"
              />
            </label>
          </div>

          {/* INGREDIENTS */}
          <div className="rounded-3xl p-6 bg-gradient-to-b from-white/95 to-white/88 backdrop-blur-2xl border border-white/30 shadow-2xl space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-[var(--mm-text)]">
                Ingredients
              </h3>
              <button
                type="button"
                onClick={() => addIngredient()}
                className="px-3 py-1 rounded-lg bg-[var(--mm-accent)] text-white"
              >
                + Add
              </button>
            </div>

            {errors.ingredients && (
              <div className="text-red-500 text-sm">{errors.ingredients}</div>
            )}

            <div className="space-y-3">
              {draft.ingredients.map((ing, idx) => (
                <div key={idx} className="flex gap-3">
                  <input
                    value={ing}
                    onChange={(e) => setIngredient(idx, e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl border border-gray-200 bg-white/95 text-[var(--mm-text)]"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => addIngredient(idx)}
                      className="px-3 py-2 rounded-lg border"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => removeIngredient(idx)}
                      className="px-3 py-2 rounded-lg border"
                    >
                      −
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* STEPS */}
          <div className="rounded-3xl p-6 bg-gradient-to-b from-white/95 to-white/88 backdrop-blur-2xl border border-white/30 shadow-2xl space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-[var(--mm-text)]">
                Steps
              </h3>
              <button
                type="button"
                onClick={() => addStep()}
                className="px-3 py-1 rounded-lg bg-[var(--mm-accent)] text-white"
              >
                + Add Step
              </button>
            </div>

            {errors.steps && (
              <div className="text-red-500 text-sm">{errors.steps}</div>
            )}

            <div className="space-y-3">
              {draft.steps.map((st, idx) => (
                <div key={idx} className="flex gap-3">
                  <textarea
                    value={st}
                    onChange={(e) => setStep(idx, e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl border border-gray-200 min-h-[80px] bg-white/95 text-[var(--mm-text)] resize-vertical"
                  />
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => addStep(idx)}
                      className="px-3 py-2 rounded-lg border"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => removeStep(idx)}
                      className="px-3 py-2 rounded-lg border"
                    >
                      −
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* TAGS + IMAGE */}
          <div className="rounded-3xl p-6 bg-gradient-to-b from-white/95 to-white/88 backdrop-blur-2xl border border-white/30 shadow-2xl grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* TAGS */}
            <div>
              <h3 className="text-lg font-semibold mb-2 text-[var(--mm-text)]">
                Tags
              </h3>
              <div className="flex flex-wrap gap-2 mb-2">
                {[
                  "spicy",
                  "festival",
                  "street-food",
                  "snack",
                  "breakfast",
                  "dessert",
                  "vegetarian",
                  "non-veg",
                ].map((t) => {
                  const active = draft.tags.includes(t);
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => (active ? removeTag(t) : addTag(t))}
                      className={`px-3 py-1 rounded-full border ${
                        active
                          ? "bg-[var(--mm-accent)] text-white"
                          : "bg-white"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* IMAGE */}
            <div>
              <h3 className="text-lg font-semibold mb-2 text-[var(--mm-text)]">
                Recipe Image (drag & drop)
              </h3>
              <div
                onDrop={handleDrop}
                onDragOver={prevent}
                className="rounded-xl border-dashed border-2 border-gray-200 p-4 flex items-center justify-center min-h-[160px] relative bg-white/95"
              >
                {draft.imageDataUrl ? (
                  <img
                    alt="preview"
                    src={draft.imageDataUrl}
                    className="object-cover w-full h-full rounded-md"
                  />
                ) : (
                  <div className="text-center">
                    <div className="mb-2 text-[var(--mm-text)]">
                      Drop an image or
                    </div>
                    <label className="inline-block">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleFile(e.target.files?.[0] ?? null)
                        }
                        className="hidden"
                      />
                      <span className="px-4 py-2 rounded-lg bg-[var(--mm-accent)] text-white cursor-pointer">
                        Choose File
                      </span>
                    </label>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-xl bg-[var(--mm-accent)] text-white font-semibold shadow"
            >
              {saving ? "Preparing..." : "Prepare JSON & Save"}
            </button>

            <button
              type="button"
              onClick={() => {
                const ok = validate();
                setMessage(
                  ok ? "Validation passed — ready to submit" : "Fix errors"
                );
              }}
              className="px-6 py-3 rounded-xl border"
            >
              Validate
            </button>

            <button
              type="button"
              onClick={clearDraft}
              className="px-6 py-3 rounded-xl border"
            >
              Clear Draft
            </button>
          </div>

          {message && (
            <div className="text-sm mt-3 text-[var(--mm-text)]">{message}</div>
          )}
        </form>

        {/* RIGHT SIDE PREVIEW */}
        <aside className="rounded-3xl p-6 bg-gradient-to-b from-white/92 to-white/86 backdrop-blur-2xl border border-white/30 shadow-2xl">
          <h3 className="text-lg font-semibold mb-4 text-[var(--mm-text)]">
            Live Preview
          </h3>

          <div className="rounded-xl overflow-hidden border bg-white/90 border-white/20">
            <div className="relative w-full h-44 bg-gray-100/70">
              {draft.imageDataUrl ? (
                <img
                  src={draft.imageDataUrl}
                  alt="preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  No image
                </div>
              )}

              {/* FIXED HERE */}
              <div
                className="absolute bottom-3 left-3 px-3 py-1 rounded-full text-white font-semibold"
                style={{ backgroundColor: "#e0a043" }}
              >
                {draft.state ? states[draft.state]?.name ?? draft.state : "State"}
              </div>
            </div>

            <div className="p-4">
              <h4 className="text-xl font-bold text-[var(--mm-text)]">
                {draft.name || "Recipe Title"}
              </h4>

              <p className="text-sm text-[var(--mm-text)] opacity-80 mt-2">
                {draft.shortDescription ||
                  "Short description will appear here"}
              </p>

              <div className="mt-4 flex gap-2 text-xs">
                <div className="px-2 py-1 bg-gray-100 rounded">
                  {draft.time}
                </div>
                <div className="px-2 py-1 bg-gray-100 rounded">
                  {draft.difficulty}
                </div>
                <div className="px-2 py-1 bg-gray-100 rounded">
                  {draft.type}
                </div>
              </div>

              <div className="mt-4">
                <h5 className="font-semibold mb-2 text-[var(--mm-text)]">
                  Ingredients
                </h5>
                <ul className="list-disc pl-5 text-sm text-[var(--mm-text)]">
                  {draft.ingredients
                    .filter(Boolean)
                    .slice(0, 6)
                    .map((i, idx) => (
                      <li key={idx}>{i}</li>
                    ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <details>
              <summary className="cursor-pointer text-sm text-[var(--mm-text)]">
                View Prepared JSON
              </summary>
              <pre className="text-xs bg-gray-100 p-3 mt-2 rounded max-h-64 overflow-auto">
                {JSON.stringify(
                  { ...draft, createdAt: new Date().toISOString() },
                  null,
                  2
                )}
              </pre>
            </details>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* TAG INPUT SUBCOMPONENT */
function TagInput({ onAdd }: { onAdd: (v: string) => void }) {
  const [val, setVal] = useState("");
  return (
    <div className="flex gap-2">
      <input
        value={val}
        onChange={(e) => setVal(e.target.value)}
        className="flex-1 px-3 py-2 rounded-xl border border-gray-200 bg-white/95 text-[var(--mm-text)]"
        placeholder="e.g. spicy"
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            const v = val.trim();
            if (v) {
              onAdd(v);
              setVal("");
            }
          }
        }}
      />
      <button
        type="button"
        onClick={() => {
          const v = val.trim();
          if (!v) return;
          onAdd(v);
          setVal("");
        }}
        className="px-4 py-2 rounded-xl bg-[var(--mm-accent)] text-white"
      >
        Add
      </button>
    </div>
  );
}
