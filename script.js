const previewFrame = document.getElementById("previewFrame");
let theme = "dark";
let photoBase64 = null;

// Convert uploaded image to base64
function convertToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
}

// Handle photo upload
document.getElementById('photo').addEventListener('change', async function(e) {
  if (this.files[0]) {
    photoBase64 = await convertToBase64(this.files[0]);
    updatePreview();
  }
});

function updatePreview() {
  const name = document.getElementById("name").value;
  const title = document.getElementById("title").value;
  const tagline = document.getElementById("tagline").value;
  const about = document.getElementById("about").value;
  const linkedin = document.getElementById("linkedin").value;
  const github = document.getElementById("github").value;
  const facebook = document.getElementById("facebook").value;
  const instagram = document.getElementById("instagram").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const template = document.getElementById("template").value;

  const skills = window.skills || [];
  const languages = window.languages || [];
  const experience = window.experience || [];
  const projects = window.projects || [];
  const certifications = window.certifications || [];
  const education = window.education || [];

  const templateAnimations = {
    template1: { hero: "fade-down", section: "fade-up", skill: "fade-up", project: "fade-up", education: "fade-up", contact: "fade-up", delay: 100 },
    template2: { hero: "slide-left", section: "slide-right", skill: "slide-left", project: "slide-up", education: "slide-down", contact: "slide-up", delay: 150 },
    template3: { hero: "zoom-in", section: "fade-zoom-in", skill: "zoom-in", project: "zoom-in", education: "zoom-in", contact: "zoom-in", delay: 120 }
  };

  const anim = templateAnimations[template] || templateAnimations.template1;

  const skillHTML = skills.map((s, i) => `<span class="skill-badge" data-aos="${anim.skill}" data-aos-delay="${i * anim.delay}">${s}</span>`).join("");
  const langHTML = languages.map((l, i) => `<div class="glass p-3 mb-2" data-aos="${anim.skill}" data-aos-delay="${i * anim.delay}"><div class="flex items-center gap-3"><div class="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center">🌐</div><div><h4 class="font-bold">${l.name}</h4><p class="text-blue-400 text-sm">${l.level}</p></div></div>`).join("");
  const expHTML = experience.map((e, i) => `<div class="glass p-4 mb-4" data-aos="${anim.education}" data-aos-delay="${i * anim.delay}"><div class="flex items-center gap-3"><div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">💼</div><div><h4 class="font-bold text-lg">${e.role}</h4><p class="text-blue-400">${e.company} • ${e.year}</p></div></div>`).join("");
  const projectHTML = projects.map((p, i) => {
    const projectName = p.name || p;
    const projectDesc = p.desc || '';
    return `<div class="glass p-6 mb-4 project-card" data-aos="${anim.project}" data-aos-delay="${i * anim.delay}">
      <div class="flex items-start gap-3">
        <div class="w-10 h-10 bg-gradient-to-br from-green-500 to-teal-600 rounded-lg flex items-center justify-center text-xl flex-shrink-0">🚀</div>
        <div class="flex-1">
          <h4 class="font-bold text-lg">${projectName}</h4>
${projectDesc ? `<p class="text-gray-300 text-sm mt-1">${projectDesc}</p>` : ''}
        </div>
    </div>`;
  }).join("");

  // Build certifications HTML with modal support
  const certImages = window.certImages || {};
  const certHTML = certifications.map((c, i) => {
    const certImage = c.image || certImages[i] || null;
    const imagePart = certImage ? `<img src="${certImage}" alt="Certificate" class="cert-thumbnail" onclick="openCertModal('${certImage}', '${c.name}', '${c.issuer || ''}', '${c.date || ''}')">` : '';
    const credLink = c.credential ? `<a href="${c.credential}" target="_blank" class="text-blue-400 hover:text-blue-300 ml-2">🔗 View Credential</a>` : '';
    return `<div class="glass p-4 mb-3 cert-card" data-aos="${anim.skill}" data-aos-delay="${i * anim.delay}">
      <div class="flex items-start gap-3">
        <div class="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-full flex items-center justify-center flex-shrink-0">🏆</div>
        <div class="flex-1">
          <h4 class="font-bold text-lg">${c.name}</h4>
          ${c.issuer ? `<p class="text-blue-400 text-sm">${c.issuer}</p>` : ''}
          ${c.date ? `<p class="text-gray-400 text-sm">${c.date}</p>` : ''}
          ${imagePart}
          ${credLink}
        </div>
    </div>`;
  }).join("");
  
  const eduHTML = education.map((e, i) => `<div class="glass p-4 mb-3" data-aos="${anim.education}" data-aos-delay="${i * anim.delay}"><div class="flex items-center gap-3"><div class="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center">🎓</div><div><h4 class="font-bold">${e.degree}</h4><p class="text-blue-400">${e.school} • ${e.year}</p></div></div>`).join("");

  let socialLinks = '';
  if (linkedin) socialLinks += `<a href="${linkedin}" class="social-link linkedin" target="_blank">in</a>`;
  if (github) socialLinks += `<a href="${github}" class="social-link github" target="_blank">GH</a>`;
  if (facebook) socialLinks += `<a href="${facebook}" class="social-link facebook" target="_blank">fb</a>`;
  if (instagram) socialLinks += `<a href="${instagram}" class="social-link instagram" target="_blank">IG</a>`;

  const typingScript = `
    <script>
      document.querySelectorAll('.typing-title').forEach(el => {
        const text = el.dataset.text;
        let i = 0;
        el.textContent = '';
        setTimeout(function type() {
          if (i < text.length) {
            el.textContent += text.charAt(i);
            i++;
            setTimeout(type, 80);
          }
        }, 500);
      });
    <\/script>`;

  const aosInit = `<script src="https://unpkg.com/aos@2.3.4/dist/aos.js"></script>
    <script>
      AOS.init({ duration: 1000, easing: 'ease-out-cubic', once: true, offset: 100 });
      document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
          e.preventDefault();
          document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
        });
      });
    <\/script>`;

  const html = `
<!DOCTYPE html>
<html>
<head>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://unpkg.com/aos@2.3.4/dist/aos.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { font-family: 'Poppins', sans-serif; background: ${theme==='dark'?'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)':'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 50%, #f1f5f9 100%)'}; color: ${theme==='dark'?'white':'#1e293b'}; transition: all 0.5s; min-height: 100vh; }
    
    nav { position: fixed; top: 0; left: 0; width: 100%; z-index: 1000; background: ${theme==='dark'?'rgba(15,23,42,0.95)':'rgba(241,245,249,0.95)'}; backdrop-filter: blur(20px); padding: 18px 0; border-bottom: 1px solid rgba(59,130,246,0.3); box-shadow: 0 4px 30px rgba(0,0,0,0.2); }
    nav a { margin: 0 20px; text-decoration: none; color: ${theme==='dark'?'white':'#1e293b'}; font-weight: 500; transition: all 0.3s; position: relative; }
    nav a::after { content: ''; position: absolute; bottom: 0; left: 0; width: 0; height: 2px; background: linear-gradient(90deg, #3b82f6, #8b5cf6); transition: width 0.3s; }
    nav a:hover::after { width: 100%; }
    nav a:hover { color: #3b82f6; }
    
    section { padding: 100px 0; min-height: 100vh; scroll-margin-top: 80px; position: relative; z-index: 1; }
    .section-title { font-size: 3rem; text-align: center; margin-bottom: 50px; font-weight: 700; }
    .section-title::after { content: ''; display: block; width: 80px; height: 4px; background: linear-gradient(90deg, #3b82f6, #8b5cf6, #ec4899); margin: 15px auto; border-radius: 2px; animation: gradientMove 2s ease infinite; }
    @keyframes gradientMove { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
    
    .typing-title { border-right: 3px solid #3b82f6; animation: blink 0.7s infinite; color: #3b82f6; }
    @keyframes blink { 50% { border-color: transparent; } }
    
    .glass { background: ${theme==='dark'?'rgba(255,255,255,0.05)':'rgba(255,255,255,0.8)'}; backdrop-filter: blur(10px); border-radius: 20px; padding: 20px; margin-bottom: 15px; transition: all 0.3s; border: 1px solid rgba(255,255,255,0.1); }
    .glass:hover { transform: translateY(-10px); box-shadow: 0 20px 40px rgba(0,0,0,0.2); border-color: rgba(59,130,246,0.3); }
    
    .skill-badge { display: inline-block; padding: 12px 24px; margin: 8px; background: linear-gradient(135deg, #3b82f6, #8b5cf6); border-radius: 50px; transition: all 0.3s; font-weight: 500; box-shadow: 0 4px 15px rgba(59,130,246,0.3); }
    .skill-badge:hover { transform: scale(1.15) rotate(5deg); box-shadow: 0 8px 30px rgba(59,130,246,0.5); }
    
    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; padding-top: 80px; }
    .hero-container { position: relative; width: 220px; height: 220px; display: flex; justify-content: center; align-items: center; }
    .hero-img { width: 200px; height: 200px; border-radius: 50%; animation: imgPulse 2s ease-in-out infinite; object-fit: cover; border: 4px solid transparent; background: linear-gradient(#0f172a, #0f172a) padding-box, linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899) border-box; position: relative; z-index: 2; }
    @keyframes imgPulse { 0%, 100% { box-shadow: 0 0 30px rgba(59,130,246,0.5); } 50% { box-shadow: 0 0 60px rgba(139,92,246,0.8); } }
    /* Clock Radar Animation */
    .radar-ring { position: absolute; border-radius: 50%; border: 2px solid transparent; pointer-events: none; }
    .radar-ring-1 { width: 220px; height: 220px; border-color: rgba(59,130,246,0.3); animation: radarPulse 3s ease-in-out infinite; }
    .radar-ring-2 { width: 240px; height: 240px; border-color: rgba(139,92,246,0.2); animation: radarPulse 3s ease-in-out infinite 0.5s; }
    .radar-ring-3 { width: 260px; height: 260px; border-color: rgba(236,72,153,0.15); animation: radarPulse 3s ease-in-out infinite 1s; }
    .radar-clock { position: absolute; width: 220px; height: 220px; border-radius: 50%; animation: clockRotate 8s linear infinite; }
    .radar-clock::before { content: ''; position: absolute; top: 5px; left: 50%; width: 3px; height: 20px; background: linear-gradient(to bottom, #3b82f6, #8b5cf6); border-radius: 2px; transform: translateX(-50%); box-shadow: 0 0 10px rgba(59,130,246,0.8); }
    .radar-clock::after { content: ''; position: absolute; bottom: 5px; left: 50%; width: 3px; height: 15px; background: linear-gradient(to top, #ec4899, #8b5cf6); border-radius: 2px; transform: translateX(-50%); box-shadow: 0 0 8px rgba(236,72,153,0.6); }
    @keyframes radarPulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.05); opacity: 0.7; } }
    @keyframes clockRotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    .hero h1 { font-size: 4rem; background: linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin-bottom: 10px; }
    .hero p { font-size: 1.5rem; color: #3b82f6; margin-bottom: 20px; }
    
    .social-links { display: flex; gap: 15px; justify-content: center; margin-top: 20px; }
    .social-link { width: 50px; height: 50px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 14px; transition: all 0.3s; text-decoration: none; }
    .social-link.linkedin { background: #0077b5; color: white; }
    .social-link.github { background: #333; color: white; }
    .social-link.facebook { background: #1877f2; color: white; }
    .social-link.instagram { background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888); color: white; }
    .social-link:hover { transform: translateY(-5px) scale(1.1); box-shadow: 0 10px 30px rgba(0,0,0,0.3); }
    
    .floating-shapes { position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0; overflow: hidden; }
    .shape { position: absolute; opacity: 0.1; animation: float 6s ease-in-out infinite; }
    .shape:nth-child(1) { top: 10%; left: 10%; width: 100px; height: 100px; background: #3b82f6; border-radius: 50%; }
    .shape:nth-child(2) { top: 60%; right: 10%; width: 150px; height: 150px; background: #8b5cf6; border-radius: 30%; }
    .shape:nth-child(3) { bottom: 20%; left: 20%; width: 80px; height: 80px; background: #ec4899; border-radius: 50%; }
    .shape:nth-child(4) { top: 30%; right: 30%; width: 60px; height: 60px; background: #10b981; border-radius: 20%; }
    @keyframes float { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-20px) rotate(10deg); } }
    
    .contact-card { text-align: center; max-width: 600px; margin: 0 auto; }
    .contact-item { display: flex; align-items: center; justify-content: center; gap: 15px; padding: 15px; margin: 10px 0; border-radius: 15px; transition: all 0.3s; }
    .contact-item:hover { background: rgba(59,130,246,0.1); transform: scale(1.02); }
    
    ::-webkit-scrollbar { width: 10px; }
    ::-webkit-scrollbar-track { background: ${theme==='dark'?'#0f172a':'#f1f5f9'}; }
    ::-webkit-scrollbar-thumb { background: linear-gradient(135deg, #3b82f6, #8b5cf6); border-radius: 5px; }
    
    /* Certificate Modal Styles */
    .cert-thumbnail { width: 80px; height: 60px; object-fit: cover; border-radius: 8px; margin-top: 10px; cursor: pointer; transition: all 0.3s; border: 2px solid transparent; }
    .cert-thumbnail:hover { transform: scale(1.1); border-color: #3b82f6; box-shadow: 0 5px 20px rgba(59,130,246,0.4); }
    .cert-modal { display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.9); z-index: 9999; justify-content: center; align-items: center; flex-direction: column; padding: 20px; }
    .cert-modal.active { display: flex; }
    .cert-modal-close { position: absolute; top: 20px; right: 30px; font-size: 40px; color: white; cursor: pointer; transition: all 0.3s; }
    .cert-modal-close:hover { color: #3b82f6; transform: rotate(90deg); }
    .cert-modal-img { max-width: 90%; max-height: 70vh; border-radius: 10px; box-shadow: 0 20px 60px rgba(0,0,0,0.5); }
    .cert-modal-info { text-align: center; margin-top: 20px; color: white; }
    .cert-modal-info h3 { font-size: 1.5rem; margin-bottom: 10px; background: linear-gradient(135deg, #3b82f6, #8b5cf6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .cert-modal-info p { font-size: 1rem; color: #94a3b8; }
  </style>
</head>
<body>
  <div class="floating-shapes">
    <div class="shape"></div>
    <div class="shape"></div>
    <div class="shape"></div>
    <div class="shape"></div>
  </div>

  <nav data-aos="fade-down">
    <div style="max-width: 900px; margin: 0 auto; display: flex; justify-content: center; flex-wrap: wrap;">
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#skills">Skills</a>
      <a href="#languages">Languages</a>
      <a href="#experience">Experience</a>
      <a href="#projects">Projects</a>
      <a href="#certifications">Certifications</a>
      <a href="#education">Education</a>
      <a href="#contact">Contact</a>
    </div>
  </nav>

  <section id="home" class="hero">
    <div data-aos="${anim.hero}">
      <div class="hero-container">
        <div class="radar-ring radar-ring-1"></div>
        <div class="radar-ring radar-ring-2"></div>
        <div class="radar-ring radar-ring-3"></div>
        <div class="radar-clock"></div>
        <img src="${photoBase64 || 'https://placehold.co/200x200/3b82f6/ffffff?text=Photo'}" class="hero-img mb-6">
      </div>
      <h1 class="font-bold mt-4">${name}</h1>
      <p>${title}</p>
      ${tagline ? `<p class="text-xl mt-2"><span class="typing-title" data-text="${tagline}"></span></p>` : ''}
      ${socialLinks ? `<div class="social-links mt-4">${socialLinks}</div>` : ''}
    </div>
  </section>

  <section id="about" data-aos="${anim.section}">
    <h2 class="section-title"><span class="typing-title" data-text="About Me"></span></h2>
    <div class="glass" style="max-width: 800px; margin: 0 auto;" data-aos="fade-up">
      <p class="text-lg leading-relaxed">${about}</p>
    </div>
  </section>

  <section id="skills" data-aos="${anim.section}">
    <h2 class="section-title"><span class="typing-title" data-text="My Skills"></span></h2>
    <div style="text-align: center; max-width: 800px; margin: 0 auto;">${skillHTML || '<p class="text-gray-500">No skills added yet</p>'}</div>
  </section>

  <section id="languages" data-aos="${anim.section}">
    <h2 class="section-title"><span class="typing-title" data-text="Languages"></span></h2>
    <div style="max-width: 800px; margin: 0 auto;">${langHTML || '<p class="text-gray-500 text-center">No languages added yet</p>'}</div>
  </section>

  <section id="experience" data-aos="${anim.section}">
    <h2 class="section-title"><span class="typing-title" data-text="Work Experience"></span></h2>
    <div style="max-width: 800px; margin: 0 auto;">${expHTML || '<p class="text-gray-500 text-center">No experience added yet</p>'}</div>
  </section>

  <section id="projects" data-aos="${anim.section}">
    <h2 class="section-title"><span class="typing-title" data-text="My Projects"></span></h2>
    <div style="max-width: 1000px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px;">${projectHTML || '<p class="text-gray-500 text-center">No projects added yet</p>'}</div>
  </section>

  <section id="certifications" data-aos="${anim.section}">
    <h2 class="section-title"><span class="typing-title" data-text="Certifications"></span></h2>
    <div style="max-width: 800px; margin: 0 auto;">${certHTML || '<p class="text-gray-500 text-center">No certifications added yet</p>'}</div>
  </section>

  <section id="education" data-aos="${anim.section}">
    <h2 class="section-title"><span class="typing-title" data-text="Education"></span></h2>
    <div style="max-width: 800px; margin: 0 auto;">${eduHTML || '<p class="text-gray-500 text-center">No education added yet</p>'}</div>
  </section>

  <section id="contact" data-aos="${anim.section}">
    <h2 class="section-title"><span class="typing-title" data-text="Get In Touch"></span></h2>
    <div class="glass contact-card" data-aos="fade-up">
      ${email ? `<div class="contact-item"><span class="text-2xl">📧</span><a href="mailto:${email}" class="text-blue-400 hover:text-blue-300">${email}</a></div>` : ''}
      ${phone ? `<div class="contact-item"><span class="text-2xl">📱</span><a href="tel:${phone}" class="text-blue-400 hover:text-blue-300">${phone}</a></div>` : ''}
      ${github ? `<div class="contact-item"><span class="text-2xl">🐙</span><a href="${github}" class="text-blue-400 hover:text-blue-300" target="_blank">GitHub</a></div>` : ''}
      ${linkedin ? `<div class="contact-item"><span class="text-2xl">💼</span><a href="${linkedin}" class="text-blue-400 hover:text-blue-300" target="_blank">LinkedIn</a></div>` : ''}
      ${facebook ? `<div class="contact-item"><span class="text-2xl">📘</span><a href="${facebook}" class="text-blue-400 hover:text-blue-300" target="_blank">Facebook</a></div>` : ''}
      ${instagram ? `<div class="contact-item"><span class="text-2xl">📸</span><a href="${instagram}" class="text-blue-400 hover:text-blue-300" target="_blank">Instagram</a></div>` : ''}
    </div>
  </section>

  <!-- Certificate Modal -->
  <div id="certModal" class="cert-modal" onclick="closeCertModal(event)">
    <span class="cert-modal-close" onclick="closeCertModal(event)">&times;</span>
    <img id="certModalImg" class="cert-modal-img" src="" alt="Certificate">
    <div id="certModalInfo" class="cert-modal-info">
      <h3 id="certModalTitle"></h3>
      <p id="certModalIssuer"></p>
      <p id="certModalDate"></p>
    </div>
  </div>

  <script>
    function openCertModal(imageSrc, name, issuer, date) {
      const modal = document.getElementById('certModal');
      const modalImg = document.getElementById('certModalImg');
      const modalTitle = document.getElementById('certModalTitle');
      const modalIssuer = document.getElementById('certModalIssuer');
      const modalDate = document.getElementById('certModalDate');
      
      modalImg.src = imageSrc;
      modalTitle.textContent = name;
      modalIssuer.textContent = issuer;
      modalDate.textContent = date;
      
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
    
    function closeCertModal(event) {
      if (event.target.classList.contains('cert-modal') || event.target.classList.contains('cert-modal-close') || event.target.textContent === '×') {
        const modal = document.getElementById('certModal');
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    }
    
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        const modal = document.getElementById('certModal');
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });
    
    // Smooth scroll for nav links
    document.querySelectorAll('nav a').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  <\/script>

  ${typingScript}
  <script src="https://unpkg.com/aos@2.3.4/dist/aos.js"><\/script>
  <script>
    AOS.init({ duration: 1000, easing: 'ease-out-cubic', once: true, offset: 100 });
  <\/script>
</body>
</html>`;

  previewFrame.srcdoc = html;
}

