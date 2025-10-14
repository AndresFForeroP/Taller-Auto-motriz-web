import {Navbar} from "./nav-bar";
import {getToken } from "./funcionesAPI";

customElements.define('nav-bar', Navbar);

function getLoginFormData() {
  const rol = document.querySelector('input[name="rol"]:checked')?.value;
  const email = document.querySelector('input[type="email"]')?.value;
  const password = document.querySelector('input[type="password"]')?.value;

  if (!rol || !email || !password) {
    throw new Error('Por favor completa todos los campos');
  }

  return {
    rol: rol,
    email: email,
    password: password
  };
}

document.querySelector('button[type="submit"]').addEventListener('click', async (e) => {
  e.preventDefault();
  try {
    const formData = getLoginFormData();
    console.log('Datos del formulario:', formData);
    
    const token = await getToken(formData.email, formData.password, formData.rol);
    console.log('Login exitoso, token guardado');

    Swal.fire({
      icon: 'success',
      title: '¡Login Exitoso!',
      text: `Bienvenido ${formData.rol.toUpperCase()}`,
      confirmButtonText: 'Continuar',
      confirmButtonColor: '#FF6B9D',
      timer: 2000,
      timerProgressBar: true,
      didClose: () => {
        const userRole = localStorage.getItem('userRole');

        switch(userRole) {
          case 'admin':
            window.location.href = './inicio-admin.html';
            break;
          case 'mecanico':
          case 'recepcionista':
          case 'usuario': 
          default:
            console.log('Rol no reconocido');
        }
      }
    });
    
  } catch (error) {
    console.error('Error en login:', error.message);
    Swal.fire({
      icon: 'error',
      title: '¡Error en el Login!',
      text: error.message,
      confirmButtonText: 'Intentar de nuevo',
      confirmButtonColor: '#FF6B9D'
    });
  }
});