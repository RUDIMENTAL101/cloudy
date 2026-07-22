import React from 'react';
import './About.css';

export default function About() {
  return (
    <main className="about">
      <h1 className="about__title">About Cloudy</h1>
      <p className="about__lead">
        Cloudy is a lightweight cloud storage and file management platform
        built for people who want their files organized without extra
        overhead. Our platform is built to make storing, organizing, and accessing your digital files simple, secure, and convenient. 
        Whether you're saving personal documents, work projects, photos, or presentations, Cloudy provides a reliable space where your files are protected and available whenever you need them.
        Designed with ease of use in mind, it allows users to manage their files effortlessly through an intuitive interface.
      </p>

      <div className="about__grid">
        <div className="about__card">
          <span className="about__step">01</span>
          <h3>Create an account</h3>
          <p>Register with your email in seconds and sign in from any device.</p>
        </div>
        <div className="about__card">
          <span className="about__step">02</span>
          <h3>Upload your files</h3>
          <p>Drop documents, images, or any file type straight into your library.</p>
        </div>
        <div className="about__card">
          <span className="about__step">03</span>
          <h3>Organize into folders</h3>
          <p>Group files by project, topic, or however makes sense to you.</p>
        </div>
        <div className="about__card">
          <span className="about__step">04</span>
          <h3>Manage with ease</h3>
          <p>Rename, delete, or download any file whenever you need it.</p>
        </div>
      </div>

      <section className="about__stack">
        <h2>Why Choose Cloudy?</h2>
        <ul className="about__stack-list">

          <li>Secure Storage : 
            Your files are stored using modern security practices to help keep your data safe and protected.
          </li>

          <li>Simple Organization :
           Create folders and organize your files in a way that makes sense to you, making it easier to find what you need.
          </li>
          
          <li>Easy File Management :
           Manage your files with just a few clicks by uploading, editing, deleting, moving, and downloading them anytime.
          </li>
          
          <li>Access Anywhere :
           As long as you have an internet connection, your files are always available whenever you need them.
          </li>

          <li>Fast and Reliable :
           Cloudy is built to provide a smooth and responsive experience for everyday file storage and management.
          </li>
        </ul>
        </section>

        
        
        <section className="about__stack">
        <h2>Our Mission</h2>
        <ul className="about__stack-list"></ul>
        <p className="about__mission">
          At Cloudy, our mission is to simplify the way people store and manage their digital files. We believe that everyone should have access to a secure and easy-to-use platform that allows them to keep their files organized and accessible from anywhere. Our goal is to provide a reliable service that helps users focus on what matters most, without worrying about file management complexities.
        </p>
        </section>

        <section className="about__stack">
        <h2>Our Vision</h2>
        <ul className="about__stack-list"></ul>
        <p className="about__mission">
          We envision a future where managing digital files is effortless, secure, and accessible to everyone. Cloudy continues to evolve by improving performance, enhancing security, and introducing new features that simplify the way users store and organize their information.
        </p>
        
        
        
    
    </section>
    </main>
  );
}
