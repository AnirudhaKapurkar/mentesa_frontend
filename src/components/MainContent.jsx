const MainContent = () => {
  return (
    <div className="main-content">
      <div className="user-profile">
        <div className="avatar">
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
      </div>

      <div className="content-center">
        <h1 className="brand-title">mentesa</h1>
        
        <div className="input-container">
          <input
            type="text"
            placeholder="Name the bots..."
            className="input-field"
          />
          
          <textarea
            placeholder="description"
            className="textarea-field"
          />
        </div>
      </div>

      <footer className="footer">
        © 2025 Mentesa. All rights reserved.
      </footer>
    </div>
  );
};

export default MainContent;