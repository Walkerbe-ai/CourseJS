let player = {
    name: 'Name',
    lose: false}
    
    let controllergame = {
    countchip:0,
    setchip: function(){
        let num = 0;
        do{
            num = parseInt(prompt('Задайте кол-во фишек. Минимум 10 шт.'));
        }
        while(num < 10)
        controllergame.countchip = num;
        alert(`Количество фишек: ${controllergame.countchip}`);
    },
    takechip: function(){
        let num;
        do{
            num = parseInt(prompt('Введите кол-во от 1 до 3.'));
        }   
        while(num<=0 || num > 3)
        controllergame.countchip -= num;}
    }
    
    let player1 = structuredClone(player);
    let player2 = structuredClone(player);
    
    function resetPlayer(player){
        player.name = 'Empty';
        player.lose = false;
    }
    function endGame(player){
        if(controllergame.countchip <=0){
            player.lose = true;
            if(player1.lose)alert(`${player1.name} забрал(а) последнюю фишку. Игра окончена, ${player2.name} победил(а)`);
            else alert(`${player2.name} забрал(а) последнюю фишку. Игра окончена, ${player1.name} победил(а)`);
        }
    }
    function step(player){
        alert(`Ходит ${player.name}\nВ пачке - ${controllergame.countchip} шт. фишек.`);
        controllergame.takechip();
        endGame(player);}
    do{
        resetPlayer(player1);resetPlayer(player2);
        player1.name = prompt('Введите имя игрока 1');
        player2.name = prompt('Введите имя игрока 2');
        alert("Игра начинается");
        controllergame.setchip();
        while(!player1.lose && !player2.lose){
            step(player1);
            step(player2);
        }
    }
    while(confirm("Сыграть еще?"));
    