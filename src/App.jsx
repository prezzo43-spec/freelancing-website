import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Overview from './views/Overview';
import FindWork from './views/FindWork';
import Deposit from './views/Deposit';

const INITIAL_USER = {
  name: 'Malik',
  balance: 0,
  freeBidsLeft: 5,
  paidBids: 0,
  completedJobs: 12,
  rating: 4.9,
};

const AVAILABLE_JOBS = [
  { id: 1, title: 'E-commerce store setup', category: 'Development', reward: 180, deadline: '10 days', skills: ['Shopify', 'React'] },
  { id: 2, title: 'Mobile app UI/UX', category: 'Design', reward: 200, deadline: '21 days', skills: ['Figma', 'Prototyping'] },
  { id: 3, title: 'AWS infrastructure setup', category: 'DevOps', reward: 280, deadline: '28 days', skills: ['AWS', 'EC2', 'RDS'] },
];

export default function App() {
  const [user, setUser] = useState(INITIAL_USER);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedJob, setSelectedJob] = useState(null);
  const [proposal, setProposal] = useState('');

  const totalBids = user.freeBidsLeft + user.paidBids;

  const handleBidSubmit = (e) => {
    e.preventDefault();
    if (totalBids <= 0) {
      alert("You're out of bids! Please top up your account to continue pitching.");
      setActiveTab('deposit');
      return;
    }
    if (proposal.length < 20) {
      alert("Please provide a more detailed proposal (min 20 characters).");
      return;
    }

    setUser((prev) => ({
      ...prev,
      freeBidsLeft: prev.freeBidsLeft > 0 ? prev.freeBidsLeft - 1 : 0,
      paidBids: prev.freeBidsLeft === 0 ? prev.paidBids - 1 : prev.paidBids,
    }));

    alert(`Success! Your bid for "${selectedJob.title}" has been submitted.`);
    setSelectedJob(null);
    setProposal('');
    setActiveTab('dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <Navbar userName={user.name} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8">
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          setSelectedJob={setSelectedJob} 
        />

        <section className="flex-1 min-w-0">
          {activeTab === 'dashboard' && (
            <Overview user={user} totalBids={totalBids} setActiveTab={setActiveTab} />
          )}

          {activeTab === 'jobs' && (
            <FindWork 
              jobs={AVAILABLE_JOBS}
              totalBids={totalBids}
              selectedJob={selectedJob}
              setSelectedJob={setSelectedJob}
              proposal={proposal}
              setProposal={setProposal}
              onBidSubmit={handleBidSubmit}
            />
          )}

          {activeTab === 'deposit' && <Deposit />}
        </section>
      </main>
    </div>
  );
}