# Guía de Diagnóstico - Problema Login

## 🔍 Pasos para Diagnosticar

### 1. **Abre la Consola del Navegador (F12)**

- En tu navegador, presiona **F12** o **Ctrl+Shift+I**
- Selecciona la pestaña **"Console"** (Consola)
- Limpia la consola presionando Ctrl+L

### 2. **Recarga la página (Ctrl+R)**

- Verifica que aparezca el mensaje: ✓ **Página cargada**

### 3. **Verifica los logs iniciales**

- Deberías ver mensajes como:
  ```
  Buscando formulario... <form id="loginForm">
  Event listener agregado al formulario
  ```
- Si ves errores en rojo, copia el error completo

### 4. **Intenta Hacer Login**

- Email: `admin@collisionpro.com`
- Contraseña: `password`
- Haz clic en "Ingresar al Sistema"

### 5. **Verifica los logs de login**

- En la consola deberías ver:
  ```
  Función handleLogin ejecutada
  Email input: <input type="email" ...>
  Password input: <input type="password" ...>
  Email ingresado: admin@collisionpro.com
  Contraseña ingresada: ****
  Usuarios disponibles: [...]
  Usuario encontrado: { id: 1, nombre: "Administrador", ... }
  ✓ Autenticación exitosa!
  Usuario logueado: { id: 1, nombre: "Administrador", ... }
  ```

---

## ❌ Posibles Problemas y Soluciones

### **Problema: No aparece el login**

- **Síntomas:**
  - No ves la pantalla de login
  - Ves la página en blanco o con errores
- **Solución:**
  - Abre consola (F12) y verifica que no haya errores rojos
  - Recarga la página (Ctrl+Shift+R) - recarga completa
  - Si persiste, copia el error exacto

---

### **Problema: El formulario no responde**

- **Síntomas:**
  - Ves el login pero al hacer clic en "Ingresar" no pasa nada
  - No aparecen mensajes en la consola
- **Solución:**
  - Verifica que el formulario tenga ID "loginForm"
  - En consola ejecuta:
    ```javascript
    document.getElementById("loginForm");
    ```
    Debería retornar: `<form id="loginForm">...</form>`
  - Si retorna `null`, hay un problema con el renderizado

---

### **Problema: Error "Email o contraseña incorrectos"**

- **Síntomas:**
  - El formulario funciona pero rechaza las credenciales
  - Ves el alerta rojo de error
- **Solución:**
  - Verifica en la consola que el email esté correcto:
    ```javascript
    console.log(appState.data.usuarios);
    ```
    Deberías ver 3 usuarios con emails:
    - `admin@collisionpro.com`
    - `asesor1@collisionpro.com`
    - `asesor2@collisionpro.com`
  - Comprueba que la contraseña sea exactamente: `password` (sin espacios)

---

### **Problema: Contraseña incorrecta pero debería funcionar**

- **Síntomas:**
  - Estás seguro de usar `password` pero rechaza
- **Solución:**
  - En consola ejecuta:
    ```javascript
    authenticateUser("admin@collisionpro.com", "password");
    ```
    Debería retornar: `true`
  - Si retorna `false`, hay un problema con la validación
  - Verifica que no haya espacios o caracteres ocultos

---

## 📋 Comandos útiles para la Consola

Copia y pega estos en la consola (F12):

### Ver todos los usuarios

```javascript
appState.data.usuarios;
```

### Probar login manual

```javascript
authenticateUser("admin@collisionpro.com", "password");
```

### Ver estado actual

```javascript
console.log({
  isLoggedIn: appState.isLoggedIn,
  usuarioLogueado: appState.usuarioLogueado,
  currentView: appState.currentView,
});
```

### Forzar mostrar login

```javascript
appState.isLoggedIn = false;
render();
```

### Forzar login como admin

```javascript
appState.isLoggedIn = true;
appState.usuarioLogueado = appState.data.usuarios[0];
render();
```

---

## 🆘 Si Nada de lo Anterior Funciona

1. **Copia TODO lo que aparece en la consola** (errores, logs, etc)
2. **Abre DevTools** (F12) → **Network** → Recarga la página
3. **Verifica:**
   - ¿Se cargan app.js, index.html y styles.css?
   - ¿Hay errores 404 en rojo?

4. **Intenta con otro navegador** (Chrome, Firefox, Edge)

---

## 📞 Información para el Soporte

Cuando reportes el problema, incluye:

1. ✅ Navegador y versión (Chrome 120, Firefox 121, etc)
2. ✅ Sistema operativo (Windows 10, Mac, etc)
3. ✅ Los primeros 10 logs de la consola
4. ✅ El error exacto que ves
5. ✅ Qué credenciales estás usando
6. ✅ Resultado de ejecutar `authenticateUser("admin@collisionpro.com", "password")` en consola
