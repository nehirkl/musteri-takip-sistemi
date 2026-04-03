// // DURUM YÖNETİMİ
// let currentTab = 'customers';

// // Sayfa yüklenir yüklenmez çalışır
// window.onload = function() {
//     const session = localStorage.getItem('isLoggedIn');
    
//     if (session === 'true') {
//         showMainApp();
//     } else {
//         showLoginScreen();
//     }
// };

// function doLogout() {
//     // OTURUMU SİL
//     localStorage.removeItem('isLoggedIn');
//     showLoginScreen();
// }

// function showMainApp() {
//     document.getElementById('login-screen').style.display = 'none';
//     document.getElementById('main-app').style.display = 'flex';
// }

// function showLoginScreen() {
//     document.getElementById('login-screen').style.display = 'flex';
//     document.getElementById('main-app').style.display = 'none';
// }

// // GİRİŞ FONKSİYONU
// function doLogin() {
//     const user = document.getElementById('username').value;
//     const pass = document.getElementById('password').value;
    
//     if(user === 'admin' && pass === '1234') {
//         // OTURUMU KAYDET
//         localStorage.setItem('isLoggedIn', 'true');
        
//         showMainApp();
//     } else {
//         document.getElementById('login-error').style.display = 'block';
//     }
// }

// // Şifre alanında Enter tuşuna basıldığında giriş yapmayı sağla
// document.getElementById("password").addEventListener("keypress", function(event) {
//     // Eğer basılan tuş "Enter" ise (Key Code 13)
//     if (event.key === "Enter") {
//         // Formun gönderilmesini (varsayılan işlemi) engelle
//         event.preventDefault();
//         // Giriş butonuna sahte bir tıklama yap veya direkt fonksiyonu çağır
//         doLogin();
//     }
// });
// // ÇIKIŞ FONKSİYONU
// function doLogout() {
//     document.getElementById('login-screen').style.display = 'flex';
//     document.getElementById('main-app').style.display = 'none';
// }

// // SEKME DEĞİŞTİRME
// function switchTab(tabName) {
//     currentTab = tabName;
//     document.getElementById('customers-panel').style.display = tabName === 'customers' ? 'block' : 'none';
//     document.getElementById('calendar-panel').style.display = tabName === 'calendar' ? 'block' : 'none';
    
//     document.getElementById('tab-customers').classList.toggle('active', tabName === 'customers');
//     document.getElementById('tab-calendar').classList.toggle('active', tabName === 'calendar');
// }

// // MODAL KONTROLLERİ
// function openAddModal() {
//     document.getElementById('add-modal').classList.add('open');
// }

// function closeAddModal() {
//     document.getElementById('add-modal').classList.remove('open');
// }

// function openEventModal() {
//     document.getElementById('event-modal').classList.add('open');
// }

// function closeEventModal() {
//     document.getElementById('event-modal').classList.remove('open');
// }

// // VERİ KAYDETME (TASLAK)
// function saveCustomer() {
//     const ad = document.getElementById('f-ad').value;
//     const soyad = document.getElementById('f-soyad').value;
//     const isAdi = document.getElementById('f-is').value;
//     const aciklama = document.getElementById('f-aciklama').value;
//     const tarih = document.getElementById('f-tarih').value;

//     if(!ad || !soyad) return alert("Lütfen ad ve soyad girin!");

//     const newCustomer = {
//         id: Date.now(), // Benzersiz bir kimlik
//         ad,
//         soyad,
//         isAdi,
//         aciklama,
//         tarih
//     };

//     // Listeye ekle
//     customers.push(newCustomer);

//     // LOCALSTORAGE'A KAYDET (Kritik Nokta)
//     localStorage.setItem('customers', JSON.stringify(customers));

//     // Ekranı güncelle ve modalı kapat
//     renderCustomers();
//     closeAddModal();
    
//     // Formu temizle
//     document.querySelectorAll('.modal input, .modal textarea').forEach(input => input.value = "");
// }

// function saveEvent() {
//     console.log("Etkinlik kaydedildi");
//     closeEventModal();
// }

// // Sayfa yüklendiğinde verileri getir
// let customers = JSON.parse(localStorage.getItem('customers')) || [];

