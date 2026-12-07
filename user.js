// Base de datos de usuarios (Formato de fecha: YYYY-MM-DD)
const USERS_DATABASE = [
    {
        username: "admin",
        password: "123",
        expirationDate: "2026-12-31",
        nombre: "Administrador"
    },
    {
        username: "juan",
        password: "456",
        expirationDate: "2026-06-15",
        nombre: "Juan Pérez"
    },
    {
        username: "maria",
        password: "789",
        expirationDate: "2025-01-01", // Usuario con fecha vencida de prueba
        nombre: "María López"
    }
];

/**
 * Valida si el usuario existe, si la contraseña coincide y si la cuenta no ha expirado.
 * @param {string} user 
 * @param {string} pass 
 * @returns {object} { success: boolean, message: string, user: object|null }
 */
function validarAcceso(user, pass) {
    // Buscar usuario en la lista (sin distinguir mayúsculas/minúsculas en el login)
    const usuarioEncontrado = USERS_DATABASE.find(
        u => u.username.toLowerCase() === user.trim().toLowerCase()
    );

    if (!usuarioEncontrado || usuarioEncontrado.password !== pass) {
        return { success: false, message: "Usuario o contraseña incorrectos." };
    }

    // Verificar vencimiento de fecha
    const hoy = new Date();
    const [year, month, day] = usuarioEncontrado.expirationDate.split('-').map(Number);
    const fechaVencimiento = new Date(year, month - 1, day, 23, 59, 59);

    if (hoy > fechaVencimiento) {
        return { 
            success: false, 
            message: `Acceso expirado para ${usuarioEncontrado.nombre} (${usuarioEncontrado.expirationDate}). Contacta al administrador.` 
        };
    }

    return { 
        success: true, 
        message: "Acceso concedido.", 
        user: usuarioEncontrado 
    };
}
