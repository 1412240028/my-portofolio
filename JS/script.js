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
            name: 'KasirKu',
            image: 'Image/Kasir.jpg',
            description: 'Sistem Point-of-Sale (POS) berbasis web yang efisien, mengoptimalkan pengelolaan transaksi dan inventori untuk UD. Anugrah, meningkatkan akurasi data dan kecepatan layanan.',
            tags: ['PHP', 'MySQL', 'JavaScript', 'Backend', 'Fullstack', 'Database'],
            detailUrl: 'project-detail-kasir-udanugrah.html'
        },
        {
            name: 'D-Force',
            image: 'Image/Website-Portofolio.jpg',
            description: 'Portofolio digital interaktif yang didesain responsif, menjadi showcase komprehensif proyek-proyek dan keahlian saya dalam pengembangan web, dari frontend hingga backend.',
            tags: ['HTML', 'CSS', 'JavaScript', 'Frontend', 'Responsive', 'Web Design'],
            detailUrl: 'project-detail-portofolio.html'
        },
        {
            name: 'AbsenSmart',
            image: 'Image/mobile-absensi.jpg', // Ganti dengan nama file gambar yang relevan
            description: 'Aplikasi mobile absensi kampus berbasis QR Code, dirancang untuk mempermudah dan mempercepat proses kehadiran mahasiswa serta mengoptimalkan pencatatan data absensi secara real-time.',
            tags: ['React Native', 'JavaScript', 'Mobile Development', 'Frontend', 'Firebase', 'Android', 'iOS'],
            detailUrl: 'project-detail-mobile-absensi.html' // Buat file HTML detailnya nanti ya!
        },
        {
            name: 'FlowBoard',
            image: 'Image/todo-realtime.jpg', // Ganti dengan path gambar yang sesuai
            description: 'Platform to-do list kolaboratif dengan sinkronisasi real-time, memungkinkan tim untuk mengelola, berbagi, dan melacak progres tugas secara efisien dari mana saja.',
            tags: ['JavaScript', 'Node.js', 'Express.js', 'Socket.IO', 'MongoDB', 'Fullstack', 'Web'],
            detailUrl: 'project-detail-todo-realtime.html'
        },
        {
            name: 'D.CodeForge',
            image: 'Image/coding-platform.jpg', // Ganti dengan path gambar yang sesuai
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

        const title = document.createElement('h3');
        title.textContent = project.name;
        projectCard.appendChild(title);

        const description = document.createElement('p');
        description.textContent = project.description;
        projectCard.appendChild(description);

        const tagsContainer = document.createElement('div');
        tagsContainer.classList.add('project-tags');
        project.tags.forEach(tag => {
            const span = document.createElement('span');
            span.textContent = `#${tag}`;
            tagsContainer.appendChild(span);
        });
        projectCard.appendChild(tagsContainer);

        const detailLink = document.createElement('a');
        detailLink.href = project.detailUrl;
        detailLink.classList.add('btn', 'btn-primary', 'btn-detail');
        detailLink.textContent = 'Lihat Detail';
        projectCard.appendChild(detailLink);

        return projectCard;
    };

    // --- Fungsi renderProjects (DIMODIFIKASI dari yang kamu berikan) ---
    const renderProjects = (projectsToRender) => {
        if (projectGrid) {
            projectGrid.innerHTML = ''; // Kosongkan grid sebelum menambahkan proyek baru
            if (projectsToRender.length === 0) {
                // Tampilkan pesan jika tidak ada proyek yang ditemukan
                projectGrid.innerHTML = '<p class="text-center" style="margin-top: 30px; color: var(--color-text-subtle);">Ups, proyek yang kamu cari tidak ditemukan!</p>';
            } else {
                projectsToRender.forEach(project => {
                    const card = createProjectCard(project);
                    projectGrid.appendChild(card);
                });
            }
        }
    };

    // --- Fungsi applyFilters (LOGIKA FILTER UTAMA - BARU) ---
    const applyFilters = () => {
        const searchTerm = searchInput.value.toLowerCase(); // Ambil input pencarian
        const selectedTag = tagFilter.value; // Ambil nilai tag yang dipilih

        const filteredProjects = myProjects.filter(project => {
            // Cek apakah proyek cocok dengan pencarian teks (nama, deskripsi, atau tags)
            const matchesSearch = project.name.toLowerCase().includes(searchTerm) ||
                                  project.description.toLowerCase().includes(searchTerm) ||
                                  project.tags.some(tag => tag.toLowerCase().includes(searchTerm));

            // Cek apakah proyek cocok dengan filter tag
            const matchesTag = selectedTag === 'all' ||
                               project.tags.some(tag => tag.toLowerCase() === selectedTag.toLowerCase());

            // Proyek harus cocok dengan KEDUA kondisi (search DAN tag)
            return matchesSearch && matchesTag;
        });
        renderProjects(filteredProjects); // Render proyek yang sudah difilter
    };

    // --- Fungsi generateTagOptions (MEMBUAT OPSI DROPDOWN TAG - BARU) ---
    const generateTagOptions = () => {
        if (tagFilter) {
            const allTags = new Set(); // Gunakan Set untuk mendapatkan tag unik
            myProjects.forEach(project => {
                project.tags.forEach(tag => allTags.add(tag));
            });

            // Kosongkan dropdown kecuali opsi "Semua Tag" default
            tagFilter.innerHTML = '<option value="all">Semua Tag</option>';

            // Tambahkan setiap tag unik sebagai opsi
            Array.from(allTags).sort().forEach(tag => { // Urutkan tag secara alfabetis
                const option = document.createElement('option');
                option.value = tag.toLowerCase(); // Nilai opsi adalah lowercase tag untuk perbandingan
                option.textContent = tag; // Teks yang ditampilkan adalah tag aslinya
                tagFilter.appendChild(option);
            });
        }
    };

    // --- Event Listeners untuk Search dan Filter (BARU) ---
    if (searchInput) {
        searchInput.addEventListener('input', applyFilters); // Panggil applyFilters setiap kali ada input
    }
    if (tagFilter) {
        tagFilter.addEventListener('change', applyFilters); // Panggil applyFilters setiap kali filter tag berubah
    }

    // --- Panggilan Fungsi Saat Halaman Dimuat ---
    // Pastikan fungsi ini dipanggil pertama kali agar data muncul
    generateTagOptions(); // Isi dropdown tag
    renderProjects(myProjects); // Tampilkan semua proyek di awal

    // --- Event Delegation untuk Tombol Detail (Sudah ada di kode kamu) ---
    if (projectGrid) {
        projectGrid.addEventListener('click', (event) => {
            const clickedButton = event.target.closest('.btn-detail');
            if (clickedButton) {
                event.preventDefault();
                const detailUrl = clickedButton.getAttribute('href');
                console.log(`Tombol 'Lihat Detail' diklik! Mengarahkan ke: ${detailUrl}`);
                window.location.href = detailUrl;
            }
        });
    }
    // --- END DOM MANIPULATION & EVENT DELEGATION UNTUK PROJECTS ---

    // --- START FORM HANDLING & VALIDATION ---

    // Fungsi helper untuk menampilkan pesan error
    const showError = (element, message) => {
        const errorSpan = document.getElementById(`${element.id}Error`);
        if (errorSpan) {
            errorSpan.textContent = message;
            element.classList.add('invalid'); // Tambah kelas untuk gaya visual error
        }
    };

    // Fungsi helper untuk menghapus pesan error
    const clearError = (element) => {
        const errorSpan = document.getElementById(`${element.id}Error`);
        if (errorSpan) {
            errorSpan.textContent = '';
            element.classList.remove('invalid'); // Hapus kelas invalid
        }
    };

    // Event Listener untuk Form Submit
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Mencegah pengiriman formulir default

            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');

            let isValid = true; // Flag untuk melacak status validasi keseluruhan

            // Bersihkan error sebelumnya setiap kali submit
            clearError(nameInput);
            clearError(emailInput);
            clearError(messageInput);

            // Validasi Nama
            if (nameInput.value.trim() === '') {
                showError(nameInput, 'Nama tidak boleh kosong!');
                isValid = false;
            }

            // Validasi Email (regex sederhana)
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
});