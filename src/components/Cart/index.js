// Cart.js
import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect, Link} from 'react-router-dom'
import Header from '../Header'
import Footer from '../Footer'
import './index.css'

class Cart extends Component {
  state = {
    cartData: [],
    isOrderPlaced: false,
  }

  componentDidMount() {
    this.getCartData()
  }

  getCartData = () => {
    const localCart = localStorage.getItem('cartData')
    const parsedCart = JSON.parse(localCart)
    const {cartData} = this.state
    if (JSON.stringify(cartData) !== JSON.stringify(parsedCart)) {
      this.setState({cartData: parsedCart})
    }
  }

  updateCart = updatedCart => {
    localStorage.setItem('cartData', JSON.stringify(updatedCart))
    this.setState({cartData: updatedCart})
  }

  incrementItem = id => {
    const {cartData} = this.state
    const updatedCart = cartData.map(item =>
      item.id === id ? {...item, quantity: item.quantity + 1} : item,
    )
    this.updateCart(updatedCart)
  }

  decrementItem = id => {
    const {cartData} = this.state
    const updatedCart = cartData
      .map(item =>
        item.id === id ? {...item, quantity: item.quantity - 1} : item,
      )
      .filter(item => item.quantity > 0)
    this.updateCart(updatedCart)
  }

  placeOrder = () => {
    localStorage.removeItem('cartData')
    this.setState({isOrderPlaced: true, cartData: []})
  }

  renderCartItem = item => (
    <li {...{testid: 'cartItem'}} className="cart-item" key={item.id}>
      <div className="cart-row">
        <div className="item-col img-row">
          <img
            width="50px"
            src={item.imageUrl}
            alt={item.name}
            className="cart-item-image"
          />
          <h1 className="item-name">{item.name}</h1>
        </div>
        <div className="item-col">
          <div className="quantity-control">
            <button
              {...{testid: 'decrement-quantity'}}
              type="button"
              className="btn-minus"
              onClick={() => this.decrementItem(item.id)}
            >
              -
            </button>
            <p {...{testid: 'item-quantity'}}>{item.quantity}</p>
            <button
              {...{testid: 'increment-quantity'}}
              type="button"
              className="btn-plus"
              onClick={() => this.incrementItem(item.id)}
            >
              +
            </button>
          </div>
        </div>
        <div className="item-col">
          <p>₹ {(item.cost * item.quantity).toFixed(2)}</p>
        </div>
      </div>
    </li>
  )

  getTotal = () => {
    const {cartData} = this.state
    return cartData
      .reduce((acc, item) => acc + item.cost * item.quantity, 0)
      .toFixed(2)
  }

  renderCartList = () => {
    const {cartData} = this.state

    return (
      <div className="cart">
        <div className="cart-headings">
          <div className="item-col">Item</div>
          <div className="item-col">Quantity</div>
          <div className="item-col">Price</div>
        </div>
        <ul className="cart-items-list">{cartData.map(this.renderCartItem)}</ul>
        <hr />
        <div className="order-summary-container">
          <div className="order-total-row">
            <h1 className="order-total-label">Order Total:</h1>
            <p className="order-total-price" {...{testid: 'total-price'}}>
              ₹ {this.getTotal()}
            </p>
          </div>
          <button
            type="button"
            className="place-order-button"
            onClick={this.placeOrder}
          >
            Place Order
          </button>
        </div>
      </div>
    )
  }

  renderEmptyCart = () => (
    <div className="empty-cart">
      <img
        className="img-con"
        src="https://res.cloudinary.com/dl8s05geg/image/upload/v1751617438/cooking_1_1_twk9vq.png"
        alt="empty cart"
      />
      <h1 className="con-text">No Order Yet!</h1>
      <p className="con-text">
        Your cart is empty. Add something from the menu.
      </p>
      <Link to="/">
        <button type="button" className="order-now-btn">
          Order now
        </button>
      </Link>
    </div>
  )

  renderOrderSuccess = () => (
    <div className="payment-success">
      <img
        src="https://res.cloudinary.com/dl8s05geg/image/upload/v1751618020/Vector_aan2bs.png"
        alt="success"
        className="success-icon"
      />
      <h1 className="con-text">Payment Successful</h1>
      <p className="con-text">
        Thank you for ordering Your payment is successfully completed.
      </p>
      <Link to="/">
        <button type="button" className="go-home-btn">
          Go To Home Page
        </button>
      </Link>
    </div>
  )

  render() {
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken === undefined) {
      return <Redirect to="/login" />
    }

    const {cartData, isOrderPlaced} = this.state

    if (isOrderPlaced) {
      return this.renderOrderSuccess()
    }

    return (
      <div className="cart-route">
        <Header />
        {cartData.length === 0 ? this.renderEmptyCart() : this.renderCartList()}
        <Footer />
      </div>
    )
  }
}

export default Cart
