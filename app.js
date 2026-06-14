const userKey = 'freelanceHubUser';
const defaultUser = {
  balance: 0,
  freeBidsLeft: 5,
  paidBids: 0,
  bids: [],
  withdrawals: []
};

const jobs = [
  {
    id: 1,
    title: 'Website design for a small business',
    description: 'We need a clean landing page and branding refresh for a local service provider.'
  },
  {
    id: 2,
    title: 'Mobile app UI/UX',
    description: 'Design the UI for a new mobile productivity app with modern visuals.'
  }
];

const balanceEl = document.getElementById('balance');
const freeBidsEl = document.getElementById('freeBids');
const paidBidsEl = document.getElementById('paidBids');
const bidsListEl = document.getElementById('bidsList');
const bidFormCard = document.getElementById('bidFormCard');
const bidForm = document.getElementById('bidForm');
const jobIdInput = document.getElementById('jobId');
const jobTitleInput = document.getElementById('jobTitle');
const proposalInput = document.getElementById('proposal');
const buyBidsButton = document.getElementById('buyBidsButton');
const withdrawButton = document.getElementById('withdrawButton');
const cancelBidButton = document.getElementById('cancelBid');
const bidNowButtons = document.querySelectorAll('.bidNowButton');

let user = loadUser();
render();

bidNowButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const jobCard = button.closest('.job');
    const jobId = parseInt(jobCard.dataset.jobId, 10);
    const job = jobs.find((item) => item.id === jobId);
    openBidForm(job);
  });
});

buyBidsButton.addEventListener('click', () => {
  const confirmed = confirm('Buy 50 bids for $10? This will add 50 paid bids to your account.');
  if (!confirmed) return;

  user.paidBids += 50;
  saveUser();
  render();
  alert('You purchased 50 bids. Use them to submit proposals when free bids are finished.');
});

withdrawButton.addEventListener('click', () => {
  if (user.balance < 100) {
    alert('You need at least $100 to withdraw.');
    return;
  }

  const amount = prompt('Enter withdrawal amount (minimum $100):', '100');
  if (!amount) return;
  const numericAmount = Number(amount);
  if (Number.isNaN(numericAmount) || numericAmount < 100) {
    alert('Invalid withdrawal amount. You must withdraw at least $100.');
    return;
  }
  if (numericAmount > user.balance) {
    alert('You do not have enough balance to withdraw that amount.');
    return;
  }

  user.balance -= numericAmount;
  user.withdrawals.push({ amount: numericAmount, date: new Date().toISOString() });
  saveUser();
  render();
  alert(`Withdrawal requested for $${numericAmount}.`);
});

bidForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const jobId = Number(jobIdInput.value);
  const proposal = proposalInput.value.trim();
  const job = jobs.find((item) => item.id === jobId);

  if (!job || !proposal) {
    alert('Please select a job and write a proposal.');
    return;
  }

  if (proposal.length < 20) {
    alert('Please provide at least 20 characters describing why you should win this job.');
    return;
  }

  if (user.freeBidsLeft <= 0 && user.paidBids <= 0) {
    alert('You have no bids left. Buy a pack of 50 bids to continue bidding.');
    return;
  }

  const usedBidType = user.freeBidsLeft > 0 ? 'free' : 'paid';
  if (usedBidType === 'free') {
    user.freeBidsLeft -= 1;
  } else {
    user.paidBids -= 1;
  }

  user.bids.unshift({
    jobId,
    title: job.title,
    proposal,
    usedBidType,
    submittedAt: new Date().toISOString(),
    status: 'Submitted'
  });

  saveUser();
  closeBidForm();
  render();
  alert('Your bid was submitted successfully.');
});

cancelBidButton.addEventListener('click', closeBidForm);

function loadUser() {
  const stored = localStorage.getItem(userKey);
  if (!stored) {
    localStorage.setItem(userKey, JSON.stringify(defaultUser));
    return { ...defaultUser };
  }

  try {
    return { ...defaultUser, ...JSON.parse(stored) };
  } catch (error) {
    localStorage.setItem(userKey, JSON.stringify(defaultUser));
    return { ...defaultUser };
  }
}

function saveUser() {
  localStorage.setItem(userKey, JSON.stringify(user));
}

function render() {
  balanceEl.textContent = `$${user.balance.toFixed(2)}`;
  freeBidsEl.textContent = user.freeBidsLeft;
  paidBidsEl.textContent = user.paidBids;
  renderBids();
}

function renderBids() {
  bidsListEl.innerHTML = '';
  if (user.bids.length === 0) {
    bidsListEl.innerHTML = '<li>No bids submitted yet.</li>';
    return;
  }

  user.bids.forEach((bid) => {
    const li = document.createElement('li');
    const date = new Date(bid.submittedAt).toLocaleString();
    li.innerHTML = `
      <strong>${bid.title}</strong>
      <p>${bid.proposal}</p>
      <p><em>Used ${bid.usedBidType} bid · ${date}</em></p>
      <p>Status: ${bid.status}</p>
    `;
    bidsListEl.appendChild(li);
  });
}

function openBidForm(job) {
  bidFormCard.classList.remove('hidden');
  jobIdInput.value = job.id;
  jobTitleInput.value = job.title;
  proposalInput.value = '';
  proposalInput.focus();
}

function closeBidForm() {
  bidFormCard.classList.add('hidden');
  jobIdInput.value = '';
  jobTitleInput.value = '';
  proposalInput.value = '';
}
