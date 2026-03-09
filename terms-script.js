document.addEventListener('DOMContentLoaded', () => {
    const checkbox = document.getElementById('termsCheckbox');
    const continueBtn = document.getElementById('continueBtn');

    // Enable/disable continue button based on checkbox
    checkbox.addEventListener('change', () => {
        continueBtn.disabled = !checkbox.checked;
    });

    // Redirect to booking form when button is clicked
    continueBtn.addEventListener('click', () => {
        if (checkbox.checked) {
            window.location.href = 'booking-form.html';
        }
    });
});
