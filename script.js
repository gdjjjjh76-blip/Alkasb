// ===========================
// AI Kasb Tanlash Platformasi - JavaScript
// ===========================

// AI Test Questions
const testQuestions = [
    {
        id: 1,
        title: "1-Savol: O'zining qiziqishingiz nima?",
        question: "Quyidagi sohalarda qaysi biriga en ko'p qiziqasiz?",
        options: [
            { text: "Texnologiya va informatika", value: 3 },
            { text: "Sanatkuch (art va kreativlik)", value: 2 },
            { text: "Biznes va boshqaruv", value: 3 },
            { text: "Tibbiyot va sog'liqlik", value: 2 }
        ]
    },
    {
        id: 2,
        title: "2-Savol: Ishingizda nima muhim?",
        question: "Siz uchun eng muhim faktor nima?",
        options: [
            { text: "Yuqori oylik daromad", value: 3 },
            { text: "Ijodiy ishlar", value: 2 },
            { text: "Jami'yatga foydali bo'lish", value: 3 },
            { text: "Ishni sevish", value: 2 }
        ]
    },
    {
        id: 3,
        title: "3-Savol: Ish muhiti qanday bo'lishi kerak?",
        question: "Siz qaysi muhitda ishlashni xohlaysiz?",
        options: [
            { text: "Ofis muhiti", value: 2 },
            { text: "Biz halda ishlash", value: 3 },
            { text: "Ko'p odamlar bilan", value: 2 },
            { text: "Yolg'iz yoki kichik jamoada", value: 3 }
        ]
    },
    {
        id: 4,
        title: "4-Savol: Qanday skill-lar ega sizlikasiz?",
        question: "Sizda qaysi ko'nikmalar yaxshi rivojlangan?",
        options: [
            { text: "Analiz va matematik", value: 3 },
            { text: "Muloqot va taqdimot", value: 2 },
            { text: "Kompyuter va texnika", value: 3 },
            { text: "Xalq bilan ishlash", value: 2 }
        ]
    },
    {
        id: 5,
        title: "5-Savol: Kelajakda nima bo'lishni xohlaysiz?",
        question: "Sizning kelajak rejangiz nima?",
        options: [
            { text: "Manager/Rahbar bo'lish", value: 2 },
            { text: "Mutaxassis bo'lish", value: 3 },
            { text: "O'z biznesni tashkil etish", value: 3 },
            { text: "Xalqaro darajada ishlab chiqish", value: 2 }
        ]
    },
    {
        id: 6,
        title: "6-Savol: Ishchi bo'lishni xohlaysizmi?",
        question: "Siz qaysi tur kompaniyada ishlashni xohlaysiz?",
        options: [
            { text: "Kichik startup", value: 3 },
            { text: "Korxona yoki korporatsiya", value: 2 },
            { text: "Xukumat/Davlat idorasi", value: 2 },
            { text: "Mustaqil (freelancer)", value: 3 }
        ]
    },
    {
        id: 7,
        title: "7-Savol: Qanday kasbni tanlab o'ylaysiz?",
        question: "Quyidagilardan qaysi biriga en ko'p ega'siz?",
        options: [
            { text: "Analitik fikrlash", value: 3 },
            { text: "Ijodiy fikirlash", value: 2 },
            { text: "Liderlik salohiyati", value: 3 },
            { text: "Muloqot ko'nikmalari", value: 2 }
        ]
    },
    {
        id: 8,
        title: "8-Savol: Tahsil sifati muhimmi?",
        question: "Siz qanday ta'lim olishni xohlaysiz?",
        options: [
            { text: "Oliy ta'lim (Universitet)", value: 2 },
            { text: "Professional ta'lim", value: 3 },
            { text: "O'z-o'zini ta'lim olish (Online)", value: 3 },
            { text: "Amaliy tajriba", value: 2 }
        ]
    },
    {
        id: 9,
        title: "9-Savol: Risikani o'z ustiga olasizmi?",
        question: "Siz risikani o'z ustiga olishga tayyor musiz?",
        options: [
            { text: "Barcha risikani qabul qilaman", value: 3 },
            { text: "Minimal riskni istayaman", value: 2 },
            { text: "O'rtacha risikni qabul qilaman", value: 3 },
            { text: "Hech qanday risika yo'q bo'lsin", value: 2 }
        ]
    },
    {
        id: 10,
        title: "10-Savol: Ayni vaqtda nima muhim?",
        question: "Siz uchun eng muhim narsasi nima?",
        options: [
            { text: "Yuqori oylik daromad", value: 3 },
            { text: "Ish-hayat balansi", value: 2 },
            { text: "Kasbiy rivojlanish", value: 3 },
            { text: "Jami'yatga ta'sir", value: 2 }
        ]
    }
];

