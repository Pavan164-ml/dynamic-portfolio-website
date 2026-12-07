import { Fragment, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MdClose, MdOutlineAccountTree } from "react-icons/md";
import type { ArchStage } from "./architectures";
import "./styles/Architecture.css";

interface Props {
  title: string;
  stages: ArchStage[];
}

const ArchitectureDiagram = ({ title, stages }: Props) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("0-0");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    // Restore overflowY specifically (see WorkImage).
    const prevOverflowY = document.body.style.overflowY;
    document.body.style.overflowY = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflowY = prevOverflowY;
    };
  }, [open]);

  const [stageIndex, nodeIndex] = active.split("-").map(Number);
  const activeStage = stages[stageIndex];
  const activeNode = activeStage?.nodes[nodeIndex];

  return (
    <>
      <button
        type="button"
        className="work-code-link arch-trigger"
        onClick={() => {
          setActive("0-0");
          setOpen(true);
        }}
        data-cursor="disable"
      >
        <MdOutlineAccountTree /> Explore architecture
      </button>
      {open &&
        createPortal(
          <div
            className="arch-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${title} architecture`}
            onClick={() => setOpen(false)}
            data-lenis-prevent
          >
            <div className="arch-panel" onClick={(e) => e.stopPropagation()}>
              <div className="arch-head">
                <div>
                  <p className="arch-eyebrow">Architecture</p>
                  <h3>{title}</h3>
                  <p className="arch-hint">
                    Click a component to see what it does and why.
                  </p>
                </div>
                <button
                  type="button"
                  className="arch-close"
                  onClick={() => setOpen(false)}
                  aria-label="Close architecture"
                  autoFocus
                >
                  <MdClose />
                </button>
              </div>

              <div className="arch-flow">
                {stages.map((stage, s) => (
                  <Fragment key={stage.label}>
                    {s > 0 && (
                      <div className="arch-arrow" aria-hidden="true">
                        <span />
                      </div>
                    )}
                    <div className="arch-stage">
                      <p className="arch-stage-label">
                        <span>{s + 1}</span>
                        {stage.label}
                      </p>
                      {stage.nodes.map((node, n) => {
                        const id = `${s}-${n}`;
                        return (
                          <button
                            type="button"
                            key={node.title}
                            className={`arch-node${active === id ? " is-active" : ""}`}
                            onClick={() => setActive(id)}
                            aria-pressed={active === id}
                          >
                            <strong>{node.title}</strong>
                            <small>{node.tech}</small>
                          </button>
                        );
                      })}
                    </div>
                  </Fragment>
                ))}
              </div>

              {activeNode && (
                <div className="arch-detail" aria-live="polite">
                  <p className="arch-detail-stage">
                    {stageIndex + 1}. {activeStage.label}
                  </p>
                  <h4>
                    {activeNode.title} <span>{activeNode.tech}</span>
                  </h4>
                  <p>{activeNode.detail}</p>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default ArchitectureDiagram;
