import React, { useState } from "react";
import { QUICK_RESULTS } from "../data.js";
import { cx, h } from "../react-utils.js";
import { inputClass, Section } from "./Fields.js";
import { ScaleRating, StarRating } from "./Rating.js";

export function RatingForm({ entry, onCancel, onSave }) {
  const [form, setForm] = useState({
    overall: entry.overall || 0,
    sweetness: entry.sweetness ?? 3,
    acidity: entry.acidity ?? 3,
    bitterness: entry.bitterness ?? 3,
    body: entry.body ?? 3,
    balance: entry.balance ?? 3,
    quickResults: entry.quickResults || [],
    note: entry.note || ""
  });
  const [errors, setErrors] = useState({});

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  }

  function toggleQuick(label) {
    setForm((current) => ({
      ...current,
      quickResults: current.quickResults.includes(label)
        ? current.quickResults.filter((item) => item !== label)
        : [...current.quickResults, label]
    }));
  }

  function submit(event) {
    event.preventDefault();
    if (!form.overall) {
      setErrors({ overall: "Valora la taza para guardar." });
      return;
    }
    onSave(form);
  }

  return h(
    "form",
    { onSubmit: submit, className: "flex flex-1 flex-col gap-5 pb-6" },
    h(
      "header",
      { className: "space-y-4 pt-2" },
      h("button", {
        type: "button",
        onClick: onCancel,
        className: "inline-flex h-10 items-center rounded-full border border-coffee-foam bg-coffee-milk px-4 text-sm font-semibold text-coffee-roast"
      }, "← Volver"),
      h("div", { className: "space-y-1" },
        h("p", { className: "text-sm font-semibold uppercase tracking-[0.2em] text-coffee-aquaDeep" }, "Valorar preparación"),
        h("h1", { className: "text-3xl font-bold leading-tight tracking-tight text-coffee-ink" },
          `${entry.machine} · ${entry.coffeeType}`
        )
      )
    ),
    h(
      Section,
      { title: "Resultado en taza", subtitle: "Una valoración sencilla, sin tecnicismos." },
      h(
        "div",
        { className: "space-y-5" },
        h(StarRating, {
          label: "Valoración general",
          required: true,
          value: form.overall,
          onChange: (value) => update("overall", value)
        }),
        errors.overall && h("p", { className: "-mt-3 text-xs font-semibold text-coffee-rose" }, errors.overall),
        h("div", { className: "grid gap-4 sm:grid-cols-2" },
          h(ScaleRating, { label: "Dulzor", value: form.sweetness, onChange: (value) => update("sweetness", value) }),
          h(ScaleRating, { label: "Acidez", value: form.acidity, onChange: (value) => update("acidity", value) }),
          h(ScaleRating, { label: "Amargor", value: form.bitterness, onChange: (value) => update("bitterness", value) }),
          h(ScaleRating, { label: "Cuerpo/intensidad", value: form.body, onChange: (value) => update("body", value) }),
          h(ScaleRating, { label: "Equilibrio", value: form.balance, onChange: (value) => update("balance", value) })
        ),
        h(
          "div",
          { className: "space-y-3" },
          h("p", { className: "text-sm font-semibold" }, "Resultado rápido"),
          h(
            "div",
            { className: "flex flex-wrap gap-2" },
            QUICK_RESULTS.map((label) =>
              h(
                "button",
                {
                  key: label,
                  type: "button",
                  onClick: () => toggleQuick(label),
                  className: cx(
                    "rounded-full border px-3 py-2 text-sm font-semibold transition",
                    form.quickResults.includes(label)
                      ? "border-coffee-aquaDeep bg-coffee-aquaDeep text-coffee-milk"
                      : "border-coffee-foam bg-coffee-milk text-coffee-roast"
                  )
                },
                label
              )
            )
          )
        )
      )
    ),
    h(
      Section,
      { title: "Notas para la próxima preparación" },
      h("textarea", {
        className: `${inputClass()} min-h-32 resize-y leading-6`,
        value: form.note,
        onChange: (event) => update("note", event.target.value),
        placeholder: "Ej: Me ha sabido un poco amargo, quizá usar menos café la próxima vez."
      })
    ),
    h(
      "div",
      { className: "sticky bottom-3 z-10 mt-auto rounded-[1.75rem] border border-coffee-foam bg-coffee-milk/92 p-3 shadow-soft backdrop-blur" },
      h(
        "button",
        { type: "submit", className: "h-14 w-full rounded-2xl bg-coffee-aquaDeep px-5 text-base font-bold text-white shadow-sm transition active:scale-[0.99]" },
        "Guardar valoración"
      )
    )
  );
}
