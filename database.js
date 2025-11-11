// ===== PIGE - SISTEMA DE BASE DE DATOS LOCAL =====
class PIDatabase {
    constructor() {
        this.dbName = 'PIGEDatabase';
        this.version = 3; // Versión incrementada
        this.db = null;
    }

    // Inicializar base de datos
    async init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.version);

            request.onerror = () => {
                console.error('❌ Error abriendo base de datos:', request.error);
                reject(request.error);
            };
            
            request.onsuccess = () => {
                this.db = request.result;
                console.log('✅ Base de datos abierta correctamente');
                resolve(this.db);
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                console.log('🔄 Actualizando base de datos a versión:', this.version);
                
                // Crear object stores (tablas) si no existen
                if (!db.objectStoreNames.contains('users')) {
                    console.log('➕ Creando store: users');
                    const usersStore = db.createObjectStore('users', { keyPath: 'id', autoIncrement: true });
                    usersStore.createIndex('email', 'email', { unique: true });
                    usersStore.createIndex('rol', 'rol', { unique: false });
                }

                if (!db.objectStoreNames.contains('students')) {
                    console.log('➕ Creando store: students');
                    const studentsStore = db.createObjectStore('students', { keyPath: 'id' });
                    studentsStore.createIndex('grado', 'grado', { unique: false });
                    studentsStore.createIndex('estado', 'estado', { unique: false });
                }

                if (!db.objectStoreNames.contains('grades')) {
                    console.log('➕ Creando store: grades');
                    const gradesStore = db.createObjectStore('grades', { keyPath: 'id', autoIncrement: true });
                    gradesStore.createIndex('studentId', 'studentId', { unique: false });
                    gradesStore.createIndex('subject', 'subject', { unique: false });
                    gradesStore.createIndex('period', 'period', { unique: false });
                }

                if (!db.objectStoreNames.contains('attendance')) {
                    console.log('➕ Creando store: attendance');
                    const attendanceStore = db.createObjectStore('attendance', { keyPath: 'id', autoIncrement: true });
                    attendanceStore.createIndex('date', 'date', { unique: false });
                    attendanceStore.createIndex('studentId', 'studentId', { unique: false });
                }

                if (!db.objectStoreNames.contains('syllabus')) {
                    console.log('➕ Creando store: syllabus');
                    const syllabusStore = db.createObjectStore('syllabus', { keyPath: 'id', autoIncrement: true });
                    syllabusStore.createIndex('subject', 'subject', { unique: false });
                    syllabusStore.createIndex('grade', 'grade', { unique: false });
                }

                if (!db.objectStoreNames.contains('messages')) {
                    console.log('➕ Creando store: messages');
                    const messagesStore = db.createObjectStore('messages', { keyPath: 'id', autoIncrement: true });
                    messagesStore.createIndex('from', 'from', { unique: false });
                    messagesStore.createIndex('to', 'to', { unique: false });
                    messagesStore.createIndex('unread', 'unread', { unique: false });
                }
            };
        });
    }

    // Métodos genéricos para CRUD
    async add(storeName, data) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readwrite');
            const store = transaction.objectStore(storeName);
            const request = store.add(data);

            request.onsuccess = () => {
                console.log('✅ Dato agregado a', storeName, 'ID:', request.result);
                resolve(request.result);
            };
            request.onerror = () => {
                console.error('❌ Error agregando dato a', storeName, request.error);
                reject(request.error);
            };
        });
    }

    async get(storeName, key) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readonly');
            const store = transaction.objectStore(storeName);
            const request = store.get(key);

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async getAll(storeName, indexName = null, query = null) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readonly');
            const store = transaction.objectStore(storeName);
            const target = indexName ? store.index(indexName) : store;
            const request = query ? target.getAll(query) : target.getAll();

            request.onsuccess = () => {
                console.log('📦 Datos obtenidos de', storeName + ':', request.result.length, 'registros');
                resolve(request.result);
            };
            request.onerror = () => {
                console.error('❌ Error obteniendo datos de', storeName, request.error);
                reject(request.error);
            };
        });
    }

    async update(storeName, data) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readwrite');
            const store = transaction.objectStore(storeName);
            const request = store.put(data);

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async delete(storeName, key) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readwrite');
            const store = transaction.objectStore(storeName);
            const request = store.delete(key);

            request.onsuccess = () => resolve(true);
            request.onerror = () => reject(request.error);
        });
    }

    // Métodos específicos para PIGE - INICIALIZACIÓN MEJORADA
    async initializeDefaultData() {
        try {
            const users = await this.getAll('users');
            console.log('👥 Usuarios en BD:', users.length);
            
            if (users.length === 0) {
                console.log('📝 Creando usuarios por defecto...');
                
                const defaultUsers = [
                    {
                        nombre: "Administrador PIGE",
                        email: "admin@pige.edu.co",
                        password: "admin123",
                        rol: "administrador",
                        fechaRegistro: new Date().toISOString()
                    },
                    {
                        nombre: "Docente Ejemplo",
                        email: "docente@pige.edu.co",
                        password: "docente123",
                        rol: "docente",
                        fechaRegistro: new Date().toISOString()
                    },
                    {
                        nombre: "Estudiante Ejemplo",
                        email: "estudiante@pige.edu.co",
                        password: "estudiante123",
                        rol: "estudiante",
                        fechaRegistro: new Date().toISOString()
                    },
                    {
                        nombre: "Padre Familia Ejemplo",
                        email: "padre@pige.edu.co",
                        password: "padre123",
                        rol: "padre_familia",
                        fechaRegistro: new Date().toISOString()
                    }
                ];
                
                for (const user of defaultUsers) {
                    await this.add('users', user);
                }
                
                console.log('✅ Usuarios por defecto creados correctamente');
                
                // Crear estudiantes de ejemplo con datos reales
                const defaultStudents = [
                    {
                        id: "2025-001",
                        nombre: "María González",
                        grado: "Grado 5",
                        promedio: 4.6,
                        asistencia: 95,
                        estado: "Activo",
                        fechaNacimiento: "2014-03-15",
                        direccion: "Calle 123, Vereda La Capilla",
                        telefono: "3001234567",
                        nombreContacto: "Ana González",
                        telefonoContacto: "3007654321"
                    },
                    {
                        id: "2025-002", 
                        nombre: "Carlos Ramírez",
                        grado: "Grado 5",
                        promedio: 4.2,
                        asistencia: 92,
                        estado: "Activo",
                        fechaNacimiento: "2014-07-22",
                        direccion: "Carrera 45 #67-89",
                        telefono: "3002345678",
                        nombreContacto: "Laura Ramírez",
                        telefonoContacto: "3008765432"
                    },
                    {
                        id: "2025-003",
                        nombre: "Ana López", 
                        grado: "Grado 4",
                        promedio: 4.8,
                        asistencia: 98,
                        estado: "Activo",
                        fechaNacimiento: "2015-05-10",
                        direccion: "Avenida Principal 789",
                        telefono: "3003456789",
                        nombreContacto: "Pedro López",
                        telefonoContacto: "3009876543"
                    },
                    {
                        id: "2025-004",
                        nombre: "Pedro Sánchez",
                        grado: "Grado 3",
                        promedio: 4.1,
                        asistencia: 88,
                        estado: "Activo",
                        fechaNacimiento: "2016-08-15",
                        direccion: "Diagonal 56 #12-34",
                        telefono: "3004567890",
                        nombreContacto: "María Sánchez",
                        telefonoContacto: "3000987654"
                    }
                ];

                for (const student of defaultStudents) {
                    await this.add('students', student);
                }
                
                console.log('✅ Estudiantes de ejemplo creados');
                
                // Crear calificaciones de ejemplo
                const defaultGrades = [
                    {
                        studentId: "2025-001",
                        studentName: "María González",
                        subject: "Matemáticas",
                        period: "2024-1",
                        grade: 4.5,
                        date: "2024-10-15",
                        tipoEvaluacion: "Examen Parcial",
                        observations: "Excelente desempeño"
                    },
                    {
                        studentId: "2025-001",
                        studentName: "María González",
                        subject: "Ciencias",
                        period: "2024-1",
                        grade: 4.7,
                        date: "2024-10-18",
                        tipoEvaluacion: "Laboratorio",
                        observations: "Muy buen trabajo práctico"
                    },
                    {
                        studentId: "2025-002",
                        studentName: "Carlos Ramírez", 
                        subject: "Matemáticas",
                        period: "2024-1",
                        grade: 4.2,
                        date: "2024-10-16",
                        tipoEvaluacion: "Examen Parcial",
                        observations: "Buen desempeño"
                    },
                    {
                        studentId: "2025-002",
                        studentName: "Carlos Ramírez",
                        subject: "Ciencias",
                        period: "2024-1", 
                        grade: 4.0,
                        date: "2024-10-19",
                        tipoEvaluacion: "Laboratorio",
                        observations: "Trabajo aceptable"
                    },
                    {
                        studentId: "2025-003",
                        studentName: "Ana López",
                        subject: "Matemáticas",
                        period: "2024-1",
                        grade: 4.8,
                        date: "2024-10-17",
                        tipoEvaluacion: "Examen Parcial",
                        observations: "Desempeño excepcional"
                    },
                    {
                        studentId: "2025-001",
                        studentName: "María González",
                        subject: "Español",
                        period: "2024-1",
                        grade: 4.6,
                        date: "2024-10-20",
                        tipoEvaluacion: "Ensayo",
                        observations: "Excelente redacción"
                    }
                ];

                for (const grade of defaultGrades) {
                    await this.add('grades', grade);
                }
                
                console.log('✅ Calificaciones de ejemplo creadas');
                
                // Crear temarios de ejemplo
                const defaultSyllabus = [
                    {
                        subject: "Matemáticas",
                        grade: "Grado 5",
                        teacher: "Juan Pérez",
                        units: ["Números y operaciones", "Geometría y medida", "Estadística y probabilidad", "Álgebra básica"],
                        descripcion: "Curso de matemáticas para quinto grado enfocado en el desarrollo del pensamiento lógico-matemático",
                        fechaPublicacion: "2024-01-15T00:00:00.000Z",
                        activo: true
                    },
                    {
                        subject: "Ciencias",
                        grade: "Grado 5", 
                        teacher: "María Rodríguez",
                        units: ["Seres vivos", "Materia y energía", "Tierra y universo", "Ecosistemas"],
                        descripcion: "Curso de ciencias naturales para quinto grado con enfoque experimental",
                        fechaPublicacion: "2024-01-15T00:00:00.000Z",
                        activo: true
                    },
                    {
                        subject: "Español",
                        grade: "Grado 5",
                        teacher: "Ana Martínez",
                        units: ["Comprensión lectora", "Expresión escrita", "Gramática", "Literatura"],
                        descripcion: "Curso de lengua castellana para desarrollar habilidades comunicativas",
                        fechaPublicacion: "2024-01-15T00:00:00.000Z", 
                        activo: true
                    },
                    {
                        subject: "Matemáticas",
                        grade: "Grado 4",
                        teacher: "Carlos López",
                        units: ["Operaciones básicas", "Fracciones", "Geometría", "Medidas"],
                        descripcion: "Curso de matemáticas para cuarto grado",
                        fechaPublicacion: "2024-01-15T00:00:00.000Z",
                        activo: true
                    }
                ];

                for (const syllabus of defaultSyllabus) {
                    await this.add('syllabus', syllabus);
                }
                
                console.log('✅ Temarios de ejemplo creados');
                
                // Crear mensajes de ejemplo
                const defaultMessages = [
                    {
                        from: "Sistema PIGE",
                        to: "all",
                        subject: "🎉 Bienvenido a PIGE",
                        content: "Bienvenido a la Plataforma Integrada de Gestión Escolar. Esperamos que disfrute usando nuestro sistema para gestionar toda la información académica de manera eficiente y organizada.",
                        date: "2024-01-01",
                        unread: true
                    },
                    {
                        from: "Juan Pérez - Docente",
                        to: "Grado 5",
                        subject: "📚 Recordatorio: Tarea de Matemáticas",
                        content: "Estimados estudiantes y padres de familia, les recuerdo que la tarea de matemáticas sobre fracciones debe ser entregada el próximo viernes. Cualquier duda pueden contactarme.",
                        date: "2024-10-28",
                        unread: true
                    },
                    {
                        from: "Administración",
                        to: "all",
                        subject: "🏫 Reunión de Padres",
                        content: "Se convoca a reunión general de padres de familia el próximo sábado 2 de noviembre a las 9:00 AM en el auditorio principal. Temas: Rendimiento académico y actividades del segundo periodo.",
                        date: "2024-10-25",
                        unread: false
                    },
                    {
                        from: "María Rodríguez - Docente",
                        to: "Grado 5",
                        subject: "🔬 Práctica de Laboratorio",
                        content: "El próximo martes realizaremos la práctica de laboratorio sobre los estados de la materia. Por favor traer bata y cuaderno de apuntes.",
                        date: "2024-10-26",
                        unread: true
                    }
                ];

                for (const message of defaultMessages) {
                    await this.add('messages', message);
                }
                
                console.log('✅ Mensajes de ejemplo creados');
                
            } else {
                console.log('✅ La base de datos ya contiene datos');
            }
        } catch (error) {
            console.error('❌ Error inicializando datos por defecto:', error);
        }
    }

    // Métodos específicos para estadísticas
    async getDashboardStats() {
        try {
            const students = await this.getAll('students');
            const grades = await this.getAll('grades');
            const messages = await this.getAll('messages');

            const totalStudents = students.length;
            
            // Calcular asistencia promedio
            const attendanceAvg = students.length > 0 ? 
                Math.round(students.reduce((sum, student) => sum + (student.asistencia || 0), 0) / students.length) : 0;
            
            // Calcular promedio general de notas
            const gradeAvg = grades.length > 0 ? 
                parseFloat((grades.reduce((sum, grade) => sum + grade.grade, 0) / grades.length).toFixed(2)) : 0;
            
            // Contar mensajes no leídos
            const unreadMessages = messages.filter(msg => msg.unread).length;

            return {
                totalStudents,
                attendanceAvg,
                gradeAvg,
                unreadMessages
            };
        } catch (error) {
            console.error('❌ Error obteniendo estadísticas:', error);
            return {
                totalStudents: 0,
                attendanceAvg: 0,
                gradeAvg: 0,
                unreadMessages: 0
            };
        }
    }

    // Métodos específicos para búsquedas
    async searchStudents(query) {
        try {
            const students = await this.getAll('students');
            return students.filter(student => 
                student.nombre.toLowerCase().includes(query.toLowerCase()) ||
                student.id.toLowerCase().includes(query.toLowerCase()) ||
                student.grado.toLowerCase().includes(query.toLowerCase())
            );
        } catch (error) {
            console.error('❌ Error buscando estudiantes:', error);
            return [];
        }
    }

    async getGradesByStudent(studentId) {
        try {
            return await this.getAll('grades', 'studentId', studentId);
        } catch (error) {
            console.error('❌ Error obteniendo calificaciones del estudiante:', error);
            return [];
        }
    }

    async getGradesBySubject(subject) {
        try {
            return await this.getAll('grades', 'subject', subject);
        } catch (error) {
            console.error('❌ Error obteniendo calificaciones por materia:', error);
            return [];
        }
    }

    async getUnreadMessages() {
        try {
            return await this.getAll('messages', 'unread', true);
        } catch (error) {
            console.error('❌ Error obteniendo mensajes no leídos:', error);
            return [];
        }
    }

    async markMessageAsRead(messageId) {
        try {
            const message = await this.get('messages', messageId);
            if (message) {
                message.unread = false;
                await this.update('messages', message);
                return true;
            }
            return false;
        } catch (error) {
            console.error('❌ Error marcando mensaje como leído:', error);
            return false;
        }
    }

    async getSyllabusByGrade(grade) {
        try {
            return await this.getAll('syllabus', 'grade', grade);
        } catch (error) {
            console.error('❌ Error obteniendo temarios por grado:', error);
            return [];
        }
    }

    async getAttendanceByDate(date) {
        try {
            return await this.getAll('attendance', 'date', date);
        } catch (error) {
            console.error('❌ Error obteniendo asistencia por fecha:', error);
            return [];
        }
    }
}

// Instancia global de la base de datos
const PIGEDB = new PIDatabase();

// Inicializar base de datos cuando se carga la página
document.addEventListener('DOMContentLoaded', async () => {
    try {
        console.log('🗄️ Inicializando base de datos PIGE...');
        await PIGEDB.init();
        await PIGEDB.initializeDefaultData();
        console.log('✅ Base de datos PIGE inicializada correctamente');
    } catch (error) {
        console.error('❌ Error inicializando base de datos:', error);
    }
});

console.log('✅ database.js cargado correctamente');