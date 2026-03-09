document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('bookingForm');

    if (!bookingForm) return;

    function showBookingSuccess() {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message show';
        successDiv.innerHTML = '<i class="fas fa-check-circle"></i> Thank you! Your booking has been submitted. We will contact you shortly.';

        bookingForm.parentNode.insertBefore(successDiv, bookingForm);

        setTimeout(() => {
            successDiv.classList.remove('show');
            setTimeout(() => successDiv.remove(), 300);
        }, 4000);
    }

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Collect form data
        const formData = {
            fullName: document.getElementById('fullName')?.value || '',
            birthDate: document.getElementById('birthDate')?.value || '',
            driverLicenseNo: document.getElementById('driverLicenseNo')?.value || '',
            autoType: document.getElementById('autoType')?.value || '',
            dateOut: document.getElementById('dateOut')?.value || '',
            dateIn: document.getElementById('dateIn')?.value || '',
            totalAmount: document.getElementById('totalAmount')?.value || '',
            paymentMethod: document.querySelector('input[name="paymentMethod"]:checked')?.value || ''
        };

        console.log('Booking submitted:', formData);

        // Show inline success message, reset and redirect after delay
        showBookingSuccess();
        bookingForm.reset();

        setTimeout(() => {
            window.location.href = 'home.html';
        }, 2200);
    });
});
