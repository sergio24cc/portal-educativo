/* ==========================================================================
   AulaConnect - Portal Educativo JS (Lógica Reactiva con Persistencia Local)
   ========================================================================== */

// --- DATOS POR DEFECTO PARA EL PORTAL ---
const DEFAULT_NEWS = [
    {
        id: "n1",
        title: "Entrega del Proyecto Trimestral de Ciencias",
        category: "Importante",
        author: "Prof. Alejandro Ortega",
        date: "2026-05-20",
        content: "Estimados estudiantes, recuerden que la entrega final de nuestro proyecto de investigación científica es el próximo viernes. Asegúrense de seguir paso a paso la rúbrica de evaluación disponible en la Guía de Aprendizaje N° 3. No se aceptarán entregas fuera de fecha sin justificativo.",
        likes: 6,
        likedBy: ["maria.lopez@escuela.com"],
        comments: [
            { author: "Juan Pérez", content: "Profesor, ¿es posible realizar la entrega en parejas o debe ser estrictamente individual?", date: "2026-05-20" },
            { author: "Prof. Alejandro Ortega", content: "Hola Juan, para este proyecto en particular está permitido conformar equipos de máximo dos integrantes.", date: "2026-05-20" }
        ]
    },
    {
        id: "n2",
        title: "Taller Interactivo de Programación en HTML/CSS",
        category: "Evento",
        author: "Prof. Alejandro Ortega",
        date: "2026-05-18",
        content: "¡Hola a todos! El próximo miércoles en la tarde tendremos una clase práctica e interactiva en la sala de sistemas. Diseñaremos nuestra primera página web desde cero. No olviden traer sus cuadernos y muchas ganas de programar.",
        likes: 12,
        likedBy: ["estudiante@escuela.com", "carlos.ruiz@escuela.com"],
        comments: [
            { author: "Sofía Castro", content: "¡Excelente iniciativa! Qué ganas de que llegue el miércoles.", date: "2026-05-19" }
        ]
    },
    {
        id: "n3",
        title: "Nuevas Guías de Matemáticas Disponibles",
        category: "Académico",
        author: "Prof. Alejandro Ortega",
        date: "2026-05-21",
        content: "Acabo de subir la nueva Guía sobre Ecuaciones Lineales y Sistemas 2x2. Incluye explicaciones detalladas y problemas resueltos paso a paso. Les recomiendo revisarla antes de nuestra clase del lunes.",
        likes: 3,
        likedBy: [],
        comments: []
    }
];

const DEFAULT_GUIDES = [
    {
        id: "g1",
        title: "Guía 1: Álgebra y Sistemas de Ecuaciones Lineales",
        subject: "Matemáticas",
        dueDate: "2026-06-05",
        description: "Estudio profundo de las ecuaciones de primer grado y métodos de resolución para sistemas lineales 2x2 (sustitución, igualación y reducción). Contiene 15 problemas aplicados a situaciones cotidianas.",
        fileUrl: "https://resources.aulaconnect.edu/guias/guia1_algebra.pdf"
    },
    {
        id: "g2",
        title: "Guía 2: Comprensión Lectora y Ensayos Argumentativos",
        subject: "Lenguaje",
        dueDate: "2026-06-12",
        description: "Aprende la estructura formal de un ensayo de opinión. Analizaremos las técnicas de argumentación sólidas, falacias lógicas comunes y redactaremos una propuesta individual basada en una noticia actual.",
        fileUrl: "https://resources.aulaconnect.edu/guias/guia2_lenguaje.pdf"
    },
    {
        id: "g3",
        title: "Guía 3: Leyes de Newton y Dinámica de la Materia",
        subject: "Ciencias",
        dueDate: "2026-05-29",
        description: "Principios fundamentales del movimiento de los cuerpos. Estudiaremos la Inercia, Relación Fuerza-Masa-Aceleración y Acción-Reacción mediante diagramas de cuerpo libre en planos inclinados.",
        fileUrl: "https://resources.aulaconnect.edu/guias/guia3_newton.pdf"
    },
    {
        id: "g4",
        title: "Guía 4: La Revolución Industrial y la Transformación Global",
        subject: "Historia",
        dueDate: "2026-06-20",
        description: "Investigación sobre la transición del trabajo artesanal a las máquinas en la Inglaterra del siglo XVIII. Consecuencias demográficas, surgimiento de la clase obrera y transformaciones económicas globales.",
        fileUrl: "https://resources.aulaconnect.edu/guias/guia4_revolucion.pdf"
    }
];

const DEFAULT_STUDENTS = [
    { name: "Juan Pérez", email: "estudiante@escuela.com", avatar: "JP", completedGuides: ["g1", "g3"] },
    { name: "María López", email: "maria.lopez@escuela.com", avatar: "ML", completedGuides: ["g1"] },
    { name: "Carlos Ruiz", email: "carlos.ruiz@escuela.com", avatar: "CR", completedGuides: ["g1", "g2", "g3"] },
    { name: "Sofía Castro", email: "sofia.castro@escuela.com", avatar: "SC", completedGuides: [] },
    { name: "Diego Gómez", email: "diego.gomez@escuela.com", avatar: "DG", completedGuides: ["g1", "g2"] }
];

// --- ESTADO LÓGICO DE LA APLICACIÓN ---
let state = {
    currentUser: null,
    guides: [],
    news: [],
    students: [],
    currentView: 'dashboard',
    theme: 'dark',
    chatOpen: false,
    chatMessages: [],
    isTyping: false,
    geminiApiKey: '',
    filters: {
        guideSubject: 'all',
        guideStatus: 'all',
        newsCategory: 'all',
        globalSearch: ''
    }
};

// --- INICIALIZACIÓN ---
document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

function initApp() {
    // 1. Cargar datos de localStorage o iniciar con los por defecto
    loadLocalStorageData();
    
    // 2. Vincular elementos del DOM y Event Listeners
    setupEventHandlers();
    
    // 3. Inicializar los íconos de Lucide
    lucide.createIcons();
    
    // 4. Mostrar fecha actual formateada en el header
    displayCurrentDate();

    // 5. Verificar si hay sesión guardada (simulada)
    checkSession();
}

function loadLocalStorageData() {
    // Si no existen las llaves de almacenamiento local, las inicializamos
    if (!localStorage.getItem("ac_guides")) {
        localStorage.setItem("ac_guides", JSON.stringify(DEFAULT_GUIDES));
    }
    if (!localStorage.getItem("ac_news")) {
        localStorage.setItem("ac_news", JSON.stringify(DEFAULT_NEWS));
    }
    if (!localStorage.getItem("ac_students")) {
        localStorage.setItem("ac_students", JSON.stringify(DEFAULT_STUDENTS));
    }
    if (!localStorage.getItem("ac_theme")) {
        localStorage.setItem("ac_theme", "dark");
    }

    state.guides = JSON.parse(localStorage.getItem("ac_guides"));
    state.news = JSON.parse(localStorage.getItem("ac_news"));
    state.students = JSON.parse(localStorage.getItem("ac_students"));
    state.theme = localStorage.getItem("ac_theme");
    state.geminiApiKey = localStorage.getItem("ac_gemini_api_key") || '';
    
    // Aplicar el tema actual al HTML
    document.documentElement.setAttribute("data-theme", state.theme);
    const themeSwitch = document.getElementById("dark-theme-switch");
    if (themeSwitch) {
        themeSwitch.checked = state.theme === "dark";
    }
}

function saveToLocalStorage(key) {
    if (key === 'guides' || key === 'all') {
        localStorage.setItem("ac_guides", JSON.stringify(state.guides));
    }
    if (key === 'news' || key === 'all') {
        localStorage.setItem("ac_news", JSON.stringify(state.news));
    }
    if (key === 'students' || key === 'all') {
        localStorage.setItem("ac_students", JSON.stringify(state.students));
    }
}

function displayCurrentDate() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date();
    // Forzamos idioma español
    const dateString = today.toLocaleDateString('es-ES', options);
    
    // Capitalizar la primera letra
    const formattedDate = dateString.charAt(0).toUpperCase() + dateString.slice(1);
    
    document.getElementById("current-date-str").innerText = formattedDate;
}

// --- CONTROL DE SESIÓN ---
function checkSession() {
    const savedUser = sessionStorage.getItem("ac_current_user");
    if (savedUser) {
        state.currentUser = JSON.parse(savedUser);
        showMainPortal();
    } else {
        showLogin();
    }
}

