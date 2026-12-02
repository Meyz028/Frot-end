import React from "react";
import Image from "./Image";

const MIN_WIDTH = 100;
const STEP = 50;

// Варіант 102: n mod 10 + 1 = 3 -> перший клік на 3-му елементі сторінки
// (абзац "Освіта"), далі на наступному (4-й елемент, "Хоббі").
// Колір змінюється за допомогою getElementById() та querySelector().
class Content extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      imageVisible: true,
      imageWidth: 500,
    };
    this.eduToggled = false;
    this.hobbyToggled = false;
  }

  // Завдання 1 (лаб. 4): getElementById
  handleEducationClick = () => {
    const el = document.getElementById("education");
    this.eduToggled = !this.eduToggled;
    el.style.backgroundColor = this.eduToggled ? "#ffd54f" : "";
    el.style.color = this.eduToggled ? "#b71c1c" : "";
  };

  // Завдання 1 (лаб. 4): querySelector
  handleHobbyClick = () => {
    const el = document.querySelector("#hobby");
    this.hobbyToggled = !this.hobbyToggled;
    el.style.backgroundColor = this.hobbyToggled ? "#1e88e5" : "";
    el.style.color = this.hobbyToggled ? "#ffffff" : "";
  };

  // Завдання 2 (лаб. 4): кнопки під зображенням
  addImage = () => this.setState({ imageVisible: true });
  enlargeImage = () =>
    this.setState((s) => ({ imageWidth: s.imageWidth + STEP }));
  reduceImage = () =>
    this.setState((s) => ({ imageWidth: Math.max(MIN_WIDTH, s.imageWidth - STEP) }));
  removeImage = () => this.setState({ imageVisible: false });

  render() {
    return (
      <main>
        <p id="birth">Дата і місце народження: 12 березня 2006 року, м. Львів</p>

        <p id="education" onClick={this.handleEducationClick}>
          Освіта: Львівська гімназія №1; НТУУ «КПІ ім. Ігоря Сікорського», м. Київ
        </p>

        <p id="hobby" onClick={this.handleHobbyClick}>Хоббі:</p>
        <ul>
          <li>Програмування</li>
          <li>Футбол</li>
          <li>Подорожі</li>
        </ul>

        <p>Улюблені фільми:</p>
        <ol>
          <li>«Початок», 2010</li>
          <li>«Інтерстеллар», 2014</li>
          <li>«1+1», 2011</li>
        </ol>

        <p>
          Львів — місто в західній Україні, культурна столиця країни. Його
          історичний центр внесено до списку Світової спадщини ЮНЕСКО: бруковані
          вулиці, площа Ринок з ратушею, затишні кав'ярні та чудова архітектура.
        </p>

        <Image
          src={process.env.PUBLIC_URL + "/images/city.svg"}
          alt="Львів"
          link="https://city-adm.lviv.ua/"
          width={this.state.imageWidth}
          visible={this.state.imageVisible}
        />

        <div className="buttons">
          <button onClick={this.addImage}>Додати</button>
          <button onClick={this.enlargeImage}>Збільшити</button>
          <button onClick={this.reduceImage}>Зменшити</button>
          <button onClick={this.removeImage}>Видалити</button>
        </div>
      </main>
    );
  }
}

export default Content;
