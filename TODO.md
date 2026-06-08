# DexterFanSite - To-Do List

Use this file to track remaining features, bug fixes, and general tasks for the development of your website. 

### 🔑 Environment & Secrets
- [ x] **Generate NEXTAUTH_SECRET**: Run `openssl rand -base64 32` in your terminal and paste it into the `.env` file for secure sessions.
- [ x] **Generate TMDB API Key**: Register at [themoviedb.org](https://www.themoviedb.org/documentation/api) and paste your key into `.env` to unlock real TV show and episodic data.

### 👤 Authentication & Users
- [ ] **Registration Page (`/register`)**: Create a signup form that creates a new user inside the Prisma SQLite database. (Currently, the app redirects heavily relying on NextAuth credentials).
- [ ] **User Profile Component**: Allow logged-in users to update their user name or bio.

### 📝 Blog & Community
- [ ] **Post Validation**: Add form validation to the `/blog/new` route to ensure empty posts can't be published.
- [ ] **Comments System**: The Prisma schema supports comments. Create a UI below the individual Blog Post pages to allow users to write and display comments.
- [ ] **Blog Post View (`/blog/[id]/page.tsx`)**: Build the detailed viewing page for individual blog posts when clicking on a card.

### ⚙️ Admin Dashboard
- [ ] **Link Management**: Formally implement the logic for administrators to update external redirect strings.
- [ ] **Blog Moderation**: Hook up the "Edit" and "Delete" buttons on the `/admin` dashboard to execute Prisma mutations.

### 📺 External Content
- [ ] **Podcast Integration**: Replace placeholder podcast links (`/podcasts?topic=...`) with a dedicated Podcast page routing to your actual Spotify/Apple streams once they are created.
- [ ] **YouTube Embedded Trailers**: Expand the Shows detail component to embed the TMDB video iframe directly onto the page if a trailer exists.
- [ ] **YouTube Review Link**: Expand the Shows detail component to embed the YouTube Recap Videos.

---
*Tip: You can mark items as complete by placing an `x` inside the brackets like this: `[x]`*
