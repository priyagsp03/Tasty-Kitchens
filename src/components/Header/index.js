import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import Popup from 'reactjs-popup'
import {AiOutlineClose} from 'react-icons/ai'

import {GiHamburgerMenu} from 'react-icons/gi'

import './index.css'

class Header extends Component {
  onLogout = () => {
    const {history} = this.props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  render() {
    const {location} = this.props

    const activeRoute = location.pathname

    return (
      <nav className="navbar">
        <div className="tasty">
          <img
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1750926044/Group_7420_yfiume.png"
            alt="website logo"
            className="header-logo"
          />
          <h1 className="text-line">Tasty Kitchens</h1>
        </div>

        <ul className="desktop-menu">
          <li
            className={
              activeRoute === '/' ? 'nav-link active-link' : 'nav-link'
            }
          >
            <Link to="/" className="text-under">
              Home
            </Link>
          </li>
          <li
            className={
              activeRoute === '/cart' ? 'nav-link active-link' : 'nav-link'
            }
          >
            <Link to="/cart" className="text-under">
              Cart
            </Link>
          </li>
          <li>
            <button className="log-btn" type="button" onClick={this.onLogout}>
              Logout
            </button>
          </li>
        </ul>

        <div className="popup-trigger">
          <Popup
            position="bottom right"
            trigger={
              <button type="button" className="trigger-button">
                <GiHamburgerMenu />
              </button>
            }
          >
            {close => (
              <>
                <div className="popup-menu">
                  <ul className="nav-links">
                    <li
                      className={
                        activeRoute === '/'
                          ? 'nav-link active-link'
                          : 'nav-link'
                      }
                    >
                      <Link to="/" className="text-under" onClick={close}>
                        Home
                      </Link>
                    </li>
                    <li
                      className={
                        activeRoute === '/cart'
                          ? 'nav-link active-link'
                          : 'nav-link'
                      }
                    >
                      <Link to="/cart" className="text-under" onClick={close}>
                        Cart
                      </Link>
                    </li>
                    <li>
                      <button
                        type="button"
                        className="log-btn"
                        onClick={() => {
                          this.onLogout()
                          close()
                        }}
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                  <button
                    type="button"
                    className="trigger-button close-icon"
                    onClick={() => close()}
                  >
                    <AiOutlineClose />
                  </button>
                </div>
              </>
            )}
          </Popup>
        </div>
      </nav>
    )
  }
}

export default withRouter(Header)
