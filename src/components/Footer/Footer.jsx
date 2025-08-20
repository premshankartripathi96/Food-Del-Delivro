import "./Footer.css";
import { assets } from "../../assets/assets";
const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.logo} alt="" style={{width: "150px"}}/>
          <p>
            Delivro brings delicious meals from your favorite restaurants
            straight to your door, hot and fresh, every time. Whether it’s a
            quick lunch, a family dinner, or a late-night snack, we’ve got you
            covered with fast, reliable delivery and a menu you’ll love.
          </p>

          <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
          </div>
        </div>
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+91-908-976-5432</li>
            <li>contact@delivro.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">Copyright  2025 © Delivro.com - All rights Reserved.</p>
    </div>
  );
};

export default Footer;
