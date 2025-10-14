import Swal from 'sweetalert2';

export class OrdenesTaller extends HTMLElement {
    constructor() {
        super();
        this._ordenes = [];
        this.ordenSeleccionada = null;

        // Mapas para mostrar texto en vez de números (ajusta según tu enum real)
        this.tipoMap = {
            0: 'Mantenimiento',
            1: 'Reparación',
            2: 'Diagnóstico'
        };

        this.estadoMap = {
            0: 'Pendiente',
            1: 'En Proceso',
            2: 'Completada',
            3: 'Cancelada'
        };
    }

    // Acepta: array directo o objeto paginado { items: [...] }
    set ordenes(value) {
        const lista = Array.isArray(value) ? value : (value && value.items ? value.items : []);
        this._ordenes = lista;
        this.render();
    }

    render() {
        this.innerHTML = `
            <div class="grid grid-cols-2 gap-4 h-138">
                <div class="bg-gray-200 h-138 p-4 rounded-lg overflow-y-auto">
                    <div class="flex flex-col gap-4">
                        ${this._ordenes.length === 0 
                            ? '<div class="text-center text-gray-500 py-4">No hay órdenes disponibles</div>' 
                            : this._ordenes.map((orden, index) => `
                                <div class="flex items-center justify-between p-3 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition" data-id="${orden.id}">
                                    <div class="flex flex-col gap-1 flex-1">
                                        <span class="font-bold text-text">Orden #${orden.id}</span>
                                        <span class="text-sm text-gray-600">${this.escaparHTML(orden.cliente?.nombre || 'Sin cliente')}</span>
                                        <span class="text-xs text-gray-500">Vehículo: ${this.escaparHTML(orden.vehiculo?.modelo || orden.vehiculo?.marca || 'N/A')}</span>
                                        <span class="text-xs text-gray-500">VIN: ${this.escaparHTML(orden.vehiculo?.vin?.value || 'N/A')}</span>
                                        <span class="text-xs font-semibold ${this.getColorEstado(this.getEstadoTexto(orden.estado))}">${this.getEstadoTexto(orden.estado)}</span>
                                    </div>
                                    <div class="flex gap-2">
                                        <button class="abrir bg-blue-400 text-white font-semibold rounded-lg px-3 py-1 hover:bg-blue-600 transition text-sm" data-id="${orden.id}" data-index="${index}">Abrir</button>
                                        <button class="eliminar bg-red-400 text-white font-semibold rounded-lg px-3 py-1 hover:bg-red-600 transition text-sm" data-id="${orden.id}">Eliminar</button>
                                    </div>
                                </div>
                            `).join('')
                        }
                    </div>
                </div>

                <div class="relative">
                    <div id="verOrden" class="bg-gray-400 h-138 p-4 rounded-lg hidden overflow-y-auto">
                        <div class="flex justify-between items-center w-full mb-4">
                            <h1 class="font-bold">Visualizador de Orden:</h1>
                            <button id="nuevo" class="bg-green-400 text-text font-bold rounded-lg px-4 py-2 hover:bg-green-600 transition">Nuevo</button>
                        </div>
                        ${this.renderFormularioVer()}
                    </div>

                    <div id="editarOrden" class="bg-gray-400 h-138 p-4 rounded-lg hidden overflow-y-auto">
                        <div class="flex justify-between items-center w-full mb-4">
                            <h1 class="font-bold">Editar Orden:</h1>
                            <button id="guardar-update" class="bg-green-400 text-text font-bold rounded-lg px-4 py-2 hover:bg-green-600 transition">Guardar</button>
                        </div>
                        ${this.renderFormularioEditar()}
                    </div>

                    <div id="crearOrden" class="bg-gray-400 h-138 p-4 rounded-lg hidden overflow-y-auto">
                        <div class="flex justify-between items-center w-full mb-4">
                            <h1 class="font-bold">Generar Orden:</h1>
                            <button id="guardar-new" class="bg-green-400 text-text font-bold rounded-lg px-4 py-2 hover:bg-green-600 transition">Guardar</button>
                        </div>
                        ${this.renderFormularioCrear()}
                    </div>
                </div>
            </div>
        `;

        // Después de renderizar el HTML (rehacer listeners)
        this.agregarEventListeners();
    }

    // helpers para texto
    getTipoTexto(tipo) {
        return this.tipoMap[tipo] ?? String(tipo ?? 'N/A');
    }

    getEstadoTexto(estado) {
        // Algunos datos vienen como número; otros pueden venir como texto ya.
        if (estado === null || estado === undefined) return 'N/A';
        if (typeof estado === 'number') return this.estadoMap[estado] ?? `Estado ${estado}`;
        return String(estado);
    }

