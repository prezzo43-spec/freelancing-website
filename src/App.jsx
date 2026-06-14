import { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'freelanceHubUser';
const INITIAL_USER = {
  balance: 0,
  freeBidsLeft: 5,
  paidBids: 0,
  bids: [],
  withdrawals: [],
  messages: [],
  profile: {
    name: 'Freelancer',
    bio: 'Experienced freelancer',
    rating: 0,
    reviews: 0,
    completedJobs: 0
  },
  badges: [],
  notifications: [],
  darkMode: false
};

const jobs = [
  {
    id: 1,
    title: 'Website design for a small business',
    description: 'Clean landing page, branding refresh, and responsive design. Need modern, clean aesthetics.',
    category: 'Design',
    difficulty: 'Intermediate',
    reward: 160,
    skills: ['Web Design', 'UI/UX', 'Responsive Design'],
    deadline: '14 days'
  },
  {
    id: 2,
    title: 'Mobile app UI/UX',
    description: 'Design a modern UI for a productivity mobile app with Figma mockups.',
    category: 'Design',
    difficulty: 'Advanced',
    reward: 200,
    skills: ['Mobile Design', 'Figma', 'Prototyping'],
    deadline: '21 days'
  },
  {
    id: 3,
    title: 'E-commerce store setup',
    description: 'Setup product pages, checkout flow, and marketing pages using Shopify.',
    category: 'Development',
    difficulty: 'Intermediate',
    reward: 180,
    skills: ['Shopify', 'E-commerce', 'Conversion Optimization'],
    deadline: '10 days'
  },
  {
    id: 4,
    title: 'React component library',
    description: 'Build a reusable React component library with TypeScript and Storybook.',
    category: 'Development',
    difficulty: 'Advanced',
    reward: 250,
    skills: ['React', 'TypeScript', 'Storybook'],
    deadline: '30 days'
  },
  {
    id: 5,
    title: 'Logo and branding package',
    description: 'Create a professional logo and brand guidelines for a tech startup.',
    category: 'Branding',
    difficulty: 'Beginner',
    reward: 120,
    skills: ['Logo Design', 'Branding', 'Adobe Creative Suite'],
    deadline: '7 days'
  },
  {
    id: 6,
    title: 'SEO optimization for blog',
    description: 'Optimize existing blog for SEO, improve ranking and traffic.',
    category: 'Marketing',
    difficulty: 'Intermediate',
    reward: 140,
    skills: ['SEO', 'Content Optimization', 'Analytics'],
    deadline: '14 days'
  },
  {
    id: 7,
    title: 'Video editing for YouTube channel',
    description: 'Edit 10 YouTube videos with effects, transitions, and color grading.',
    category: 'Media',
    difficulty: 'Intermediate',
    reward: 175,
    skills: ['Video Editing', 'Premiere Pro', 'Color Grading'],
    deadline: '21 days'
  },
  {
    id: 8,
    title: 'AWS infrastructure setup',
    description: 'Setup scalable AWS infrastructure with EC2, RDS, and CloudFront.',
    category: 'Development',
    difficulty: 'Advanced',
    reward: 280,
    skills: ['AWS', 'DevOps', 'Infrastructure'],
    deadline: '28 days'
  },
  {
    id: 9,
    title: 'Blog post on AI trends',
    description: 'Write a 2000-word blog post about latest AI trends and their impact on businesses.',
    category: 'Writing',
    difficulty: 'Intermediate',
    reward: 18,
    skills: ['Content Writing', 'Research', 'AI Knowledge'],
    deadline: '5 days'
  },
  {
    id: 10,
    title: 'Product description writing',
    description: 'Write compelling product descriptions for 10 e-commerce products. SEO-friendly copy required.',
    category: 'Writing',
    difficulty: 'Beginner',
    reward: 15,
    skills: ['Copywriting', 'E-commerce', 'SEO'],
    deadline: '3 days'
  },
  {
    id: 11,
    title: 'Social media captions',
    description: 'Create 20 engaging social media captions for Instagram and Facebook posts.',
    category: 'Writing',
    difficulty: 'Beginner',
    reward: 12,
    skills: ['Social Media', 'Copywriting', 'Engagement'],
    deadline: '2 days'
  },
  {
    id: 12,
    title: 'Email newsletter writing',
    description: 'Write a monthly email newsletter for SaaS startup. Include features, tips, and customer stories.',
    category: 'Writing',
    difficulty: 'Intermediate',
    reward: 20,
    skills: ['Email Marketing', 'Content Writing', 'Storytelling'],
    deadline: '4 days'
  },
  {
    id: 13,
    title: 'Meta descriptions for website',
    description: 'Write SEO-optimized meta descriptions for 30 website pages.',
    category: 'Writing',
    difficulty: 'Beginner',
    reward: 10,
    skills: ['SEO Writing', 'Copywriting'],
    deadline: '2 days'
  },
  {
    id: 14,
    title: 'Product review articles',
    description: 'Write 5 detailed product reviews (500 words each) for tech products.',
    category: 'Writing',
    difficulty: 'Intermediate',
    reward: 25,
    skills: ['Technical Writing', 'Reviews', 'Research'],
    deadline: '7 days'
  }
];

function loadUser() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return INITIAL_USER;

  try {
    const user = JSON.parse(stored);
    return { ...INITIAL_USER, ...user };
  } catch {
    return INITIAL_USER;
  }
}

