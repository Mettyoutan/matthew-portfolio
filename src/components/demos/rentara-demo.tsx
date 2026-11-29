"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { workDemos, type RentaraUnitStatus } from "@/content/site";

const statusOrder: ReadonlyArray<RentaraUnitStatus> = [
  "Available",
  "Rented",
  "Maintenance",
];

const statusStyle: Record<RentaraUnitStatus, string> = {
  Available: "bg-status-ok-bg text-status-ok",
  Rented: "bg-status-warn-bg text-status-warn",
  Maintenance: "bg-rail text-ink",
};

export function RentaraDemo() {
  const cfg = workDemos.rentara;
  const [selectedModelId, setSelectedModelId] = useState(cfg.models[0].id);
  const [statusMap, setStatusMap] = useState<Record<string, RentaraUnitStatus>>(
    () => {
      const initial: Record<string, RentaraUnitStatus> = {};
      for (const model of cfg.models) {
        for (const unit of model.units) {
          initial[unit.plate] = unit.initialStatus;
        }
      }
      return initial;
    },
  );

  const activeModel =
    cfg.models.find((model) => model.id === selectedModelId) ?? cfg.models[0];

  const cycleUnitStatus = (plate: string) => {
    setStatusMap((prev) => {
      const current = prev[plate] ?? "Available";
      const next =
        statusOrder[(statusOrder.indexOf(current) + 1) % statusOrder.length];
      return { ...prev, [plate]: next };
    });
  };

  return (
    <div className="space-y-4 rounded-xl border border-olive/20 bg-paper-lifted p-4 text-ink">
      <div>
        <p className="font-mono text-label uppercase tracking-label text-muted">
          {cfg.catalogLabel}
        </p>

        <div className="mt-2.5 flex flex-wrap gap-2">
          {cfg.models.map((model) => {
            const selected = model.id === activeModel.id;
            return (
              <button
                key={model.id}
                type="button"
                onClick={() => setSelectedModelId(model.id)}
                aria-pressed={selected}
                className={`relative min-h-10 cursor-pointer rounded-lg px-3.5 py-2 text-left text-ui font-medium transition-colors ${
                  selected
                    ? "text-cream"
                    : "border border-ink/12 bg-paper text-ink hover:bg-rail/60"
                }`}
              >
                {selected ? (
                  <motion.span
                    layoutId="rentara-model-tab"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-ink"
                  />
                ) : null}
                <span className="relative z-10">{model.name}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-meta text-muted">
          <span>
            {activeModel.category} · {activeModel.capacityLabel}
          </span>
          <span className="font-mono font-bold tabular-nums text-ink">
            {activeModel.dailyRate}
          </span>
        </div>
      </div>

      <div className="border-t border-ink/10 pt-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-label uppercase tracking-label text-muted">
            {cfg.fleetLabel}
          </p>
          <span className="text-meta text-muted">{cfg.cycleHint}</span>
        </div>

        <ul className="mt-2.5 divide-y divide-ink/10 rounded-lg border border-ink/10 bg-paper">
          {activeModel.units.map((unit) => {
            const currentStatus = statusMap[unit.plate] ?? unit.initialStatus;
            return (
              <li
                key={unit.plate}
                className="flex items-center justify-between gap-3 px-3.5 py-2.5"
              >
                <div>
                  <span className="block font-mono text-ui font-bold text-ink">
                    {unit.plate}
                  </span>
                  <span className="block text-meta text-muted">
                    {unit.branch}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => cycleUnitStatus(unit.plate)}
                  className={`min-h-8 cursor-pointer rounded-full px-3 py-1 font-mono text-meta font-medium transition-opacity hover:opacity-85 ${statusStyle[currentStatus]}`}
                >
                  {currentStatus}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
