import React, { useState } from "react";
import { h, cx } from "../react-utils.js";
import { inputClass } from "./Fields.js";

export function BrandsManager({ brands, onBack, onSave }) {
  const [localBrands, setLocalBrands] = useState(brands);
  const [newBrandName, setNewBrandName] = useState("");
  const [newModelInputs, setNewModelInputs] = useState({});
  const [expandedBrand, setExpandedBrand] = useState(null);

  function addBrand() {
    const name = newBrandName.trim();
    if (!name || localBrands.find((b) => b.name === name)) return;
    const next = [...localBrands, { name, models: [] }];
    setLocalBrands(next);
    setNewBrandName("");
    setExpandedBrand(name);
  }

  function removeBrand(name) {
    setLocalBrands(localBrands.filter((b) => b.name !== name));
    if (expandedBrand === name) setExpandedBrand(null);
  }

  function addModel(brandName) {
    const model = (newModelInputs[brandName] || "").trim();
    if (!model) return;
    const next = localBrands.map((b) =>
      b.name === brandName && !b.models.includes(model)
        ? { ...b, models: [...b.models, model] }
        : b
    );
    setLocalBrands(next);
    setNewModelInputs((prev) => ({ ...prev, [brandName]: "" }));
  }

  function removeModel(brandName, model) {
    const next = localBrands.map((b) =>
      b.name === brandName ? { ...b, models: b.models.filter((m) => m !== model) } : b
    );
    setLocalBrands(next);
  }

  function handleSave() {
    onSave(localBrands);
    onBack();
  }

  return h(
    "div",
    { className: "flex flex-1 flex-col gap-5 pb-6" },
    h(
      "header",
      { className: "space-y-4 pt-2" },
      h(
        "button",
        {
          type: "button",
          onClick: onBack,
          className: "inline-flex h-10 items-center rounded-full border border-coffee-foam bg-coffee-milk px-4 text-sm font-semibold text-coffee-roast"
        },
        "← Volver"
      ),
      h(
        "div",
        { className: "space-y-2" },
        h("p", { className: "text-sm font-semibold uppercase tracking-[0.2em] text-coffee-aquaDeep" }, "Gestión de marcas"),
        h("h1", { className: "text-4xl font-bold leading-tight tracking-tight text-coffee-ink" }, "Marcas y modelos"),
        h("p", { className: "max-w-xl text-sm leading-6 text-coffee-roast/72" }, "Añade las marcas y variedades de café que tienes en casa. Aparecerán como opciones al registrar un café.")
      )
    ),

    // Add new brand
    h(
      "section",
      { className: "space-y-4 rounded-[1.75rem] border border-coffee-foam bg-white/54 p-4 shadow-sm" },
      h("h2", { className: "text-xl font-bold tracking-tight text-coffee-ink" }, "Nueva marca"),
      h(
        "div",
        { className: "flex gap-2" },
        h("input", {
          className: `${inputClass()} flex-1`,
          value: newBrandName,
          onChange: (e) => setNewBrandName(e.target.value),
          onKeyDown: (e) => e.key === "Enter" && (e.preventDefault(), addBrand()),
          placeholder: "Ej: Nomad, Syra, La Cabra…"
        }),
        h(
          "button",
          {
            type: "button",
            onClick: addBrand,
            className: "h-12 rounded-2xl bg-coffee-aquaDeep px-4 text-sm font-bold text-white transition active:scale-[0.98]"
          },
          "Añadir"
        )
      )
    ),

    // Brands list
    localBrands.length > 0
      ? h(
          "div",
          { className: "space-y-3" },
          localBrands.map((brand) =>
            h(
              "div",
              { key: brand.name, className: "rounded-[1.75rem] border border-coffee-foam bg-coffee-milk shadow-sm overflow-hidden" },
              // Brand header
              h(
                "div",
                { className: "flex items-center justify-between gap-3 p-4" },
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () => setExpandedBrand(expandedBrand === brand.name ? null : brand.name),
                    className: "flex flex-1 items-center gap-3 text-left"
                  },
                  h("span", { className: "text-base font-bold text-coffee-ink" }, brand.name),
                  h("span", { className: "rounded-full bg-coffee-sage px-2 py-0.5 text-xs font-bold text-coffee-aquaDeep" }, `${brand.models.length} modelo${brand.models.length !== 1 ? "s" : ""}`),
                  h("span", { className: "ml-auto text-xs text-coffee-roast/50" }, expandedBrand === brand.name ? "▲" : "▼")
                ),
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () => removeBrand(brand.name),
                    className: "h-8 w-8 shrink-0 rounded-full border border-coffee-rose/30 bg-coffee-rose/10 text-sm font-bold text-coffee-rose transition hover:bg-coffee-rose/20"
                  },
                  "✕"
                )
              ),
              // Models accordion
              expandedBrand === brand.name && h(
                "div",
                { className: "border-t border-coffee-foam px-4 pb-4 pt-3 space-y-3" },
                brand.models.length > 0 && h(
                  "div",
                  { className: "flex flex-wrap gap-2" },
                  brand.models.map((model) =>
                    h(
                      "span",
                      { key: model, className: "flex items-center gap-1.5 rounded-full border border-coffee-foam bg-coffee-crema px-3 py-1.5 text-xs font-semibold text-coffee-roast" },
                      model,
                      h(
                        "button",
                        {
                          type: "button",
                          onClick: () => removeModel(brand.name, model),
                          className: "text-coffee-rose/70 hover:text-coffee-rose"
                        },
                        "✕"
                      )
                    )
                  )
                ),
                h(
                  "div",
                  { className: "flex gap-2 pt-1" },
                  h("input", {
                    className: `${inputClass()} flex-1 text-sm`,
                    value: newModelInputs[brand.name] || "",
                    onChange: (e) => setNewModelInputs((prev) => ({ ...prev, [brand.name]: e.target.value })),
                    onKeyDown: (e) => e.key === "Enter" && (e.preventDefault(), addModel(brand.name)),
                    placeholder: "Ej: Etiopía Natural, Washed Colombia…"
                  }),
                  h(
                    "button",
                    {
                      type: "button",
                      onClick: () => addModel(brand.name),
                      className: "h-12 rounded-2xl border border-coffee-aquaDeep px-3 text-sm font-bold text-coffee-aquaDeep transition hover:bg-coffee-aqua/20"
                    },
                    "+ Modelo"
                  )
                )
              )
            )
          )
        )
      : h(
          "div",
          { className: "rounded-[1.75rem] border border-dashed border-coffee-foam bg-coffee-milk p-6 text-center" },
          h("p", { className: "text-base font-bold text-coffee-ink" }, "Todavía no hay marcas guardadas"),
          h("p", { className: "mt-1 text-sm text-coffee-roast/70" }, "Añade la primera marca usando el campo de arriba.")
        ),

    // Save button
    h(
      "div",
      { className: "sticky bottom-3 z-10 mt-auto rounded-[1.75rem] border border-coffee-foam bg-coffee-milk/92 p-3 shadow-soft backdrop-blur" },
      h(
        "button",
        {
          type: "button",
          onClick: handleSave,
          className: "h-14 w-full rounded-2xl bg-coffee-aquaDeep px-5 text-base font-bold text-white shadow-sm transition active:scale-[0.99]"
        },
        "Guardar cambios"
      )
    )
  );
}
