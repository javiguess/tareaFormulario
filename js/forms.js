// ===================================================
// js/forms.js
// Lógica de registro con Firebase Authentication y Firestore
// ===================================================

// Importa los servicios inicializados
import { auth, db } from './firebase.js';

// Importa las funciones específicas que usaremos
import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js"; // <-- URL completa
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js"; // <-- URL completa

// Obtener el formulario del DOM
const registroForm = document.getElementById('registroForm'); // Para registro.html
const loginForm = document.getElementById('loginForm');     // Para login.html <--- ¡Nuevo!

// Manejador del evento de envío del formulario


// -------------------------------------------------------------------
// 1. Lógica del FORMULARIO DE REGISTRO (Mantener lo que ya tenías)
// -------------------------------------------------------------------
if (registroForm) {
registroForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // Evita el envío por defecto

    // 1. Obtener los valores del formulario
    const nombre = registroForm.nombre.value;
    const direccion = registroForm.direccion.value;
    const nacimiento = registroForm.nacimiento.value;
    const email = registroForm.email.value;
    const password = registroForm.password.value;
    const confirm = registroForm.confirm.value;
    
    // Simple validación de contraseñas
    if (password !== confirm) {
        alert("Las contraseñas no coinciden. Por favor, revísalas.");
        return;
    }

    try {
        // 2. Crear el usuario en Firebase Authentication
        // Esto maneja el email y la contraseña
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // 3. Guardar datos adicionales en Firestore
        // Se usa el ID de usuario (UID) de Authentication como ID del documento en Firestore
        await setDoc(doc(db, "usuarios", user.uid), {
            nombre: nombre,
            direccion: direccion,
            nacimiento: Number(nacimiento), // Guardar como número
            email: email, // El email también se guarda en la base de datos para referencia
            fechaRegistro: new Date()
        });
        
        // 4. Éxito
        alert("¡Registro exitoso! Ya puedes iniciar sesión.");
        // Opcional: Redirigir al usuario
        window.location.href = 'login.html';

    } catch (error) {
        // 5. Manejo de Errores de Firebase
        const errorCode = error.code;
        let errorMessage = "Ocurrió un error al registrar el usuario.";

        if (errorCode === 'auth/email-already-in-use') {
            errorMessage = "El correo electrónico ya está registrado.";
        } else if (errorCode === 'auth/invalid-email') {
            errorMessage = "El formato del correo electrónico no es válido.";
        } else if (errorCode === 'auth/weak-password') {
            errorMessage = "La contraseña debe tener al menos 6 caracteres.";
        } else {
            console.error("Error de Firebase:", errorCode, error.message);
        }
        
        alert(`Error al registrar: ${errorMessage}`);
    }
});

// Lógica para mostrar/ocultar contraseñas
document.querySelectorAll('.toggle-password').forEach(toggle => {
    toggle.addEventListener('click', function() {
        const passwordInput = this.previousElementSibling;
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.textContent = type === 'password' ? 'visibility' : 'visibility_off';
    });
});

}


// -------------------------------------------------------------------
// 2. Lógica del FORMULARIO DE INICIO DE SESIÓN
// -------------------------------------------------------------------
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Obtener los valores del formulario
        const email = loginForm.email.value;
        const password = loginForm.password.value;

        try {
            // Intentar iniciar sesión con Firebase Authentication
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Éxito:
            console.log("Usuario ha iniciado sesión:", user.uid);
            alert("¡Inicio de sesión exitoso! Bienvenido.");

            // Redirigir al usuario a la página principal o de perfil
            window.location.href = 'index.html'; 

        } catch (error) {
            // Manejo de Errores de Firebase
            const errorCode = error.code;
            let errorMessage = "Ocurrió un error al iniciar sesión.";
            
            // Códigos de error comunes al iniciar sesión
            if (errorCode === 'auth/invalid-credential') {
                 // Este código maneja 'auth/wrong-password' o 'auth/user-not-found'
                errorMessage = "Credenciales incorrectas (correo o contraseña).";
            } else if (errorCode === 'auth/user-disabled') {
                errorMessage = "Esta cuenta ha sido deshabilitada.";
            } else {
                console.error("Error de Firebase:", errorCode, error.message);
            }
            
            alert(`Error al iniciar sesión: ${errorMessage}`);
        }
    });
}


// -------------------------------------------------------------------
// 3. Lógica para mostrar/ocultar contraseñas (Mantener lo que ya tenías)
// -------------------------------------------------------------------

document.querySelectorAll('.toggle-password').forEach(toggle => {
    toggle.addEventListener('click', function() {
        const passwordInput = this.previousElementSibling;
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.textContent = type === 'password' ? 'visibility' : 'visibility_off';
    });
});