document.addEventListener('DOMContentLoaded', () => {
    const loginModal = document.getElementById('loginModal');
    const btnOpen = document.getElementById('btnOpenLogin');
    const btnClose = document.getElementById('btnCloseLogin');
    
    const btnNuevaTarea = document.getElementById('btnNuevaTarea');
    const btnCerrarSesion = document.getElementById('btnCerrarSesion');
    const loginForm = loginModal ? loginModal.querySelector('form') : null;

    function verificarEstadoLogin() {
        const estalogueado = localStorage.getItem('usuarioLogueado');
        const btnsEliminar = document.querySelectorAll('.btn-eliminar');

        if (estalogueado === 'true') {
            if(btnOpen) btnOpen.classList.add('d-none');
            if(btnNuevaTarea) btnNuevaTarea.classList.remove('d-none');
            if(btnCerrarSesion) btnCerrarSesion.classList.remove('d-none');
            btnsEliminar.forEach(btn => btn.classList.remove('d-none'));
        } else {
            if(btnOpen) btnOpen.classList.remove('d-none');
            if(btnNuevaTarea) btnNuevaTarea.classList.add('d-none');
            if(btnCerrarSesion) btnCerrarSesion.classList.add('d-none');
            btnsEliminar.forEach(btn => btn.classList.add('d-none'));
        }
    }

    verificarEstadoLogin();

    if (btnOpen && loginModal) {
        btnOpen.addEventListener('click', (event) => {
            event.preventDefault();
            loginModal.showModal(); 
        });
    }

    if (btnClose && loginModal) {
        btnClose.addEventListener('click', () => {
            loginModal.close(); 
        });
    }

    if (loginForm && loginModal) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();
            localStorage.setItem('usuarioLogueado', 'true');
            loginModal.close();
            verificarEstadoLogin();
        });
    }

    if (btnCerrarSesion) {
        btnCerrarSesion.addEventListener('click', (event) => {
            event.preventDefault();
            localStorage.removeItem('usuarioLogueado');
            verificarEstadoLogin();
        });
    }

    document.addEventListener('click', (event) => {
        if (event.target.classList.contains('btn-eliminar')) {
            const tarjeta = event.target.closest('.card');
            if (tarjeta) tarjeta.remove();
        }
    });
});
