import {
  FaPinterestSquare,
  FaInstagram,
  FaTwitter,
  FaFacebookSquare,
} from 'react-icons/fa'
import './index.css'

const Footer = () => (
  <div className="footer">
    <div className="direct">
      <img
        src="https://res.cloudinary.com/dl8s05geg/image/upload/v1751088736/Group_7420_qnvjmw.png"
        alt="website-footer-logo"
        className="footer-logo"
      />
      <h1 className="footer-quote">Tasty Kitchen</h1>
    </div>
    <p>The only thing we are serious about is food. Contact us on</p>

    <div className="footer-social-icons">
      <FaPinterestSquare
        className="footer-social-iconsimg"
        {...{testid: 'pintrest-social-icon'}}
      />
      <FaInstagram
        className="footer-social-iconsimg"
        {...{testid: 'instagram-social-icon'}}
      />
      <FaTwitter
        className="footer-social-iconsimg"
        {...{testid: 'twitter-social-icon'}}
      />
      <FaFacebookSquare
        className="footer-social-iconsimg"
        {...{testid: 'facebook-social-icon'}}
      />
    </div>
  </div>
)

export default Footer
