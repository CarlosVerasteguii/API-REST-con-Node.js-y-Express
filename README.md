# Taller: Tu Primera API REST con Node.js y Express

Este documento está diseñado para explicar **cómo funciona una API** a cualquier persona, incluso si nunca ha escrito una línea de código.

---

## 1. ¿Que es una API? (La Analogia del Restaurante)

Para entender qué es una API, un Servidor y un Cliente, imaginemos un **Restaurante**.

*   **El Cliente (Tú)**: Eres el usuario que usa una aplicación (como Instagram o WhatsApp) en su celular. Tienes hambre de información.
*   **El Mesero (La API)**: Es el intermediario. Tú no entras a la cocina a cocinar. Tú le pides al mesero lo que quieres. El mesero toma tu pedido, lo lleva a la cocina y te trae la comida.
*   **La Cocina (El Servidor)**: Es donde sucede la magia. Aquí se preparan los datos, se hacen cálculos y se guarda la información.
*   **La Despensa (La Base de Datos)**: Es donde están guardados los ingredientes (los datos de los usuarios, fotos, mensajes).

### Diagrama Visual del Restaurante

```mermaid
graph LR
    %% Estilos Pastel
    classDef person fill:#FFB7B2,stroke:#fff,stroke-width:2px,color:#000
    classDef waiter fill:#B5EAD7,stroke:#fff,stroke-width:2px,color:#000
    classDef kitchen fill:#C7CEEA,stroke:#fff,stroke-width:2px,color:#000
    classDef pantry fill:#E2F0CB,stroke:#fff,stroke-width:2px,color:#000

    Client(Cliente / Tu Celular):::person
    API(Mesero / API):::waiter
    Server(Cocina / Servidor):::kitchen
    DB[(Despensa / Datos)]:::pantry

    Client -- "1. Hace un Pedido (Request)" --> API
    API -- "2. Lleva la comanda" --> Server
    Server -- "3. Busca ingredientes" --> DB
    DB -- "4. Entrega ingredientes" --> Server
    Server -- "5. Prepara el plato" --> API
    API -- "6. Sirve la comida (Response)" --> Client
    
    linkStyle default stroke:#fff,stroke-width:2px;
```

---

## 2. ¿Como nos comunicamos? (El Menu y los Verbos)

En un restaurante no puedes gritar cualquier cosa. Hay un **Menú** y reglas. En programación, usamos "Verbos" para decirle al mesero qué queremos hacer con la comida.

Imagina que el "Plato" es un **Usuario**.

### Los 4 Verbos Principales (CRUD)

| Verbo | Nombre Técnico | ¿Qué le dices al Mesero? | ¿Qué pasa en la cocina? |
| :--- | :--- | :--- | :--- |
| **GET** | LEER | "Tráeme la lista de usuarios" | El cocinero mira la lista y te la manda. |
| **POST** | CREAR | "Toma estos datos y crea un usuario nuevo" | El cocinero anota al nuevo usuario en la lista. |
| **PUT** | ACTUALIZAR | "Cambia el nombre del usuario 1" | El cocinero borra el nombre viejo y escribe el nuevo. |
| **DELETE** | BORRAR | "Elimina al usuario 1" | El cocinero arranca la hoja de ese usuario. |

### Diagrama de Acciones

```mermaid
graph TD
    %% Estilos
    classDef action fill:#FFDAC1,stroke:#fff,stroke-width:2px,color:#000
    classDef result fill:#E2F0CB,stroke:#fff,stroke-width:2px,color:#000

    subgraph Acciones
        GET(GET: Dame info):::action
        POST(POST: Toma info nueva):::action
        PUT(PUT: Cambia esta info):::action
        DELETE(DELETE: Borra esto):::action
    end

    subgraph Resultados
        View[Ver Lista]:::result
        Create[Nuevo Usuario]:::result
        Edit[Usuario Modificado]:::result
        Remove[Usuario Eliminado]:::result
    end

    GET --> View
    POST --> Create
    PUT --> Edit
    DELETE --> Remove
    
    linkStyle default stroke:#fff,stroke-width:2px;
```

---

## 3. ¿Que es JSON? (El Formato del Plato)

Cuando el mesero te trae la comida, no te la tira en la mesa. Te la trae en un plato organizado.
En las APIs, ese "plato" se llama **JSON**. Es una forma de escribir datos que tanto humanos como máquinas pueden leer.

Se ve así:
```json
{
  "id": 1,
  "nombre": "Carlos",
  "edad": 30
}
```

### Anatomia de un JSON

```mermaid
graph TD
    %% Estilos
    classDef json fill:#C7CEEA,stroke:#fff,stroke-width:2px,color:#000
    classDef part fill:#FFB7B2,stroke:#fff,stroke-width:2px,color:#000

    Object("Objeto JSON { ... }"):::json
    Key1("Clave: nombre"):::part
    Value1("Valor: Carlos"):::part
    Key2("Clave: edad"):::part
    Value2("Valor: 30"):::part

    Object --> Key1
    Key1 --> Value1
    Object --> Key2
    Key2 --> Value2
    
    linkStyle default stroke:#fff,stroke-width:2px;
```

---

## 4. El Ciclo de Vida de una Peticion

Veamos paso a paso qué sucede exactamente cuando tú (el Cliente) quieres crear un usuario nuevo.

```mermaid
sequenceDiagram
    %% Configuración de colores pastel
    participant C as Tu Celular (Cliente)
    participant A as API (Express)
    participant D as Datos (Array)
    
    rect rgb(30, 30, 30)
    note right of C: Acción: Crear Usuario
    
    C->>A: POST /user (Envía: "Ana", 25 años)
    activate A
    
    note right of A: El servidor recibe los datos
    A->>A: Valida (¿Tiene nombre? Sí.)
    
    A->>D: Guarda a "Ana" en la lista
    activate D
    D-->>A: Confirmado, es el ID 2
    deactivate D
    
    A-->>C: Respuesta: OK! Creado con éxito.
    deactivate A
    
    note right of C: La app muestra "Usuario Creado"
    end
```

---

## 5. ¿Como funciona este codigo?

Este proyecto es una simulación pequeña de todo esto.

1.  **`index.js`**: Es el cerebro. Aquí escribimos las instrucciones para que el "Mesero" sepa qué hacer cuando le piden cosas.
2.  **`express`**: Es una herramienta que nos ayuda a construir al mesero rápidamente sin tener que entrenarlo desde cero.

### Estructura del Codigo

```mermaid
graph TD
    %% Estilos
    classDef file fill:#B5EAD7,stroke:#fff,stroke-width:2px,color:#000
    classDef code fill:#FF9AA2,stroke:#fff,stroke-width:2px,color:#000

    Index[Archivo index.js]:::file
    Setup[Configuración del Servidor]:::code
    Database[Lista de Usuarios en Memoria]:::code
    Rutas[Rutas / Endpoints]:::code
    Start[Iniciar Servidor]:::code

    Index --> Setup
    Index --> Database
    Index --> Rutas
    Index --> Start

    Rutas --> GET_Ruta[app.get]
    Rutas --> POST_Ruta[app.post]
    
    linkStyle default stroke:#fff,stroke-width:2px;
```

---

## Guia Rapida para Probar

1.  **Instalar**: `npm install` (Contrata al personal).
2.  **Iniciar**: `node index.js` (Abre el restaurante).
3.  **Probar**: Abre tu navegador en `http://localhost:3000/saludo` (Pide el plato de bienvenida).

¡Esperamos que esta guía te ayude a entender el mundo invisible de las APIs!
