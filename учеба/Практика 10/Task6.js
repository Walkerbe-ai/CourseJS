function createLostItemsList() {
  const lostItemsByDate = new Map();
  let itemCount = 0;

  function addLostItem(date, item) {
    if (!lostItemsByDate.has(date)) {
      lostItemsByDate.set(date, []);
    }
    lostItemsByDate.get(date).push(item);
    itemCount++;
  }

  function displayLostItemsList() {
    if (itemCount === 0) {
      alert("Находок нет.");
    } else {
      alert("Список находок:");
      for (const [date, items] of lostItemsByDate) {
          alert(`Дата: ${date}, Предметы: ${items.join(", ")}`);
      }
      alert(`Всего находок: ${itemCount}`);
    }
  }

  function searchItem(item) {
    for (const [date, items] of lostItemsByDate) {
      if (items.includes(item)) {
          alert(`Предмет '${item}' найден в списке находок за дату ${date}.`);
        return;
      }
    }
    alert(`Предмет '${item}' не найден в списке находок.`);
  }

  return { addLostItem, displayLostItemsList, searchItem };
}
const lostItemsBureau = createLostItemsList();
lostItemsBureau.addLostItem("2023-11-01", "Ключи");
lostItemsBureau.addLostItem("2023-11-02", "Зонт");
lostItemsBureau.addLostItem("2023-11-05", "Очки");
lostItemsBureau.addLostItem("2023-11-10", "Кошелек");
lostItemsBureau.displayLostItemsList();
lostItemsBureau.searchItem("Очки");
lostItemsBureau.searchItem("Книга");