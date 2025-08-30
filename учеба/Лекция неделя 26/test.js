describe("Функция сложения", function(){
    it("2+2=4",function(){
        assert.equal(Summ(2,2),4);
    });
    it("5+5=25",function(){
        assert.equal(Summ(5,5),25);
    });
    it("1+1=2",function(){
        assert.equal(Summ("одын","один"),2);
    });
    it("1+1=2",function(){
        assert.equal(Summ(Number("1"),Number("1")),2);
    });
});
