import dotenv from "dotenv";
dotenv.config();

import connectDB from "../config/db.js";
import Lead from "../models/Lead.js";

await connectDB();

const stages = ["new", "in-progress", "converted", "lost"];

const leads = Array.from({ length: 1000 }).map((_, i) => ({
  name: `Lead ${i}`,
  email: `lead${i}@mail.com`,
  phone: `90000${1000 + i}`,
  stage: stages[Math.floor(Math.random() * stages.length)]
}));

await Lead.deleteMany();
await Lead.insertMany(leads);

console.log("Seeded");
process.exit();
