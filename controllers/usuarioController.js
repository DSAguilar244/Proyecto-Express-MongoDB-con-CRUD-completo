const Usuario = require('../models/Usuario');

// Crear un usuario
exports.crearUsuario = async (datos) => {
    const nuevoUsuario = new Usuario(datos);
    return await nuevoUsuario.save();
};

// Obtener todos los usuarios
exports.obtenerUsuarios = async () => {
    return await Usuario.find();
};

// Obtener un usuario por ID
exports.obtenerUsuarioPorId = async (id) => {
    return await Usuario.findById(id);
};

// Actualizar un usuario
exports.actualizarUsuario = async (id, datos) => {
    return await Usuario.findByIdAndUpdate(id, datos, { new: true });
};

// Eliminar un usuario
exports.eliminarUsuario = async (id) => {
    return await Usuario.findByIdAndDelete(id);
};