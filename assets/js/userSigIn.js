document.addEventListener('DOMContentLoaded', () => {

    const formManager = document.getElementById('formManager');
    const userName = document.getElementById('username');
    const password = document.getElementById('password');
    const instantFeedback = document.getElementById('instantFeedback');

    instantFeedback.style.display = 'none'

    const userManager = new User();

    formManager.addEventListener('submit', (event) => {

        event.preventDefault();

        const userData = {
            name : userName.value,
            password : password.value,
        };

        const result = userManager.userSigIn(userData);

        if(result.success){
            localStorage.setItem('usernameLoggedIn', userName.value)
            return window.location.href = '../index.html';
        }else{
            instantFeedback.style.display = 'flex';
            instantFeedback.textContent = result.error;
        }
    })
    
})