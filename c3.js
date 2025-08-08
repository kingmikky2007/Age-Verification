// Check age and redirect if valid
function checkAge() {
    const ageInput = document.getElementById('age');
    const errorElement = document.getElementById('error');
    const age = parseInt(ageInput.value.trim());

    // Clear previous error
    errorElement.style.display = 'none';

    // Validate input
    if (isNaN(age) || age <= 0) {
        showError("Please enter a valid age.");
        return;
    }

    if (age < 1 || age > 120) {
        showError("Please enter a realistic age between 1 and 120.");
        return;
    }

    // Check age restriction: must be >17 and <61 (i.e., 18 to 60 inclusive)
    if (age > 17 && age < 61) {
        // Save verification status to localStorage
        localStorage.setItem('ageVerified', 'true');
        // Redirect to content page
        window.location.href = 'content.html';
    } else {
        if (age <= 17) {
            showError("You must be at least 18 years old to access this content.");
        } else {
            showError("This content is only available for users under 61 years old.");
        }
    }
}

// Show error message
function showError(message) {
    const errorElement = document.getElementById('error');
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

// Go back to age verification (from content page)
function goBack() {
    localStorage.removeItem('ageVerified');
    window.location.href = 'index.html';
}

// Optional: Prevent direct access to content.html without verification
document.addEventListener('DOMContentLoaded', function () {
    // Only run on content.html
    if (window.location.pathname.endsWith('content.html')) {
        if (!localStorage.getItem('ageVerified')) {
            alert("Access denied! You must verify your age first.");
            window.location.href = 'index.html';
        }
    }
});