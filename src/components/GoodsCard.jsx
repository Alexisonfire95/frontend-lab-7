function GoodsCard({ image, name, price }) {
  return (
    <article className="goods-card">
      <div className="goods-card__media">
        <img src={image} alt={name} loading="lazy" />
      </div>
      <h3 className="goods-card__title">{name}</h3>
      <p className="goods-card__price">{price.toLocaleString("uk-UA")} грн</p>
    </article>
  );
}

export default GoodsCard;