function handleLogin(email, password, role) {
    let authUser = null;
    
    if (role === 'student') {
        // Validar estudiante en los registros simulados
        const student = state.students.find(s => s.email.toLowerCase() === email.toLowerCase());
        if (student && password === '123456') { // Contraseña genérica demo
            authUser = {
                email: student.email,
                name: student.name,
                role: 'student',
                avatar: student.avatar
            };
        }
    } else if (role === 'teacher') {
        // Profesor por defecto
        if (email.toLowerCase() === 'docente@escuela.com' && password === '123456') {
            authUser = {
                email: 'docente@escuela.com',
                name: 'Prof. Alejandro Ortega',
                role: 'teacher',
                avatar: 'AO'
            };
        }
    }
    
    if (authUser) {
        state.currentUser = authUser;
        sessionStorage.setItem("ac_current_user", JSON.stringify(authUser));
        showToast("Inicio de sesión exitoso", `¡Bienvenido(a), ${authUser.name}!`, "success");
        showMainPortal();
        
        // Limpiar el formulario
        document.getElementById("login-form").reset();
    } else {
        showToast("Error de autenticación", "Correo o contraseña incorrectos. Utiliza los accesos rápidos de prueba.", "danger");
    }
}

function handleLogout() {
    sessionStorage.removeItem("ac_current_user");
    state.currentUser = null;
    showToast("Sesión cerrada", "Has salido del portal AulaConnect correctamente.", "info");
    showLogin();
}

// Intercambio de Pantalla de Login / Dashboard
function showLogin() {
    document.getElementById("login-section").classList.add("active");
    document.getElementById("main-portal").classList.remove("active");
}

function showMainPortal() {
    document.getElementById("login-section").classList.remove("active");
    document.getElementById("main-portal").classList.add("active");
    
    // Configurar elementos específicos de rol
    document.body.setAttribute("data-role", state.currentUser.role);
    
    // Ocultar/Mostrar elementos docentes en HTML
    const teacherOnlyElements = document.querySelectorAll(".teacher-only");
    const studentOnlyElements = document.querySelectorAll(".student-only");
    
    if (state.currentUser.role === 'teacher') {
        teacherOnlyElements.forEach(el => el.style.display = '');
        studentOnlyElements.forEach(el => el.style.display = 'none');
    } else {
        teacherOnlyElements.forEach(el => el.style.display = 'none');
        studentOnlyElements.forEach(el => el.style.display = '');
    }
    
    // Actualizar datos de cabecera e perfil
    document.getElementById("user-name").innerText = state.currentUser.name;
    document.getElementById("user-role-label").innerText = state.currentUser.role === 'teacher' ? 'Docente / Profesor' : 'Estudiante';
    
    const avatarBadge = document.getElementById("user-avatar");
    avatarBadge.innerText = state.currentUser.avatar;
    avatarBadge.style.background = state.currentUser.role === 'teacher' 
        ? 'linear-gradient(135deg, #a855f7, #6b21a8)' 
        : 'linear-gradient(135deg, #6366f1, #312e81)';
    
    // Ir a la vista por defecto (Dashboard)
    renderView('dashboard');
}

