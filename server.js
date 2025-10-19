const express = require('express');
const mongoose = require('mongoose');
const usuarioController = require('./controllers/usuarioController');

const app = express();
app.use(express.json());

// Conexión a MongoDB
mongoose.connect('mongodb://localhost:27017/mi_base_datos')
  .then(() => console.log('✅ Conectado a MongoDB'))
  .catch(err => console.error('❌ Error al conectar a MongoDB:', err));

// Rutas

// Crear usuario
app.post('/usuarios', async (req, res) => {
    try {
        const usuario = await usuarioController.crearUsuario(req.body);
        res.status(201).json(usuario);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
});

// Obtener todos los usuarios
app.get('/usuarios', async (req, res) => {
    try {
        const usuarios = await usuarioController.obtenerUsuarios();
        res.status(200).json(usuarios);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

// Obtener usuario por ID
app.get('/usuarios/:id', async (req, res) => {
    try {
        const usuario = await usuarioController.obtenerUsuarioPorId(req.params.id);
        if (!usuario) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        res.status(200).json(usuario);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

// Actualizar usuario
app.put('/usuarios/:id', async (req, res) => {
    try {
        const usuario = await usuarioController.actualizarUsuario(req.params.id, req.body);
        if (!usuario) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        res.status(200).json(usuario);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
});

// Eliminar usuario
app.delete('/usuarios/:id', async (req, res) => {
    try {
        const usuario = await usuarioController.eliminarUsuario(req.params.id);
        if (!usuario) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        res.status(200).json({ mensaje: 'Usuario eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

// Puerto del servidor
app.listen(3000, () => console.log('Servidor ejecutándose en http://localhost:3000'));