// İlkin nümunə elanlar (LocalStorage boş olduqda görünəcək)
const initialItems = [
    {
        id: 1,
        postCategory: "offer",
        dealType: "Pulsuz verilir",
        title: "Dünya Ədəbiyyatı Seçmələri (5 kitab)",
        category: "Kitab",
        description: "Oxuyub bitirdiyim klassik əsərlərdir. Vəziyyəti əladır, oxumaq istəyən tələbələrə pulsuz verirəm.",
        location: "Mərkəz, Park yaxınlığı",
        author: "Aysel M.",
        isAnonymous: false,
        contact: "Telegram: @aysel_kitab"
    },
    {
        id: 2,
        postCategory: "offer",
        dealType: "Dəyişdirilir",
        title: "Qantel dəsti (2 ədəd 5 kq)",
        category: "İdman",
        description: "Evdə idman üçün istifadə olunub. Şahmat taxtası və ya stolüstü oyunla dəyişdirə bilərəm.",
        location: "Yeni Yaşayış Massivi",
        author: "Anonim İstifadəçi",
        isAnonymous: true,
        contact: "Tel: 050-000-00-00"
    },
    {
        id: 3,
        postCategory: "request",
        dealType: "Ehtiyac var",
        title: "Uşaq velosipedi (6-8 yaş)",
        category: "İdman",
        description: "Övladım üçün öyrənmə məqsədli işlənmiş velosiped axtarıram. Əvəzində uşaq kitabları və ya oyuncaqlar verə bilərəm.",
        location: "Gənclər küçəsi",
        author: "Anonim İstifadəçi",
        isAnonymous: true,
        contact: "WhatsApp: 055-111-22-33"
    },
    {
        id: 4,
        postCategory: "offer",
        dealType: "Pulsuz verilir",
        title: "Köhnə Noutbuk Çantası (15.6 düym)",
        category: "Texnika",
        description: "Zəncirbəndi işləkdir, heç bir cırığı yoxdur. Ehtiyacı olan birinə hədiyyə edilir.",
        location: "Stansiya ərazisi",
        author: "Rəşad K.",
        isAnonymous: false,
        contact: "Tel: 070-222-33-44"
    }
];

// Məlumatları yaddaşdan götür və ya ilkin datanı yüklə
let items = JSON.parse(localStorage.getItem('cityShareItems')) || initialItems;
let currentTab = 'offers'; // 'offers' və ya 'requests'

// DOM Elementləri
const itemsGrid = document.getElementById('itemsGrid');
const itemCount = document.getElementById('itemCount');
const sectionTitle = document.getElementById('sectionTitle');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const typeFilter = document.getElementById('typeFilter');
const tabBtns = document.querySelectorAll('.tab-btn');

// Modal Elementləri
const itemModal = document.getElementById('itemModal');
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const itemForm = document.getElementById('itemForm');
const isAnonymousCheckbox = document.getElementById('isAnonymous');
const authorNameGroup = document.getElementById('authorNameGroup');
const postCategoryRadios = document.querySelectorAll('input[name="postCategory"]');
const offerTypeGroup = document.getElementById('offerTypeGroup');

// Əlaqə Modalı
const contactModal = document.getElementById('contactModal');
const closeContactBtn = document.getElementById('closeContactBtn');
const contactDetails = document.getElementById('contactDetails');

// Kartları Ekrana Çıxarmaq
function renderItems() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedType = typeFilter.value;

    const filteredItems = items.filter(item => {
        // Tab filtrasiyası
        const matchesTab = currentTab === 'offers' 
            ? item.postCategory === 'offer' 
            : item.postCategory === 'request';

        // Axtarış sözü filtrasiyası
        const matchesSearch = item.title.toLowerCase().includes(searchText) || 
                              item.description.toLowerCase().includes(searchText) ||
                              item.location.toLowerCase().includes(searchText);

        // Kateqoriya filtrasiyası
        const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;

        // Növ filtrasiyası
        const matchesType = selectedType === 'all' || item.dealType === selectedType;

        return matchesTab && matchesSearch && matchesCategory && matchesType;
    });

    itemsGrid.innerHTML = '';
    itemCount.textContent = `${filteredItems.length} elan`;

    if (filteredItems.length === 0) {
        itemsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #6b7280; padding: 40px;">Bu meyarlara uyğun elan tapılmadı.</p>`;
        return;
    }

    filteredItems.forEach(item => {
        let badgeClass = 'badge-free';
        let cardClass = '';

        if (item.dealType === 'Dəyişdirilir') {
            badgeClass = 'badge-exchange';
            cardClass = 'type-exchange';
        } else if (item.dealType === 'Ehtiyac var') {
            badgeClass = 'badge-request';
            cardClass = 'type-request';
        }

        const displayAuthor = item.isAnonymous ? 'Anonim İstifadəçi 🕵️' : item.author;

        const card = document.createElement('div');
        card.className = `card ${cardClass}`;
        card.innerHTML = `
            <div>
                <div class="card-badges">
                    <span class="badge ${badgeClass}">${item.dealType}</span>
                    <span class="badge badge-cat">${item.category}</span>
                </div>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
            </div>
            <div>
                <div class="card-meta">
                    <span><i class="fa-solid fa-location-dot"></i> ${item.location}</span>
                    <span><i class="fa-solid fa-user"></i> ${displayAuthor}</span>
                </div>
                <button class="btn-contact" onclick="showContact(${item.id})">
                    <i class="fa-solid fa-paper-plane"></i> Əlaqə saxla
                </button>
            </div>
        `;
        itemsGrid.appendChild(card);
    });
}

