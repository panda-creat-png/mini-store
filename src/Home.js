import React from 'react'
import homepage from './data'
import image from './img/finally.jpg'
import { Link } from 'react-router-dom'

// ICONS PRO
import { FaShoppingCart, FaArrowRight } from 'react-icons/fa'
import { MdOutlineShoppingBag } from 'react-icons/md'

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    padding: '2rem',
    marginTop: 60,
    minHeight: '100vh',
    gap: '2rem',
    backgroundColor: '#f5f5f5',
  },

  hero: {
    width: '100%',
    height: 420,
    position: 'relative',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },

  heroImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: 25,
    filter: 'brightness(0.85)',
  },

  heroText: {
    position: 'absolute',
    fontSize: 28,
    fontWeight: 800,
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    textShadow: '0 5px 20px rgba(0,0,0,.6)',
  },

  title: {
    fontSize: 26,
    fontWeight: 700,
  },

  card: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '2rem',
    padding: '1.5rem',
    borderRadius: 25,
    backgroundColor: '#fff',
    boxShadow: '0 15px 30px rgba(0,0,0,.15)',
    alignItems: 'center',
    transition: '0.3s',
  },

  image: {
    width: 250,
    height: 250,
    objectFit: 'contain',
    flex: '1 0 10rem',
  },

  content: {
    flex: '1 0 10rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    alignItems: 'center',
    textAlign: 'center',
  },

  button: {
    textDecoration: 'none',
    backgroundColor: '#000',
    color: '#fff',
    padding: '12px 26px',
    borderRadius: 30,
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    fontWeight: 600,
    fontSize: 16,
    letterSpacing: 0.5,
    transition: '0.3s',
  },

  footer: {
    textAlign: 'center',
    fontSize: 14,
    marginTop: '2rem',
    color: '#555',
  },
}

const Home = () => {
  return (
    <div style={styles.container}>

      {/* HERO SECTION */}
      <div style={styles.hero}>
        <img src={image} alt="hero" style={styles.heroImg} />
        <p style={styles.heroText}>
          <MdOutlineShoppingBag size={34} />
          Get Unlimited Shopping Experience
        </p>
      </div>

      <h1 style={styles.title}>
        Products & <span style={{ color: 'red' }}>Details</span>
      </h1>

      {/* PRODUCTS */}
      {homepage.map((item, index) => (
        <div key={index} style={styles.card}>
          <img src={item.url} alt={item.alt} style={styles.image} />

          <div style={styles.content}>
            <p>{item.content}</p>

            <Link to={item.alt} style={styles.button}>
              <FaShoppingCart size={18} />
              Shop Now
              <FaArrowRight size={16} />
            </Link>
          </div>
        </div>
      ))}

      {/* FOOTER */}
      <div style={styles.footer}>
        © {new Date().getFullYear()} – Built with ❤️  
        <br />
        <Link to="https://github.com/panda-creat-png" style={{ color: '#000', textDecoration: 'none' }}>
          PANDA BLRX
        </Link>
      </div>

    </div>
  )
}

export default Home
