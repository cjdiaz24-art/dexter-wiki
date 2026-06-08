# Dexter Fan Site

A fan site dedicated to the TV show Dexter.

## Description

This is a fan site for the TV show Dexter, built with Next.js. The site includes information about the show, novels, and blog content.

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://gitlab.com/your-username/dexter-fan-site.git
```

2. Install dependencies:
```bash
cd dexter-fan-site
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Add your TMDB API key to `.env.local`:
   - Get your free API key from [TMDB Settings/API](https://www.themoviedb.org/settings/api)
   - Replace `place-your-tmdb-api-key-here` with your actual API key in `.env.local`

### Development

To start the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:8090](http://localhost:8090) with your browser to see the result.

### Deployment

This project can be deployed to Vercel or any platform that supports Next.js applications.

**Before deploying:**

1. Copy the `.env.example` file to your deployment environment
2. Rename it to `.env.local` or set the environment variables directly in your deployment platform
3. Add your TMDB API key to the `TMDB_API_KEY` variable

**For Vercel:**
- Go to your project settings
- Add `TMDB_API_KEY` environment variable with your API key value

## Features

- Responsive design
- Blog section
- Show information pages
- Novel information
- Admin panel

## Project Structure

```
.
├── app/                 # Next.js App Router
├── components/          # Reusable components
├── lib/                 # Utility functions and libraries
├── public/              # Static assets
├── src/                 # Source code
├── styles/              # Global styles
└── README.md
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.
=======
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
>>>>>>> d137204 (Initial commit from Create Next App)
