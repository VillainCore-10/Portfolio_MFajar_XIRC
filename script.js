document.addEventListener("DOMContentLoaded", () => {
  const capabilities = [
    {
        title: "Frontend",
        text: "Membangun antarmuka yang rapi, responsif, dan mudah dipahami.",
        stack: ["React", "Tailwind"],
    },
    {
        title: "Backend",
        text: "Menyusun aplikasi web dengan fondasi PHP dan framework yang terstruktur.",
        stack: ["PHP", "Laravel", "CodeIgniter 3"],
    },
    {
        title: "Tools & workflow",
        text: "Menjaga proses kerja tetap terukur, terdokumentasi, dan mudah dikolaborasikan.",
        stack: ["Git", "GitHub"],
    },
    ];
    const projects = [
    {
        title: "Sistem Informasi Sekolah SMP Negeri 3 Jumantono",
        desc: "Sistem informasi untuk menyajikan informasi sekolah secara lebih terstruktur.",
        tags: ["CodeIgniter 3", "MySQL"],
        year: "01",
        preview: "http://localhost/Sistem_sekolah/",
        demo: "http://localhost/Sistem_sekolah/",
    },
    {
        title: "Kumpulan Album & Musik Linkin Park",
        desc: "Website koleksi album, single, dan musik dengan fokus pada navigasi yang responsif.",
        tags: ["HTML", "CSS", "Bootstrap"],
        year: "02",
        preview: "file:///C:/WebMusik/bootstrap-5.3.8-dist/Index.html",
        demo: "file:///C:/WebMusik/bootstrap-5.3.8-dist/Index.html",
    },
    {
        title: "Aplikasi KasBuku",
        desc: "Aplikasi ringan untuk mengelola keuangan dengan cepat.",
        tags: ["CodeIgniter 3", "MySQL"],
        year: "03",
        preview: "http://[::1]/kasbuku/auth",
        demo: "http://localhost/KasBuku/",
    },
    {
        title: "SMA Cendekia Nusantara",
        desc: "Laman website sekolah dengan struktur informasi yang sederhana dan mudah dipindai.",
        tags: ["HTML", "CSS", "JavaScript"],
        year: "04",
        preview: "file:///C:/Sekolah/index.html",
        demo: "file:///C:/Sekolah/index.html",
    },
    {
        title: "DuriNusantara",
        desc: "Website perdagangan seputar Durian dari DuriNusantara.",
        tags: ["React", "Tailwind", "TypeScript"],
        year: "05",
        preview: "http://localhost:5173/",
        demo: "http://localhost:5173/",
    },
    {
        title: "NusantaraPress",
        desc: "Website yang menyiarkan berita dengan sumber tepercaya dan mudah digunakan",
        tags: ["Laravel", "Tailwind", "MySQL"],
        year: "06",
        preview: "http://nusantara-press.test/",
        demo: "http://nusantara-press.test/"
    },
    {
        title: "TaskFlow",
        desc: "Website manajemen pekerjaan yang membantu untuk mangatur jadwal pekerjaan dengan real-time",
        tags: ["Laravel", "Tailwind", "MySQL"],
        year: "07",
        preview: "http://taskflow.test/login",
        demo: "http://taskflow.test/",
    },
    ];
    const capabilityGrid = document.getElementById("capabilityGrid");
    if (capabilityGrid) {
    capabilityGrid.innerHTML = capabilities.map(
        (item, i) => `<article class="capability"><span class="capability-index">0${i + 1}</span><h3>${item.title}</h3><p>${item.text}</p><div class="capability-stack">${item.stack.map((tool) => `<span>${tool}</span>`).join("")}</div></article>`,).join("");
    capabilityGrid.insertAdjacentHTML("afterend", `<div class="capability-ornaments" aria-hidden="true"><span class="orbit-logo logo-php">PHP</span><span class="orbit-logo logo-laravel">L</span><span class="orbit-logo logo-codeigniter">CI</span><span class="orbit-logo logo-react">⚛</span><span class="orbit-logo logo-tailwind">TW</span><span class="orbit-logo logo-git">git</span><span class="orbit-logo logo-github">GH</span></div>`,
    );
    }
    const projectGrid = document.getElementById("projectGrid");
    if (projectGrid) projectGrid.innerHTML = projects.map((project) => `<article class="project-card reveal"><div class="project-visual"><span class="visual-label">PROJECT / ${project.year}
    </span><iframe class="project-preview" src="${project.preview}" title="Preview ${project.title}" loading="lazy"></iframe></div><div class="project-meta"><h3 class="project-title">${project.title}
    </h3><span class="project-year">${project.year}</span></div><p class="project-desc">${project.desc}</p><div class="project-footer"><div>${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join(" · ")}</div><a class="project-link" href="${project.demo}" target="_blank" rel="noopener">Buka demo ↗</a></div></article>`,).join("");
    
    const menuToggle = document.getElementById("menuToggle"), siteNav = document.getElementById("siteNav");
    const closeMenu = () => {siteNav.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    }; 
    menuToggle?.addEventListener("click", () => {const open = siteNav.classList.toggle("open");
        menuToggle.classList.toggle("active", open);
        menuToggle.setAttribute("aria-expanded", String(open));
    });
    
    siteNav ?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    const navLinks = document.querySelectorAll(".site-nav a");
    const navObserver = new IntersectionObserver(
    (entries) =>
        entries.forEach((entry) => {
        if (entry.isIntersecting)navLinks.forEach((link) => link.classList.toggle(
            "active",
            link.dataset.section === entry.target.id,
            ),
        );
    }),
    { rootMargin: "-40% 0px -50% 0px" },
    );
    document.querySelectorAll(".section").forEach((section) => navObserver.observe(section));
        const revealObserver = new IntersectionObserver(
            (entries) => entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in-view");
                    revealObserver.unobserve(entry.target);
                }
            }),
        { threshold: 0.12 },
    );
    
    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
    const statObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target,
        target = Number(el.dataset.count) || 0, start = performance.now();
        const tick = (now) => {
            const progress = Math.min((now - start) / 700, 1);
            el.textContent = Math.round(progress * target);
            if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        statObserver.unobserve(el);
    }),
    { threshold: 0.5 },
);

document.querySelectorAll(".fact-number").forEach((el) => statObserver.observe(el));
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
});
