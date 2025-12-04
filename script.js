// Сначала определяем все элементы, которые нам нужны
const answer1 = document.getElementById("answer1");
const playMusicBtn = document.getElementById("playMusicBtn");
const popup = document.getElementById("popup");

// Функция воспроизведения музыки
function playMusic() {
  const m = document.getElementById("bgmusic");
  m.volume = 0.7;
  m.play();
  playMusicBtn.style.visibility = "hidden";
}

// Показ всплывающего окна при неправильном ответе
function showPopup() {
  popup.style.display = "block";
  setTimeout(() => popup.style.display = "none", 1500);
}

// Показ конкретного экрана
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// Проверка первого ответа
function check1() {
  const val = answer1.value.trim().toLowerCase();
  if (val === "дянквуля") showScreen("screen2");
  else showPopup();
}

// Генерация кнопок с рандомным порядком
function generateButtons(elementId, rightFn, wrongFn, rightText, wrongText) {
  const container = document.getElementById(elementId);
  container.innerHTML = "";

  let arr = [
    `<button onclick="${rightFn}">${rightText}</button>`,
    `<button onclick="${wrongFn}">${wrongText}</button>`
  ];

  arr.sort(() => Math.random() - 0.5);
  container.innerHTML = arr.join("<br>");
}

// Переходы между экранами
function to3() { showScreen("screen3"); }
function to4() { showScreen("screen4"); }
function to5() { showScreen("screen5"); }
function to6() { showScreen("screen6"); }
function to7() { showScreen("screen7"); }
function to8() { showScreen("screen8"); }
function to9() { showScreen("screen9"); }
function to10() { showScreen("screen10"); }
function final() { showScreen("final"); }

// Неправильный ответ
function wrong() { showPopup(); }

// Когда страница загрузилась
window.onload = () => {
  answer1.focus();

  generateButtons("q2","to3()","wrong()","одаа 67 одаа676767 ммф","нет(или назуй)");
  generateButtons("q3","to4()","wrong()","ухх вапщьета нет..я же всегда твая маленькая кисуленька","МНе67");
  generateButtons("q4","to5()","wrong()","да милая.. люблю (и я тебя сладуль)","не сори я люблю балерино капучиео");
  generateButtons("q5","to6()","wrong()","я хочу убить себя","хачю лесбийсокго секса с тобой любовь моя кириешенька");
  generateButtons("q6","to7()","wrong()","послушныц маленький песик КОРИНЫ ","ХЗ..ясама непонмю");
 
  generateButtons("q7","to8()","wrong()","ох кконечно хочю.","привет о чем вазе тест. ты уже заебала конченные вопросы я че бля подопытная крыса нахуй ПИБОДИ");
  generateButtons("q8","to9()","wrong()","ээ маи сиськи..молочнве..сладкиею..мф..десткиеохх дянквуша","анонас((");
  generateButtons("q9","to10()","wrong()","пидораска","моя кремовпая булачк");
  generateButtons("q10","final()","wrong()","67","карина тв ебанутая нахуй");
};

