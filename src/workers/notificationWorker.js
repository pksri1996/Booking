const { Worker } = require("bullmq");

new Worker("notificationQueue", async job => {
  job.data.emails.forEach(email => {
    console.log(`📢 Notified ${email} about event update: ${job.data.title}`);
  });
}, {
  connection: { host: "127.0.0.1", port: 6379 }
});
