import React from "react";
import "./ContactForm.css";

export default function ContactForm() {
  return (
    <div className="contact-container">
      <h2>Responsive Contact Us Form</h2>
      <div className="contact-content">
        <div className="contact-left">
          <div className="details address">
            <i className="fas fa-map-marker-alt"></i>
            <p>Surkhet, NP12, Birendranagar 06</p>
          </div>
          <div className="details phone">
            <i className="fas fa-phone-alt"></i>
            <p>+0098 9893 5647 / +0096 3434 5678</p>
          </div>
          <div className="details email">
            <i className="fas fa-envelope"></i>
            <p>codinglab@gmail.com / info.codinglab@gmail.com</p>
          </div>
        </div>
        <div className="contact-right">
          <p>Send me a message for any queries!</p>
          <form>
            <input type="text" placeholder="Enter your name" />
            <input type="text" placeholder="Enter your email" />
            <textarea placeholder="Enter your message"></textarea>
            <button type="button">Send Now</button>
          </form>
        </div>
      </div>
    </div>
  );
}