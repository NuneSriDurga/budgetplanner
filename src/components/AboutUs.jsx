import React from 'react';
import Layout from '../components/Layout'; // adjust path if needed
import '../css/AboutUs.css';

const AboutUs = () => {
  return (
    <Layout>
      <div className="about-container">

        {/* Header with Title */}
        <h1 className="about-heading">About Budget Planner</h1>

        {/* Story Card */}
        <div className="about-card">
          <h2 className="about-subheading">Our Story</h2>
          <div className="about-card-content">
            <img src="/images/ourstory.jpg" alt="Our Story" className="about-card-image" />
            <p className="about-paragraph">
              Budget Planner was born from a simple idea: to help people take control of their finances with confidence.
              What started as a basic tool has now grown into a powerful, user-friendly platform that helps thousands
              track expenses, set savings goals, and stick to their monthly budgets.
            </p>
          </div>
        </div>

        {/* Offerings Card */}
        <div className="about-card">
          <h2 className="about-subheading">What We Offer</h2>
          <div className="about-card-content">
            <img src="/images/offer.jpg" alt="Tools" className="about-card-image" />
            <ul className="about-list">
              <li><strong>💸 Easy Expense Tracking:</strong> Know where your money goes with intuitive tracking tools.</li>
              <li><strong>📊 Smart Budgeting Tools:</strong> Set budgets for different categories and get real-time updates.</li>
              <li><strong>🎯 Goal Setting:</strong> Plan and achieve your savings goals with helpful insights and reminders.</li>
              <li><strong>📈 Reports and Analytics:</strong> Understand your spending patterns with clear visualizations.</li>
            </ul>
          </div>
        </div>

        {/* Mission Card */}
        <div className="about-card">
          <h2 className="about-subheading">Our Mission</h2>
          <div className="about-card-content">
            <img src="/images/planning.avif" alt="Mission" className="about-card-image" />
            <p className="about-paragraph">
              To empower individuals and families to make informed financial decisions through practical budgeting tools
              and guidance.
            </p>
          </div>
        </div>

        {/* Join Us Card */}
        <div className="about-card">
          <h2 className="about-subheading">Join Us</h2>
          <div className="about-card-content">
            <img src="/images/join.jpg" alt="Join Us" className="about-card-image" />
            <p className="about-paragraph">
              We're here to support your financial journey. Whether you're saving for a dream vacation 🏖, paying off debt 💳,
              or just trying to stay organized, Budget Planner is here to help you succeed.
            </p>
          </div>
        </div>

      </div>
    </Layout>
  );
};

export default AboutUs;
