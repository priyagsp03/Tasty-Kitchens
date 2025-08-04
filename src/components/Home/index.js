import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {Redirect, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Slider from 'react-slick'
import Header from '../Header'
import Footer from '../Footer'
import './index.css'

const sortByOptions = [
  {id: 'Lowest', displayText: 'Lowest'},
  {id: 'Highest', displayText: 'Highest'},
]

class Home extends Component {
  state = {
    offers: [],
    restaurants: [],
    isLoadingOffers: true,
    isLoadingRestaurants: true,
    activePage: 1,
    totalPages: 1,
    sortBy: sortByOptions[0].id,
    searchInput: '',
  }

  componentDidMount() {
    this.fetchOffers()
    this.fetchRestaurants()
  }

  fetchOffers = async () => {
    this.setState({isLoadingOffers: true})
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/restaurants-list/offers'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)
    const data = await response.json()
    this.setState({offers: data.offers, isLoadingOffers: false})
  }

  fetchRestaurants = async () => {
    this.setState({isLoadingRestaurants: true})
    const {sortBy, activePage, searchInput} = this.state
    const limit = 9
    const offset = (activePage - 1) * limit
    const url = `https://apis.ccbp.in/restaurants-list?offset=${offset}&limit=9&sort_by_rating=${sortBy}&search=${searchInput}`
    const jwtToken = Cookies.get('jwt_token')

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)
    const data = await response.json()

    this.setState({
      restaurants: data.restaurants,
      totalPages: Math.ceil(data.total / 9),
      isLoadingRestaurants: false,
    })
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onSearchSubmit = () => {
    this.setState({activePage: 1}, this.fetchRestaurants)
  }

  onChangeSort = event => {
    this.setState(
      {sortBy: event.target.value, activePage: 1},
      this.fetchRestaurants,
    )
  }

  goToNextPage = () => {
    this.setState(
      prevState => ({
        activePage: prevState.activePage + 1,
      }),
      this.fetchRestaurants,
    )
  }

  goToPrevPage = () => {
    this.setState(
      prevState => ({
        activePage: prevState.activePage - 1,
      }),
      this.fetchRestaurants,
    )
  }

  onLogout = () => {
    const {history} = this.props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  renderOffersCarousel = () => {
    const {offers} = this.state
    const settings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true,
      autoplay: true,
      autoplaySpeed: 3000,
    }

    return (
      <Slider {...settings}>
        {offers.map(offer => (
          <img
            key={offer.id}
            src={offer.image_url}
            alt="offer"
            className="carousel-image"
          />
        ))}
      </Slider>
    )
  }

  renderRestaurants = () => {
    const {restaurants, searchInput} = this.state

    const filteredRestaurants = restaurants.filter(each =>
      each.name.toLowerCase().includes(searchInput.toLowerCase()),
    )

    if (filteredRestaurants.length === 0) {
      return <p className="no-restaurants">No restaurants found</p>
    }
    return (
      <ul className="restaurants-list">
        {restaurants.map(each => (
          <li
            key={each.id}
            {...{testid: 'restaurant-item'}}
            className="restaurant-card"
          >
            <div>
              <Link to={`/restaurant/${each.id}`}>
                <img
                  src={each.image_url}
                  alt="restaurant"
                  className="restaurant-img"
                />
              </Link>
            </div>
            <div className="res-name">
              <h1 className="head">{each.name}</h1>
              <p className="restaurant-cuisine">{each.cuisine}</p>
              <p className="restaurant-rating">
                <span className="yellow-star">★</span>
                {each.user_rating.rating} ({each.user_rating.total_reviews}{' '}
                rating)
              </p>
            </div>
          </li>
        ))}
      </ul>
    )
  }

  render() {
    const {
      isLoadingOffers,
      isLoadingRestaurants,
      sortBy,
      activePage,
      totalPages,
      searchInput,
    } = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken === undefined) {
      return <Redirect to="/login" />
    }

    const sortKey = sortBy === 'Lowest' ? 'Lowest' : 'Highest'

    return (
      <div>
        <Header onLogout={this.onLogout} />
        <div className="home-container">
          {isLoadingOffers ? (
            <div {...{testid: 'restaurants-offers-loader'}}>
              <Loader type="ThreeDots" color="#F7931E" height={50} width={50} />
            </div>
          ) : (
            this.renderOffersCarousel()
          )}

          <div className="sort-container">
            <h1 className="pop-head">Popular Restaurants</h1>
            <div className="sort">
              <p className="select-head">
                Select Your favourite restaurant special dish and make your day
                happy...
              </p>
              <div className="sort-by">
                <p>Sort By</p>
                <select
                  value={sortKey}
                  className="select-value"
                  onChange={this.onChangeSort}
                >
                  {sortByOptions.map(each => (
                    <option value={each.id} key={each.id}>
                      {each.displayText}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <hr className="line" />
          </div>

          <div className="search-container">
            <input
              type="search"
              value={searchInput}
              onChange={this.onChangeSearchInput}
              className="search-input"
              placeholder="Search Restaurant Name"
            />
            <button
              type="button"
              className="search-btn"
              onClick={this.onSearchSubmit}
            >
              🔍
            </button>
          </div>

          {isLoadingRestaurants ? (
            <div {...{testid: 'restaurants-list-loader'}}>
              <Loader type="ThreeDots" color="#F7931E" height={50} width={50} />
            </div>
          ) : (
            this.renderRestaurants()
          )}

          <div className="pagination">
            <button
              type="button"
              className="pre-btn"
              {...{testid: 'pagination-left-button'}}
              onClick={this.goToPrevPage}
              disabled={activePage === 1}
            >
              &lt;
            </button>
            <span {...{testid: 'active-page-number'}}>{activePage}</span> of{' '}
            {totalPages}
            <button
              type="button"
              className="nxt-btn"
              {...{testid: 'pagination-right-button'}}
              onClick={this.goToNextPage}
              disabled={activePage === totalPages}
            >
              &gt;
            </button>
          </div>
        </div>
        <Footer />
      </div>
    )
  }
}

export default Home
