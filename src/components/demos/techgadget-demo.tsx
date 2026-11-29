"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { RefreshIcon, SendIcon, SlidersIcon } from "@/components/icons";
import { workDemos } from "@/content/site";

export function TechGadgetDemo() {
  const cfg = workDemos.techgadget;
  const [requests, setRequests] = useState(2);
  const [repriced, setRepriced] = useState(false);

  const isRateLimited = requests >= cfg.limit;
  const fillPercent = Math.min(100, (requests / cfg.limit) * 100);
  const currentCatalogPrice = repriced ? cfg.repricedPrice : cfg.originalPrice;

  const sendRequest = () => {
    setRequests((prev) => (prev < cfg.limit + 1 ? prev + 1 : prev));
  };

  return (
    <div className="space-y-4 rounded-xl border border-cream/15 bg-dusk-elevated p-4 text-cream">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-meta">
          <span className="text-cream">{cfg.endpoint}</span>
          <span
            className={
              isRateLimited ? "text-status-err-dark" : "text-status-ok-dark"
            }
          >
            {isRateLimited ? cfg.limitedStatusLabel : cfg.okStatusLabel}
          </span>
        </div>

        <div className="mt-3">
          <div className="flex items-center justify-between text-meta text-dusk-muted">
            <span>{cfg.windowLabel}</span>
            <span className="font-mono tabular-nums text-cream">
              {Math.min(requests, cfg.limit)} / {cfg.limit}
            </span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-dusk">
            <motion.div
              animate={{ width: `${fillPercent}%` }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className={`h-full rounded-full ${
                isRateLimited ? "bg-status-err-dark" : "bg-ochre"
              }`}
            />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={sendRequest}
            disabled={isRateLimited}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg bg-cream px-3.5 py-2 text-meta font-medium text-ink transition-colors hover:bg-paper-lifted disabled:cursor-not-allowed disabled:opacity-50"
          >
            <SendIcon className="size-3.5" />
            <span>{cfg.sendButtonLabel}</span>
          </button>
          <button
            type="button"
            onClick={() => setRequests(1)}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-cream/20 px-3 py-2 text-meta text-cream transition-colors hover:border-cream/45"
          >
            <RefreshIcon className="size-3.5" />
            <span>{cfg.resetButtonLabel}</span>
          </button>
        </div>
      </div>

      <div className="border-t border-cream/15 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-meta text-dusk-muted">
            {cfg.itemSku} · {cfg.itemName}
          </p>
          <button
            type="button"
            onClick={() => setRepriced((prev) => !prev)}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md border border-cream/20 px-2.5 py-1 text-meta text-cream transition-colors hover:border-ochre"
          >
            <SlidersIcon className="size-3.5" />
            <span>
              {repriced ? cfg.restoreButtonLabel : cfg.repriceButtonLabel}
            </span>
          </button>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3 rounded-lg bg-dusk p-3 font-mono text-meta">
          <div>
            <span className="block text-dusk-muted">{cfg.catalogTitle}</span>
            <span
              className={`mt-1 block text-ui font-bold tabular-nums ${
                repriced ? "text-status-warn-dark" : "text-cream"
              }`}
            >
              {currentCatalogPrice}
            </span>
          </div>
          <div className="border-l border-cream/15 pl-3">
            <span className="block text-dusk-muted">{cfg.snapshotTitle}</span>
            <span className="mt-1 block text-ui font-bold tabular-nums text-ochre">
              {cfg.originalPrice}
            </span>
          </div>
        </div>
        <p className="mt-2 text-meta text-dusk-muted">
          {cfg.snapshotLockedNote}
        </p>
      </div>
    </div>
  );
}