// // Sayfa ilk açıldığında listeyi ekrana bas
// renderCustomers();

// function renderCustomers() {
//     const grid = document.getElementById('customers-grid');
//     grid.innerHTML = ""; // Önce içini temizle

//     if(customers.length === 0) {
//         grid.innerHTML = '<div class="empty-state">Henüz müşteri eklenmemiş.</div>';
//         return;
//     }

//     customers.forEach(c => {
//         const card = `
//             <div class="customer-card">
//                 <div class="card-top">
//                     <div class="avatar">${c.ad[0]}${c.soyad[0]}</div>
//                     <div>
//                         <div class="card-name">${c.ad} ${c.soyad}</div>
//                         <div class="card-business">${c.isAdi}</div>
//                     </div>
//                 </div>
//                 <hr class="card-divider">
//                 <p class="card-desc">${c.aciklama}</p>
//                 <div class="card-date">
//                     <span class="date-dot"></span>
//                     ${c.tarih}
//                 </div>
//             </div>
//         `;
//         grid.innerHTML += card;
//     });
// }
// // Verileri LocalStorage'dan çek veya boş dizi oluştur
// let events = JSON.parse(localStorage.getItem('events')) || [];
// let currentDate = new Date();

// // Takvimi Başlat
// renderCalendar();

// function renderCalendar() {
//     const grid = document.getElementById('cal-grid');
//     const monthLabel = document.getElementById('cal-month-label');
    
//     // Mevcut ay bilgileri
//     const year = currentDate.getFullYear();
//     const month = currentDate.getMonth();
    
//     const firstDayIndex = new Date(year, month, 1).getDay(); // Ayın ilk günü hangi gün? (0=Paz)
//     const lastDay = new Date(year, month + 1, 0).getDate(); // Ay kaç çekiyor?
    
//     // Başlığı güncelle (Örn: Mart 2026)
//     const monthNames = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
//     monthLabel.innerText = `${monthNames[month]} ${year}`;

//     // Grid'i temizle (Sadece gün etiketlerini bırak)
//     const labels = `<div class="cal-day-label">Pzt</div><div class="cal-day-label">Sal</div><div class="cal-day-label">Çar</div>
//                     <div class="cal-day-label">Per</div><div class="cal-day-label">Cum</div><div class="cal-day-label">Cmt</div><div class="cal-day-label">Paz</div>`;
//     grid.innerHTML = labels;

//     // Ayın ilk gününe kadar boşluk bırak (Pazartesi başlangıçlı ayar)
//     let startDay = firstDayIndex === 0 ? 6 : firstDayIndex - 1;
//     for (let x = 0; x < startDay; x++) {
//         grid.innerHTML += `<div class="cal-cell empty"></div>`;
//     }

//     // Günleri oluştur
//     for (let i = 1; i <= lastDay; i++) {
//         const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
        
//         // O güne ait etkinlikleri filtrele
//         const dayEvents = events.filter(e => e.date === dateStr);
//         let eventHtml = dayEvents.map(e => `<div class="cal-event">${e.title}</div>`).join('');

//         grid.innerHTML += `
//             <div class="cal-cell" onclick="openEventModal('${dateStr}')">
//                 <div class="cal-num">${i}</div>
//                 <div class="event-container">${eventHtml}</div>
//             </div>`;
//     }
// }

// // Yeni Etkinlik Kaydetme
// function saveEvent() {
//     const title = document.getElementById('ev-title').value;
//     const date = document.getElementById('ev-date').value;

//     if(!title || !date) return alert("Lütfen başlık ve tarih seçin!");

//     events.push({ title, date });
//     localStorage.setItem('events', JSON.stringify(events)); // Kaydet
    
//     renderCalendar();
//     closeEventModal();
//     document.getElementById('ev-title').value = "";
// }

// // Ay Değiştirme
// function changeMonth(step) {
//     currentDate.setMonth(currentDate.getMonth() + step);
//     renderCalendar();
// }
// function openEventModal(dateStr) {
//     document.getElementById('event-modal').classList.add('open');
//     if(dateStr) {
//         document.getElementById('ev-date').value = dateStr;
//     }
// }

// DURUM YÖNETİMİ
let currentTab = 'customers';

