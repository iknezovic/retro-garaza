document.addEventListener('DOMContentLoaded', function () {

    // --- Internationalization Logic ---
    const translations = {
        hr: {
            navHome: "Home",
            navAbout: "O nama",
            navActivities: "Aktivnosti",
            navContact: "Kontakt",
            heroSubtitle: "Očuvanje digitalne povijesti. Od 8 bita do prvih Pentiuma.",
            btnLoad: "Učitaj sustav...",
            aboutTitle: "C:\\> dir \"O_Nama\"",
            aboutP1: "Mi smo entuzijasti posvećeni očuvanju i oživljavanju retro računala. Naša misija je sačuvati hardver koji je oblikovao devedesete i osamdesete godine prošlog stoljeća.",
            aboutP2: "Od popravka starih Amiga i Commodore sustava, do sastavljanja ultimativnih Windows 98 strojeva za 3dfx Voodoo gaming.",
            activitiesTitle: "System.Log(\"Aktivnosti\")",
            hrRestoreTitle: "Hardverska Restauracija",
            hrRestoreDesc: "Zamjena kondenzatora, popravak napajanja i čišćenje legendarnih ploča kako bi ponovno radile.",
            lanTitle: "LAN Partyji",
            lanDesc: "Quake III, Unreal Tournament i StarCraft. Spajamo se preko BNC kablova i Budi se nostalgija.",
            softConsTitle: "Konzervacija Softvera",
            softConsDesc: "Backupiranje starih disketa, kreiranje imagea diskova i čuvanje i testiranje abandonware naslova.",
            contactTitle: "Uspostavite Konekciju",
            contactSubtitle: "Prijavi se na naš BBS, ostavi poruku ili doniraj stari hardver!",
            usernameLabel: "Username (Email):",
            msgLabel: "Poruka:",
            btnSend: "Pošalji podatak (SEND)",
            footerCopy: "© 2026 Udruga RetroIT. Sva prava pridržana.",
            footerOpt: "Optimizirano za Netscape Navigator 4.0 na rezoluciji 800x600",
            typewriter: [
                "Dobrodošli u Retro Garage",
                "Bootsequence init...",
                "Loading nostalgy...",
                "SYS_READY :)"
            ],
            langToggle: "EN"
        },
        en: {
            navHome: "Home",
            navAbout: "About Us",
            navActivities: "Activities",
            navContact: "Contact",
            heroSubtitle: "Preserving digital history. From 8 bits to the first Pentiums.",
            btnLoad: "Load system...",
            aboutTitle: "C:\\> dir \"About_Us\"",
            aboutP1: "We are enthusiasts dedicated to preserving and reviving retro computers. Our mission is to save the hardware that shaped the nineties and eighties.",
            aboutP2: "From repairing old Amiga and Commodore systems, to assembling ultimate Windows 98 machines for 3dfx Voodoo gaming.",
            activitiesTitle: "System.Log(\"Activities\")",
            hrRestoreTitle: "Hardware Restoration",
            hrRestoreDesc: "Replacing capacitors, repairing power supplies, and cleaning legendary boards to make them work again.",
            lanTitle: "LAN Parties",
            lanDesc: "Quake III, Unreal Tournament, and StarCraft. We connect via BNC cables and awaken nostalgia.",
            softConsTitle: "Software Conservation",
            softConsDesc: "Backing up old floppy disks, creating disk images, and preserving and testing abandonware titles.",
            contactTitle: "Establish Connection",
            contactSubtitle: "Log in to our BBS, leave a message, or donate old hardware!",
            usernameLabel: "Username (Email):",
            msgLabel: "Message:",
            btnSend: "Send data (SEND)",
            footerCopy: "© 2026 RetroIT Association. All rights reserved.",
            footerOpt: "Optimized for Netscape Navigator 4.0 at 800x600 resolution",
            typewriter: [
                "Welcome to Retro Garage",
                "Bootsequence init...",
                "Loading nostalgy...",
                "SYS_READY :)"
            ],
            langToggle: "HR"
        }
    };

    let currentLang = localStorage.getItem('retroLang') || 'hr';
    const langToggleBtn = document.getElementById('langToggleBtn');
    let currentPhrases = translations[currentLang].typewriter;

    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('retroLang', lang);
        document.documentElement.lang = lang;
        currentPhrases = translations[lang].typewriter;

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.innerText = translations[lang][key];
            }
        });

        if (langToggleBtn) {
            langToggleBtn.innerText = translations[lang].langToggle;
        }
    }

    // Apply initially
    applyLanguage(currentLang);

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            const newLang = currentLang === 'hr' ? 'en' : 'hr';
            applyLanguage(newLang);
        });
    }


    // --- Typewriter effect setup ---
    const textTarget = document.getElementById('typewriter-text');
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 150;
    let erasingDelay = 100;
    let newTextDelay = 2000;

    function type() {
        if (phraseIndex >= currentPhrases.length) phraseIndex = 0;
        const currentPhrase = currentPhrases[phraseIndex];

        if (isDeleting) {
            textTarget.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            textTarget.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? erasingDelay : typingDelay;

        // Add some random variation to typing speed for realism
        if (!isDeleting) {
            typeSpeed += Math.random() * 50;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            // Finished typing the phrase, wait before deleting
            typeSpeed = newTextDelay;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Finished deleting, move to next phrase
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % currentPhrases.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    // Start typewriter effect after a short delay
    setTimeout(type, 1000);

    // --- Smooth scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Adjust for fixed navbar
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Mobile menu ---
    const navLinks = document.querySelectorAll('.nav-link');
    const menuToggle = document.getElementById('navbarNav');
    const bsCollapse = new bootstrap.Collapse(menuToggle, { toggle: false });

    navLinks.forEach((l) => {
        l.addEventListener('click', () => {
            if (menuToggle.classList.contains('show')) {
                bsCollapse.toggle();
            }
        });
    });

    // --- Custom ScrollSpy ---
    const sections = document.querySelectorAll('header[id], section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + document.querySelector('.navbar').offsetHeight + 50;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (current && link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});
