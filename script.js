// --- 1. Definición de Acciones y Botones por Rol (La "Clase" de cada rol) ---
// La clave es el rol (mayúsculas) y el valor es un array de objetos (botones/acciones).
const ROL_ACCIONES = {
    
    // ROL: ESTUDIANTE (Consultivo y Participativo)
    'ESTUDIANTE': [
        { id: 'calificaciones', text: 'Consultar Calificaciones', icon: 'fa-chart-bar', class: 'role-estudiante', action: () => alert('ESTUDIANTE: Módulo de Consulta de Calificaciones.') },
        { id: 'asistencia', text: 'Revisar Asistencia', icon: 'fa-user-check', class: 'role-estudiante', action: () => alert('ESTUDIANTE: Módulo de Revisión de Asistencia Histórica.') },
        { id: 'temarios', text: 'Ver Temarios y Contenidos', icon: 'fa-book-open', class: 'role-estudiante', action: () => alert('ESTUDIANTE: Módulo de Temarios Programados.') },
        { id: 'datos', text: 'Actualizar Datos Personales', icon: 'fa-user-edit', class: 'role-estudiante', action: () => alert('ESTUDIANTE: Módulo para actualizar correo/dirección.') },
        { id: 'comunicacion', text: 'Recibir Comunicados', icon: 'fa-envelope-open-text', class: 'role-estudiante', action: () => alert('ESTUDIANTE: Módulo de Comunicación Institucional.') },
    ],

    // ROL: DOCENTE (Gestión y Administración Académica)
    'DOCENTE': [
        { id: 'reg_asistencia', text: 'Registro y Gestión de Asistencia', icon: 'fa-clipboard-list', class: 'role-docente', action: () => alert('DOCENTE: Módulo de Registro y Reporte de Asistencia.') },
        { id: 'admin_calif', text: 'Administración de Calificaciones (0.0 a 5.0)', icon: 'fa-graduation-cap', class: 'role-docente', action: () => alert('DOCENTE: Módulo de Ingreso y Modificación de Notas.') },
        { id: 'org_temarios', text: 'Organización y Publicación de Temarios', icon: 'fa-file-alt', class: 'role-docente', action: () => alert('DOCENTE: Módulo de Creación de Unidades y Materiales.') },
        { id: 'comunicar', text: 'Enviar Mensajes a Padres/Alumnos', icon: 'fa-paper-plane', class: 'role-docente', action: () => alert('DOCENTE: Módulo de Comunicación Institucional.') },
        { id: 'gest_datos_est', text: 'Consulta de Datos de Estudiantes', icon: 'fa-users-cog', class: 'role-docente', action: () => alert('DOCENTE: Módulo de Consulta de Información de Alumnos.') },
    ],
    
    // ROL: PADRE DE FAMILIA (Consulta de Desempeño)
    'PADRE': [
        { id: 'cons_calif', text: 'Consulta de Calificaciones', icon: 'fa-calculator', class: 'role-padre', action: () => alert('PADRE: Módulo para revisar notas y promedios del estudiante.') },
        { id: 'rev_asist', text: 'Revisión de Asistencia', icon: 'fa-calendar-alt', class: 'role-padre', action: () => alert('PADRE: Módulo para ver ausencias y justificaciones del estudiante.') },
        { id: 'acceso_tem', text: 'Acceso a Temarios y Contenidos', icon: 'fa-folder-open', class: 'role-padre', action: () => alert('PADRE: Módulo para consultar el avance curricular.') },
        { id: 'recibir_com', text: 'Recepción de Comunicados', icon: 'fa-bell', class: 'role-padre', action: () => alert('PADRE: Módulo para recibir notificaciones institucionales.') },
    ],

    // ROL: ADMINISTRADOR (Gestión de Sistema)
    'ADMIN': [
        { id: 'gest_usuarios', text: 'Gestión de Usuarios (Crear/Editar/Eliminar)', icon: 'fa-user-shield', class: 'role-admin', action: () => alert('ADMIN: Módulo de Gestión de Cuentas (Docentes, Estudiantes, Padres).') },
        { id: 'control_perm', text: 'Control de Acceso y Permisos', icon: 'fa-unlock-alt', class: 'role-admin', action: () => alert('ADMIN: Módulo para definir niveles de autorización.') },
        { id: 'copias', text: 'Gestión de Copias de Seguridad', icon: 'fa-database', class: 'role-admin', action: () => alert('ADMIN: Módulo para respaldos automáticos y recuperación.') },
        { id: 'superv_mod', text: 'Supervisión Académica y Reportes', icon: 'fa-desktop', class: 'role-admin', action: () => alert('ADMIN: Módulo de Reportes Globales (Asistencia, Calificaciones).') },
        { id: 'validar_datos', text: 'Validación e Integridad de Datos', icon: 'fa-check-circle', class: 'role-admin', action: () => alert('ADMIN: Módulo de Supervisión de la integridad de la base de datos.') },
    ]
};

// --- 2. Función de Renderizado y Modificación de Clases ---

/**
 * Renderiza los botones funcionales y actualiza el título del panel.
 * @param {string} rol - El rol del usuario ('ESTUDIANTE', 'DOCENTE', 'PADRE', 'ADMIN').
 */
function renderizarPanel(rol) {
    const contenedor = document.getElementById('panel-botones');
    const titulo = document.getElementById('panel-titulo');
    contenedor.innerHTML = ''; // Limpiar el contenido anterior

    const acciones = ROL_ACCIONES[rol.toUpperCase()];
    const rolCapitalizado = rol.charAt(0).toUpperCase() + rol.slice(1).toLowerCase();

    if (!acciones) {
        titulo.textContent = 'Error de Acceso';
        contenedor.innerHTML = '<p class="text-danger">❌ Rol de usuario no reconocido o sin permisos.</p>';
        return;
    }

    titulo.textContent = PIGE - `Panel Principal` + rolCapitalizado;
    
    // Iterar sobre las acciones y crear los botones (modificación de clases sin dañar diseño)
    acciones.forEach(accion => {
        const btn = document.createElement('a');
        btn.href = '#';
        
        // *Aplicación de Clases:* Usamos la clase base 'pige-btn' (diseño) y la clase específica de rol (color/estilo).
        btn.className = `pige-btn` + accion.class;

        // *Funcionalidad:* Asignar la función de alerta (En un proyecto real, esto sería una llamada a una URL o API).
        btn.onclick = accion.action;

        // Contenido del botón
        btn.innerHTML = `
            <i class="fas ${accion.icon} icon"></i>
            <span>${accion.text}</span>
        `;
        
        contenedor.appendChild(btn);
    });
}


// --- 3. Simulación de Inicio de Sesión y Carga Inicial ---

/**
 * Simula el proceso de login. Almacena el rol y renderiza la vista.
 * @param {string} rol - El rol a simular.
 */
window.simularLogin = function(rol) {
    // En un proyecto real, esto lo haría el servidor después de autenticar.
    // Usamos localStorage para simular mantener el estado del rol.
    localStorage.setItem('pige_user_role', rol.toUpperCase());
    
    renderizarPanel(rol);
};

// Función que se ejecuta al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    const rolSimulado = localStorage.getItem('pige_user_role');
    
    if (rolSimulado) {
        renderizarPanel(rolSimulado);
    } else {
        // Si no hay rol almacenado (primer acceso), muestra un panel vacío con la opción de loguearse.
        document.getElementById('panel-titulo').textContent = 'PIGE - Inicie Sesión';
        document.getElementById('panel-botones').innerHTML = '<p>Por favor, utilice los botones superiores para simular un inicio de sesión y acceder a su panel.</p>';
    }
});