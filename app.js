document.addEventListener('DOMContentLoaded', function () {
    const profiles = {
        guilherme: {
            title: 'Guilherme Freitas',
            text: 'Guilherme é líder técnico na COREDEV, especializado em front-end. Tem experiência em projetos responsivos e design de interfaces.'
        },
        gustavo: {
            title: 'Gustavo Oliveira',
            text: 'Gustavo é desenvolvedor full-stack focado em back-end e automação. Atua com APIs, bancos de dados e infraestrutura.'
        },
        bruno: {
            title: 'Bruno Pereira',
            text: 'Bruno é especialista em mobile e aplicações híbridas. Trabalha com performance e integração nativa.'
        },
        caio: {
            title: 'Caio',
            text: 'Caio é desenvolvedor front-end com foco em JavaScript moderno e frameworks. Gosta de otimização e acessibilidade.'
        },
        hugo: {
            title: 'Hugo',
            text: 'Hugo é engenheiro de dados e machine learning, cuidando de pipelines e análises que apoiam decisões de produto.'
        },
        guilhermecosta: {
            title: 'Guilherme Costa',
            text: 'Guilherme Costa é desenvolvedor full-stack e colaborador na COREDEV. Atua com desenvolvimento web, integrações e otimização de aplicações, com atenção especial em boas práticas de código e testes.'
        }
    };

    const profileBox = document.getElementById('profileBox');
    const profileContent = document.getElementById('profileContent');
    const closeBtn = document.getElementById('closeProfile');

    function showProfile(key) {
        const p = profiles[key];
        if (!p) return;
        profileContent.innerHTML = `<h3>${p.title}</h3><p>${p.text}</p>`;
        profileBox.setAttribute('aria-hidden', 'false');
    }

    function hideProfile() {
        profileBox.setAttribute('aria-hidden', 'true');
        profileContent.innerHTML = '';
    }

    document.querySelectorAll('.dev-name').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const key = this.dataset.dev;
            showProfile(key);
        });
    });

    closeBtn.addEventListener('click', hideProfile);
    profileBox.addEventListener('click', function (e) {
        if (e.target === profileBox) hideProfile();
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') hideProfile();
    });

    const loginModal = document.getElementById('loginModal');
    const accountBtn = document.getElementById('accountBtn');
    const closeLogin = document.getElementById('closeLogin');
    const openRegisterLink = document.getElementById('openRegister');
    const openLoginLink = document.getElementById('openLogin');
    const loginFormEl = document.getElementById('loginForm');
    const registerFormEl = document.getElementById('registerForm');

    function showLogin() {
        loginFormEl.removeAttribute('hidden');
        registerFormEl.setAttribute('hidden', 'true');
    }
    function showRegister() {
        loginFormEl.setAttribute('hidden', 'true');
        registerFormEl.removeAttribute('hidden');
    }
    function openLoginModal() {
        if (!loginModal) return;
        loginModal.setAttribute('aria-hidden', 'false');
        showLogin();
    }
    function closeLoginModal() {
        if (!loginModal) return;
        loginModal.setAttribute('aria-hidden', 'true');
    }
    if (accountBtn) {
        accountBtn.addEventListener('click', function (e) {
            e.preventDefault();
            openLoginModal();
        });
    }
    if (closeLogin) { closeLogin.addEventListener('click', closeLoginModal); }
    if (loginModal) {
        loginModal.addEventListener('click', function (e) { if (e.target === loginModal) closeLoginModal(); });
    }
    if (openRegisterLink) { openRegisterLink.addEventListener('click', function (e) { e.preventDefault(); showRegister(); }); }
    if (openLoginLink) { openLoginLink.addEventListener('click', function (e) { e.preventDefault(); showLogin(); }); }
    if (loginFormEl) { loginFormEl.addEventListener('submit', function (e) { e.preventDefault(); alert('Login enviado (simulado).'); closeLoginModal(); }); }
    if (registerFormEl) { registerFormEl.addEventListener('submit', function (e) { e.preventDefault(); alert('Cadastro enviado (simulado).'); closeLoginModal(); }); }
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLoginModal(); });

    const sobreNos = document.getElementById('SobreNós');
    const aboutVideo = document.querySelector('.SobreNós-video video');
    if (aboutVideo) {
        let manualPause = false;

        aboutVideo.muted = true;
        aboutVideo.loop = true;
        aboutVideo.playsInline = true;

        aboutVideo.addEventListener('click', function (e) {
            if (aboutVideo.paused) {
                aboutVideo.play();
                manualPause = false;
            } else {
                aboutVideo.pause();
                manualPause = true;
            }
        });
        if ('IntersectionObserver' in window && sobreNos) {
            const obs = new IntersectionObserver(function (entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        if (!manualPause) { aboutVideo.play().catch(() => { }); }
                    } else {
                        if (!aboutVideo.paused) { aboutVideo.pause(); }
                    }
                });
            }, { threshold: 0.25 });
            obs.observe(sobreNos);
        }
    }

    const menuToggle = document.getElementById('menuToggle');
    const menuItems = document.getElementById('MenuItems');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && menuItems) {
        menuToggle.addEventListener('click', () => {
            menuItems.classList.toggle('active');
            const icon = menuToggle.querySelector('ion-icon');
            if (menuItems.classList.contains('active')) {
                icon.setAttribute('name', 'close-outline');
            } else {
                icon.setAttribute('name', 'menu-outline');
            }
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuItems.classList.remove('active');
                const icon = menuToggle.querySelector('ion-icon');
                if (icon) icon.setAttribute('name', 'menu-outline');
            });
        });
    }
});

(function initFAQ() {
    const buttons = document.querySelectorAll('.faq-question');
    if (!buttons) return;
    buttons.forEach(btn => {
        const ctrl = btn.getAttribute('aria-controls');
        const answer = document.getElementById(ctrl) || btn.nextElementSibling;
        if (answer) { answer.setAttribute('aria-hidden', 'true'); }
        btn.setAttribute('aria-expanded', 'false');
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            const isOpen = this.getAttribute('aria-expanded') === 'true';
            if (isOpen) {
                this.setAttribute('aria-expanded', 'false');
                if (answer) answer.setAttribute('aria-hidden', 'true');
                this.parentElement.classList.remove('open');
            } else {
                this.setAttribute('aria-expanded', 'true');
                if (answer) answer.setAttribute('aria-hidden', 'false');
                this.parentElement.classList.add('open');
            }
        });
    });
})();

const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}