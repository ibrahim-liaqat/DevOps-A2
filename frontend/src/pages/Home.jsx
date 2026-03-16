import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { user } = useAuth();

  const features = [
    { icon: '🚀', title: 'Fast & Efficient', desc: 'Manage tasks lightning fast with our intuitive interface.' },
    { icon: '🔒', title: 'Secure', desc: 'Enterprise-grade JWT authentication keeps your data safe.' },
    { icon: '☁️', title: 'Cloud Ready', desc: 'Deployed on Kubernetes for high availability and scale.' },
    { icon: '📊', title: 'Dashboard', desc: 'Get insights into your productivity with a rich dashboard.' },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="blob blob-1" />
          <div className="blob blob-2" />
        </div>
        <div className="hero-content">
          <div className="hero-badge">🎯 Powered by React + Node.js + MongoDB</div>
          <h1 className="hero-title">
            Manage Tasks <br />
            <span className="gradient-text">Smarter, Together</span>
          </h1>
          <p className="hero-subtitle">
            TaskFlow is a full-stack collaborative task manager. Create, track, and
            complete your goals faster than ever before.
          </p>
          <div className="hero-actions">
            {user ? (
              <Link to="/dashboard" className="btn-primary">Go to Dashboard →</Link>
            ) : (
              <>
                <Link to="/register" className="btn-primary">Get Started Free</Link>
                <Link to="/login" className="btn-secondary">Sign In</Link>
              </>
            )}
          </div>
        </div>
        <div className="hero-graphic">
          <div className="card-preview">
            <div className="card-header">
              <span className="dot dot-red" />
              <span className="dot dot-yellow" />
              <span className="dot dot-green" />
            </div>
            <div className="card-body">
              <div className="task-item doing">🔥 Deploy to Kubernetes</div>
              <div className="task-item done">✅ Docker Compose Setup</div>
              <div className="task-item doing">🔄 Write Unit Tests</div>
              <div className="task-item todo">📝 Update README</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2 className="section-title">Why <span className="gradient-text">TaskFlow?</span></h2>
        <div className="features-grid">
          {features.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Ready to start?</h2>
        <p>Join thousands of teams already using TaskFlow.</p>
        <Link to="/register" className="btn-primary">Create Your Account</Link>
      </section>
    </div>
  );
};

export default Home;
