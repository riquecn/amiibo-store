import './footer.module.css'

function Footer() {

  return (
    <>
    <footer>
    <p>
      Made by  <b> Henrique Costa</b>! Connect with me:
      </p>
      <div className="social-links">
        <a href="https://www.linkedin.com/in/henriquencosta/" target="_blank" rel="noopener noreferrer">
          💼 LinkedIn
        </a>
        <a href="https://github.com/riquecn" target="_blank" rel="noopener noreferrer">
          🖥️ GitHub
        </a>
        <a href="https://www.instagram.com/rique.cn/" target="_blank" rel="noopener noreferrer">
          📸 Instagram
        </a>
      </div>
        <p className='footer'>📞 +55 71 99371-3311</p>
        <p className='copyright'>© Amiibo Store</p>
    </footer>
    </>
  )
}

export default Footer