let editCustomerId = null; // Bu satır yoksa sistem kimi düzenlediğini bilemez.

// Sayfa yüklendiğinde verileri getir
let customers = JSON.parse(localStorage.getItem('customers')) || [];

// Verileri LocalStorage'dan çek veya boş dizi oluştur
let events = JSON.parse(localStorage.getItem('events')) || [];
let currentDate = new Date();

// Sayfa yüklenir yüklenmez çalışır
window.onload = function() {
    const session = localStorage.getItem('isLoggedIn');
    
    if (session === 'true') {
        showMainApp();
    } else {
        showLoginScreen();
    }
};

// GİRİŞ FONKSİYONU
function doLogin() {
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    
    if(user === 'admin' && pass === '1234') {
        // OTURUMU KAYDET
        localStorage.setItem('isLoggedIn', 'true');
        
        showMainApp();
    } else {
        document.getElementById('login-error').style.display = 'block';
    }
}

// ÇIKIŞ FONKSİYONU
function doLogout() {
    // OTURUMU SİL
    localStorage.removeItem('isLoggedIn');
    showLoginScreen();
}

// ÇIKIŞ FONKSİYONU (Tekrar Tanımlanmış - İçerik Korundu)
function doLogout() {
    document.getElementById('login-screen').style.display = 'flex';
    document.getElementById('main-app').style.display = 'none';
}

// Şifre alanında Enter tuşuna basıldığında giriş yapmayı sağla
document.getElementById("password").addEventListener("keypress", function(event) {
    // Eğer basılan tu "Enter" ise (Key Code 13)
    if (event.key === "Enter") {
        // Formun gönderilmesini (varsayılan işlemi) engelle
        event.preventDefault();
        // Giriş butonuna sahte bir tıklama yap veya direkt fonksiyonu çağır
        doLogin();
    }
});

function showMainApp() {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('main-app').style.display = 'flex';
}

function showLoginScreen() {
    document.getElementById('login-screen').style.display = 'flex';
    document.getElementById('main-app').style.display = 'none';
}

// SEKME DEĞİŞTİRME
function switchTab(tabName) {
    currentTab = tabName;
    document.getElementById('customers-panel').style.display = tabName === 'customers' ? 'block' : 'none';
    document.getElementById('calendar-panel').style.display = tabName === 'calendar' ? 'block' : 'none';
    
    document.getElementById('tab-customers').classList.toggle('active', tabName === 'customers');
    document.getElementById('tab-calendar').classList.toggle('active', tabName === 'calendar');
}

// MODAL KONTROLLERİ
function openAddModal() {
    document.getElementById('add-modal').classList.add('open');
}

function closeAddModal() {
    document.getElementById('add-modal').classList.remove('open');
}

function openEventModal(dateStr) {
    document.getElementById('event-modal').classList.add('open');
    if(dateStr) {
        document.getElementById('ev-date').value = dateStr;
    }
} 

function closeEventModal() {
    document.getElementById('event-modal').classList.remove('open');
}

// Sayfa ilk açıldığında listeyi ekrana bas
renderCustomers();

// VERİ KAYDETME (TASLAK)
function saveCustomer() {
    const ad = document.getElementById('f-ad').value;
    const soyad = document.getElementById('f-soyad').value;
    const isAdi = document.getElementById('f-is').value;
    const aciklama = document.getElementById('f-aciklama').value;
    const tarih = document.getElementById('f-tarih').value;

    if(!ad || !soyad) return alert("Lütfen ad ve soyad girin!");

    const newCustomer = {
        id: Date.now(), // Benzersiz bir kimlik
        ad,
        soyad,
        isAdi,
        aciklama,
        tarih
    };

    // Listeye ekle
    customers.push(newCustomer);

    // LOCALSTORAGE'A KAYDET (Kritik Nokta)
    localStorage.setItem('customers', JSON.stringify(customers));

    // Ekranı güncelle ve modalı kapat
    renderCustomers();
    closeAddModal();
    
    // Formu temizle
    document.querySelectorAll('.modal input, .modal textarea').forEach(input => input.value = "");
}

