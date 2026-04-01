import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p className="footer-text">
            © {new Date().getFullYear()} Krishna Koshti. All rights reserved.
          </p>
          <p className="footer-tagline">
            Built with passion using React & Node.js
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
