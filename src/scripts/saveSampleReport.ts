import mongoose from "mongoose";

// Use the same Report schema as your app
const reportSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  topic: { type: String, required: true },
  clarifications: { type: [String], default: [] },
  report: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const Report = mongoose.models.Report || mongoose.model("Report", reportSchema);

async function main() {
  const MONGODB_URI = process.env.MONGODB_URI;
  if (!MONGODB_URI) throw new Error("No MONGODB_URI in env");

  await mongoose.connect(MONGODB_URI);

  // Sample data
  const sampleReport = {
    userId: "test-user-123",
    topic: "Sample Topic",
    clarifications: ["Clarification 1", "Clarification 2"],
    report: "This is a sample report for testing database insertion.",
    createdAt: new Date(),
  };

  const doc = await Report.create(sampleReport);
  console.log("Sample report saved:", doc);

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});