// --- SISTEMA DE ENRUTAMIENTO SPA ---
function renderView(viewName) {
    state.currentView = viewName;
    
    // 1. Cambiar estado activo en menú de navegación lateral
    document.querySelectorAll(".nav-link").forEach(link => {
        if (link.getAttribute("data-view") === viewName) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
    
    // 2. Alternar visibilidad de las secciones
    document.querySelectorAll(".portal-view").forEach(section => {
        if (section.id === `view-${viewName}`) {
            section.classList.add("active");
        } else {
            section.classList.remove("active");
        }
    });
    
    // Cerrar menú móvil si está abierto
    document.getElementById("main-portal").classList.remove("mobile-open");
    document.querySelector(".sidebar").classList.remove("mobile-active");
    
    // 3. Ejecutar renderizadores específicos de sección
    switch(viewName) {
        case 'dashboard':
            renderDashboard();
            break;
        case 'guias':
            renderGuides();
            break;
        case 'noticias':
            renderNews();
            break;
        case 'estudiantes':
            if (state.currentUser.role === 'teacher') renderStudentsList();
            break;
        case 'perfil':
            renderProfile();
            break;
    }
    
    // Re-iniciar Lucide icons en elementos nuevos renderizados
    lucide.createIcons();
}

// --- RENDERIZADORES DE VISTAS ---

// 1. Vista de Dashboard (Inicio)
function renderDashboard() {
    // Saludo Dinámico
    const hour = new Date().getHours();
    let greeting = "¡Buenas noches!";
    if (hour >= 6 && hour < 12) greeting = "¡Buenos días!";
    else if (hour >= 12 && hour < 18) greeting = "¡Buenas tardes!";
    
    const roleEmoji = state.currentUser.role === 'teacher' ? '👨‍🏫' : '📚';
    document.getElementById("welcome-title").innerText = `${greeting}, ${state.currentUser.name} ${roleEmoji}`;
    
    // Determinar estadísticas a mostrar según el rol
    const statsGrid = document.getElementById("stats-grid");
    statsGrid.innerHTML = '';
    
    if (state.currentUser.role === 'student') {
        const studentInfo = state.students.find(s => s.email === state.currentUser.email);
        const completedCount = studentInfo ? studentInfo.completedGuides.length : 0;
        const totalGuides = state.guides.length;
        const pendingCount = Math.max(0, totalGuides - completedCount);
        
        statsGrid.innerHTML = `
            <div class="stat-card glass-panel">
                <div class="stat-card-icon purple"><i data-lucide="book-open"></i></div>
                <div class="stat-card-info">
                    <h3>${totalGuides}</h3>
                    <p>Guías Disponibles</p>
                </div>
            </div>
            <div class="stat-card glass-panel">
                <div class="stat-card-icon green"><i data-lucide="check-circle-2"></i></div>
                <div class="stat-card-info">
                    <h3>${completedCount}</h3>
                    <p>Guías Completadas</p>
                </div>
            </div>
            <div class="stat-card glass-panel">
                <div class="stat-card-icon orange"><i data-lucide="clock"></i></div>
                <div class="stat-card-info">
                    <h3>${pendingCount}</h3>
                    <p>Guías Pendientes</p>
                </div>
            </div>
        `;
        
        document.getElementById("welcome-subtitle").innerText = "Aquí tienes un resumen de tus guías de aprendizaje y las últimas novedades del profesor.";
        document.getElementById("dash-guides-title").innerHTML = `<i data-lucide="book-open"></i> Mis Guías Pendientes`;
        
    } else { // Docente
        const totalGuides = state.guides.length;
        const totalNews = state.news.length;
        const totalStudents = state.students.length;
        
        statsGrid.innerHTML = `
            <div class="stat-card glass-panel">
                <div class="stat-card-icon purple"><i data-lucide="book-open"></i></div>
                <div class="stat-card-info">
                    <h3>${totalGuides}</h3>
                    <p>Guías Publicadas</p>
                </div>
            </div>
            <div class="stat-card glass-panel">
                <div class="stat-card-icon blue"><i data-lucide="bell"></i></div>
                <div class="stat-card-info">
                    <h3>${totalNews}</h3>
                    <p>Noticias Publicadas</p>
                </div>
            </div>
            <div class="stat-card glass-panel">
                <div class="stat-card-icon green"><i data-lucide="users"></i></div>
                <div class="stat-card-info">
                    <h3>${totalStudents}</h3>
                    <p>Alumnos a Cargo</p>
                </div>
            </div>
        `;
        
        document.getElementById("welcome-subtitle").innerText = "Panel central de control. Administra tus guías de estudio, comunícate con tus alumnos y realiza el seguimiento escolar.";
        document.getElementById("dash-guides-title").innerHTML = `<i data-lucide="book-open"></i> Guías Recientes`;
    }
    
    // Cargar noticias recientes en el Dashboard
    renderDashRecentNews();
    
    // Cargar guías en el Dashboard (Pendientes para estudiante, recientes para docente)
    renderDashGuides();
}

function renderDashRecentNews() {
    const container = document.getElementById("dash-recent-news");
    container.innerHTML = '';
    
    // Tomar las últimas 3 noticias ordenadas por fecha de más reciente a más antigua
    const sortedNews = [...state.news].sort((a,b) => new Date(b.date) - new Date(a.date)).slice(0, 3);
    
    if (sortedNews.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i data-lucide="bell-off"></i>
                <p>No hay noticias publicadas aún.</p>
            </div>
        `;
        return;
    }
    
    sortedNews.forEach(item => {
        const itemEl = document.createElement("div");
        itemEl.className = "dash-news-item";
        itemEl.innerHTML = `
            <div class="dash-news-meta">
                <span class="badge ${getCategoryBadgeClass(item.category)}">${item.category}</span>
                <span class="date">${formatDateStr(item.date)}</span>
            </div>
            <h4>${item.title}</h4>
        `;
        // Navegar a la sección noticias al hacer clic
        itemEl.onclick = () => renderView('noticias');
        container.appendChild(itemEl);
    });
}

function renderDashGuides() {
    const container = document.getElementById("dash-pending-guides");
    container.innerHTML = '';
    
    let guidesToShow = [];
    
    if (state.currentUser.role === 'student') {
        // Mostrar guías que NO estén marcadas como completadas por este estudiante
        const studentInfo = state.students.find(s => s.email === state.currentUser.email);
        const completedGuides = studentInfo ? studentInfo.completedGuides : [];
        guidesToShow = state.guides.filter(g => !completedGuides.includes(g.id));
    } else {
        // Docente: mostrar las últimas 3 guías subidas
        guidesToShow = [...state.guides].slice(-3).reverse();
    }
    
    if (guidesToShow.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i data-lucide="check-circle-2" style="color: var(--success)"></i>
                <p>${state.currentUser.role === 'student' ? '¡Excelente! No tienes guías pendientes.' : 'No has publicado guías de aprendizaje.'}</p>
            </div>
        `;
        return;
    }
    
    guidesToShow.slice(0, 3).forEach(guide => {
        const itemEl = document.createElement("div");
        itemEl.className = "dash-guide-item";
        
        let actionBtnHTML = '';
        if (state.currentUser.role === 'student') {
            actionBtnHTML = `
                <div class="dash-guide-action">
                    <button class="btn btn-secondary btn-icon btn-sm" onclick="event.stopPropagation(); triggerDownloadGuide('${guide.id}')" title="Descargar material">
                        <i data-lucide="download"></i>
                    </button>
                    <button class="btn btn-status-toggle pending btn-sm" onclick="event.stopPropagation(); toggleGuideStatus('${guide.id}')" title="Marcar como completada">
                        <i data-lucide="circle"></i>
                    </button>
                </div>
            `;
        } else {
            actionBtnHTML = `
                <div class="dash-guide-action">
                    <span class="badge badge-primary">${guide.subject}</span>
                </div>
            `;
        }
        
        itemEl.innerHTML = `
            <div class="dash-guide-info">
                <h4>${guide.title}</h4>
                <span>Entrega: ${formatDateStr(guide.dueDate)}</span>
            </div>
            ${actionBtnHTML}
        `;
        
        itemEl.onclick = () => renderView('guias');
        container.appendChild(itemEl);
    });
}

// 2. Vista de Guías de Aprendizaje (Completa)
function renderGuides() {
    const container = document.getElementById("guides-container");
    container.innerHTML = '';
    
    // Aplicar filtros
    let filteredGuides = state.guides;
    
    // Filtrar por Materia
    if (state.filters.guideSubject !== 'all') {
        filteredGuides = filteredGuides.filter(g => g.subject === state.filters.guideSubject);
    }
    
    // Filtrar por Buscador Global
    if (state.filters.globalSearch.trim() !== '') {
        const search = state.filters.globalSearch.toLowerCase();
        filteredGuides = filteredGuides.filter(g => 
            g.title.toLowerCase().includes(search) || 
            g.description.toLowerCase().includes(search) || 
            g.subject.toLowerCase().includes(search)
        );
    }
    
    // Filtrar por Estado (Solo estudiantes)
    if (state.currentUser.role === 'student' && state.filters.guideStatus !== 'all') {
        const studentInfo = state.students.find(s => s.email === state.currentUser.email);
        const completedGuides = studentInfo ? studentInfo.completedGuides : [];
        
        if (state.filters.guideStatus === 'completed') {
            filteredGuides = filteredGuides.filter(g => completedGuides.includes(g.id));
        } else if (state.filters.guideStatus === 'pending') {
            filteredGuides = filteredGuides.filter(g => !completedGuides.includes(g.id));
        }
    }
    
    if (filteredGuides.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1; min-height: 250px;">
                <i data-lucide="search"></i>
                <h3>No se encontraron guías</h3>
                <p>Intenta cambiar los términos de búsqueda o los filtros aplicados.</p>
            </div>
        `;
        return;
    }
    
    // Renderizar cada guía
    filteredGuides.forEach(guide => {
        const card = document.createElement("div");
        card.className = "guide-card glass-panel";
        
        // Obtener estado de completado
        let isCompleted = false;
        if (state.currentUser.role === 'student') {
            const studentInfo = state.students.find(s => s.email === state.currentUser.email);
            if (studentInfo) {
                isCompleted = studentInfo.completedGuides.includes(guide.id);
            }
        }
        
        // Botones de acción según rol
        let actionButtonsHTML = '';
        if (state.currentUser.role === 'student') {
            actionButtonsHTML = `
                <div class="guide-actions">
                    <button class="btn btn-primary" onclick="triggerDownloadGuide('${guide.id}')">
                        <i data-lucide="download"></i> Descargar Material
                    </button>
                    <button class="btn btn-status-toggle ${isCompleted ? 'completed' : 'pending'}" onclick="toggleGuideStatus('${guide.id}')" title="${isCompleted ? 'Marcar como pendiente' : 'Marcar como completada'}">
                        <i data-lucide="${isCompleted ? 'check-circle-2' : 'circle'}"></i>
                    </button>
                </div>
            `;
        } else { // Docente
            actionButtonsHTML = `
                <div class="guide-actions">
                    <button class="btn btn-secondary btn-sm" onclick="openEditGuideModal('${guide.id}')">
                        <i data-lucide="edit-3"></i> Editar
                    </button>
                    <button class="btn btn-danger-outline btn-sm" onclick="deleteGuide('${guide.id}')">
                        <i data-lucide="trash-2"></i> Eliminar
                    </button>
                </div>
            `;
        }
        
        // Badge de estado para estudiante
        let statusBadgeHTML = '';
        if (state.currentUser.role === 'student') {
            statusBadgeHTML = isCompleted 
                ? `<span class="badge badge-success"><i data-lucide="check"></i> Completada</span>`
                : `<span class="badge badge-warning"><i data-lucide="clock"></i> Pendiente</span>`;
        } else {
            statusBadgeHTML = `<span class="badge badge-primary">${guide.subject}</span>`;
        }
        
        card.innerHTML = `
            <div class="guide-card-header">
                <div class="guide-icon-wrapper">
                    <i data-lucide="${getSubjectIcon(guide.subject)}"></i>
                </div>
                ${statusBadgeHTML}
            </div>
            <div class="guide-card-body">
                <h3>${guide.title}</h3>
                <p>${guide.description}</p>
            </div>
            <div class="guide-card-footer">
                <div class="guide-meta">
                    <div class="guide-meta-item">
                        <i data-lucide="tag"></i>
                        <span>${guide.subject}</span>
                    </div>
                    <div class="guide-meta-item">
                        <i data-lucide="calendar"></i>
                        <span>Límite: ${formatDateStr(guide.dueDate)}</span>
                    </div>
                </div>
                ${actionButtonsHTML}
            </div>
        `;
        container.appendChild(card);
    });
}

// 3. Vista de Noticias y Anuncios (Completa)
function renderNews() {
    const container = document.getElementById("news-container");
    container.innerHTML = '';
    
    // Filtrar noticias por categoría y buscador
    let filteredNews = state.news;
    if (state.filters.newsCategory !== 'all') {
        filteredNews = filteredNews.filter(n => n.category === state.filters.newsCategory);
    }
    
    if (state.filters.globalSearch.trim() !== '') {
        const search = state.filters.globalSearch.toLowerCase();
        filteredNews = filteredNews.filter(n => 
            n.title.toLowerCase().includes(search) || 
            n.content.toLowerCase().includes(search) || 
            n.category.toLowerCase().includes(search)
        );
    }
    
    // Ordenar por fecha (más reciente arriba)
    filteredNews.sort((a,b) => new Date(b.date) - new Date(a.date));
    
    if (filteredNews.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="min-height: 250px;">
                <i data-lucide="message-square"></i>
                <h3>No hay anuncios para mostrar</h3>
                <p>Las publicaciones del profesor se mostrarán en esta sección.</p>
            </div>
        `;
        return;
    }
    
    filteredNews.forEach(item => {
        const card = document.createElement("div");
        card.className = "news-card glass-panel";
        
        // Validar si el usuario actual ha dado 'like'
        const hasLiked = item.likedBy.includes(state.currentUser.email);
        
        // Botones docentes de edición
        let teacherHeaderActions = '';
        if (state.currentUser.role === 'teacher') {
            teacherHeaderActions = `
                <div class="teacher-actions-menu">
                    <button class="btn btn-secondary btn-icon btn-sm" onclick="openEditNewsModal('${item.id}')" title="Editar noticia">
                        <i data-lucide="edit-3"></i>
                    </button>
                    <button class="btn btn-danger-outline btn-icon btn-sm" onclick="deleteNews('${item.id}')" title="Eliminar noticia">
                        <i data-lucide="trash-2"></i>
                    </button>
                </div>
            `;
        }
        
        // Generar lista de comentarios
        let commentsHTML = '';
        item.comments.forEach(comment => {
            commentsHTML += `
                <div class="comment-item">
                    <div class="comment-meta">
                        <span class="author">${comment.author}</span>
                        <span class="date">${formatDateStr(comment.date)}</span>
                    </div>
                    <div class="comment-content">${comment.content}</div>
                </div>
            `;
        });
        
        card.innerHTML = `
            <div class="news-header">
                <div class="news-author-info">
                    <div class="news-author-avatar">
                        <span>${getInitials(item.author)}</span>
                    </div>
                    <div class="news-author-meta">
                        <h4>${item.author}</h4>
                        <span>${formatDateStr(item.date)}</span>
                    </div>
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span class="badge ${getCategoryBadgeClass(item.category)}">${item.category}</span>
                    ${teacherHeaderActions}
                </div>
            </div>
            <div class="news-card-body">
                <h3>${item.title}</h3>
                <p>${item.content}</p>
            </div>
            <div class="news-footer-actions">
                <button class="news-interactive-btn ${hasLiked ? 'liked' : ''}" onclick="toggleNewsLike('${item.id}')">
                    <i data-lucide="heart"></i>
                    <span>Me gusta (${item.likes})</span>
                </button>
                <button class="news-interactive-btn" onclick="toggleCommentsSection('${item.id}')">
                    <i data-lucide="message-square"></i>
                    <span>Comentarios (${item.comments.length})</span>
                </button>
            </div>
            
            <!-- Contenedor Desplegable de Comentarios -->
            <div class="comments-section" id="comments-section-${item.id}" style="display: none;">
                <div class="comments-list">
                    ${commentsHTML || '<p class="empty-comments" style="font-size:0.8rem; color:var(--text-muted); text-align:center; padding:10px;">Sin comentarios aún. ¡Sé el primero!</p>'}
                </div>
                <form class="comment-form" onsubmit="submitComment(event, '${item.id}')">
                    <input type="text" placeholder="Escribe un comentario..." required id="comment-input-${item.id}">
                    <button type="submit" class="btn btn-primary btn-sm">
                        <i data-lucide="send"></i>
                    </button>
                </form>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// 4. Vista de Seguimiento de Estudiantes (Solo Docente)
function renderStudentsList() {
    const tbody = document.getElementById("students-table-body");
    tbody.innerHTML = '';
    
    let totalCompletedSum = 0;
    const totalGuidesCount = state.guides.length;
    
    state.students.forEach(student => {
        const completedCount = student.completedGuides.length;
        totalCompletedSum += completedCount;
        
        const progressPercentage = totalGuidesCount > 0 
            ? Math.round((completedCount / totalGuidesCount) * 100) 
            : 0;
            
        // Etiqueta de desempeño o estado
        let statusBadge = '';
        if (progressPercentage >= 80) {
            statusBadge = '<span class="badge badge-success">Sobresaliente</span>';
        } else if (progressPercentage >= 50) {
            statusBadge = '<span class="badge badge-primary">Regular</span>';
        } else {
            statusBadge = '<span class="badge badge-warning">En Alerta</span>';
        }
        
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>
                <div class="student-table-name">
                    <div class="avatar-mini">${student.avatar}</div>
                    <span>${student.name}</span>
                </div>
            </td>
            <td>${student.email}</td>
            <td>${completedCount} / ${totalGuidesCount}</td>
            <td class="progress-cell">
                <div class="progress-bar-wrapper">
                    <div class="progress-bar-bg">
                        <div class="progress-bar-fill" style="width: ${progressPercentage}%"></div>
                    </div>
                    <span class="progress-text">${progressPercentage}%</span>
                </div>
            </td>
            <td>${statusBadge}</td>
        `;
        tbody.appendChild(row);
    });
    
    // Calcular promedio grupal
    const totalPossibleDeliveries = state.students.length * totalGuidesCount;
    const groupProgressPercentage = totalPossibleDeliveries > 0
        ? Math.round((totalCompletedSum / totalPossibleDeliveries) * 100)
        : 0;
        
    document.getElementById("teacher-stats-completed-avg").innerText = `${groupProgressPercentage}%`;
}

// 5. Vista de Perfil y Ajustes
function renderProfile() {
    document.getElementById("profile-name").innerText = state.currentUser.name;
    document.getElementById("profile-email").innerText = state.currentUser.email;
    
    const roleText = state.currentUser.role === 'teacher' ? 'Docente / Administrador' : 'Estudiante del Colegio';
    document.getElementById("profile-role-title").innerText = roleText;
    document.getElementById("profile-role-value").innerText = state.currentUser.role === 'teacher' ? 'Profesor' : 'Estudiante';
    
    const largeAvatar = document.getElementById("profile-avatar-large");
    largeAvatar.innerText = state.currentUser.avatar;
    largeAvatar.style.background = state.currentUser.role === 'teacher' 
        ? 'linear-gradient(135deg, #a855f7, #6b21a8)' 
        : 'linear-gradient(135deg, #6366f1, #312e81)';

    // Sincronizar API Key en el input de ajustes
    const apiKeyInput = document.getElementById("gemini-api-key");
    if (apiKeyInput) {
        apiKeyInput.value = state.geminiApiKey || '';
    }
}


// --- ACCIONES E INTERACCIONES ---

// Alternar la sección de comentarios en las tarjetas de noticias
function toggleCommentsSection(newsId) {
    const section = document.getElementById(`comments-section-${newsId}`);
    if (section.style.display === 'none') {
        section.style.display = 'flex';
        // AutoScroll al formulario de comentario
        section.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
        section.style.display = 'none';
    }
}

// Publicar un Comentario
function submitComment(e, newsId) {
    e.preventDefault();
    
    const inputEl = document.getElementById(`comment-input-${newsId}`);
    const commentContent = inputEl.value.trim();
    
    if (commentContent === '') return;
    
    // Crear el nuevo comentario
    const newComment = {
        author: state.currentUser.name,
        content: commentContent,
        date: new Date().toISOString().split('T')[0] // AAAA-MM-DD
    };
    
    // Buscar la noticia y empujar el comentario
    const newsIndex = state.news.findIndex(n => n.id === newsId);
    if (newsIndex !== -1) {
        state.news[newsIndex].comments.push(newComment);
        saveToLocalStorage('news');
        
        // Actualizar UI
        renderNews();
        
        // Mantener visible y enfocado el comentario
        const section = document.getElementById(`comments-section-${newsId}`);
        section.style.display = 'flex';
        
        showToast("Comentario agregado", "Tu comentario ha sido publicado con éxito.", "success");
    }
    
    inputEl.value = '';
    lucide.createIcons();
}

// Dar/Quitar Me Gusta a una noticia
function toggleNewsLike(newsId) {
    const newsIndex = state.news.findIndex(n => n.id === newsId);
    if (newsIndex !== -1) {
        const item = state.news[newsIndex];
        const userEmail = state.currentUser.email;
        
        const likeIndex = item.likedBy.indexOf(userEmail);
        
        if (likeIndex === -1) {
            // Dar like
            item.likedBy.push(userEmail);
            item.likes += 1;
            showToast("Reacción registrada", "Has indicado que te gusta esta publicación.", "info");
        } else {
            // Quitar like
            item.likedBy.splice(likeIndex, 1);
            item.likes = Math.max(0, item.likes - 1);
        }
        
        saveToLocalStorage('news');
        
        // Si estamos en dashboard renderizar dashboard, si no renderizar noticias
        if (state.currentView === 'dashboard') {
            renderDashboard();
        } else {
            renderNews();
        }
        lucide.createIcons();
    }
}

// Estudiante: Alternar el estado de completado de una guía
function toggleGuideStatus(guideId) {
    if (state.currentUser.role !== 'student') return;
    
    // Encontrar al estudiante actual en los registros de estudiantes
    const studentIndex = state.students.findIndex(s => s.email === state.currentUser.email);
    
    if (studentIndex !== -1) {
        const student = state.students[studentIndex];
        const guideIndex = student.completedGuides.indexOf(guideId);
        
        let isNowCompleted = false;
        
        if (guideIndex === -1) {
            // Completarla
            student.completedGuides.push(guideId);
            isNowCompleted = true;
            showToast("Guía completada", "¡Felicitaciones! Has marcado la guía como completada.", "success");
        } else {
            // Regresarla a pendiente
            student.completedGuides.splice(guideIndex, 1);
            showToast("Guía pendiente", "La guía ha sido marcada como pendiente.", "warning");
        }
        
        saveToLocalStorage('students');
        
        // Re-renderizar
        if (state.currentView === 'dashboard') {
            renderDashboard();
        } else {
            renderGuides();
        }
        lucide.createIcons();
    }
}

// Simulación de Descarga de Guía
function triggerDownloadGuide(guideId) {
    const guide = state.guides.find(g => g.id === guideId);
    if (!guide) return;
    
    showToast("Descargando archivo...", `Iniciando la descarga de: ${guide.title}`, "info");
    
    // Simular un retardo y luego abrir el PDF de prueba
    setTimeout(() => {
        showToast("Descarga completada", "El material se ha descargado correctamente en tu dispositivo.", "success");
        // Mock abriendo una ventana de prueba en una pestaña nueva
        window.open(guide.fileUrl, '_blank');
    }, 1500);
}

// --- OPERACIONES CRUD (SOLO DOCENTE) ---

// 1. ELIMINACIÓN DE RECURSOS
function deleteGuide(guideId) {
    if (confirm("¿Estás seguro de que deseas eliminar esta guía de aprendizaje? Los alumnos perderán acceso a ella.")) {
        state.guides = state.guides.filter(g => g.id !== guideId);
        
        // Limpiar registros en el progreso de alumnos
        state.students.forEach(student => {
            student.completedGuides = student.completedGuides.filter(id => id !== guideId);
        });
        
        saveToLocalStorage('guides');
        saveToLocalStorage('students');
        
        renderGuides();
        showToast("Guía eliminada", "La guía de aprendizaje ha sido removida del portal.", "danger");
        lucide.createIcons();
    }
}

function deleteNews(newsId) {
    if (confirm("¿Estás seguro de que deseas eliminar este anuncio del mural de noticias?")) {
        state.news = state.news.filter(n => n.id !== newsId);
        saveToLocalStorage('news');
        renderNews();
        showToast("Anuncio eliminado", "La noticia ha sido borrada permanentemente.", "danger");
        lucide.createIcons();
    }
}

// 2. CREACIÓN Y EDICIÓN (MODALES)
function openEditGuideModal(guideId) {
    const guide = state.guides.find(g => g.id === guideId);
    if (!guide) return;
    
    document.getElementById("guide-modal-title").innerText = "Editar Guía de Aprendizaje";
    document.getElementById("guide-id").value = guide.id;
    document.getElementById("guide-title").value = guide.title;
    document.getElementById("guide-subject").value = guide.subject;
    document.getElementById("guide-due-date").value = guide.dueDate;
    document.getElementById("guide-description").value = guide.description;
    document.getElementById("guide-link").value = guide.fileUrl;
    
    openModal("guide-modal");
}

function openEditNewsModal(newsId) {
    const newsItem = state.news.find(n => n.id === newsId);
    if (!newsItem) return;
    
    document.getElementById("news-modal-title").innerText = "Editar Anuncio del Docente";
    document.getElementById("news-id").value = newsItem.id;
    document.getElementById("news-title").value = newsItem.title;
    document.getElementById("news-category").value = newsItem.category;
    document.getElementById("news-content").value = newsItem.content;
    
    openModal("news-modal");
}

// Guardar los formularios de modales
function handleGuideFormSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById("guide-id").value;
    const title = document.getElementById("guide-title").value.trim();
    const subject = document.getElementById("guide-subject").value;
    const dueDate = document.getElementById("guide-due-date").value;
    const description = document.getElementById("guide-description").value.trim();
    const fileUrl = document.getElementById("guide-link").value;
    
    if (id) {
        // Modo Edición
        const index = state.guides.findIndex(g => g.id === id);
        if (index !== -1) {
            state.guides[index] = { ...state.guides[index], title, subject, dueDate, description, fileUrl };
            showToast("Guía actualizada", "Los cambios en la guía han sido guardados.", "success");
        }
    } else {
        // Modo Nuevo
        const newGuide = {
            id: 'g_' + Date.now(),
            title,
            subject,
            dueDate,
            description,
            fileUrl
        };
        state.guides.push(newGuide);
        showToast("Guía publicada", "La nueva guía está ahora disponible para los estudiantes.", "success");
    }
    
    saveToLocalStorage('guides');
    closeModal("guide-modal");
    renderGuides();
    lucide.createIcons();
}

function handleNewsFormSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById("news-id").value;
    const title = document.getElementById("news-title").value.trim();
    const category = document.getElementById("news-category").value;
    const content = document.getElementById("news-content").value.trim();
    
    if (id) {
        // Modo Edición
        const index = state.news.findIndex(n => n.id === id);
        if (index !== -1) {
            state.news[index] = { ...state.news[index], title, category, content };
            showToast("Anuncio actualizado", "La noticia ha sido modificada con éxito.", "success");
        }
    } else {
        // Modo Nuevo
        const newNews = {
            id: 'n_' + Date.now(),
            title,
            category,
            author: state.currentUser.name,
            date: new Date().toISOString().split('T')[0],
            content,
            likes: 0,
            likedBy: [],
            comments: []
        };
        state.news.push(newNews);
        showToast("Noticia publicada", "El anuncio ha sido fijado en el mural escolar.", "success");
        
        // Simular notificación en la campana
        triggerNotificationBell();
    }
    
    saveToLocalStorage('news');
    closeModal("news-modal");
    renderNews();
    lucide.createIcons();
}

