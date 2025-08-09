document.addEventListener('DOMContentLoaded', function() {
    // --- Elemen Umum ---
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const sidebarNav = document.querySelector('.sidebar-nav');
    const mainContent = document.getElementById('main-content');
    const navLinks = document.querySelectorAll('.sidebar-nav ul li a');
    const projectGrid = document.getElementById('projectGrid');
    const blogGrid = document.getElementById('blogGrid');
    const contactForm = document.getElementById('contactForm');
    const sidebarOverlay = document.querySelector('.sidebar-overlay');

    // --- Elemen Filter & Search BARU ---
    const searchInput = document.getElementById('searchInput');
    const tagFilter = document.getElementById('tagFilter');

    // --- Fungsi Toggle Sidebar ---
    const toggleSidebar = () => {
        sidebarNav.classList.toggle('active');
        document.body.classList.toggle('sidebar-open');

        if (hamburgerMenu) {
            hamburgerMenu.classList.toggle('open');
        }
    };

    // --- Event Listener Sidebar & Navigasi ---
    if (hamburgerMenu) {
        hamburgerMenu.addEventListener('click', toggleSidebar);
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (sidebarNav.classList.contains('active')) {
                toggleSidebar();
            }
        });
    });

    if (mainContent && sidebarNav) {
        mainContent.addEventListener('click', (event) => {
            const clickedInsideHamburger = hamburgerMenu && (hamburgerMenu.contains(event.target) || event.target.closest('.hamburger-menu'));
            if (sidebarNav.classList.contains('active') && !sidebarNav.contains(event.target) && !clickedInsideHamburger) {
                toggleSidebar();
            }
        });
    }

    // --- Fungsi Handle Resize (Responsif) ---
    const handleResize = () => {
        const windowWidth = window.innerWidth;
        if (windowWidth > 992) {
            // Untuk layar desktop
            if (sidebarNav.classList.contains('active') || !mainContent.style.marginLeft) {
                sidebarNav.classList.remove('active');
                document.body.classList.remove('sidebar-open');
                mainContent.style.marginLeft = '250px';

                if (hamburgerMenu) {
                    hamburgerMenu.style.display = 'none';
                    hamburgerMenu.classList.remove('open');
                }
                const topHeaderMobile = document.querySelector('.top-header-mobile');
                if (topHeaderMobile) {
                    topHeaderMobile.style.display = 'none';
                }
            }
        } else {
            // Untuk layar mobile
            if (!sidebarNav.classList.contains('active')) {
                mainContent.style.marginLeft = '0';
            }
            if (hamburgerMenu) {
                hamburgerMenu.style.display = 'flex';
            }
            const topHeaderMobile = document.querySelector('.top-header-mobile');
            if (topHeaderMobile) {
                topHeaderMobile.style.display = 'flex';
            }
        }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const currentWindowWidth = window.innerWidth;
    if (currentWindowWidth <= 992 && !sidebarNav.classList.contains('active')) {
        mainContent.style.marginLeft = '0';
    }


    // --- START DOM MANIPULATION & EVENT DELEGATION UNTUK PROJECTS ---

    // 1. Data Project (Array of Objects)
    // PASTIKAN SEMUA PROYEKMU ADA DI SINI DENGAN PATH GAMBAR YANG BENAR
    const myProjects = [
        {
            name: 'SynthCalc',
            image: 'Image/Calculator.jpg',
            description: 'Kalkulator digital dengan UI terinspirasi Cybertron, menampilkan presisi kalkulasi dan desain antarmuka futuristik yang imersif.',
            tags: ['HTML', 'CSS', 'JavaScript', 'Frontend', 'Web'],
            detailUrl: 'project-detail-cybertron-calculator.html'
        },
        {
            name: 'Kasir UD. Anugrah',
            image: 'Image/Kasir.jpg',
            description: 'Sistem Point-of-Sale (POS) berbasis web yang efisien, mengoptimalkan pengelolaan transaksi dan inventori untuk UD. Anugrah, meningkatkan akurasi data dan kecepatan layanan.',
            tags: ['Python', 'MySQL', 'JavaScript', 'Backend', 'Fullstack', 'Database', 'Web'],
            detailUrl: 'project-detail-kasir-udanugrah.html'
        },
        {
            name: 'Website Portofolio',
            image: 'Image/Website-Portofolio.jpg',
            description: 'Portofolio digital interaktif yang didesain responsif, menjadi showcase komprehensif proyek-proyek dan keahlian saya dalam pengembangan web, dari frontend hingga backend.',
            tags: ['HTML', 'CSS', 'JavaScript', 'Frontend', 'Responsive', 'Web Design'],
            detailUrl: 'project-detail-portofolio.html'
        },
        {
            name: 'AI Study Corner',
            image: 'Image/AI-Study-Corner.png', // Ganti dengan nama file gambar yang relevan
            description: 'AI Study Corner adalah platform interaktif yang dirancang untuk berbagi pengetahuan dan pengalaman tentang Kecerdasan Buatan. Pengguna dapat mengakses berbagai sumber daya, berpartisipasi dalam diskusi, dan berkolaborasi dalam proyek terkait AI.',
            tags: ['HTML', 'CSS', 'JavaScript', 'Web Development', 'AI', 'Edukasi'],
            detailUrl: 'project-detail-ai-study-corner.html'
        },
        {
            name: 'FlowBoard',
            image: 'Image/Flowboard.jpg', // Ganti dengan path gambar yang sesuai
            description: 'Platform to-do list kolaboratif dengan sinkronisasi real-time, memungkinkan tim untuk mengelola, berbagi, dan melacak progres tugas secara efisien dari mana saja.',
            tags: ['JavaScript', 'Node.js', 'Express.js', 'Socket.IO', 'MongoDB', 'Fullstack', 'Web'],
            detailUrl: 'project-detail-todo-realtime.html'
        },
        {
            name: 'D.CodeForge',
            image: 'Image/D-CodeForge.jpg', // Ganti dengan path gambar yang sesuai
            description: 'Lingkungan belajar coding interaktif berbasis web, dilengkapi editor kode langsung dan live preview, untuk memfasilitasi eksplorasi dan eksperimen bahasa pemrograman secara praktis.',
            tags: ['JavaScript', 'Frontend', 'Web Development', 'Education', 'CodeMirror'],
            detailUrl: 'project-detail-coding-platform.html'
        }
    ];

    // 1. Fungsi untuk membuat card proyek (TIDAK BERUBAH)
    const createProjectCard = (project) => {
        const projectCard = document.createElement('div');
        projectCard.classList.add('project-card');

        const img = document.createElement('img');
        img.src = project.image;
        img.alt = project.name;
        projectCard.appendChild(img);

        const content = document.createElement('div');
        content.classList.add('project-card-content');

        const title = document.createElement('h3');
        title.textContent = project.name;
        content.appendChild(title);

        const description = document.createElement('p');
        description.textContent = project.description;
        content.appendChild(description);

        const tagsContainer = document.createElement('div');
        tagsContainer.classList.add('project-tags');
        project.tags.forEach(tag => {
            const span = document.createElement('span');
            span.textContent = `#${tag}`;
            tagsContainer.appendChild(span);
        });
        content.appendChild(tagsContainer);

        const detailLink = document.createElement('a');
        detailLink.href = project.detailUrl;
        detailLink.classList.add('btn', 'btn-detail');
        detailLink.textContent = 'Lihat Detail';
        content.appendChild(detailLink);

        projectCard.appendChild(content);
        return projectCard;
    };

    // 2. Fungsi untuk menampilkan proyek (filter & search)
    const displayProjects = (projectsToDisplay) => {
        if (projectGrid) {
            projectGrid.innerHTML = ''; // Kosongkan grid sebelum mengisi ulang
            if (projectsToDisplay.length === 0) {
                projectGrid.innerHTML = '<p>Tidak ada proyek yang sesuai dengan kriteria Anda.</p>';
            } else {
                projectsToDisplay.forEach(project => {
                    projectGrid.appendChild(createProjectCard(project));
                });
            }
        }
    };

    // 3. Fungsi untuk melakukan filter dan search
    const filterAndSearchProjects = () => {
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        const selectedTag = tagFilter ? tagFilter.value : 'all';

        const filteredProjects = myProjects.filter(project => {
            const matchesSearch = project.name.toLowerCase().includes(searchTerm) ||
                project.description.toLowerCase().includes(searchTerm);
            const matchesTag = selectedTag === 'all' || project.tags.includes(selectedTag);
            return matchesSearch && matchesTag;
        });
        displayProjects(filteredProjects);
    };

    // Inisialisasi tampilan proyek saat DOM selesai dimuat
    displayProjects(myProjects);

    // Event listeners untuk search dan filter
    if (searchInput) {
        searchInput.addEventListener('input', filterAndSearchProjects);
    }
    if (tagFilter) {
        tagFilter.addEventListener('change', filterAndSearchProjects);
    }

    // --- END DOM MANIPULATION & EVENT DELEGATION UNTUK PROJECTS --

    // --- START DOM MANIPULATION & EVENT DELEGATION UNTUK BLOG ---

    // Data Blog (Array of Objects)
    const myBlogs = [
        {
            title: 'Mengenal Dasar-Dasar HTML untuk Pemula',
            image: 'Image/blog-html.jpg', // Ganti dengan path gambar yang sesuai
            description: 'Panduan lengkap untuk memahami struktur dasar HTML, elemen penting, dan cara memulai membuat halaman web pertama Anda.',
            tags: ['HTML', 'Web Development', 'Basic'],
            date: '2025-05-20',
            detailUrl: 'blog-post-html-basics.html' // Buat file HTML detailnya nanti ya!
        },
        {
            title: 'Membuat Website Responsif dengan CSS Media Queries',
            image: 'Image/blog-css-responsive.jpg', // Ganti dengan path gambar yang sesuai
            description: 'Pelajari cara menggunakan Media Queries di CSS untuk menciptakan desain website yang adaptif dan terlihat bagus di semua perangkat.',
            tags: ['CSS', 'Responsive Design', 'Frontend'],
            date: '2025-06-10',
            detailUrl: 'blog-post-css-responsive.html' // Buat file HTML detailnya nanti ya!
        },
        {
            title: 'Pengantar JavaScript: Logika dan Interaktivitas Web',
            image: 'Image/blog-javascript-intro.jpg', // Ganti dengan path gambar yang sesuai
            description: 'Jelajahi konsep dasar JavaScript, mulai dari variabel, fungsi, hingga manipulasi DOM, untuk menambahkan interaktivitas pada website Anda.',
            tags: ['JavaScript', 'Frontend', 'Programming'],
            date: '2025-06-25',
            detailUrl: 'blog-post-javascript-intro.html' // Buat file HTML detailnya nanti ya!
        }
    ];

    // Fungsi untuk membuat card blog (mirip dengan project card)
    const createBlogCard = (blog) => {
        const blogCard = document.createElement('div');
        blogCard.classList.add('blog-card');

        const img = document.createElement('img');
        img.src = blog.image;
        img.alt = blog.title;
        blogCard.appendChild(img);

        const content = document.createElement('div');
        content.classList.add('blog-card-content');

        const title = document.createElement('h3');
        title.textContent = blog.title;
        content.appendChild(title);

        const description = document.createElement('p');
        description.textContent = blog.description;
        content.appendChild(description);

        const tagsContainer = document.createElement('div');
        tagsContainer.classList.add('blog-tags');
        blog.tags.forEach(tag => {
            const span = document.createElement('span');
            span.textContent = `#${tag}`;
            tagsContainer.appendChild(span);
        });
        content.appendChild(tagsContainer);

        const dateSpan = document.createElement('span');
        dateSpan.classList.add('blog-date');
        dateSpan.textContent = `Tanggal: ${blog.date}`; // Tambah tanggal
        content.appendChild(dateSpan);

        const detailLink = document.createElement('a');
        detailLink.href = blog.detailUrl;
        detailLink.classList.add('btn', 'btn-detail');
        detailLink.textContent = 'Baca Selengkapnya';
        content.appendChild(detailLink);

        blogCard.appendChild(content);
        return blogCard;
    };

    // Fungsi untuk menampilkan blog posts
    const displayBlogs = (blogsToDisplay) => {
        if (blogGrid) {
            blogGrid.innerHTML = ''; // Kosongkan grid sebelum mengisi ulang
            if (blogsToDisplay.length === 0) {
                blogGrid.innerHTML = '<p>Tidak ada postingan blog yang ditemukan.</p>';
            } else {
                blogsToDisplay.forEach(blog => {
                    blogGrid.appendChild(createBlogCard(blog));
                });
            }
        }
    };

    // Inisialisasi tampilan blog saat DOM selesai dimuat
    displayBlogs(myBlogs);

    // --- END DOM MANIPULATION & EVENT DELEGATION UNTUK BLOG ---

    // --- START FORM HANDLING & VALIDATION ---
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Mencegah form submit default

            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');

            const nameError = document.getElementById('nameError');
            const emailError = document.getElementById('emailError');
            const messageError = document.getElementById('messageError');

            // Reset error messages
            nameError.textContent = '';
            emailError.textContent = '';
            messageError.textContent = '';

            let isValid = true;

            const showError = (inputElement, message) => {
                const errorSpan = inputElement.nextElementSibling; // Asumsi span error adalah sibling berikutnya
                if (errorSpan && errorSpan.classList.contains('error-message')) {
                    errorSpan.textContent = message;
                }
            };

            // Validasi Nama
            if (nameInput.value.trim() === '') {
                showError(nameInput, 'Nama tidak boleh kosong!');
                isValid = false;
            }

            // Validasi Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                showError(emailInput, 'Email tidak valid!');
                isValid = false;
            }

            // Validasi Pesan
            if (messageInput.value.trim() === '') {
                showError(messageInput, 'Pesan tidak boleh kosong!');
                isValid = false;
            }

            // Jika semua valid, lanjutkan proses
            if (isValid) {
                console.log('Semua input valid! Formulir siap diproses.');
                // Di sini kamu bisa menambahkan kode untuk mengirim data formulir ke server
                // Menggunakan Fetch API (konsep Async/Await) di masa depan

                // Untuk simulasi saat ini:
                alert('Pesan Anda berhasil dikirim! (Simulasi)');

                // Kosongkan formulir setelah pengiriman sukses (opsional)
                nameInput.value = '';
                emailInput.value = '';
                messageInput.value = '';
            } else {
                console.log('Ada input yang tidak valid.');
            }
        });
    }

    // --- END FORM HANDLING & VALIDATION ---

    // --- Overlay Click untuk menutup sidebar ---
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', () => {
            if (sidebarNav.classList.contains('active')) {
                toggleSidebar(); // Tutup sidebar saat overlay diklik
            }
        });
    }

    // --- Menambahkan fungsionalitas scroll pada sidebar ---
    const sidebarContent = document.querySelector('.sidebar-nav .nav-list-container'); // Pastikan ini elemen yang benar
    if (sidebarContent) {
        sidebarContent.style.overflowY = 'auto';
    }
});