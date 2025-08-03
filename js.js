// Массив цитат
const quotes = [
  '"Кто хочет делать — ищет способ, кто не хочет — ищет причину" (Сократ)',
  '"Если ты чего-то очень хочешь, вся Вселенная будет способствовать тому, чтобы твоё желание сбылось" (П. Коэльо)',
  '"Учись так, как будто тебе предстоит жить вечно, живи так, как будто тебе предстоит умереть завтра!" (Отто фон Бисмарк)'
];

let index = 0; // Индекс текущей цитаты

// Объявляем переменную, получаем ссылку на кнопку
const button = document.querySelector('button');

// Создаем обработчик события нажатия на кнопку
button.addEventListener('click', function() {
  // Удаляем старую цитату, если она была создана
  const existingQuote = document.querySelector('.quote');
  if (existingQuote) {
    existingQuote.remove(); // Убираем предыдущий элемент
  }

  // Создаем новый элемент p
  const newQuoteElement = document.createElement('p');
  
  // Класс применяем сразу
  newQuoteElement.className = 'quote';

  // Устанавливаем текстовую фразу
  newQuoteElement.textContent = quotes[index]; // Показываем очередную цитату
  
  // Вставляем созданный элемент в документ
  document.body.appendChild(newQuoteElement);

  // Переходим к следующей цитате
  index++; // Увеличим индекс
  if (index === quotes.length) { // Если дошли до конца массива...
    index = 0; // Начинаем с начала
  }
});
