import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.homeContainer}>
      <section className={styles.hero}>
        <div className={`container ${styles.heroContent}`}>
          <h1 className={styles.title}>
            Welcome to <span className={styles.accent}>Dexter</span>Wiki
          </h1>
          <p className={styles.subtitle}>
            Dive deep into the mind of Miami's favorite blood spatter analyst.
            Explore the novels, the groundbreaking original series, and the spin-offs.
          </p>
          <div className={styles.heroActions}>
            <Link href="/shows/dexter" className="btn btn-primary">
              Explore the Original Series
            </Link>
            <Link href="/novels" className="btn btn-outline">
              Read the Novels
            </Link>
          </div>
        </div>
      </section>

      <section className="container">
        <h2 className={styles.sectionTitle}>Featured Content</h2>
        <div className={styles.grid}>
          {/* Mockup Card 1 */}
          <Link href="/shows/original-sin" className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.badge}>How It Started</span>
            </div>
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>Dexter: Original Sin</h3>
              <p className={styles.cardText}>
                Step back into 1991 Miami and discover how a young Dexter Morgan transitioned from student to avenging serial killer under Harry's guidance.
              </p>
            </div>
          </Link>

          {/* Mockup Card 2 */}
          <Link href="/blog" className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={`${styles.badge} ${styles.badgeCommunity}`}>Community Blog</span>
            </div>
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>Join the Conversation</h3>
              <p className={styles.cardText}>
                Register to share your theories, discuss the latest episodes, and connect with other fans of the Dark Passenger.
              </p>
            </div>
          </Link>

          {/* Mockup Card 3 */}
          <Link href="/shows/resurrection" className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.badge}>What Happened Next</span>
            </div>
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>Dexter: Resurrection</h3>
              <p className={styles.cardText}>
                The story continues. See what comes next after the events of New Blood in this exciting upcoming installment.
              </p>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
