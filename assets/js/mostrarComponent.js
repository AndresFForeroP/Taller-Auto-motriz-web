import Swal from 'sweetalert2';

export class usuarios extends HTMLElement{
    constructor(){
        super();
        this._usuarios = [];
    }
    set usuarios(value){
        this._usuarios = value
        this.render();
    }
    render(){
        this.innerHTML = `
            <div class="flex flex-col gap-4 overflow-y-auto h-120">
                ${this._usuarios.length === 0 
                ? '<div class="text-center text-gray-500 py-4">No hay datos disponibles</div>' 
                : this._usuarios.map((usuario, index) => `
                    <personas class="flex items-center justify-between p-4 border border-gray-300 rounded-lg bg-gray-50 hover:bg-gray-100 transition" data-id="${usuario.id}">
                        <div class="flex flex-col gap-1 flex-1">
                        <span class="font-bold text-text">${this.escaparHTML(usuario.nombre || 'Sin nombre')}</span>
                        <span class="text-sm text-gray-600">${this.escaparHTML(usuario.rol?.nombre || usuario.rolNombre || 'Cliente')}</span>
                        </div>
                        <div class="flex gap-2">
                        <button class="editar bg-gray-400 text-text font-semibold rounded-lg px-4 py-2 hover:bg-buttonsborderhover transition" data-id="${usuario.id}" data-index="${index}">Editar</button>
                        <button class="eliminar bg-red-400 text-white font-semibold rounded-lg px-4 py-2 hover:bg-red-600 transition" data-id="${usuario.id}">Eliminar</button>
                        </div>
                    </personas>
                    `).join('')
                }
            </div>
            `;

        this.agregarEventListeners();
    }

    agregarEventListeners() {
        this.querySelectorAll('.editar').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.dataset.id;
                const index = e.target.dataset.index;
                this.abrirModalEditar(this._usuarios[index], id);
            });
        });

        this.querySelectorAll('.eliminar').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const id = e.target.dataset.id;
                this.confirmarEliminar(id);
            });
        });
    }

    abrirModalEditar(usuario, id) {
        Swal.fire({
            title: 'Editar Usuario',
            html: `
                <div class="text-left">
                    <div class="mb-4">
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Nombre</label>
                        <input type="text" id="nombre" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value="${this.escaparHTML(usuario.nombre || '')}">
                    </div>
                    <div class="mb-4">
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                        <input type="email" id="email" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value="${this.escaparHTML(usuario.email?.value || usuario.email || '')}">
                    </div>
                    <div class="mb-4">
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Teléfono</label>
                        <input type="text" id="telefono" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value="${this.escaparHTML(usuario.telefono || '')}">
                    </div>
                    <div class="mb-4">
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Contraseña</label>
                        <input type="password" id="password" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Dejar en blanco para no cambiar">
                    </div>
                    <div class="mb-4">
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Salario</label>
                        <input type="number" id="salario" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" step="0.01" value="${usuario.salario || ''}">
                    </div>
                    <hr class="my-4">
                    <h3 class="font-semibold text-gray-800 mb-3">Información de Dirección</h3>
                    ${usuario.direccion ? `
                        <div class="mb-3 p-3 bg-gray-100 rounded-lg">
                            <p class="text-sm text-gray-700"><strong>Número:</strong> ${this.escaparHTML(usuario.direccion.numeroDireccion?.value || usuario.direccion.numeroDireccion || 'N/A')}</p>
                            <p class="text-sm text-gray-700"><strong>Descripción:</strong> ${this.escaparHTML(usuario.direccion.description || 'N/A')}</p>
                            <p class="text-sm text-gray-700"><strong>Ciudad:</strong> ${this.escaparHTML(usuario.direccion.ciudad?.nombre || 'N/A')}</p>
                            <p class="text-sm text-gray-700"><strong>Departamento:</strong> ${this.escaparHTML(usuario.direccion.ciudad?.departamento || 'N/A')}</p>
                        </div>
                    ` : '<p class="text-sm text-gray-500 italic">No hay dirección registrada</p>'}
                    <hr class="my-4">
                    <h3 class="font-semibold text-gray-800 mb-3">Información de Documento</h3>
                    ${usuario.documento ? `
                        <div class="mb-3 p-3 bg-gray-100 rounded-lg">
                            <p class="text-sm text-gray-700"><strong>Tipo:</strong> ${this.escaparHTML(usuario.documento.tipoDocumento || 'N/A')}</p>
                            <p class="text-sm text-gray-700"><strong>Número:</strong> ${this.escaparHTML(usuario.documento.numero || 'N/A')}</p>
                        </div>
                    ` : '<p class="text-sm text-gray-500 italic">No hay documento registrado</p>'}
                </div>
            `,
            showCancelButton: true,
            confirmButtonText: 'Guardar',
            cancelButtonText: 'Cancelar',
            confirmButtonColor: '#3b82f6',
            cancelButtonColor: '#ef4444',
            preConfirm: () => {
                const nombre = document.getElementById('nombre').value;
                const email = document.getElementById('email').value;
                const telefono = document.getElementById('telefono').value;
                const password = document.getElementById('password').value;
                const salario = document.getElementById('salario').value;

                if (!nombre || !email) {
                    Swal.showValidationMessage('El nombre y email son requeridos');
                    return false;
                }

                return {
                    id,
                    nombre,
                    email,
                    telefono,
                    password: password || null,
                    salario: salario ? parseFloat(salario) : null
                };
            }
        }).then((result) => {
            if (result.isConfirmed) {
                this.dispatchEvent(new CustomEvent('editar', {
                    detail: { id, datos: result.value }
                }));
                
                Swal.fire({
                    icon: 'success',
                    title: '¡Actualizado!',
                    text: 'El usuario ha sido actualizado exitosamente',
                    confirmButtonColor: '#3b82f6'
                });
            }
        });
    }

    confirmarEliminar(id) {
        const usuario = this._usuarios.find(p => p.id == id);
        
        Swal.fire({
            title: '¿Eliminar usuario?',
            html: `
                <div class="text-left">
                    <p class="text-gray-700">¿Estás seguro de que deseas eliminar a:</p>
                    <p class="font-bold text-lg text-gray-900 mt-2">${this.escaparHTML(usuario.nombre)}</p>
                    <p class="text-sm text-gray-600">${this.escaparHTML(usuario.email?.value || usuario.email)}</p>
                    <p class="text-red-600 text-sm mt-3">Esta acción no se puede deshacer.</p>
                </div>
            `,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar',
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#6b7280'
        }).then((result) => {
            if (result.isConfirmed) {
                this.dispatchEvent(new CustomEvent('eliminar-solicitado', {
                    detail: { id, datos: usuario }
                }));
                
                Swal.fire({
                    icon: 'success',
                    title: '¡Eliminado!',
                    text: 'El usuario ha sido eliminado exitosamente',
                    confirmButtonColor: '#ef4444'
                });
            }
        });
    }

    escaparHTML(texto) {
        const div = document.createElement('div');
        div.textContent = texto;
        return div.innerHTML;
    }

    actualizar(nuevaLista) {
        this.usuarios = nuevaLista;
    }
}