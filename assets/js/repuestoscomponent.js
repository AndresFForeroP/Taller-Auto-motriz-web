import Swal from 'sweetalert2';

export class AdminRepuestos extends HTMLElement {
    constructor() {
        super();
        this._repuestos = [];
    }

    set repuestos(value) {
        this._repuestos = value;
        this.render();
    }

    render() {
        this.innerHTML = `
            <div class="flex flex-col gap-4">
                <div class="flex items-center bg-white w-full gap-2">
                    <div class="shadow-md flex items-center w-full rounded-lg">
                        <input type="text" id="buscarRepuesto" placeholder="Buscar repuesto..." class="font-semibold px-4 py-2 text-gray-700 w-full focus:outline-none"/>
                        <button id="btnBuscar" class="bg-gray-400 text-text font-semibold rounded-lg px-4 py-2 hover:bg-buttonsborderhover transition">
                            Buscar
                        </button>
                    </div>
                    <button id="btnNuevo" class="bg-green-300 text-text font-semibold rounded-lg px-4 py-2 hover:bg-green-500 transition">
                        Nuevo
                    </button>
                </div>

                <div class="overflow-x-auto">
                    <table class="w-full border-collapse">
                        <thead>
                            <tr class="bg-barranav text-white">
                                <th class="border border-gray-300 px-4 py-2 text-left">ID</th>
                                <th class="border border-gray-300 px-4 py-2 text-left">Nombre</th>
                                <th class="border border-gray-300 px-4 py-2 text-left">Código</th>
                                <th class="border border-gray-300 px-4 py-2 text-left">Precio</th>
                                <th class="border border-gray-300 px-4 py-2 text-left">Stock</th>
                                <th class="border border-gray-300 px-4 py-2 text-left">Categoría</th>
                                <th class="border border-gray-300 px-4 py-2 text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${this._repuestos.length === 0 
                                ? '<tr><td colspan="7" class="text-center py-4 text-gray-500">No hay repuestos disponibles</td></tr>'
                                : this._repuestos.map((repuesto) => `
                                    <tr class="hover:bg-gray-100 transition ${this.getColorStock(repuesto.stockActual, repuesto.stockMinimo)}">
                                        <td class="border border-gray-300 px-4 py-2">${repuesto.id}</td>
                                        <td class="border border-gray-300 px-4 py-2 font-semibold">${this.escaparHTML(repuesto.nombre)}</td>
                                        <td class="border border-gray-300 px-4 py-2">${this.escaparHTML(repuesto.codigoRepuesto)}</td>
                                        <td class="border border-gray-300 px-4 py-2">$${(repuesto.precio).toLocaleString()}</td>
                                        <td class="border border-gray-300 px-4 py-2 text-center font-semibold">${repuesto.stockActual}</td>
                                        <td class="border border-gray-300 px-4 py-2">${this.escaparHTML(repuesto.categoria || 'N/A')}</td>
                                        <td class="border border-gray-300 px-4 py-2 flex gap-2 justify-center">
                                            <button class="editar bg-blue-400 text-white font-semibold rounded-lg px-3 py-1 hover:bg-blue-600 transition text-sm" data-id="${repuesto.id}">Editar</button>
                                            <button class="eliminar bg-red-400 text-white font-semibold rounded-lg px-3 py-1 hover:bg-red-600 transition text-sm" data-id="${repuesto.id}">Eliminar</button>
                                        </td>
                                    </tr>
                                `).join('')
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        `;

        this.agregarEventListeners();
    }