// Career Data
const careersData = [
    {
        rank: 1,
        name: "Software Developer",
        salary: "$60,000 - $150,000",
        description: "Kompyuter dastur va ilovalarni takomillashtiradigan mutaxassis.",
        courses: ["Web Development", "Python Programming", "Full Stack Development"]
    },
    {
        rank: 2,
        name: "Data Scientist",
        salary: "$65,000 - $180,000",
        description: "Katta ma'lumotlar tahlili va mashinali o'rganish bo'yicha mutaxassis.",
        courses: ["Data Science Bootcamp", "Machine Learning", "Big Data Analytics"]
    },
    {
        rank: 3,
        name: "Product Manager",
        salary: "$70,000 - $160,000",
        description: "Mahsulot takomillashtirilishiga rahbarlik qiladigan professional.",
        courses: ["Product Management", "Business Strategy", "Leadership"]
    },
    {
        rank: 4,
        name: "UX/UI Designer",
        salary: "$55,000 - $130,000",
        description: "Vebsayt va ilovolalarning dizayn va foydalanuvchi tajribasini yaratuvchi.",
        courses: ["UX Design Principles", "Figma Mastery", "Web Design"]
    },
    {
        rank: 5,
        name: "Digital Marketing Specialist",
        salary: "$45,000 - $120,000",
        description: "Raqamli media orqali brendni rivojlantiradigan mutaxassis.",
        courses: ["Digital Marketing", "SEO Optimization", "Social Media Marketing"]
    }
];

// State Management
let currentStep = 0;
let testAnswers = [];
let pageTransitionActive = false;

// Initialize Page
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = getCurrentPage();
    
    if (currentPage === 'test.html' || document.querySelector('.test-section')) {
        initializeTest();
    } else if (currentPage === 'results.html' || document.querySelector('.results-section')) {
        displayResults();
    } else if (currentPage === 'contact.html' || document.querySelector('.contact-form')) {
        initializeContact();
    }
    
    updateNavigation();
});

// Get Current Page
function getCurrentPage() {
    const path = window.location.pathname;
    return path.substring(path.lastIndexOf('/') + 1) || 'index.html';
}

// Update Navigation Links
function updateNavigation() {
    const currentPage = getCurrentPage();
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

// ===== TEST PAGE FUNCTIONALITY =====
function initializeTest() {
    const savedAnswers = localStorage.getItem('testAnswers');
    if (savedAnswers) {
        testAnswers = JSON.parse(savedAnswers);
        currentStep = testAnswers.length;
    }
    
    if (currentStep < testQuestions.length) {
        displayQuestion();
    }
}

function displayQuestion() {
    const question = testQuestions[currentStep];
    
    updateProgress();
    
    document.getElementById('questionTitle').textContent = question.title;
    document.getElementById('questionText').textContent = question.question;
    
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option) => {
        const button = document.createElement('button');
        button.className = 'option-button';
        button.textContent = option.text;
        button.dataset.value = option.value;
        
        if (testAnswers[currentStep] && testAnswers[currentStep].value === option.value) {
            button.classList.add('selected');
        }
        
        button.addEventListener('click', () => selectOption(button, option.value));
        optionsContainer.appendChild(button);
    });
    
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (currentStep === 0) {
        prevBtn.style.display = 'none';
    } else {
        prevBtn.style.display = 'block';
        prevBtn.onclick = () => previousQuestion();
    }
    
    if (testAnswers[currentStep]) {
        nextBtn.disabled = false;
    } else {
        nextBtn.disabled = true;
    }
    
    if (currentStep === testQuestions.length - 1) {
        nextBtn.textContent = 'Testni Tugatish';
    } else {
        nextBtn.textContent = 'Keyingi';
    }
    
    nextBtn.onclick = () => nextQuestion();
}

