import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSeasonDetails } from "@/lib/tmdb";
import styles from "./page.module.css";

export default async function SeasonPage({ params }: { params: Promise<{ slug: string, seasonNumber: string }> }) {
  const { slug, seasonNumber } = await params;
  const num = parseInt(seasonNumber);

  if (isNaN(num)) {
    notFound();
  }

  const season = await getSeasonDetails(slug, num);

  if (!season) {
    notFound();
  }

  // Format the title derived from slug just for the back button
  const formattedSlugTitle = slug.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ');

  return (
    <div className={`container ${styles.seasonContainer}`}>
      <div className={styles.backNav}>
        <Link href={`/shows/${slug}`} className={styles.backLink}>
          ← Back to {formattedSlugTitle}
        </Link>
      </div>

      <div className={styles.header}>
        <h1 className={styles.title}>{season.name}</h1>
        <p className={styles.subtitle}>
          {season.episodes.length} Episodes • Premiered: {season.air_date || "TBD"}
        </p>
        {season.overview && (
          <p className={styles.overview}>{season.overview}</p>
        )}
      </div>

      <div className={styles.episodeList}>
        {season.episodes.map((episode) => {
          const stillUrl = episode.still_path 
            ? `https://image.tmdb.org/t/p/w500${episode.still_path}`
            : "https://via.placeholder.com/500x281.png?text=No+Image+Available";

          return (
            <div key={episode.id} className={styles.episodeCard}>
              <div className={styles.imageWrapper}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={stillUrl} alt={`Episode ${episode.episode_number}`} className={styles.stillImage} />
                <div className={styles.episodeBadge}>
                  E{episode.episode_number.toString().padStart(2, '0')}
                </div>
              </div>
              <div className={styles.episodeDetails}>
                <div className={styles.episodeHeader}>
                  <h3 className={styles.episodeTitle}>{episode.name}</h3>
                  <span className={styles.episodeRating}>⭐ {episode.vote_average?.toFixed(1) || 'NR'}</span>
                </div>
                <div className={styles.episodeMeta}>
                  Aired: {episode.air_date || 'TBD'}
                </div>
                <p className={styles.episodeOverview}>
                  {episode.overview || "No overview available for this episode."}
                </p>
                <div className={styles.episodeActions}>
                  <Link href={`/blog?tag=${encodeURIComponent(episode.name)}`} className="btn btn-outline">
                    Discuss Episode
                  </Link>
                </div>
              </div>
            </div>
          );
        })}

        {season.episodes.length === 0 && (
          <div className={styles.emptyState}>
            <p>No episodes found for this season.</p>
          </div>
        )}
      </div>
    </div>
  );
}
