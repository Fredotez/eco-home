"use client";

import Link from "next/link";
import { useState } from "react";
import { useQuoteCart } from "../lib/quoteCart";
import styles from "./QuoteCartWidget.module.css";

export function QuoteCartWidget() {
  const { projects, removeProject } = useQuoteCart();
  const [open, setOpen] = useState(false);

  if (projects.length === 0) return null;

  return (
    <>
      <button
        type="button"
        className={styles.button}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        Quote cart <b>{projects.length}</b>
      </button>
      {open ? (
        <div className={styles.overlay} role="presentation" onMouseDown={() => setOpen(false)}>
          <aside
            className={styles.drawer}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-cart-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <header className={styles.header}>
              <div>
                <p>Your projects</p>
                <h2 id="quote-cart-title">Quote cart</h2>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close quote cart">×</button>
            </header>
            <div className={styles.items}>
              {projects.map((project) => (
                <article className={styles.item} key={project.id}>
                  <div>
                    <h3>{project.service}</h3>
                    {project.estimate ? <strong>{project.estimate}</strong> : <strong>Custom quote</strong>}
                    <p>{project.details}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeProject(project.id)}
                    aria-label={`Remove ${project.service} from quote cart`}
                  >
                    Remove
                  </button>
                </article>
              ))}
            </div>
            <Link className={styles.submit} href="/#contact" onClick={() => setOpen(false)}>
              Request a quote for {projects.length} {projects.length === 1 ? "project" : "projects"}
            </Link>
          </aside>
        </div>
      ) : null}
    </>
  );
}
