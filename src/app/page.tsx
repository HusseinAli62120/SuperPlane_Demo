import { Film, Play } from "lucide-react";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <span className={styles.eyebrow}>
          <Film size={16} aria-hidden="true" focusable="false" />
          Now Showing
        </span>
        <h1 id="hero-title" className={styles.title}>
          Nightfall Cinema
        </h1>
        <p className={styles.tagline}>
          Discover unforgettable films, from midnight thrillers to timeless
          classics, all in one place.
        </p>
        <a className={styles.cta} href="#watch">
          <Play size={18} aria-hidden="true" focusable="false" />
          Watch the Trailer
        </a>
      </section>
    </main>
  );
}