    agregarEventListeners() {
        const btnNuevo = this.querySelector('#btnNuevo');
        const btnBuscar = this.querySelector('#btnBuscar');
        const inputBuscar = this.querySelector('#buscarRepuesto');

        if (btnNuevo) {
            btnNuevo.addEventListener('click', () => this.abrirModalCrear());
        }

        if (btnBuscar) {
            btnBuscar.addEventListener('click', () => this.buscar());
        }

        if (inputBuscar) {
            inputBuscar.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.buscar();
                }
            });
        }

        this.querySelectorAll('.editar').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.dataset.id;
                const repuesto = this._repuestos.find(r => r.id == id);
                this.abrirModalEditar(repuesto);
            });
        });

        this.querySelectorAll('.eliminar').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.dataset.id;
                this.confirmarEliminar(id);
            });
        });
    }

    buscar() {
        const termino = this.querySelector('#buscarRepuesto').value.toLowerCase();
        
        if (!termino) {
            this.render();
            return;
        }

        const resultados = this._repuestos.filter(r => 
            r.nombre.toLowerCase().includes(termino) ||
            r.codigoRepuesto.toLowerCase().includes(termino) ||
            (r.categoria && r.categoria.toLowerCase().includes(termino))
        );

        if (resultados.length === 0) {
            Swal.fire({
                icon: 'info',
                title: 'Sin resultados',
                text: 'No se encontraron repuestos con ese criterio',
                confirmButtonColor: '#3b82f6'
            });
            return;
        }

        this._repuestos = resultados;
        this.render();
    }

    abrirModalCrear() {
        Swal.fire({
            title: 'Nuevo Repuesto',
            html: `
                <div class="text-left">
                    <div class="mb-4">
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Nombre</label>
                        <input type="text" id="nombre" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Nombre del repuesto">
                    </div>
                    <div class="mb-4">
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Código</label>
                        <input type="text" id="codigo" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Código del repuesto">
                    </div>
                    <div class="mb-4">
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Descripción</label>
                        <textarea id="descripcion" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" rows="3" placeholder="Descripción del repuesto"></textarea>
                    </div>
                    <div class="grid grid-cols-2 gap-4 mb-4">
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Precio</label>
                            <input type="number" id="precio" step="0.01" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="0.00">
                        </div>
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Stock Actual</label>
                            <input type="number" id="stockActual" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="0">
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-4 mb-4">
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Stock Mínimo</label>
                            <input type="number" id="stockMinimo" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="0">
                        </div>
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Marca</label>
                            <input type="text" id="marca" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Marca">
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Modelo</label>
                            <input type="text" id="modelo" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Modelo">
                        </div>
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Categoría</label>
                            <input type="text" id="categoria" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Categoría">
                        </div>
                    </div>
                </div>
            `,
            showCancelButton: true,
            confirmButtonText: 'Crear',
            cancelButtonText: 'Cancelar',
            confirmButtonColor: '#3b82f6',
            cancelButtonColor: '#6b7280',
            preConfirm: () => {
                const nombre = document.getElementById('nombre').value;
                const codigo = document.getElementById('codigo').value;

                if (!nombre || !codigo) {
                    Swal.showValidationMessage('El nombre y código son requeridos');
                    return false;
                }

                return {
                    nombre,
                    codigoRepuesto: codigo,
                    descripcion: document.getElementById('descripcion').value,
                    precio: parseFloat(document.getElementById('precio').value) || 0,
                    stockActual: parseInt(document.getElementById('stockActual').value) || 0,
                    stockMinimo: parseInt(document.getElementById('stockMinimo').value) || 0,
                    marca: document.getElementById('marca').value,
                    modelo: document.getElementById('modelo').value,
                    categoria: document.getElementById('categoria').value
                };
            }
        }).then((result) => {
            if (result.isConfirmed) {
                this.dispatchEvent(new CustomEvent('repuesto-creado', { detail: result.value }));
                
                Swal.fire({
                    icon: 'success',
                    title: '¡Creado!',
                    text: 'El repuesto ha sido creado exitosamente',
                    confirmButtonColor: '#3b82f6'
                });
            }
        });
    }

    abrirModalEditar(repuesto) {
        Swal.fire({
            title: 'Editar Repuesto',
            html: `
                <div class="text-left">
                    <div class="mb-4">
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Nombre</label>
                        <input type="text" id="nombre" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value="${this.escaparHTML(repuesto.nombre)}">
                    </div>
                    <div class="mb-4">
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Código</label>
                        <input type="text" id="codigo" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value="${this.escaparHTML(repuesto.codigoRepuesto)}" disabled>
                    </div>
                    <div class="mb-4">
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Descripción</label>
                        <textarea id="descripcion" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" rows="3">${this.escaparHTML(repuesto.descripcion || '')}</textarea>
                    </div>
                    <div class="grid grid-cols-2 gap-4 mb-4">
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Precio</label>
                            <input type="number" id="precio" step="0.01" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value="${repuesto.precio}">
                        </div>
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Stock Actual</label>
                            <input type="number" id="stockActual" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value="${repuesto.stockActual}">
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-4 mb-4">
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Stock Mínimo</label>
                            <input type="number" id="stockMinimo" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value="${repuesto.stockMinimo}">
                        </div>
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Marca</label>
                            <input type="text" id="marca" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value="${this.escaparHTML(repuesto.marca || '')}">
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Modelo</label>
                            <input type="text" id="modelo" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value="${this.escaparHTML(repuesto.modelo || '')}">
                        </div>
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Categoría</label>
                            <input type="text" id="categoria" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value="${this.escaparHTML(repuesto.categoria || '')}">
                        </div>
                    </div>
                </div>
            `,
            showCancelButton: true,
            confirmButtonText: 'Guardar',
            cancelButtonText: 'Cancelar',
            confirmButtonColor: '#3b82f6',
            cancelButtonColor: '#6b7280',
            preConfirm: () => {
                const nombre = document.getElementById('nombre').value;

                if (!nombre) {
                    Swal.showValidationMessage('El nombre es requerido');
                    return false;
                }

                return {
                    id: repuesto.id,
                    nombre,
                    descripcion: document.getElementById('descripcion').value,
                    precio: parseFloat(document.getElementById('precio').value) || 0,
                    stockActual: parseInt(document.getElementById('stockActual').value) || 0,
                    stockMinimo: parseInt(document.getElementById('stockMinimo').value) || 0,
                    marca: document.getElementById('marca').value,
                    modelo: document.getElementById('modelo').value,
                    categoria: document.getElementById('categoria').value
                };
            }
        }).then((result) => {
            if (result.isConfirmed) {
                this.dispatchEvent(new CustomEvent('repuesto-actualizado', { detail: result.value }));
                
                Swal.fire({
                    icon: 'success',
                    title: '¡Actualizado!',
                    text: 'El repuesto ha sido actualizado exitosamente',
                    confirmButtonColor: '#3b82f6'
                });
            }
        });
    }

    confirmarEliminar(id) {
        const repuesto = this._repuestos.find(r => r.id == id);

        Swal.fire({
            title: '¿Eliminar repuesto?',
            html: `
                <div class="text-left">
                    <p class="text-gray-700">¿Estás seguro de que deseas eliminar:</p>
                    <p class="font-bold text-lg text-gray-900 mt-2">${this.escaparHTML(repuesto.nombre)}</p>
                    <p class="text-sm text-gray-600">Código: ${this.escaparHTML(repuesto.codigoRepuesto)}</p>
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
                this._repuestos = this._repuestos.filter(r => r.id !== parseInt(id));
                this.render();

                this.dispatchEvent(new CustomEvent('repuesto-eliminado', {
                    detail: { id, datos: repuesto }
                }));

                Swal.fire({
                    icon: 'success',
                    title: '¡Eliminado!',
                    text: 'El repuesto ha sido eliminado exitosamente',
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

    getColorStock(stockActual, stockMinimo) {
        if (stockActual < stockMinimo) {
            return 'bg-red-100';
        } else if (stockActual <= stockMinimo + 5) {
            return 'bg-yellow-100';
        }
        return '';
    }

    actualizar(nuevaLista) {
        this._repuestos = nuevaLista;
        this.render();
    }
}