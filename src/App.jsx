import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [posts, setPosts] = useState([]);
  const [view, setView] = useState(['home']);
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(false);
  const lightImg = "/Photo2.jpg";
  const darkImg = "/black-hole.jpg";

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=6')
      .then(res => {
        if (!res.ok) throw new Error(`Network responce was not ok`);
        return res.json();
      })
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(err => console.error("Fetch error:", err));
  }, []);

  return (
    <div className={`App ${isDark ? 'dark-mode' : ''}`}>

      <header>
        <h1>React Journey 2026</h1>
        <div>
          <button className="btn" onClick={() => setView('home')}>Home</button>
          <button className="btn" onClick={() => setView('design')}>Design</button>
          <button className="btn" onClick={() => setView('coding')}>Coding</button>
        </div>
        <div>
          <button className='btn' onClick={() => setIsDark(!isDark)}>
            {isDark ? '☀️ Light Mode': '🌙 Dark Mode'}
          </button>
        </div>
      </header>

      {view === 'home' && (
      <>
      <section className="hero" style={{ backgroundImage : `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${isDark ? darkImg : lightImg})`}}>
        <div className="hero-content">
          <h1>{isDark ? 'Welcome to the Night' : 'Building the Future'}</h1>
          <p>Now powered by React and Live API Data.</p>
        </div>
      </section>

      <main>
        <h2>Latest Posts</h2>
        <div className="card-container">
          {loading ? (
            <p>Loading posts from server...</p>
          ) : (
            posts.map(post => (
              <div key={post.id} className="card">
                <h3 style={{ textTransform: 'capitalize' }}>{post.title}</h3>
                <p>{post.body}</p>
                <a href="#" className="btn" style={{marginTop: '10px'}}>Read More</a>
              </div>
            ))
          )}
        </div>
        <div className="card-container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
          marginTop: '20px'
        }}>
          <p>
            <a href="https://google.com" className="btn" style={{marginTop: '10px'}} target="_blank" rel="noopener noreferrer">Search Google</a>
          </p>
          <p>
            <button className="btn" style={{marginTop: '10px'}} onClick={(e) => {
              e.preventDefault();
              window.location.href = "mailto:caleb.degroat@gmail.com?subject=Hello from React"}}>
              Contact Us!
            </button>
          </p>
        </div>
      </main>
      </>
      )}
      {view === 'design' && (
        <main>
          <h2>Design</h2>
          <p>This is where your lesson 2 content lives now</p>
          <div className="card">
            <h3>UX/UI Principals</h3>
            <p>-Clean, semantic, and accessible code is key.</p>
          </div>
        </main>
      )}
      {view === 'coding' && (
        <main>
          <h2>Coding Roadmap</h2>
          <p>Your C++  to Web Dev track!</p>
          <div className="card">
            <h3>Coding best practice's</h3>
            <p>-Write readable, clean, and maintainable code.</p>
            <p>-Use standard style guidelines.</p>
            <p>-Use version control!</p>
            <p>-Write modular and reuseable code.</p>
            <p>-Avoid magic numbers and strings.</p>
          </div>
        </main>
      )}
      <footer style={{textAlign: 'center', padding: '20px', color: 'var(--text-main)'}}>
        <p>© 2026 React Migration In Progress</p>
      </footer>
    </div>
  )
}

export default App
