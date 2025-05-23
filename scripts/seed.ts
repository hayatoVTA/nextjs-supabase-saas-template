/**
 * Database Seed Script
 *
 * This script seeds the database with initial data.
 * Run with: pnpm seed
 */

async function seed() {
  console.log("🌱 Starting database seed...");

  // Add your seed logic here
  // Example:
  // const db = drizzle(client);
  // await db.insert(users).values([...]);

  console.log("✅ Database seeded successfully!");
}

seed().catch((error) => {
  console.error("❌ Seed failed:", error);
  process.exit(1);
});

