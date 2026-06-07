/* Main JavaScript file for A4. It is kept external so the code is easier to reuse and maintain. */
function openSignupForm(){
    // Opens the newsletter signup form in a new browser tab/window as required by the assignment.
    window.open('newsletter-signup.html', '_blank');
}
function showSignupWelcome(){
    // This alert appears when the signup page loads.
    alert('Welcome to the VoltDrive Corporation Ltd. - Newsletter Signup');
}
function validateSignupForm(){
    // Checks that first name and last name are not empty before the form is submitted.
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    if(firstName === ''){
        alert('Please enter your first name before submitting the form.');
        document.getElementById('firstName').focus();
        return false;
    }
    if(lastName === ''){
        alert('Please enter your last name before submitting the form.');
        document.getElementById('lastName').focus();
        return false;
    }
    alert('Thank you. Your newsletter signup form is ready to submit.');
    return true;
}
