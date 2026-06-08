import styles from './Footer.module.css';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.info}>
          <h3><span className={styles.accent}>Dexter</span>Wiki</h3>
          <p>
            The ultimate fan destination for Dexter Morgan's world. Exploring the novels by Jeff Lindsay and the critically acclaimed TV shows.
          </p>
        </div>
        <div className={styles.links}>
          <h4>Quick Links</h4>
          <ul>
            <li><Link href="/novels">Novels</Link></li>
            <li><Link href="/shows/dexter">Dexter TV Series</Link></li>
            <li><Link href="/blog">Community Blog</Link></li>
          </ul>
        </div>
        <div className={styles.links}>
          <h4>Legal</h4>
          <ul>
            <li><Link href="#">Privacy Policy</Link></li>
            <li><Link href="#">Terms of Service</Link></li>
          </ul>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} DexterWiki. All rights reserved. Data provided by TMDB and OpenLibrary.</p>
      </div>
    </footer>
  );
}
