const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos desde 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Configuración de EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Ruta del formulario
app.post('/contact', (req, res) => {
    const { name, email, company, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'Faltan campos obligatorios (nombre, correo, mensaje).' });
    }

    console.log('📩 Nuevo mensaje de contacto:');
    console.log(`👤 Nombre: ${name}`);
    console.log(`📧 Email: ${email}`);
    console.log(`🏢 Empresa: ${company || 'No especificada'}`);
    console.log(`💬 Mensaje: ${message}`);
    console.log('----------------------------------------');

    const logEntry = `
===============================
Fecha: ${new Date().toLocaleString()}
Nombre: ${name}
Email: ${email}
Empresa: ${company || 'N/A'}
Mensaje: ${message}
===============================\n
    `;
    fs.appendFile('contactos.log', logEntry, (err) => {
        if (err) console.error('Error guardando log:', err);
    });

    res.status(200).json({
        success: true,
        message: 'Mensaje recibido. Te contactaremos pronto.'
    });
});

// Todas las rutas renderizan el index
app.get('*', (req, res) => {
    res.render('index');
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor ByYcode corriendo en http://localhost:${PORT}`);
});