function saveUser(user) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

function calculateBadges(bids) {
  const badges = [];
  const completedCount = bids.filter(b => b.status === 'Awarded').length;
  
  if (completedCount >= 1) badges.push({ name: 'First Win', icon: '🏆' });
  if (completedCount >= 5) badges.push({ name: 'Rising Star', icon: '⭐' });
  if (completedCount >= 10) badges.push({ name: 'Top Freelancer', icon: '💎' });
  
  const totalEarned = bids
    .filter(b => b.status === 'Awarded')
    .reduce((sum, b) => sum + b.reward, 0);
  
  if (totalEarned >= 500) badges.push({ name: 'Earnings Master', icon: '💰' });
  
  return badges;
}

function App() {
  const [user, setUser] = useState(loadUser);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [proposal, setProposal] = useState('');
  const [activeTab, setActiveTab] = useState('jobs');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterDifficulty, setFilterDifficulty] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [messageText, setMessageText] = useState('');

  useEffect(() => {
    saveUser(user);
  }, [user]);

  const badges = calculateBadges(user.bids);

  const selectedJob = useMemo(
    () => jobs.find((job) => job.id === selectedJobId) || null,
    [selectedJobId]
  );

  const categories = ['All', 'Design', 'Development', 'Branding', 'Marketing', 'Media', 'Writing'];
  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchCategory = filterCategory === 'All' || job.category === filterCategory;
      const matchDifficulty = filterDifficulty === 'All' || job.difficulty === filterDifficulty;
      const matchSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCategory && matchDifficulty && matchSearch;
    });
  }, [filterCategory, filterDifficulty, searchTerm]);

  const completedJobsCount = user.bids.filter(b => b.status === 'Awarded').length;
  const totalEarned = user.bids
    .filter(b => b.status === 'Awarded')
    .reduce((sum, b) => sum + b.reward, 0);
  const canWithdraw = user.balance >= 100;
  const freeBidsLabel = user.freeBidsLeft > 0 ? `${user.freeBidsLeft}` : '0';

  function handleBuyBids() {
    if (!window.confirm('Buy 50 bids for $10 USD?')) return;

    setUser((current) => ({
      ...current,
      paidBids: current.paidBids + 50,
      notifications: [
        ...current.notifications,
        { id: Date.now(), message: 'Purchased 50 bid credits!', type: 'success' }
      ]
    }));
    window.alert('Purchased 50 bid credits. Use them when free bids are gone.');
  }

  function handleWithdraw() {
    if (!canWithdraw) {
      window.alert('You must have at least $100 USD to withdraw.');
      return;
    }

    const amount = window.prompt('Enter withdrawal amount (minimum $100):', '100');
    if (!amount) return;

    const parsed = Number(amount);
    if (Number.isNaN(parsed) || parsed < 100) {
      window.alert('Enter a valid amount of at least $100.');
      return;
    }
    if (parsed > user.balance) {
      window.alert('Withdrawal exceeds available balance.');
      return;
    }

    setUser((current) => ({
      ...current,
      balance: current.balance - parsed,
      withdrawals: [
        {
          amount: parsed,
          date: new Date().toLocaleString(),
          status: 'Processing'
        },
        ...current.withdrawals
      ],
      notifications: [
        ...current.notifications,
        { id: Date.now(), message: `Withdrawal of $${parsed} requested!`, type: 'success' }
      ]
    }));
    window.alert(`Withdrawal request created for $${parsed.toFixed(2)}.`);
  }

  function handleBidSubmit(event) {
    event.preventDefault();
    if (!selectedJob) return;

    const trimmed = proposal.trim();
    if (trimmed.length < 20) {
      window.alert('Please enter at least 20 characters explaining why you should win the job.');
      return;
    }

    if (user.freeBidsLeft <= 0 && user.paidBids <= 0) {
      window.alert('No bids left. Buy a new bid package to continue bidding.');
      return;
    }

    const usedBidType = user.freeBidsLeft > 0 ? 'free' : 'paid';
    setUser((current) => ({
      ...current,
      freeBidsLeft: usedBidType === 'free' ? current.freeBidsLeft - 1 : current.freeBidsLeft,
      paidBids: usedBidType === 'paid' ? current.paidBids - 1 : current.paidBids,
      bids: [
        {
          id: Date.now(),
          jobId: selectedJob.id,
          title: selectedJob.title,
          proposal: trimmed,
          usedBidType,
          status: 'Submitted',
          reward: selectedJob.reward,
          submittedAt: new Date().toLocaleString()
        },
        ...current.bids
      ],
      notifications: [
        ...current.notifications,
        { id: Date.now(), message: `Bid submitted for "${selectedJob.title}"`, type: 'info' }
      ]
    }));

    setProposal('');
    setSelectedJobId(null);
    window.alert('Bid submitted successfully.');
  }

  function handleAwardBid(bidId) {
    setUser((current) => {
      const bids = current.bids.map((bid) => {
        if (bid.id !== bidId || bid.status !== 'Submitted') return bid;

        return {
          ...bid,
          status: 'Awarded',
          awardedAt: new Date().toLocaleString()
        };
      });

      const awardedBid = current.bids.find((bid) => bid.id === bidId);
      if (!awardedBid || awardedBid.status !== 'Submitted') return current;

      return {
        ...current,
        balance: current.balance + awardedBid.reward,
        bids,
        notifications: [
          ...current.notifications,
          { id: Date.now(), message: `Congratulations! Bid awarded. +$${awardedBid.reward}`, type: 'success' }
        ]
      };
    });
  }

  function handleSendMessage(freelancerId) {
    if (!messageText.trim()) return;

    setUser((current) => ({
      ...current,
      messages: [
        ...current.messages,
        {
          id: Date.now(),
          to: freelancerId,
          text: messageText,
          timestamp: new Date().toLocaleString()
        }
      ]
    }));

    setMessageText('');
    window.alert('Message sent successfully.');
  }

  function toggleDarkMode() {
    setUser((current) => ({
      ...current,
      darkMode: !current.darkMode
    }));
  }

  return (
    <div className={`app-shell ${user.darkMode ? 'dark-mode' : ''}`}>
      <header className="hero">
        <div className="hero-content">
          <div>
            <p className="eyebrow">Freelance Hub</p>
            <h1>Bid, earn, and withdraw from your dashboard</h1>
            <p className="hero-copy">
              Get 5 free bids each month, buy extra bids for $10 USD, and withdraw when your balance is $100 or more.
            </p>
          </div>
          <button className="theme-toggle" onClick={toggleDarkMode} title="Toggle dark mode">
            {user.darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      <main className="container">
        {/* Notifications */}
        {user.notifications.length > 0 && (
          <div className="notifications">
            {user.notifications.slice(0, 3).map((notif) => (
              <div key={notif.id} className={`notification ${notif.type}`}>
                {notif.message}
              </div>
            ))}
          </div>
        )}

        {/* Stats Card */}
        <section className="card stats-card">
          <div>
            <span>Balance</span>
            <strong>${user.balance.toFixed(2)}</strong>
          </div>
          <div>
            <span>Free bids left</span>
            <strong>{freeBidsLabel}</strong>
          </div>
          <div>
            <span>Paid bids</span>
            <strong>{user.paidBids}</strong>
          </div>
          <div>
            <span>Jobs completed</span>
            <strong>{completedJobsCount}</strong>
          </div>
          <div>
            <span>Total earned</span>
            <strong>${totalEarned.toFixed(2)}</strong>
          </div>
          <div className="actions-row">
            <button onClick={handleBuyBids}>Buy 50 bids for $10</button>
            <button className="secondary" onClick={handleWithdraw}>Withdraw</button>
          </div>
          <p className="help-text">Withdrawals are allowed only when your balance is at least $100 USD.</p>
        </section>

        {/* Badges Section */}
        {badges.length > 0 && (
          <section className="card badges-card">
            <h2>Your Achievements</h2>
            <div className="badges-grid">
              {badges.map((badge) => (
                <div key={badge.name} className="badge">
                  <span className="badge-icon">{badge.icon}</span>
                  <span className="badge-name">{badge.name}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tabs */}
        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'jobs' ? 'active' : ''}`}
            onClick={() => setActiveTab('jobs')}
          >
            📋 Available Jobs
          </button>
          <button 
            className={`tab ${activeTab === 'bids' ? 'active' : ''}`}
            onClick={() => setActiveTab('bids')}
          >
            🎯 My Bids ({user.bids.length})
          </button>
          <button 
            className={`tab ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            👤 Profile
          </button>
          <button 
            className={`tab ${activeTab === 'withdrawals' ? 'active' : ''}`}
            onClick={() => setActiveTab('withdrawals')}
          >
            💸 Withdrawals
          </button>
          <button 
            className={`tab ${activeTab === 'deposit' ? 'active' : ''}`}
            onClick={() => setActiveTab('deposit')}
          >
            💳 Add Funds
          </button>
        </div>

        {/* Jobs Tab */}
        {activeTab === 'jobs' && (
          <>
            <section className="card search-filter-card">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search jobs by title or skill..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>
              <div className="filter-group">
                <label>
                  Category:
                  <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Difficulty:
                  <select value={filterDifficulty} onChange={(e) => setFilterDifficulty(e.target.value)}>
                    {difficulties.map(diff => (
                      <option key={diff} value={diff}>{diff}</option>
                    ))}
                  </select>
                </label>
              </div>
              <p className="filter-results">{filteredJobs.length} jobs found</p>
            </section>

            <section className="card jobs-card">
              <h2>Open jobs</h2>
              <div className="jobs-grid">
                {filteredJobs.length === 0 ? (
                  <p className="empty-state">No jobs match your filters.</p>
                ) : (
                  filteredJobs.map((job) => (
                    <article key={job.id} className="job-card">
                      <div className="job-header">
                        <h3>{job.title}</h3>
                        <span className={`badge-category ${job.category.toLowerCase()}`}>{job.category}</span>
                        <span className={`badge-difficulty ${job.difficulty.toLowerCase()}`}>{job.difficulty}</span>
                      </div>
                      <p>{job.description}</p>
                      <div className="job-meta">
                        <span>⏱️ {job.deadline}</span>
                        <span>📌 {job.skills.join(', ')}</span>
                      </div>
                      <div className="job-footer">
                        <span className="reward">${job.reward} reward</span>
                        <button onClick={() => setSelectedJobId(job.id)}>Bid now</button>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </section>

            {selectedJob && (
              <section className="card bid-card">
                <h2>Submit a bid for</h2>
                <h3>{selectedJob.title}</h3>
                <div className="job-details">
                  <p><strong>Category:</strong> {selectedJob.category}</p>
                  <p><strong>Difficulty:</strong> {selectedJob.difficulty}</p>
                  <p><strong>Deadline:</strong> {selectedJob.deadline}</p>
                  <p><strong>Required Skills:</strong> {selectedJob.skills.join(', ')}</p>
                </div>
                <form onSubmit={handleBidSubmit}>
                  <label>
                    Why should you be awarded this job?
                    <textarea
                      value={proposal}
                      onChange={(event) => setProposal(event.target.value)}
                      placeholder="Describe your experience and why you're the best fit."
                    />
                  </label>
                  <div className="form-actions">
                    <button type="submit">Submit bid</button>
                    <button type="button" className="secondary" onClick={() => setSelectedJobId(null)}>
                      Cancel
                    </button>
                  </div>
                </form>
              </section>
            )}
          </>
        )}

        {/* Bids Tab */}
        {activeTab === 'bids' && (
          <section className="card bids-card">
            <div className="section-header">
              <h2>My bids</h2>
              <p>Track proposals and award status.</p>
            </div>
            {user.bids.length === 0 ? (
              <p className="empty-state">You haven't placed any bids yet.</p>
            ) : (
              <div className="bid-list">
                {user.bids.map((bid) => (
                  <article key={bid.id} className="bid-item">
                    <div>
                      <h3>{bid.title}</h3>
                      <p>{bid.proposal}</p>
                      <p className="meta">
                        <span>{bid.usedBidType === 'free' ? 'Free bid' : 'Paid bid'}</span>
                        <span>{bid.submittedAt}</span>
                        <span className="reward-meta">+${bid.reward}</span>
                      </p>
                    </div>
                    <div className="bid-actions">
                      <span className={`status ${bid.status.toLowerCase()}`}>{bid.status}</span>
                      {bid.status === 'Submitted' && (
                        <button className="small" onClick={() => handleAwardBid(bid.id)}>
                          Mark awarded
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <section className="card profile-card">
            <h2>Your Profile</h2>
            <div className="profile-info">
              <div className="profile-header">
                <div className="profile-avatar">👤</div>
                <div className="profile-details">
                  <h3>{user.profile.name}</h3>
                  <p>{user.profile.bio}</p>
                  <div className="profile-stats">
                    <span>⭐ {user.profile.rating} rating • {user.profile.reviews} reviews</span>
                    <span>✅ {completedJobsCount} completed jobs</span>
                  </div>
                </div>
              </div>
              {badges.length > 0 && (
                <div className="profile-badges">
                  <h4>Badges</h4>
                  <div className="badges-inline">
                    {badges.map(b => (
                      <span key={b.name} className="badge-small">{b.icon} {b.name}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Withdrawals Tab */}
        {activeTab === 'withdrawals' && (
          <section className="card withdrawals-card">
            <h2>Recent withdrawals</h2>
            {user.withdrawals.length === 0 ? (
              <p className="empty-state">No withdrawals have been requested yet.</p>
            ) : (
              <ul className="withdrawal-list">
                {user.withdrawals.map((item, index) => (
                  <li key={index} className="withdrawal-item">
                    <div>
                      <strong>${item.amount.toFixed(2)}</strong>
                      <span>{item.date}</span>
                    </div>
                    <span className={`status ${item.status?.toLowerCase()}`}>{item.status || 'Completed'}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* Deposit Tab */}
        {activeTab === 'deposit' && (
          <section className="card deposit-card">
            <h2>💳 Recharge Your Bids</h2>
            <div className="deposit-content">
              <p className="deposit-description">Click the button below to add funds to your account and purchase more bids to submit proposals on projects.</p>
              <div className="current-balance">
                <span className="balance-label">Current Balance:</span>
                <span className="balance-amount">${user.balance.toFixed(2)}</span>
              </div>
              <div className="current-bids">
                <span className="bids-label">Available Bids:</span>
                <span className="bids-amount">{user.freeBidsLeft + user.paidBids}</span>
              </div>
              <a href="https://shujaapay.me/pay/58831b7aR" target="_blank" rel="noopener noreferrer" className="payment-button">
                💳 Pay Now - Recharge Bids
              </a>
              <p className="payment-note">You will be redirected to our secure payment portal. After successful payment, your account will be credited instantly.</p>
            </div>
          </section>
        )}

        {/* Analytics Section */}
        <section className="card analytics-card">
          <h2>📊 Your Statistics</h2>
          <div className="analytics-grid">
            <div className="stat">
              <span className="stat-label">Bids Submitted</span>
              <span className="stat-value">{user.bids.length}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Success Rate</span>
              <span className="stat-value">
                {user.bids.length > 0 
                  ? `${Math.round((completedJobsCount / user.bids.length) * 100)}%`
                  : 'N/A'
                }
              </span>
            </div>
            <div className="stat">
              <span className="stat-label">Avg Reward/Job</span>
              <span className="stat-value">
                ${completedJobsCount > 0 ? (totalEarned / completedJobsCount).toFixed(0) : '0'}
              </span>
            </div>
            <div className="stat">
              <span className="stat-label">Bids Remaining</span>
              <span className="stat-value">{user.freeBidsLeft + user.paidBids}</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
