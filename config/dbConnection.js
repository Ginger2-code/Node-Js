const mongoose = require("mongoose");
const dns = require("dns");

const connectionDb = async () => {
  try {
    // MongoDB Atlas uses SRV records. Use public DNS if the local
    // DNS resolver blocks those lookups.
    dns.setServers(["1.1.1.1", "8.8.8.8"]);

    const connect = await mongoose.connect(process.env.CONNECTION_STRING);
    console.log(
      "Database connected: ",
      connect.connection.host,
      connect.connection.name,
    );
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

module.exports = connectionDb;