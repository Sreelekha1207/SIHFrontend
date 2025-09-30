// Heartbeat
function checkHeartbeat() {
    const heartbeat = Math.floor(Math.random() * (100 - 60 + 1)) + 60; // 60-100 bpm
    document.getElementById('heartbeatResult').innerText = `Your Heartbeat: ${heartbeat} bpm`;
}

// Walking steps
function checkSteps() {
    const steps = Math.floor(Math.random() * 10000); // Random steps
    document.getElementById('stepsResult').innerText = `Walking Steps Today: ${steps}`;
}

// Order Medicines
const medicineForm = document.getElementById('medicineForm');
if (medicineForm) {
    medicineForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('medicineName').value;
        const qty = document.getElementById('quantity').value;
        document.getElementById('orderResult').innerText = `Ordered ${qty} x ${name} successfully!`;
        medicineForm.reset();
    });
}