# AI Kasb Tanlash Platformasi

Zamonaviy, professional va responsive web-platforma, foydalanuvchilarga 5 daqiqada mos kasbni topishga yordam beradigan.

## 📋 Loyiha Tuzilishi

```
ai-kasb-tanlash/
├── index.html          # Bosh sahifa (Landing Page)
├── test.html          # AI Test sahifasi
├── results.html       # Natijalar sahifasi
├── about.html         # Loyiha haqida
├── contact.html       # Kontakt forma
├── style.css          # Barcha CSS uslublari
├── script.js          # Asosiy JavaScript mantiqy
└── README.md          # Bu fayl
```

## 🎯 Asosiy Xususiyatlar

### 1. **Bosh Sahifa (index.html)**
- Zamonaviy hero section
- Platformaning xususiyatlari (4 ta feature card)
- Call-to-Action tugmasi
- Responsive navbar

### 2. **AI Test Sahifasi (test.html)**
- 10 ta savoldan iborat test
- Progress bar (visual ko'rsatgich)
- Step indicator (1/10, 2/10, va h.k.)
- Orqaga/Keyingi tugmasi
- LocalStorage orqali javob saqlash
- Previous answers resume qilish

### 3. **Natijalar Sahifasi (results.html)**
- Top 5 tavsiya etiladigan kasb
- Har bir kasb uchun:
  - Oylik daromad diapazoni
  - Mos darajasi (%)
  - Kasb tavsifi
  - Tavsiya etiladigan kurslar
- Animated card display

### 4. **Haqida Sahifasi (about.html)**
- Loyiha missiyasi
- Jamoa ma'lumotlari
- Xususiyatlar ro'yxati
- Professional layout

### 5. **Kontakt Sahifasi (contact.html)**
- Form validation
- Email verification
- Success animation
- LocalStorage orqali xabar saqlash

## 🎨 Design & UX Features

### Color Palette (Dark Modern)
```
Primary: #667eea (Indigo)
Secondary: #764ba2 (Purple)
Accent: #f093fb (Pink)
Dark Background: #0f0f23
Card Background: #1a1a35
Text Primary: #ffffff
Text Secondary: #b0b0d0
```

### Animations
- **Fade In/Out** - Sahifa transitsiyalari
- **Fade In Up** - Feature cards animatsiyasi
- **Smooth Scroll** - Silliq sahifa o'tish
- **Hover Effects** - Button va card hover animatsiyalari
- **Progress Animation** - Progress bar animatsiyasi
- **Intersection Observer** - Scroll orqali lazy loading

### Responsive Design
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (480px - 767px)
- Small Devices (< 480px)

## 🚀 JavaScript Functionality

### State Management
- `currentStep` - Joriy test savoli
- `testAnswers` - Foydalanuvchi javoblari
- `pageTransitionActive` - Transitsiya kontroli

### Key Functions

#### Test Functionality
- `initializeTest()` - Test sahifasini boshlash
- `displayQuestion()` - Savol ko'rsatish
- `selectOption()` - Javob tanlab olish
- `nextQuestion()` - Keyingi savol
- `previousQuestion()` - Orqaga qaytish
- `completeTest()` - Test tugini tugalash

#### Results Functionality
- `displayResults()` - Natijalar ko'rsatish
- Career scoring algoritmi
- Random bonus (realism uchun)

#### Contact Functionality
- `submitContactForm()` - Form yuborish
- Email validation (regex)
- Form validation
- Success message animation

#### Navigation & Transitions
- `transitionToPage()` - Silliq sahifa transitsiyasi
- `updateNavigation()` - Active nav link update
- Fade in/out animations

## 💾 LocalStorage Integration

### Data Stored
```javascript
// Test answers
testAnswers: [
    { questionId: 1, value: 3 },
    { questionId: 2, value: 2 },
    ...
]

// Test results
testResults: [...]

// Career results
careerResults: [...]

// Contact messages
contacts: [...]
```

## 📊 AI Algorithm

Test netijalariga asoslanib:
1. Har bir kasbga score beriladi
2. Random bonus qo'shiladi (realism)
3. Kasblar score bo'yicha sortlanadi
4. Top 5 kasb ko'rsatiladi
5. Mos darajasi va tavsiya etiladigan kurslar chiqariladi

## 🎓 Test Questions (10)

1. Qiziqishlar sohasi
2. Ish muhitida muhimlik
3. Ishlash muhiti
4. Ko'nikmalar
5. Kelajak rejasi
6. Kompaniya turi
7. Fikrlash usuli
8. Ta'lim turi
9. Risk tolerance
10. Enga muhim narsasi

## 🔧 Technical Stack

- **HTML5** - Semantic markup
- **CSS3** - Grid, Flexbox, Animations, Gradients
- **Vanilla JavaScript** - No frameworks
- **LocalStorage API** - Data persistence
- **Intersection Observer API** - Lazy loading animations

## 📱 Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## ⚡ Performance Optimizations

- Minimal external dependencies
- CSS animations (GPU accelerated)
- Lazy loading (Intersection Observer)
- Efficient DOM manipulation
- Local data storage

## 🚀 Getting Started

1. Fayllarni web serverda joylashtiring
2. `index.html`ni brauzariga kiriting
3. Test sahifasiga o'ting
4. 10 ta savolga javob bering
5. Natijalarni ko'ring

## 📈 Kelajak Takomillashtirish

- Backend integration
- User accounts va profile
- Advanced AI algorithm
- Course recommendations API
- Payment integration
- Mobile app version

## 📞 Support & Contact

Savollar uchun contact.html sahifasidan xabar yuboring.

---

**Created:** 2025  
**Version:** 1.0  
**License:** MIT  
**Language:** Uzbek (O'zbek)
