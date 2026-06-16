import React from 'react';

export default function FindWork({ 
  jobs, totalBids, selectedJob, setSelectedJob, proposal, setProposal, onBidSubmit 
}) {
  if (selectedJob) {
    return (
      <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl">
        <button 
          onClick={() => setSelectedJob(null)}
          className="text-gray-500 hover:text-gray-900 text-sm font-medium mb-6 flex items-center gap-1"
        >
          ← Back to jobs
        </button>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedJob.title}</h2>
        <div className="flex gap-4 text-sm text-gray-600 mb-8 pb-8 border-b border-gray-100">
          <span className="font-semibold text-gray-900">${selectedJob.reward} Budget</span>
          <span>•</span>
          <span>{selectedJob.category}</span>
        </div>

        <form onSubmit={onBidSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Cover Letter / Proposal</label>
            <p className="text-sm text-gray-500 mb-3">Introduce yourself and explain why you're the strongest candidate.</p>
            <textarea 
              rows="6"
              value={proposal}
              onChange={(e) => setProposal(e.target.value)}
              placeholder="Hi, I'm a perfect fit for this project because..."
              className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all resize-none"
            ></textarea>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-xl flex items-center justify-between border border-gray-200">
            <span className="text-sm text-gray-600 font-medium">Bids required: <strong className="text-gray-900">1</strong></span>
            <span className="text-sm text-gray-600 font-medium">Your balance: <strong className={totalBids > 0 ? "text-blue-600" : "text-red-600"}>{totalBids}</strong></span>
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-md transition-colors text-lg"
          >
            Submit Proposal
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end">
        <h2 className="text-2xl font-bold text-gray-900">Latest Opportunities</h2>
        <span className="text-sm font-medium text-gray-500 bg-white px-3 py-1 rounded-full border border-gray-200">
          {totalBids} Bids Available
        </span>
      </div>
      
      <div className="grid gap-4">
        {jobs.map((job) => (
          <div 
            key={job.id} 
            className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:border-blue-300 transition-colors group cursor-pointer" 
            onClick={() => setSelectedJob(job)}
          >
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-gray-100 text-gray-600">{job.category}</span>
                  <span className="text-xs text-gray-400">Ends in {job.deadline}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{job.title}</h3>
                <div className="flex flex-wrap gap-2 mt-3">
                  {job.skills.map(skill => (
                    <span key={skill} className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-md">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-2xl font-bold text-gray-900">${job.reward}</p>
                <p className="text-sm text-gray-500 mb-3">Fixed Price</p>
                <button className="w-full sm:w-auto bg-gray-900 hover:bg-gray-800 text-white px-5 py-2 rounded-lg font-medium transition-colors">
                  Draft Proposal
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}