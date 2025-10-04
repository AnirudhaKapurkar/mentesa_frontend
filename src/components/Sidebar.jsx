import { useState } from 'react';

const Sidebar = () => {
  const [manageBotExpanded, setManageBotExpanded] = useState(false);
  const [chatBotExpanded, setChatBotExpanded] = useState(false);

  return (
    <>
      <div className="logo">Mentesa AI</div>

      <button className="create-bot-btn">
        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Create Bot
      </button>

      <nav style={{ flex: 1, overflowY: 'auto' }}>
        {/* Manage Bot Section */}
        <div className="nav-section">
          <button
            className="nav-button"
            onClick={() => setManageBotExpanded(!manageBotExpanded)}
          >
            <span>manage bot</span>
            <svg
              style={{ transform: manageBotExpanded ? 'rotate(180deg)' : 'none' }}
              width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {manageBotExpanded && (
            <div className="nav-links">
              <a href="#" className="nav-link">bot 1</a>
              <a href="#" className="nav-link">bot 2</a>
              <a href="#" className="nav-link">bot 3</a>
            </div>
          )}
        </div>

        {/* Chat with Bot Section */}
        <div className="nav-section">
          <button
            className="nav-button"
            onClick={() => setChatBotExpanded(!chatBotExpanded)}
          >
            <span>chat with bot</span>
            <svg
              style={{ transform: chatBotExpanded ? 'rotate(180deg)' : 'none' }}
              width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {chatBotExpanded && (
            <div className="nav-links">
              <a href="#" className="nav-link">bot 1</a>
              <a href="#" className="nav-link">bot 2</a>
              <a href="#" className="nav-link">bot 3</a>
            </div>
          )}
        </div>
      </nav>

      <div className="bottom-links">
        <a href="#" className="nav-link">settings</a>
        <a href="#" className="nav-link">about mentesa</a>
      </div>
    </>
  );
};

export default Sidebar;