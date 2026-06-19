const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.resolve(__dirname, '../views'));

app.use(express.static(path.resolve(__dirname, '../public')));

app.get('/', (req, res) => {
    res.render('home');
});

app.get('/categoria/:nombreCategoria', (req, res) => {
    res.render('category', { categoria: req.params.nombreCategoria });
});

app.get('/tarea/:id', (req, res) => {
    res.render('detalle', { id: req.params.id });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