    renderFormularioVer() {
        return `
            <div class="grid gap-4">
                <div class="flex gap-4 items-center">
                    <h2 class="text-text font-semibold min-w-max">Cliente:</h2>
                    <input id="viewCliente" type="text" disabled class="cursor-not-allowed w-full py-2 px-4 bg-white rounded-lg">
                </div>
                <div class="flex gap-4 items-center">
                    <h2 class="text-text font-semibold min-w-max">Vehículo:</h2>
                    <input id="viewVehiculo" type="text" disabled class="cursor-not-allowed w-full py-2 px-4 bg-white rounded-lg">
                </div>
                <div class="flex gap-4 items-center">
                    <h2 class="text-text font-semibold min-w-max">Tipo Orden:</h2>
                    <input id="viewTipo" type="text" disabled class="cursor-not-allowed w-full py-2 px-4 bg-white rounded-lg">
                </div>
                <div class="flex gap-4 items-center">
                    <h2 class="text-text font-semibold min-w-max">Estado:</h2>
                    <input id="viewEstado" type="text" disabled class="cursor-not-allowed w-full py-2 px-4 bg-white rounded-lg">
                </div>
                <div class="flex gap-4 items-center">
                    <h2 class="text-text font-semibold min-w-max">Fecha Estimada:</h2>
                    <input id="viewFechaEstimada" type="text" disabled class="cursor-not-allowed w-full py-2 px-4 bg-white rounded-lg">
                </div>
                <div class="flex gap-4 items-center">
                    <h2 class="text-text font-semibold min-w-max">Monto Estimado:</h2>
                    <input id="viewMontoEstimado" type="text" disabled class="cursor-not-allowed w-full py-2 px-4 bg-white rounded-lg">
                </div>
                <div class="gap-4 items-start w-full">
                    <h2 class="text-text font-semibold">Observaciones:</h2>
                    <textarea id="viewObservaciones" disabled class="cursor-not-allowed w-full py-2 px-4 bg-white rounded-lg resize-none h-20"></textarea>
                </div>
                <button id="editar-btn" class="bg-blue-400 text-text font-bold rounded-lg px-4 py-2 hover:bg-blue-600 transition">Editar</button>
            </div>
        `;
    }

    renderFormularioEditar() {
        return `
            <div class="grid gap-4">
                <div class="flex gap-4 items-center">
                    <h2 class="text-text font-semibold min-w-max">Cliente:</h2>
                    <input id="editCliente" type="text" disabled class="cursor-not-allowed w-full py-2 px-4 bg-white rounded-lg">
                </div>
                <div class="flex gap-4 items-center">
                    <h2 class="text-text font-semibold min-w-max">Vehículo:</h2>
                    <input id="editVehiculo" type="text" disabled class="cursor-not-allowed w-full py-2 px-4 bg-white rounded-lg">
                </div>
                <div class="flex gap-4 items-center">
                    <h2 class="text-text font-semibold min-w-max">Tipo Orden:</h2>
                    <input id="editTipo" type="text" class="w-full py-2 px-4 bg-white rounded-lg">
                </div>
                <div class="flex gap-4 items-center">
                    <h2 class="text-text font-semibold min-w-max">Estado:</h2>
                    <input id="editEstado" type="text" class="w-full py-2 px-4 bg-white rounded-lg">
                </div>
                <div class="flex gap-4 items-center">
                    <h2 class="text-text font-semibold min-w-max">Fecha Estimada:</h2>
                    <input id="editFechaEstimada" type="date" class="w-full py-2 px-4 bg-white rounded-lg">
                </div>
                <div class="flex gap-4 items-center">
                    <h2 class="text-text font-semibold min-w-max">Monto Estimado:</h2>
                    <input id="editMontoEstimado" type="number" step="0.01" class="w-full py-2 px-4 bg-white rounded-lg">
                </div>
                <div class="gap-4 items-start w-full">
                    <h2 class="text-text font-semibold">Observaciones:</h2>
                    <textarea id="editObservaciones" class="w-full py-2 px-4 bg-white rounded-lg resize-none h-20"></textarea>
                </div>
            </div>
        `;
    }

