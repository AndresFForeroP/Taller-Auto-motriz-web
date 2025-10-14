import { Navbar } from "./nav-bar";
import { usuarios } from "./mostrarComponent";
import { OrdenesTaller } from "./ordenesservicio.js";
import { AdminRepuestos } from "./repuestoscomponent.js";
import { GetJson, PostJson, PatchJson, DeleteJson } from "./funcionesjson.js";
import Swal from 'sweetalert2';

customElements.define('nav-bar', Navbar);
customElements.define('personas-div', usuarios);
customElements.define('ordenes-taller', OrdenesTaller);
customElements.define('admin-repuestos', AdminRepuestos);

const personasDiv = document.querySelector('personas-div');
const ordenesTaller = document.querySelector('ordenes-taller');
const adminRepuestos = document.querySelector('admin-repuestos');

const ordenes = await GetJson("OrdenesServicio/");
const repuestos = await GetJson("repuestos/");

const cargarUsuarios = async () => {
  try {
    const [clientes, usuariosData] = await Promise.all([
      GetJson("clientes/"),
      GetJson("usuarios/")
    ]);
    const todosLosUsuarios = [...(clientes || []), ...(usuariosData || [])];
    personasDiv.usuarios = todosLosUsuarios;
  } catch (error) {
    console.error('Error cargando usuarios:', error);
    personasDiv.usuarios = [];
  }
};

cargarUsuarios();
ordenesTaller.ordenes = ordenes.items || [];
adminRepuestos.repuestos = repuestos.items || [];

ordenesTaller.addEventListener('orden-actualizada', async (e) => {
  try {
    await PatchJson(e.detail, 'ordenesservicio', e.detail.id);
  } catch (error) {
    console.error("Error al actualizar orden:", error);
  }
});

ordenesTaller.addEventListener('orden-creada', async (e) => {
  try {
    await PostJson(e.detail, 'ordenesservicio');
  } catch (error) {
    console.error("Error al crear orden:", error);
  }
});

ordenesTaller.addEventListener('orden-eliminada', async (e) => {
  try {
    await DeleteJson('ordenesservicio', e.detail.id);
  } catch (error) {
    console.error("Error al eliminar orden:", error);
  }
});

adminRepuestos.addEventListener('repuesto-creado', async (e) => {
  try {
    await PostJson(e.detail, 'repuestos');
  } catch (error) {
    console.error("Error al crear repuesto:", error);
  }
});

adminRepuestos.addEventListener('repuesto-actualizado', async (e) => {
  try {
    await PatchJson(e.detail, 'repuestos', e.detail.id);
  } catch (error) {
    console.error("Error al actualizar repuesto:", error);
  }
});

adminRepuestos.addEventListener('repuesto-eliminado', async (e) => {
  try {
    await DeleteJson('repuestos', e.detail.id);
  } catch (error) {
    console.error("Error al eliminar repuesto:", error);
  }
});

personasDiv.addEventListener('editar', async (e) => {
  try {
    const { id, datos } = e.detail;
    await PatchJson(datos, 'usuarios', id);
    Swal.fire({
      icon: 'success',
      title: 'Usuario actualizado',
      text: 'Los datos del usuario se actualizaron correctamente.',
      confirmButtonColor: '#3b82f6'
    });
  } catch (error) {
    console.error('Error al actualizar usuario:', error);
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'No se pudo actualizar el usuario.',
      confirmButtonColor: '#ef4444'
    });
  }
});

personasDiv.addEventListener('eliminar-solicitado', async (e) => {
  try {
    const { id } = e.detail;
    await DeleteJson('usuarios', id);
    Swal.fire({
      icon: 'success',
      title: 'Usuario eliminado',
      text: 'El usuario fue eliminado correctamente.',
      confirmButtonColor: '#ef4444'
    });
  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'No se pudo eliminar el usuario.',
      confirmButtonColor: '#ef4444'
    });
  }
});

const tabs = document.querySelectorAll('.tab-btn');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => {
      t.classList.remove('bg-white', 'text-text');
      t.classList.add('bg-buttonsbg', 'text-white');
    });
    contents.forEach(c => c.classList.add('hidden'));
    tab.classList.remove('bg-buttonsbg', 'text-white');
    tab.classList.add('bg-white', 'text-text');
    const contentId = tab.dataset.tab;
    document.getElementById(contentId).classList.remove('hidden');
  });
});
