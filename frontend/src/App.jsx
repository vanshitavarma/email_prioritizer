import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEmails();
  }, []);

  const fetchEmails = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/emails');
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      
      // If no real emails, check if we should show mock data
      if (data.length === 0) {
        const mockRes = await fetch('http://localhost:5000/api/emails/mock');
        const mockData = await mockRes.json();
        setEmails(mockData);
      } else {
        setEmails(data);
      }
      setError(null);
    } catch (error) {
      console.error('Error fetching emails:', error);
      setError('Could not connect to backend. Make sure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  const syncWithGmail = () => {
    // Direct link to backend auth
    window.location.href = 'http://localhost:5000/auth/google';
  };

  return (
    <div className="container">
      <header>
        <div className="logo-section">
          <h1>Email Prioritizer</h1>
          <p className="subtitle">AI-powered inbox intelligence</p>
        </div>
        <button onClick={syncWithGmail} className="sync-btn">
          <span>⚡</span> Sync with Gmail
        </button>
      </header>

      <main>
        {error && <div className="error-banner">{error}</div>}
        
        {loading ? (
          <div className="loading">
            <div className="loader"></div>
            <p>Scanning your inbox...</p>
          </div>
        ) : emails.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📧</div>
            <h2>Your inbox is empty (or not synced)</h2>
            <p>Connect your Gmail account to see your emails prioritized by importance.</p>
            <button onClick={syncWithGmail} className="secondary-btn">Get Started</button>
          </div>
        ) : (
          <div className="email-list">
            {emails.map((email) => (
              <div key={email._id} className="email-card">
                <div className="email-main">
                  <div className="email-header">
                    <span className="sender">{email.sender}</span>
                    <span className="date">{new Date(email.date).toLocaleDateString()}</span>
                  </div>
                  <h3 className="subject">{email.subject}</h3>
                  <p className="snippet">{email.snippet}</p>
                </div>
                <div className="email-sidebar">
                  <div className={`priority-badge badge-${email.priority?.toLowerCase()}`}>
                    {email.priority}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default App
