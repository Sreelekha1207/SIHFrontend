// Booking form submission
const form = document.getElementById('bookingForm');
if(form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const state = document.getElementById('state').value;
        const hospital = document.getElementById('hospital').value;
        const service = document.getElementById('service').value;

        const tokenNumber = Math.floor(Math.random() * 100) + 1;

        // Save token data in localStorage
        localStorage.setItem('tokenNumber', tokenNumber);
        localStorage.setItem('tokenState', state);
        localStorage.setItem('tokenHospital', hospital);
        localStorage.setItem('tokenService', service);

        // Redirect to token page
        window.location.href = 'token.html';
    });
}

// Display token info
const tokenNumber = document.getElementById('tokenNumber');
if(tokenNumber) {
    document.getElementById('tokenNumber').innerText = localStorage.getItem('tokenNumber');
    document.getElementById('tokenState').innerText = localStorage.getItem('tokenState');
    document.getElementById('tokenHospital').innerText = localStorage.getItem('tokenHospital');
    document.getElementById('tokenService').innerText = localStorage.getItem('tokenService');
}