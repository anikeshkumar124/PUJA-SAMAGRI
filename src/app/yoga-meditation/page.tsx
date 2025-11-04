'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Head from 'next/head';

export default function YogaMeditationPage() {
  const [activeTab, setActiveTab] = useState('today');
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  const startPractice = () => {
    showNotification('🙏 Welcome to your sacred practice journey!');
  };

  const startSession = (type: string) => {
    const messages: Record<string, string> = {
      'surya': '🌅 Beginning Surya Namaskara - Saluting the Divine Sun',
      'dhyana': '🧘‍♀️ Starting Dhyana Meditation - Finding Inner Peace',
      'shanti': '🌙 Evening Shanti Practice - Embracing Divine Tranquility'
    };
    showNotification(messages[type] || '🕉️ Starting your practice session');
  };

  const enrollCourse = (course: string) => {
    const messages: Record<string, string> = {
      'hatha': '🕉️ Enrolling in Sacred Hatha Yoga Journey',
      'mantra': '🪷 Joining the Divine Mantra & Kirtan Course',
      'pranayama': '🔱 Beginning Advanced Pranayama Mastery'
    };
    showNotification(messages[course] || '📚 Course enrollment initiated');
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      showNotification('🙏 Namaste! Welcome to your spiritual practice space');
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Head>
        <title>Yoga & Meditation - Divine Practice</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Crimson+Text:wght@400;600&display=swap" rel="stylesheet" />
      </Head>

      <style jsx global>{`
        :root {
          --saffron: #FF9933;
          --white: #FFFFFF;
          --green: #138808;
          --deep-orange: #FF6B00;
          --gold: #FFD700;
          --cream: #FFF8DC;
          --light-saffron: #FFE5B4;
          --dark-green: #0F5132;
          --text-dark: #2D1B0F;
          --text-light: #6B4423;
          --shadow: rgba(255, 153, 51, 0.2);
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', sans-serif;
          background: linear-gradient(135deg, var(--cream) 0%, var(--light-saffron) 50%, var(--cream) 100%);
          min-height: 100vh;
          color: var(--text-dark);
          line-height: 1.6;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .header {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 2px solid var(--saffron);
          box-shadow: 0 2px 20px var(--shadow);
        }

        .header-content {
          display: flex;
          align-items: center;
          height: 70px;
          gap: 1rem;
        }

        .back-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 45px;
          height: 45px;
          background: var(--saffron);
          border: none;
          border-radius: 50%;
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .back-btn:hover {
          background: var(--deep-orange);
          transform: scale(1.1);
        }

        .header-title {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .om-symbol {
          font-size: 32px;
          color: var(--saffron);
          text-shadow: 2px 2px 4px var(--shadow);
        }

        .title {
          font-family: 'Crimson Text', serif;
          font-size: 28px;
          font-weight: 600;
          color: var(--text-dark);
          text-shadow: 1px 1px 2px var(--shadow);
        }

        .nav-container {
          position: sticky;
          top: 70px;
          z-index: 50;
          background: rgba(255, 248, 220, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--saffron);
        }

        .nav-tabs {
          display: flex;
          justify-content: space-around;
          height: 60px;
          align-items: center;
        }

        .nav-tab {
          flex: 1;
          text-align: center;
          padding: 15px 10px;
          background: none;
          border: none;
          font-weight: 500;
          font-size: 14px;
          color: var(--text-light);
          cursor: pointer;
          border-bottom: 3px solid transparent;
          transition: all 0.3s ease;
          position: relative;
        }

        .nav-tab.active {
          color: var(--saffron);
          border-bottom-color: var(--saffron);
          background: linear-gradient(to bottom, transparent, rgba(255, 153, 51, 0.1));
        }

        .nav-tab:hover {
          color: var(--deep-orange);
          background: rgba(255, 153, 51, 0.05);
        }

        .main {
          padding: 2rem 0;
        }

        .tab-panel {
          display: none;
        }

        .tab-panel.active {
          display: block;
          animation: fadeIn 0.5s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .daily-mantra {
          background: linear-gradient(135deg, var(--saffron), var(--deep-orange));
          color: white;
          padding: 3rem 2rem;
          border-radius: 20px;
          text-align: center;
          margin-bottom: 2rem;
          box-shadow: 0 10px 30px var(--shadow);
          position: relative;
          overflow: hidden;
        }

        .daily-mantra::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
          animation: rotate 20s linear infinite;
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .mantra-symbol {
          font-size: 48px;
          margin-bottom: 1rem;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
          position: relative;
          z-index: 1;
        }

        .mantra-text {
          font-family: 'Crimson Text', serif;
          font-size: 24px;
          font-weight: 600;
          margin-bottom: 0.5rem;
          position: relative;
          z-index: 1;
        }

        .mantra-subtitle {
          font-size: 16px;
          opacity: 0.9;
          margin-bottom: 2rem;
          position: relative;
          z-index: 1;
        }

        .start-practice {
          background: rgba(255, 255, 255, 0.2);
          border: 2px solid rgba(255, 255, 255, 0.5);
          color: white;
          padding: 12px 30px;
          border-radius: 50px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          z-index: 1;
        }

        .start-practice:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }

        .practice-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .practice-card {
          background: white;
          border-radius: 15px;
          padding: 2rem;
          box-shadow: 0 5px 20px var(--shadow);
          border: 1px solid var(--light-saffron);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .practice-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, var(--saffron), var(--gold), var(--green));
        }

        .practice-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px var(--shadow);
        }

        .card-icon {
          font-size: 40px;
          margin-bottom: 1rem;
          display: block;
        }

        .card-title {
          font-family: 'Crimson Text', serif;
          font-size: 20px;
          font-weight: 600;
          color: var(--text-dark);
          margin-bottom: 0.5rem;
        }

        .card-duration {
          color: var(--saffron);
          font-weight: 600;
          font-size: 14px;
          margin-bottom: 1rem;
        }

        .card-description {
          color: var(--text-light);
          font-size: 14px;
          margin-bottom: 1.5rem;
        }

        .practice-btn {
          background: var(--saffron);
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 25px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          width: 100%;
        }

        .practice-btn:hover {
          background: var(--deep-orange);
          transform: translateY(-2px);
        }

        .courses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
        }

        .course-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 8px 25px var(--shadow);
          transition: all 0.3s ease;
          border: 2px solid var(--light-saffron);
        }

        .course-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 40px var(--shadow);
        }

        .course-image {
          height: 200px;
          background: linear-gradient(135deg, var(--saffron), var(--gold));
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 60px;
          color: white;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
          position: relative;
        }

        .course-image::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--green), var(--saffron), var(--deep-orange));
        }

        .course-info {
          padding: 2rem;
        }

        .course-title {
          font-family: 'Crimson Text', serif;
          font-size: 22px;
          font-weight: 600;
          color: var(--text-dark);
          margin-bottom: 0.5rem;
        }

        .course-meta {
          color: var(--saffron);
          font-weight: 500;
          font-size: 14px;
          margin-bottom: 1rem;
        }

        .course-description {
          color: var(--text-light);
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        .course-btn {
          width: 100%;
          background: linear-gradient(135deg, var(--saffron), var(--deep-orange));
          color: white;
          border: none;
          padding: 12px;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .course-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px var(--shadow);
        }

        .placeholder {
          text-align: center;
          padding: 4rem 2rem;
          background: white;
          border-radius: 20px;
          margin: 2rem 0;
          box-shadow: 0 5px 20px var(--shadow);
        }

        .placeholder-icon {
          font-size: 80px;
          margin-bottom: 1rem;
          color: var(--saffron);
        }

        .placeholder-title {
          font-family: 'Crimson Text', serif;
          font-size: 28px;
          font-weight: 600;
          color: var(--text-dark);
          margin-bottom: 1rem;
        }

        .placeholder-text {
          color: var(--text-light);
          font-size: 16px;
          max-width: 500px;
          margin: 0 auto;
        }

        .notification {
          position: fixed;
          top: 20px;
          right: 20px;
          background: linear-gradient(135deg, #FF9933, #FF6B00);
          color: white;
          padding: 15px 20px;
          border-radius: 10px;
          box-shadow: 0 5px 20px rgba(255, 153, 51, 0.3);
          z-index: 1000;
          font-weight: 500;
          max-width: 350px;
          animation: slideIn 0.3s ease;
        }

        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }

        @media (max-width: 768px) {
          .nav-tabs {
            height: 50px;
          }
          
          .nav-tab {
            font-size: 12px;
            padding: 10px 5px;
          }
          
          .title {
            font-size: 20px;
          }
          
          .om-symbol {
            font-size: 24px;
          }
          
          .mantra-text {
            font-size: 20px;
          }
          
          .practice-grid {
            grid-template-columns: 1fr;
          }
          
          .courses-grid {
            grid-template-columns: 1fr;
          }
        }

        html {
          scroll-behavior: smooth;
        }
      `}</style>

      <div>
        {/* Header */}
        <header className="header">
          <div className="container">
            <div className="header-content">
              <Link href="/" className="back-btn">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 12H5m7-7l-7 7 7 7"/>
                </svg>
              </Link>
              <div className="header-title">
                <div className="om-symbol">🕉️</div>
                <h1 className="title">Yoga & Meditation</h1>
              </div>
            </div>
          </div>
        </header>

        {/* Navigation */}
        <nav className="nav-container">
          <div className="container">
            <div className="nav-tabs">
              <button 
                className={`nav-tab ${activeTab === 'today' ? 'active' : ''}`}
                onClick={() => setActiveTab('today')}
              >
                Today
              </button>
              <button 
                className={`nav-tab ${activeTab === 'courses' ? 'active' : ''}`}
                onClick={() => setActiveTab('courses')}
              >
                Courses
              </button>
              <button 
                className={`nav-tab ${activeTab === 'live' ? 'active' : ''}`}
                onClick={() => setActiveTab('live')}
              >
                Live
              </button>
              <button 
                className={`nav-tab ${activeTab === 'retreats' ? 'active' : ''}`}
                onClick={() => setActiveTab('retreats')}
              >
                Retreats
              </button>
              <button 
                className={`nav-tab ${activeTab === 'tools' ? 'active' : ''}`}
                onClick={() => setActiveTab('tools')}
              >
                Tools
              </button>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="main">
          <div className="container">
            {/* Today Tab */}
            <div className={`tab-panel ${activeTab === 'today' ? 'active' : ''}`}>
              <div className="daily-mantra">
                <div className="mantra-symbol">🙏</div>
                <h2 className="mantra-text">ॐ सर्वे भवन्तु सुखिनः</h2>
                <p className="mantra-subtitle">May all beings be happy and free</p>
                <button className="start-practice" onClick={startPractice}>
                  Begin Sacred Practice
                </button>
              </div>

              <div className="practice-grid">
                <div className="practice-card">
                  <span className="card-icon">🌅</span>
                  <h3 className="card-title">Surya Namaskara</h3>
                  <p className="card-duration">20 minutes</p>
                  <p className="card-description">
                    Traditional Sun Salutation sequence to honor the divine light and energize your body for the day ahead.
                  </p>
                  <button className="practice-btn" onClick={() => startSession('surya')}>
                    Start Practice
                  </button>
                </div>

                <div className="practice-card">
                  <span className="card-icon">🧘‍♀️</span>
                  <h3 className="card-title">Dhyana Meditation</h3>
                  <p className="card-duration">15 minutes</p>
                  <p className="card-description">
                    Sacred meditation practice focusing on breath awareness and connection with the divine consciousness.
                  </p>
                  <button className="practice-btn" onClick={() => startSession('dhyana')}>
                    Start Practice
                  </button>
                </div>

                <div className="practice-card">
                  <span className="card-icon">🌙</span>
                  <h3 className="card-title">Evening Shanti</h3>
                  <p className="card-duration">25 minutes</p>
                  <p className="card-description">
                    Peaceful evening practice with gentle asanas and chanting to prepare the mind for restful sleep.
                  </p>
                  <button className="practice-btn" onClick={() => startSession('shanti')}>
                    Start Practice
                  </button>
                </div>
              </div>
            </div>

            {/* Courses Tab */}
            <div className={`tab-panel ${activeTab === 'courses' ? 'active' : ''}`}>
              <div className="courses-grid">
                <div className="course-card">
                  <div className="course-image">🕉️</div>
                  <div className="course-info">
                    <h3 className="course-title">Sacred Hatha Yoga</h3>
                    <p className="course-meta">12 weeks • 36 classes • Traditional Practice</p>
                    <p className="course-description">
                      Learn the ancient art of Hatha Yoga with traditional asanas, pranayama, and spiritual teachings rooted in Vedic wisdom.
                    </p>
                    <button className="course-btn" onClick={() => enrollCourse('hatha')}>
                      Begin Sacred Journey
                    </button>
                  </div>
                </div>

                <div className="course-card">
                  <div className="course-image">🪷</div>
                  <div className="course-info">
                    <h3 className="course-title">Mantra & Kirtan</h3>
                    <p className="course-meta">8 weeks • 24 sessions • Devotional Practice</p>
                    <p className="course-description">
                      Immerse yourself in the divine vibrations of sacred mantras and devotional singing to awaken your spiritual heart.
                    </p>
                    <button className="course-btn" onClick={() => enrollCourse('mantra')}>
                      Join Divine Chorus
                    </button>
                  </div>
                </div>

                <div className="course-card">
                  <div className="course-image">🔱</div>
                  <div className="course-info">
                    <h3 className="course-title">Advanced Pranayama</h3>
                    <p className="course-meta">10 weeks • 30 sessions • Breathwork Mastery</p>
                    <p className="course-description">
                      Master the sacred science of breath control with advanced techniques for spiritual awakening and inner transformation.
                    </p>
                    <button className="course-btn" onClick={() => enrollCourse('pranayama')}>
                      Master the Breath
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Tab */}
            <div className={`tab-panel ${activeTab === 'live' ? 'active' : ''}`}>
              <div className="placeholder">
                <div className="placeholder-icon">📹</div>
                <h2 className="placeholder-title">Live Satsang Sessions</h2>
                <p className="placeholder-text">
                  Join our daily live sessions with revered teachers from sacred ashrams across India. Experience group meditation, divine chanting, and spiritual discourse in real-time.
                </p>
              </div>
            </div>

            {/* Retreats Tab */}
            <div className={`tab-panel ${activeTab === 'retreats' ? 'active' : ''}`}>
              <div className="placeholder">
                <div className="placeholder-icon">🏔️</div>
                <h2 className="placeholder-title">Sacred Pilgrimage Retreats</h2>
                <p className="placeholder-text">
                  Embark on transformative spiritual journeys to holy destinations like Rishikesh, Varanasi, and the Himalayas. Deepen your practice in the most sacred places on Earth.
                </p>
              </div>
            </div>

            {/* Tools Tab */}
            <div className={`tab-panel ${activeTab === 'tools' ? 'active' : ''}`}>
              <div className="placeholder">
                <div className="placeholder-icon">🛕</div>
                <h2 className="placeholder-title">Sacred Practice Tools</h2>
                <p className="placeholder-text">
                  Access meditation timers with temple bells, Sanskrit pronunciation guides, lunar calendar for auspicious practices, and digital mala counters for japa meditation.
                </p>
              </div>
            </div>
          </div>
        </main>

        {/* Notification */}
        {notification && (
          <div className="notification">
            {notification}
          </div>
        )}
      </div>
    </>
  );
}