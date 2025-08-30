function School(name, student)
{
    this.name = name;
    this.students = Number(student);
      
    this.info = function()
    {
        alert(`
        Название школы: ${this.name}
        Количество учеников: ${this.students}
        `);
    };
}
const shop = new School("Школа №10", 10)
shop.info()