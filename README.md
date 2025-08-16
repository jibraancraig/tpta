# TPT Seller App

A comprehensive SaaS application for Teachers Pay Teachers (TPT) sellers to optimize their products with AI-powered SEO tools, keyword tracking, and social content generation.

## Features

- **Product Management**: Import and manage TPT products via CSV or manual entry
- **AI SEO Optimizer**: Generate optimized titles and descriptions with AI
- **Keyword Tracking**: Monitor search rankings for target keywords
- **Social Content Generator**: Create Pinterest pins and social media content
- **Analytics Dashboard**: Track performance and insights
- **Stripe Billing**: Subscription management with usage-based pricing

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes, Supabase (PostgreSQL + Auth)
- **AI**: OpenAI GPT-4 for content generation
- **Queue System**: BullMQ + Upstash Redis for background jobs
- **Payments**: Stripe subscriptions
- **Storage**: Supabase Storage

## Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account
- OpenAI API key
- Stripe account (for billing)
- Upstash Redis account (for queues)

### 1. Clone and Install

```bash
git clone <repository-url>
cd tpt-seller-app
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# OpenAI
OPENAI_API_KEY=your_openai_api_key

# Stripe
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_webhook_secret
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_publishable_key

# Redis (Upstash)
UPSTASH_REDIS_REST_URL=your_redis_url
UPSTASH_REDIS_REST_TOKEN=your_redis_token

# Encryption
ENCRYPTION_KEY=your_32_character_encryption_key
```

### 3. Database Setup

1. Create a new Supabase project
2. Run the SQL from `database.sql` in your Supabase SQL editor
3. Enable Row Level Security (RLS) on all tables
4. Set up authentication providers in Supabase Auth

### 4. Run the Application

```bash
# Development
npm run dev

# Build for production
npm run build
npm start
```

### 5. Start the Worker (Optional)

In a separate terminal, run the background job processor:

```bash
npm run worker
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── dashboard/         # Dashboard routes
│   ├── login/            # Authentication pages
│   └── signup/
├── components/            # Reusable UI components
│   ├── ui/               # Base UI components (shadcn/ui)
│   ├── dashboard/        # Dashboard-specific components
│   ├── products/         # Product management components
│   └── seo/              # SEO optimization components
├── contexts/              # React contexts
├── lib/                   # Utility functions and configurations
└── types/                 # TypeScript type definitions

worker/                    # Background job processor
├── src/
│   ├── queues/           # Queue definitions
│   ├── processors/       # Job processors
│   └── index.ts          # Worker entry point
```

## API Endpoints

### Authentication

- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login
- `POST /api/auth/signout` - User logout

### Products

- `GET /api/products` - List products
- `POST /api/products` - Create product
- `POST /api/products/import` - Bulk import
- `GET /api/products/:id` - Get product details
- `PUT /api/products/:id` - Update product

### SEO

- `POST /api/seo/optimize` - Generate AI optimization
- `POST /api/seo/keywords/suggest` - Get keyword suggestions
- `GET /api/seo/score` - Calculate SEO score

### Rankings

- `GET /api/rankings` - Get ranking data
- `POST /api/rankings/fetch` - Enqueue rank fetch job

### Social

- `POST /api/social/generate` - Generate social content
- `POST /api/social/schedule` - Schedule social posts

## Database Schema

The application uses the following main tables:

- `workspaces` - User workspaces and subscription info
- `products` - TPT product data
- `product_versions` - Version history with SEO scores
- `keywords` - Target keywords for tracking
- `rankings` - Historical ranking data
- `social_posts` - Generated social media content
- `jobs` - Background job queue
- `audit_logs` - Activity tracking

## Development

### Adding New Features

1. Create the database migration if needed
2. Add TypeScript types in `src/types/`
3. Create API endpoints in `src/app/api/`
4. Build UI components in `src/components/`
5. Add pages in `src/app/`

### Testing

```bash
# Run linting
npm run lint

# Type checking
npm run type-check
```

### Deployment

The application can be deployed to:

- **Vercel** (recommended for Next.js)
- **Netlify**
- **Railway**
- **DigitalOcean App Platform**

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:

- Create an issue in the GitHub repository
- Check the documentation in the `/docs` folder
- Review the Supabase and Next.js documentation

## Roadmap

- [ ] TPT API integration for automatic product sync
- [ ] Advanced analytics and reporting
- [ ] Team collaboration features
- [ ] Mobile app
- [ ] Email marketing integration
- [ ] Competitor analysis tools
- [ ] A/B testing for product titles/descriptions
