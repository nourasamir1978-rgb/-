// مصفوفة الدروس: هنا تضيف دروسك الجديدة
const posts = [
    {
        title: "أنواع الخبر (لغة عربية)",
        description: "شرح مبسط جداً لأنواع الخبر الثلاثة مع أمثلة مجابة.",
        category: "لغة عربية",
        image: " images/Predicate.jpg.jpg", // انواع الخبر 
        pdf: "files/Predicate.pdf.pdf"           // اسم الملف في مجلد files
    },
    {
        title: "درس النسبة (رياضيات)",
        description: "تعلم النسبة في 5 دقائق مع أهم التمارين المتوقعة.",
        category: "رياضيات",
        image: "images/Ratio.jpg.jpg",
        pdf: "files/Ratio.pdf.pdf"
    },
    {
        title: "الجهاز الهضمي (علوم)",
        description: "رحلة ممتعة داخل جسم الإنسان لشرح عملية الهضم.",
        category: "علوم",
        image: "images/digestive-system.jpg.jfif",
        pdf: "files/Digestive system.pdf.pdf"
    }
];

// وظيفة عرض الدروس على الصفحة
function displayPosts(filter = 'الكل') {
    const container = document.getElementById('blog-container');
    container.innerHTML = ''; // تنظيف المحتوى

    posts.forEach(post => {
        if (filter === 'الكل' || post.category === filter) {
            container.innerHTML += `
                <div class="post">
                    <img src="${post.image}" alt="${post.title}">
                    <div class="post-content">
                        <span class="category-tag">${post.category}</span>
                        <h3>${post.title}</h3>
                        <p>${post.description}</p>
                        <a href="${post.pdf}" class="btn-pdf" target="_blank">تحميل ملخص الـ PDF</a>
                    </div>
                </div>
            `;
        }
    });
}

// وظيفة الفلترة (التصفية حسب المادة)
function filterPosts(cat) {
    displayPosts(cat);
}

// تشغيل الموقع لأول مرة
displayPosts();
[]