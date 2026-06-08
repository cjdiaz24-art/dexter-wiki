import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getShowDetails, showMapping } from "@/lib/tmdb";
import styles from "./page.module.css";

export async function generateStaticParams() {
  return Object.keys(showMapping).map((slug) => ({ slug }));
}

export default async function ShowPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const show = await getShowDetails(slug);

  if (!show) {
    notFound();
  }

  const posterUrl = show.poster_path 
    ? `https://image.tmdb.org/t/p/w500${show.poster_path}`
    : "https://via.placeholder.com/500x750.png?text=No+Poster";

  const backdropUrl = show.backdrop_path
    ? `https://image.tmdb.org/t/p/original${show.backdrop_path}`
    : null;

  return (
    <div className={styles.showContainer}>
      {/* Hero Section */}
      <div 
        className={styles.hero} 
        style={backdropUrl ? { backgroundImage: `linear-gradient(to top, var(--bg-primary), rgba(15, 23, 42, 0.7)), url(${backdropUrl})` } : {}}
      >
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.posterWrapper}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={posterUrl} alt={`${show.name} Poster`} className={styles.poster} />
          </div>
          <div className={styles.heroInfo}>
            <h1 className={styles.title}>{show.name}</h1>
            <div className={styles.meta}>
              <span className={styles.metaItem}>First Aired: {show.first_air_date}</span>
              <span className={styles.metaItem}>Seasons: {show.number_of_seasons}</span>
            </div>
            <p className={styles.overview}>{show.overview}</p>
            <div className={styles.actionButtons}>
              <a href={`https://www.themoviedb.org/tv/${show.id}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                View on TMDb
              </a>
              <Link href={`/blog?tag=${encodeURIComponent(show.name)}`} className="btn btn-outline">
                Discuss on Blog
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Seasons Section */}
      <div className={`container ${styles.resourcesSection}`}>
        <h2 className={styles.sectionTitle}>Seasons</h2>
        <div className={styles.grid}>
          {show.seasons?.map((season) => (
            <Link href={`/shows/${slug}/season/${season.season_number}`} key={season.id} className={styles.seasonCard}>
              <div className={styles.seasonInfo}>
                <h3 className={styles.seasonTitle}>{season.name}</h3>
                <p className={styles.seasonMeta}>
                  {season.episode_count} Episodes • Aired: {season.air_date || "TBD"}
                </p>
                {season.overview && (
                  <p className={styles.seasonOverview}>
                    {season.overview.length > 100 
                      ? `${season.overview.substring(0, 100)}...` 
                      : season.overview}
                  </p>
                )}
              </div>
            </Link>
          ))}
          {(!show.seasons || show.seasons.length === 0) && (
            <p>No seasons found.</p>
          )}
        </div>
      </div>

      {/* Internal Links/Resources Section */}
      <div className={`container ${styles.resourcesSection}`}>
        <h2 className={styles.sectionTitle}>Content & Resources</h2>
        <div className={styles.grid}>
          <div className={styles.resourceCard}>
            <h3>📺 YouTube Content</h3>
            <p>Watch trailers, breakdowns, and fan theories.</p>
            <a href={`https://youtube.com/results?search_query=${encodeURIComponent(show.name + ' trailer')}`} target="_blank" rel="noopener noreferrer" className={styles.resourceLink}>
              Search YouTube →
            </a>
          </div>
          
          <div className={styles.resourceCard}>
            <h3>🎙️ Podcast Episodes</h3>
            <p>Listen to our exclusive podcast episodes covering {show.name}.</p>
            <Link href={`/podcasts?show=${slug}`} className={styles.resourceLink}>
              Browse Podcasts →
            </Link>
          </div>
          
          <div className={styles.resourceCard}>
            <h3>📝 Community Blog</h3>
            <p>Read what other fans are saying about the episodes.</p>
            <Link href={`/blog?tag=${encodeURIComponent(show.name)}`} className={styles.resourceLink}>
              View Blog Posts →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