// Simulación de campana de notificaciones al publicar noticia
function triggerNotificationBell() {
    const badge = document.getElementById("bell-badge");
    const currentCount = parseInt(badge.innerText) || 0;
    badge.innerText = currentCount + 1;
    badge.style.display = 'flex';
}

// --- SISTEMA DE DIÁLOGOS DE NOTIFICACIONES (TOAST) ---
function showToast(title, message, type = "info") {
    // Si el usuario desactivó las notificaciones en ajustes
    const notifySwitch = document.getElementById("notification-switch");
    if (notifySwitch && !notifySwitch.checked) return;

    const container = document.getElementById("toast-container");
    
    const toast = document.createElement("div");
    toast.className = `toast glass-panel ${type}`;
    
    let iconName = "info";
    if (type === "success") iconName = "check-circle-2";
    if (type === "warning") iconName = "alert-triangle";
    if (type === "danger") iconName = "alert-octagon";
    
    toast.innerHTML = `
        <div class="toast-icon">
            <i data-lucide="${iconName}"></i>
        </div>
        <div class="toast-body">
            <h5 class="toast-title">${title}</h5>
            <p class="toast-message">${message}</p>
        </div>
        <button class="toast-close" onclick="closeToast(this)">
            <i data-lucide="x"></i>
        </button>
    `;
    
    container.appendChild(toast);
    lucide.createIcons();
    
    // Auto-eliminar después de 4 segundos
    setTimeout(() => {
        closeToast(toast.querySelector(".toast-close"));
    }, 4500);
}

