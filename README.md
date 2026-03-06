# SHL Assessment Recommendation Engine

An AI-powered web application that recommends the most relevant SHL Individual Test Solutions for any hiring query or job description.

## Features

- 🔍 **Natural language input** — paste a job description or type a role query
- 🤖 **Claude AI powered** — uses Anthropic's Claude API for intelligent matching
- ⚖️ **Balanced recommendations** — mixes test types (technical + behavioral) intelligently
- 📊 **Relevance scores** — each recommendation scored 0-100
- 📚 **Catalog browser** — search and filter all 170+ SHL Individual Test Solutions
- 🧠 **AI reasoning** — explains why each recommendation was made

## Test Types Covered

| Type | Label |
|------|-------|
| A | Ability & Aptitude |
| B | Biodata & Situational Judgement |
| C | Competencies |
| D | Development & 360 |
| E | Assessment Exercises |
| K | Knowledge & Skills |
| P | Personality & Behavior |
| S | Simulations |

## Getting Started

### Prerequisites
- Node.js 14+ installed ([download here](https://nodejs.org))
- A modern web browser

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/shl-recommendation-engine.git

# 2. Navigate into the project folder
cd shl-recommendation-engine

# 3. Install dependencies
npm install

# 4. Start the development server
npm start
```

The app will open at **http://localhost:3000**

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `/build` folder ready for deployment.

## Deployment

You can deploy the built app to any static hosting service:

- **Vercel**: `npx vercel` (free tier available)
- **Netlify**: Drag and drop the `/build` folder at [netlify.com](https://netlify.com)
- **GitHub Pages**: Use the `gh-pages` package

## Project Structure

```
shl-recommendation-engine/
├── public/
│   └── index.html          # HTML entry point
├── src/
│   ├── index.js            # React entry point
│   ├── App.jsx             # Main application component
│   └── catalog.js          # SHL assessment catalog data
├── .gitignore
├── package.json
└── README.md
```

## How It Works

1. User enters a job description or natural language query
2. The app sends the query + full SHL catalog to Claude API
3. Claude analyzes and returns 5–10 ranked, balanced recommendations
4. Results are displayed with relevance scores and reasoning

## Built With

- [React](https://reactjs.org/) — UI framework
- [Claude API](https://www.anthropic.com/) — AI recommendation engine
- [SHL Product Catalog](https://www.shl.com/solutions/products/product-catalog/) — Assessment data source

## License

MIT
