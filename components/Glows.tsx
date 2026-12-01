import styles from "./Glows.module.css";

/** Background glows from the Hero frame: Glow/cream (6:14), Glow/coral (6:15), Glow/cream low (6:16). */
export default function Glows() {
  return (
    <>
      <div className={`${styles.glow} ${styles.cream}`} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/glow-cream.svg" alt="" />
      </div>
      <div className={`${styles.glow} ${styles.coral}`} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/glow-coral.svg" alt="" />
      </div>
      <div className={`${styles.glow} ${styles.low}`} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/glow-cream-low.svg" alt="" />
      </div>
    </>
  );
}