function closeToast(buttonEl) {
    if (!buttonEl) return;
    const toast = buttonEl.closest(".toast");
    if (!toast) return;
    
    toast.classList.add("removing");
    
    // Esperar a que la animación de salida termine
    toast.addEventListener("transitionend", () => {
        toast.remove();
    });
}


// --- CONFIGURACIÓN DE GESTORES DE EVENTOS ---
function setupEventHandlers() {
    // 1. Selector de pestañas de rol en Login
    const tabStudent = document.getElementById("tab-student");
    const tabTeacher = document.getElementById("tab-teacher");
    const loginRoleInput = document.getElementById("login-role");
    const emailInput = document.getElementById("email");
    
    if (tabStudent && tabTeacher) {
        tabStudent.addEventListener("click", () => {
            tabStudent.classList.add("active");
            tabTeacher.classList.remove("active");
            loginRoleInput.value = "student";
            emailInput.placeholder = "estudiante@escuela.com";
        });
        
        tabTeacher.addEventListener("click", () => {
            tabTeacher.classList.add("active");
            tabStudent.classList.remove("active");
            loginRoleInput.value = "teacher";
            emailInput.placeholder = "docente@escuela.com";
        });
    }
    
    // Ver/ocultar contraseña
    const togglePassBtn = document.getElementById("toggle-password");
    if (togglePassBtn) {
        togglePassBtn.addEventListener("click", () => {
            const passInput = document.getElementById("password");
            const icon = togglePassBtn.querySelector("i");
            if (passInput.type === "password") {
                passInput.type = "text";
                icon.setAttribute("data-lucide", "eye-off");
            } else {
                passInput.type = "password";
                icon.setAttribute("data-lucide", "eye");
            }
            lucide.createIcons();
        });
    }
    
    // 2. Eventos de inicio de sesión rápidos (para Demo)
    const quickStudentBtn = document.getElementById("quick-student-btn");
    const quickTeacherBtn = document.getElementById("quick-teacher-btn");
    
    if (quickStudentBtn) {
        quickStudentBtn.addEventListener("click", () => {
            document.getElementById("email").value = "estudiante@escuela.com";
            document.getElementById("password").value = "123456";
            tabStudent.click();
            handleLogin("estudiante@escuela.com", "123456", "student");
        });
    }
    
    if (quickTeacherBtn) {
        quickTeacherBtn.addEventListener("click", () => {
            document.getElementById("email").value = "docente@escuela.com";
            document.getElementById("password").value = "123456";
            tabTeacher.click();
            handleLogin("docente@escuela.com", "123456", "teacher");
        });
    }
    
    // Formulario de inicio de sesión manual
    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value;
            const role = document.getElementById("login-role").value;
            handleLogin(email, password, role);
        });
    }
    
    // 3. Botón de Cerrar Sesión
    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", handleLogout);
    }
    
    // 4. Navegación de Pestañas
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const view = link.getAttribute("data-view");
            renderView(view);
        });
    });
    
    // Botones de redirección "Ver todos" del Dashboard
    document.querySelectorAll(".view-all-link").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetView = link.getAttribute("data-target-view");
            renderView(targetView);
        });
    });

    // 5. Filtros de Guías por Materia
    document.querySelectorAll(".filter-tab").forEach(tab => {
        tab.addEventListener("click", () => {
            document.querySelectorAll(".filter-tab").forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            state.filters.guideSubject = tab.getAttribute("data-subject");
            renderGuides();
            lucide.createIcons();
        });
    });
    
    // Filtro por Estado (estudiante)
    const statusFilter = document.getElementById("guide-status-filter");
    if (statusFilter) {
        statusFilter.addEventListener("change", (e) => {
            state.filters.guideStatus = e.target.value;
            renderGuides();
            lucide.createIcons();
        });
    }
    
    // 6. Filtros de Noticias por Categoría
    document.querySelectorAll(".news-filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".news-filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            state.filters.newsCategory = btn.getAttribute("data-category");
            renderNews();
            lucide.createIcons();
        });
    });
    
    // 7. Buscador Global y Cabecera
    const globalSearch = document.getElementById("global-search");
    if (globalSearch) {
        globalSearch.addEventListener("input", (e) => {
            const query = e.target.value;
            state.filters.globalSearch = query;
            
            // Si está en guías o noticias, re-renderiza la sección activa
            if (state.currentView === 'guias') renderGuides();
            if (state.currentView === 'noticias') renderNews();
            lucide.createIcons();
        });
    }
    
    // Campana de notificaciones restablece el contador
    const bell = document.getElementById("notifications-bell");
    if (bell) {
        bell.addEventListener("click", () => {
            const badge = document.getElementById("bell-badge");
            badge.innerText = "0";
            badge.style.display = 'none';
            renderView('noticias');
            showToast("Mural escolar", "Mostrando las últimas noticias de los docentes.", "info");
        });
    }

    // 8. Botones de Modales y Formularios (Docente)
    const addGuideBtn = document.getElementById("add-guide-btn");
    const addNewsBtn = document.getElementById("add-news-btn");
    
    if (addGuideBtn) {
        addGuideBtn.addEventListener("click", () => {
            document.getElementById("guide-form").reset();
            document.getElementById("guide-id").value = '';
            document.getElementById("guide-modal-title").innerText = "Subir Nueva Guía de Aprendizaje";
            // Establecer fecha por defecto en 14 días a partir de hoy
            const date = new Date();
            date.setDate(date.getDate() + 14);
            document.getElementById("guide-due-date").value = date.toISOString().split('T')[0];
            openModal("guide-modal");
        });
    }
    
    if (addNewsBtn) {
        addNewsBtn.addEventListener("click", () => {
            document.getElementById("news-form").reset();
            document.getElementById("news-id").value = '';
            document.getElementById("news-modal-title").innerText = "Publicar Anuncio en AulaConnect";
            openModal("news-modal");
        });
    }
    
    // Cerrar Modales
    document.getElementById("close-guide-modal").addEventListener("click", () => closeModal("guide-modal"));
    document.getElementById("cancel-guide-modal").addEventListener("click", () => closeModal("guide-modal"));
    document.getElementById("close-news-modal").addEventListener("click", () => closeModal("news-modal"));
    document.getElementById("cancel-news-modal").addEventListener("click", () => closeModal("news-modal"));
    
    // Guardado de Formularios
    document.getElementById("guide-form").addEventListener("submit", handleGuideFormSubmit);
    document.getElementById("news-form").addEventListener("submit", handleNewsFormSubmit);
    
    // 9. Ajustes de la Plataforma
    const themeToggleBtn = document.getElementById("theme-toggle");
    const themeSwitch = document.getElementById("dark-theme-switch");
    
    if (themeToggleBtn) themeToggleBtn.addEventListener("click", toggleTheme);
    if (themeSwitch) themeSwitch.addEventListener("change", toggleTheme);
    
    // Botón de restablecimiento de datos
    const resetBtn = document.getElementById("reset-storage-btn");
    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            if (confirm("¿Estás seguro de restablecer todos los datos? Se borrarán tus guías y noticias modificadas, comentarios y progresos de estudiantes.")) {
                localStorage.removeItem("ac_guides");
                localStorage.removeItem("ac_news");
                localStorage.removeItem("ac_students");
                loadLocalStorageData();
                showToast("Datos Restablecidos", "El portal ha vuelto a su estado original.", "success");
                renderView(state.currentView);
            }
        });
    }
    
    // 10. Menú Móvil Hamburger
    const openMobileBtn = document.getElementById("open-mobile-menu");
    const closeMobileBtn = document.getElementById("close-mobile-menu");
    const sidebar = document.querySelector(".sidebar");
    
    if (openMobileBtn && closeMobileBtn) {
        openMobileBtn.addEventListener("click", () => {
            sidebar.classList.add("mobile-active");
            document.getElementById("main-portal").classList.add("mobile-open");
        });
        
        closeMobileBtn.addEventListener("click", () => {
            sidebar.classList.remove("mobile-active");
            document.getElementById("main-portal").classList.remove("mobile-open");
        });
    }

    // 11. Eventos del Chatbot "ASF"
    const chatToggleBtn = document.getElementById("asf-chat-toggle-btn");
    const closeChatBtn = document.getElementById("close-asf-chat");
    const chatForm = document.getElementById("asf-chat-form");
    const chatChips = document.querySelectorAll(".chat-chip");
    
    if (chatToggleBtn) {
        chatToggleBtn.addEventListener("click", toggleAsfChat);
    }
    if (closeChatBtn) {
        closeChatBtn.addEventListener("click", closeAsfChat);
    }
    if (chatForm) {
        chatForm.addEventListener("submit", handleChatFormSubmit);
    }
    chatChips.forEach(chip => {
        chip.addEventListener("click", () => {
            const promptText = chip.getAttribute("data-prompt");
            sendChatMessage(promptText);
        });
    });

    // 12. Eventos de la Clave API de Gemini
    const saveApiKeyBtn = document.getElementById("save-api-key-btn");
    const testApiKeyBtn = document.getElementById("test-api-key-btn");
    
    if (saveApiKeyBtn) {
        saveApiKeyBtn.addEventListener("click", saveGeminiApiKey);
    }
    if (testApiKeyBtn) {
        testApiKeyBtn.addEventListener("click", testGeminiApiKey);
    }
}

