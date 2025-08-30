# Funding Finder MVP

A Next.js application that helps startups find the perfect funding match based on industry, stage, and funding needs.

## Features

- **Smart Matching Algorithm**: Finds funding programs based on industry, stage, and funding amount
- **Clean UI**: Modern Tailwind CSS interface with responsive design
- **Real-time Results**: Top 3 matching programs with detailed explanations
- **Type Safety**: Full TypeScript implementation with strict typing

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript
- **Testing**: Vitest
- **Validation**: Zod (planned)

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd funding-finder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Development

### Available Scripts

```bash
# Start development server with Turbopack
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Lint code
npm run lint
```

### Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/match/         # API endpoint for matching
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── finder-form.tsx    # Main search form
│   └── result-card.tsx    # Funding program cards
├── data/                  # Static data
│   └── programs.json      # Mock funding programs
├── lib/                   # Utility functions
│   ├── match.ts           # Matching algorithm
│   ├── types.ts           # TypeScript types
│   └── match.test.ts      # Unit tests
```

### Key Components

- **`FinderForm`**: Search form with industry, stage, and funding inputs
- **`ResultCard`**: Displays funding program details with match reasons
- **`matchPrograms`**: Core algorithm that scores and ranks programs

## Testing

The project includes comprehensive unit tests for the matching algorithm:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch
```

### Test Coverage

- ✅ Exact industry + stage + funding matches
- ✅ Partial matches and scoring
- ✅ Tie-breaking by funding proximity
- ✅ Top 3 results with detailed reasons
- ✅ Edge cases and error handling

## Deployment

### Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

3. **Deploy**
   - Vercel will automatically deploy on every push to main
   - Preview deployments for pull requests

### Environment Variables

No environment variables required for MVP. All data is static.

## API Endpoints

### POST `/api/match`

Matches funding programs based on search criteria.

**Request Body:**
```json
{
  "industry": "Technology",
  "stage": "Seed", 
  "fundingNeed": 500000
}
```

**Response:**
```json
{
  "results": [
    {
      "program": { /* funding program data */ },
      "score": 7,
      "reasons": ["Exact industry match: Technology", ...]
    }
  ]
}
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
