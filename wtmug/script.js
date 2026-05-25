// 1. Örnek Veri Listesi (Kurslar)
const courses = [
    { id: 1, title: "Sıfırdan İleri Seviye Bootstrap 5", category: "Yazılım", level: "Başlangıç", img: "https://picsum.photos/id/1/300/180", instructor: "Ahmet Yılmaz" },
    { id: 2, title: "Modern Arayüz Tasarımı (UI/UX)", category: "Tasarım", level: "İleri Seviye", img: "https://picsum.photos/id/2/300/180", instructor: "Elif Demir" },
    { id: 3, title: "JavaScript ES6+ ve Senkron Programlama", category: "Yazılım", level: "İleri Seviye", img: "https://picsum.photos/id/3/300/180", instructor: "Caner Kaya" },
    { id: 4, title: "Sosyal Medya ve Dijital Pazarlama", category: "Pazarlama", level: "Başlangıç", img: "https://picsum.photos/id/4/300/180", instructor: "Merve Avcı" },
    { id: 5, title: "Figma ile Mobil Uygulama Tasarımı", category: "Tasarım", level: "Başlangıç", img: "https://picsum.photos/id/5/300/180", instructor: "Elif Demir" },
    { id: 6, title: "Node.js ile Backend Geliştirme", category: "Yazılım", level: "İleri Seviye", img: "https://picsum.photos/id/6/300/180", instructor: "Ahmet Yılmaz" }
];

// 2. DOM Elemanlarını Seçme
const courseContainer = document.getElementById('courseContainer');
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');
const filterForm = document.getElementById('filterForm');
const resetBtn = document.getElementById('resetBtn');

// 3. Kursları Ekrana Basma Fonksiyonu (Card ve Badge Kullanımı)
function displayCourses(filteredCourses) {
    courseContainer.innerHTML = ""; // Önce konteyneri temizle

    if (filteredCourses.length === 0) {
        courseContainer.innerHTML = `
            <div class="col-12 text-center py-5">
                <p class="text-muted fs-5">Kriterlere uygun kurs bulunamadı.</p>
            </div>`;
        return;
    }

    filteredCourses.forEach(course => {
        // Dinamik Bootstrap Card oluşturma
        const cardHtml = `
            <div class="col">
                <div class="card h-100 shadow-sm course-card">
                    <img src="${course.img}" class="card-img-top" alt="${course.title}">
                    <div class="card-body d-flex flex-column">
                        <div class="mb-2">
                            <span class="badge bg-success">${course.category}</span>
                            <span class="badge bg-secondary">${course.level}</span>
                        </div>
                        <h5 class="card-title fw-bold text-dark fs-6">${course.title}</h5>
                        <p class="card-text text-muted small mt-auto">Eğitmen: ${course.instructor}</p>
                        <button class="btn btn-dark btn-sm w-100 mt-2">Kursa Katıl</button>
                    </div>
                </div>
            </div>
        `;
        courseContainer.innerHTML += cardHtml;
    });
}

// 4. Filtreleme Mantığı (JavaScript core işlevi)
function filterCourses() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categorySelect.value;
    
    // Seçili radio buton değerini yakalama
    const selectedRadio = document.querySelector('input[name="levelRadio"]:checked');
    const selectedLevel = selectedRadio ? selectedRadio.value : 'all';

    const result = courses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchText);
        const matchesCategory = (selectedCategory === "all") || (course.category === selectedCategory);
        const matchesLevel = (selectedLevel === "all") || (course.level === selectedLevel);

        return matchesSearch && matchesCategory && matchesLevel;
    });

    displayCourses(result);
}

// 5. Olay Dinleyicileri (Event Listeners)
searchInput.addEventListener('input', filterCourses);
categorySelect.addEventListener('change', filterCourses);

// Dinamik radio button takibi için formun kendisine event atama
filterForm.addEventListener('change', (e) => {
    if (e.target.name === 'levelRadio') {
        filterCourses();
    }
});

// Filtreleri Sıfırlama Butonu
resetBtn.addEventListener('click', () => {
    filterForm.reset();
    displayCourses(courses); // Orijinal listeyi geri yükle
});

// Sayfa ilk yüklendiğinde tüm kursları göster
document.addEventListener("DOMContentLoaded", () => {
    displayCourses(courses);
});