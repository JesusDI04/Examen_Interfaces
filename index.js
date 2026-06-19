const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();

// Middlewares básicos para leer JSON y formularios
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos (aquí irá tu HTML, CSS con Grid/Bootstrap y JS con Leaflet)
app.use(express.static(path.join(__dirname, 'public')));

// Configuración mínima de seguridad para las sesiones (según tus apuntes)
app.use(session({
    name: 'sesionId',
    secret: 'claveSecretaParaElExamen', // Cambiar en producción
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true, // Protege contra accesos desde JS malicioso
        secure: false,  // false para desarrollo local (HTTP)
        maxAge: 1000 * 60 * 60 // 1 hora de duración
    }
}));

// Middleware para proteger rutas (Cheatsheet de tus apuntes)
function requireLogin(req, res, next) {
    if (req.session && req.session.isLogged) {
        return next();
    }
    return res.status(401).json({ error: 'No autenticado' });
}

// --- RUTAS DE EJEMPLO ---

// Login: Regenera sesión para evitar ataques de fijación
app.post('/login', (req, res) => {
    const { username } = req.body;
    
    // (Aquí validarías el usuario si fuera necesario)
    
    req.session.regenerate((err) => {
        if (err) return res.status(500).json({ error: 'Error' });
        
        req.session.username = username;
        req.session.isLogged = true;
        res.json({ ok: true });
    });
});

// Ruta protegida (ejemplo: para interactuar con Ajax/Leaflet)
app.get('/api/datos-protegidos', requireLogin, (req, res) => {
    res.json({ mensaje: `Hola ${req.session.username}, aquí tienes tus datos.` });
});

// Logout: Destruye la sesión y limpia la cookie
app.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) return res.status(500).json({ error: 'Error al cerrar sesión' });
        res.clearCookie('sesionId');
        res.json({ ok: true });
    });
});

// Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
