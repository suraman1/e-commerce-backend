const mongoose = require("mongoose");

const connectToDB = async () => {
  await mongoose
  .connect("mongodb://localhost:27017/ecommerce")
  .then(() => console.log(`Connnected to db successfully`))
  .catch((e) => {
    console.log(`Error connecting to db ${e}`);
    process.exit(1);
  });
}

module.exports = connectToDB;