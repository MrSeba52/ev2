let solicitudes = [];

const form = document.getElementById('supportForm');
const clearButton = document.getElementById('clearButton');
const notificationOverlay = document.getElementById('notificationOverlay');
const notificationText = document.getElementById('notificationText');
const notificationClose = document.getElementById('notificationClose');
const tableBody = document.querySelector('#requestsTable tbody');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const values = {
        nombre: document.getElementById('name').value.trim(),
        correo: document.getElementById('email').value.trim(),
        area: document.getElementById('department').value.trim(),
        tipo: document.getElementById('tipo').value,
        descripcion: document.getElementById('request').value.trim(),
    };

    if (!values.nombre || !values.correo || !values.area || !values.tipo || !values.descripcion) {
        return;
    }

    // Agregar el objeto al arreglo usando push()
    solicitudes.push(values);

    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${escapeHtml(values.nombre)}</td>
        <td>${escapeHtml(values.correo)}</td>
        <td>${escapeHtml(values.area)}</td>
        <td>${escapeHtml(values.tipo)}</td>
        <td>${escapeHtml(values.descripcion)}</td>
    `;
    tableBody.appendChild(row);
    showSuccessMessage('La solicitud fue registrada con éxito.');
    form.reset();
    document.getElementById('tipo').value = '';
});

notificationClose.addEventListener('click', clearSuccessMessage);

clearButton.addEventListener('click', function () {
    form.reset();
    document.getElementById('tipo').value = '';
    clearSuccessMessage();
});

function showSuccessMessage(message) {
    if (notificationOverlay && notificationText) {
        notificationText.textContent = message;
        notificationOverlay.classList.add('visible');
        notificationOverlay.setAttribute('aria-hidden', 'false');
        setTimeout(clearSuccessMessage, 4000);
    }
}

function clearSuccessMessage() {
    if (notificationOverlay && notificationText) {
        notificationText.textContent = '';
        notificationOverlay.classList.remove('visible');
        notificationOverlay.setAttribute('aria-hidden', 'true');
    }
}

function escapeHtml(text) {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}
