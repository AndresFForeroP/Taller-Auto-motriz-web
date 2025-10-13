// para probar la barra
const clientes = [
    { id: 1, nombre: "Juan Pérez" },
    { id: 2, nombre: "María Gómez" },
    { id: 3, nombre: "Carlos Ramírez" },
    { id: 4, nombre: "Laura Torres" },
    { id: 5, nombre: "Andrés Martínez" }
];
const btnsavenew = document.getElementById('guardar-new'); 
const btnsaveupdate = document.getElementById('guardar-update'); 
const btnnew = document.getElementById('new'); 

const tabs = document.querySelectorAll('.tab-btn');
const contents = document.querySelectorAll('.tab-content');
const searchInput = document.getElementById('searchInput');
const resultsList = document.getElementById('resultsList');
const selectedClient = document.getElementById('selectedClient');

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

async function cargarPersonas() {
    try {
        const response = await fetch('/api/personal'); //se cambia por el api
        const data = await response.json();
        const personasContainer = document.querySelector('personas');
        const ordenes = document.querySelector('ordenes');
        personasContainer.innerHTML = '';
        data.forEach(persona => {
            const fila = document.createElement('div');
            fila.className = 'flex justify-between items-center border-b border-gray-200 py-5 hover:bg-gray-100 rounded-lg transition';
            fila.innerHTML = `
            <span class="font-bold text-text">${personal.nombre}</span>
            <span class="text-sm text-gray-600">${personal.rol}</span>
            <button id: class="bg-gray-400 text-text font-semibold rounded-lg px-4 py-2 hover:bg-buttonsborderhover transition">Editar</button>
            `;
            personasContainer.appendChild(fila);
        });
    } catch (error) {
        console.error('Error al cargar personas:', error);
    }
}
cargarPersonas();
searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();
    const resultados = clientes.filter(c => c.nombre.toLowerCase().includes(query));
    resultsList.innerHTML = '';
    if (query.length === 0) {
        resultsList.classList.add('hidden');
        return;
    }
    if (resultados.length === 0) {
        resultsList.innerHTML = `<li class="px-4 py-2 text-gray-500">Sin resultados</li>`;
    } else {
        resultados.forEach(cliente => {
            const li = document.createElement('li');
            li.textContent = cliente.nombre;
            li.className = 'px-4 py-2 hover:bg-[#EADDFF] cursor-pointer transition';
            li.addEventListener('click', () => seleccionarCliente(cliente));
            resultsList.appendChild(li);
        });
    }
    resultsList.classList.remove('hidden');
});
function seleccionarCliente(cliente) {
    selectedClient.textContent = `✅`;
    selectedClient.classList.add('font-lg', 'text-[--color-text]', 'font-semibold');
    searchInput.value = cliente.nombre;
    resultsList.classList.add('hidden');
}
document.addEventListener('click', (e) => {
if (!resultsList.contains(e.target) && e.target !== searchInput) {
    resultsList.classList.add('hidden');
    selectedClient.textContent = `🚫`;
}
});