const dotenv = require("dotenv");
dotenv.config();

const connectToDB = require("./config/db");

connectToDB();

const app =  require("./app");

const PORT = process.env.PORT || 3500;

app.listen(PORT, () => {
  console.log(`The server is running on port ${PORT}`);
});

app.on("UncaughtException", () => {
  console.log("Some unexpected error occurred");
  console.log("Exiting process...");
  process.exit(1);
});