function selectOption(button, value) {
    document.querySelectorAll('.option-button').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    button.classList.add('selected');
    
    testAnswers[currentStep] = {
        questionId: testQuestions[currentStep].id,
        value: value
    };
    
    localStorage.setItem('testAnswers', JSON.stringify(testAnswers));
    document.getElementById('nextBtn').disabled = false;
}

function updateProgress() {
    const progress = ((currentStep + 1) / testQuestions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('stepText').textContent = `Savol ${currentStep + 1} / ${testQuestions.length}`;
}

function nextQuestion() {
    if (currentStep < testQuestions.length - 1) {
        currentStep++;
        displayQuestion();
    } else {
        completeTest();
    }
}

function previousQuestion() {
    if (currentStep > 0) {
        currentStep--;
        displayQuestion();
    }
}

function completeTest() {
    localStorage.removeItem('testAnswers');
    localStorage.setItem('testResults', JSON.stringify(testAnswers));
    transitionToPage('results.html');
}

// ===== RESULTS PAGE FUNCTIONALITY =====
function displayResults() {
    const resultsJson = localStorage.getItem('testResults');
    
    if (!resultsJson) {
        window.location.href = 'test.html';
        return;
    }
    
    const results = JSON.parse(resultsJson);
    
    const careerScores = careersData.map(career => {
        let score = 0;
        results.forEach(answer => {
            score += answer.value;
        });
        
        const randomBonus = Math.floor(Math.random() * 10) - 5;
        return {
            ...career,
            score: score + randomBonus
        };
    });
    
    careerScores.sort((a, b) => b.score - a.score);
    
    const careersContainer = document.getElementById('careersContainer');
    careersContainer.innerHTML = '';
    
    careerScores.forEach((career, index) => {
        const careerCard = document.createElement('div');
        careerCard.className = 'career-card fade-in-up';
        careerCard.style.animationDelay = (index * 0.1) + 's';
        
        let coursesHtml = career.courses.map(course => `<li>${course}</li>`).join('');
        
        careerCard.innerHTML = `
            <div class="career-rank">${career.rank}</div>
            <h3>${career.name}</h3>
            <div class="career-stat">
                <strong>Oylik daromad:</strong> ${career.salary}
            </div>
            <div class="career-stat">
                <strong>Mos darajasi:</strong> ${(80 + (careerScores.indexOf(career) * -5))}%
            </div>
            <p class="career-description">${career.description}</p>
            <div class="career-stat">
                <strong>Tavsiya etiladigan kurslar:</strong>
                <ul style="list-style: none; padding-left: 0; margin-top: 0.5rem; color: var(--text-secondary);">
                    ${coursesHtml}
                </ul>
            </div>
        `;
        
        careersContainer.appendChild(careerCard);
    });
    
    localStorage.setItem('careerResults', JSON.stringify(careerScores));
}

// ===== CONTACT PAGE FUNCTIONALITY =====
function initializeContact() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            submitContactForm();
        });
    }
}

function submitContactForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    if (!name || !email || !subject || !message) {
        alert('Barcha maydonlarni to\'ldiring!');
        return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Email manzilini to\'g\'ri kiriting!');
        return;
    }
    
    const contactData = {
        name,
        email,
        subject,
        message,
        timestamp: new Date().toISOString()
    };
    
    let savedContacts = localStorage.getItem('contacts');
    savedContacts = savedContacts ? JSON.parse(savedContacts) : [];
    savedContacts.push(contactData);
    localStorage.setItem('contacts', JSON.stringify(savedContacts));
    
    document.getElementById('contactForm').style.display = 'none';
    document.getElementById('successMessage').style.display = 'flex';
}

// ===== PAGE TRANSITIONS =====
function transitionToPage(url) {
    if (pageTransitionActive) return;
    pageTransitionActive = true;
    
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease-out';
    
    setTimeout(() => {
        window.location.href = url;
    }, 300);
}

// Smooth scroll behavior
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && e.target.href && !e.target.href.includes('#')) {
        const href = e.target.getAttribute('href');
        if (href.endsWith('.html')) {
            e.preventDefault();
            transitionToPage(href);
        }
    }
});

// Add fade-in animation to page load
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    document.body.style.transition = 'opacity 0.5s ease-in';
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in-up').forEach(el => {
    observer.observe(el);
});