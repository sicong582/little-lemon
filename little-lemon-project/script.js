// Seating selection functionality
let selectedSeating = '';

function selectSeating(element, type) {
    document.querySelectorAll('.seating-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    element.classList.add('selected');
    selectedSeating = type;
}

// Form submission handler
document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.querySelector('.booking-form');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!selectedSeating) {
                alert('Please select a seating preference');
                return;
            }

            const formData = {
                date: document.getElementById('date').value,
                time: document.getElementById('time').value,
                guests: document.getElementById('guests').value,
                seating: selectedSeating,
                occasion: document.getElementById('occasion').value,
                comments: document.getElementById('comments').value,
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value
            };

            // Show success message
            alert('Thank you for your reservation, ' + formData.name + '! We\'ve sent a confirmation to ' + formData.email);
            
            console.log('Reservation details:', formData);
            
            // Reset form
            this.reset();
            document.querySelectorAll('.seating-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            selectedSeating = '';
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe special cards for animation
    document.querySelectorAll('.special-card').forEach(card => {
        observer.observe(card);
    });
});
