// Smooth Content Transitions
const navButtons = document.querySelectorAll(".nav-btn");
const content = document.getElementById("content");

// Enhanced data dengan animasi
const data = {
  biodata: `
    <h2>Biodata</h2>
    <p><strong>Nama:</strong> Raffi Ardiansyah</p>
    <p><strong>Tempat/Tanggal Lahir:</strong> Wonogiri, 15 Mei 2006</p>
    <p><strong>Program Studi:</strong> Sistem Informasi</p>
    <p><strong>Kampus:</strong> Universitas Pembangunan Jaya</p>
  `,
  pendidikan: `
    <h2>Pendidikan</h2>
    <ul>
      <li>SD Negeri Serua Indah 01</li>
      <li>SMP Paramarta</li>
      <li>SMK Letris Indonesia 2</li>
      <li>Universitas Pembangunan Jaya (S1 Sistem Informasi)</li>
    </ul>
  `,
  pengalaman: `
    <h2>Pengalaman</h2>
    <p>Aktif di organisasi Karang Taruna, pernah PKL di perusahaan internet, menjadi volunteer event, divisi perlengkapan acara kampus, dan mentor proker prodi.</p>
  `,
  keahlian: `
    <h2>Keahlian</h2>
    <ul>
      <li>Desain Web (HTML, CSS, JS)</li>
      <li>Membuat Database</li>
    </ul>
  `,
  publikasi: `
    <h2>Publikasi</h2>
    <p>Masih dalam tahap pengembangan membuat website pribadi.</p>
  `
};

// Enhanced navigation dengan animasi smooth
navButtons.forEach(btn => {
  btn.addEventListener("click", function() {
    // Remove active class dari semua tombol
    navButtons.forEach(b => {
      b.classList.remove("active");
      b.style.transform = "scale(1)";
    });
    
    // Add active class ke tombol yang diklik
    this.classList.add("active");
    this.style.transform = "scale(1.05)";
    
    const target = this.getAttribute("data-target");
    
    // Smooth content transition
    content.style.animation = "contentTransitionOut 0.3s ease-out forwards";
    
    setTimeout(() => {
      content.innerHTML = data[target];
      content.style.animation = "contentTransitionIn 0.4s ease-out forwards";
      
      // Re-apply animations to new content
      setTimeout(() => {
        const newElements = content.querySelectorAll('*');
        newElements.forEach((element, index) => {
          element.style.animation = `slideInElegant 0.6s ease-out ${index * 0.1}s both`;
        });
      }, 100);
      
    }, 300);
  });
});

// Intersection Observer untuk animasi scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
    }
  });
}, observerOptions);

// Observe semua sections untuk lazy loading animations
document.querySelectorAll('section, aside, nav').forEach(el => {
  el.style.animationPlayState = 'paused';
  observer.observe(el);
});

// Smooth hover effects untuk social links
document.querySelectorAll('.footer-left a').forEach(link => {
  link.addEventListener('mouseenter', function() {
    this.style.transform = 'translateX(5px) scale(1.1)';
  });
  
  link.addEventListener('mouseleave', function() {
    this.style.transform = 'translateX(0) scale(1)';
  });
});

// Parallax effect untuk floating elements
window.addEventListener('scroll', function() {
  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll('.floating-element');
  
  parallaxElements.forEach((element, index) => {
    const speed = 0.5 + (index * 0.1);
    element.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// Initialize animations saat page load
window.addEventListener('load', function() {
  document.body.style.animation = 'elegantFadeIn 1.2s ease-out';
});