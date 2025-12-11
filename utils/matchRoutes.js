function distance(a, b) {
  return Math.sqrt(
    Math.pow(a.lat - b.lat, 2) + Math.pow(a.lng - b.lng, 2)
  );
}

function matchRoutes(allRequests, newReq) {
  return allRequests.filter(r => {
    const startDist = distance(r.startLocation, newReq.startLocation);
    const endDist = distance(r.endLocation, newReq.endLocation);
    const sameTime = r.time === newReq.time;

    // Threshold: 0.05 ≈ nearby (depends on coordinates)
    return startDist < 0.05 && endDist < 0.05 && sameTime;
  });
}

module.exports = matchRoutes;