// Update preview when template changes
document.getElementById('template').addEventListener('change', updatePreview);

// Generate portfolio download
function generatePortfolio() {
  const blob = new Blob([previewFrame.srcdoc], {type:"text/html"});
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "portfolio.html";
  link.click();
}

// Theme toggle
function toggleTheme() {
  theme = theme==='dark'?'light':'dark';
  updatePreview();
}

// Initialize - expose arrays to window
window.skills = [];
window.languages = [];
window.experience = [];
window.projects = [];
window.certifications = [];
window.education = [];

// Initialize
updatePreview();

// Import Portfolio Function - Parse uploaded HTML and populate form
function importPortfolio() {
  const fileInput = document.getElementById('import-file');
  const file = fileInput.files[0];
  
  if (!file) {
    alert('Please select an HTML file to import');
    return;
  }
  
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(e.target.result, 'text/html');
      
      // Clear existing data
      window.skills = [];
      window.languages = [];
      window.experience = [];
      window.projects = [];
      window.certifications = [];
      window.education = [];
      
      // Extract Name
      const nameEl = doc.querySelector('.hero h1');
      if (nameEl) document.getElementById('name').value = nameEl.textContent.trim();
      
      // Extract Title
      const titleEl = doc.querySelector('.hero > p');
      if (titleEl) document.getElementById('title').value = titleEl.textContent.trim();
      
      // Extract Tagline (from typing-title)
      const taglineEl = doc.querySelector('.typing-title');
      if (taglineEl && taglineEl.dataset.text) {
        document.getElementById('tagline').value = taglineEl.dataset.text;
      }
      
      // Extract About
      const aboutEl = doc.querySelector('#about .glass p');
      if (aboutEl) document.getElementById('about').value = aboutEl.textContent.trim();
      
      // Extract Skills
      const skillBadges = doc.querySelectorAll('.skill-badge');
      skillBadges.forEach(badge => {
        const skillText = badge.textContent.trim();
        if (skillText) window.skills.push(skillText);
      });
      
      // Extract Languages
      const langDivs = doc.querySelectorAll('#languages .glass');
      langDivs.forEach(div => {
        const nameEl = div.querySelector('h4');
        const levelEl = div.querySelector('.text-blue-400');
        if (nameEl) {
          window.languages.push({
            name: nameEl.textContent.trim(),
            level: levelEl ? levelEl.textContent.trim() : ''
          });
        }
      });
      
      // Extract Experience
      const expDivs = doc.querySelectorAll('#experience .glass');
      expDivs.forEach(div => {
        const roleEl = div.querySelector('h4');
        const companyEl = div.querySelector('.text-blue-400');
        if (roleEl) {
          const roleText = roleEl.textContent.trim();
          const companyText = companyEl ? companyEl.textContent.trim() : '';
          // Parse "Company • Year" format
          const parts = companyText.split(' • ');
          window.experience.push({
            company: parts[0] || '',
            role: roleText,
            year: parts[1] || ''
          });
        }
      });
      
      // Extract Projects
      const projectDivs = doc.querySelectorAll('#projects .glass');
      projectDivs.forEach(div => {
        const nameEl = div.querySelector('h4');
        const descEl = div.querySelector('.text-gray-300') || div.querySelector('.text-gray-200') || div.querySelector('.text-gray-400');
        if (nameEl) {
          window.projects.push({
            name: nameEl.textContent.trim(),
            desc: descEl ? descEl.textContent.trim() : ''
          });
        }
      });
      
      // Extract Certifications
      const certDivs = doc.querySelectorAll('#certifications .glass');
      certDivs.forEach(div => {
        const nameEl = div.querySelector('h4');
        const issuerEl = div.querySelector('.text-blue-400');
        const dateEl = div.querySelector('.text-gray-400');
        const credLink = div.querySelector('a[target="_blank"]');
        const certImg = div.querySelector('.cert-thumbnail');
        
        if (nameEl) {
          window.certifications.push({
            name: nameEl.textContent.trim(),
            issuer: issuerEl ? issuerEl.textContent.trim() : '',
            date: dateEl ? dateEl.textContent.trim().replace(/[()]/g, '') : '',
            credential: credLink ? credLink.href : '',
            image: certImg ? certImg.src : null
          });
        }
      });
      
      // Extract Education
      const eduDivs = doc.querySelectorAll('#education .glass');
      eduDivs.forEach(div => {
        const degreeEl = div.querySelector('h4');
        const schoolEl = div.querySelector('.text-blue-400');
        if (degreeEl) {
          const degreeText = degreeEl.textContent.trim();
          const schoolText = schoolEl ? schoolEl.textContent.trim() : '';
          const parts = schoolText.split(' • ');
          window.education.push({
            school: parts[0] || '',
            year: parts[1] || '',
            degree: degreeText
          });
        }
      });
      
      // Extract Social Links
      const socialLinks = doc.querySelectorAll('.social-link');
      socialLinks.forEach(link => {
        const href = link.href;
        if (href.includes('linkedin.com')) document.getElementById('linkedin').value = href;
        else if (href.includes('github.com')) document.getElementById('github').value = href;
        else if (href.includes('facebook.com')) document.getElementById('facebook').value = href;
        else if (href.includes('instagram.com')) document.getElementById('instagram').value = href;
      });
      
      // Extract Contact
      const emailLink = doc.querySelector('a[href^="mailto:"]');
      if (emailLink) document.getElementById('email').value = emailLink.href.replace('mailto:', '');
      
      const phoneLink = doc.querySelector('a[href^="tel:"]');
      if (phoneLink) document.getElementById('phone').value = phoneLink.href.replace('tel:', '');
      
      // Extract Photo
      const heroImg = doc.querySelector('.hero-img');
      if (heroImg && !heroImg.src.includes('placehold.co')) {
        photoBase64 = heroImg.src;
      }
      
      // Extract Theme
      const bodyBg = doc.querySelector('body').style.background;
      if (bodyBg && bodyBg.includes('#f1f5f9')) {
        theme = 'light';
      }
      
      // Re-render all lists
      renderSkills();
      renderLanguages();
      renderExperience();
      renderProjects();
      renderCerts();
      renderEducation();
      
      // Update preview
      updatePreview();
      
      alert('Portfolio imported successfully! You can now edit it.');
      
    } catch (error) {
      console.error('Import error:', error);
      alert('Error importing portfolio. Please make sure the file is a valid portfolio HTML.');
    }
  };
  
  reader.readAsText(file);
}

// Make import function globally accessible
window.importPortfolio = importPortfolio;
