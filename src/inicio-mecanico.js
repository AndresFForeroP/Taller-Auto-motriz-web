 async function cargarOrdenes() {
    try {
      const response = await fetch('/api/OrdenesServicio');
      if (!response.ok) throw new Error('Error al obtener las órdenes');
      const data = await response.json();
      const tbody = document.querySelector('#tablaOrdenes tbody');
      tbody.innerHTML = '';

      data.forEach(orden => {
        const fila = document.createElement('tr');
        fila.className = 'border-t';
        fila.innerHTML = `
          <td class="px-6 py-4 font-semibold">${orden.cliente || 'Sin cliente'}</td>
          <td class="px-6 py-4">${orden.vehiculo || 'N/A'}</td>
          <td class="px-6 py-4">${orden.fecha || '-'}</td>
          <td class="px-6 py-4">$${orden.monto?.toLocaleString() || '0'}</td>
          <td class="px-6 py-4 text-center">
            <span class="estado px-3 py-1 rounded-full text-white text-sm font-semibold ${obtenerColorEstado(orden.estado)}">
              ${orden.estado || 'Pendiente'}
            </span>
          </td>
          <td class="px-6 py-4 flex justify-center gap-3">
            <button class="btn-estado bg-green-400 hover:bg-green-500 text-white font-semibold px-4 py-2 rounded-lg" data-estado="Realizado">Realizado</button>
            <button class="btn-estado bg-yellow-400 hover:bg-yellow-500 text-white font-semibold px-4 py-2 rounded-lg" data-estado="Pendiente">Pendiente</button>
            <button class="btn-estado bg-blue-400 hover:bg-blue-500 text-white font-semibold px-4 py-2 rounded-lg" data-estado="En proceso">En proceso</button>
          </td>
        `;
        tbody.appendChild(fila);
      });

      activarBotonesEstado();
    } catch (error) {
      console.error('Error al cargar órdenes:', error);
    }
  }

  function obtenerColorEstado(estado) {
    switch (estado) {
      case 'Realizado': return 'bg-green-500';
      case 'Pendiente': return 'bg-yellow-400';
      case 'En proceso': return 'bg-blue-400';
      default: return 'bg-gray-400';
    }
  }

  function activarBotonesEstado() {
    document.querySelectorAll('.btn-estado').forEach(boton => {
      boton.addEventListener('click', async (e) => {
        const fila = e.target.closest('tr');
        const estadoSpan = fila.querySelector('.estado');
        const nuevoEstado = e.target.dataset.estado;
        const idOrden = fila.dataset.id;

        Swal.fire({
          title: '¿Cambiar estado?',
          text: `La orden pasará a estado "${nuevoEstado}".`,
          icon: 'question',
          showCancelButton: true,
          confirmButtonText: 'Sí, cambiar',
          cancelButtonText: 'Cancelar',
          confirmButtonColor: '#4ade80',
          cancelButtonColor: '#f87171'
        }).then(async (result) => {
          if (result.isConfirmed) {
            Swal.fire({
              title: 'Actualizando...',
              text: 'Por favor espera un momento.',
              allowOutsideClick: false,
              didOpen: () => {
                Swal.showLoading();
              }
            });

            try {
              await fetch(`/api/OrdenesServicio/${idOrden}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ estado: nuevoEstado })
              });

              estadoSpan.textContent = nuevoEstado;
              estadoSpan.className = `estado px-3 py-1 rounded-full text-white text-sm font-semibold ${obtenerColorEstado(nuevoEstado)}`;

              Swal.fire({
                icon: 'success',
                title: '¡Actualizado!',
                text: `La orden ahora está "${nuevoEstado}".`,
                timer: 1500,
                showConfirmButton: false
              });
            } catch (error) {
              Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'No se pudo actualizar el estado.',
              });
              console.error('Error al actualizar estado:', error);
            }
          }
        });
      });
    });
  }

  cargarOrdenes();