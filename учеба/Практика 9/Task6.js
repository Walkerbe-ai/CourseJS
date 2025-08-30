function House(numberhouse) {
    this.numberhouse = numberhouse;
    this.numberfloors = getRandomNumber(1, 10);
    this.numberentrances = getRandomNumber(1, 10);
    this.numberapartmentfloor = getRandomNumber(1, 10);
    this.numberapartments = this.numberfloors * this.numberentrances * this.numberapartmentfloor;
    this.numberresidents = this.numberapartments * this.numberapartmentfloor;
  
    this.info = function () {
      alert(`Номер дома: ${this.numberhouse}\nКоличество этажей: ${this.numberfloors}\nКоличество подъездов: ${this.numberentrances}\nКоличество квартир на этаже: ${this.numberapartmentfloor}\nКоличество квартир: ${this.numberapartments}`);
      alert(`Количество жильцов дома равно: ${this.numberresidents}`);
    };
  }
  function Shop(shopName) {
    this.shopName = shopName;
    this.numberworkers = Math.floor(getRandomNumber(5, 10) / 100 * totalResidents);
  
    this.info = function () {
      alert(`Название магазина: ${this.shopName}\nКоличество работников: ${this.numberworkers}`);
    };
  }
  function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function generateHouses(numberOfHouses) {
    const houses = [];
    for (let i = 0; i < numberOfHouses; i++) {
      const house = new House(i);
      house.info();
      houses.push(house);
    }
    return houses;
  }
  function generateShops(numberOfShops) {
    const shops = [];
    for (let i = 0; i < numberOfShops; i++) {
      const shop = new Shop("Магазин " + i);
      shop.info();
      shops.push(shop);
    }
    return shops;
  }
  function countTotalResidents(houses) {
    let totalResidents = 0;
    for (const house of houses) {
      totalResidents += house.numberresidents;
    }
    return totalResidents;
  }
  function countTotalWorkers(shops) {
    let totalWorkers = 0;
    for (const shop of shops) {
      totalWorkers += shop.numberworkers;
    }
    return totalWorkers;
  }
  const numberOfHouses = getRandomNumber(3, 10);
  const houseList = generateHouses(numberOfHouses);
  const totalResidents = countTotalResidents(houseList);
  alert(`Общее количество жителей на районе: ${totalResidents}`);
  const shopList = generateShops(numberOfHouses / 2);
  const totalShopWorkers = countTotalWorkers(shopList);
  const remainingResidents = totalResidents - totalShopWorkers;
  alert(`Количество работников магазинов: ${totalShopWorkers}\nОстальные жители района: ${remainingResidents}`);