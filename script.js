// Check if user is logged in on page load
document.addEventListener('DOMContentLoaded', function() {
    // Guard: only run auth UI initialization on pages that contain auth elements
    const hasAuthUi = document.getElementById('login-screen') || document.getElementById('register-screen') || document.getElementById('main-content') || document.getElementById('loginForm') || document.getElementById('registerForm');
    if (!hasAuthUi) return; // not an auth page — skip

    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userName = localStorage.getItem('userName');

    if (isLoggedIn === 'true' && userName) {
        showMainContent(userName);
    } else {
        showLoginScreen();
    }
});

// --- iOS / visualViewport helpers to avoid keyboard jumps ---
function isiOS() {
    return /iP(hone|od|ad)/.test(navigator.platform) ||
        (navigator.userAgent.includes('Mac') && 'ontouchend' in document);
}

function setVh() {
    document.documentElement.style.setProperty('--vh', (window.innerHeight * 0.01) + 'px');
}

function handleVisualViewport() {
    if (!isiOS() || !window.visualViewport) return;
    const vv = window.visualViewport;
    const keyboardHeight = Math.max(0, window.innerHeight - vv.height - (vv.offsetTop || 0));

    // Only toggle ios class, do NOT fix position
    if (keyboardHeight > 100) {
        document.body.classList.add('ios');
    } else {
        document.body.classList.remove('ios');
    }
}

// Attach listeners early
document.addEventListener('DOMContentLoaded', function() {
    setVh();
    if (isiOS()) document.documentElement.classList.add('ios');

    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', handleVisualViewport);
        window.visualViewport.addEventListener('scroll', handleVisualViewport);
    }

    // Focus handling: scroll input into view, no fixed position
    document.addEventListener('focusin', function(e) {
        const t = e.target;
        if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) {
            try { t.focus({ preventScroll: true }); } catch (err) {}
            setTimeout(() => t.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
        }
    });

    document.addEventListener('focusout', function(e) {
        setTimeout(handleVisualViewport, 50);
    });

    window.addEventListener('resize', setVh);
    window.addEventListener('orientationchange', function() { setTimeout(setVh, 300); });
});

// Function to show login screen
function showLoginScreen() {
    document.getElementById('login-screen').style.display = 'flex';
    document.getElementById('register-screen').style.display = 'none';
    document.getElementById('main-content').style.display = 'none';
}

// Function to show register screen
function showRegister() {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('register-screen').style.display = 'flex';
    document.getElementById('main-content').style.display = 'none';
}

// Function to show login screen from register
function showLogin() {
    document.getElementById('login-screen').style.display = 'flex';
    document.getElementById('register-screen').style.display = 'none';
    document.getElementById('main-content').style.display = 'none';
}

// Function to show main content after login
function showMainContent(userName) {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('register-screen').style.display = 'none';
    document.getElementById('main-content').style.display = 'block';
    document.getElementById('user-info').textContent = `Bienvenue, ${userName}`;
}

// Function to logout
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    showLoginScreen();
}

// Global variables for templates and preview
let selectedTemplate = 'modern';
let portfolioData = {};

// Function to select template
function selectTemplate(template) {
    selectedTemplate = template;
}

// Function to update live preview (removed as per request)
function updatePreview() {}

// Function to generate template-specific preview
function generateTemplatePreview(template, data) {
    switch(template) {
        case 'modern': return generateModernTemplate(data);
        case 'classic': return generateClassicTemplate(data);
        case 'creative': return generateCreativeTemplate(data);
        default: return generateModernTemplate(data);
    }
}

// Modern template
function generateModernTemplate(data) {
    return `
        <div class="modern-template">
            <div class="modern-header">
                <h1>${data.name}</h1>
                <div class="modern-contact">
                    <p>${data.email} ${data.phone ? '• ' + data.phone : ''}</p>
                </div>
            </div>
            <div class="modern-bio">
                <p>${data.bio}</p>
            </div>
            <div class="modern-skills">
                <h3>Compétences</h3>
                <div class="skills-grid">
                    ${data.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
            ${data.experience ? `
            <div class="modern-section">
                <h3>Expérience</h3>
                <p>${data.experience}</p>
            </div>` : ''}
            ${data.projects ? `
            <div class="modern-section">
                <h3>Projets</h3>
                <p>${data.projects}</p>
            </div>` : ''}
        </div>
    `;
}

// Classic template
function generateClassicTemplate(data) {
    return `
        <div class="classic-template">
            <div class="classic-header">
                <h1>${data.name}</h1>
                <div class="classic-contact">
                    <p><strong>Email:</strong> ${data.email}</p>
                    ${data.phone ? `<p><strong>Téléphone:</strong> ${data.phone}</p>` : ''}
                </div>
            </div>
            <div class="classic-bio">
                <h3>À propos</h3>
                <p>${data.bio}</p>
            </div>
            ${data.education ? `
            <div class="classic-section">
                <h3>Éducation</h3>
                <p>${data.education}</p>
            </div>` : ''}
            ${data.experience ? `
            <div class="classic-section">
                <h3>Expérience professionnelle</h3>
                <p>${data.experience}</p>
            </div>` : ''}
            <div class="classic-skills">
                <h3>Compétences</h3>
                ${data.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
        </div>
    `;
}

// Creative template
function generateCreativeTemplate(data) {
    return `
        <div class="creative-template">
            <div class="creative-header">
                <h1>${data.name}</h1>
                <div class="creative-bio">
                    <p>${data.bio}</p>
                </div>
            </div>
            <div class="creative-grid">
                <div class="creative-section">
                    <h3>Contact</h3>
                    <p>${data.email}</p>
                    ${data.phone ? `<p>${data.phone}</p>` : ''}
                </div>
                <div class="creative-section">
                    <h3>Compétences</h3>
                    <div class="skills-list">
                        ${data.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                </div>
                ${data.projects ? `
                <div class="creative-section">
                    <h3>Projets</h3>
                    <p>${data.projects}</p>
                </div>` : ''}
                ${data.hobbies ? `
                <div class="creative-section">
                    <h3>Loisirs</h3>
                    <p>${data.hobbies}</p>
                </div>` : ''}
            </div>
        </div>
    `;
}

