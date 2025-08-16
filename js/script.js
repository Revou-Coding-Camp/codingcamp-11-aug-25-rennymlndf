document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const birthdate = document.getElementById('birthdate').value;
    const gender = document.getElementById('gender').value;
    const message = document.getElementById('message').value;

    const currentTime = new Date().toLocaleString();

    document.getElementById('current-time').innerText = currentTime;
    document.getElementById('display-name').innerText = name;
    document.getElementById('display-birthdate').innerText = birthdate;
    document.getElementById('display-gender').innerText = gender === 'male' ? 'Laki-Laki' : 'Perempuan';
    document.getElementById('display-message').innerText = message;
});