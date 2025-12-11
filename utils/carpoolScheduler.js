const CarpoolRequest = require("../models/CarpoolRequest");

module.exports = async function runCarpoolScheduler() {
  const requests = await CarpoolRequest.find({ status: "pending" });

  // Compare each request with others
  for (let i = 0; i < requests.length; i++) {
    for (let j = i + 1; j < requests.length; j++) {
      let A = requests[i];
      let B = requests[j];

      // Condition 1: Start points must be similar
      if (A.start !== B.start) continue;

      // Condition 2: End points must be similar
      if (A.end !== B.end) continue;

      // Condition 3: Time must be within 20 minutes
      if (Math.abs(parseInt(A.time) - parseInt(B.time)) > 20) continue;

      // MATCH THEM
      A.matchedWith = B.userId;
      B.matchedWith = A.userId;

      A.status = "matched";
      B.status = "matched";

      await A.save();
      await B.save();

      console.log(`Matched ${A.name} with ${B.name}`);
    }
  }
};