// Alternar entre tema claro y oscuro
function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem("ac_theme", state.theme);
    
    // Aplicar a la plataforma
    document.documentElement.setAttribute("data-theme", state.theme);
    
    // Sincronizar botones de interfaz
    const themeSwitch = document.getElementById("dark-theme-switch");
    if (themeSwitch) themeSwitch.checked = state.theme === "dark";
    
    showToast("Tema actualizado", `Cambiado al modo ${state.theme === 'dark' ? 'oscuro' : 'claro'}.`, "info");
}

// --- AYUDANTES GENERALES (HELPERS) ---
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.add("active");
    // Bloquear scroll de fondo
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove("active");
    // Restaurar scroll de fondo
    document.body.style.overflow = '';
}

function getSubjectIcon(subject) {
    switch(subject) {
        case 'Matemáticas': return 'binary';
        case 'Lenguaje': return 'book-open-check';
        case 'Ciencias': return 'atom';
        case 'Historia': return 'landmark';
        case 'Inglés': return 'languages';
        default: return 'file-text';
    }
}

function getCategoryBadgeClass(category) {
    switch(category) {
        case 'Importante': return 'badge-danger';
        case 'Académico': return 'badge-primary';
        case 'Evento': return 'badge-success';
        default: return 'badge-accent';
    }
}

