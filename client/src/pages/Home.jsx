import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import TopBar from '../components/TopBar';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import ProductSlider from '../components/ProductSlider';
import usePageTitle from '../hooks/usePageTitle';

export default function Home() {
  usePageTitle('Home');
  const [featured, setFeatured] = useState({ mobile: [], laptop: [] });

  useEffect(() => {
    let active = true;

    api
      .get('/products/featured')
      .then(({ data }) => {
        if (active) setFeatured(data);
      })
      .catch(() => {
        if (active) setFeatured({ mobile: [], laptop: [] });
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <TopBar />
      <SiteHeader active="home" />

      <div className="down-header">
        <div className="i1-container">
          <img src="/Images/banner-f1.png" alt="" />
        </div>
        <div className="i2-container">
          <img
            src="/Images/allA.webp"
            width={500}
            height={300}
            alt=""
            style={{
              objectFit: 'contain',
              position: 'relative',
              zIndex: 4,
              filter: 'drop-shadow(10px 10px 2px black)'
            }}
          />
          <div className="image-buttons">
            <div className="i-button">
              <Link to="/all">
                <button type="button">Shop Now</button>
              </Link>
            </div>
          </div>
          <div className="text-home">
            <h6>
              Built For Apple Inteligence <br />
              <br />
            </h6>
            <p>
              Apple is the only company that can take hardware, software, and services and
              integrate those into an experience that's an 'aha' for the customer. You can take
              that and apply to markets that we're not in today.
            </p>
          </div>
        </div>
      </div>

      <br />
      <br />
      <br />

      <ProductSlider title="Featured Mobile Products" products={featured.mobile} />

      <br />
      <br />
      <br />

      <div className="product2">
        <div className="subproduct2">
          <img src="/Images/shapes/cp.png" alt="" />
          <div className="subproduct2-container">
            <img src="/Images/Products/iphone 8.png" alt="" />
          </div>
          <h3>Latest Collecton</h3>
          <h1>Phones</h1>
          <p>
            The iPhone is a smartphone that combines a phone, camera, music player, and computer
            into one device. It has a touchscreen and runs on Apple's iOS operating system.
          </p>
          <Link to="/iphone">
            Shop now <i className="fa-solid fa-circle-right"></i>
          </Link>
        </div>
        <div className="subproduct2">
          <img src="/Images/shapes/cp.png" alt="" />
          <div className="subproduct2-container">
            <img src="/Images/Products/mac-banner.png" alt="" />
          </div>
          <h3>Latest Collection</h3>
          <h1>Laptops</h1>
          <p>
            A MacBook is a laptop computer made by Apple. It's known for its sleek design,
            high-quality display, and powerful hardware.
          </p>
          <Link to="/mac">
            Shop now <i className="fa-solid fa-circle-right"></i>
          </Link>
        </div>
      </div>

      <br />
      <br />

      <div className="abc">
        <img src="/Images/backgrounds/features-bg.png" style={{ boxShadow: '10px 10px 3px black' }} alt="" />
        <div className="abd">
          <div className="bcd">
            <img src="/Images/delivery icon/Deal.png" alt="" />
            <h3>Deal</h3>
          </div>
          <div className="bcd">
            <img src="/Images/delivery icon/Delivery.png" alt="" />
            <h3>Delivery</h3>
          </div>
          <div className="bcd">
            <img src="/Images/delivery icon/Return.png" alt="" />
            <h3>Return</h3>
          </div>
        </div>
      </div>

      <br />
      <br />

      <ProductSlider title="Featured Laptop Products" products={featured.laptop} />

      <br />
      <br />

      <div className="cde">
        <div className="def">
          <img src="/Images/backgrounds/ip16pro.png" alt="" />
          <div className="efg">
            <Link to="/iphone">
              <button type="button">Show more</button>
            </Link>
            <Link to="/iphone">
              <button type="button">Buy Now</button>
            </Link>
          </div>
        </div>
        <br />
        <br />
        <div className="def">
          <img src="/Images/backgrounds/mac1.jpg" alt="" />
          <div className="efg">
            <Link to="/mac">
              <button type="button">Show more</button>
            </Link>
            <Link to="/mac">
              <button type="button">Buy Now</button>
            </Link>
          </div>
        </div>
        <br />
        <br />
        <div className="def">
          <img src="/Images/backgrounds/ip16.png" alt="" />
          <div className="efg">
            <Link to="/iphone">
              <button type="button">Show more</button>
            </Link>
            <Link to="/iphone">
              <button type="button">Buy Now</button>
            </Link>
          </div>
        </div>
      </div>

      <br />
      <br />
      <br />

      <SiteFooter />
    </>
  );
}
