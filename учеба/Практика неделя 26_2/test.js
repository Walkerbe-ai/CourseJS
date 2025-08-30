describe("Функция обновления числа", function(){
    it("Ложный ввод",function(){
        assert.notEqual(Update("Произвольная строка","Недопустимое значение"),["Сбой программы", "Выполнен успешно"]);
    });
    it("Ложный ввод2",function(){
        assert.notEqual(Update("0",false,100500),0);
    });
    it("Позитивный ввод",function(){
        assert.equal(Update("0",false,10),"10");
    });
    it("Позитивный ввод2",function(){
        assert.equal(Update("0",false,10),10);
    });
    it("Негативный ввод",function(){
        assert.equal(Update("0",false,"десять"),"десять");
    });
    it("Негативный ввод2",function(){
        assert.equal(Update("0",false,"минус один"),"минус один");
    });
});