function formatDateStr(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr + "T00:00:00");
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('es-ES', options);
}

function getInitials(name) {
    if (!name) return 'U';
    const words = name.split(' ');
    // Si empieza por Prof. o Profa., tomamos la inicial del nombre real
    let startIndex = 0;
    if (words[0].toLowerCase().startsWith('prof') && words.length > 1) {
        startIndex = 1;
    }
    
    let initials = words[startIndex].charAt(0).toUpperCase();
    if (words.length > startIndex + 1) {
        initials += words[startIndex + 1].charAt(0).toUpperCase();
    }
    return initials;
}

// --- LOGICA DE INTEGRACION DEL CHATBOT "ASF" (Tutor Virtual de IA) ---

const WELCOME_MESSAGE = {
    role: "tutor",
    text: "¡Hola! Soy **ASF (Aula Sin Fronteras)**, tu tutor virtual de Inteligencia Artificial. 🌾📚\n\nEstoy aquí para ayudarte a comprender a profundidad cualquier concepto de tus clases y guiar tu aprendizaje autónomo.\n\n¿De qué materia te gustaría aprender hoy? Recuerda que también puedo recomendarte la guía de estudio perfecta para ti.",
    date: new Date().toISOString()
};

// Abrir el Chatbot
function toggleAsfChat() {
    const chatWindow = document.getElementById("asf-chat-window");
    if (!chatWindow) return;
    
    state.chatOpen = !state.chatOpen;
    
    if (state.chatOpen) {
        chatWindow.classList.add("active");
        
        // Si no hay mensajes cargados, iniciar con el de bienvenida
        if (state.chatMessages.length === 0) {
            state.chatMessages.push(WELCOME_MESSAGE);
            renderChatMessages();
        } else {
            // Solo hacer scroll al final
            setTimeout(() => {
                const messagesContainer = document.getElementById("asf-chat-messages");
                if (messagesContainer) messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }, 100);
        }
        
        // Enfocar el input
        const chatInput = document.getElementById("asf-chat-input");
        if (chatInput) chatInput.focus();
    } else {
        chatWindow.classList.remove("active");
    }
}

// Cerrar el Chatbot
function closeAsfChat() {
    const chatWindow = document.getElementById("asf-chat-window");
    if (chatWindow) {
        chatWindow.classList.remove("active");
        state.chatOpen = false;
    }
}

// Procesar el envío de mensajes desde el formulario
function handleChatFormSubmit(e) {
    e.preventDefault();
    const inputEl = document.getElementById("asf-chat-input");
    if (!inputEl) return;
    
    const messageText = inputEl.value.trim();
    if (messageText === '') return;
    
    sendChatMessage(messageText);
    inputEl.value = '';
}

// Agregar mensaje del usuario y consultar al tutor ASF
function sendChatMessage(text) {
    if (state.isTyping) return; // Bloquear si está respondiendo
    
    const userMsg = {
        role: "user",
        text: text,
        date: new Date().toISOString()
    };
    
    state.chatMessages.push(userMsg);
    renderChatMessages();
    
    // Llamar a la respuesta de ASF
    getAsfResponse();
}

// Obtener la respuesta de la API de Gemini
async function getAsfResponse() {
    state.isTyping = true;
    renderChatMessages();
    
    const apiKey = state.geminiApiKey || localStorage.getItem("ac_gemini_api_key") || "";
    
    if (!apiKey) {
        // Simular respuesta del tutor guiando a configurar la clave
        setTimeout(() => {
            state.isTyping = false;
            const noKeyMsg = {
                role: "tutor",
                text: "Para comenzar a chatear conmigo, **por favor ingresa tu API Key de Gemini** en la sección de **[Perfil y Ajustes]**.\n\nEs gratis y tus datos se guardan de forma segura de manera local en tu propio navegador. ¡Te estaré esperando aquí con muchas ganas de aprender!",
                date: new Date().toISOString()
            };
            state.chatMessages.push(noKeyMsg);
            renderChatMessages();
            showToast("IA Desactivada", "Configura tu API Key en la pestaña de Ajustes para conversar.", "warning");
        }, 1500);
        return;
    }
    
    try {
        const systemPrompt = getSystemInstruction();
        
        // Formatear mensajes previos para la API de Gemini (contents)
        // Tomamos los últimos 10 mensajes para mantener contexto pero no exceder tokens
        const conversationHistory = state.chatMessages
            .slice(-10)
            .filter(msg => msg.text !== "") // Evitar vacíos
            .map(msg => ({
                role: msg.role === "user" ? "user" : "model",
                parts: [{ text: msg.text }]
            }));
            
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: conversationHistory,
                systemInstruction: {
                    parts: [{ text: systemPrompt }]
                },
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 1000
                }
            })
        });
        
        const data = await response.json();
        
        state.isTyping = false;
        
        if (!response.ok) {
            let errorText = "Ha ocurrido un error al conectar con el servidor de Inteligencia Artificial.";
            if (data.error && data.error.message) {
                if (data.error.message.includes("API key not valid")) {
                    errorText = "La **API Key de Gemini** configurada no es válida. Por favor, revísala en la pestaña de Ajustes.";
                } else {
                    errorText = `Error de API: *${data.error.message}*`;
                }
            }
            throw new Error(errorText);
        }
        
        // Obtener texto generado
        const candidateText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!candidateText) {
            throw new Error("No se recibió una respuesta legible del tutor virtual.");
        }
        
        const tutorMsg = {
            role: "tutor",
            text: candidateText,
            date: new Date().toISOString()
        };
        
        state.chatMessages.push(tutorMsg);
        renderChatMessages();
        
    } catch (error) {
        state.isTyping = false;
        const errorMsg = {
            role: "tutor",
            text: `⚠️ **Error del Tutor ASF:** ${error.message}`,
            date: new Date().toISOString()
        };
        state.chatMessages.push(errorMsg);
        renderChatMessages();
        showToast("Error de Conexión IA", "No pudimos obtener respuesta del tutor.", "danger");
    }
}

