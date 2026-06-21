import { chromium } from 'playwright';
import Steel from 'steel-sdk';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

const client = new Steel({
  steelAPIKey: process.env.STEEL_API_KEY,
});

async function main() {
  const apiKey = process.env.STEEL_API_KEY;
  if (!apiKey) {
    console.error('Error: STEEL_API_KEY environment variable is not set.');
    console.error('Please create a .env file and set your STEEL_API_KEY.');
    process.exit(1);
  }

  console.log('Creating a new Steel browser session...');
  // 1. Create a Steel session
  const session = await client.sessions.create();
  console.log(`Session created successfully!`);
  console.log(`Session ID: ${session.id}`);
  console.log(`Watch live session at: ${session.sessionViewerUrl}`);

  try {
    console.log('Connecting Playwright to the session via WebSocket...');
    // 2. Connect Playwright to the session's WebSocket URL
    const browser = await chromium.connectOverCDP(
      `${session.websocketUrl}?apiKey=${apiKey}`
    );

    // 3. Steel sessions come with a page pre-opened
    const context = browser.contexts()[0];
    const page = context.pages()[0] || (await context.newPage());

    console.log('Navigating to Hacker News...');
    // 4. Perform automation tasks
    await page.goto('https://news.ycombinator.com');
    
    console.log('Extracting page title...');
    const title = await page.title();
    console.log(`Successfully retrieved page title: "${title}"`);

    // Close the local browser connection
    console.log('Closing local browser connection...');
    await browser.close();
  } catch (error) {
    console.error('An error occurred during session execution:', error);
  } finally {
    // 5. Always release the session to stop billing and clean up resources
    console.log('Releasing Steel browser session...');
    await client.sessions.release(session.id);
    console.log('Session released.');
  }
}

main().catch(console.error);
