"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { CheckIcon, RefreshIcon, SendIcon } from "@/components/icons";
import { workDemos } from "@/content/site";

export function WassistDemo() {
  const { scenarios } = workDemos.wassist;
  const [selectedId, setSelectedId] = useState(scenarios[0].id);
  const [paidIds, setPaidIds] = useState<Record<string, boolean>>({});

  const active =
    scenarios.find((scenario) => scenario.id === selectedId) ?? scenarios[0];
  const isPaid = Boolean(paidIds[active.id]);

  const toggleWebhook = () => {
    setPaidIds((prev) => ({
      ...prev,
      [active.id]: !prev[active.id],
    }));
  };

  return (
    <div className="rounded-xl border border-ink/10 bg-paper p-4 sm:p-5">
      <div className="grid gap-4 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="font-mono text-label uppercase tracking-label text-muted">
            {workDemos.wassist.inboxTitle}
          </p>
          <div className="mt-3 flex flex-col divide-y divide-ink/10 rounded-lg border border-ink/10 bg-paper-lifted">
            {scenarios.map((scenario) => {
              const selected = scenario.id === active.id;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() => setSelectedId(scenario.id)}
                  aria-pressed={selected}
                  className={`cursor-pointer px-3.5 py-3 text-left transition-colors first:rounded-t-lg last:rounded-b-lg ${
                    selected ? "bg-rail" : "hover:bg-paper/70"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-meta text-muted">
                    <span className="font-medium text-ink">
                      {scenario.sender}
                    </span>
                    <span className="font-mono tabular-nums">
                      {scenario.timestamp}
                    </span>
                  </div>
                  <p className="mt-1 text-ui text-ink/85">{scenario.message}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between md:col-span-6 md:border-l md:border-ink/10 md:pl-4">
          <div>
            <p className="font-mono text-label uppercase tracking-label text-muted">
              {workDemos.wassist.parsedTitle}
            </p>

            <AnimatePresence initial={false}>
              <motion.div
                key={active.id}
                initial={{ opacity: 0.01, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 rounded-lg border border-ink/10 bg-paper-lifted p-4"
              >
                {active.kind === "order" ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-ui font-bold text-ink">
                        {active.orderCode}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-meta font-medium ${
                          isPaid
                            ? "bg-status-ok-bg text-status-ok"
                            : "bg-status-warn-bg text-status-warn"
                        }`}
                      >
                        {isPaid ? <CheckIcon className="size-3.5" /> : null}
                        {isPaid
                          ? workDemos.wassist.paidStatusLabel
                          : workDemos.wassist.awaitingPaymentLabel}
                      </span>
                    </div>

                    <ul className="mt-3 space-y-1.5 border-y border-ink/10 py-3 text-ui">
                      {active.items.map((item) => (
                        <li
                          key={item.name}
                          className="flex items-center justify-between gap-2 text-ink/85"
                        >
                          <span>
                            {item.qty}× {item.name}
                          </span>
                          <span className="font-mono tabular-nums text-ink">
                            {item.subtotal}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-3 flex items-center justify-between text-meta">
                      <span className="text-muted">
                        {workDemos.wassist.stockLabel}:{" "}
                        <strong className="font-mono tabular-nums text-ink">
                          {isPaid ? active.stockAfter : active.stockBefore}
                        </strong>
                      </span>
                      <span className="font-mono font-bold tabular-nums text-ink">
                        {active.total}
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="space-y-3">
                    <span className="inline-flex items-center rounded-full bg-rail px-2.5 py-0.5 font-mono text-meta font-medium text-ink">
                      {workDemos.wassist.handoffStatusLabel}
                    </span>
                    <p className="text-ui text-ink/85">
                      {workDemos.wassist.handoffNotice}
                    </p>
                  </div>
                )}

                <p className="mt-3 text-meta text-muted">{active.note}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {active.kind === "order" ? (
            <button
              type="button"
              onClick={toggleWebhook}
              className="mt-3 inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-ink/15 bg-ink px-4 py-2 text-ui font-medium text-cream transition-colors hover:bg-dusk"
            >
              {isPaid ? (
                <>
                  <RefreshIcon className="size-4" />
                  <span>{workDemos.wassist.resetWebhookLabel}</span>
                </>
              ) : (
                <>
                  <SendIcon className="size-4" />
                  <span>{workDemos.wassist.triggerWebhookLabel}</span>
                </>
              )}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
