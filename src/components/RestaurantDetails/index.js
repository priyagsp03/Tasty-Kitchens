// RestaurantDetails/index.js (Modified to show Add/Quantity Controls)

import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import Footer from '../Footer'
import Header from '../Header'
import './index.css'

class RestaurantDetails extends Component {
  state = {
    restaurantDetails: {},
    foodItems: [],
    isLoading: true,
  }

  componentDidMount() {
    this.fetchRestaurantDetails()
    const localCart = localStorage.getItem('cartData')
    if (localCart !== null) {
      const savedCartItems = JSON.parse(localCart)

      this.setState(prevState => {
        const updatedFoodItems = prevState.foodItems.map(item => {
          const savedItem = savedCartItems.find(
            cartItem => cartItem.id === item.id,
          )
          if (savedItem) {
            return {...item, quantity: savedItem.quantity}
          }
          return item
        })
        return {foodItems: updatedFoodItems}
      })
    }
  }

  fetchRestaurantDetails = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const {match} = this.props
    const {params} = match
    const {id} = params
    const url = `https://apis.ccbp.in/restaurants-list/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    const data = await response.json()

    const formattedData = {
      name: data.name,
      cuisine: data.cuisine,
      imageUrl: data.image_url,
      location: data.location,
      totalReviews: data.reviews_count,
      rating: data.rating,
      costfortwo: data.cost_for_two,

      items: data.food_items.map(item => ({
        id: item.id,
        name: item.name,
        cost: item.cost,
        imageUrl: item.image_url,
        rating: item.rating,
        quantity: 0,
      })),
    }
    this.setState({
      restaurantDetails: formattedData,
      foodItems: formattedData.items,
      isLoading: false,
    })
  }

  onAddButtonClick = itemId => {
    this.setState(prevState => ({
      foodItems: prevState.foodItems.map(item =>
        item.id === itemId ? {...item, quantity: 1} : item,
      ),
    }))
  }

  incrementQuantity = itemId => {
    this.setState(prevState => {
      const updatedItems = prevState.foodItems.map(item => {
        if (item.id === itemId) {
          return {...item, quantity: item.quantity + 1}
        }
        return item
      })
      this.updateCart(updatedItems)
      return {foodItems: updatedItems}
    })
  }

  decrementQuantity = itemId => {
    this.setState(prevState => {
      const updatedItems = prevState.foodItems.map(item => {
        if (item.id === itemId && item.quantity > 0) {
          return {...item, quantity: item.quantity - 1}
        }
        return item
      })
      this.updateCart(updatedItems)
      return {foodItems: updatedItems}
    })
  }

  updateCart = updatedFoodItems => {
    const itemsInCart = updatedFoodItems.filter(item => item.quantity > 0)
    localStorage.setItem('cartData', JSON.stringify(itemsInCart))
  }

  render() {
    const {restaurantDetails, foodItems, isLoading} = this.state
    return isLoading ? (
      <div {...{testid: 'restaurant-details-loader'}}>
        <Loader type="ThreeDots" color="#F7931E" height={50} width={50} />
      </div>
    ) : (
      <div className="restaurant-details-container">
        <Header />
        <div className="res-back">
          <img
            src={restaurantDetails.imageUrl}
            alt="restaurant"
            className="restaurant-banner"
          />
          <div className="res-details" {...{testid: 'restaurant-item'}}>
            <h1>{restaurantDetails.name}</h1>
            <p>{restaurantDetails.cuisine}</p>
            <p>{restaurantDetails.location}</p>
            <div className="res-rate">
              <div>
                <p>
                  <span className="yellow-star">★</span>
                  {restaurantDetails.rating}
                </p>
                <p>{restaurantDetails.totalReviews} + Ratings</p>{' '}
              </div>

              <div className="vertical" />
              <div>
                <p>₹{restaurantDetails.costfortwo}</p>
                <p>Cost for two</p>
              </div>
            </div>
          </div>
        </div>
        <ul className="food-items-list">
          {foodItems.map(item => (
            <li key={item.id} {...{testid: 'foodItem'}} className="res-two">
              <img src={item.imageUrl} alt={item.name} className="food-img" />
              <div>
                <h3>{item.name}</h3>
                <p>{item.cost}</p>

                <p>
                  <span className="yellow-star">★</span>
                  {item.rating}
                </p>

                {item.quantity === 0 ? (
                  <button
                    type="button"
                    className="res-btn"
                    onClick={() => this.onAddButtonClick(item.id)}
                  >
                    Add
                  </button>
                ) : (
                  <div className="quantity-controls">
                    <button
                      type="button"
                      className="btn-minus"
                      {...{testid: 'decrement-count'}}
                      onClick={() => this.decrementQuantity(item.id)}
                    >
                      -
                    </button>
                    <span {...{testid: 'active-count'}}>{item.quantity}</span>
                    <button
                      type="button"
                      className="btn-plus"
                      {...{testid: 'increment-count'}}
                      onClick={() => this.incrementQuantity(item.id)}
                    >
                      +
                    </button>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
        <Footer />
      </div>
    )
  }
}

export default RestaurantDetails
