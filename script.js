AOS.init({ duration: 1000, once: true });

// Mouse Move Glow
document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;
    document.querySelector('.bg-glow').style.background = 
        `radial-gradient(circle at ${x}% ${y}%, #121a18 0%, transparent 70%)`;
});

// Currency Switcher
const btnInr = document.getElementById('btn-inr');
const btnUsd = document.getElementById('btn-usd');
const prices = document.querySelectorAll('.price');

btnInr.addEventListener('click', () => {
    btnInr.classList.add('active');
    btnUsd.classList.remove('active');
    prices.forEach(p => p.innerText = p.getAttribute('data-inr'));
});

btnUsd.addEventListener('click', () => {
    btnUsd.classList.add('active');
    btnInr.classList.remove('active');
    prices.forEach(p => p.innerText = p.getAttribute('data-usd'));
});

// Form Submission
const form = document.getElementById('proForm');
const result = document.getElementById('form-result');
const btn = document.getElementById('submitBtn');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    btn.disabled = true;
    result.innerHTML = "Sending...";
    
    const formData = new FormData(form);
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: json
    })
    .then(async (response) => {
        if (response.status == 200) {
            result.innerHTML = "Success! I will contact you shortly.";
            result.style.color = "#00ffcc";
            form.reset();
        }
    })
    .catch(error => { result.innerHTML = "Error! Please try again."; })
    .finally(() => {
        btn.disabled = false;
        setTimeout(() => { result.innerHTML = ""; }, 5000);
    });
});