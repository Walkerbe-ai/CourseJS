House.prototype.countpeople = function(){
    const countpeople = this.levels * this.entrys * this.flat * 4;
    alert(`Количество жильцов дома: ${countpeople}`);
    return countpeople;
}

Shop.prototype.countduty = function(){
    const countduty = Math.round(this.emploeers / 20); 
    if(countduty > 2){alert(`${this.name}. Количество смен: ${countduty}`);}
    else{alert(`${this.name}. Количество смен: 2`);}}
    
School.prototype.countclass = function(){
    const countclass = Math.ceil(this.students / 25); 
    alert(`${this.name}. Количество учебных классов: ${countclass}`);}    

home.countpeople();
shop.countduty();
school.countclass();