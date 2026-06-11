document.addEventListener('DOMContentLoaded', () => {
    
    // Elements for Login
    const loginForm = document.getElementById('login-form');
    const loginUser = document.getElementById('username');
    const loginPass = document.getElementById('password'); // Also used in register
    const btnLogin = document.getElementById('btn-login');
    // Elements for Register
    const registerForm = document.getElementById('register-form');
    const regCorreo = document.getElementById('correo');
    const regPassConfirm = document.getElementById('password-confirm');
    const btnRegister = document.getElementById('btn-register');
    // Errors
    const passError = document.getElementById('password-error');
    const passMatchError = document.getElementById('password-match-error');
    /**
     * Valida que la contraseña:
     * - Tenga mínimo 8 caracteres
     * - Tenga al menos 1 número
     * - No contenga / " \ - _ [ ] { } !
     */
    function isValidPassword(password) {
        // Explicación de Regex:
        // (?=.*\d) : al menos un dígito
        // [^/"\\\-_\[\]{}!] : cualquier carácter que NO esté en esta lista de prohibidos
        // {8,} : 8 o más veces (esto asegura el tamaño mínimo)
        // ^ y $ : inicio y fin exacto
        const regex = /^(?=.*\d)[^/"\\\-_\[\]{}!]{8,}$/;
        return regex.test(password);
    }
    // --- Lógica para Iniciar Sesión ---
    if (loginForm) {
        function validateLogin() {
            const isUserFilled = loginUser.value.trim() !== '';
            const passValue = loginPass.value;
            const isPassValid = isValidPassword(passValue);
            
            // Mostrar u ocultar mensaje de error de contraseña si ya hay algo escrito
            if (passValue.length > 0 && !isPassValid) {
                passError.style.display = 'block';
            } else {
                passError.style.display = 'none';
            }
            // Habilitar botón si todo está lleno y válido
            if (isUserFilled && isPassValid) {
                btnLogin.disabled = false;
            } else {
                btnLogin.disabled = true;
            }
        }
        loginUser.addEventListener('input', validateLogin);
        loginPass.addEventListener('input', validateLogin);
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simular inicio de sesión exitoso
            alert('¡Inicio de sesión exitoso!');
            window.location.href = 'index.html';
        });
    }
    // --- Lógica para Crear Cuenta ---
    if (registerForm) {
        const regUser = document.getElementById('username'); // Re-query specifically for register logic
        function validateRegister() {
            const isCorreoFilled = regCorreo.value.trim() !== '';
            const isUserFilled = regUser.value.trim() !== '';
            
            const passValue = loginPass.value;
            const passConfirmValue = regPassConfirm.value;
            
            const isPassValid = isValidPassword(passValue);
            const isMatch = passValue === passConfirmValue;
            // Mostrar u ocultar mensaje de error de contraseña principal
            if (passValue.length > 0 && !isPassValid) {
                passError.style.display = 'block';
            } else {
                passError.style.display = 'none';
            }
            // Mostrar u ocultar mensaje de error de coincidencia
            if (passConfirmValue.length > 0 && !isMatch) {
                passMatchError.style.display = 'block';
            } else {
                passMatchError.style.display = 'none';
            }
            // Habilitar botón si todo está correcto
            if (isCorreoFilled && isUserFilled && isPassValid && isMatch) {
                btnRegister.disabled = false;
            } else {
                btnRegister.disabled = true;
            }
        }
        regCorreo.addEventListener('input', validateRegister);
        regUser.addEventListener('input', validateRegister);
        loginPass.addEventListener('input', validateRegister);
        regPassConfirm.addEventListener('input', validateRegister);
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simular registro exitoso
            alert('¡Cuenta creada exitosamente!');
            window.location.href = 'login.html'; // Redirigir a login después de crear
        });
    }
});
