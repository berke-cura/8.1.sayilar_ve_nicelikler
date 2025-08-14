// Matematik Keşif Oyunu - Ana JavaScript Dosyası

class MathGameEngine {
    constructor() {
        // Oyun durumu
        this.currentLevel = 1;
        this.currentTask = 0;
        this.score = 0;
        this.startTime = null;
        this.levelStartTime = null;
        this.difficultyLevel = 1; // 1: kolay, 2: orta, 3: zor
        this.consecutiveCorrect = 0;
        this.consecutiveIncorrect = 0;
        this.hintsUsed = 0;
        
        // Süreç kayıtları
        this.gameData = {
            levels: [],
            totalTime: 0,
            totalScore: 0,
            badges: [],
            skillAssessment: {}
        };
        
        // Mevcut görev verisi
        this.currentTaskData = null;
        this.userAnswer = null;
        
        // DOM elementleri
        this.initializeDOM();
        
        // Görev veritabanı
        this.tasks = this.initializeTasks();
        
        // Event listeners
        this.setupEventListeners();
        
        // Oyunu başlat
        this.showIntroScreen();
    }
    
    initializeDOM() {
        // Ekranlar
        this.introScreen = document.getElementById('introScreen');
        this.gameScreen = document.getElementById('gameScreen');
        this.levelCompleteScreen = document.getElementById('levelCompleteScreen');
        this.finalScreen = document.getElementById('finalScreen');
        
        // Oyun elementleri
        this.progressFill = document.getElementById('progressFill');
        this.progressText = document.getElementById('progressText');
        this.totalScore = document.getElementById('totalScore');
        this.timer = document.getElementById('timer');
        this.levelTitle = document.getElementById('levelTitle');
        this.taskCounter = document.getElementById('taskCounter');
        this.difficultyLevelEl = document.getElementById('difficultyLevel');
        this.taskTitle = document.getElementById('taskTitle');
        this.taskPrompt = document.getElementById('taskPrompt');
        this.visualArea = document.getElementById('visualArea');
        this.interactionArea = document.getElementById('interactionArea');
        this.feedbackArea = document.getElementById('feedback');
        this.hintPanel = document.getElementById('hintPanel');
        this.hintText = document.getElementById('hintText');
        
        // Süreç alanları
        this.varsayimInput = document.getElementById('varsayim');
        this.genellemeInput = document.getElementById('genelleme');
        this.yorumInput = document.getElementById('yorum');
        
        // Butonlar
        this.startGameBtn = document.getElementById('startGame');
        this.checkAnswerBtn = document.getElementById('checkAnswer');
        this.nextTaskBtn = document.getElementById('nextTask');
        this.showHintBtn = document.getElementById('showHint');
        this.nextLevelBtn = document.getElementById('nextLevel');
        this.restartGameBtn = document.getElementById('restartGame');
        this.generateReportBtn = document.getElementById('generateReport');
    }
    
