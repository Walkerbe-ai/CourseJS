function House(number, levels, entrys, flat) {
    this.number = number
    this.levels = levels
    this.entrys = entrys
    this.flat = flat
    
    this.info = function(){
        
        const totalFlat = this.levels * this.entrys * this.flat
        alert(`номер дома: ${this.number}  \nколличество этажей: ${this.levels} \nколличесто подъездов: ${this.entrys}  \nколличество квартир на этаже: ${this.flat}
        \nколличество квартир: ${totalFlat}`)
    }
}