describe("Функция обновления числа", function(){
    it("Ложный ввод",function(){
        assert.notEqual(UpdateOperand("0",false,"Проверка числа"),10);
    });
    it("Ложный ввод2",function(){
        assert.notEqual(UpdateOperand("0",false,100500),0);
    });
    it("Позитивный ввод",function(){
        assert.equal(UpdateOperand("0",false,10),"10");
    });
    it("Позитивный ввод2",function(){
        assert.equal(UpdateOperand("0",false,10),10);
    });
    it("Позитивный ввод3",function(){
        assert.equal(UpdateOperand("0",false,-1),"-1");
    });
    it("Негативный ввод",function(){
        assert.equal(UpdateOperand("0",false,"десять"),"десять");
    });
    it("Негативный ввод2",function(){
        assert.equal(UpdateOperand("0",false,"минус один"),"минус один");
    });
    it("Негативный ввод3",function(){
        assert.equal(UpdateOperand("0",false,"одиннадцать"),"одиннадцать");
    });
});
describe("Функция установки оператора", function(){
    it("Ложный ввод",function(){
        assert.equal(SetOperator("","Минус"),"-");
    });
    it("Позитивный ввод",function(){
        assert.equal(SetOperator("","+"),"+");
    });
    it("Позитивный ввод2",function(){
        assert.equal(SetOperator("","-"),"-");
    });
    it("Позитивный ввод3",function(){
        assert.equal(SetOperator("","*"),"*");
    });
    it("Позитивный ввод4",function(){
        assert.equal(SetOperator("","/"),"/");
    });
    it("Негативный ввод",function(){
        assert.equal(SetOperator("","Плюс"),"+");
    });
    it("Негативный ввод2",function(){
        assert.equal(SetOperator("","Плюс"),"Плюс");
    });
    it("Негативный ввод3",function(){
        assert.equal(SetOperator("","+"),"Плюс");
    });
});
describe("Функция сброса значений", function(){
    it("Ложный ввод",function(){
        operand1 = "1";
        operand2 = "1";
        operator = "+";
        dot = true;
        assert.equal(Reset("Минус"), true);
        assert.equal(operand1, "a");
        assert.equal(operand2, "b");
        assert.equal(operator, "c");
        assert.equal(dot, "d");
    });
    it("Позитивный ввод",function(){
        operand1 = "1";
        operand2 = "1";
        operator = "+";
        dot = true;
        assert.equal(Reset(true), true);
        assert.equal(operand1, "0");
        assert.equal(operand2, "");
        assert.equal(operator, "");
        assert.equal(dot, false);
    });
    it("Позитивный ввод2",function(){
        operand1 = "1";
        operand2 = "1";
        operator = "+";
        dot = true;
        assert.equal(Reset(false), true);
        assert.equal(operand1, "0");
        assert.equal(operand2, "");
        assert.equal(operator, "");
        assert.equal(dot, false);
    });
    it("Негативный ввод",function(){
        operand1 = "1";
        operand2 = "1";
        operator = "+";
        dot = true;
        assert.equal(Reset("Правда"), true);
        assert.equal(operand1, "0");
        assert.equal(operand2, "");
        assert.equal(operator, "");
        assert.equal(dot, false);
    });
    it("Позитивный ввод2",function(){
        operand1 = "1";
        operand2 = "1";
        operator = "+";
        dot = true;
        assert.equal(Reset("Ложь"), true);
        assert.equal(operand1, "0");
        assert.equal(operand2, "");
        assert.equal(operator, "");
        assert.equal(dot, false);
    });
});
describe("Функция получения результата", function(){
    it("Ложный ввод",function(){
        assert.equal(Result("0"), 10);
    });
    it("Ложный ввод2",function(){
        assert.equal(Result(60), 10);
    });
    it("Позитивный ввод",function(){
        assert.equal(Result(5,2,"+"), 7);
    });
    it("Позитивный ввод2",function(){
        assert.equal(Result(5,2,"-"), 3);
    });
    it("Позитивный ввод3",function(){
        assert.equal(Result(5,2,"*"), 10);
    });
    it("Негативный ввод",function(){
        assert.equal(Result(5,2,"/"), 2.5);
    });
    it("Негативный ввод2",function(){
        assert.equal(Result("Пять","Два","Плюс"), 7);
    });
    it("Позитивный ввод4",function(){
        assert.equal(Result("Five", "Two", "Plus"), 7);
    });
});

