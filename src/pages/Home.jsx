import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

export default function Home() {
  const { user } = useAuth();

  return (
    <main className="home">
      <section className="home__hero">
        <div className="home__hero-text">
          <span className="home__eyebrow">Cloud storage, uncomplicated</span>
          <h1 className="home__title">
            <span className="home__title-brand">
              <svg className="home__title-logo" width="40" height="40" viewBox="0 0 28 28" aria-hidden="true">
                <path
                  d="M7 18a4.5 4.5 0 0 1-.7-8.94A5.5 5.5 0 0 1 17.1 7.1a4.75 4.75 0 0 1 1.9 9.15"
                  stroke="var(--cyan-700)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                <path
                  className="home__title-drip"
                  d="M13 19c0 1.2-.9 2.2-2 2.2s-2-1-2-2.2c0-1.2 2-3.4 2-3.4s2 2.2 2 3.4Z"
                  fill="var(--cyan-400)"
                />
              </svg>
              <span>Cloudy</span>
            </span>
            <span className="home__title-copy">
              Every file, every folder,
              <br /> exactly where you left it.
            </span>
          </h1>
          <p className="home__subtitle">
            Cloudy keeps your documents, photos, and projects organized in one
            place. Upload, sort into folders, and get back to any file in
            seconds.
          </p>
          <div className="home__cta">
            <Link to={user ? '/dashboard' : '/login'} className="home__btn home__btn--solid">
              {user ? 'Go to Dashboard' : 'Get started free'}
            </Link>
            <Link to="/about" className="home__btn home__btn--ghost">Learn more</Link>
          </div>
        </div>
        <div className="home__hero-visual" aria-hidden="true">
          <img src="/store.jpg" alt="" className="home__hero-logo image" />
        </div>
      </section>

      <section className="home__features">
        <div className="home__feature">
          <h3>Upload anything</h3>
          <p>Drag files in directly from your desktop and watch them land in your library instantly.</p>
        </div>
        <div className="home__feature">
          <h3>Organize into folders</h3>
          <p>Group related files together so projects stay tidy and nothing gets lost in a flat list.</p>
        </div>
        <div className="home__feature">
          <h3>Access from anywhere</h3>
          <p>Your library follows you. Log in from any device and everything is exactly as you left it.</p>
        </div>
      </section>
      
      <section className="about__stack">
        <center><h2>What You Can Do With Cloudy!</h2></center>
        <ul className="about__stack-list">
          <li>Create a personal account to securely manage your files.</li>
          <li>Upload documents, images, videos, and other file types.</li>
          <li>Organize files into folders for better structure and easy navigation.</li>
          <li>Add new files whenever you need additional storage.</li>
          <li>Edit file information to keep your content organized.</li>
          <li>Delete files and folders you no longer need.</li>
          <li>Download your files anytime, on any supported device.</li>
          <li>Quickly search and browse your stored content.</li>
        </ul>
      </section>

      <section className="home__stats" aria-label="Cloudy statistics">
        <div className="home__stat">
          <strong>10K+</strong>
          <span>files stored</span>
        </div>
        <div className="home__stat">
          <strong>99.9%</strong>
          <span>reliable access</span>
        </div>
        <div className="home__stat">
          <strong>24/7</strong>
          <span>availability</span>
        </div>
      </section>

      <section className="home__how-it-works">
        <div className="home__section-heading">
          <span className="home__eyebrow">How it works</span>
          <h2>Start in three simple steps</h2>
        </div>

        <div className="home__steps">
          <div className="home__step-card">
            <span className="home__step-number">1</span>
            <h3>Create your account</h3>
            <p>Sign up quickly and get your personal cloud workspace ready in minutes.</p>
          </div>
          <div className="home__step-card">
            <span className="home__step-number">2</span>
            <h3>Upload your files</h3>
            <p>Drop in documents, photos, and projects with a simple drag-and-drop flow.</p>
          </div>
          <div className="home__step-card">
            <span className="home__step-number">3</span>
            <h3>Organize and access</h3>
            <p>Arrange everything into folders and come back to it from anywhere.</p>
          </div>
        </div>
      </section>

      <center>
        <h2>Join Cloudy Today!</h2>
        <p>Create your account today and enjoy secure storage, efficient organization, and convenient access.</p>
      </center>
      
      
        

      
    </main>
  );
}