    renderFormularioCrear() {
        return `
            <div class="grid gap-4">
                <div class="flex gap-4 items-center">
                    <h2 class="text-text font-semibold min-w-max">Cliente:</h2>
                    <input id="crearCliente" type="text" placeholder="Nombre del cliente" class="w-full py-2 px-4 bg-white rounded-lg">
                </div>
                <div class="flex gap-4 items-center">
                    <h2 class="text-text font-semibold min-w-max">Vehículo:</h2>
                    <input id="crearVehiculo" type="text" placeholder="Placa del vehículo" class="w-full py-2 px-4 bg-white rounded-lg">
                </div>
                <div class="flex gap-4 items-center">
                    <h2 class="text-text font-semibold min-w-max">Tipo Orden:</h2>
                    <input id="crearTipo" type="text" placeholder="Tipo de orden" class="w-full py-2 px-4 bg-white rounded-lg">
                </div>
                <div class="flex gap-4 items-center">
                    <h2 class="text-text font-semibold min-w-max">Estado:</h2>
                    <input id="crearEstado" type="text" placeholder="Estado de la orden" class="w-full py-2 px-4 bg-white rounded-lg">
                </div>
                <div class="flex gap-4 items-center">
                    <h2 class="text-text font-semibold min-w-max">Fecha Estimada:</h2>
                    <input id="crearFechaEstimada" type="date" class="w-full py-2 px-4 bg-white rounded-lg">
                </div>
                <div class="flex gap-4 items-center">
                    <h2 class="text-text font-semibold min-w-max">Monto Estimado:</h2>
                    <input id="crearMontoEstimado" type="number" step="0.01" placeholder="0.00" class="w-full py-2 px-4 bg-white rounded-lg">
                </div>
                <div class="gap-4 items-start w-full">
                    <h2 class="text-text font-semibold">Observaciones:</h2>
                    <textarea id="crearObservaciones" placeholder="Observaciones de la orden..." class="w-full py-2 px-4 bg-white rounded-lg resize-none h-20"></textarea>
                </div>
            </div>
        `;
    }

