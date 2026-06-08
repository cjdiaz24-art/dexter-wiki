# Deployment Guide

This document provides instructions for deploying the Dexter Fan Site application to a live server.

## Prerequisites

Before deploying, ensure you have:

- Node.js (v16 or higher) installed on your deployment server
- A database (PostgreSQL recommended) for production
- A domain name and DNS configuration
- SSL certificate (recommended for HTTPS)
- Environment variables configured for production

## Deployment Options

### Option 1: Deploy to Vercel (Recommended)

The easiest way to deploy this Next.js application is to Vercel:

1. Push your code to a Git repository (GitHub, GitLab, etc.)
2. Go to [Vercel](https://vercel.com) and sign up or sign in
3. Import your repository
4. Configure environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_BASE_URL`
   - `NEXTAUTH_URL`
   - `NEXTAUTH_SECRET`
   - `DATABASE_URL`
   - `TMDB_API_KEY`
5. Deploy the project

### Option 2: Self-Hosted Deployment

#### 1. Prepare the Server

```bash
# Update system packages
sudo apt update

# Install Node.js (v16 or higher)
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 (process manager)
sudo npm install -g pm2
```

#### 2. Clone and Setup the Application

```bash
# Clone the repository
git clone <your-repository-url>
cd dexter-fan-site

# Install dependencies
npm install

# Build the application
npm run build
```

#### 3. Configure Environment Variables

Create a `.env.production` file in the root directory:

```env
# Database URL (PostgreSQL recommended)
DATABASE_URL="postgresql://user:password@localhost:5432/dexter_fan_site?schema=public"

# NextAuth configuration
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="your-super-secret-nextauth-secret"

# TMDB API Key
TMDB_API_KEY="your-tmdb-api-key"

# Base URL for the application
NEXT_PUBLIC_BASE_URL="https://yourdomain.com"
```

#### 4. Setup Database

If using PostgreSQL:

```bash
# Install PostgreSQL
sudo apt install postgresql postgresql-contrib

# Create database and user
sudo -u postgres psql
CREATE DATABASE dexter_fan_site;
CREATE USER dexter_user WITH PASSWORD 'your-password';
GRANT ALL PRIVILEGES ON DATABASE dexter_fan_site TO dexter_user;
\q
```

#### 5. Run Database Migrations

```bash
# Run Prisma migrations
npx prisma migrate deploy
```

#### 6. Start the Application

```bash
# Start the application with PM2
pm2 start npm --name "dexter-fan-site" -- start

# Save PM2 process list
pm2 save

# Setup PM2 to start on boot
pm2 startup
```

#### 7. Setup Nginx (Optional but Recommended)

Install and configure Nginx as a reverse proxy:

```bash
# Install Nginx
sudo apt install nginx

# Create Nginx configuration
sudo nano /etc/nginx/sites-available/dexter-fan-site
```

Add the following configuration:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable the site:

```bash
sudo ln -s /etc/nginx/sites-available/dexter-fan-site /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 8. Setup SSL Certificate (Let's Encrypt)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Obtain SSL certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

## Environment Variables

The application requires the following environment variables:

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL database connection string | Yes |
| `NEXTAUTH_URL` | Base URL for NextAuth | Yes |
| `NEXTAUTH_SECRET` | Secret for NextAuth | Yes |
| `TMDB_API_KEY` | API key for The Movie Database | Yes |
| `NEXT_PUBLIC_BASE_URL` | Public base URL for the application | Yes |

## Production Build

To create a production build:

```bash
npm run build
```

## Monitoring and Maintenance

### PM2 Monitoring

```bash
# View application status
pm2 status

# View application logs
pm2 logs

# Restart application
pm2 restart dexter-fan-site
```

### Database Maintenance

```bash
# Run database migrations
npx prisma migrate deploy

# Backup database
pg_dump dexter_fan_site > backup_$(date +%F).sql
```

## Troubleshooting

### Common Issues

1. **Database connection errors**: Ensure `DATABASE_URL` is correctly configured and the database is accessible.
2. **Port binding issues**: Make sure port 3000 is not already in use.
3. **Environment variables not loaded**: Verify `.env.production` file exists and has correct permissions.
4. **SSL certificate issues**: Check Nginx configuration and ensure Certbot certificates are properly installed.

### Logs

Check application logs for debugging:

```bash
pm2 logs dexter-fan-site
```

## Security Considerations

1. Keep Node.js and all dependencies updated
2. Use strong secrets for authentication
3. Configure firewall to only allow necessary ports
4. Regularly backup database
5. Monitor application logs for suspicious activity

## Scaling

For high traffic scenarios:

1. Use a load balancer
2. Implement caching strategies
3. Scale database connections
4. Consider using a CDN for static assets