// Live preview and CV-creation related code removed.
// Function to generate portfolio preview
function generatePreview(name, email, phone, bio, education, experience, skills, projects, projectImages, hobbies) {
    const previewContent = document.getElementById('preview-content');

    let imagesHtml = '';
    if (projectImages && projectImages.length > 0) {
        imagesHtml = '<div class="preview-project-images"><h4>Images des projets</h4><div class="image-gallery">';
        for (let i = 0; i < projectImages.length; i++) {
            const file = projectImages[i];
            const url = URL.createObjectURL(file);
            imagesHtml += `<img src="${url}" alt="Image du projet ${i + 1}" class="project-image">`;
        }
        imagesHtml += '</div></div>';
    }

    previewContent.innerHTML = `
        <div class="preview-name">${name}</div>
        <div class="preview-contact">
            <p><strong>Email:</strong> ${email}</p>
            ${phone ? `<p><strong>Téléphone:</strong> ${phone}</p>` : ''}
        </div>
        <div class="preview-bio">${bio}</div>
        ${education ? `<div class="preview-education"><h3>Éducation</h3><p>${education}</p></div>` : ''}
        ${experience ? `<div class="preview-experience"><h3>Expérience professionnelle</h3><p>${experience}</p></div>` : ''}
        <div class="preview-skills">
            <h3>Compétences</h3>
            ${skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
        </div>
        <div class="preview-projects">
            <h3>Projets</h3>
            <p>${projects}</p>
            ${imagesHtml}
        </div>
        ${hobbies ? `<div class="preview-hobbies"><h3>Loisirs et intérêts</h3><p>${hobbies}</p></div>` : ''}
    `;
}

// Export PDF (implemented later in file)

// Edit portfolio
function editPortfolio() {
    const preview = document.getElementById('portfolio-preview'); if (preview) preview.style.display = 'none';
    const pf = document.getElementById('portfolio-form');
    if (pf) {
        pf.style.display = 'block';
        const first = pf.querySelector('input, textarea, select');
        if (first) {
            try { first.focus({ preventScroll: true }); } catch (e) { first.focus(); }
            setTimeout(() => first.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
        }
    } else {
        alert('Le formulaire de création a été supprimé. Aucune édition possible ici.');
    }
}

// Share portfolio
function sharePortfolio() {
    const shareId = generateShareId();
    const shareUrl = `${window.location.origin}${window.location.pathname}?share=${shareId}`;
    const portfolioToShare = { template: selectedTemplate, data: portfolioData, timestamp: new Date().toISOString() };
    localStorage.setItem(`shared_${shareId}`, JSON.stringify(portfolioToShare));

    navigator.clipboard.writeText(shareUrl).then(() => {
        alert('Lien de partage copié dans le presse-papiers ! Partagez-le avec vos contacts.');
    }).catch(() => {
        alert('Impossible de copier le lien. Voici l\'URL : ' + shareUrl);
    });
}

// Generate share ID
function generateShareId() {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

// Load shared portfolio
function loadSharedPortfolio(shareId) {
    const sharedData = localStorage.getItem(`shared_${shareId}`);
    if (sharedData) {
        const { template, data } = JSON.parse(sharedData);
        const pc = document.getElementById('preview-content'); if (pc) pc.innerHTML = generateTemplatePreview(template, data);
        const pview = document.getElementById('portfolio-preview'); if (pview) pview.style.display = 'block';
        const main = document.getElementById('main-content'); if (main) main.style.display = 'block';
        const login = document.getElementById('login-screen'); if (login) login.style.display = 'none';
        const reg = document.getElementById('register-screen'); if (reg) reg.style.display = 'none';
        const pf = document.getElementById('portfolio-form'); if (pf) pf.style.display = 'none';
    } else {
        alert('Portfolio partagé introuvable ou expiré.');
    }
}

// Check share parameter
document.addEventListener('DOMContentLoaded', function() {
    // If the page doesn't have preview / portfolio or auth UI, skip this handler
    const hasRelevantUi = document.getElementById('preview-content') || document.getElementById('portfolio-preview') || document.getElementById('login-screen') || document.getElementById('main-content') || document.getElementById('loginForm') || document.getElementById('registerForm');
    if (!hasRelevantUi) return;

    const urlParams = new URLSearchParams(window.location.search);
    const shareId = urlParams.get('share');

    if (shareId) {
        loadSharedPortfolio(shareId);
        return;
    }

    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userName = localStorage.getItem('userName');

    if (isLoggedIn === 'true' && userName) {
        showMainContent(userName);
    } else {
        showLoginScreen();
    }
});

// Modal functions
function openLoginModal() { document.getElementById('loginModal').style.display = 'block'; }
function openRegisterModal() { document.getElementById('registerModal').style.display = 'block'; }
function closeModal() {
    document.getElementById('loginModal').style.display = 'none';
    document.getElementById('registerModal').style.display = 'none';
}
window.onclick = function(event) {
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    if (event.target == loginModal) loginModal.style.display = 'none';
    if (event.target == registerModal) registerModal.style.display = 'none';
}

// Handle login (only if form exists)
const _loginForm = document.getElementById('loginForm');
if (_loginForm) {
    _loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
        const user = storedUsers.find(u => u.email === email);

        if (user) {
            if (user.password === password) {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userName', user.name);
                showMainContent(user.name);
            } else {
                alert('Mot de passe incorrect.');
            }
        } else {
            alert('Email incorrect.');
        }
    });
}

