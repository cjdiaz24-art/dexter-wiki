import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

// Basic interface for OpenLibrary search result
interface OpenLibraryWork {
  key: string;
  title: string;
  first_publish_year: number;
  cover_i?: number;
}

interface ProcessedNovel {
  id: string;
  title: string;
  year: number;
  coverUrl: string;
  amazonLink: string;
  blogLink: string;
  youtubeLink: string;
  podcastLink: string;
  synopsis: string;
}

async function getDexterNovels(): Promise<ProcessedNovel[]> {
  try {
    const res = await fetch("https://openlibrary.org/search.json?author=jeff+lindsay&title=dexter");
    if (!res.ok) throw new Error("Failed to fetch from OpenLibrary");
    const data = await res.json();

    // Filter to main novels, sort by year
    const books: OpenLibraryWork[] = data.docs
      .filter((book: OpenLibraryWork) => book.title.toLowerCase().includes("dexter"))
      .sort((a: OpenLibraryWork, b: OpenLibraryWork) => a.first_publish_year - b.first_publish_year)
      .slice(0, 8); // There are 8 main novels in the original series

    return books.map((book) => ({
      id: book.key.split('/').pop() || book.key,
      title: book.title,
      year: book.first_publish_year,
      coverUrl: book.cover_i ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg` : "/placeholder-book.jpg",
      amazonLink: `https://www.amazon.com/s?k=${encodeURIComponent(book.title + ' Jeff Lindsay')}`,
      blogLink: `/blog?tag=${encodeURIComponent(book.title)}`,
      youtubeLink: `https://youtube.com/results?search_query=${encodeURIComponent(book.title + ' review')}`,
      podcastLink: `/podcasts?topic=${encodeURIComponent(book.title)}`,
      synopsis: "A thrilling installment in the life of Dexter Morgan, a forensic blood spatter analyst who leads a secret double life as a vigilante serial killer.", // OpenLibrary search API doesn't readily return detailed synopses without a second call per book
    }));
  } catch (err) {
    console.error(err);
    return [];
  }
}

export default async function NovelsPage() {
  const novels = await getDexterNovels();

  return (
    <div className={`container ${styles.pageContainer}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>The <span className="accent">Dexter</span> Novels</h1>
        <p className={styles.subtitle}>
          Explore the acclaimed series by Jeff Lindsay that started it all.
        </p>
      </div>

      <div className={styles.grid}>
        {novels.map((novel) => (
          <div key={novel.id} className={styles.card}>
            <div className={styles.imageWrapper}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={novel.coverUrl} 
                alt={`Cover of ${novel.title}`} 
                className={styles.coverImage}
              />
            </div>
            
            <div className={styles.cardBody}>
              <h2 className={styles.bookTitle}>{novel.title} <span className={styles.year}>({novel.year})</span></h2>
              <p className={styles.synopsis}>{novel.synopsis}</p>
              
              <div className={styles.links}>
                <a href={novel.amazonLink} target="_blank" rel="noopener noreferrer" className={styles.linkItem}>
                  🛒 Buy on Amazon
                </a>
                <Link href={novel.blogLink} className={styles.linkItem}>
                  📝 Read Blog Posts
                </Link>
                <a href={novel.youtubeLink} target="_blank" rel="noopener noreferrer" className={styles.linkItem}>
                  📺 Watch YouTube Review
                </a>
                <Link href={novel.podcastLink} className={styles.linkItem}>
                  🎙️ Listen to Podcast
                </Link>
              </div>
            </div>
          </div>
        ))}
        {novels.length === 0 && (
          <p className={styles.errorText}>No novels found. Please try again later.</p>
        )}
      </div>
    </div>
  );
}
