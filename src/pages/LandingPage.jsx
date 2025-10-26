import { Link } from 'react-router-dom';
import waveHero from '../assets/svgs/wave-hero.svg';
import circleDecorator from '../assets/svgs/circle-decorator.svg';
import './LandingPage.css';

const LandingPage = () => {
  const features = [
    {
      icon: '🎫',
      title: 'Easy Ticket Management',
      description: 'Create, track, and manage tickets effortlessly with our intuitive interface.'
    },
    {
      icon: '📊',
      title: 'Real-time Analytics',
      description: 'Get instant insights into your ticket status and team performance.'
    },
    {
      icon: '🔔',
      title: 'Smart Notifications',
      description: 'Stay updated with intelligent alerts and status change notifications.'
    },
    {
      icon: '👥',
      title: 'Team Collaboration',
      description: 'Work together seamlessly with built-in collaboration tools.'
    },
    {
      icon: '🎨',
      title: 'Customizable Workflows',
      description: 'Adapt the system to match your unique business processes.'
    },
    {
      icon: '🔒',
      title: 'Secure & Reliable',
      description: 'Your data is protected with enterprise-grade security measures.'
    }
  ];

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <img 
          src={circleDecorator} 
          alt="" 
          className="circle-decorator circle-1"
          aria-hidden="true"
        />
        <img 
          src={circleDecorator} 
          alt="" 
          className="circle-decorator circle-2"
          aria-hidden="true"
        />
        
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="brand-name">TicketFlow</span>
          </h1>
          <p className="hero-description">
            Streamline your workflow with our powerful ticket management system. 
            Track, manage, and resolve tickets efficiently with an intuitive interface.
          </p>
          <div className="hero-buttons">
            <Link to="/auth/signup" className="btn btn-primary">
              Get Started
            </Link>
            <Link to="/auth/login" className="btn btn-secondary">
              Login
            </Link>
          </div>
        </div>
        
        <img 
          src={waveHero} 
          alt="" 
          className="wave-background"
          aria-hidden="true"
        />
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-container">
          <h2 className="section-title">Why Choose TicketFlow?</h2>
          <p className="section-subtitle">
            Everything you need to manage tickets effectively
          </p>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="section-container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Get Started?</h2>
            <p className="cta-description">
              Join thousands of teams already using TicketFlow to streamline their workflow
            </p>
            <Link to="/auth/signup" className="btn btn-cta">
              Create Your Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
