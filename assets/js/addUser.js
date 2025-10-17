document.addEventListener('DOMContentLoaded', () => {

    const formManager = document.getElementById('formManager');
    const fullName = document.getElementById('name');
    const userName = document.getElementById('username');
    const avatar = document.getElementById('avatar');
    const password = document.getElementById('password');
    const instantFeedback = document.getElementById('instantFeedback');

    instantFeedback.style.display = 'none'

    const userManager = new User();

    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() +1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');

    formManager.addEventListener('submit', (event) => {

        event.preventDefault();

        const userData = {
            nama : fullName.value,
            name : userName.value,
            avatar : avatar.value,
            password : password.value,
            createdAt : `${year}-${month}-${day}`
        };

        const result = userManager.saveUser(userData);

        if(result.success){
            return window.location.href = '../login.html';
        }else{
            instantFeedback.style.display = 'flex';
            instantFeedback.textContent = result.error;
        }
    })
    
})