    agregarEventListeners() {
        // IMPORTANTE: como render reemplaza el innerHTML, debemos volver a seleccionar los botones cada vez.
        // Botones de Abrir
        this.querySelectorAll('.abrir').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = Number(e.currentTarget.dataset.index);
                const orden = this._ordenes[index];
                if (orden) this.abrirOrden(orden);
            });
        });

        // Botones de Eliminar
        this.querySelectorAll('.eliminar').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.dataset.id;
                this.confirmarEliminar(id);
            });
        });

        // Botones de formularios
        const btnNuevo = this.querySelector('#nuevo');
        const btnEditar = this.querySelector('#editar-btn');
        const btnGuardarUpdate = this.querySelector('#guardar-update');
        const btnGuardarNew = this.querySelector('#guardar-new');

        if (btnNuevo) {
            btnNuevo.addEventListener('click', () => this.mostrarFormularioCrear());
        }

        if (btnEditar) {
            btnEditar.addEventListener('click', () => this.mostrarFormularioEditar());
        }

        if (btnGuardarUpdate) {
            btnGuardarUpdate.addEventListener('click', () => this.guardarEdicion());
        }

        if (btnGuardarNew) {
            btnGuardarNew.addEventListener('click', () => this.guardarNuevaOrden());
        }
    }

    abrirOrden(orden) {
        this.ordenSeleccionada = orden;
        
        document.getElementById('verOrden').classList.remove('hidden');
        document.getElementById('editarOrden').classList.add('hidden');
        document.getElementById('crearOrden').classList.add('hidden');

        document.getElementById('viewCliente').value = this.escaparHTML(orden.cliente?.nombre || 'Sin cliente');
        // Mostrar modelo / marca / VIN según exista
        document.getElementById('viewVehiculo').value = this.escaparHTML(orden.vehiculo?.modelo ?? orden.vehiculo?.marca ?? 'N/A');
        document.getElementById('viewTipo').value = this.getTipoTexto(orden.tipoOrdenServicio);
        document.getElementById('viewEstado').value = this.getEstadoTexto(orden.estado);
        document.getElementById('viewFechaEstimada').value = orden.fechaEstimadaEntrega 
            ? new Date(orden.fechaEstimadaEntrega).toLocaleDateString() 
            : '';
        document.getElementById('viewMontoEstimado').value = orden.montoEstimado ?? '0.00';
        document.getElementById('viewObservaciones').value = this.escaparHTML(orden.observaciones || '');
    }

    mostrarFormularioEditar() {
        if (!this.ordenSeleccionada) return;

        document.getElementById('verOrden').classList.add('hidden');
        document.getElementById('editarOrden').classList.remove('hidden');
        document.getElementById('crearOrden').classList.add('hidden');

        document.getElementById('editCliente').value = this.escaparHTML(this.ordenSeleccionada.cliente?.nombre || 'Sin cliente');
        document.getElementById('editVehiculo').value = this.escaparHTML(this.ordenSeleccionada.vehiculo?.modelo || 'N/A');
        document.getElementById('editTipo').value = this.getTipoTexto(this.ordenSeleccionada.tipoOrdenServicio);
        document.getElementById('editEstado').value = this.getEstadoTexto(this.ordenSeleccionada.estado);
        document.getElementById('editFechaEstimada').value = this.ordenSeleccionada.fechaEstimadaEntrega 
            ? new Date(this.ordenSeleccionada.fechaEstimadaEntrega).toISOString().split('T')[0]
            : '';
        document.getElementById('editMontoEstimado').value = this.ordenSeleccionada.montoEstimado ?? '0.00';
        document.getElementById('editObservaciones').value = this.escaparHTML(this.ordenSeleccionada.observaciones || '');
    }

    mostrarFormularioCrear() {
        document.getElementById('verOrden').classList.add('hidden');
        document.getElementById('editarOrden').classList.add('hidden');
        document.getElementById('crearOrden').classList.remove('hidden');

        // Limpiar formulario
        document.getElementById('crearCliente').value = '';
        document.getElementById('crearVehiculo').value = '';
        document.getElementById('crearTipo').value = '';
        document.getElementById('crearEstado').value = '';
        document.getElementById('crearFechaEstimada').value = '';
        document.getElementById('crearMontoEstimado').value = '';
        document.getElementById('crearObservaciones').value = '';
    }

    guardarEdicion() {
        const datos = {
            id: this.ordenSeleccionada.id,
            tipoOrdenServicio: document.getElementById('editTipo').value,
            estado: document.getElementById('editEstado').value,
            fechaEstimadaEntrega: document.getElementById('editFechaEstimada').value,
            montoEstimado: parseFloat(document.getElementById('editMontoEstimado').value) || null,
            observaciones: document.getElementById('editObservaciones').value
        };

        this.dispatchEvent(new CustomEvent('orden-actualizada', { detail: datos }));

        Swal.fire({
            icon: 'success',
            title: '¡Actualizado!',
            text: 'La orden ha sido actualizada exitosamente',
            confirmButtonColor: '#3b82f6'
        });

        document.getElementById('verOrden').classList.remove('hidden');
        document.getElementById('editarOrden').classList.add('hidden');
    }

    guardarNuevaOrden() {
        const cliente = document.getElementById('crearCliente').value;
        const vehiculo = document.getElementById('crearVehiculo').value;
        const tipo = document.getElementById('crearTipo').value;
        const estado = document.getElementById('crearEstado').value;

        if (!cliente || !vehiculo || !tipo || !estado) {
            Swal.showValidationMessage('Todos los campos son requeridos');
            return;
        }

        const datos = {
            cliente,
            vehiculo,
            tipoOrdenServicio: tipo,
            estado,
            fechaEstimadaEntrega: document.getElementById('crearFechaEstimada').value,
            montoEstimado: parseFloat(document.getElementById('crearMontoEstimado').value) || null,
            observaciones: document.getElementById('crearObservaciones').value
        };

        this.dispatchEvent(new CustomEvent('orden-creada', { detail: datos }));

        Swal.fire({
            icon: 'success',
            title: '¡Creado!',
            text: 'La orden ha sido creada exitosamente',
            confirmButtonColor: '#3b82f6'
        });

        document.getElementById('crearOrden').classList.add('hidden');
        document.getElementById('verOrden').classList.remove('hidden');
    }

    confirmarEliminar(id) {
        const orden = this._ordenes.find(o => o.id == id);

        Swal.fire({
            title: '¿Eliminar orden?',
            html: `
                <div class="text-left">
                    <p class="text-gray-700">¿Estás seguro de que deseas eliminar:</p>
                    <p class="font-bold text-lg text-gray-900 mt-2">Orden #${orden?.id ?? id}</p>
                    <p class="text-sm text-gray-600">${this.escaparHTML(orden?.cliente?.nombre || 'Sin cliente')}</p>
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
                this._ordenes = this._ordenes.filter(o => o.id !== parseInt(id));
                this.render();

                this.dispatchEvent(new CustomEvent('orden-eliminada', {
                    detail: { id, datos: orden }
                }));

                Swal.fire({
                    icon: 'success',
                    title: '¡Eliminado!',
                    text: 'La orden ha sido eliminada exitosamente',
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

    getColorEstado(estadoTexto) {
        const colores = {
            'Pendiente': 'text-yellow-600 font-semibold',
            'En Proceso': 'text-blue-600 font-semibold',
            'Completada': 'text-green-600 font-semibold',
            'Cancelada': 'text-red-600 font-semibold'
        };
        return colores[estadoTexto] || 'text-gray-600 font-semibold';
    }

    actualizar(nuevaLista) {
        this.ordenes = nuevaLista;
    }
}
