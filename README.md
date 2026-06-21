# Steel API Example (`steel-example`)

This repository is set up for experimenting with the [Steel API](https://steel.dev/), an AI-first cloud browser API designed for automation agents.

It demonstrates how to create a cloud browser session, connect to it over WebSocket using Playwright, navigate to a page, and release the session.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- A [Steel.dev](https://steel.dev/) account and API key.

## Installation

1. Clone or navigate to the project directory:
   ```bash
   cd C:/Users/ethan/.gemini/antigravity/scratch/steel-example
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Copy `.env.example` to `.env` and fill in your Steel API key.
   ```bash
   cp .env.example .env
   ```
   Open the `.env` file and replace `your_steel_api_key_here` with your actual API key from [Steel Settings](https://steel.dev/).

## Running the Example

Start the development server/script:
```bash
npm run dev
```

This runs the script using `tsx` (TypeScript Execution) which executes the file directly without manual compilation.

### Build and Run for Production

To build the TypeScript files to JavaScript and run:
```bash
npm run build
npm start
```
