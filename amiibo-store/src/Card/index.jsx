import styles from './card.module.css';

function capitalize(string) {
  return string[0].toUpperCase() + string.slice(1);
}

function Card({ amiibo, addToCart }) {
  return (
    <div className={styles.card}>
      <img className={styles.image} src={amiibo.image} alt={amiibo.name} />
      <div className={styles.details}>
        <p className={styles.name}>{capitalize(amiibo.name)}</p>
        {amiibo.amiiboSeries && (
          <p className={styles.series}>{amiibo.amiiboSeries.toUpperCase()}</p>
        )}
        <p className={styles.price}>${amiibo.price}</p>
        <button className={styles.addToCart} onClick={() => addToCart(amiibo)}>
          🛒 Add to Cart
        </button>
      </div>
    </div>
  );
}

export default Card;
