import { useState } from "react";
import Image from "next/image";
import { OUR_WORKS, WORK_CATEGORIES, type Work } from "@/data/ourWorks";
import styles from "./OurWorkGallery.module.css";

const FILTERS = ["All", ...WORK_CATEGORIES] as const;
const FIRST = 18;

const linkText = (w: Work) => {
  if (w.category === "Mobile Apps") return "View on Google Play";
  if (w.category === "Animation" || w.category === "Corporate Videos") return "Watch video";
  return "Visit site";
};

function Card({ work }: { work: Work }) {
  const body = (
    <article className={styles.card}>
      <div className={styles.border}>
        <div className={styles.inner}>
          <div className={`${styles.media} ${work.fit === "logo" ? styles.logoMedia : ""}`}>
            {work.image ? (
              <Image
                src={work.image}
                alt={work.fit === "logo" ? `${work.name} logo` : work.name}
                width={640}
                height={420}
                loading="lazy"
                className={work.fit === "logo" ? styles.logo : styles.img}
              />
            ) : (
              <span className={styles.initial} aria-hidden>{work.name}</span>
            )}
          </div>
          <div className={styles.details}>
            <h3 className={styles.name}>{work.name}</h3>
            <p className={styles.type}>{work.type}</p>
            {work.href && (
              <span className={styles.cta}>
                {linkText(work)}
                <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden>
                  <path d="M4 10h10M10 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );

  return work.href ? (
    <a href={work.href} target="_blank" rel="noopener noreferrer" className={styles.cardLink}>{body}</a>
  ) : (
    <div className={styles.cardLink}>{body}</div>
  );
}

export default function OurWorkGallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [showAll, setShowAll] = useState(false);
  const shown = OUR_WORKS.filter((w) => filter === "All" || w.category === filter);
  const limited = filter === "All" && !showAll;

  return (
    <section className={styles.section} id="projects">
      <h2 className={styles.title}>Our Works</h2>

      <div className={styles.filters} role="group" aria-label="Choose a type of work">
        {FILTERS.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f} <span>({f === "All" ? OUR_WORKS.length : OUR_WORKS.filter((w) => w.category === f).length})</span>
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {shown.map((w, i) => (
          <div key={`${w.category}-${w.name}`} hidden={limited && i >= FIRST}>
            <Card work={w} />
          </div>
        ))}
      </div>

      {limited && (
        <button type="button" className={styles.more} onClick={() => setShowAll(true)}>
          Show all {OUR_WORKS.length} projects
        </button>
      )}
    </section>
  );
}
