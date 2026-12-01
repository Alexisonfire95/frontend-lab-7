import { Component } from "react";

class Content extends Component {
  constructor(props) {
    super(props);
    this.state = {
      element7Theme: "",
      element8Theme: "",
    };
  }

  getNextTheme(current, firstTheme, secondTheme) {
    return current === firstTheme ? secondTheme : firstTheme;
  }

  handleElement7Click = () => {
    this.setState((prev) => ({
      element7Theme: this.getNextTheme(prev.element7Theme, "theme-blue", "theme-yellow"),
    }));
  };

  handleElement8Click = () => {
    this.setState((prev) => ({
      element8Theme: this.getNextTheme(prev.element8Theme, "theme-green", "theme-orange"),
    }));
  };

  render() {
    const { element7Theme, element8Theme } = this.state;

    return (
      <>
        <p>
          <b>Дата та місце народження:</b> 11 квітня 1995 року, м. Київ
        </p>
        <p>
          <b>Освіта:</b> Новопетрівська загальноосвітня школа І-ІІІ ступенів №1;
          Київський медичний коледж; НТУУ "КПІ" ім. Ігоря Сікорського, м. Київ
        </p>

        <h3>Мої хобі:</h3>
        <ul>
          <li>Комп'ютерні ігри</li>
          <li
            className={`interactive-item ${element7Theme}`.trim()}
            onClick={this.handleElement7Click}
          >
            Гра на гітарі
          </li>
          <li
            className={`interactive-item ${element8Theme}`.trim()}
            onClick={this.handleElement8Click}
          >
            Музичний звукозапис та зведення (саунд-продакшн)
          </li>
        </ul>

        <h3>Улюблені книги:</h3>
        <ol>
          <li>«Володар перснів» - Дж. Р. Р. Толкін</li>
          <li>«1984» - Джордж Орвелл</li>
          <li>Серія книг «Відьмак» - Анджей Сапковський</li>
          <li>«Дюна» - Френк Герберт</li>
          <li>Серія книг у всесвіті Warhammer від видавництва Black Library</li>
        </ol>

        <h3>Улюблене місто:</h3>
        <p>
          <b>Одеса</b> - одне з найколоритніших міст України та головний морський
          порт на північно-західному узбережжі Чорного моря. Це великий культурний,
          науковий, транспортний і курортний центр півдня, який здавна називають
          «Південною Пальмірою» та «перлиною біля моря».
          <br />
          Історія міста сягає часів давнього поселення Хаджибей, а з кінця XVIII
          століття воно перетворилося на важливий міжнародний порт, де переплелися
          десятки культур і традицій. Саме ця багатонаціональна спадщина сформувала
          неповторну одеську атмосферу, впізнаваний гумор, гостинність і затишні
          дворики старого центру.
          <br />
          Одеса вражає своєю архітектурою та знаковими місцями: від легендарних
          Потьомкінських сходів і тінистого Приморського бульвару до жвавої вулиці
          Дерибасівської та Одеського національного академічного театру опери та
          балету, що входить до переліку найкрасивіших театрів Європи. М'який
          морський клімат, сонячна погода, мальовниче узбережжя, численні музеї та
          галереї роблять кожну поїздку сюди справді незабутньою.
        </p>
      </>
    );
  }
}

export default Content;