// Əlaqə məlumatını göstərmək
window.showContact = function(id) {
    const item = items.find(i => i.id === id);
    if (!item) return;

    const author = item.isAnonymous ? 'Anonim İstifadəçi' : item.author;
    contactDetails.innerHTML = `
        <p><strong>Əşya:</strong> ${item.title}</p>
        <p><strong>Paylaşan:</strong> ${author}</p>
        <p><strong>Ərazi:</strong> ${item.location}</p>
        <p style="background: #d1fae5; padding: 10px; border-radius: 8px; color: #065f46; margin-top: 10px;">
            <strong>Əlaqə:</strong> ${item.contact}
        </p>
    `;
    contactModal.classList.add('active');
};

// Tab dəyişimi (Təkliflər / Ehtiyac Siyahısı)
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentTab = btn.dataset.tab;
        
        sectionTitle.textContent = currentTab === 'offers' 
            ? 'Paylaşılan və Dəyişdirilən Əşyalar' 
            : 'Şəhər Sakinlərinin Ehtiyac Siyahısı';
        
        renderItems();
    });
});

// Axtarış və Filtr dinləyiciləri
searchInput.addEventListener('input', renderItems);
categoryFilter.addEventListener('change', renderItems);
typeFilter.addEventListener('change', renderItems);

// Modal Aç/Bağla
openModalBtn.addEventListener('click', () => itemModal.classList.add('active'));
closeModalBtn.addEventListener('click', () => itemModal.classList.remove('active'));
closeContactBtn.addEventListener('click', () => contactModal.classList.remove('active'));

// Anonim seçimi edildikdə ad xanasını gizlət
isAnonymousCheckbox.addEventListener('change', (e) => {
    authorNameGroup.style.display = e.target.checked ? 'none' : 'block';
});

// Elan növü seçildikdə (Paylaşıram vs Ehtiyacım var)
postCategoryRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        offerTypeGroup.style.display = e.target.value === 'offer' ? 'block' : 'none';
    });
});

// Yeni Elan Yaratmaq
itemForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const postCategory = document.querySelector('input[name="postCategory"]:checked').value;
    const isAnonymous = isAnonymousCheckbox.checked;
    const authorInput = document.getElementById('authorName').value.trim();

    if (!isAnonymous && !authorInput) {
        alert('Zəhmət olmasa adınızı daxil edin və ya "Anonim olaraq paylaş" seçimini işarələyin.');
        return;
    }

    const newItem = {
        id: Date.now(),
        postCategory: postCategory,
        dealType: postCategory === 'offer' ? document.getElementById('dealType').value : 'Ehtiyac var',
        title: document.getElementById('title').value.trim(),
        category: document.getElementById('category').value,
        description: document.getElementById('description').value.trim(),
        location: document.getElementById('location').value.trim(),
        contact: document.getElementById('contact').value.trim(),
        isAnonymous: isAnonymous,
        author: isAnonymous ? 'Anonim İstifadəçi' : authorInput
    };

    items.unshift(newItem);
    localStorage.setItem('cityShareItems', JSON.stringify(items));

    // Müvafiq tab-a keçid et
    currentTab = postCategory === 'offer' ? 'offers' : 'requests';
    tabBtns.forEach(b => {
        b.classList.toggle('active', b.dataset.tab === currentTab);
    });

    itemForm.reset();
    authorNameGroup.style.display = 'block';
    offerTypeGroup.style.display = 'block';
    itemModal.classList.remove('active');
    renderItems();
});

// Səhifə yüklənəndə elanları göstər
renderItems();