function renderCustomers() {
    const grid = document.getElementById('customers-grid');
    grid.innerHTML = ""; 

    if(customers.length === 0) {
        grid.innerHTML = '<div class="empty-state">Henüz müşteri eklenmemiş.</div>';
        return;
    }

    customers.forEach(c => {
        const card = `
            <div class="customer-card">
                <div class="card-top">
                    <div class="avatar">${c.ad[0]}${c.soyad[0]}</div>
                    <div>
                        <div class="card-name">${c.ad} ${c.soyad}</div>
                        <div class="card-business">${c.isAdi}</div>
                    </div>
                </div>
                <hr class="card-divider">
                <p class="card-desc">${c.aciklama}</p>
                <div class="card-date">
                    <span class="date-dot"></span>
                    ${c.tarih}
                </div>
                <div class="card-actions" style="margin-top: 10px; text-align: right;">
                    <button onclick="editCustomer(${c.id})" style="background: #f39c12; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer; font-size: 11px;">Düzenle</button>
                </div>
            </div>
        `;
        grid.innerHTML += card;
    });
} 

function editCustomer(id) {
    // Listede ilgili müşteriyi bul
    const customer = customers.find(c => c.id === id);
    if (!customer) return;

    // Düzenlenecek ID'yi hafızaya al
    editCustomerId = id;

    // Modal içindeki kutucukları doldur
    document.getElementById('f-ad').value = customer.ad;
    document.getElementById('f-soyad').value = customer.soyad;
    document.getElementById('f-is').value = customer.isAdi;
    document.getElementById('f-aciklama').value = customer.aciklama;
    document.getElementById('f-tarih').value = customer.tarih;

    // Başlığı değiştir ve modalı aç
    document.querySelector('#add-modal .modal-title').innerText = "Müşteriyi Düzenle";
    openAddModal();
}
// Takvimi Başlat
renderCalendar();

function renderCalendar() {
    const grid = document.getElementById('cal-grid');
    const monthLabel = document.getElementById('cal-month-label');
    
    // Mevcut ay bilgileri
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const firstDayIndex = new Date(year, month, 1).getDay(); // Ayın ilk günü hangi gün? (0=Paz)
    const lastDay = new Date(year, month + 1, 0).getDate(); // Ay kaç çekiyor?
    
    // Başlığı güncelle (Örn: Mart 2026)
    const monthNames = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
    monthLabel.innerText = `${monthNames[month]} ${year}`;

    // Grid'i temizle (Sadece gün etiketlerini bırak)
    const labels = `<div class="cal-day-label">Pzt</div><div class="cal-day-label">Sal</div><div class="cal-day-label">Çar</div>
                    <div class="cal-day-label">Per</div><div class="cal-day-label">Cum</div><div class="cal-day-label">Cmt</div><div class="cal-day-label">Paz</div>`;
    grid.innerHTML = labels;

    // Ayın ilk gününe kadar boşluk bırak (Pazartesi başlangıçlı ayar)
    let startDay = firstDayIndex === 0 ? 6 : firstDayIndex - 1;
    for (let x = 0; x < startDay; x++) {
        grid.innerHTML += `<div class="cal-cell empty"></div>`;
    }

    // Günleri oluştur
    for (let i = 1; i <= lastDay; i++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
        
        // O güne ait etkinlikleri filtrele
        const dayEvents = events.filter(e => e.date === dateStr);
        let eventHtml = dayEvents.map(e => `<div class="cal-event">${e.title}</div>`).join('');

        grid.innerHTML += `
            <div class="cal-cell" onclick="openEventModal('${dateStr}')">
                <div class="cal-num">${i}</div>
                <div class="event-container">${eventHtml}</div>
            </div>`;
    }
}

// Yeni Etkinlik Kaydetme
function saveEvent() {
    const title = document.getElementById('ev-title').value;
    const date = document.getElementById('ev-date').value;

    if(!title || !date) return alert("Lütfen başlık ve tarih seçin!");

    events.push({ title, date });
    localStorage.setItem('events', JSON.stringify(events)); // Kaydet
    
    renderCalendar();
    closeEventModal();
    document.getElementById('ev-title').value = "";
}

// Ay Değiştirme
function changeMonth(step) {
    currentDate.setMonth(currentDate.getMonth() + step);
    renderCalendar();
}