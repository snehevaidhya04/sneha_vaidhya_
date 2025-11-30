// Form Validation (Referenced from MDN: https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation)
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('bookingForm');
    if (form) {
        form.addEventListener('submit', function(event) {
            let valid = true;
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const date = document.getElementById('date').value;

            if (!name) {
                alert('Name is required.');
                valid = false;
            }
            if (!email || !email.match(/^\S+@\S+\.\S+$/)) {
                alert('Valid email is required.');
                valid = false;
            }
            if (!phone || !phone.match(/^\d{10}$/)) {
                alert('Phone must be 10 digits.');
                valid = false;
            }
            if (!date || new Date(date) < new Date()) {
                alert('Date must be in the future.');
                valid = false;
            }

            if (!valid) {
                event.preventDefault();
            } else {
                alert('Booking submitted successfully!');
                // Simulate submission; in real, use fetch to server
            }
        });
    }
});