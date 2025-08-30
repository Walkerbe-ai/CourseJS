function Shop(name, count) {
    this.name = name;
    this.count = count;
    this.info = function(){
        alert(`Название: ${this.name}\nКоличество рабочих: ${this.count}`);
    }
}

const shop = new Shop("Магазин одежды", 10);
shop.info();