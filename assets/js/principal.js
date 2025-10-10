import {Navbar} from "./nav-bar";
import {GetJson, PostJson} from "./funcionesjson";

customElements.define('nav-bar', Navbar);

const prueba = document.getElementById("prueba");

// const mensaje = {
//   nombre: "Ana",
//   apellido: "García",
//   email: "ana.garcia@email.com",
//   telefono: "573001234568",
//   idDireccion: null,
//   idDocumento: null,
//   numeroDocumento: null,
//   tipoDocumento: null
// };

// (async () => {
//   try {
//     // 1) Login
//     const loginRes = await fetch("http://localhost:5001/api/auth/login", {
//       method: "POST",
//       headers: new Headers({ "Content-Type": "application/json" }),
//       body: JSON.stringify({
//         email: "admin@taller.com",
//         password: "Admin123!"
//       })
//     });
//     const loginData = await loginRes.json();
//     console.log("Login:", loginRes.status, loginData);
//     if (!loginRes.ok) {
//       console.error("Login falló:", loginData);
//       return;
//     }
//     // Guardar token (ajusta la propiedad si tu API usa otro nombre)
//     const token = loginData.token || loginData.accessToken || loginData.value || '';
//     localStorage.setItem('token', token);
//     console.log('Token guardado en localStorage');

//     // 2) Crear cliente
//     const createRes = await PostJson(mensaje, "clientes");
//     if (!createRes) {
//       console.error("No se obtuvo respuesta del POST");
//       return;
//     }
//     // PostJson devuelve la Response — manejarla
//     if (!createRes.ok) {
//       const errText = await createRes.text();
//       console.error("Creación falló:", createRes.status, errText);
//     } else {
//       const created = await createRes.json();
//       console.log("Respuesta creación cliente:", createRes.status, created);

//       // 3) Obtener el cliente creado por ID
//       if (created?.id) {
//         const cliente = await GetJson(`clientes/${created.id}`);
//         prueba.textContent = JSON.stringify(cliente, null, 2);
//       } else {
        
//       }
//       const cliente = await GetJson("clientes/1");
//         const nombre = cliente?.nombre ?? cliente?.Nombre ?? cliente?.name ?? 'Cliente no encontrado';
//         prueba.textContent = nombre;
//     }
//   } catch (err) {
//     console.error("Error en el flujo principal:", err);
//   }
// })();