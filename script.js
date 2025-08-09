document.addEventListener('DOMContentLoaded', function() {

    // --- 1. Seleksi Elemen DOM (Lebih Terpusat) ---
    const DOM = {
        hamburgerMenu: document.querySelector('.hamburger-menu'),
        sidebarNav: document.querySelector('.sidebar-nav'),
        mainContent: document.getElementById('main-content'),
        navLinks: document.querySelectorAll('.sidebar-nav ul li a'),
        projectGrid: document.getElementById('projectGrid'),
        blogGrid: document.getElementById('blogGrid'),
        contactForm: document.getElementById('contactForm'),
        sidebarOverlay: document.querySelector('.sidebar-overlay'),
        searchInput: document.getElementById('searchInput'),
        tagFilter: document.getElementById('tagFilter'),
        sidebarIndicator: document.querySelector('.sidebar-indicator'),
        // Tambahkan selektor untuk trigger baru
        sidebarTrigger: document.querySelector('.sidebar-trigger')
    };

    // --- 2. Data Aplikasi (Dipisahkan agar lebih bersih) ---
    const appData = {
        projects: [
            { name: 'SynthCalc', image: 'Image/Calculator.jpg', description: 'Kalkulator digital dengan UI terinspirasi Cybertron, menampilkan presisi kalkulasi dan desain antarmuka futuristik yang imersif.', tags: ['HTML', 'CSS', 'JavaScript', 'Frontend', 'Web'], detailUrl: 'project-detail-cybertron-calculator.html' },
            { name: 'Kasir UD. Anugrah', image: 'Image/Kasir.jpg', description: 'Sistem Point-of-Sale (POS) berbasis web yang efisien, mengoptimalkan pengelolaan transaksi dan inventori untuk UD. Anugrah, meningkatkan akurasi data dan kecepatan layanan.', tags: ['Python', 'MySQL', 'JavaScript', 'Backend', 'Fullstack', 'Database', 'Web'], detailUrl: 'project-detail-kasir-udanugrah.html' },
            { name: 'Website Portofolio', image: 'Image/Website-Portofolio.jpg', description: 'Portofolio digital interaktif yang didesain responsif, menjadi showcase komprehensif proyek-proyek dan keahlian saya dalam pengembangan web, dari frontend hingga backend.', tags: ['HTML', 'CSS', 'JavaScript', 'Frontend', 'Responsive', 'Web Design'], detailUrl: 'project-detail-portofolio.html' },
            { name: 'AI Study Corner', image: 'Image/AI-Study-Corner.png', description: 'AI Study Corner adalah platform interaktif yang dirancang untuk berbagi pengetahuan dan pengalaman tentang Kecerdasan Buatan. Pengguna dapat mengakses berbagai sumber daya, berpartisipasi dalam diskusi, dan berkolaborasi dalam proyek terkait AI.', tags: ['HTML', 'CSS', 'JavaScript', 'Web Development', 'AI', 'Edukasi'], detailUrl: 'project-detail-ai-study-corner.html' },
            { name: 'FlowBoard', image: 'Image/Flowboard.jpg', description: 'Platform to-do list kolaboratif dengan sinkronisasi real-time, memungkinkan tim untuk mengelola, berbagi, dan melacak progres tugas secara efisien dari mana saja.', tags: ['JavaScript', 'Node.js', 'Express.js', 'Socket.IO', 'MongoDB', 'Fullstack', 'Web'], detailUrl: 'project-detail-todo-realtime.html' },
            { name: 'D.CodeForge', image: 'Image/D-CodeForge.jpg', description: 'Lingkungan belajar coding interaktif berbasis web, dilengkapi editor kode langsung dan live preview, untuk memfasilitasi eksplorasi dan eksperimen bahasa pemrograman secara praktis.', tags: ['JavaScript', 'Frontend', 'Web Development', 'Education', 'CodeMirror'], detailUrl: 'project-detail-coding-platform.html' }
        ],
        blogs: [
            { title: 'Mengenal Dasar-Dasar HTML untuk Pemula', image: 'Image/blog-html.jpg', description: 'Panduan lengkap untuk memahami struktur dasar HTML, elemen penting, dan cara memulai membuat halaman web pertama Anda.', tags: ['HTML', 'Web Development', 'Basic'], date: '2025-05-20', detailUrl: 'blog-post-html-basics.html' },
            { title: 'Membuat Website Responsif dengan CSS Media Queries', image: 'Image/blog-css-responsive.jpg', description: 'Pelajari cara menggunakan Media Queries di CSS untuk menciptakan desain website yang adaptif dan terlihat bagus di semua perangkat.', tags: ['CSS', 'Responsive Design', 'Frontend'], date: '2025-06-10', detailUrl: 'blog-post-css-responsive.html' },
            { title: 'Pengantar JavaScript: Logika dan Interaktivitas Web', image: 'Image/blog-javascript-intro.jpg', description: 'Jelajahi konsep dasar JavaScript, mulai dari variabel, fungsi, hingga manipulasi DOM, untuk menambahkan interaktivitas pada website Anda.', tags: ['JavaScript', 'Frontend', 'Programming'], date: '2025-06-25', detailUrl: 'blog-post-javascript-intro.html' }
        ]
    };

    // --- 3. Fungsi-fungsi Utama (Module Pattern Sederhana) ---

    // Module untuk Sidebar
const Sidebar = (() => {
    const toggleSidebar = () => {
        DOM.sidebarNav.classList.toggle('active');
        document.body.classList.toggle('sidebar-open');
        if (DOM.hamburgerMenu) DOM.hamburgerMenu.classList.toggle('open');
        
        if (DOM.sidebarNav.classList.contains('active')) {
            DOM.sidebarNav.classList.remove('auto-hidden');
            if (DOM.sidebarIndicator) DOM.sidebarIndicator.classList.remove('show');
        }
    };

    const handleResize = () => {
        const windowWidth = window.innerWidth;
        if (windowWidth > 992) {
            DOM.sidebarNav.classList.remove('active');
            document.body.classList.remove('sidebar-open');
            if (DOM.hamburgerMenu) DOM.hamburgerMenu.classList.remove('open');
            
            DOM.sidebarNav.classList.add('auto-hidden');
            
            if (DOM.mainContent) DOM.mainContent.classList.remove('shifted');
        } else {
            if (DOM.mainContent) DOM.mainContent.classList.remove('shifted');
            DOM.sidebarNav.classList.remove('auto-hidden');
        }
    };

    const init = () => {
        if (DOM.hamburgerMenu) DOM.hamburgerMenu.addEventListener('click', toggleSidebar);
        
        if (DOM.sidebarTrigger) {
            DOM.sidebarTrigger.addEventListener('mouseenter', () => {
                if (window.innerWidth > 992) {
                    DOM.sidebarNav.classList.remove('auto-hidden');
                    if (DOM.mainContent) DOM.mainContent.classList.add('shifted');
                }
            });
        }

        if (DOM.sidebarNav) {
            DOM.sidebarNav.addEventListener('mouseleave', () => {
                if (window.innerWidth > 992) {
                    DOM.sidebarNav.classList.add('auto-hidden');
                    if (DOM.mainContent) DOM.mainContent.classList.remove('shifted');
                }
            });
        }
        
        // --- INI BAGIAN YANG HARUS KAMU GANTI TOTAL ---
        DOM.navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                // 1. Mencegah navigasi langsung
                e.preventDefault(); 
                
                // 2. Tambahkan class 'content-hidden' untuk memulai animasi fade-out
                DOM.mainContent.classList.add('content-hidden');
    
                // 3. Ambil URL tujuan dari link yang diklik
                const destinationUrl = this.getAttribute('href');
    
                // 4. Tutup sidebar jika sedang terbuka
                if (DOM.sidebarNav.classList.contains('active')) {
                    toggleSidebar();
                }
    
                // 5. Tunggu 800ms (durasi transisi CSS) sebelum pindah halaman
                setTimeout(() => {
                    window.location.href = destinationUrl; 
                }, 800); 
            });
        });

        handleResize();
        window.addEventListener('resize', handleResize);
    };

    return { init };
})();

    // ... (Module-module lainnya tetap sama) ...
    const Projects = (() => {
        const createCard = (project) => {
            const card = document.createElement('div');
            card.classList.add('project-card');
            card.innerHTML = `
                <img src="${project.image}" alt="${project.name}">
                <div class="project-card-content">
                    <h3>${project.name}</h3>
                    <p>${project.description}</p>
                    <div class="project-tags">
                        ${project.tags.map(tag => `<span>#${tag}</span>`).join('')}
                    </div>
                    <a href="${project.detailUrl}" class="btn btn-detail">Lihat Detail</a>
                </div>
            `;
            return card;
        };

        const display = (projectsToDisplay) => {
            if (!DOM.projectGrid) return;
            DOM.projectGrid.innerHTML = projectsToDisplay.length === 0
                ? '<p>Tidak ada proyek yang sesuai dengan kriteria Anda.</p>'
                : projectsToDisplay.map(createCard).map(card => card.outerHTML).join('');
        };

        const filterAndSearch = () => {
            const searchTerm = DOM.searchInput?.value.toLowerCase() || '';
            const selectedTag = DOM.tagFilter?.value || 'all';

            const filtered = appData.projects.filter(project => {
                const matchesSearch = project.name.toLowerCase().includes(searchTerm) || project.description.toLowerCase().includes(searchTerm);
                const matchesTag = selectedTag === 'all' || project.tags.includes(selectedTag);
                return matchesSearch && matchesTag;
            });
            display(filtered);
        };

        const init = () => {
            display(appData.projects);
            if (DOM.searchInput) DOM.searchInput.addEventListener('input', filterAndSearch);
            if (DOM.tagFilter) DOM.tagFilter.addEventListener('change', filterAndSearch);
        };

        return { init };
    })();

    const Blogs = (() => {
        const createCard = (blog) => {
            const card = document.createElement('div');
            card.classList.add('blog-card');
            card.innerHTML = `
                <img src="${blog.image}" alt="${blog.title}">
                <div class="blog-card-content">
                    <h3>${blog.title}</h3>
                    <p>${blog.description}</p>
                    <div class="blog-tags">
                        ${blog.tags.map(tag => `<span>#${tag}</span>`).join('')}
                    </div>
                    <span class="blog-date">Tanggal: ${blog.date}</span>
                    <a href="${blog.detailUrl}" class="btn btn-detail">Baca Selengkapnya</a>
                </div>
            `;
            return card;
        };

        const display = () => {
            if (!DOM.blogGrid) return;
            DOM.blogGrid.innerHTML = appData.blogs.map(createCard).map(card => card.outerHTML).join('');
        };

        const init = () => {
            display();
        };

        return { init };
    })();

    const ContactForm = (() => {
        const showError = (inputElement, message) => {
            const errorSpan = inputElement.nextElementSibling;
            if (errorSpan && errorSpan.classList.contains('error-message')) {
                errorSpan.textContent = message;
            }
        };

        const validate = () => {
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            let isValid = true;
            
            document.querySelectorAll('.error-message').forEach(el => el.textContent = '');

            if (nameInput?.value.trim() === '') {
                showError(nameInput, 'Nama tidak boleh kosong!');
                isValid = false;
            }

            if (emailInput && !emailRegex.test(emailInput.value.trim())) {
                showError(emailInput, 'Email tidak valid!');
                isValid = false;
            }

            if (messageInput?.value.trim() === '') {
                showError(messageInput, 'Pesan tidak boleh kosong!');
                isValid = false;
            }
            
            return isValid;
        };

        const handleSubmit = (event) => {
            event.preventDefault();
            if (validate()) {
                console.log('Semua input valid! Formulir siap diproses.');
                alert('Pesan Anda berhasil dikirim! (Simulasi)');
                DOM.contactForm.reset();
            } else {
                console.log('Ada input yang tidak valid.');
            }
        };

        const init = () => {
            if (DOM.contactForm) DOM.contactForm.addEventListener('submit', handleSubmit);
        };

        return { init };
    })();

    // --- 4. Inisialisasi Semua Modul ---
    Sidebar.init();
    Projects.init();
    Blogs.init();
    ContactForm.init();
});
const mainContent = document.getElementById('main-content');
if (mainContent) {
    // Tambahin class ini pas halaman selesai dimuat biar ada efek fade-in
    mainContent.classList.add('content-visible');
}