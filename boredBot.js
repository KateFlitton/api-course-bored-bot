// Bored Bot - Fetches random activity suggestions from the Bored API
// Uses: fetch, async/await, JSON parsing

const API_URL = "https://bored-api.appbrewery.com/random";

async function getActivity() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch activity:", error.message);
    return null;
  }
}

async function runBoredBot() {
  console.log("🤖 Bored Bot is thinking...\n");

  const activity = await getActivity();

  if (activity) {
    console.log("Here's something you can do:\n");
    console.log(`  Activity:      ${activity.activity}`);
    console.log(`  Type:          ${activity.type}`);
    console.log(`  Participants:  ${activity.participants}`);
    console.log(`  Price:         ${activity.price}`);
    console.log(`  Accessibility: ${activity.accessibility}`);
    console.log("\nRun me again if you want another suggestion!");
  } else {
    console.log("Sorry, I couldn't find an activity right now. Try again later!");
  }
}

runBoredBot();