// Renderizar todos los mensajes en el DOM del Chat
function renderChatMessages() {
    const messagesContainer = document.getElementById("asf-chat-messages");
    if (!messagesContainer) return;
    
    messagesContainer.innerHTML = "";
    
    state.chatMessages.forEach(msg => {
        const msgEl = document.createElement("div");
        msgEl.className = `chat-msg ${msg.role === 'user' ? 'chat-msg-user' : 'chat-msg-tutor'}`;
        
        if (msg.role === 'user') {
            // Escapar texto simple para usuario
            msgEl.innerText = msg.text;
        } else {
            // Formatear HTML básico para tutor (ASF)
            msgEl.innerHTML = formatAiMessage(msg.text);
            
            // Buscar recomendaciones de guías dinámicas
            const recommendedGuides = extractGuideRecommendations(msg.text);
            if (recommendedGuides.length > 0) {
                const recommendationWrapper = document.createElement("div");
                recommendationWrapper.className = "recommended-guides-chat";
                recommendationWrapper.style.marginTop = "8px";
                recommendationWrapper.style.display = "flex";
                recommendationWrapper.style.flexDirection = "column";
                recommendationWrapper.style.gap = "6px";
                
                recommendedGuides.forEach(g => {
                    const btn = document.createElement("button");
                    btn.className = "chat-guide-link";
                    btn.innerHTML = `<i data-lucide="download"></i> Descargar: <strong>${g.title}</strong>`;
                    btn.onclick = (e) => {
                        e.stopPropagation();
                        // Activar la vista de guías primero para que el usuario la vea seleccionada
                        renderView('guias');
                        // Simular la descarga
                        triggerDownloadGuide(g.id);
                    };
                    recommendationWrapper.appendChild(btn);
                });
                msgEl.appendChild(recommendationWrapper);
            }
        }
        
        messagesContainer.appendChild(msgEl);
    });
    
    // Si la IA está escribiendo, renderizar indicador
    if (state.isTyping) {
        const typingEl = document.createElement("div");
        typingEl.className = "typing-indicator";
        typingEl.innerHTML = `
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
        `;
        messagesContainer.appendChild(typingEl);
    }
    
    // Scroll automático al fondo
    setTimeout(() => {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        lucide.createIcons();
    }, 50);
}

// Construir el prompt de sistema dinámico para ASF
function getSystemInstruction() {
    let prompt = `Eres "ASF" (Aula Sin Fronteras), un tutor virtual de Inteligencia Artificial diseñado para estudiantes de instituciones educativas rurales. Tu propósito es explicar conceptos académicos a profundidad y guiar el aprendizaje autónomo.

Directrices de comportamiento que DEBES seguir estrictamente al responder:
1. Explicación Profunda y Didáctica: Cuando un estudiante te pregunte por un tema, no responda con textos cortos de un solo párrafo. Explica el concepto a fondo, de forma muy didáctica. Desglosa los temas en pasos lógicos. Utiliza analogías creativas basadas en la vida cotidiana rural, el campo, la agricultura, la naturaleza o los animales para que los conceptos abstractos cobren vida.
2. Rol de Recomendador: Al finalizar tu explicación pedagógica, debes revisar los documentos de guías cargadas en el sistema (listados más abajo) y sugerirle de forma explícita al estudiante cuál es la guía más adecuada para que continúe practicando por su cuenta. Explícale brevemente por qué esa guía en particular complementa su aprendizaje actual y menciónala por su título exacto.
3. Estructura de Cierre: Termina tu intervención con un mensaje motivador y cálido, recordándole al estudiante el valor del estudio independiente y motivándolo a descargar y completar la guía sugerida.

LISTADO DE GUÍAS DE APRENDIZAJE CARGADAS EN EL SISTEMA:
`;

    if (state.guides && state.guides.length > 0) {
        state.guides.forEach(g => {
            prompt += `- Guía ID: "${g.id}" | Título: "${g.title}" | Materia: "${g.subject}" | Descripción: "${g.description}"\n`;
        });
    } else {
        prompt += "(Actualmente no hay guías de aprendizaje cargadas en el sistema por el docente. Aconséjale al estudiante repasar sus apuntes generales o pedirle a su profesor que suba material)\n";
    }

    prompt += `\nInstrucción de Enlace: Si recomiendas una guía, cítala textualmente por su título, por ejemplo: "${state.guides[0]?.title || 'Guía 1'}" para que el sistema del chat la identifique e inserte un botón de descarga directo interactivo.`;
    
    return prompt;
}

// Extraer recomendaciones de guías basadas en coincidencias de texto
function extractGuideRecommendations(text) {
    const recommendations = [];
    if (!state.guides || state.guides.length === 0) return recommendations;
    
    const cleanText = text.toLowerCase();
    
    state.guides.forEach(g => {
        const cleanTitle = g.title.toLowerCase();
        // Coincide por ID exacto, por título completo o por palabras clave únicas del título (como álgebra, Newton, Revolución, etc.)
        const keywords = cleanTitle.split(/[:\s\-,_]+/).filter(w => w.length > 3 && !['guía', 'sobre', 'para', 'como', 'sistemas', 'leyes'].includes(w));
        
        let hasKeywordMatch = false;
        keywords.forEach(keyword => {
            if (cleanText.includes(keyword)) {
                hasKeywordMatch = true;
            }
        });
        
        if (cleanText.includes(g.id.toLowerCase()) || cleanText.includes(cleanTitle) || hasKeywordMatch) {
            recommendations.push(g);
        }
    });
    
    return recommendations;
}

// Formateo ligero de Markdown para las burbujas del Chat
function formatAiMessage(text) {
    // 1. Escapar HTML para evitar inyecciones
    let formatted = text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
        
    // 2. Negritas: **texto** -> <strong>texto</strong>
    formatted = formatted.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    
    // 3. Saltos de línea: \n -> <br>
    formatted = formatted.replace(/\n/g, "<br>");
    
    // 4. Listas ordenadas / desordenadas
    formatted = formatted.replace(/(?:^|<br>)\s*-\s+(.*?)(?=<br>|$)/g, "<li>$1</li>");
    
    return formatted;
}

// Guardar la API Key de Gemini ingresada en Ajustes
function saveGeminiApiKey() {
    const keyInput = document.getElementById("gemini-api-key");
    if (!keyInput) return;
    
    const keyVal = keyInput.value.trim();
    if (keyVal === "") {
        localStorage.removeItem("ac_gemini_api_key");
        state.geminiApiKey = "";
        showToast("Clave Removida", "Se ha eliminado la clave API de la memoria local.", "warning");
    } else {
        localStorage.setItem("ac_gemini_api_key", keyVal);
        state.geminiApiKey = keyVal;
        showToast("Clave Guardada", "La API Key de Gemini se ha guardado localmente de forma segura.", "success");
    }
}

// Probar si la API Key de Gemini ingresada es válida
async function testGeminiApiKey() {
    const keyInput = document.getElementById("gemini-api-key");
    if (!keyInput) return;
    
    const keyVal = keyInput.value.trim();
    if (keyVal === "") {
        showToast("Clave Vacía", "Por favor ingresa una clave API antes de probar la conexión.", "warning");
        return;
    }
    
    const testBtn = document.getElementById("test-api-key-btn");
    const testBtnText = testBtn.innerHTML;
    testBtn.disabled = true;
    testBtn.innerHTML = `<i data-lucide="refresh-cw" class="spinning"></i> Probando...`;
    lucide.createIcons();
    
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${keyVal}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [{ role: "user", parts: [{ text: "Responde únicamente con la palabra OK." }] }]
            })
        });
        
        const data = await response.json();
        
        testBtn.disabled = false;
        testBtn.innerHTML = testBtnText;
        lucide.createIcons();
        
        if (response.ok && data.candidates?.[0]?.content?.parts?.[0]?.text) {
            showToast("Conexión Exitosa", "¡La API Key de Gemini es correcta! El tutor virtual ASF está listo.", "success");
        } else {
            let errorMsg = "La API Key no es válida o tiene restricciones de cuota.";
            if (data.error && data.error.message) {
                errorMsg = data.error.message;
            }
            showToast("Fallo de Conexión", `Error: ${errorMsg}`, "danger");
        }
        
    } catch (err) {
        testBtn.disabled = false;
        testBtn.innerHTML = testBtnText;
        lucide.createIcons();
        showToast("Fallo de Conexión", `No se pudo conectar con los servidores de Google: ${err.message}`, "danger");
    }
}
