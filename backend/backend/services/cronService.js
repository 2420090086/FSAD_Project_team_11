const cron = require("node-cron");

cron.schedule("0 9 * * *", () => {
  console.log("Daily reminder");
});

cron.schedule("0 18 * * 0", () => {
  console.log("Weekly report");
});