// Handle register (only if form exists)
const _registerForm = document.getElementById('registerForm');
if (_registerForm) {
    _registerForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;

        const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
        const existingUser = storedUsers.find(u => u.email === email);

        if (existingUser) {
            alert('Un compte avec cet email existe déjà.');
            return;
        }

        storedUsers.push({ name, email, password });
        localStorage.setItem('users', JSON.stringify(storedUsers));

        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userName', name);
        showMainContent(name);
    });
}


 function sync(id, targetId) {
        document.getElementById(id).addEventListener("input", function() {
            document.getElementById(targetId).innerText = this.value;
        });
    }

    sync("nom", "cv_nom");
    sync("email", "cv_email");
    sync("tel", "cv_tel");
    sync("adresse", "cv_adresse");
    sync("profil", "cv_profil");
    // also mirror the profile into the form-side preview
    try{ if(document.getElementById('profil')) sync('profil','form_profil_preview'); }catch(e){}

    // Helper to add an item to a list (prevents empty and duplicates)
    // Adds a read-only item to the CV preview list (listId) and a removable item
    // to the form container `form_${inputId}` where the delete button is shown.
    function addListItem(inputId, listId){
        const input = document.getElementById(inputId);
        const previewList = document.getElementById(listId);
        const formContainer = document.getElementById('form_' + inputId);
        if(!input || !previewList) return;
        const raw = input.value.trim();
        if(!raw) return;
        const value = raw.replace(/\s+/g,' ').trim();
        // prevent duplicates (case-insensitive) comparing only the text part in preview
        const exists = Array.from(previewList.querySelectorAll('li')).some(li => {
            const text = (li.querySelector && li.querySelector('span.item-text')) ? li.querySelector('span.item-text').innerText : li.innerText;
            return text.toLowerCase() === value.toLowerCase();
        });
        if(exists){ input.value = ''; return; }

        // Create preview list item (no delete button)
        const previewLi = document.createElement('li');
        previewLi.dataset.value = value;
        const previewSpan = document.createElement('span');
        previewSpan.className = 'item-text';
        previewSpan.textContent = value;
        previewLi.appendChild(previewSpan);
        previewList.appendChild(previewLi);

        // Create form-side removable item (with delete button)
        if(formContainer){
            const formLi = document.createElement('div');
            formLi.style.display = 'flex';
            formLi.style.justifyContent = 'space-between';
            formLi.style.alignItems = 'center';
            formLi.style.gap = '8px';
            formLi.style.marginBottom = '6px';
            formLi.dataset.value = value;
            const span = document.createElement('span');
            span.textContent = value;
            span.style.flex = '1';
            const del = document.createElement('button');
            del.type = 'button';
            del.className = 'btn-delete';
            del.textContent = 'Supprimer';
            del.addEventListener('click', function(){
                // remove from form list
                if(formContainer.contains(formLi)) formContainer.removeChild(formLi);
                // remove from preview list (matching value)
                const nodes = Array.from(previewList.querySelectorAll('li'));
                const toRemove = nodes.find(n => (n.dataset && n.dataset.value) === value || (n.innerText && n.innerText.trim().toLowerCase() === value.toLowerCase()));
                if(toRemove) previewList.removeChild(toRemove);
            });
            formLi.appendChild(span);
            formLi.appendChild(del);
            formContainer.appendChild(formLi);
        }

        input.value = '';
    }

    // Wire buttons and Enter key for each list
    const mappings = [
        {btn: 'addCompetence', input: 'competences', list: 'cv_competences'},
        {btn: 'addLangue', input: 'langues', list: 'cv_langues'},
        {btn: 'addQualite', input: 'qualites', list: 'cv_qualites'},
        {btn: 'addCentre', input: 'centres', list: 'cv_centres'}
    ];

    mappings.forEach(m => {
        const btn = document.getElementById(m.btn);
        const inp = document.getElementById(m.input);
        if(btn) btn.addEventListener('click', () => addListItem(m.input, m.list));
        if(inp) inp.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); addListItem(m.input, m.list); } });
    });

    // Structured Formation/Experience handlers with edit support
    let editFormationId = null;
    let editExperienceId = null;

    function startEditStructured(type, id){
        if(type === 'formation'){
            const preview = document.querySelector('#cv_formation_list [data-id="'+id+'"]');
            if(!preview) return;
            // extract values
            const title = preview.querySelector('h4') ? preview.querySelector('h4').innerText : '';
            const meta = preview.querySelector('.item-meta') ? preview.querySelector('.item-meta').innerText : '';
            const parts = meta.split(' • ').map(s=>s.trim());
            const institution = parts[0] || '';
            const dates = parts[1] || '';
            const desc = preview.querySelector('.item-desc') ? preview.querySelector('.item-desc').innerText : '';
            document.getElementById('formation_title').value = title || '';
            document.getElementById('formation_institution').value = institution || '';
            document.getElementById('formation_dates').value = dates || '';
            document.getElementById('formation_description').value = desc || '';
            editFormationId = id;
            const btn = document.getElementById('addFormation'); if(btn) btn.textContent = 'Enregistrer la formation';
        }
        if(type === 'experience'){
            const preview = document.querySelector('#cv_experience_list [data-id="'+id+'"]');
            if(!preview) return;
            const title = preview.querySelector('h4') ? preview.querySelector('h4').innerText : '';
            const meta = preview.querySelector('.item-meta') ? preview.querySelector('.item-meta').innerText : '';
            const parts = meta.split(' • ').map(s=>s.trim());
            const company = parts[0] || '';
            const dates = parts[1] || '';
            const desc = preview.querySelector('.item-desc') ? preview.querySelector('.item-desc').innerText : '';
            document.getElementById('exp_title').value = title || '';
            document.getElementById('exp_company').value = company || '';
            document.getElementById('exp_dates').value = dates || '';
            document.getElementById('exp_description').value = desc || '';
            editExperienceId = id;
            const btn = document.getElementById('addExperience'); if(btn) btn.textContent = 'Enregistrer l\'expérience';
        }
    }

    function addStructured(type){
        if(type === 'formation'){
            const title = document.getElementById('formation_title').value.trim();
            const institution = document.getElementById('formation_institution').value.trim();
            const dates = document.getElementById('formation_dates').value.trim();
            const desc = document.getElementById('formation_description').value.trim();
            if(!title && !institution) return;
            // If editing existing
            if(editFormationId){
                const id = editFormationId;
                const preview = document.querySelector('#cv_formation_list [data-id="'+id+'"]');
                if(preview){
                    const h4 = preview.querySelector('h4'); if(h4) h4.textContent = title || institution;
                    const meta = preview.querySelector('.item-meta'); if(meta) meta.textContent = (institution? institution : '') + (dates? (' • ' + dates) : '');
                    const p = preview.querySelector('.item-desc'); if(desc){ if(p) p.textContent = desc; else { const np = document.createElement('p'); np.className='item-desc'; np.style.margin='6px 0 0'; np.textContent = desc; preview.appendChild(np); } } else { if(p) p.parentNode.removeChild(p); }
                }
                const formContainer = document.getElementById('form_formation_entries');
                if(formContainer){
                    const entry = formContainer.querySelector('[data-id="'+id+'"]');
                    if(entry){ entry.querySelector('div').innerHTML = `<strong>${title || institution}</strong><div style="font-size:12px;color:#666">${institution || ''} ${dates? ' • '+dates : ''}</div>`; }
                }
                // reset edit mode
                editFormationId = null; const btn = document.getElementById('addFormation'); if(btn) btn.textContent = 'Ajouter';
                document.getElementById('formation_title').value=''; document.getElementById('formation_institution').value=''; document.getElementById('formation_dates').value=''; document.getElementById('formation_description').value='';
                return;
            }
            const id = 'f_' + Date.now();
            // preview block
            const container = document.getElementById('cv_formation_list');
            const block = document.createElement('div');
            block.className = 'item-block';
            block.dataset.id = id;
            block.style.marginBottom = '12px';
            const h4 = document.createElement('h4'); h4.textContent = title || institution; h4.style.margin='0'; h4.style.color='#123c69';
            const meta = document.createElement('div'); meta.className='item-meta'; meta.style.fontSize='13px'; meta.style.color='#666'; meta.textContent = (institution? institution : '') + (dates? (' • ' + dates) : '');
            const p = document.createElement('p'); p.className='item-desc'; p.style.margin='6px 0 0'; p.textContent = desc;
            block.appendChild(h4); block.appendChild(meta); if(desc) block.appendChild(p);
            container.appendChild(block);
            // form-side removable entry
            const formContainer = document.getElementById('form_formation_entries');
            if(formContainer){
                const entry = document.createElement('div'); entry.dataset.id = id; entry.style.display='flex'; entry.style.justifyContent='space-between'; entry.style.alignItems='center'; entry.style.marginBottom='8px';
                const left = document.createElement('div'); left.innerHTML = `<strong>${title || institution}</strong><div style="font-size:12px;color:#666">${institution || ''} ${dates? ' • '+dates : ''}</div>`;
                const controls = document.createElement('div'); controls.style.display='flex'; controls.style.gap='6px';
                const mod = document.createElement('button'); mod.type='button'; mod.className = 'btn-primary'; mod.textContent='Modifier';
                mod.addEventListener('click', function(){ startEditStructured('formation', id); });
                const del = document.createElement('button'); del.type='button'; del.className='btn-delete'; del.textContent='Supprimer';
                del.addEventListener('click', function(){ // remove both
                    const preview = document.querySelector('#cv_formation_list [data-id="'+id+'"]'); if(preview) preview.parentNode.removeChild(preview);
                    if(formContainer.contains(entry)) formContainer.removeChild(entry);
                });
                controls.appendChild(mod); controls.appendChild(del);
                entry.appendChild(left); entry.appendChild(controls); formContainer.appendChild(entry);
            }
            // clear inputs
            document.getElementById('formation_title').value=''; document.getElementById('formation_institution').value=''; document.getElementById('formation_dates').value=''; document.getElementById('formation_description').value='';
        }
        if(type === 'experience'){
            const title = document.getElementById('exp_title').value.trim();
            const company = document.getElementById('exp_company').value.trim();
            const dates = document.getElementById('exp_dates').value.trim();
            const desc = document.getElementById('exp_description').value.trim();
            if(!title && !company) return;
            // editing existing
            if(editExperienceId){
                const id = editExperienceId;
                const preview = document.querySelector('#cv_experience_list [data-id="'+id+'"]');
                if(preview){
                    const h4 = preview.querySelector('h4'); if(h4) h4.textContent = title || company;
                    const meta = preview.querySelector('.item-meta'); if(meta) meta.textContent = (company? company : '') + (dates? (' • ' + dates) : '');
                    const p = preview.querySelector('.item-desc'); if(desc){ if(p) p.textContent = desc; else { const np = document.createElement('p'); np.className='item-desc'; np.style.margin='6px 0 0'; np.textContent = desc; preview.appendChild(np); } } else { if(p) p.parentNode.removeChild(p); }
                }
                const formContainer = document.getElementById('form_experience_entries');
                if(formContainer){ const entry = formContainer.querySelector('[data-id="'+id+'"]'); if(entry) entry.querySelector('div').innerHTML = `<strong>${title || company}</strong><div style="font-size:12px;color:#666">${company || ''} ${dates? ' • '+dates : ''}</div>`; }
                editExperienceId = null; const btn = document.getElementById('addExperience'); if(btn) btn.textContent = 'Ajouter';
                document.getElementById('exp_title').value=''; document.getElementById('exp_company').value=''; document.getElementById('exp_dates').value=''; document.getElementById('exp_description').value='';
                return;
            }
            const id = 'e_' + Date.now();
            const container = document.getElementById('cv_experience_list');
            const block = document.createElement('div'); block.className='item-block'; block.dataset.id = id; block.style.marginBottom='12px';
            const h4 = document.createElement('h4'); h4.textContent = title || company; h4.style.margin='0'; h4.style.color='#123c69';
            const meta = document.createElement('div'); meta.className='item-meta'; meta.style.fontSize='13px'; meta.style.color='#666'; meta.textContent = (company? company : '') + (dates? (' • ' + dates) : '');
            const p = document.createElement('p'); p.className='item-desc'; p.style.margin='6px 0 0'; p.textContent = desc;
            block.appendChild(h4); block.appendChild(meta); if(desc) block.appendChild(p);
            container.appendChild(block);
            const formContainer = document.getElementById('form_experience_entries');
            if(formContainer){
                const entry = document.createElement('div'); entry.dataset.id = id; entry.style.display='flex'; entry.style.justifyContent='space-between'; entry.style.alignItems='center'; entry.style.marginBottom='8px';
                const left = document.createElement('div'); left.innerHTML = `<strong>${title || company}</strong><div style="font-size:12px;color:#666">${company || ''} ${dates? ' • '+dates : ''}</div>`;
                const controls = document.createElement('div'); controls.style.display='flex'; controls.style.gap='6px';
                const mod = document.createElement('button'); mod.type='button'; mod.className = 'btn-primary'; mod.textContent='Modifier';
                mod.addEventListener('click', function(){ startEditStructured('experience', id); });
                const del = document.createElement('button'); del.type='button'; del.className='btn-delete'; del.textContent='Supprimer';
                del.addEventListener('click', function(){ const preview = document.querySelector('#cv_experience_list [data-id="'+id+'"]'); if(preview) preview.parentNode.removeChild(preview); if(formContainer.contains(entry)) formContainer.removeChild(entry); });
                controls.appendChild(mod); controls.appendChild(del);
                entry.appendChild(left); entry.appendChild(controls); formContainer.appendChild(entry);
            }
            document.getElementById('exp_title').value=''; document.getElementById('exp_company').value=''; document.getElementById('exp_dates').value=''; document.getElementById('exp_description').value='';
        }
    }

    // wire structured add buttons
    const addF = document.getElementById('addFormation'); if(addF) addF.addEventListener('click', () => addStructured('formation'));
    const addE = document.getElementById('addExperience'); if(addE) addE.addEventListener('click', () => addStructured('experience'));

    // Photo upload handling (click on image opens file picker)
    const photoInput = document.getElementById('photoUpload');
    const photoImg = document.getElementById('cv_photo');
    const importBtn = document.getElementById('importPhoto');
    const removeBtn = document.getElementById('removePhoto');
    const formPhotoWrap = document.getElementById('form_photo_wrap');
    const formPhotoPreview = document.getElementById('form_photo_preview');

    function fileToDataURL(file, cb){
        if(!file) return cb(null);
        const reader = new FileReader();
        reader.onload = e => cb(e.target.result);
        reader.readAsDataURL(file);
    }

    // Helper: set/clear photo in both preview and form preview, and toggle .has-photo on the form wrapper
    function setPhoto(dataUrl){
        try{
            if(photoImg) photoImg.src = dataUrl;
            if(formPhotoPreview) formPhotoPreview.src = dataUrl;
            if(formPhotoWrap) formPhotoWrap.classList.add('has-photo');
            try{ localStorage.setItem('cvPhoto', dataUrl); }catch(e){}
        }catch(e){ console.warn('setPhoto failed', e); }
    }

    function clearPhoto(){
        try{
            if(photoImg) photoImg.src = '';
            if(formPhotoPreview) formPhotoPreview.src = '';
            if(formPhotoWrap) formPhotoWrap.classList.remove('has-photo');
            if(photoInput) photoInput.value = '';
            try{ localStorage.removeItem('cvPhoto'); }catch(e){}
        }catch(e){ console.warn('clearPhoto failed', e); }
    }

    if(photoImg){
        photoImg.tabIndex = 0;
        photoImg.title = 'Cliquer pour importer une photo';
        photoImg.addEventListener('click', function(){ if(photoInput) photoInput.click(); });
        photoImg.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if(photoInput) photoInput.click(); } });
    }
    // Make the form-side preview clickable too so importing via the form updates the same input
    if(formPhotoWrap){
        formPhotoWrap.tabIndex = 0;
        formPhotoWrap.title = 'Sélectionner une photo';
        formPhotoWrap.addEventListener('click', function(){ if(photoInput) photoInput.click(); });
        formPhotoWrap.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if(photoInput) photoInput.click(); } });
    }

    if(importBtn){
        importBtn.addEventListener('click', function(){ if(photoInput) photoInput.click(); });
    }

    if(photoInput){
        photoInput.addEventListener('change', function(){
            const f = this.files && this.files[0];
            fileToDataURL(f, function(data){ if(data) setPhoto(data); });
        });
    }

    if(removeBtn){
        removeBtn.addEventListener('click', function(){ clearPhoto(); });
    }

    // Note: overlay buttons were removed from the HTML; keep using the visible form buttons (#importPhoto / #removePhoto) and the image click behavior.

    // load saved photo if exists
    (function loadSavedPhoto(){
        try{
            const saved = localStorage.getItem('cvPhoto');
            if(saved){ setPhoto(saved); }
        }catch(e){}
    })();

    // Export the CV preview to PDF (WYSIWYG): capture the visible preview and scale to A4 width
    function exportPDF(){
        const element = document.querySelector('.cv-preview .cv-container');
        if(!element){ alert('Aperçu introuvable.'); return; }

        // Show a progress overlay while generating the PDF
        let overlay = document.getElementById('pdfProgressOverlay');
        if(!overlay){
            overlay = document.createElement('div');
            overlay.id = 'pdfProgressOverlay';
            overlay.className = 'pdf-overlay';
            overlay.innerHTML = '<div class="box"><div class="spinner" aria-hidden="true"></div><div>Génération du PDF en cours...</div></div>';
            document.body.appendChild(overlay);
        }

        // Build a readable filename from the name field if available
        const rawName = (document.getElementById('nom') && document.getElementById('nom').value) ? document.getElementById('nom').value.trim() : '';
        const safeName = rawName ? rawName.replace(/[^\w\s-]/g,'').replace(/\s+/g,'_') : 'cv';
        const filename = 'CV_' + safeName + '.pdf';

        // Temporarily hide fixed-position toolbars so they don't appear in the capture
        const hiddenEls = [];
        document.querySelectorAll('.top-toolbar, .preview-toolbar').forEach(el => { hiddenEls.push({el, disp: el.style.display}); el.style.display = 'none'; });

        // Capture visible element using html2canvas, then scale the canvas image to fit A4 width (keeping aspect ratio)
        // Before capture, temporarily expand the preview area to use 100% width so the exported image fills available space.
        const previewWrapper = document.querySelector('.cv-preview');
        const previewContainer = element; // .cv-preview .cv-container
        const savedPreviewStyles = {};
        const savedContainerStyles = {};
        if(previewWrapper){
            ['position','left','top','width','height','zIndex','padding','borderRadius','boxShadow','margin'].forEach(k => { savedPreviewStyles[k] = previewWrapper.style[k] || ''; });
            previewWrapper.style.position = 'relative';
            previewWrapper.style.left = '0';
            previewWrapper.style.top = '0';
            previewWrapper.style.width = '100%';
            previewWrapper.style.padding = '0';
            previewWrapper.style.borderRadius = '0';
            previewWrapper.style.boxShadow = 'none';
            previewWrapper.style.margin = '0';
            previewWrapper.style.zIndex = '9999';
        }
        const savedSideStyles = {};
        if(previewContainer){
            ['width','boxSizing','padding','margin','display','flexDirection'].forEach(k => { savedContainerStyles[k] = previewContainer.style[k] || ''; });
            previewContainer.style.width = '100%';
            previewContainer.style.boxSizing = 'border-box';
            previewContainer.style.padding = '0';
            previewContainer.style.margin = '0';
            previewContainer.style.display = 'flex';
            previewContainer.style.flexDirection = 'row'; // Force desktop layout
        }
        // Force desktop column widths
        const sideLeft = previewContainer.querySelector('.side-left');
        const sideRight = previewContainer.querySelector('.side-right');
        if(sideLeft){
            ['flex','width'].forEach(k => { savedSideStyles.sideLeft = savedSideStyles.sideLeft || {}; savedSideStyles.sideLeft[k] = sideLeft.style[k] || ''; });
            sideLeft.style.flex = '0 0 280px';
            sideLeft.style.width = 'auto';
        }
        if(sideRight){
            ['flex','width'].forEach(k => { savedSideStyles.sideRight = savedSideStyles.sideRight || {}; savedSideStyles.sideRight[k] = sideRight.style[k] || ''; });
            sideRight.style.flex = '1 1 auto';
            sideRight.style.width = 'auto';
        }

        try{
            const scaleOption = Math.min(window.devicePixelRatio || 1, 2);
            html2canvas(element, { scale: Math.max(2, scaleOption * 2), useCORS: true, allowTaint: true, backgroundColor: '#ffffff' }).then(canvas => {
                try{
                    // restore hidden elements
                    hiddenEls.forEach(h => { h.el.style.display = h.disp || ''; });
                    // restore preview styles
                    if(previewWrapper){ Object.keys(savedPreviewStyles).forEach(k => { previewWrapper.style[k] = savedPreviewStyles[k]; }); }
                    if(previewContainer){ Object.keys(savedContainerStyles).forEach(k => { previewContainer.style[k] = savedContainerStyles[k]; }); }

                    // Resolve jsPDF constructor
                    let jsPDFConstructor = null;
                    if (window.jspdf && window.jspdf.jsPDF) jsPDFConstructor = window.jspdf.jsPDF;
                    else if (window.jsPDF) jsPDFConstructor = window.jsPDF;
                    else if (typeof window.jspdf === 'function') jsPDFConstructor = window.jspdf;
                    else if (window.jspdf && window.jspdf.default) jsPDFConstructor = window.jspdf.default;
                    if(!jsPDFConstructor) throw new Error('jsPDF not found');

                    const pdf = new jsPDFConstructor('p','mm','a4');
                    const pageWidthMm = 210; const pageHeightMm = 297; 
                    // remove white border: use margin 0 so content reaches the edges
                    const marginMm = 0;
                    const usableWidthMm = pageWidthMm - marginMm*2;
                    const printableHeightMm = pageHeightMm - marginMm*2;

                    // compute image size in mm when fitting canvas width to usableWidthMm
                    const imageHeightMm = (canvas.height * usableWidthMm) / canvas.width;

                    if(imageHeightMm <= printableHeightMm){
                        // fits in one page: add single image using full usable width
                        const imgData = canvas.toDataURL('image/jpeg', 0.95);
                        // place at (0,0) to avoid border
                        pdf.addImage(imgData, 'JPEG', marginMm, marginMm, usableWidthMm, imageHeightMm);
                    } else {
                        // doesn't fit vertically: scale down uniformly to fit printable height
                        const scale = printableHeightMm / imageHeightMm; // <1
                        const finalWidthMm = usableWidthMm * scale;
                        const finalHeightMm = printableHeightMm;
                        // create a temporary canvas scaled to the target pixel size for better quality
                        const scaledCanvas = document.createElement('canvas');
                        scaledCanvas.width = Math.max(1, Math.floor(canvas.width * scale));
                        scaledCanvas.height = Math.max(1, Math.floor(canvas.height * scale));
                        const sctx = scaledCanvas.getContext('2d');
                        sctx.fillStyle = '#ffffff'; sctx.fillRect(0,0,scaledCanvas.width, scaledCanvas.height);
                        sctx.drawImage(canvas, 0, 0, canvas.width, canvas.height, 0, 0, scaledCanvas.width, scaledCanvas.height);
                        const imgData = scaledCanvas.toDataURL('image/jpeg', 0.95);
                        // center horizontally if final width < page width
                        const x = Math.max(0, (pageWidthMm - finalWidthMm) / 2);
                        pdf.addImage(imgData, 'JPEG', x, marginMm, finalWidthMm, finalHeightMm);
                    }
                    pdf.save(filename);
                }catch(err){ console.error('PDF generation error', err); alert('Erreur lors de la génération du PDF.'); }
                // remove overlay
                try{ const ov = document.getElementById('pdfProgressOverlay'); if(ov && ov.parentNode) ov.parentNode.removeChild(ov); }catch(e){}
            }).catch(err => { console.error('html2canvas error', err); alert('Erreur lors du rendu pour PDF.'); hiddenEls.forEach(h => { h.el.style.display = h.disp || ''; }); try{ const ov = document.getElementById('pdfProgressOverlay'); if(ov && ov.parentNode) ov.parentNode.removeChild(ov); }catch(e){} });
        }catch(e){ console.error('Export PDF failed', e); alert('Erreur lors de l\'export en PDF.'); hiddenEls.forEach(h => { h.el.style.display = h.disp || ''; }); try{ const ov = document.getElementById('pdfProgressOverlay'); if(ov && ov.parentNode) ov.parentNode.removeChild(ov); }catch(e){} }
    }

    // Wire export button
    const exportBtn = document.getElementById('exportPdf'); if(exportBtn) exportBtn.addEventListener('click', exportPDF);

    // ------------------------------
    // Draft save / mobile preview
    // ------------------------------
    // Save the current preview HTML into localStorage under key `cvDraft`.
    function collectDraft(){
        try{
            const container = document.querySelector('.cv-preview .cv-container');
            const draft = { savedAt: Date.now(), html: '', fields: {}, lists: {}, structured: {}, photo: null };
            if(container) draft.html = container.innerHTML;

            // basic fields
            ['nom','email','tel','adresse','profil'].forEach(id => {
                const el = document.getElementById(id);
                if(el) draft.fields[id] = el.value || el.innerText || '';
            });

            // lists
            const listIds = ['cv_competences','cv_langues','cv_qualites','cv_centres'];
            listIds.forEach(id => {
                const ul = document.getElementById(id);
                if(ul){ draft.lists[id] = Array.from(ul.querySelectorAll('li')).map(li => li.innerText.trim()); }
            });

            // structured entries (formations / experiences)
            const forms = [];
            document.querySelectorAll('#cv_formation_list .item-block').forEach(b => {
                forms.push({ title: (b.querySelector('h4')? b.querySelector('h4').innerText : ''), meta: (b.querySelector('.item-meta')? b.querySelector('.item-meta').innerText : ''), desc: (b.querySelector('.item-desc')? b.querySelector('.item-desc').innerText : '') });
            });
            const exps = [];
            document.querySelectorAll('#cv_experience_list .item-block').forEach(b => {
                exps.push({ title: (b.querySelector('h4')? b.querySelector('h4').innerText : ''), meta: (b.querySelector('.item-meta')? b.querySelector('.item-meta').innerText : ''), desc: (b.querySelector('.item-desc')? b.querySelector('.item-desc').innerText : '') });
            });
            draft.structured.formations = forms; draft.structured.experiences = exps;

            // photo from localStorage if present
            try{ draft.photo = localStorage.getItem('cvPhoto') || null; }catch(e){ draft.photo = null; }

            return draft;
        }catch(e){ console.warn('collectDraft failed', e); return null; }
    }

    function saveDraft(){
        try{
            const payload = collectDraft();
            if(!payload) return;
            localStorage.setItem('cvDraft', JSON.stringify(payload));
            // debug
            try{ console.debug('cvDraft saved', payload.savedAt); }catch(e){}
        }catch(e){ console.warn('saveDraft failed', e); }
    }

    // Debounced saver for inputs/mutations
    let __draftTimer = null;
    function saveDraftDebounced(delay = 300){
        clearTimeout(__draftTimer);
        __draftTimer = setTimeout(saveDraft, delay);
    }

    // Restore the saved draft into a preview container on another page.
    function loadDraftToPreview(){
        try{
            const raw = localStorage.getItem('cvDraft');
            if(!raw) return false;
            const data = JSON.parse(raw);
            const holder = document.querySelector('.cv-preview .cv-container') || document.getElementById('preview_container');
            if(!holder) return false;

            // If we have full HTML saved, inject it
            if(data.html && data.html.trim()){
                holder.innerHTML = data.html;
            } else {
                // Otherwise try to rebuild from structured fields
                holder.innerHTML = '';
                // build left column
                const left = document.createElement('div'); left.className='side-left';
                left.innerHTML = `
                    <div style="text-align:center;margin-bottom:12px">
                        <img id="cv_photo" src="" alt="Photo" style="width:170px;height:170px;border-radius:50%;object-fit:cover;border:3px solid #fff;display:block;margin:0 auto 8px;background:#fff;cursor:pointer">
                        <div class="name-title" id="cv_nom">${(data.fields && data.fields.nom) ? data.fields.nom : 'Votre Nom'}</div>
                    </div>`;
                // simple info lines
                const infoWrap = document.createElement('div');
                infoWrap.innerHTML = `
                    <h3>Informations personnelles</h3>
                    <p class="info-line"><span id="cv_email">${(data.fields && data.fields.email) ? data.fields.email : ''}</span></p>
                    <p class="info-line"><span id="cv_tel">${(data.fields && data.fields.tel) ? data.fields.tel : ''}</span></p>
                    <p class="info-line"><span id="cv_adresse">${(data.fields && data.fields.adresse) ? data.fields.adresse : ''}</span></p>
                `;
                left.appendChild(infoWrap);
                // lists
                ['cv_competences','cv_langues','cv_qualites','cv_centres'].forEach(id => {
                    const h3 = document.createElement('h3'); h3.textContent = id.replace('cv_','').charAt(0).toUpperCase() + id.replace('cv_','').slice(1);
                    const ul = document.createElement('ul'); ul.id = id;
                    const items = (data.lists && data.lists[id]) ? data.lists[id] : [];
                    items.forEach(it => { const li = document.createElement('li'); li.textContent = it; ul.appendChild(li); });
                    left.appendChild(h3); left.appendChild(ul);
                });

                // right column
                const right = document.createElement('div'); right.className='side-right';
                const prof = document.createElement('div'); prof.className='section-title'; prof.textContent = 'Profil';
                const pdesc = document.createElement('p'); pdesc.id = 'cv_profil'; pdesc.textContent = (data.fields && data.fields.profil) ? data.fields.profil : '';
                right.appendChild(prof); right.appendChild(pdesc);

                const formBlock = document.createElement('div'); formBlock.className='section-title'; formBlock.textContent='Formation';
                const formList = document.createElement('div'); formList.id = 'cv_formation_list';
                (data.structured && data.structured.formations || []).forEach(f => { const b = document.createElement('div'); b.className='item-block'; b.innerHTML = `<h4>${f.title}</h4><div class="item-meta">${f.meta}</div>${f.desc? '<p class="item-desc">'+f.desc+'</p>' : ''}`; formList.appendChild(b); });
                right.appendChild(formBlock); right.appendChild(formList);

                const expBlock = document.createElement('div'); expBlock.className='section-title'; expBlock.textContent='Expérience';
                const expList = document.createElement('div'); expList.id = 'cv_experience_list';
                (data.structured && data.structured.experiences || []).forEach(f => { const b = document.createElement('div'); b.className='item-block'; b.innerHTML = `<h4>${f.title}</h4><div class="item-meta">${f.meta}</div>${f.desc? '<p class="item-desc">'+f.desc+'</p>' : ''}`; expList.appendChild(b); });
                right.appendChild(expBlock); right.appendChild(expList);

                // assemble
                holder.appendChild(left); holder.appendChild(right);
                // set photo if present
                if(data.photo){ const img = holder.querySelector('#cv_photo'); if(img) img.src = data.photo; }
            }

            // Ensure photo fallback
            try{
                const savedPhoto = localStorage.getItem('cvPhoto');
                const img = holder.querySelector('#cv_photo');
                if(img && (!img.src || img.src.trim() === '')){
                    if(savedPhoto) img.src = savedPhoto;
                }
            }catch(e){}

            return true;
        }catch(e){ console.warn('loadDraftToPreview failed', e); return false; }
    }

        // Restore draft into the form so user can continue editing
        function loadDraftToForm(){
            try{
                const raw = localStorage.getItem('cvDraft');
                if(!raw) return false;
                const data = JSON.parse(raw);

                // Basic fields
                const fields = data.fields || {};
                ['nom','email','tel','adresse','profil'].forEach(id => {
                    const el = document.getElementById(id);
                    if(el){ el.value = fields[id] || ''; }
                    const preview = document.getElementById('cv_'+id);
                    if(preview) preview.innerText = fields[id] || '';
                    // update form-side profile preview if present
                    if(id === 'profil'){
                        const formPreview = document.getElementById('form_profil_preview');
                        if(formPreview) formPreview.innerText = fields[id] || '';
                    }
                });

                // Photo
                try{
                    const photo = data.photo || localStorage.getItem('cvPhoto');
                    const imgPreview = document.getElementById('cv_photo'); if(imgPreview && photo) imgPreview.src = photo;
                    const formImg = document.getElementById('form_photo_preview'); if(formImg && photo) formImg.src = photo;
                }catch(e){}

                // Lists: clear existing, then populate preview ULs and form-side entries
                const listIds = ['cv_competences','cv_langues','cv_qualites','cv_centres'];
                listIds.forEach(listId => {
                    const items = (data.lists && data.lists[listId]) ? data.lists[listId] : [];
                    const previewUl = document.getElementById(listId);
                    if(previewUl) previewUl.innerHTML = '';
                    const formContainer = document.getElementById('form_' + listId.replace('cv_',''));
                    if(formContainer) formContainer.innerHTML = '';
                    items.forEach(it => {
                        if(previewUl){ const li = document.createElement('li'); li.textContent = it; previewUl.appendChild(li); }
                        if(formContainer){
                            const entry = document.createElement('div'); entry.style.display='flex'; entry.style.justifyContent='space-between'; entry.style.alignItems='center'; entry.style.gap='8px'; entry.style.marginBottom='6px';
                            const span = document.createElement('span'); span.textContent = it; span.style.flex='1';
                            const del = document.createElement('button'); del.type='button'; del.className='btn-delete'; del.textContent='Supprimer';
                            del.addEventListener('click', function(){ if(formContainer.contains(entry)) formContainer.removeChild(entry); if(previewUl){ const nodes = Array.from(previewUl.querySelectorAll('li')); const toRemove = nodes.find(n => n.innerText.trim().toLowerCase() === it.toLowerCase()); if(toRemove) previewUl.removeChild(toRemove); } });
                            entry.appendChild(span); entry.appendChild(del); formContainer.appendChild(entry);
                        }
                    });
                });

                // Structured entries: formations and experiences
                const buildStructured = (which) => {
                    const arr = (data.structured && data.structured[which]) ? data.structured[which] : [];
                    const previewList = document.getElementById('cv_' + which + '_list');
                    const formContainer = document.getElementById('form_' + which + '_entries');
                    if(previewList) previewList.innerHTML = '';
                    if(formContainer) formContainer.innerHTML = '';
                    arr.forEach((item, idx) => {
                        // preview block
                        if(previewList){ const b = document.createElement('div'); b.className='item-block'; b.style.marginBottom='12px'; b.innerHTML = `<h4>${item.title}</h4><div class="item-meta">${item.meta}</div>${item.desc? '<p class="item-desc">'+item.desc+'</p>' : ''}`; previewList.appendChild(b); }
                        // form-side entry
                        if(formContainer){ const entry = document.createElement('div'); entry.style.display='flex'; entry.style.justifyContent='space-between'; entry.style.alignItems='center'; entry.style.marginBottom='8px'; const left = document.createElement('div'); left.innerHTML = `<strong>${item.title}</strong><div style="font-size:12px;color:#666">${item.meta}</div>`; const controls = document.createElement('div'); controls.style.display='flex'; controls.style.gap='6px'; const mod = document.createElement('button'); mod.type='button'; mod.className='btn-primary'; mod.textContent='Modifier'; mod.addEventListener('click', function(){ /* naive: fill form inputs for editing */ if(which === 'formations'){ document.getElementById('formation_title').value = item.title || ''; document.getElementById('formation_institution').value = (item.meta||'').split(' • ')[0]||''; document.getElementById('formation_dates').value = (item.meta||'').split(' • ')[1]||''; document.getElementById('formation_description').value = item.desc||''; } else { document.getElementById('exp_title').value = item.title||''; document.getElementById('exp_company').value = (item.meta||'').split(' • ')[0]||''; document.getElementById('exp_dates').value = (item.meta||'').split(' • ')[1]||''; document.getElementById('exp_description').value = item.desc||''; } }); const del = document.createElement('button'); del.type='button'; del.className='btn-delete'; del.textContent='Supprimer'; del.addEventListener('click', function(){ if(previewList){ const nodes = Array.from(previewList.querySelectorAll('.item-block')); const rem = nodes[idx]; if(rem) rem.parentNode.removeChild(rem); } if(formContainer.contains(entry)) formContainer.removeChild(entry); }); controls.appendChild(mod); controls.appendChild(del); entry.appendChild(left); entry.appendChild(controls); formContainer.appendChild(entry); }
                    });
                };
                // our structured keys stored as formations/experiences in draft
                buildStructured('formations');
                buildStructured('experiences');

                return true;
            }catch(e){ console.warn('loadDraftToForm failed', e); return false; }
        }

        // Ensure draft saving & mobile button wiring on pages that have the form
        document.addEventListener('DOMContentLoaded', function(){
            try{
                // Observe preview DOM changes so we keep the draft up-to-date
                const previewContainer = document.querySelector('.cv-preview');
                if(previewContainer){
                    const obs = new MutationObserver(saveDraftDebounced);
                    obs.observe(previewContainer, { childList: true, subtree: true, attributes: true, characterData: true });
                }

                // Save on input changes in the form
                const formInputs = document.querySelectorAll('input, textarea');
                formInputs.forEach(i => i.addEventListener('input', saveDraftDebounced));

                // Wire mobile view button
                const mobileBtn = document.getElementById('mobileViewBtn');
                if(mobileBtn){
                    mobileBtn.addEventListener('click', function(){
                        // force save then navigate
                        saveDraft();
                        setTimeout(() => { window.location.href = 'cv_preview.html'; }, 120);
                    });
                }

                // If we are on the form page, restore draft into form so user can edit after preview
                const hasForm = document.querySelector('.formulaire') || document.getElementById('nom');
                if(hasForm){
                    // small delay so DOM inputs exist
                    setTimeout(() => { try{ loadDraftToForm(); }catch(e){} }, 80);
                }
            }catch(e){ console.warn('Draft wiring failed', e); }
        });