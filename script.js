let menu = document.querySelector('#menu-icon');
let navbar=document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

window.onscroll = () => {
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');
}

// Registration Form Modal Code

const formModal      = document.getElementById('formModal');
const closeModal     = document.getElementById('closeModal');
const modalTitle     = document.getElementById('modal-plan-title');
const joinBtns       = document.querySelectorAll('.join-btn');
const registerForm   = document.getElementById('registerForm');
const formSuccess    = document.getElementById('formSuccess');
const closeSuccess   = document.getElementById('closeSuccess');
const selectedPlan   = document.getElementById('selectedPlan');
const successName    = document.getElementById('successName');

// Open modal on Join Now click
joinBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const plan = btn.getAttribute('data-plan');
        modalTitle.textContent = plan;
        selectedPlan.value = plan;
        registerForm.style.display = 'flex';
        formSuccess.style.display = 'none';
        registerForm.reset();
        selectedPlan.value = plan;
        formModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Close modal on X button
closeModal.addEventListener('click', closeFormModal);

// Close modal on outside click
formModal.addEventListener('click', (e) => {
    if (e.target === formModal) closeFormModal();
});

// Close success popup
closeSuccess.addEventListener('click', closeFormModal);

// Form submit
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fullName').value.trim();
    successName.textContent = name;
    registerForm.style.display = 'none';
    formSuccess.style.display = 'flex';
});

function closeFormModal() {
    formModal.classList.remove('active');
    document.body.style.overflow = '';
    registerForm.style.display = 'flex';
    formSuccess.style.display = 'none';
    registerForm.reset();
}

// Typing Text Code

  const typed = new Typed('.multiple-text', {
      strings: ['Omkar Fitness', 'Weight Gain','Strength Training','Fat Lose','Weight Lifting','Running'],
      typeSpeed: 60,
      backSpeed: 60,
      backDelay: 1000,
      loop: true,
    });

    
