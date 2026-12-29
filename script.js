
document.addEventListener('DOMContentLoaded', () => {

    

    // 1. Mobile Menu Toggle

    const hamburger = document.getElementById('hamburger');

    const navMenu = document.getElementById('navMenu');

    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {

        navMenu.classList.toggle('active');

    });

    navLinks.forEach(link => {

        link.addEventListener('click', () => {

            navMenu.classList.remove('active');

        });

    });

    // 2. Interactive Menu Filtering

    const filterButtons = document.querySelectorAll('.filter-btn');

    const menuCards = document.querySelectorAll('.menu-card');

    filterButtons.forEach(button => {

        button.addEventListener('click', () => {

            // Remove active class from all

            filterButtons.forEach(btn => btn.classList.remove('active'));

            // Add active class to clicked button

            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            menuCards.forEach(card => {

                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {

                    card.style.display = 'block';

                } else {

                    card.style.display = 'none';

                }

            });

        });

    });

    // 3. Form Validation & Submission Handling

    const bookingForm = document.getElementById('bookingForm');

    const formAlert = document.getElementById('formAlert');

    bookingForm.addEventListener('submit', (e) => {

        e.preventDefault();

        // Get Input Values

        const name = document.getElementById('name').value;

        const phone = document.getElementById('phone').value;

        const guests = document.getElementById('guests').value;

        const date = document.getElementById('date').value;

        const time = document.getElementById('time').value;

        // Simple Form Action Simulation

        if (name && phone && guests && date && time) {

            formAlert.className = 'alert-message success';

            formAlert.innerText = `شكراً لك يا ${name}! تم استلام طلب حجز طاولة لـ (${guests}) أشخاص بتاريخ ${date} الساعة ${time}. سنتصل بك قريباً للتأكيد.`;

            formAlert.style.display = 'block';

            // Reset Form

            bookingForm.reset();

            // Hide alert after 6 seconds

            setTimeout(() => {

                formAlert.style.display = 'none';

            }, 6000);

        }

    });

    // Set Minimum Date for Reservation to Today

    const dateInput = document.getElementById('date');

    if (dateInput) {

        const today = new Date().toISOString().split('T')[0];

        dateInput.setAttribute('min', today);

    }

});

