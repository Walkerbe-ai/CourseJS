function makeRoutesUnique(schedule) {
  const seenRoutes = new Set();

  for (let i = 0; i < schedule.length; i++) {
    let routeNumber = schedule[i][0];

    while (seenRoutes.has(routeNumber)) {
      routeNumber++;
      schedule[i][0] = routeNumber;
    }

    seenRoutes.add(routeNumber);
  }

  return schedule;
}

departure = makeRoutesUnique(departure);
console.log("\nУникальные номера маршрутов:");
for(let i = 0; i < departure.length; i++) {
  info(departure[i]);
}
