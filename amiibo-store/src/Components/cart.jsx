import './cart.module.css';

function Cart({ cart }) {
  const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0).toFixed(2);

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {cart.length > 0 ? (
        <div>
          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              <img src={item.image} alt={item.name} />
              <p>{item.name}</p>
              <p>${item.price}</p>
            </div>
          ))}
          <h3>Total: ${total}</h3>
        </div>
      ) : (
        <p>Your cart is empty!</p>
      )}
    </div>
  );
}

export default Cart;
