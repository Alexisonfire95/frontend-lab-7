import Header from "./components/Header";
import Content from "./components/Content";
import Image from "./components/Image";
import GoodsCard from "./components/GoodsCard";
import { goods } from "./data/goods";

function App() {
  return (
    <main className="app">
      <section className="bio-section">
        <Header />
        <Content />
        <Image />
      </section>

      <section className="gallery-section">
        <h2>Галерея товарів: студійне та гітарне обладнання</h2>
        <div className="goods-grid">
          {goods.map((item) => (
            <GoodsCard
              key={item.id}
              name={item.name}
              price={item.price}
              image={item.image}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
