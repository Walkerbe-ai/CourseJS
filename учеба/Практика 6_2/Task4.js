var questions = [
    'Вечером солнце превращается в луну',
    'Апельсины растут на елках',
    'Крокодил может лазать по деревьям',
    'Ласточки могут вить гнезда на скалах',
    'Ананасы растут на пальмах'
];
var answers = [
    false,
    false,
    false,
    true,
    false
];
    
var points = 0;

for (var i = 0; i < questions.length; i++)
{
    if(answers[i] == confirm(questions[i]))
    {
        alert(`Верно!`);
        points++;
    }
    else
    {
        alert(`Ошибся!`);
    }
}
alert(`Вы ответили верно на ${points} вопросов`);