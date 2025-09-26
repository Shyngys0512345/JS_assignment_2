import React from 'react';

function About() {
  return (
    <div className="about-container">
      <h2>About Us</h2>
      <p>Welcome to Habit Tracker! Our mission is to help you build and maintain healthy habits easily and effectively.</p>
      
      <h3>Contacts:</h3>
      <ul className="contact-list">
        <li>Email: hello@habittracker.com</li>
        <li>Telegram: @habit_tracker_support</li>
        <li>GitHub: <a href="https://github.com/yourusername/habit-tracker" target="_blank" rel="noopener noreferrer">github.com/yourusername/habit-tracker</a></li>
      </ul>
    </div>
  );
}

export default About;
