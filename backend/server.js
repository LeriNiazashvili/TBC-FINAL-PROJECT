require("dotenv").config();

const app = require("./src/app");
const connectDB = require("./src/config/db");
const { checkEnv } = require("./src/config/env");

const PORT = process.env.PORT || 5000;

async function start() {
  checkEnv();
  await connectDB();
  app.listen(PORT, () => {
    console.log(`სერვერი ჩაირთო პორტზე ${PORT}`);
  });
}

start().catch((err) => {
  console.error("სერვერის ჩართვა ვერ მოხერხდა:", err.message);
  process.exit(1);
});
