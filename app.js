// --- [1] إدارة الذاكرة المحلية ---
function getVaultData() {
    return JSON.parse(localStorage.getItem('user_vault')) || [];
}

function saveVaultData(data) {
    localStorage.setItem('user_vault', JSON.stringify(data));
}

// --- [2] وظائف الواجهة ---
function ui_switchTab(index, tabId) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    document.querySelectorAll('.nav-item')[index].classList.add('active');
}

function updateProfileName() {
    const name = document.getElementById('user-name-input').value;
    if(name) document.getElementById('display-user-name').innerText = `مرحباً بك يا ${name}`;
}

// --- [3] محرك المالية ---
function runSalaryEngine() {
    const basic = parseFloat(document.getElementById('inp-basic').value) || 0;
    const cert = parseFloat(document.getElementById('inp-cert').value) || 0.35;
    const marital = parseFloat(document.getElementById('inp-marital').value) || 0;
    const kids = parseInt(document.getElementById('inp-kids').value) || 0;
    const loans = parseFloat(document.getElementById('inp-loans').value) || 0;

    const net = (basic + (basic * cert) + marital + (kids * 10000)) - (basic * 0.1) - loans;
    
    document.getElementById('res-net').innerText = `الصافي: ${Math.floor(net).toLocaleString()} د.ع`;
    document.getElementById('res-daily').innerText = `${Math.floor(net/30).toLocaleString()} د.ع`;
    document.getElementById('res-usd').innerText = `$${Math.floor(net/1520).toLocaleString()}`;
}

// --- [4] محرك المسار والترفيع ---
function runCareerEngine() {
    const birthInput = document.getElementById('inp-birth-date').value;
    const promoInput = document.getElementById('inp-last-promo').value;

    if (birthInput) {
        let birth = new Date(birthInput);
        let retire = new Date(birth);
        retire.setFullYear(retire.getFullYear() + 60);
        let diff = Math.floor((retire - new Date()) / (1000 * 60 * 60 * 24 * 365.25));
        document.getElementById('res-retire').innerText = `${diff > 0 ? diff : 0} سنة`;
    }

    if (promoInput) {
        let lastP = new Date(promoInput);
        lastP.setFullYear(lastP.getFullYear() + 4);
        document.getElementById('res-next-promo').innerText = lastP.toLocaleDateString('ar-IQ');
    }
}

// --- [5] محرك الخزنة (الحفظ الدائم) ---
function renderVault() {
    const gallery = document.getElementById('vault-gallery');
    if (!gallery) return;
    
    const myVault = getVaultData();
    gallery.innerHTML = ''; 

    myVault.forEach((imgSrc, index) => {
        const div = document.createElement('div');
        div.innerHTML = `
            <img src="${imgSrc}">
            <button onclick="deleteImage(${index})" style="position:absolute; top:5px; right:5px; background:red; color:white; border:none; border-radius:50%; width:22px; height:22px; cursor:pointer;">×</button>
        `;
        gallery.appendChild(div);
    });
}

function runVaultEngine(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        const myVault = getVaultData();
        myVault.push(e.target.result);
        saveVaultData(myVault);
        renderVault();
    };
    reader.readAsDataURL(file);
}

function deleteImage(index) {
    if(confirm("هل تريد مسح الوثيقة؟")) {
        const myVault = getVaultData();
        myVault.splice(index, 1);
        saveVaultData(myVault);
        renderVault();
    }
}

// --- [6] قفل التطبيق ---
function logic_checkPin() {
    if (document.getElementById('pin-input').value === "1234") {
        document.getElementById('lock-screen').style.display = 'none';
    } else {
        document.getElementById('pin-error').style.display = 'block';
    }
}

// تشغيل الوظائف عند التحميل
window.onload = function() {
    renderVault();
    runSalaryEngine(); // لحساب القيم الافتراضية
};