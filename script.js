// 1. Prompt on Page Load
window.onload = function() {
    const auth = prompt("System Access Required:\nEnter Authorization Details:");
    const correctKey = "5265"; // Updated to 5265

    if (auth === correctKey) {
        document.getElementById('mainContent').style.display = 'block';
    } else {
        alert("Error: Try again! Access Denied.");
        location.reload(); // Refresh page to try again
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('attendanceForm');
    const tableBody = document.querySelector('#attendanceTable tbody');
    const clearBtn = document.getElementById('clearAllBtn');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const now = new Date();
        const timeString = now.toLocaleString();

        const name = document.getElementById('studentName').value;
        const agNo = document.getElementById('agNumber').value;
        const subject = document.getElementById('subject').value;
        const sem = document.getElementById('semester').value;
        const sec = document.getElementById('section').value;
        const status = document.querySelector('input[name="status"]:checked').value;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${timeString}</td>
            <td><strong>${name}</strong><br>${agNo}</td>
            <td><strong>${subject}</strong></td>
            <td>${sem} (${sec})</td>
            <td class="status-${status}">${status}</td>
        `;

        tableBody.prepend(row);
        form.reset();
        alert("Attendance recorded for " + name);
    });

    clearBtn.addEventListener('click', () => {
        if (confirm("Are you sure you want to clear all records?")) {
            tableBody.innerHTML = '';
        }
    });
});