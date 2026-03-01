import React, { useState, useEffect } from 'react';
import { Heart, Activity, AlertTriangle, Eye, TrendingUp, Shield } from 'lucide-react';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 10) {
    navbar.classList.add('scrolled');
    } else {
    navbar.classList.remove('scrolled');
    }
  };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Manrope:wght@400;500;600;700;800&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --primary: #D32F2F;
          --primary-dark: #B71C1C;
          --primary-light: #FFCDD2;
          --secondary: #1976D2;
          --accent: #FF6B6B;
          --dark: #1a1a1a;
          --light: #f8f9fa;
          --text: #2c3e50;
          --text-light: #6c757d;
          --shadow: rgba(211, 47, 47, 0.1);
          --gradient: linear-gradient(135deg, #D32F2F 0%, #E91E63 100%);
        }

        body {
          font-family: 'Manrope', sans-serif;
          color: var(--text);
          background: var(--light);
          overflow-x: hidden;
          font-size: 18px;
        }

        .app {
          min-height: 100vh;
        }

        /* Navigation */
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          width: 100%;
          z-index: 9999;
          background: white;
        }

        .navbar.scrolled {
          box-shadow: 0 4px 20px var(--shadow);
        }

        .nav-container {
          width: 100%;
          padding: 1.2rem 4rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 50px;
          color: var(--primary);
          letter-spacing: 2px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .logo-highlight {
          color: var(--secondary);
        }

        .nav-links {
          font-weight: 600;
          display: flex;
          gap: 2rem;
          list-style: none;
        }

        .nav-link {
          color: var(--text);
          text-decoration: none;
          font-weight: 600;
          font-size: 20px;
          position: relative;
          transition: color 0.3s;
          cursor: pointer;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 3px;
          background: var(--gradient);
          transition: width 0.3s;
        }

        .nav-link:hover,
        .nav-link.active {
          color: var(--primary);
        }

        .nav-link:hover::after,
        .nav-link.active::after {
          width: 100%;
        }

        /* Hero Section */
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--gradient);
          position: relative;
          overflow: hidden;
          padding: 2rem;
        }

        .hero::before {
          content: '';
          position: absolute;
          width: 500px;
          height: 500px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          top: -200px;
          right: -200px;
          animation: float 6s ease-in-out infinite;
        }

        .hero::after {
          content: '';
          position: absolute;
          width: 300px;
          height: 300px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 50%;
          bottom: -100px;
          left: -100px;
          animation: float 8s ease-in-out infinite reverse;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(5deg); }
        }

        .hero-content {
          text-align: center;
          color: white;
          max-width: 800px;
          z-index: 1;
          animation: fadeInUp 1s ease;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hero-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .hero-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 3.8rem;
          margin-bottom: 1rem;
          letter-spacing: 4px;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
        }

        .hero-subtitle {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
        }

        .hero-description {
          font-size: 1.3rem;
          line-height: 1.8;
          opacity: 0.95;
          margin-bottom: 2rem;
        }

        .cta-button {
          display: inline-block;
          padding: 1rem 3rem;
          background: white;
          color: var(--primary);
          text-decoration: none;
          font-weight: 700;
          border-radius: 50px;
          font-size: 1.1rem;
          transition: all 0.3s;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          cursor: pointer;
          border: none;
        }

        .cta-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
        }

        /* Section Styles */
        .section {
          padding: 6rem 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .section-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 3.8rem;
          color: var(--primary);
          margin-bottom: 1rem;
          letter-spacing: 2px;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .section-subtitle {
          font-size: 1.4rem;
          color: var(--text-light);
          margin-bottom: 3rem;
        }

        /* Stats Cards */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-top: 3rem;
        }

        .stat-card {
          background: white;
          padding: 2rem;
          border-radius: 20px;
          box-shadow: 0 10px 30px var(--shadow);
          transition: all 0.3s;
          border: 3px solid transparent;
        }

        .stat-card:hover {
          transform: translateY(-10px);
          border-color: var(--primary);
          box-shadow: 0 15px 40px rgba(211, 47, 47, 0.2);
        }

        .stat-label {
          font-size: 1.1rem;
          color: var(--text-light);
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .stat-value {
          font-size: 3rem;
          font-weight: 800;
          color: var(--primary);
          margin-bottom: 0.5rem;
        }

        .stat-description {
          font-size: 1.1rem;
          color: var(--text);
          line-height: 1.6;
        }

        /* Type Cards */
        .types-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 3rem;
        }

        .type-card {
          background: white;
          padding: 2.5rem;
          border-radius: 20px;
          box-shadow: 0 10px 30px var(--shadow);
          position: relative;
          overflow: hidden;
          transition: all 0.3s;
        }

        .type-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 5px;
          background: var(--gradient);
        }

        .type-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 50px rgba(211, 47, 47, 0.2);
        }

        .type-number {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 3rem;
          color: var(--primary);
          margin-bottom: 1rem;
        }

        .type-title {
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--text);
          margin-bottom: 1rem;
        }

        .type-description {
          font-size: 1.15rem;
          line-height: 1.8;
          color: var(--text-light);
        }

        /* Komplikasi Section */
        .komplikasi-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
          margin-top: 3rem;
        }

        .komplikasi-item {
          background: white;
          padding: 2rem;
          border-radius: 15px;
          box-shadow: 0 5px 20px var(--shadow);
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          transition: all 0.3s;
          border-left: 4px solid var(--primary);
        }

        .komplikasi-item:hover {
          transform: translateX(10px);
          box-shadow: 0 10px 30px rgba(211, 47, 47, 0.2);
        }

        .komplikasi-icon {
          color: var(--primary);
          flex-shrink: 0;
        }

        .komplikasi-text {
          font-size: 1rem;
          color: var(--text);
          line-height: 1.6;
          font-weight: 500;
        }

        /* Gejala Section */
        .gejala-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-top: 3rem;
        }

        .gejala-item {
          background: linear-gradient(135deg, white 0%, #fff5f5 100%);
          padding: 2rem;
          border-radius: 15px;
          box-shadow: 0 5px 20px var(--shadow);
          transition: all 0.3s;
          border: 2px solid transparent;
        }

        .gejala-item:hover {
          border-color: var(--primary);
          transform: scale(1.05);
          box-shadow: 0 10px 30px rgba(211, 47, 47, 0.2);
        }

        .gejala-item-title {
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 0.5rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .gejala-item-description {
          font-size: 1.1rem;
          color: var(--text-light);
          line-height: 1.6;
        }

        /* Pencegahan Section */
        .prevention-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          margin-top: 3rem;
        }

        .prevention-card {
          background: white;
          padding: 2rem;
          border-radius: 20px;
          box-shadow: 0 10px 30px var(--shadow);
          text-align: center;
          transition: all 0.3s;
          position: relative;
          overflow: hidden;
        }

        .prevention-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: var(--gradient);
          transform: scaleX(0);
          transition: transform 0.3s;
        }

        .prevention-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 40px rgba(211, 47, 47, 0.2);
        }

        .prevention-card:hover::before {
          transform: scaleX(1);
        }

        .prevention-icon {
          width: 80px;
          height: 80px;
          background: var(--gradient);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          color: white;
        }

        .prevention-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text);
          margin-bottom: 1rem;
        }

        .prevention-description {
          font-size: 1.15rem;
          line-height: 1.8;
          color: var(--text-light);
        }

        /* Alert Box */
        .alert-box {
          background: linear-gradient(135deg, #FFF3CD 0%, #FFF9E6 100%);
          border-left: 5px solid #FFC107;
          padding: 2rem;
          border-radius: 15px;
          margin-top: 3rem;
          display: flex;
          gap: 1.5rem;
          box-shadow: 0 5px 20px rgba(255, 193, 7, 0.2);
        }

        .alert-icon {
          color: #FF9800;
          flex-shrink: 0;
        }

        .alert-content {
          flex: 1;
        }

        .alert-title {
          font-size: 1.3rem;
          font-weight: 700;
          color: #F57C00;
          margin-bottom: 0.5rem;
        }

        .alert-text {
          font-size: 1rem;
          line-height: 1.8;
          color: var(--text);
        }

        /* Footer */
        .footer {
          background: var(--dark);
          color: white;
          padding: 3rem 2rem;
          text-align: center;
        }

        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
        }

        .footer-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 2rem;
          margin-bottom: 1rem;
          letter-spacing: 2px;
        }

        .footer-text {
          font-size: 1.1rem;
          opacity: 0.8;
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }

        .footer-bottom {
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          font-size: 0.9rem;
          opacity: 0.7;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .nav-links {
            display: none;
          }

          .hero-title {
            font-size: 3rem;
          }

          .hero-subtitle {
            font-size: 1.3rem;
          }

          .section-title {
            font-size: 2rem;
          }

          .stats-grid,
          .types-grid,
          .komplikasi-grid,
          .gejala-list,
          .prevention-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo" onClick={() => scrollToSection('home')}>
            DIABE<span className="logo-highlight">a</span>AWARE
          </div>
          <ul className="nav-links">
            <li><a className={`nav-link ${activeSection === 'home' ? 'active' : ''}`} onClick={() => scrollToSection('home')}>Home</a></li>
            <li><a className={`nav-link ${activeSection === 'pengertian' ? 'active' : ''}`} onClick={() => scrollToSection('pengertian')}>Pengertian</a></li>
            <li><a className={`nav-link ${activeSection === 'jenis' ? 'active' : ''}`} onClick={() => scrollToSection('jenis')}>Jenis</a></li>
            <li><a className={`nav-link ${activeSection === 'komplikasi' ? 'active' : ''}`} onClick={() => scrollToSection('komplikasi')}>Komplikasi</a></li>
            <li><a className={`nav-link ${activeSection === 'gejala' ? 'active' : ''}`} onClick={() => scrollToSection('gejala')}>Gejala</a></li>
            <li><a className={`nav-link ${activeSection === 'pencegahan' ? 'active' : ''}`} onClick={() => scrollToSection('pencegahan')}>Pencegahan</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <div className="hero-icon">🩸</div>
          <h1 className="hero-title">DIABEaWARE</h1>
          <h2 className="hero-subtitle">Kenali, Cegah, Kendalikan!</h2>
          <p className="hero-description">
            Diabetes bukan akhir segalanya. Dengan pengetahuan yang tepat dan gaya hidup sehat, 
            kamu bisa mengendalikan diabetes dan hidup berkualitas.
          </p>
          <button className="cta-button" onClick={() => scrollToSection('pengertian')}>
            Pelajari Lebih Lanjut
          </button>
        </div>
      </section>

      {/* Pengertian Section */}
      <section id="pengertian" className="section">
        <h2 className="section-title">
          <Activity size={40} />
          Apa Itu Diabetes?
        </h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>
          Diabetes Mellitus (DM) adalah penyakit kronis yang terjadi ketika kadar gula dalam darah 
          terlalu tinggi karena tubuh tidak memproduksi insulin yang cukup atau tidak dapat menggunakan 
          insulin dengan baik.
        </p>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">Gula Darah Puasa Normal</div>
            <div className="stat-value">70-99</div>
            <div className="stat-description">mg/dL setelah puasa 8 jam</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Sebelum Makan</div>
            <div className="stat-value">70-130</div>
            <div className="stat-description">mg/dL kadar normal</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">2 Jam Setelah Makan</div>
            <div className="stat-value">&lt;140</div>
            <div className="stat-description">mg/dL kadar normal</div>
          </div>
        </div>

        <div className="alert-box">
          <AlertTriangle size={32} className="alert-icon" />
          <div className="alert-content">
            <div className="alert-title">⚠️ Indikasi Diabetes</div>
            <div className="alert-text">
              Seseorang dicurigai mengalami diabetes jika kadar gula darah puasa mencapai <strong>126 mg/dL atau lebih</strong>, 
              atau jika 2 jam setelah makan mencapai <strong>200 mg/dL atau lebih</strong>.
            </div>
          </div>
        </div>
      </section>

      {/* Jenis Diabetes */}
      <section id="jenis" className="section" style={{ background: 'linear-gradient(180deg, #fff 0%, #fff5f5 100%)' }}>
        <h2 className="section-title">
          🧬 Jenis-Jenis Diabetes
        </h2>
        <p className="section-subtitle">
          Terdapat 3 jenis utama diabetes yang perlu kamu ketahui
        </p>

        <div className="types-grid">
          <div className="type-card">
            <div className="type-number">1</div>
            <div className="type-title">Diabetes Tipe 1</div>
            <div className="type-description">
              Terjadi karena tubuh tidak dapat memproduksi insulin sama sekali. Biasanya muncul sejak 
              usia anak-anak atau remaja dan memerlukan terapi insulin seumur hidup.
            </div>
          </div>
          <div className="type-card">
            <div className="type-number">2</div>
            <div className="type-title">Diabetes Tipe 2</div>
            <div className="type-description">
              Terjadi ketika tubuh tidak dapat menggunakan insulin secara efektif (resistensi insulin). 
              Ini adalah jenis yang paling sering terjadi dan bisa dicegah dengan gaya hidup sehat.
            </div>
          </div>
          <div className="type-card">
            <div className="type-number">3</div>
            <div className="type-title">Diabetes Gestasional</div>
            <div className="type-description">
              Terjadi pada ibu hamil dan biasanya membaik setelah melahirkan, tetapi tetap meningkatkan 
              risiko diabetes di kemudian hari.
            </div>
          </div>
        </div>
      </section>

      {/* Komplikasi */}
      <section id="komplikasi" className="section">
        <h2 className="section-title">
          <AlertTriangle size={40} />
          Komplikasi Diabetes
        </h2>
        <p className="section-subtitle">
          Jika tidak dikontrol, diabetes dapat menyebabkan berbagai komplikasi serius
        </p>

        <div className="komplikasi-grid">
          <div className="komplikasi-item">
            <Heart className="komplikasi-icon" size={28} />
            <div className="komplikasi-text">Penyakit jantung dan stroke</div>
          </div>
          <div className="komplikasi-item">
            <Eye className="komplikasi-icon" size={28} />
            <div className="komplikasi-text">Gangguan penglihatan hingga kebutaan</div>
          </div>
          <div className="komplikasi-item">
            <Activity className="komplikasi-icon" size={28} />
            <div className="komplikasi-text">Kerusakan saraf (neuropati)</div>
          </div>
          <div className="komplikasi-item">
            <AlertTriangle className="komplikasi-icon" size={28} />
            <div className="komplikasi-text">Luka kaki yang sulit sembuh</div>
          </div>
          <div className="komplikasi-item">
            <TrendingUp className="komplikasi-icon" size={28} />
            <div className="komplikasi-text">Gagal ginjal</div>
          </div>
          <div className="komplikasi-item">
            <Shield className="komplikasi-icon" size={28} />
            <div className="komplikasi-text">Gangguan sistem kekebalan tubuh</div>
          </div>
        </div>
      </section>

      {/* Gejala */}
      <section id="gejala" className="section" style={{ background: 'linear-gradient(180deg, #fff 0%, #fff5f5 100%)' }}>
        <h2 className="section-title">
          🚨 Tanda dan Gejala Diabetes
        </h2>
        <p className="section-subtitle">
          Kenali tanda-tanda awal diabetes untuk deteksi dini
        </p>

        <div className="gejala-list">
          <div className="gejala-item">
            <div className="gejala-item-title">
              💧 Sering Haus
            </div>
            <div className="gejala-item-description">
              Merasa haus terus-menerus meski sudah banyak minum
            </div>
          </div>
          <div className="gejala-item">
            <div className="gejala-item-title">
              🚽 Sering Buang Air Kecil
            </div>
            <div className="gejala-item-description">
              Terutama di malam hari, lebih sering dari biasanya
            </div>
          </div>
          <div className="gejala-item">
            <div className="gejala-item-title">
              🍽️ Mudah Lapar
            </div>
            <div className="gejala-item-description">
              Selalu merasa lapar meski sudah makan
            </div>
          </div>
          <div className="gejala-item">
            <div className="gejala-item-title">
              ⚖️ Berat Badan Turun
            </div>
            <div className="gejala-item-description">
              Turun drastis tanpa sebab yang jelas
            </div>
          </div>
          <div className="gejala-item">
            <div className="gejala-item-title">
              😴 Mudah Lelah
            </div>
            <div className="gejala-item-description">
              Merasa lemah dan kurang energi sepanjang waktu
            </div>
          </div>
          <div className="gejala-item">
            <div className="gejala-item-title">
              🩹 Luka Sulit Sembuh
            </div>
            <div className="gejala-item-description">
              Luka atau infeksi membutuhkan waktu lama untuk sembuh
            </div>
          </div>
          <div className="gejala-item">
            <div className="gejala-item-title">
              👁️ Penglihatan Kabur
            </div>
            <div className="gejala-item-description">
              Pandangan menjadi tidak jelas atau kabur
            </div>
          </div>
        </div>

        <div className="alert-box" style={{ marginTop: '3rem' }}>
          <AlertTriangle size={32} className="alert-icon" />
          <div className="alert-content">
            <div className="alert-title">Penting untuk Diingat!</div>
            <div className="alert-text">
              Jika mengalami beberapa tanda tersebut, sebaiknya segera melakukan pemeriksaan gula darah 
              ke fasilitas kesehatan terdekat.
            </div>
          </div>
        </div>
      </section>

      {/* Pencegahan */}
      <section id="pencegahan" className="section">
        <h2 className="section-title">
          <Shield size={40} />
          Cara Mengontrol dan Mencegah Diabetes
        </h2>
        <p className="section-subtitle">
          Diabetes dapat dicegah dan dikontrol dengan gaya hidup sehat
        </p>

        <div className="prevention-grid">
          <div className="prevention-card">
            <div className="prevention-icon">
              🥗
            </div>
            <div className="prevention-title">Pola Makan Sehat</div>
            <div className="prevention-description">
              Konsumsi makanan bergizi seimbang, tinggi serat, dan batasi asupan gula serta karbohidrat olahan
            </div>
          </div>
          <div className="prevention-card">
            <div className="prevention-icon">
              🏃
            </div>
            <div className="prevention-title">Rutin Berolahraga</div>
            <div className="prevention-description">
              Lakukan aktivitas fisik minimal 30 menit setiap hari seperti jalan kaki, jogging, atau bersepeda
            </div>
          </div>
          <div className="prevention-card">
            <div className="prevention-icon">
              ⚖️
            </div>
            <div className="prevention-title">Jaga Berat Badan</div>
            <div className="prevention-description">
              Pertahankan berat badan ideal sesuai tinggi badan untuk mengurangi risiko diabetes
            </div>
          </div>
          <div className="prevention-card">
            <div className="prevention-icon">
              🩺
            </div>
            <div className="prevention-title">Cek Rutin</div>
            <div className="prevention-description">
              Lakukan pemeriksaan gula darah secara berkala untuk mendeteksi dini
            </div>
          </div>
          <div className="prevention-card">
            <div className="prevention-icon">
              🚭
            </div>
            <div className="prevention-title">Hindari Rokok</div>
            <div className="prevention-description">
              Berhenti merokok karena dapat memperburuk komplikasi diabetes
            </div>
          </div>
          <div className="prevention-card">
            <div className="prevention-icon">
              🧘
            </div>
            <div className="prevention-title">Kelola Stres</div>
            <div className="prevention-description">
              Lakukan teknik relaksasi seperti meditasi, yoga, atau hobi yang menyenangkan
            </div>
          </div>
        </div>

        <div className="alert-box" style={{ marginTop: '3rem', background: 'linear-gradient(135deg, #E8F5E9 0%, #F1F8E9 100%)', borderLeft: '5px solid #4CAF50' }}>
          <Heart size={32} style={{ color: '#4CAF50' }} className="alert-icon" />
          <div className="alert-content">
            <div className="alert-title" style={{ color: '#2E7D32' }}>💪 Ingat Selalu!</div>
            <div className="alert-text">
              Semakin cepat kamu peduli terhadap kesehatan, semakin besar peluang untuk hidup sehat 
              tanpa komplikasi. Diabetes bisa dikendalikan dengan komitmen dan disiplin!
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-title">DIABEaWARE</div>
          <div className="footer-text">
            Website edukasi diabetes untuk meningkatkan kesadaran masyarakat tentang pencegahan 
            dan pengendalian diabetes mellitus.
          </div>
          <div className="footer-text">
            <strong>Sumber Informasi:</strong> Kementerian Kesehatan RI, WHO, dan berbagai literatur medis terpercaya
          </div>
          <div className="footer-bottom">
            © 2026 DIABEaWARE. Dibuat dengan ❤️ untuk kesehatan yang lebih baik.
          </div>
        </div>
      </footer>
    </div>
  );
}
