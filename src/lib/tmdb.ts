// Map slug to TMDB ID
export const showMapping: Record<string, string> = {
  "dexter": "1405",
  "new-blood": "131927",
  "resurrection": "259909",
  "original-sin": "219937"
};

export interface TMDBSeason {
  air_date: string | null;
  episode_count: number;
  id: number;
  name: string;
  overview: string;
  poster_path: string | null;
  season_number: number;
}

export interface ShowDetails {
  id: number;
  name: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  first_air_date: string;
  number_of_seasons: number;
  seasons: TMDBSeason[];
}

export interface TMDBEpisode {
  air_date: string | null;
  episode_number: number;
  id: number;
  name: string;
  overview: string;
  still_path: string | null;
  vote_average: number;
}

export interface SeasonDetails {
  _id: string;
  air_date: string;
  episodes: TMDBEpisode[];
  name: string;
  overview: string;
  id: number;
  poster_path: string | null;
  season_number: number;
}

export async function getShowDetails(slug: string): Promise<ShowDetails | null> {
  const id = showMapping[slug];
  if (!id) return null;

  const apiKey = process.env.TMDB_API_KEY;
  // If no API key or placeholder is used, return mock data
  if (!apiKey || apiKey === "place-your-tmdb-api-key-here") {
    return {
      id: parseInt(id),
      name: slug.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' '),
      overview: "When you add your TMDB API key to the .env file, this overview will be populated directly from TMDB! For now, this is placeholder text for the plot of this thrilling installment in the Dexter universe.",
      poster_path: null,
      backdrop_path: null,
      first_air_date: "TBD",
      number_of_seasons: 2,
      seasons: [
        { air_date: "TBD", episode_count: 10, id: 1, name: "Season 1", overview: "The thrilling origin of the beloved serial killer.", poster_path: null, season_number: 1 },
        { air_date: "TBD", episode_count: 12, id: 2, name: "Season 2", overview: "The heat turns up as Miami Metro starts closing in.", poster_path: null, season_number: 2 }
      ]
    };
  }

  try {
    const res = await fetch(`https://api.themoviedb.org/3/tv/${id}?api_key=${apiKey}&language=en-US`);
    if (!res.ok) throw new Error("Failed to fetch TMDB data");
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
}

export async function getSeasonDetails(slug: string, seasonNumber: number): Promise<SeasonDetails | null> {
  const id = showMapping[slug];
  if (!id) return null;

  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey || apiKey === "place-your-tmdb-api-key-here") {
    // Return dummy episodes
    const dummyEpisodes = Array.from({ length: 12 }).map((_, i) => ({
       air_date: "TBD",
       episode_number: i + 1,
       id: i * 100,
       name: `Episode ${i + 1}`,
       overview: `This is a mock overview for Episode ${i + 1}. Once you import an active TMDB API key, this card will display the real episodic synopsis.`,
       still_path: null,
       vote_average: 8.5
    }));

    return {
      _id: "mock_id",
      air_date: "TBD",
      episodes: dummyEpisodes,
      name: `Season ${seasonNumber}`,
      overview: `A mock overview for Season ${seasonNumber}.`,
      id: seasonNumber,
      poster_path: null,
      season_number: seasonNumber
    };
  }

  try {
    const res = await fetch(`https://api.themoviedb.org/3/tv/${id}/season/${seasonNumber}?api_key=${apiKey}&language=en-US`);
    if (!res.ok) throw new Error("Failed to fetch TMDB season data");
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
}
