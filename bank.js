const tableBody = document.querySelector('#bankApplicationsTable tbody');

function loadApplications() {
  const applications = JSON.parse(localStorage.getItem('applications')) || [];

  tableBody.innerHTML = applications.map((app, index) => `
    <tr>
      <td>${app.name}</td>
      <td>${app.email}</td>
      <td>₹${app.income}</td>
      <td>₹${app.creditLimit}</td>
      <td>${app.status}</td>
      <td class="actions">
        <button onclick="updateStatus(${index}, 'In Process')">In Process</button>
        <button onclick="updateStatus(${index}, 'Approved')">Approve</button>
        <button onclick="updateStatus(${index}, 'Rejected')">Reject</button>
      </td>
    </tr>
  `).join('');
}

function updateStatus(index, status) {
  const applications = JSON.parse(localStorage.getItem('applications')) || [];
  applications[index].status = status;
  localStorage.setItem('applications', JSON.stringify(applications));
  loadApplications();
}

function sendNotification(type, message) {
  const notifications = JSON.parse(localStorage.getItem('notifications')) || [];
  const date = new Date().toLocaleDateString();
  notifications.push({ type, message, date });
  localStorage.setItem('notifications', JSON.stringify(notifications));
  alert(`${type} notification sent!`);
}

function sendCashback() {
  const amount = prompt("Enter cashback amount:");
  if (amount) {
    sendNotification("Cashback", `₹${amount} credited as cashback.`);
  }
}

function sendReward() {
  const reward = prompt("Enter reward details:");
  if (reward) {
    sendNotification("Reward", reward);
  }
}

function sendPaymentReminder() {
  sendNotification("Payment Reminder", "Your payment is due soon. Please pay before 3rd of the month.");
}

loadApplications();
