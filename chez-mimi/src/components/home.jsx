import { div } from "framer-motion/client";
import React from "react";

const Home = () => {
  return (
    <div className="home">
      <div className="hero">
        <h2>
          Welcom to <span lang="fr">Chez Mimi</span>{" "}
        </h2>
        <p>
          Your cozy corner for delightful dining experiences. Savor exquisite
          flavors, crafted with passion and served with warmth. Join us for
          unforgettable moments <span lang="fr">Chez Mimi</span>!
        </p>
        <div className="btn">
          <button type="button">Reserve</button>
        </div>
      </div>

      <br />

      <div className="category">
        <h3>Explore Our Categories</h3>
        <div className="cards">
          <h4>Break-fast</h4>
          <p>
            Start your day with our delicious breakfast options, crafted to
            energize and delight
          </p>
          <li></li>
        </div>
        <div className="cards"></div>
        <div className="cards"></div>
        <div className="cards"></div>
      </div>

      <div className="about">
        <img
          src="https://i.pinimg.com/1200x/6c/a1/ba/6ca1ba72df98ccf24eebaba6a3a1ea06.jpg"
          alt="about-image"
        />
        <p className="main">
          <h3>About us</h3>
          <span lang="fr">Chez Mimi</span> was created from a deep passion for
          Cameroonian cuisine and a desire to share authentic flavors in a warm
          and friendly environment. Each recipe tells a story, inspired by
          family traditions and cultural heritage. Our mission is to introduce
          guests to the soul of Cameroon through food. At{" "}
          <span lang="fr">Chez Mimi</span>, cooking is more than a service — it
          is a celebration of culture, community, and genuine hospitality.
        </p>
      </div>

      <div className="contact">
        <h3>Contact us</h3>
        <p>
          Would you like to reserve a table or learn more about our restaurant?
          Our team is always happy to assist you and ensure you enjoy a pleasant
          experience from the moment you arrive. For reservations, special
          events, or any inquiries, please feel free to contact us. We look
          forward to welcoming you to Chez Mimi and sharing the authentic taste
          of Cameroon with you.
        </p>

        <div className="contact-container">
          {/* CONTACT INFO */}
          <div className="contact-info">
            <p>
              <strong>Address:</strong> Douala, Cameroon
            </p>
            <p>
              <strong>Phone:</strong> +237 6XX XXX XXX
            </p>
            <p>
              <strong>Email:</strong> contact@chezmimi.com
            </p>
          </div>

          {/* MAP */}
          <div className="contact-map">
            <iframe
              title="Chez Mimi Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3979.987097980091!2d9.716834374078248!3d4.023037195950707!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x106112a7cb953de1%3A0x298534075b175cfb!2sDouala%20Grand%20Mall!5e0!3m2!1sen!2scm!4v1766692526785!5m2!1sen!2scm"
              width="100%"
              height="300"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        <div className="btn">
          <button type="button">Reserve</button>
        </div>
      </div>
    </div>
  );
};

export default Home;
