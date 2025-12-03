/**
 * 🎓 API REST Educativa con Node.js y Express
 * 
 * Este archivo es el punto de entrada de nuestra aplicación.
 * Aquí configuramos el servidor, definimos las rutas (endpoints) y la lógica
 * para manejar las peticiones de los clientes (navegadores, apps móviles, etc).
 */

// 1. IMPORTACIONES
// 'express' es el framework que nos facilita crear el servidor web.
// Es como una caja de herramientas para manejar peticiones HTTP fácilmente.
const express = require('express');

// 2. CONFIGURACIÓN INICIAL
// Creamos la aplicación de Express. 'app' será nuestro objeto principal para configurar todo.
const app = express();
// Definimos el puerto donde vivirá nuestro servidor. 
// Es como el número de puerta de una casa.
const port = 3000;

// 3. MIDDLEWARES
// Los middlewares son funciones que se ejecutan "en medio" de la petición y la respuesta.
// `express.json()` es vital: permite que nuestro servidor entienda datos en formato JSON
// que le envíen los clientes (por ejemplo, al crear un usuario).
app.use(express.json());

// 4. BASE DE DATOS SIMULADA (EN MEMORIA)
// En una app real, esto sería una base de datos como MongoDB, MySQL o PostgreSQL.
// Aquí usamos un simple array (lista) para guardar los datos mientras el servidor corre.
// ¡OJO! Si reinicias el servidor, estos datos volverán a su estado original.
let users = [
    { id: 1, nombre: "Usuario Inicial", edad: 25 }
];
// Variable auxiliar para simular el auto-incremento de IDs de una base de datos real.
let nextId = 2;

// ==========================================
// 5. DEFINICIÓN DE RUTAS (ENDPOINTS)
// ==========================================

/**
 * GET /saludo
 * ------------------------------------------
 * Método: GET (Obtener información)
 * Objetivo: Devolver un mensaje simple para probar que el servidor funciona.
 * Respuesta: JSON con un mensaje y la fecha actual.
 */
app.get('/saludo', (req, res) => {
    // 'req' (request) contiene info de la petición del cliente.
    // 'res' (response) es el objeto que usamos para responderle.

    res.json({
        mensaje: "¡Hola! Bienvenido a tu primera API REST educativa.",
        descripcion: "Este endpoint sirve para verificar que el servidor está vivo.",
        fecha: new Date().toISOString()
    });
});

/**
 * GET /user
 * ------------------------------------------
 * Método: GET
 * Objetivo: Obtener la lista completa de recursos (usuarios).
 * Código HTTP: 200 OK (implícito por defecto).
 */
app.get('/user', (req, res) => {
    // Simplemente devolvemos el array completo de usuarios.
    res.json(users);
});

/**
 * POST /user
 * ------------------------------------------
 * Método: POST (Enviar datos para crear algo nuevo)
 * Objetivo: Crear un nuevo usuario.
 * Body esperado: { "nombre": "...", "edad": ... }
 * Código HTTP éxito: 201 Created (Indica que se creó un recurso).
 */
app.post('/user', (req, res) => {
    // Extraemos los datos que el cliente envió en el cuerpo (body) de la petición.
    const { nombre, edad } = req.body;

    // VALIDACIÓN BÁSICA
    // Siempre es bueno validar que nos manden los datos necesarios.
    if (!nombre || !edad) {
        // Si falta algo, respondemos con error 400 (Bad Request).
        return res.status(400).json({
            error: "Faltan datos",
            mensaje: "Por favor incluye 'nombre' y 'edad' en el cuerpo de la petición."
        });
    }

    // Creamos el nuevo objeto usuario
    const newUser = {
        id: nextId++, // Asignamos ID y aumentamos el contador para el siguiente
        nombre,
        edad
    };

    // Lo guardamos en nuestra "base de datos"
    users.push(newUser);

    // Respondemos con el usuario creado y el código 201.
    res.status(201).json({
        mensaje: "Usuario creado con éxito",
        usuario: newUser
    });
});

/**
 * PUT /user/:id
 * ------------------------------------------
 * Método: PUT (Actualizar un recurso completo o parcial)
 * Objetivo: Modificar los datos de un usuario existente.
 * Parámetro URL (:id): Identifica qué usuario queremos modificar.
 */
app.put('/user/:id', (req, res) => {
    // req.params.id viene como texto ("1"), así que lo convertimos a número (1).
    const id = parseInt(req.params.id);
    const { nombre, edad } = req.body;

    // Buscamos la posición del usuario en el array.
    const userIndex = users.findIndex(u => u.id === id);

    // Si no existe (findIndex devuelve -1), devolvemos error 404 (Not Found).
    if (userIndex === -1) {
        return res.status(404).json({ error: "Usuario no encontrado" });
    }

    // ACTUALIZACIÓN
    // Solo actualizamos los campos que nos hayan enviado.
    if (nombre) users[userIndex].nombre = nombre;
    if (edad) users[userIndex].edad = edad;

    res.json({
        mensaje: "Usuario actualizado correctamente",
        usuario: users[userIndex]
    });
});

/**
 * DELETE /user/:id
 * ------------------------------------------
 * Método: DELETE (Eliminar un recurso)
 * Objetivo: Borrar un usuario del sistema.
 */
app.delete('/user/:id', (req, res) => {
    const id = parseInt(req.params.id);

    // Buscamos dónde está el usuario
    const userIndex = users.findIndex(u => u.id === id);

    if (userIndex === -1) {
        return res.status(404).json({ error: "Usuario no encontrado" });
    }

    // splice elimina elementos de un array. (posición, cantidad a borrar)
    const deletedUser = users.splice(userIndex, 1);

    // Devolvemos info del usuario que acabamos de borrar.
    res.json({
        mensaje: "Usuario eliminado del sistema",
        usuarioEliminado: deletedUser[0]
    });
});

// 6. INICIAR EL SERVIDOR
// Le decimos a la app que empiece a escuchar peticiones en el puerto configurado.
app.listen(port, () => {
    console.log(`
    🚀 Servidor Educativo Iniciado!
    ---------------------------------------
    📡 Escuchando en: http://localhost:${port}
    
    Endpoints disponibles para probar:
    GET    /saludo     -> Probar conexión
    GET    /user       -> Ver usuarios
    POST   /user       -> Crear usuario
    PUT    /user/:id   -> Editar usuario
    DELETE /user/:id   -> Borrar usuario
    ---------------------------------------
    `);
});
