import mongoose from "mongoose";
mongoose.set("strictQuery", true);

async function main() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/farmingdata", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ DB Connected!");
  } catch (err) {
    console.error("❌ DB Connection Error:", err);
  }
}

main();

export default mongoose;
