document.addEventListener('DOMContentLoaded', function() {
    // --- Elemen Umum ---
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const sidebarNav = document.querySelector('.sidebar-nav');
    const mainContent = document.getElementById('main-content');
    const navLinks = document.querySelectorAll('.sidebar-nav ul li a');
    const projectGrid = document.getElementById('projectGrid'); // Ambil elemen wadah project
    const contactForm = document.getElementById('contactForm'); // Ambil elemen formulir kontak
    const sidebarOverlay = document.querySelector('.sidebar-overlay'); // Elemen overlay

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
    const myProjects = [
        {
            title: "Cybertron Calculator",
            description: "Aplikasi web kalkulator bertema neon yang ramping yang dibuat dengan HTML, CSS, dan JavaScript. Menampilkan operasi aritmatika dasar dengan UI futuristik.",
            image: "Image/Calculator.jpg",
            tags: ["JavaScript", "HTML", "CSS", "Frontend"],
            detailLink: "project-detail-cybertron-calculator.html"
        },
        {
            title: "Sistem Kasir UD. Anugrah",
            description: "Sistem point-of-sale (POS) berbasis web untuk UD. Anugrah, dirancang untuk mengefisienkan penjualan dan pengelolaan inventaris bagi usaha kecil.",
            image: "Image/Kasir.jpg",
            tags: ["PHP", "MySQL", "Web Development", "Backend"],
            detailLink: "project-detail-kasir-udanugrah.html"
        },
        {
            title: "Website Portofolio Ini",
            description: "Situs web portofolio ini! Dikembangkan dari awal menggunakan HTML5, CSS3, dan Vanilla JavaScript modern, dengan fokus pada desain responsif dan estetika yang unik.",
            image: "Image/Website-Portofolio.jpg",
            tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
            detailLink: "project-detail-portofolio.html"
        }
        // Tambahkan project lain di sini jika ada
    ];

    // 2. Fungsi untuk membuat elemen project card
    const createProjectCard = (project) => {
        const projectCard = document.createElement('div');
        projectCard.classList.add('project-card');

        const img = document.createElement('img');
        img.setAttribute('src', project.image);
        img.setAttribute('alt', `Project image for ${project.title}`);
        projectCard.appendChild(img);

        const h3 = document.createElement('h3');
        h3.textContent = project.title;
        projectCard.appendChild(h3);

        const p = document.createElement('p');
        p.textContent = project.description;
        projectCard.appendChild(p);

        const tagsDiv = document.createElement('div');
        tagsDiv.classList.add('project-tags');
        project.tags.forEach(tag => {
            const span = document.createElement('span');
            span.textContent = `#${tag}`;
            tagsDiv.appendChild(span);
        });
        projectCard.appendChild(tagsDiv);

        const detailLink = document.createElement('a');
        detailLink.setAttribute('href', project.detailLink);
        detailLink.classList.add('btn', 'btn-detail');
        detailLink.textContent = 'Lihat Detail';
        projectCard.appendChild(detailLink);

        return projectCard;
    };

    // 3. Menambahkan semua project ke DOM
    if (projectGrid) {
        projectGrid.innerHTML = '';
        myProjects.forEach(project => {
            const card = createProjectCard(project);
            projectGrid.appendChild(card);
        });

        // --- Event Delegation untuk tombol 'Lihat Detail' ---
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