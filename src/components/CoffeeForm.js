import React, { useState } from "react";
import { COFFEE_OPTIONS, MACHINE_OPTIONS, PEOPLE_OPTIONS, PRESSURE_OPTIONS, PUCKSCREEN_OPTIONS } from "../data.js";
import { cx, h } from "../react-utils.js";
import { Field, inputClass, Section } from "./Fields.js";

export function CoffeeForm({ initialValue, onCancel, onSave, brands }) {
  const [form, setForm] = useState(initialValue);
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
    const nextErrors = {};
    if (!form.date) nextErrors.date = "Elige una fecha.";
    if (!form.machine) nextErrors.machine = "Elige una cafetera.";
    if (!form.coffeeType) nextErrors.coffeeType = "Elige el tipo de café.";
    if (!form.people) nextErrors.people = "Elige para cuántas personas.";
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    onSave(form);
  }

  // Brand options from the brands manager
  const brandNames = brands.map((b) => b.name);
  const selectedBrand = brands.find((b) => b.name === form.brand);
  const modelOptions = selectedBrand ? selectedBrand.models : [];

  const isEspresso = form.machine === "Espresso";
  const isGrain = form.coffeeType === "En grano";

  return h(
    "form",
    { onSubmit: submit, className: "flex flex-1 flex-col gap-5 pb-6" },
    h(
      "header",
      { className: "space-y-4 pt-2" },
      h(
        "button",
        {
          type: "button",
          onClick: onCancel,
          className: "inline-flex h-10 items-center rounded-full border border-coffee-foam bg-coffee-milk px-4 text-sm font-semibold text-coffee-roast"
        },
        "← Volver"
      ),
      h(
        "div",
        { className: "space-y-3" },
        h("p", { className: "text-sm font-semibold uppercase tracking-[0.2em] text-coffee-aquaDeep" }, "Registra tu café de hoy"),
        h("div", { className: "flex items-center gap-3" },
          h("img", { src: "./src/logo.png", alt: "Borjis Coffee Corner logo", className: "h-20 w-20 object-contain" }),
          h("h1", { className: "text-4xl font-bold leading-tight tracking-tight text-coffee-ink" }, "Borjis Coffee Corner")
        ),
        h("p", { className: "max-w-xl text-sm leading-6 text-coffee-roast/72" }, "Guarda lo importante de cada preparación y deja pequeñas pistas para la próxima.")
      )
    ),
    h(
      Section,
      { title: "Preparación", subtitle: "Los detalles básicos de esta taza." },
      h(
        "div",
        { className: "grid gap-4 sm:grid-cols-2" },
        h(Field, { label: "Fecha", required: true, error: errors.date },
          h("input", {
            className: inputClass(Boolean(errors.date)),
            type: "date",
            value: form.date,
            onChange: (event) => update("date", event.target.value)
          })
        ),
        h(Field, { label: "Tipo de cafetera", required: true, error: errors.machine },
          h("select", {
            className: inputClass(Boolean(errors.machine)),
            value: form.machine,
            onChange: (event) => update("machine", event.target.value)
          },
            h("option", { value: "" }, "Selecciona una opción"),
            MACHINE_OPTIONS.map((option) => h("option", { key: option, value: option }, option))
          )
        ),
        h(Field, { label: "Tipo de café", required: true, error: errors.coffeeType },
          h("select", {
            className: inputClass(Boolean(errors.coffeeType)),
            value: form.coffeeType,
            onChange: (event) => update("coffeeType", event.target.value)
          },
            h("option", { value: "" }, "Selecciona una opción"),
            COFFEE_OPTIONS.map((option) => h("option", { key: option, value: option }, option))
          )
        ),
        h(Field, { label: "Número de personas", required: true, error: errors.people },
          h("select", {
            className: inputClass(Boolean(errors.people)),
            value: form.people,
            onChange: (event) => update("people", event.target.value)
          },
            h("option", { value: "" }, "Selecciona una opción"),
            PEOPLE_OPTIONS.map((option) => h("option", { key: option, value: option }, option))
          )
        ),
        // Brand selector
        h(Field, { label: "Marca del café" },
          brandNames.length > 0
            ? h("select", {
                className: inputClass(),
                value: form.brand,
                onChange: (event) => { update("brand", event.target.value); update("model", ""); }
              },
                h("option", { value: "" }, "Selecciona una marca"),
                brandNames.map((name) => h("option", { key: name, value: name }, name)),
                h("option", { value: "__manual__" }, "Otra (escribe manualmente)")
              )
            : h("input", {
                className: inputClass(),
                value: form.brand,
                onChange: (event) => update("brand", event.target.value),
                placeholder: "Ej: Nomad, Syra, Colombia especial"
              })
        ),
        // Manual brand input if "__manual__" selected
        form.brand === "__manual__" &&
          h(Field, { label: "Nombre de la marca" },
            h("input", {
              className: inputClass(),
              value: form.brandManual || "",
              onChange: (event) => update("brandManual", event.target.value),
              placeholder: "Escribe la marca"
            })
          ),
        // Model selector (only if brand selected and has models)
        form.brand && form.brand !== "__manual__" && modelOptions.length > 0 &&
          h(Field, { label: "Modelo / variedad" },
            h("select", {
              className: inputClass(),
              value: form.model,
              onChange: (event) => update("model", event.target.value)
            },
              h("option", { value: "" }, "Selecciona un modelo"),
              modelOptions.map((m) => h("option", { key: m, value: m }, m))
            )
          ),
        // Manual model if no models
        form.brand && form.brand !== "__manual__" && modelOptions.length === 0 &&
          h(Field, { label: "Modelo / variedad" },
            h("input", {
              className: inputClass(),
              value: form.model,
              onChange: (event) => update("model", event.target.value),
              placeholder: "Ej: Etiopía Natural, Washed Colombia"
            })
          ),
        // Pressure (Espresso only)
        isEspresso &&
          h(Field, { label: "Presión" },
            h("select", {
              className: inputClass(),
              value: form.pressure,
              onChange: (event) => update("pressure", event.target.value)
            },
              h("option", { value: "" }, "Selecciona presión"),
              PRESSURE_OPTIONS.map((option) => h("option", { key: option, value: option }, option))
            )
          ),
        isEspresso && form.pressure === "Personalizada" &&
          h(Field, { label: "Bares de presión" },
            h("input", {
              className: inputClass(),
              min: "0",
              step: "0.1",
              type: "number",
              value: form.customBars,
              onChange: (event) => update("customBars", event.target.value),
              placeholder: "Ej: 9"
            })
          ),
        // Puckscreen (Espresso only)
        isEspresso &&
          h(Field, { label: "Uso de Puckscreen" },
            h(
              "div",
              { className: "grid grid-cols-3 gap-2" },
              PUCKSCREEN_OPTIONS.map((option) =>
                h(
                  "button",
                  {
                    key: option,
                    type: "button",
                    onClick: () => update("puckscreen", option),
                    className: cx(
                      "h-11 rounded-2xl border text-sm font-semibold transition",
                      form.puckscreen === option
                        ? "border-coffee-aquaDeep bg-coffee-aquaDeep text-coffee-milk"
                        : "border-coffee-foam bg-coffee-milk text-coffee-roast"
                    )
                  },
                  option
                )
              )
            )
          ),
        // Grams (En grano only)
        isGrain &&
          h(Field, { label: "Cantidad de café en gramos" },
            h("input", {
              className: inputClass(),
              min: "0",
              step: "0.1",
              type: "number",
              value: form.grams,
              onChange: (event) => update("grams", event.target.value),
              placeholder: "Ej: 18"
            })
          ),
        // Grind level (En grano + Espresso)
        isGrain && isEspresso &&
          h(Field, { label: "Grado de molienda (1–39)" },
            h("div", { className: "space-y-3" },
              h("input", {
                className: inputClass(),
                type: "range",
                min: "1",
                max: "39",
                step: "1",
                value: form.grindLevel || "20",
                onChange: (event) => update("grindLevel", event.target.value),
                style: { accentColor: "#667855" }
              }),
              h("div", { className: "flex items-center justify-between" },
                h("span", { className: "text-xs text-coffee-roast/60" }, "1 — Muy fino"),
                h("span", { className: "rounded-full bg-coffee-aquaDeep px-3 py-1 text-sm font-bold text-white" }, form.grindLevel || "20"),
                h("span", { className: "text-xs text-coffee-roast/60" }, "39 — Muy grueso")
              )
            )
          )
      )
    ),
    h(
      "div",
      { className: "sticky bottom-3 z-10 mt-auto rounded-[1.75rem] border border-coffee-foam bg-coffee-milk/92 p-3 shadow-soft backdrop-blur" },
      h(
        "button",
        { type: "submit", className: "h-14 w-full rounded-2xl bg-coffee-aquaDeep px-5 text-base font-bold text-white shadow-sm transition active:scale-[0.99]" },
        "Guardar café"
      )
    )
  );
}
