const sortByTime = (flightList) => {
  return flightList.sort((a, b) => {
    const aDays = a[3] || 0; 
    const bDays = b[3] || 0;

    const aTime = a[1] * 60 + a[2] + aDays * 24 * 60; 
    const bTime = b[1] * 60 + b[2] + bDays * 24 * 60;

    return aTime - bTime;
  });
};
departure = sortByTime(departure);
arrival = sortByTime(arrival);


console.log("\nОтсортированные маршруты отправления:");
for(let i = 0; i < departure.length; i++) {
  info(departure[i]);}

console.log("\nОтсортированные маршруты прибытия:");
for (let i = 0; i < arrival.length; i++) {
  infoArrival(arrival[i]);
}