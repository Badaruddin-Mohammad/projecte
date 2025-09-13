// ----------------------
// Dummy Transaction Data
// ----------------------
const transactions = [
  { date: "2025-08-01", description: "Grocery Store", amount: -5423.00, status: "Completed" },
  { date: "2025-08-05", description: "Cashback Reward", amount: 500.00, status: "Completed" },
  { date: "2025-08-10", description: "Online Shopping", amount: -12045.75, status: "Pending" },
];

// ----------------------
// Application Form Logic (apply.html)
// ----------------------
const applicationForm = document.getElementById('applicationForm');
const msgDiv = document.getElementById('msg');

if (applicationForm) {
  applicationForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const newApp = {
      name: document.getElementById('fullName').value.trim(),
      email: document.getElementById('email').value.trim(),
      income: Number(document.getElementById('income').value),
      creditLimit: Number(document.getElementById('creditLimit').value),
      status: 'Pending',
    };

    if (!newApp.name || !newApp.email || isNaN(newApp.income) || isNaN(newApp.creditLimit)) {
      msgDiv.textContent = "Please fill all fields correctly.";
      return;
    }

    const applications = JSON.parse(localStorage.getItem('applications')) || [];
    applications.push(newApp);
    localStorage.setItem('applications', JSON.stringify(applications));

    msgDiv.textContent = "Application submitted successfully!";
    applicationForm.reset();
  });
}

// ----------------------
// Dashboard Logic (dashboard.html)
// ----------------------
const applicationsTableBody = document.querySelector('#applicationsTable tbody');
if (applicationsTableBody) {
  const applications = JSON.parse(localStorage.getItem('applications')) || [];

  applicationsTableBody.innerHTML = applications.map(app => `
    <tr>
      <td>${app.name}</td>
      <td>${app.email}</td>
      <td>₹${Number(app.income).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
      <td>₹${Number(app.creditLimit).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
      <td>${app.status}</td>
    </tr>
  `).join('');
}

// ----------------------
// Transaction Logic (transactions.html)
// ----------------------
const transactionsTableBody = document.querySelector('#transactionsTable tbody');
if (transactionsTableBody) {
  transactionsTableBody.innerHTML = transactions.map(txn => `
    <tr>
      <td>${txn.date}</td>
      <td>${txn.description}</td>
      <td>${txn.amount < 0 ? '-' : ''}₹${Math.abs(txn.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
      <td>${txn.status}</td>
    </tr>
  `).join('');
}

// ----------------------
// Notification Badge (All Pages)
// ----------------------
function updateNotificationBadge() {
  const notifBadge = document.getElementById('notifBadge');
  if (!notifBadge) return;

  const notifications = JSON.parse(localStorage.getItem('notifications')) || [];
  const count = notifications.length;

  if (count > 0) {
    notifBadge.textContent = count;
    notifBadge.style.display = 'inline-block';
  } else {
    notifBadge.style.display = 'none';
  }
}

// ----------------------
// Auto Pay Toggle (dashboard.html)
// ----------------------
const autoPayToggle = document.getElementById('autoPayToggle');

if (autoPayToggle) {
  const autoPayEnabled = localStorage.getItem('autoPayEnabled') === 'true';
  autoPayToggle.checked = autoPayEnabled;

  autoPayToggle.addEventListener('change', () => {
    const isEnabled = autoPayToggle.checked;
    localStorage.setItem('autoPayEnabled', isEnabled);

    if (isEnabled) {
      const notifications = JSON.parse(localStorage.getItem('notifications')) || [];
      notifications.push({
        type: "Auto Pay",
        message: "Auto Pay enabled. ₹X will be deducted on the 3rd of each month based on your credit usage.",
        date: new Date().toLocaleDateString()
      });
      localStorage.setItem('notifications', JSON.stringify(notifications));
      alert("Auto Pay has been enabled and notification sent.");
    } else {
      alert("Auto Pay disabled.");
    }

    updateNotificationBadge(); // Refresh badge
  });
}

// ----------------------
// DOM Ready - Update Badge
// ----------------------
document.addEventListener('DOMContentLoaded', updateNotificationBadge);
