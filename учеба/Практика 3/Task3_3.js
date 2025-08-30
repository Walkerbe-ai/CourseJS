do {
    alert('Игра "Заполни ящики". \nЦель игры заполнить ящики содержимым конфет до заначения 400 едениц. \nКаждый раунд в ящики добавляется случайное количество конфет от 0 до 100. \nВсего 3 раунда. \nВаша задача досыпать концеты.');
  
    let box1 = 0;
    let box2 = 0;
    let box3 = 0;
  
    let tempBox = 0;
    let boxNum = 0;
  
    let loose = false;
  
    for (let i = 1; i <= 3; i++) {
      box1 = box1 + Math.floor(Math.random() * 101);
      box2 = box2 + Math.floor(Math.random() * 101);
      box3 = box3 + Math.floor(Math.random() * 101);
  
      alert(`В ящики добавлена ${i}-я партия конфет \nСодержимое ящиков: \nЯщик 1: ${box1} \nЯщик 2: ${box2} \nЯщик 3: ${box3}`);
  
      while (confirm("Будем досыпать?")) {
        boxNum = prompt("Введите номер ящика");
        if (boxNum == 1) {
          tempBox = Number(prompt("Сколько будем досыпать?"));
          box1 = box1 + tempBox;
        } else if (boxNum == 2) {
          tempBox = Number(prompt("Сколько будем досыпать?"));
          box2 = box2 + tempBox;
        } else if (boxNum == 3) {
          tempBox = Number(prompt("Сколько будем досыпать?"));
          box3 = box3 + tempBox;
        }
      }
  
      alert(`Результат: \nЯщик 1:${box1} \nЯщик 2:${box2} \nЯщик 3:${box3}`);
    }
  
    if (box1 != 400) {
      alert(`Содержимое ящика 1 собранно неверно!`);
      loose = true;
    } else if (box2 != 400) {
      alert(`Содержимое ящика 2 собранно неверно!`);
      loose = true;
    } else if (box3 != 400) {
      alert(`Содержимое ящика 3 собранно неверно!`);
      loose = true;
    }
  
    alert(`Итоговый результат: \nЯщик 1:${box1} \nЯщик 2:${box2} \nЯщик 3:${box3}`);
  
    if (loose == true) alert(`Вы проиграли(`);
    else alert(`Вы победили!`);
  } while (confirm("Еще раз?"));
  