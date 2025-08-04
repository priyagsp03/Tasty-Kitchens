// src/components/Login/index.js
import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect, withRouter} from 'react-router-dom'
import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showError: false,
    errorMsg: '',
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showError: true, errorMsg})
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  onChangeUsername = event => this.setState({username: event.target.value})

  onChangePassword = event => this.setState({password: event.target.value})

  render() {
    const {username, password, showError, errorMsg} = this.state
    const token = Cookies.get('jwt_token')
    if (token !== undefined) return <Redirect to="/" />

    return (
      <div className="login-container">
        <div className="login-main">
          <div className="login-con">
            <div className="login-icon">
              <img
                src="https://res.cloudinary.com/dl8s05geg/image/upload/v1750926044/Group_7420_yfiume.png"
                alt="website login"
                className="login-img"
              />
              <h1 className="text-line">Tasty Kitchens</h1>

              <h1 className="text-lo">Login</h1>
            </div>

            <form onSubmit={this.submitForm} className="form-con">
              <label htmlFor="user" className="label-size">
                USERNAME
              </label>
              <input
                type="text"
                id="user"
                placeholder="Username"
                className="label-si"
                onChange={this.onChangeUsername}
                value={username}
              />
              <label htmlFor="pass" className="label-size">
                PASSWORD
              </label>
              <input
                type="password"
                id="pass"
                placeholder="Password"
                className="label-si"
                onChange={this.onChangePassword}
                value={password}
              />
              <button type="submit" className="login-btn">
                Login
              </button>
              {showError && <p className="error-msg">{errorMsg}</p>}
            </form>
          </div>
        </div>
        <div>
          <img
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1750918577/Rectangle_1456_hciyut.png"
            alt="website logo"
            className="website logo"
          />
        </div>
      </div>
    )
  }
}

export default withRouter(Login)
