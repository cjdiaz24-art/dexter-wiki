import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoAccent}>Dexter</span>Wiki
        </Link>
        <nav className={styles.navLinks}>
          <Link href="/novels" className={styles.link}>Novels</Link>
          <div className={styles.dropdown}>
            <span className={styles.link}>Shows ▾</span>
            <div className={styles.dropdownMenu}>
              <Link href="/shows/original-sin" className={styles.dropdownItem}>Dexter: Original Sin</Link>
              <Link href="/shows/dexter" className={styles.dropdownItem}>Dexter</Link>
              <Link href="/shows/new-blood" className={styles.dropdownItem}>Dexter: New Blood</Link>
              <Link href="/shows/resurrection" className={styles.dropdownItem}>Dexter: Resurrection</Link>
            </div>
          </div>
          <Link href="/blog" className={styles.link}>Blog</Link>
        </nav>
        <div className={styles.authButtons}>
          <Link href="/login" className="btn btn-outline">Log in</Link>
          <Link href="/register" className="btn btn-primary">Sign up</Link>
        </div>
      </div>
    </header>
  );
}
