import Button from "./Button";
import Glows from "./Glows";
import Nav from "./Nav";
import styles from "./Hero.module.css";

/** Hero frame (Figma 6:13). */
export default function Hero() {
  return (
    <main className={styles.hero}>
      <Glows />
      <Nav />
      <section className={styles.bottom}>
        <h1 className={styles.headline}>
          <span>Ombra</span>
          <span>
            Studio<span className={styles.dot}>.</span>
          </span>
        </h1>
        <div className={styles.intro}>
          <div className={styles.ctas}>
            <Button href="#" variant="coral">Start a project</Button>
            <Button href="#" variant="outline">See our work</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
