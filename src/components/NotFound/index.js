// NotFound.js

import {Link} from 'react-router-dom'
import './index.css'

const NotFound = () => (
  <div className="not-found-container">
    <img
      src="https://res.cloudinary.com/dl8s05geg/image/upload/v1751619836/Group_rblcsl.png"
      alt="not found"
      className="not-found-image"
    />
    <h1 className="con-text">Page Not Found</h1>
    <p className="con-text">
      We are sorry, the page you requested could not be found
    </p>
    <Link to="/">
      <button type="button" className="home-button">
        Home Page
      </button>
    </Link>
  </div>
)

export default NotFound