    setupEventListeners() {
        this.startGameBtn.addEventListener('click', () => this.startGame());
        this.checkAnswerBtn.addEventListener('click', () => this.checkAnswer());
        this.nextTaskBtn.addEventListener('click', () => this.nextTask());
        this.showHintBtn.addEventListener('click', () => this.showHintPanel());
        this.nextLevelBtn.addEventListener('click', () => this.nextLevel());
        this.restartGameBtn.addEventListener('click', () => this.restartGame());
        this.generateReportBtn.addEventListener('click', () => this.generateTeacherReport());
        
        // İpucu butonları
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('hint-btn')) {
                this.showHint(parseInt(e.target.dataset.level));
            }
        });
        
        // Klavye erişilebilirliği
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
                if (this.checkAnswerBtn.style.display !== 'none') {
                    this.checkAnswer();
                } else if (this.nextTaskBtn.style.display !== 'none') {
                    this.nextTask();
                }
            }
        });
        
        // Zamanlayıcı
        setInterval(() => this.updateTimer(), 1000);
    }
    
    initializeTasks() {
        return {
            1: [ // Üslü İfadeler
                {
                    id: "U1-G1",
                    level: "uslu",
                    prompt: "Bir geri dönüşüm tesisinde atık miktarı her gün 2 katına çıkıyor. 1. gün 3 ton ise 5. gün kaç ton olur?",
                    choices: ["24 ton", "48 ton", "3×2⁴ = 48 ton", "3×2⁵ = 96 ton"],
                    answer: 2,
                    explanation: "n. gün atık miktarı: 3×2^(n-1) ton. 5. gün: 3×2^4 = 3×16 = 48 ton.",
                    type: "mcq",
                    visual: "table",
                    skills: ["MAT.8.1.1", "KB2.10", "MAB1"],
                    process_prompts: {
                        varsayim: "Bu durum üstel artış mıdır? Neden?",
                        genelleme: "n. gün için genel ifade nasıl olur?",
                        yorum: "Model gerçekçi mi? Sürdürülebilirlik açısından ne anlama gelir?"
                    },
                    hints: [
                        "Her gün miktarın 2 katına çıktığını düşün. Bu nasıl bir büyüme?",
                        "1.gün: 3, 2.gün: 6, 3.gün: 12... Örüntüyü tabloda görselleştir.",
                        "Formül: n. gün = 3 × 2^(n-1). 5. gün için n=5 koy."
                    ]
                },
                {
                    id: "U1-G2",
                    level: "uslu",
                    prompt: "Bir bakterinin her saat sonunda ikiye bölündüğünü varsayalım. Başlangıçta 1 bakteri varsa 6 saat sonra kaç bakteri olur?",
                    choices: ["32", "64", "2⁶ = 64", "6² = 36"],
                    answer: 2,
                    explanation: "Her saat bakteri sayısı ikiye katlanır: 2^6 = 64 bakteri.",
                    type: "mcq",
                    visual: "tree",
                    skills: ["MAT.8.1.1", "KB2.14"],
                    process_prompts: {
                        varsayim: "Bakterinin bölünme hızı sabit kalır mı?",
                        genelleme: "t saat sonra kaç bakteri olur?",
                        yorum: "Bu hız gerçek hayatta sürdürülebilir mi?"
                    },
                    hints: [
                        "1 bakteri → 2 bakteri → 4 bakteri... sürecini takip et",
                        "Ağaç diyagramı çizerek görselleştir",
                        "t saat sonra: 2^t bakteri"
                    ]
                },
                {
                    id: "U1-G3",
                    level: "uslu",
                    prompt: "Aşağıdaki ifadelerden hangisi 2⁸ ile eşittir?",
                    choices: ["2⁴ × 2⁴", "2¹⁰ ÷ 2²", "4⁴", "Hepsi"],
                    answer: 3,
                    explanation: "2⁴×2⁴ = 2⁸, 2¹⁰÷2² = 2⁸, 4⁴ = (2²)⁴ = 2⁸. Hepsi doğru.",
                    type: "mcq",
                    visual: "algebra",
                    skills: ["MAT.8.1.1", "MAB1"],
                    process_prompts: {
                        varsayim: "Üs kuralları nasıl çalışır?",
                        genelleme: "aⁿ × aⁿ = ? ve aⁿ ÷ aᵐ = ?",
                        yorum: "Bu kurallar neden işe yarar?"
                    },
                    hints: [
                        "Üs kurallarını hatırla: aⁿ×aᵐ = aⁿ⁺ᵐ",
                        "2¹⁰÷2² = 2¹⁰⁻² hesapla",
                        "4⁴ = (2²)⁴ = 2²×⁴ yazabilirsin"
                    ]
                },
                {
                    id: "U1-G4",
                    level: "uslu",
                    prompt: "Bir şehrin nüfusu her 10 yılda %50 artıyor. Şu an 80.000 kişi yaşıyorsa 30 yıl sonra yaklaşık kaç kişi olur?",
                    choices: ["120.000", "240.000", "270.000", "80.000 × (1.5)³"],
                    answer: 3,
                    explanation: "%50 artış = 1.5 katı. 30 yıl = 3 dönem. 80.000 × (1.5)³ ≈ 270.000 kişi.",
                    type: "mcq",
                    visual: "graph",
                    skills: ["MAT.8.1.1", "KB2.17"],
                    process_prompts: {
                        varsayim: "Nüfus artış hızı sabit kalır mı?",
                        genelleme: "t yıl sonra nüfus nasıl hesaplanır?",
                        yorum: "Bu artış sürdürülebilir mi? Şehir altyapısına etkisi?"
                    },
                    hints: [
                        "%50 artış demek 1 + 0.5 = 1.5 katı demek",
                        "30 yıl içinde kaç dönem 10'ar yıl var?",
                        "Başlangıç × (çarpan)^dönem_sayısı"
                    ]
                },
                {
                    id: "U1-G5",
                    level: "uslu",
                    prompt: "3² × 3³ × 3⁰ işleminin sonucu nedir?",
                    choices: ["3⁵", "3⁶", "9⁵", "27"],
                    answer: 0,
                    explanation: "Aynı tabanlı üslü sayıların çarpımında üsler toplanır: 3²⁺³⁺⁰ = 3⁵.",
                    type: "mcq",
                    visual: "algebra",
                    skills: ["MAT.8.1.1"],
                    process_prompts: {
                        varsayim: "3⁰ neye eşittir?",
                        genelleme: "aᵐ × aⁿ × aᵖ = ?",
                        yorum: "Bu kural neden böyle çalışır?"
                    },
                    hints: [
                        "3⁰ = 1 olduğunu unutma",
                        "Aynı tabanlı üslerin çarpımında üsleri topla",
                        "2 + 3 + 0 = ?"
                    ]
                },
                {
                    id: "U1-G6",
                    level: "uslu",
                    prompt: "Bir kağıdı kaç kez ikiye katlarsak kalınlığı 2⁸ katına çıkar?",
                    choices: ["8 kez", "16 kez", "4 kez", "2 kez"],
                    answer: 0,
                    explanation: "Her katlamada kalınlık ikiye katlanır. 8 kez katlamak = 2⁸ kat kalınlık.",
                    type: "mcq",
                    visual: "physical",
                    skills: ["MAT.8.1.1", "KB2.10"],
                    process_prompts: {
                        varsayim: "Kağıt her seferinde tam ikiye katlanır mı?",
                        genelleme: "n kez katlamada kalınlık kaç kat artar?",
                        yorum: "Gerçekte kağıdı kaç kez katlayabiliriz?"
                    },
                    hints: [
                        "1 katlama → 2 kat, 2 katlama → 4 kat...",
                        "n katlama → 2ⁿ kat kalınlık",
                        "2ⁿ = 2⁸ ise n = ?"
                    ]
                }
            ],
            2: [ // Kareköklü İfadeler
                {
                    id: "K2-G1",
                    level: "karekök",
                    prompt: "Kenar uzunluğu bilinmeyen bir karenin alanı 49 m². Bu karenin kenar uzunluğu kaç metredir?",
                    choices: ["6 m", "7 m", "√49 = 7 m", "24.5 m"],
                    answer: 2,
                    explanation: "Karenin alanı = kenar², 49 = kenar². Kenar = √49 = 7 metre.",
                    type: "mcq",
                    visual: "area_model",
                    skills: ["MAT.8.1.2", "KB2.10"],
                    process_prompts: {
                        varsayim: "Kare alan formülü nasıldı?",
                        genelleme: "Alan = a² ise a = ?",
                        yorum: "7 metre kenar mantıklı bir ölçü mü?"
                    },
                    hints: [
                        "Karenin alanı = kenar × kenar",
                        "Hangi sayının karesi 49 yapar?",
                        "7 × 7 = 49, dolayısıyla √49 = 7"
                    ]
                },
                {
                    id: "K2-G2",
                    level: "karekök",
                    prompt: "√16 + √25 + √36 işleminin sonucu nedir?",
                    choices: ["√77", "15", "4 + 5 + 6 = 15", "11"],
                    answer: 2,
                    explanation: "√16 = 4, √25 = 5, √36 = 6. Toplam: 4 + 5 + 6 = 15.",
                    type: "mcq",
                    visual: "number_line",
                    skills: ["MAT.8.1.2"],
                    process_prompts: {
                        varsayim: "Bu sayıların kökleri tam sayı mı?",
                        genelleme: "√a + √b = √(a+b) midir?",
                        yorum: "Neden köklerin toplamı ≠ toplamin kökü?"
                    },
                    hints: [
                        "Her kökü ayrı ayrı hesapla",
                        "16 = 4², 25 = 5², 36 = 6²",
                        "√a + √b ≠ √(a+b) olduğunu unutma"
                    ]
                },
                {
                    id: "K2-G3",
                    level: "karekök",
                    prompt: "√50 sayısı hangi iki doğal sayı arasındadır? Sayı doğrusunda yaklaşık yerini işaretle.",
                    type: "number_line",
                    answer: {min: 7, max: 8, approximate: 7.07},
                    explanation: "7² = 49, 8² = 64. 49 < 50 < 64 olduğundan 7 < √50 < 8. √50 ≈ 7.07",
                    visual: "number_line",
                    skills: ["MAT.8.1.2", "KB2.14"],
                    process_prompts: {
                        varsayim: "50'nin tam kare olup olmadığını nasıl anlarız?",
                        genelleme: "Tam kare olmayan sayıların kökü nasıl tahmin edilir?",
                        yorum: "Bu tahmin yöntemi ne kadar doğru?"
                    },
                    hints: [
                        "7 × 7 ve 8 × 8'i hesapla",
                        "50 hangi iki tam karenin arasında?",
                        "√50 ≈ 7.07 çünkü 50, 49'a daha yakın"
                    ]
                },
                {
                    id: "K2-G4",
                    level: "karekök",
                    prompt: "Bir bahçenin kare şeklindeki alanı 200 m². Çitin uzunluğu yaklaşık kaç metre olmalıdır?",
                    choices: ["50 m", "56 m", "4×√200 ≈ 56.6 m", "100 m"],
                    answer: 2,
                    explanation: "Kenar = √200 ≈ 14.14 m. Çit uzunluğu = 4 × kenar ≈ 56.6 m.",
                    type: "mcq",
                    visual: "area_model",
                    skills: ["MAT.8.1.2", "KB2.17"],
                    process_prompts: {
                        varsayim: "Bahçe kenarları eşit uzunlukta mı?",
                        genelleme: "Kare çevre = 4 × kenar",
                        yorum: "56 metre çit gerçekçi bir uzunluk mu?"
                    },
                    hints: [
                        "Önce kenar uzunluğunu bul: √200",
                        "√200 ≈ 14.14 metre",
                        "Çit = çevre = 4 × kenar"
                    ]
                },
                {
                    id: "K2-G5",
                    level: "karekök",
                    prompt: "√81 - √9 × √4 işleminin sonucu nedir?",
                    choices: ["6", "3", "9 - 3×2 = 3", "15"],
                    answer: 2,
                    explanation: "√81 = 9, √9 = 3, √4 = 2. İşlem: 9 - 3×2 = 9 - 6 = 3.",
                    type: "mcq",
                    visual: "algebra",
                    skills: ["MAT.8.1.2", "MAB1"],
                    process_prompts: {
                        varsayim: "İşlem önceliği nasıl uygulanır?",
                        genelleme: "√a × √b = √(a×b) midir?",
                        yorum: "Bu işlem gerçek bir problemi temsil ediyor mu?"
                    },
                    hints: [
                        "Önce kökleri hesapla",
                        "Çarpma işlemi önce yapılır",
                        "√9 × √4 = 3 × 2 = 6"
                    ]
                },
                {
                    id: "K2-G6",
                    level: "karekök",
                    prompt: "√18 ifadesini daha basit şekilde nasıl yazabiliriz?",
                    choices: ["3√2", "√9 × √2", "3√2", "Hepsi doğru"],
                    answer: 3,
                    explanation: "√18 = √(9×2) = √9 × √2 = 3√2. Tüm ifadeler eşdeğer.",
                    type: "mcq",
                    visual: "algebra",
                    skills: ["MAT.8.1.2", "MAB3"],
                    process_prompts: {
                        varsayim: "18'i hangi çarpanlara ayırabiliriz?",
                        genelleme: "√(a×b) = √a × √b kuralı",
                        yorum: "3√2 formu neden daha basit?"
                    },
                    hints: [
                        "18'i iki çarpanın çarpımı olarak yaz",
                        "18 = 9 × 2 = 3² × 2",
                        "√(3² × 2) = 3√2"
                    ]
                }
            ],
            3: [ // Rasyonel-İrrasyonel Sayılar
                {
                    id: "R3-G1",
                    level: "rasyonel",
                    prompt: "2/3 sayısının ondalık gösterimi nedir? Bu sayı rasyonel mi yoksa irrasyonel mi?",
                    type: "open_ended",
                    answer: "0.6666... (veya 0.6̄), rasyonel",
                    explanation: "2÷3 = 0.6666... Tekrar eden ondalık = rasyonel sayı.",
                    visual: "division",
                    skills: ["MAT.8.1.3", "KB2.14"],
                    process_prompts: {
                        varsayim: "Bölme işlemi sonsuza kadar devam eder mi?",
                        genelleme: "Tekrar eden ondalıklar hangi sayı türündendir?",
                        yorum: "Neden bazı kesirler sonlu, bazıları sonsuz ondalık verir?"
                    },
                    hints: [
                        "2'yi 3'e böl, uzun bölme yap",
                        "Kalan sürekli tekrar ediyor mu?",
                        "Tekrar eden ondalık = rasyonel sayı"
                    ]
                },
                {
                    id: "R3-G2",
                    level: "rasyonel",
                    prompt: "√2 sayısının ondalık açılımının ilk 4 basamağını hesap makinesinde bulun. Bu sayı rasyonel mi?",
                    type: "calculator",
                    answer: "1.4142..., irrasyonel",
                    explanation: "√2 ≈ 1.4142... Sonlanmayan, tekrarlamayan ondalık = irrasyonel.",
                    visual: "calculator",
                    skills: ["MAT.8.1.3", "KB2.10"],
                    process_prompts: {
                        varsayim: "√2'nin tam olarak hesaplanabilir mi?",
                        genelleme: "Hangi karekökler irrasyoneldir?",
                        yorum: "Neden bazı sayılar 'tekrarlamaz'?"
                    },
                    hints: [
                        "Hesap makinesinde √2'yi hesapla",
                        "Basamaklar tekrar ediyor mu?",
                        "Tam kare olmayan sayıların kökleri irrasyonel"
                    ]
                },
                {
                    id: "R3-G3",
                    level: "rasyonel",
                    prompt: "0.272727... (0.27̄) sayısı hangi kesre eşittir?",
                    choices: ["27/99", "3/11", "27/100", "Her ikisi de doğru"],
                    answer: 3,
                    explanation: "x = 0.272727... → 100x = 27.272727... → 99x = 27 → x = 27/99 = 3/11.",
                    type: "mcq",
                    visual: "algebra",
                    skills: ["MAT.8.1.3", "MAB1"],
                    process_prompts: {
                        varsayim: "Tekrar eden ondalık nasıl kesre çevrilir?",
                        genelleme: "Bu yöntem tüm tekrar edenlerde işe yarar mı?",
                        yorum: "27/99 ile 3/11 neden eşit?"
                    },
                    hints: [
                        "x = 0.272727... olarak tanımla",
                        "100x'i hesapla",
                        "100x - x = 27 olur"
                    ]
                },
                {
                    id: "R3-G4",
                    level: "rasyonel",
                    prompt: "π (pi) sayısı hakkında hangisi doğrudur?",
                    choices: ["22/7'ye eşittir", "3.14'e eşittir", "İrrasyonel bir sayıdır", "3 ile 4 arasında değildir"],
                    answer: 2,
                    explanation: "π ≈ 3.14159... Sonlanmayan, tekrarlamayan ondalık = irrasyonel sayı.",
                    type: "mcq",
                    visual: "circle",
                    skills: ["MAT.8.1.3", "KB2.17"],
                    process_prompts: {
                        varsayim: "π'nin tam değeri bulunabilir mi?",
                        genelleme: "Hangi matematiksel sabitler irrasyoneldir?",
                        yorum: "Neden π'yi kesir olarak yazamayız?"
                    },
                    hints: [
                        "π'nin ondalık açılımı tekrar eder mi?",
                        "22/7 sadece bir yaklaşımdır",
                        "Çember çevresi/çap = π, sonsuz hassasiyet"
                    ]
                },
                {
                    id: "R3-G5",
                    level: "rasyonel",
                    prompt: "Aşağıdaki sayılardan hangisi rasyoneldir?",
                    choices: ["√5", "0.313113111...", "7/9", "√7"],
                    answer: 2,
                    explanation: "7/9 = 0.777... Tekrar eden ondalık olduğu için rasyoneldir.",
                    type: "mcq",
                    visual: "comparison",
                    skills: ["MAT.8.1.3", "KB2.14"],
                    process_prompts: {
                        varsayim: "Her kesir rasyonel midir?",
                        genelleme: "Rasyonel sayı tanımı nedir?",
                        yorum: "Bu ayrım neden önemli?"
                    },
                    hints: [
                        "Rasyonel = a/b şeklinde yazılabilen",
                        "7/9'u ondalığa çevir",
                        "Karekökler genelde irrasyoneldir"
                    ]
                },
                {
                    id: "R3-G6",
                    level: "rasyonel",
                    prompt: "0.125 ondalık sayısı hangi kesre eşittir?",
                    choices: ["1/8", "125/1000", "1/8 = 125/1000", "Hepsi doğru"],
                    answer: 3,
                    explanation: "0.125 = 125/1000 = 1/8 (sadeleştirilerek). Tüm ifadeler eşdeğer.",
                    type: "mcq",
                    visual: "fraction",
                    skills: ["MAT.8.1.3", "MAB3"],
                    process_prompts: {
                        varsayim: "Sonlu ondalıklar hangi kesirlerden gelir?",
                        genelleme: "Ondalık → kesir çevirme kuralı",
                        yorum: "1/8 ile 125/1000 aynı mı?"
                    },
                    hints: [
                        "0.125 = 125/1000",
                        "125 ve 1000'in ortak çarpanı var mı?",
                        "125/1000'i sadeleştir"
                    ]
                }
            ],
            4: [ // Gerçek Sayılar ve Aralıklar
                {
                    id: "G4-G1",
                    level: "gercek",
                    prompt: "Doğal → Tam → Rasyonel → Gerçek sayılar arasındaki ilişkiyi açıkla. Her küme bir öncekini içerir mi?",
                    type: "open_ended",
                    answer: "Evet, N ⊂ Z ⊂ Q ⊂ R. Her küme bir öncekinin alt kümesidir.",
                    explanation: "Doğal sayılar tam sayıların, tam sayılar rasyonellerin, rasyoneller gerçek sayıların alt kümesidir.",
                    visual: "venn_diagram",
                    skills: ["MAT.8.1.4", "KB2.17"],
                    process_prompts: {
                        varsayim: "Sayı kümeleri nasıl genişler?",
                        genelleme: "Alt küme ilişkisi nedir?",
                        yorum: "Bu hiyerarşi neden böyle oluşmuş?"
                    },
                    hints: [
                        "Doğal sayılar: 1, 2, 3, ...",
                        "Tam sayılar: ..., -2, -1, 0, 1, 2, ...",
                        "Her küme bir öncekini kapsıyor"
                    ]
                },
                {
                    id: "G4-G2",
                    level: "gercek",
                    prompt: "[-3, 5) aralığını sayı doğrusunda göster. Bu aralıkta kaç tane tam sayı vardır?",
                    type: "number_line",
                    answer: {start: -3, end: 5, startClosed: true, endClosed: false, integers: 8},
                    explanation: "[-3, 5) = {-3 ≤ x < 5}. Tam sayılar: -3, -2, -1, 0, 1, 2, 3, 4 (8 tane).",
                    visual: "number_line",
                    skills: ["MAT.8.1.4", "KB2.10"],
                    process_prompts: {
                        varsayim: "Köşeli ve yuvarlak parantez farkı nedir?",
                        genelleme: "Aralık gösteriminin kuralları",
                        yorum: "Bu gösterim neden yararlı?"
                    },
                    hints: [
                        "[ ] dolu daire, ( ) boş daire demek",
                        "-3 dahil, 5 dahil değil",
                        "Tam sayıları say: -3, -2, -1, 0, 1, 2, 3, 4"
                    ]
                },
                {
                    id: "G4-G3",
                    level: "gercek",
                    prompt: "(1, 4] ∩ [3, 7) kesişimini bulun ve sayı doğrusunda gösterin.",
                    type: "number_line",
                    answer: {start: 3, end: 4, startClosed: true, endClosed: true},
                    explanation: "Kesişim [3, 4]. Her iki aralıkta da olan sayılar 3 ≤ x ≤ 4.",
                    visual: "number_line",
                    skills: ["MAT.8.1.4", "MAB1"],
                    process_prompts: {
                        varsayim: "Kesişim nasıl bulunur?",
                        genelleme: "A ∩ B = ?",
                        yorum: "Bu işlem hangi durumlarda kullanılır?"
                    },
                    hints: [
                        "Her iki aralıkta da olan sayıları bul",
                        "(1, 4] = 1 < x ≤ 4",
                        "[3, 7) = 3 ≤ x < 7"
                    ]
                },
                {
                    id: "G4-G4",
                    level: "gercek",
                    prompt: "Bir termometre -15°C ile +45°C arasında ölçüm yapıyor. Bu aralığı matematik notasyonuyla yaz.",
                    choices: ["(-15, 45)", "[-15, 45]", "(-15, 45]", "[−15, 45)"],
                    answer: 1,
                    explanation: "Sıcaklık -15°C'den +45°C'ye kadar ölçülebilir: [-15, 45].",
                    type: "mcq",
                    visual: "thermometer",
                    skills: ["MAT.8.1.4", "KB2.14"],
                    process_prompts: {
                        varsayim: "Uç değerler dahil mi?",
                        genelleme: "Gerçek hayat aralıkları nasıl gösterilir?",
                        yorum: "Bu termometre güvenilir mi?"
                    },
                    hints: [
                        "Termometre -15 ve +45'i ölçebilir mi?",
                        "Dahil olan değerler [ ] ile gösterilir",
                        "Tam sınır değerleri kabul edilir"
                    ]
                },
                {
                    id: "G4-G5",
                    level: "gercek",
                    prompt: "x² = 9 denkleminin çözümlerini gerçek sayılar kümesinde bulun.",
                    choices: ["x = 3", "x = -3", "x = ±3", "Çözüm yok"],
                    answer: 2,
                    explanation: "x² = 9 ⟹ x = ±√9 = ±3. İki çözüm: x = 3 ve x = -3.",
                    type: "mcq",
                    visual: "graph",
                    skills: ["MAT.8.1.4", "MAB1"],
                    process_prompts: {
                        varsayim: "Karenin iki kökü olabilir mi?",
                        genelleme: "x² = a'nın çözümü nedir?",
                        yorum: "Neden iki çözüm var?"
                    },
                    hints: [
                        "Hangi sayıların karesi 9 yapar?",
                        "3² = 9 ve (-3)² = 9",
                        "x² = a ⟹ x = ±√a"
                    ]
                },
                {
                    id: "G4-G6",
                    level: "gercek",
                    prompt: "(-∞, 2] ∪ [5, +∞) birleşimini sayı doğrusunda göster. Bu iki aralık kesişir mi?",
                    type: "number_line",
                    answer: {union: true, intersection: false},
                    explanation: "Birleşim: x ≤ 2 veya x ≥ 5. Kesişim yok çünkü aralıklar ayrık.",
                    visual: "number_line",
                    skills: ["MAT.8.1.4", "KB2.17"],
                    process_prompts: {
                        varsayim: "Sonsuzluk işareti ne anlama gelir?",
                        genelleme: "A ∪ B = ?",
                        yorum: "Hangi durumlarda aralıklar ayrık olur?"
                    },
                    hints: [
                        "Birleşim = en az birinde olan",
                        "x ≤ 2 VEYA x ≥ 5",
                        "2 ile 5 arasında boşluk var"
                    ]
                }
            ]
        };
    }
    
    showIntroScreen() {
        this.hideAllScreens();
        this.introScreen.classList.add('active');
    }
    
    startGame() {
        this.startTime = Date.now();
        this.currentLevel = 1;
        this.currentTask = 0;
        this.score = 0;
        
        this.hideAllScreens();
        this.gameScreen.classList.add('active');
        
        this.loadLevel(1);
    }
    
    loadLevel(level) {
        this.currentLevel = level;
        this.currentTask = 0;
        this.levelStartTime = Date.now();
        
        const levelTitles = {
            1: "Level 1: Üslü İfadeler",
            2: "Level 2: Kareköklü İfadeler", 
            3: "Level 3: Rasyonel-İrrasyonel Sayılar",
            4: "Level 4: Gerçek Sayılar ve Aralıklar"
        };
        
        this.levelTitle.textContent = levelTitles[level];
        this.updateProgress();
        this.loadTask();
    }
    
    loadTask() {
        const levelTasks = this.tasks[this.currentLevel];
        if (this.currentTask >= levelTasks.length) {
            this.completLevel();
            return;
        }
        
        this.currentTaskData = levelTasks[this.currentTask];
        this.hintsUsed = 0;
        this.userAnswer = null;
        
        this.renderTask();
        this.clearProcessInputs();
        this.hideFeedback();
        this.hideHint();
        
        this.checkAnswerBtn.style.display = 'inline-block';
        this.nextTaskBtn.style.display = 'none';
        
        this.updateTaskCounter();
        this.updateDifficultyDisplay();
    }
    
    renderTask() {
        const task = this.currentTaskData;
        
        this.taskTitle.textContent = `Görev ${this.currentTask + 1}`;
        this.taskPrompt.textContent = task.prompt;
        
        // Görsel alanı temizle ve renderla
        this.renderVisual(task.visual);
        
        // Etkileşim alanını renderla
        this.renderInteraction(task);
        
        // Süreç sorularını güncelle
        this.updateProcessPrompts(task.process_prompts);
    }
    
    renderVisual(visualType) {
        this.visualArea.innerHTML = '';
        
        switch(visualType) {
            case 'table':
                this.createTable();
                break;
            case 'tree':
                this.createTreeDiagram();
                break;
            case 'graph':
                this.createGraph();
                break;
            case 'area_model':
                this.createAreaModel();
                break;
            case 'number_line':
                this.createNumberLine();
                break;
            case 'calculator':
                this.createCalculator();
                break;
            case 'algebra':
                this.createAlgebraVisual();
                break;
            case 'physical':
                this.createPhysicalModel();
                break;
            case 'division':
                this.createDivisionModel();
                break;
            case 'circle':
                this.createCircleModel();
                break;
            case 'comparison':
                this.createComparisonChart();
                break;
            case 'fraction':
                this.createFractionModel();
                break;
            case 'venn_diagram':
                this.createVennDiagram();
                break;
            case 'thermometer':
                this.createThermometer();
                break;
            default:
                this.visualArea.innerHTML = '<p>Görsel yükleniyor...</p>';
        }
    }
    
    renderInteraction(task) {
        this.interactionArea.innerHTML = '';
        
        switch(task.type) {
            case 'mcq':
                this.createMultipleChoice(task);
                break;
            case 'number_line':
                this.createInteractiveNumberLine(task);
                break;
            case 'open_ended':
                this.createOpenEnded(task);
                break;
            case 'calculator':
                this.createCalculatorInteraction(task);
                break;
            case 'drag_drop':
                this.createDragDrop(task);
                break;
            default:
                this.createMultipleChoice(task);
        }
    }
    
    createMultipleChoice(task) {
        const choicesDiv = document.createElement('div');
        choicesDiv.className = 'choices-grid';
        
        task.choices.forEach((choice, index) => {
            const button = document.createElement('button');
            button.className = 'choice-btn';
            button.textContent = choice;
            button.dataset.index = index;
            button.addEventListener('click', () => this.selectChoice(index));
            // Klavye erişilebilirliği
            button.setAttribute('aria-label', `Seçenek ${index + 1}: ${choice}`);
            choicesDiv.appendChild(button);
        });
        
        this.interactionArea.appendChild(choicesDiv);
    }
    
    createInteractiveNumberLine(task) {
        const container = document.createElement('div');
        container.className = 'number-line-container';
        
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'number-line');
        svg.setAttribute('width', '600');
        svg.setAttribute('height', '100');
        
        // Ana çizgi
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', '50');
        line.setAttribute('y1', '50');
        line.setAttribute('x2', '550');
        line.setAttribute('y2', '50');
        line.setAttribute('stroke', '#333');
        line.setAttribute('stroke-width', '2');
        svg.appendChild(line);
        
        // Sayı işaretleri (0-10 arası)
        for (let i = 0; i <= 10; i++) {
            const x = 50 + (i * 45);
            const tick = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            tick.setAttribute('x1', x);
            tick.setAttribute('y1', '40');
            tick.setAttribute('x2', x);
            tick.setAttribute('y2', '60');
            tick.setAttribute('stroke', '#333');
            tick.setAttribute('stroke-width', '1');
            svg.appendChild(tick);
            
            const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            text.setAttribute('x', x);
            text.setAttribute('y', '80');
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('font-size', '12');
            text.textContent = i;
            svg.appendChild(text);
        }
        
        // Sürüklenebilir nokta
        const point = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        point.setAttribute('cx', '275'); // Ortada başla
        point.setAttribute('cy', '50');
        point.setAttribute('r', '8');
        point.setAttribute('fill', '#4299e1');
        point.setAttribute('cursor', 'grab');
        point.id = 'movablePoint';
        svg.appendChild(point);
        
        container.appendChild(svg);
        
        // Kontroller
        const controls = document.createElement('div');
        controls.className = 'number-line-controls';
        
        const slider = document.createElement('input');
        slider.type = 'range';
        slider.className = 'number-slider';
        slider.min = '0';
        slider.max = '10';
        slider.step = '0.1';
        slider.value = '5';
        
        const valueDisplay = document.createElement('span');
        valueDisplay.className = 'current-value';
        valueDisplay.textContent = '5.0';
        
        slider.addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            valueDisplay.textContent = value.toFixed(1);
            const x = 50 + (value * 45);
            point.setAttribute('cx', x);
            this.userAnswer = value;
        });
        
        controls.appendChild(slider);
        controls.appendChild(valueDisplay);
        container.appendChild(controls);
        
        this.interactionArea.appendChild(container);
    }
    
    createOpenEnded(task) {
        const textarea = document.createElement('textarea');
        textarea.id = 'openAnswer';
        textarea.placeholder = 'Cevabını buraya yaz...';
        textarea.style.width = '100%';
        textarea.style.minHeight = '100px';
        textarea.style.padding = '15px';
        textarea.style.borderRadius = '8px';
        textarea.style.border = '2px solid #e2e8f0';
        textarea.style.fontFamily = 'inherit';
        textarea.style.fontSize = '16px';
        
        textarea.addEventListener('input', (e) => {
            this.userAnswer = e.target.value;
        });
        
        this.interactionArea.appendChild(textarea);
    }
    
    // Görsel oluşturma metodları
    createTable() {
        const table = document.createElement('table');
        table.style.width = '100%';
        table.style.borderCollapse = 'collapse';
        
        const thead = document.createElement('thead');
        const headerRow = document.createElement('tr');
        ['Gün', 'Atık Miktarı (ton)', 'Formül'].forEach(text => {
            const th = document.createElement('th');
            th.textContent = text;
            th.style.border = '1px solid #ddd';
            th.style.padding = '10px';
            th.style.backgroundColor = '#f5f5f5';
            headerRow.appendChild(th);
        });
        thead.appendChild(headerRow);
        table.appendChild(thead);
        
        const tbody = document.createElement('tbody');
        for (let i = 1; i <= 5; i++) {
            const row = document.createElement('tr');
            [i, 3 * Math.pow(2, i-1), `3×2^${i-1}`].forEach(content => {
                const td = document.createElement('td');
                td.textContent = content;
                td.style.border = '1px solid #ddd';
                td.style.padding = '10px';
                td.style.textAlign = 'center';
                row.appendChild(td);
            });
            tbody.appendChild(row);
        }
        table.appendChild(tbody);
        
        this.visualArea.appendChild(table);
    }
    
    createAreaModel() {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '250');
        svg.setAttribute('height', '250');
        svg.style.border = '2px solid #e2e8f0';
        svg.style.borderRadius = '8px';
        svg.style.backgroundColor = 'white';
        
        // Kare çiz (7x7 = 49)
        const square = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        square.setAttribute('x', '25');
        square.setAttribute('y', '25');
        square.setAttribute('width', '140');
        square.setAttribute('height', '140');
        square.setAttribute('fill', '#e6fffa');
        square.setAttribute('stroke', '#4299e1');
        square.setAttribute('stroke-width', '2');
        svg.appendChild(square);
        
        // Grid çizgileri (1x1 kareler)
        for (let i = 0; i <= 7; i++) {
            const vline = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            vline.setAttribute('x1', 25 + i * 20);
            vline.setAttribute('y1', '25');
            vline.setAttribute('x2', 25 + i * 20);
            vline.setAttribute('y2', '165');
            vline.setAttribute('stroke', '#a0aec0');
            vline.setAttribute('stroke-width', '1');
            svg.appendChild(vline);
            
            const hline = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            hline.setAttribute('x1', '25');
            hline.setAttribute('y1', 25 + i * 20);
            hline.setAttribute('x2', '165');
            hline.setAttribute('y2', 25 + i * 20);
            hline.setAttribute('stroke', '#a0aec0');
            hline.setAttribute('stroke-width', '1');
            svg.appendChild(hline);
        }
        
        // Ölçü çizgileri
        const topLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        topLabel.setAttribute('x', '95');
        topLabel.setAttribute('y', '20');
        topLabel.setAttribute('text-anchor', 'middle');
        topLabel.setAttribute('font-size', '14');
        topLabel.setAttribute('font-weight', 'bold');
        topLabel.textContent = '7 m';
        svg.appendChild(topLabel);
        
        const sideLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        sideLabel.setAttribute('x', '15');
        sideLabel.setAttribute('y', '95');
        sideLabel.setAttribute('text-anchor', 'middle');
        sideLabel.setAttribute('font-size', '14');
        sideLabel.setAttribute('font-weight', 'bold');
        sideLabel.setAttribute('transform', 'rotate(-90 15 95)');
        sideLabel.textContent = '7 m';
        svg.appendChild(sideLabel);
        
        // Alan etiketi
        const areaLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        areaLabel.setAttribute('x', '95');
        areaLabel.setAttribute('y', '100');
        areaLabel.setAttribute('text-anchor', 'middle');
        areaLabel.setAttribute('font-size', '16');
        areaLabel.setAttribute('font-weight', 'bold');
        areaLabel.setAttribute('fill', '#2d3748');
        areaLabel.textContent = 'Alan = 49 m²';
        svg.appendChild(areaLabel);
        
        this.visualArea.appendChild(svg);
        
        // Bilgi kutusu
        const infoBox = document.createElement('div');
        infoBox.style.marginTop = '15px';
        infoBox.style.padding = '15px';
        infoBox.style.backgroundColor = '#f7fafc';
        infoBox.style.borderRadius = '8px';
        infoBox.innerHTML = `
            <p><strong>Kare Alan Formülü:</strong> Alan = kenar × kenar = kenar²</p>
            <p><strong>Ters İşlem:</strong> Kenar = √Alan</p>
        `;
        this.visualArea.appendChild(infoBox);
    }
    
    createNumberLine() {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '600');
        svg.setAttribute('height', '120');
        
        // Ana çizgi
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', '50');
        line.setAttribute('y1', '60');
        line.setAttribute('x2', '550');
        line.setAttribute('y2', '60');
        line.setAttribute('stroke', '#333');
        line.setAttribute('stroke-width', '2');
        svg.appendChild(line);
        
        // Sayı işaretleri
        for (let i = 0; i <= 10; i++) {
            const x = 50 + (i * 45);
            
            const tick = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            tick.setAttribute('x1', x);
            tick.setAttribute('y1', '50');
            tick.setAttribute('x2', x);
            tick.setAttribute('y2', '70');
            tick.setAttribute('stroke', '#333');
            tick.setAttribute('stroke-width', '2');
            svg.appendChild(tick);
            
            const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            text.setAttribute('x', x);
            text.setAttribute('y', '90');
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('font-size', '14');
            text.textContent = i;
            svg.appendChild(text);
        }
        
        // √50 yaklaşık konumu (7.07)
        const sqrtX = 50 + (7.07 * 45);
        const sqrtPoint = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        sqrtPoint.setAttribute('cx', sqrtX);
        sqrtPoint.setAttribute('cy', '60');
        sqrtPoint.setAttribute('r', '6');
        sqrtPoint.setAttribute('fill', '#f56565');
        svg.appendChild(sqrtPoint);
        
        const sqrtLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        sqrtLabel.setAttribute('x', sqrtX);
        sqrtLabel.setAttribute('y', '45');
        sqrtLabel.setAttribute('text-anchor', 'middle');
        sqrtLabel.setAttribute('font-size', '12');
        sqrtLabel.setAttribute('font-weight', 'bold');
        sqrtLabel.setAttribute('fill', '#f56565');
        sqrtLabel.textContent = '√50 ≈ 7.07';
        svg.appendChild(sqrtLabel);
        
        this.visualArea.appendChild(svg);
    }
    
    createCalculator() {
        const calc = document.createElement('div');
        calc.style.maxWidth = '300px';
        calc.style.margin = '0 auto';
        calc.style.padding = '20px';
        calc.style.backgroundColor = '#2d3748';
        calc.style.borderRadius = '15px';
        calc.style.color = 'white';
        
        const display = document.createElement('div');
        display.style.backgroundColor = '#1a202c';
        display.style.padding = '15px';
        display.style.borderRadius = '8px';
        display.style.marginBottom = '15px';
        display.style.fontSize = '24px';
        display.style.fontFamily = 'monospace';
        display.style.textAlign = 'right';
        display.textContent = '√2 = 1.4142135...';
        calc.appendChild(display);
        
        const note = document.createElement('div');
        note.style.fontSize = '14px';
        note.style.textAlign = 'center';
        note.style.opacity = '0.8';
        note.textContent = 'Ondalık açılım sonlanmıyor ve tekrarlamıyor';
        calc.appendChild(note);
        
        this.visualArea.appendChild(calc);
    }
    
    createVennDiagram() {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '400');
        svg.setAttribute('height', '300');
        
        // Gerçek sayılar (en dış)
        const realRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        realRect.setAttribute('x', '20');
        realRect.setAttribute('y', '20');
        realRect.setAttribute('width', '360');
        realRect.setAttribute('height', '260');
        realRect.setAttribute('fill', '#fef5e7');
        realRect.setAttribute('stroke', '#d69e2e');
        realRect.setAttribute('stroke-width', '3');
        realRect.setAttribute('rx', '15');
        svg.appendChild(realRect);
        
        // Rasyonel sayılar
        const rationalRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rationalRect.setAttribute('x', '40');
        rationalRect.setAttribute('y', '40');
        rationalRect.setAttribute('width', '250');
        rationalRect.setAttribute('height', '220');
        rationalRect.setAttribute('fill', '#e6fffa');
        rationalRect.setAttribute('stroke', '#38b2ac');
        rationalRect.setAttribute('stroke-width', '2');
        rationalRect.setAttribute('rx', '10');
        svg.appendChild(rationalRect);
        
        // Tam sayılar
        const integerRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        integerRect.setAttribute('x', '60');
        integerRect.setAttribute('y', '60');
        integerRect.setAttribute('width', '150');
        integerRect.setAttribute('height', '180');
        integerRect.setAttribute('fill', '#ebf8ff');
        integerRect.setAttribute('stroke', '#4299e1');
        integerRect.setAttribute('stroke-width', '2');
        integerRect.setAttribute('rx', '8');
        svg.appendChild(integerRect);
        
        // Doğal sayılar
        const naturalRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        naturalRect.setAttribute('x', '80');
        naturalRect.setAttribute('y', '80');
        naturalRect.setAttribute('width', '110');
        naturalRect.setAttribute('height', '140');
        naturalRect.setAttribute('fill', '#f0fff4');
        naturalRect.setAttribute('stroke', '#48bb78');
        naturalRect.setAttribute('stroke-width', '2');
        naturalRect.setAttribute('rx', '5');
        svg.appendChild(naturalRect);
        
        // Etiketler
        const labels = [
            {text: 'Gerçek Sayılar (R)', x: 200, y: 35, color: '#d69e2e'},
            {text: 'Rasyonel (Q)', x: 165, y: 55, color: '#38b2ac'},
            {text: 'Tam (Z)', x: 135, y: 75, color: '#4299e1'},
            {text: 'Doğal (N)', x: 135, y: 95, color: '#48bb78'}
        ];
        
        labels.forEach(label => {
            const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            text.setAttribute('x', label.x);
            text.setAttribute('y', label.y);
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('font-size', '12');
            text.setAttribute('font-weight', 'bold');
            text.setAttribute('fill', label.color);
            text.textContent = label.text;
            svg.appendChild(text);
        });
        
        // Örnek sayılar
        const examples = [
            {text: '1, 2, 3...', x: 135, y: 150},
            {text: '0, -1, -2...', x: 135, y: 220},
            {text: '1/2, 0.5...', x: 230, y: 150},
            {text: '√2, π...', x: 340, y: 100}
        ];
        
        examples.forEach(example => {
            const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            text.setAttribute('x', example.x);
            text.setAttribute('y', example.y);
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('font-size', '11');
            text.setAttribute('fill', '#2d3748');
            text.textContent = example.text;
            svg.appendChild(text);
        });
        
        this.visualArea.appendChild(svg);
    }
    
    createThermometer() {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '200');
        svg.setAttribute('height', '350');
        
        // Termometre tüpü
        const tube = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        tube.setAttribute('x', '90');
        tube.setAttribute('y', '30');
        tube.setAttribute('width', '20');
        tube.setAttribute('height', '250');
        tube.setAttribute('fill', '#f7fafc');
        tube.setAttribute('stroke', '#2d3748');
        tube.setAttribute('stroke-width', '2');
        svg.appendChild(tube);
        
        // Termometre ampulü
        const bulb = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        bulb.setAttribute('cx', '100');
        bulb.setAttribute('cy', '300');
        bulb.setAttribute('r', '20');
        bulb.setAttribute('fill', '#f56565');
        bulb.setAttribute('stroke', '#2d3748');
        bulb.setAttribute('stroke-width', '2');
        svg.appendChild(bulb);
        
        // Sıvı seviyesi (-15°C'den +45°C'ye göre)
        const liquid = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        liquid.setAttribute('x', '92');
        liquid.setAttribute('y', '155'); // Orta seviye (15°C civarı)
        liquid.setAttribute('width', '16');
        liquid.setAttribute('height', '125');
        liquid.setAttribute('fill', '#f56565');
        svg.appendChild(liquid);
        
        // Derece işaretleri ve etiketleri
        for (let temp = -20; temp <= 50; temp += 10) {
            const y = 280 - ((temp + 20) * 250 / 70);
            
            const tick = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            tick.setAttribute('x1', '110');
            tick.setAttribute('y1', y);
            tick.setAttribute('x2', '125');
            tick.setAttribute('y2', y);
            tick.setAttribute('stroke', '#2d3748');
            tick.setAttribute('stroke-width', '1');
            svg.appendChild(tick);
            
            const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            text.setAttribute('x', '135');
            text.setAttribute('y', y + 3);
            text.setAttribute('font-size', '12');
            text.setAttribute('fill', '#2d3748');
            text.textContent = `${temp}°C`;
            svg.appendChild(text);
        }
        
        // Aralık vurgulama
        const rangeRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rangeRect.setAttribute('x', '85');
        rangeRect.setAttribute('y', '102'); // -15°C
        rangeRect.setAttribute('width', '30');
        rangeRect.setAttribute('height', '178'); // +45°C'ye kadar
        rangeRect.setAttribute('fill', 'none');
        rangeRect.setAttribute('stroke', '#48bb78');
        rangeRect.setAttribute('stroke-width', '3');
        rangeRect.setAttribute('stroke-dasharray', '5,5');
        svg.appendChild(rangeRect);
        
        // Etiket
        const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        label.setAttribute('x', '100');
        label.setAttribute('y', '20');
        label.setAttribute('text-anchor', 'middle');
        label.setAttribute('font-size', '14');
        label.setAttribute('font-weight', 'bold');
        label.setAttribute('fill', '#48bb78');
        label.textContent = '[-15, 45] Aralığı';
        svg.appendChild(label);
        
        this.visualArea.appendChild(svg);
    }
    
    // Diğer görsel metodları (createTreeDiagram, createGraph, vb.) burada olacak
    // Kısalık için bazıları örneklenmiştir
    
    createTreeDiagram() {
        const div = document.createElement('div');
        div.innerHTML = '<p>Bakteri bölünme ağacı diyagramı...</p>';
        this.visualArea.appendChild(div);
    }
    
    createGraph() {
        const div = document.createElement('div');
        div.innerHTML = '<p>Nüfus artış grafiği...</p>';
        this.visualArea.appendChild(div);
    }
    
    createAlgebraVisual() {
        const div = document.createElement('div');
        div.innerHTML = '<p>Cebirsel ifade gösterimi...</p>';
        this.visualArea.appendChild(div);
    }
    
    createPhysicalModel() {
        const div = document.createElement('div');
        div.innerHTML = '<p>Kağıt katlama modeli...</p>';
        this.visualArea.appendChild(div);
    }
    
    createDivisionModel() {
        const div = document.createElement('div');
        div.innerHTML = '<p>Bölme işlemi modeli...</p>';
        this.visualArea.appendChild(div);
    }
    
    createCircleModel() {
        const div = document.createElement('div');
        div.innerHTML = '<p>Pi değeri daire modeli...</p>';
        this.visualArea.appendChild(div);
    }
    
    createComparisonChart() {
        const div = document.createElement('div');
        div.innerHTML = '<p>Sayı türleri karşılaştırma tablosu...</p>';
        this.visualArea.appendChild(div);
    }
    
    createFractionModel() {
        const div = document.createElement('div');
        div.innerHTML = '<p>Kesir modeli...</p>';
        this.visualArea.appendChild(div);
    }
    
    selectChoice(index) {
        // Önceki seçimleri temizle
        document.querySelectorAll('.choice-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        
        // Yeni seçimi işaretle
        const selectedBtn = document.querySelector(`[data-index="${index}"]`);
        selectedBtn.classList.add('selected');
        
        this.userAnswer = index;
    }
    
    checkAnswer() {
        const task = this.currentTaskData;
        let isCorrect = false;
        
        // Cevap kontrolü (tip bazlı)
        switch(task.type) {
            case 'mcq':
                isCorrect = this.userAnswer === task.answer;
                break;
            case 'number_line':
                const userVal = parseFloat(this.userAnswer);
                const correctVal = task.answer.approximate || task.answer;
                isCorrect = Math.abs(userVal - correctVal) < 0.5;
                break;
            case 'open_ended':
                isCorrect = this.evaluateOpenAnswer(this.userAnswer, task.answer);
                break;
            default:
                isCorrect = this.userAnswer === task.answer;
        }
        
        // Süreç verilerini topla
        const processData = this.collectProcessData();
        
        // Skorlama
        const taskScore = this.calculateTaskScore(isCorrect, processData);
        this.score += taskScore;
        
        // Zorluk adaptasyonu
        this.updateDifficulty(isCorrect);
        
        // Geri bildirim göster
        this.showFeedback(isCorrect, task.explanation);
        
        // Veriyi kaydet
        this.saveTaskData(isCorrect, taskScore, processData);
        
        // UI güncelle
        this.updateUI();
        
        this.checkAnswerBtn.style.display = 'none';
        this.nextTaskBtn.style.display = 'inline-block';
    }
    
    evaluateOpenAnswer(userAnswer, correctAnswer) {
        if (!userAnswer) return false;
        
        const userLower = userAnswer.toLowerCase().trim();
        const correctLower = correctAnswer.toLowerCase().trim();
        
        // Basit metin karşılaştırması
        return userLower.includes(correctLower.split(',')[0].trim()) || 
               correctLower.includes(userLower);
    }
    
    collectProcessData() {
        return {
            varsayim: this.varsayimInput.value.trim(),
            genelleme: this.genellemeInput.value.trim(),
            yorum: this.yorumInput.value.trim(),
            hintsUsed: this.hintsUsed,
            timeSpent: this.getTaskTime()
        };
    }
    
    calculateTaskScore(isCorrect, processData) {
        let score = 0;
        
        // Doğruluk puanı (0-2)
        if (isCorrect) score += 2;
        
        // Süreç puanı (0-3)
        if (processData.varsayim.length > 10) score += 1;
        if (processData.genelleme.length > 10) score += 1;
        if (processData.yorum.length > 10) score += 1;
        
        // İpucu cezası
        score = Math.max(0, score - processData.hintsUsed * 0.5);
        
        return score;
    }
    
    updateDifficulty(isCorrect) {
        if (isCorrect) {
            this.consecutiveCorrect++;
            this.consecutiveIncorrect = 0;
            
            if (this.consecutiveCorrect >= 2 && this.difficultyLevel < 3) {
                this.difficultyLevel++;
                this.consecutiveCorrect = 0;
            }
        } else {
            this.consecutiveIncorrect++;
            this.consecutiveCorrect = 0;
            
            if (this.consecutiveIncorrect >= 2 && this.difficultyLevel > 1) {
                this.difficultyLevel--;
                this.consecutiveIncorrect = 0;
            }
        }
    }
    
    showFeedback(isCorrect, explanation) {
        this.feedbackArea.style.display = 'block';
        this.feedbackArea.className = `feedback-area ${isCorrect ? 'success' : 'error'}`;
        
        const emoji = isCorrect ? '✅' : '❌';
        const message = isCorrect ? 'Tebrikler! Doğru cevap.' : 'Üzgünüm, yanlış cevap.';
        
        this.feedbackArea.innerHTML = `
            <h4>${emoji} ${message}</h4>
            <p><strong>Açıklama:</strong> ${explanation}</p>
        `;
        
        // Çoktan seçmelide doğru/yanlış seçenekleri göster
        if (this.currentTaskData.type === 'mcq') {
            document.querySelectorAll('.choice-btn').forEach((btn, index) => {
                if (index === this.currentTaskData.answer) {
                    btn.classList.add('correct');
                } else if (index === this.userAnswer && !isCorrect) {
                    btn.classList.add('incorrect');
                }
                btn.disabled = true;
            });
        }
    }
    
    showHintPanel() {
        const panel = this.hintPanel;
        panel.style.display = panel.style.display === 'block' ? 'none' : 'block';
    }
    
    showHint(level) {
        const task = this.currentTaskData;
        const hint = task.hints[level - 1];
        
        this.hintText.textContent = hint;
        this.hintText.style.display = 'block';
        
        // İpucu sayısını artır
        this.hintsUsed = Math.max(this.hintsUsed, level);
        
        // Kullanılan ipucu butonunu işaretle
        document.querySelector(`[data-level="${level}"]`).classList.add('used');
    }
    
    nextTask() {
        this.currentTask++;
        this.loadTask();
    }
    
    completLevel() {
        // Level verilerini kaydet
        const levelData = {
            level: this.currentLevel,
            timeSpent: Date.now() - this.levelStartTime,
            totalScore: this.score,
            tasksCompleted: this.tasks[this.currentLevel].length
        };
        
        this.gameData.levels.push(levelData);
        
        // Level tamamlama ekranını göster
        this.hideAllScreens();
        this.levelCompleteScreen.classList.add('active');
        this.showLevelResults();
    }
    
    showLevelResults() {
        const resultsDiv = document.getElementById('levelResults');
        const currentLevelData = this.gameData.levels[this.gameData.levels.length - 1];
        
        resultsDiv.innerHTML = `
            <div class="result-item">
                <span>Toplam Puan:</span>
                <span>${currentLevelData.totalScore}</span>
            </div>
            <div class="result-item">
                <span>Geçen Süre:</span>
                <span>${this.formatTime(currentLevelData.timeSpent)}</span>
            </div>
            <div class="result-item">
                <span>Tamamlanan Görevler:</span>
                <span>${currentLevelData.tasksCompleted}</span>
            </div>
        `;
    }
    
    nextLevel() {
        if (this.currentLevel < 4) {
            this.loadLevel(this.currentLevel + 1);
        } else {
            this.completeGame();
        }
    }
    
    completeGame() {
        this.gameData.totalTime = Date.now() - this.startTime;
        this.gameData.totalScore = this.score;
        
        this.calculateBadges();
        this.assessSkills();
        
        this.hideAllScreens();
        this.finalScreen.classList.add('active');
        this.showFinalResults();
    }
    
    calculateBadges() {
        const badges = [];
        
        // Çıkarım Ustası - tüm süreç alanları doldurulmuş
        if (this.hasGoodProcessSkills()) {
            badges.push('Çıkarım Ustası');
        }
        
        // Görsel Okuryazar - görsel görevlerde başarılı
        if (this.hasGoodVisualSkills()) {
            badges.push('Görsel Okuryazar');
        }
        
        // Sorumlu Karar Verici - sürdürülebilirlik yorumları
        if (this.hasSustainabilityAwareness()) {
            badges.push('Sorumlu Karar Verici');
        }
        
        this.gameData.badges = badges;
    }
    
    assessSkills() {
        // Basit beceri değerlendirmesi
        this.gameData.skillAssessment = {
            'MAT.8.1.1': this.calculateSkillLevel('uslu'),
            'MAT.8.1.2': this.calculateSkillLevel('karekök'),
            'MAT.8.1.3': this.calculateSkillLevel('rasyonel'),
            'MAT.8.1.4': this.calculateSkillLevel('gercek'),
            'Muhakeme': this.calculateReasoningSkill(),
            'Çıkarım': this.calculateInferenceSkill(),
            'Yorumlama': this.calculateInterpretationSkill()
        };
    }
    
    showFinalResults() {
        const finalResultsDiv = document.getElementById('finalResults');
        finalResultsDiv.innerHTML = `
            <div class="result-item">
                <span>Toplam Puan:</span>
                <span>${this.gameData.totalScore}</span>
            </div>
            <div class="result-item">
                <span>Toplam Süre:</span>
                <span>${this.formatTime(this.gameData.totalTime)}</span>
            </div>
            <div class="result-item">
                <span>Tamamlanan Leveller:</span>
                <span>${this.gameData.levels.length}/4</span>
            </div>
        `;
        
        // Rozetleri göster
        const badgeList = document.getElementById('badgeList');
        badgeList.innerHTML = '';
        this.gameData.badges.forEach(badge => {
            const badgeEl = document.createElement('div');
            badgeEl.className = 'badge';
            badgeEl.textContent = badge;
            badgeList.appendChild(badgeEl);
        });
    }
    
    generateTeacherReport() {
        const reportContent = document.getElementById('reportContent');
        reportContent.style.display = 'block';
        
        let reportHTML = '<div class="report-content">';
        reportHTML += '<h4>Öğrenci Performans Raporu</h4>';
        
        // Beceri ısı haritası
        reportHTML += '<div class="skill-heatmap">';
        Object.entries(this.gameData.skillAssessment).forEach(([skill, level]) => {
            const className = level > 3 ? 'excellent' : level > 1 ? 'good' : 'needs-work';
            reportHTML += `<div class="skill-item ${className}">${skill}: ${level}/5</div>`;
        });
        reportHTML += '</div>';
        
        // Öneriler
        reportHTML += '<h5>Öneriler:</h5>';
        reportHTML += '<ul>';
        Object.entries(this.gameData.skillAssessment).forEach(([skill, level]) => {
            if (level < 3) {
                reportHTML += `<li>${skill} alanında ek çalışma önerilir.</li>`;
            }
        });
        reportHTML += '</ul>';
        
        reportHTML += '</div>';
        reportContent.innerHTML = reportHTML;
    }
    
    restartGame() {
        location.reload();
    }
    
    // Yardımcı metodlar
    hideAllScreens() {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
    }
    
    hideFeedback() {
        this.feedbackArea.style.display = 'none';
    }
    
    hideHint() {
        this.hintText.style.display = 'none';
        this.hintPanel.style.display = 'none';
    }
    
    clearProcessInputs() {
        this.varsayimInput.value = '';
        this.genellemeInput.value = '';
        this.yorumInput.value = '';
    }
    
    updateProgress() {
        const progress = ((this.currentLevel - 1) / 4) * 100;
        this.progressFill.style.width = `${progress}%`;
        this.progressText.textContent = `Level ${this.currentLevel}/4`;
    }
    
    updateTaskCounter() {
        const total = this.tasks[this.currentLevel].length;
        this.taskCounter.textContent = `${this.currentTask + 1}/${total}`;
    }
    
    updateDifficultyDisplay() {
        const levels = ['Kolay', 'Orta', 'Zor'];
        this.difficultyLevelEl.textContent = levels[this.difficultyLevel - 1];
    }
    
    updateProcessPrompts(prompts) {
        document.querySelector('label[for="varsayim"]').textContent = prompts.varsayim || 'Varsayımım:';
        document.querySelector('label[for="genelleme"]').textContent = prompts.genelleme || 'Genelleme/Kanıtım:';
        document.querySelector('label[for="yorum"]').textContent = prompts.yorum || 'Yorumum:';
    }
    
    updateUI() {
        this.totalScore.textContent = this.score;
    }
    
    updateTimer() {
        if (this.startTime) {
            const elapsed = Date.now() - this.startTime;
            this.timer.textContent = this.formatTime(elapsed);
        }
    }
    
    formatTime(ms) {
        const minutes = Math.floor(ms / 60000);
        const seconds = Math.floor((ms % 60000) / 1000);
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    
    getTaskTime() {
        return this.levelStartTime ? Date.now() - this.levelStartTime : 0;
    }
    
    saveTaskData(isCorrect, score, processData) {
        // LocalStorage'a kaydet
        const gameProgress = JSON.parse(localStorage.getItem('mathGameProgress') || '{}');
        
        if (!gameProgress.tasks) gameProgress.tasks = [];
        
        gameProgress.tasks.push({
            level: this.currentLevel,
            taskId: this.currentTaskData.id,
            isCorrect: isCorrect,
            score: score,
            processData: processData,
            timestamp: Date.now()
        });
        
        localStorage.setItem('mathGameProgress', JSON.stringify(gameProgress));
    }
    
    // Beceri hesaplama metodları
    hasGoodProcessSkills() {
        const gameProgress = JSON.parse(localStorage.getItem('mathGameProgress') || '{}');
        if (!gameProgress.tasks) return false;
        
        let filledInputs = 0;
        gameProgress.tasks.forEach(task => {
            if (task.processData.varsayim.length > 10) filledInputs++;
            if (task.processData.genelleme.length > 10) filledInputs++;
            if (task.processData.yorum.length > 10) filledInputs++;
        });
        
        return filledInputs > gameProgress.tasks.length;
    }
    
    hasGoodVisualSkills() {
        return this.score > 15; // Basit kriter
    }
    
    hasSustainabilityAwareness() {
        const gameProgress = JSON.parse(localStorage.getItem('mathGameProgress') || '{}');
        if (!gameProgress.tasks) return false;
        
        return gameProgress.tasks.some(task => 
            task.processData.yorum.toLowerCase().includes('sürdürülebilir') ||
            task.processData.yorum.toLowerCase().includes('çevre') ||
            task.processData.yorum.toLowerCase().includes('gerçekçi')
        );
    }
    
    calculateSkillLevel(levelType) {
        // Basit hesaplama - gerçekte daha karmaşık olmalı
        return Math.min(5, Math.max(1, Math.floor(this.score / 5) + 1));
    }
    
    calculateReasoningSkill() {
        return Math.min(5, Math.max(1, Math.floor(this.score / 6) + 1));
    }
    
    calculateInferenceSkill() {
        return Math.min(5, Math.max(1, Math.floor(this.score / 7) + 1));
    }
    
    calculateInterpretationSkill() {
        return Math.min(5, Math.max(1, Math.floor(this.score / 8) + 1));
    }
}

// Oyunu başlat
document.addEventListener('DOMContentLoaded', () => {
    new MathGameEngine();
});