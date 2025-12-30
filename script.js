
document.addEventListener('DOMContentLoaded', () => {

    // --- Boot Sequence Trigger (Delayed until loader finishes) ---
    function triggerBootSequence() {
        const navElements = document.querySelectorAll('.shutdown-hover, .shutdown-auto-only');
        if (navElements.length > 0) {
            navElements.forEach(el => {
                el.classList.add('shutdown-auto');
            });
            setTimeout(() => {
                navElements.forEach(el => {
                    el.classList.remove('shutdown-auto');
                });
            }, 2500);
        }

        // Also trigger the main matrix rain if it exists
        const matrixBg = document.getElementById('binary-canvas');
        if (matrixBg) {
            matrixBg.classList.add('visible');
        }

        // Reveal Main Content
        const mainContent = document.getElementById('main-content');
        if (mainContent) {
            mainContent.classList.remove('opacity-0');
        }
    }

    // --- Preloader Logic ---
    function startPreloader() {
        const preloader = document.getElementById('preloader');
        const percentageEl = document.getElementById('loader-percentage');
        const progressBar = document.getElementById('loader-bar');
        const binaryBg = document.getElementById('binary-bg');

        if (!preloader) {
            triggerBootSequence();
            return;
        }

        // Generate Binary Rain for Preloader (Denser)
        const width = window.innerWidth;
        const columnCount = Math.floor(width / 10); // Increased density: 1 column per 10px

        for (let i = 0; i < columnCount; i++) {
            const drop = document.createElement('div');
            drop.classList.add('binary-drop');
            if (Math.random() > 0.5) drop.classList.add('dim');
            drop.style.left = (i * 10) + 'px'; // Adjusted spacing
            drop.style.animationDuration = (Math.random() * 1 + 0.5) + 's'; // 0.5s to 1.5s
            drop.style.animationDelay = (Math.random() * 2) + 's';

            // Random stream of 0s and 1s
            let stream = '';
            for (let j = 0; j < 15; j++) { // Longer streams for better coverage
                stream += Math.random() > 0.5 ? '1<br>' : '0<br>';
            }
            drop.innerHTML = stream;

            binaryBg.appendChild(drop);
        }

        // Counting Animation
        let progress = 0;
        const totalDuration = 2500; // 2.5 seconds to load
        const intervalTime = totalDuration / 100;

        const timer = setInterval(() => {
            progress += 1;

            // Update Bar
            if (progressBar) progressBar.style.width = `${progress}%`;

            // Update Text with glitchy binary effect before settling
            if (percentageEl) {
                // Occasional glitch: show random binary string instead of number
                if (Math.random() > 0.8 && progress < 95) { // Reduced glitch frequency
                    percentageEl.innerText = Math.random() > 0.5 ? '010' : '101'; // Match length approx
                } else {
                    percentageEl.innerText = `${progress}%`;
                }
            }

            if (progress >= 100) {
                clearInterval(timer);

                // Finished
                setTimeout(() => {
                    preloader.classList.add('loaded');
                    triggerBootSequence();
                }, 500);
            }
        }, intervalTime);
    }

    // Start loading immediately
    startPreloader();

    // --- Clear Form on Page Load/Refresh ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        // Force reset all form fields on page load
        contactForm.reset();

        // Also manually clear each field to ensure complete reset
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            if (input.type !== 'hidden') {
                input.value = '';
            }
        });
    }

    // --- Always Scroll to Top on Page Load/Refresh ---
    // Ensure page starts from the top every time
    window.scrollTo(0, 0);

    // Also set scroll restoration to manual to prevent browser default
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }

    // --- System Metrics Simulation ---
    function updateMetrics() {
        const cpu = document.getElementById('cpu-load');
        const ram = document.getElementById('ram-usage');
        const fps = document.getElementById('fps-counter');

        if (cpu) {
            const val = Math.floor(Math.random() * (45 - 15) + 15);
            cpu.textContent = `${val}%`;
        }
        if (ram) {
            const val = (Math.random() * (1.8 - 1.1) + 1.1).toFixed(1);
            ram.textContent = `${val}GB`;
        }
        if (fps) {
            const val = Math.floor(Math.random() * (62 - 58) + 58);
            fps.textContent = val;
        }
    }
    setInterval(updateMetrics, 2000);

    // --- Interactive HUD (Mouse Paralax) ---
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;

        // Apply slight tilt to cards
        const cards = document.querySelectorAll('.circuit-border');
        cards.forEach(card => {
            card.style.transform = `translateY(0) rotateX(${-y * 0.1}deg) rotateY(${x * 0.1}deg)`;
        });

        // Shift scanlines or frames slightly
        const frame = document.querySelector('.frame-corners');
        if (frame) {
            frame.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        }
    });

    // --- System Clock ---
    function updateClock() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', {
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        const clockEl = document.getElementById('system-clock');
        if (clockEl) clockEl.textContent = timeString;
    }
    setInterval(updateClock, 1000);
    updateClock(); // Initial call

    // --- Typewriter Effect ---
    const textElement = document.getElementById('typewriter');
    const phrases = [
        "Initializing core systems...",
        "Running ipconfig...",
        "Executing network diagnostics...",
        "Network uplink stable.",
        "Loading developer modules...",
        "Building awesome web experiences...",
        "Welcome to my digital workspace."
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 50;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            textElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 30;
        } else {
            textElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 80;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at end of phrase
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500; // Pause before new phrase
        }

        if (phraseIndex === phrases.length - 1 && charIndex === currentPhrase.length) {
            return; // Stop typing on the welcome message
        }

        setTimeout(type, typeSpeed);
    }

    // Start typing after a small delay
    setTimeout(type, 1000);


    // --- Lazy Loading / Scroll Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-section');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const hiddenSections = document.querySelectorAll('.hidden-section');
    hiddenSections.forEach(el => observer.observe(el));

    // --- Scroll-Triggered Shutdown Effect ---
    const scrollEffectObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.triggered) {
                // Mark as triggered so it only happens once
                entry.target.dataset.triggered = 'true';

                // Add shutdown animation class
                entry.target.classList.add('shutdown-auto');

                // Remove after 2.5 seconds
                setTimeout(() => {
                    entry.target.classList.remove('shutdown-auto');
                }, 2500);
            }
        });
    }, {
        root: null,
        rootMargin: '0px',
        threshold: 0.3 // Trigger when 30% visible
    });

    // Observe all scroll-trigger elements
    const scrollTriggerElements = document.querySelectorAll('.scroll-trigger-effect');
    scrollTriggerElements.forEach(el => scrollEffectObserver.observe(el));


    // --- Glitch Effect Random Trigger ---
    const heroTitle = document.querySelector('.glitch');
    if (heroTitle) {
        setInterval(() => {
            heroTitle.classList.remove('glitch');
            void heroTitle.offsetWidth; // trigger reflow
            heroTitle.classList.add('glitch');
        }, 5000);
    }

    // --- Skill Bar Animation ---
    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-width');
                bar.style.width = width;
                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });

    const skillBars = document.querySelectorAll('.skill-bar');
    skillBars.forEach(bar => skillObserver.observe(bar));

    // --- Binary Rain Animation ---
    const canvas = document.getElementById('binary-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const binaryChars = "01";
        const fontSize = 14;
        const columns = Math.ceil(canvas.width / fontSize);
        const drops = [];

        // Initialize drops
        for (let x = 0; x < columns; x++) {
            drops[x] = Math.random() * canvas.height; // Start at random positions
        }

        function drawBinaryRain() {
            ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = "#39ff14"; // Neon green
            ctx.font = fontSize + "px 'Fira Code', monospace";

            for (let i = 0; i < drops.length; i++) {
                const text = binaryChars.charAt(Math.floor(Math.random() * binaryChars.length));
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0; // Reset to top
                }
                drops[i]++;
            }
        }

        setInterval(drawBinaryRain, 50);
    }

    // --- Device Info ---
    // --- Device Info & Network Speed ---
    function updateDeviceInfo() {
        const infoDiv = document.getElementById('device-info');
        if (!infoDiv) return;

        // Initial setup for slide animation
        infoDiv.classList.add('info-panel-transition');

        let device = "Unknown Device";
        const ua = navigator.userAgent;

        // Generic function to slide down, type text, wait, slide up, and call next
        const showMessage = (text, displayDuration, nextDelay, callback) => {
            // 1. Slide Down & Restore Opacity
            infoDiv.classList.remove('hidden');
            infoDiv.classList.add('info-panel-visible');
            infoDiv.textContent = "";

            // 2. Typewriter
            let i = 0;
            function typeWriter() {
                if (i < text.length) {
                    infoDiv.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 50);
                } else {
                    // 3. Typing finished -> Wait displayDuration -> Slide Up
                    setTimeout(() => {
                        infoDiv.classList.remove('info-panel-visible'); // Slide Up

                        // Trigger visual crack on close
                        const nav = document.querySelector('nav');
                        if (nav) {
                            nav.classList.add('crack-anim');
                            setTimeout(() => nav.classList.remove('crack-anim'), 500);
                        }

                        // 4. Wait nextDelay -> Call Next
                        if (callback) {
                            setTimeout(callback, nextDelay);
                        } else {
                            // If no callback, hide completely after transition
                            setTimeout(() => infoDiv.classList.add('hidden'), 500);
                        }
                    }, displayDuration);
                }
            }
            typeWriter();
        };

        // 2. Network Speed Logic
        const showNetworkSpeed = () => {
            const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
            let speedText = "Connection: Unknown";

            if (connection && connection.downlink) {
                speedText = `Network Speed: ~${connection.downlink} Mbps`;
            } else if (navigator.onLine) {
                speedText = "Network Status: Online";
            } else {
                speedText = "Network Status: Offline";
            }

            // Show speed for 5s, then done (no weather)
            showMessage(speedText + " ⚡", 5000, 0, null);
        };

        const showMobileAccess = () => {
            showMessage("Mobile Access: http://192.168.100.148 📱", 5000, 3000, showNetworkSpeed);
        };

        // 1. Device Detection & Display
        const showDevice = (deviceName) => {
            showMessage(`You are viewing on ${deviceName} 😍`, 4000, 3000, showMobileAccess);
        };

        // Try Modern Client Hints (Android mainly)
        if (navigator.userAgentData) {
            navigator.userAgentData.getHighEntropyValues(['model', 'platform', 'platformVersion'])
                .then(uaData => {
                    if (uaData.model) {
                        showDevice(uaData.model);
                    } else {
                        detectFromUA();
                    }
                })
                .catch(() => detectFromUA());
        } else {
            detectFromUA();
        }

        function detectFromUA() {
            if (/Android/i.test(ua)) {
                const androidMatch = ua.match(/Android[^;]+;\s(.*?)\s+Build/);
                device = androidMatch ? androidMatch[1] : "Android Device";
            } else if (/iPhone/i.test(ua)) {
                device = "iPhone";
            } else if (/iPad/i.test(ua)) {
                device = "iPad";
            } else if (/Windows/i.test(ua)) {
                device = "Windows PC";
            } else if (/Mac/i.test(ua)) {
                device = "Mac";
            } else if (/Linux/i.test(ua)) {
                device = "Linux Machine";
            }
            showDevice(device);
        }
    }
    updateDeviceInfo();

    // --- Form Validation Functions ---
    function validateEmail(email) {
        // Enhanced email validation regex
        // Validates: alphanumeric + special chars in local part, proper domain, and TLD (2+ chars)
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return emailRegex.test(email);
    }

    // Test examples (for development):
    // console.log(validateEmail("test@gmail.com")); // true
    // console.log(validateEmail("wrong@com")); // false

    function validatePhone(phone) {
        // Strict Indian mobile number validation
        if (!phone) return true; // Phone is optional

        // Remove all spaces for validation
        const cleanPhone = phone.replace(/\s/g, '');

        // Validate format:
        // - 10 digits starting with 6, 7, 8, or 9
        // - OR +91 followed by 10 digits starting with 6, 7, 8, or 9
        // Pattern explanation:
        // ^(\+91)?   - Optional +91 prefix
        // [6-9]      - Must start with 6, 7, 8, or 9
        // \d{9}$     - Exactly 9 more digits (total 10)
        const phoneRegex = /^(\+91)?[6-9]\d{9}$/;

        return phoneRegex.test(cleanPhone);
    }

    function showError(fieldId, message) {
        const errorElement = document.getElementById(`${fieldId}-error`);
        const inputElement = document.getElementById(`contact-${fieldId}`);

        if (errorElement && inputElement) {
            errorElement.textContent = message;
            errorElement.classList.remove('hidden');
            inputElement.classList.add('border-red-500');
        }
    }

    function clearError(fieldId) {
        const errorElement = document.getElementById(`${fieldId}-error`);
        const inputElement = document.getElementById(`contact-${fieldId}`);

        if (errorElement && inputElement) {
            errorElement.textContent = '';
            errorElement.classList.add('hidden');
            inputElement.classList.remove('border-red-500');
        }
    }

    function clearAllErrors() {
        ['name', 'email', 'phone', 'location', 'message'].forEach(field => clearError(field));
    }

    // --- Check Form Validity and Update Button State ---
    function checkFormValidity() {
        const submitBtn = document.querySelector('button[type="submit"]');
        if (!submitBtn) return;

        const nameInput = document.getElementById('contact-name');
        const emailInput = document.getElementById('contact-email');
        const messageInput = document.getElementById('contact-message');

        // Get values
        const name = nameInput ? nameInput.value.trim() : '';
        const email = emailInput ? emailInput.value.trim() : '';
        const message = messageInput ? messageInput.value.trim() : '';

        // Check if all required fields are valid
        const isNameValid = name.length >= 3;
        const isEmailValid = validateEmail(email);
        const isMessageValid = message.length >= 15;

        // Enable button only if all required fields are valid
        if (isNameValid && isEmailValid && isMessageValid) {
            submitBtn.disabled = false;
        } else {
            submitBtn.disabled = true;
        }
    }

    // --- Contact Form Submission with Web3Forms ---
    if (contactForm) {
        const submitBtn = contactForm.querySelector('button[type="submit"]');

        // Disable button by default
        if (submitBtn) {
            submitBtn.disabled = true;
        }

        // Helper function to disable submit button hover effect
        function disableSubmitHover() {
            if (submitBtn) {
                submitBtn.classList.add('disable-hover');
            }
        }

        // Helper function to enable submit button hover effect
        function enableSubmitHover() {
            if (submitBtn) {
                submitBtn.classList.remove('disable-hover');
            }
        }

        // Real-time validation on input
        const nameInput = document.getElementById('contact-name');
        const emailInput = document.getElementById('contact-email');
        const phoneInput = document.getElementById('contact-phone');
        const messageInput = document.getElementById('contact-message');
        const locationInput = document.getElementById('contact-location');

        // Name validation with shake effect and timeout
        let nameValidationTimeout = null;

        if (nameInput) {
            // Clear timeout and errors when user focuses
            nameInput.addEventListener('focus', () => {
                clearTimeout(nameValidationTimeout);
                nameInput.classList.remove('shake-input');
                clearError('name');
                disableSubmitHover(); // Disable button hover when field is active
            });

            nameInput.addEventListener('input', () => {
                const name = nameInput.value.trim();

                // Clear previous timeout
                clearTimeout(nameValidationTimeout);

                // Remove shake class if exists
                nameInput.classList.remove('shake-input');

                // Clear error if valid OR if empty (no data entered)
                if (name.length >= 3) {
                    clearError('name');
                    nameInput.classList.remove('border-red-500');
                } else if (name.length === 0) {
                    // Field is empty - clear any errors
                    clearError('name');
                    nameInput.classList.remove('border-red-500');
                } else {
                    // User is typing - don't show error or shake while typing
                    clearError('name');
                    nameInput.classList.remove('border-red-500');
                }

                // Check form validity to enable/disable button
                checkFormValidity();
            });

            nameInput.addEventListener('blur', () => {
                // Clear any pending timeout
                clearTimeout(nameValidationTimeout);

                const name = nameInput.value.trim();

                // If field is empty on blur, show shake but no error message
                if (name.length === 0) {
                    nameInput.classList.add('shake-input');
                    // No error message - just visual feedback
                    setTimeout(() => {
                        nameInput.classList.remove('shake-input');
                    }, 500);
                    // Re-enable hover since user didn't enter data
                    enableSubmitHover();
                } else if (name.length < 3) {
                    // Has data but invalid - keep hover disabled
                    nameInput.classList.add('shake-input');
                    showError('name', 'Name must be at least 3 characters');
                } else {
                    // Valid - keep hover disabled (form is in use)
                    clearError('name');
                }
            });

            // Remove shake animation after it completes
            nameInput.addEventListener('animationend', () => {
                if (nameInput.value.trim().length >= 3) {
                    nameInput.classList.remove('shake-input');
                }
            });
        }

        // Email validation with shake effect and timeout
        let emailValidationTimeout = null;

        if (emailInput) {
            // Clear timeout and errors when user focuses
            emailInput.addEventListener('focus', () => {
                clearTimeout(emailValidationTimeout);
                emailInput.classList.remove('shake-input');
                clearError('email');
                disableSubmitHover(); // Disable button hover when field is active
            });

            emailInput.addEventListener('input', () => {
                const email = emailInput.value.trim();

                // Clear previous timeout
                clearTimeout(emailValidationTimeout);

                // Remove shake class if exists
                emailInput.classList.remove('shake-input');

                // Clear error if valid
                if (validateEmail(email)) {
                    clearError('email');
                    emailInput.classList.remove('border-red-500');
                } else if (email.length === 0) {
                    // Field is empty - clear any errors
                    clearError('email');
                    emailInput.classList.remove('border-red-500');
                } else {
                    // User is typing - don't show error or shake while typing
                    clearError('email');
                    emailInput.classList.remove('border-red-500');
                }

                // Check form validity to enable/disable button
                checkFormValidity();
            });

            emailInput.addEventListener('blur', () => {
                // Clear any pending timeout
                clearTimeout(emailValidationTimeout);

                const email = emailInput.value.trim();

                // If field is empty on blur, show shake but no error message
                if (email.length === 0) {
                    emailInput.classList.add('shake-input');
                    // No error message - just visual feedback
                    setTimeout(() => {
                        emailInput.classList.remove('shake-input');
                    }, 500);
                    // Re-enable hover since user didn't enter data
                    enableSubmitHover();
                } else if (!validateEmail(email)) {
                    // Has data but invalid - keep hover disabled
                    emailInput.classList.add('shake-input');
                    showError('email', 'Please enter a valid email address');
                } else {
                    // Valid - keep hover disabled (form is in use)
                    clearError('email');
                }
            });

            // Remove shake animation after it completes
            emailInput.addEventListener('animationend', () => {
                if (validateEmail(emailInput.value.trim())) {
                    emailInput.classList.remove('shake-input');
                }
            });
        }

        // Phone validation with shake effect and timeout
        let phoneValidationTimeout = null;

        if (phoneInput) {
            // Clear timeout and errors when user focuses
            phoneInput.addEventListener('focus', () => {
                clearTimeout(phoneValidationTimeout);
                phoneInput.classList.remove('shake-input');
                clearError('phone');
                disableSubmitHover(); // Disable button hover when field is active
            });

            phoneInput.addEventListener('input', () => {
                const phone = phoneInput.value.trim();

                // Clear previous timeout
                clearTimeout(phoneValidationTimeout);

                // Remove shake class if exists
                phoneInput.classList.remove('shake-input');

                // Clear error if valid
                if (validatePhone(phone)) {
                    clearError('phone');
                    phoneInput.classList.remove('border-red-500');
                } else if (phone.length === 0) {
                    // Field is empty - clear any errors
                    clearError('phone');
                    phoneInput.classList.remove('border-red-500');
                } else {
                    // User is typing - don't show error or shake while typing
                    clearError('phone');
                    phoneInput.classList.remove('border-red-500');
                }
            });

            phoneInput.addEventListener('blur', () => {
                // Clear any pending timeout
                clearTimeout(phoneValidationTimeout);

                const phone = phoneInput.value.trim();
                if (phone.length > 0 && !validatePhone(phone)) {
                    phoneInput.classList.add('shake-input');

                    // Provide specific error message
                    const cleanPhone = phone.replace(/\s/g, '');
                    if (!/^\d+$/.test(cleanPhone.replace(/^\+91/, ''))) {
                        showError('phone', 'Phone number must contain only digits');
                    } else if (cleanPhone.replace(/^\+91/, '').length !== 10) {
                        showError('phone', 'Phone number must be exactly 10 digits');
                    } else if (!/^[6-9]/.test(cleanPhone.replace(/^\+91/, ''))) {
                        showError('phone', 'Phone number must start with 6, 7, 8, or 9');
                    } else {
                        showError('phone', 'Invalid phone number format');
                    }
                } else {
                    clearError('phone');
                }
            });

            // Remove shake animation after it completes
            phoneInput.addEventListener('animationend', () => {
                if (validatePhone(phoneInput.value.trim())) {
                    phoneInput.classList.remove('shake-input');
                }
            });
        }

        // Message/Payload validation with shake effect and timeout
        let messageValidationTimeout = null;

        if (messageInput) {
            // Clear timeout and errors when user focuses
            messageInput.addEventListener('focus', () => {
                clearTimeout(messageValidationTimeout);
                messageInput.classList.remove('shake-input');
                clearError('message');
                disableSubmitHover(); // Disable button hover when field is active
            });

            messageInput.addEventListener('input', () => {
                const message = messageInput.value.trim();

                // Clear previous timeout
                clearTimeout(messageValidationTimeout);

                // Remove shake class if exists
                messageInput.classList.remove('shake-input');

                // Clear error if valid
                if (message.length >= 15) {
                    clearError('message');
                    messageInput.classList.remove('border-red-500');
                } else if (message.length === 0) {
                    // Field is empty - clear any errors
                    clearError('message');
                    messageInput.classList.remove('border-red-500');
                } else {
                    // User is typing - don't show error or shake while typing
                    clearError('message');
                    messageInput.classList.remove('border-red-500');
                }

                // Check form validity to enable/disable button
                checkFormValidity();
            });

            messageInput.addEventListener('blur', () => {
                // Clear any pending timeout
                clearTimeout(messageValidationTimeout);

                const message = messageInput.value.trim();

                // If field is empty on blur, show shake but no error message
                if (message.length === 0) {
                    messageInput.classList.add('shake-input');
                    // No error message - just visual feedback
                    setTimeout(() => {
                        messageInput.classList.remove('shake-input');
                    }, 500);
                    // Re-enable hover since user didn't enter data
                    enableSubmitHover();
                } else if (message.length < 15) {
                    // Has data but invalid - keep hover disabled
                    messageInput.classList.add('shake-input');
                    showError('message', 'Message must be at least 15 characters');
                } else {
                    // Valid - keep hover disabled (form is in use)
                    clearError('message');
                }
            });

            // Remove shake animation after it completes
            messageInput.addEventListener('animationend', () => {
                if (messageInput.value.trim().length >= 15) {
                    messageInput.classList.remove('shake-input');
                }
            });
        }

        // Location field - disable hover on focus
        if (locationInput) {
            locationInput.addEventListener('focus', () => {
                disableSubmitHover();
            });

            locationInput.addEventListener('blur', () => {
                const location = locationInput.value.trim();
                // Re-enable hover if left empty
                if (location.length === 0) {
                    enableSubmitHover();
                }
                // Otherwise keep disabled (form in use)
            });
        }

        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            clearAllErrors();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const btnText = submitBtn.querySelector('span');
            const successMsg = document.getElementById('form-success');

            // Get form values
            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const phone = document.getElementById('contact-phone').value.trim();
            const message = document.getElementById('contact-message').value.trim();

            // Validation
            let isValid = true;

            // Validate Name (required and min 3 characters)
            if (!name) {
                showError('name', 'Name is required');
                document.getElementById('contact-name').classList.add('shake-input');
                isValid = false;
            } else if (name.length < 3) {
                showError('name', 'Name must be at least 3 characters');
                document.getElementById('contact-name').classList.add('shake-input');
                isValid = false;
            }

            // Validate Email (required and format)
            if (!email) {
                showError('email', 'Email is required');
                document.getElementById('contact-email').classList.add('shake-input');
                isValid = false;
            } else if (!validateEmail(email)) {
                showError('email', 'Please enter a valid email address');
                document.getElementById('contact-email').classList.add('shake-input');
                isValid = false;
            }

            // Validate Phone (optional but if provided, must be valid)
            if (phone && !validatePhone(phone)) {
                const phoneField = document.getElementById('contact-phone');
                phoneField.classList.add('shake-input');

                // Provide specific error message
                const cleanPhone = phone.replace(/\s/g, '');
                if (!/^\d+$/.test(cleanPhone.replace(/^\+91/, ''))) {
                    showError('phone', 'Phone number must contain only digits');
                } else if (cleanPhone.replace(/^\+91/, '').length !== 10) {
                    showError('phone', 'Phone number must be exactly 10 digits');
                } else if (!/^[6-9]/.test(cleanPhone.replace(/^\+91/, ''))) {
                    showError('phone', 'Phone number must start with 6, 7, 8, or 9');
                } else {
                    showError('phone', 'Invalid phone number format');
                }
                isValid = false;
            }

            // Validate Message (required and min 15 characters)
            if (!message) {
                showError('message', 'Message is required');
                document.getElementById('contact-message').classList.add('shake-input');
                isValid = false;
            } else if (message.length < 15) {
                showError('message', 'Message must be at least 15 characters');
                document.getElementById('contact-message').classList.add('shake-input');
                isValid = false;
            }

            // Stop if validation fails
            if (!isValid) {
                return;
            }

            // 1. Loading State
            submitBtn.disabled = true;
            if (btnText) btnText.textContent = "[TRANSMITTING...]";

            // 2. Prepare Form Data
            const formData = new FormData(contactForm);

            try {
                // 3. Send to Web3Forms
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                });

                const data = await response.json();

                if (data.success) {
                    // 4. Success State
                    if (successMsg) {
                        successMsg.classList.remove('hidden');
                    }
                    contactForm.reset();
                    clearAllErrors();

                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        if (successMsg) successMsg.classList.add('hidden');
                    }, 5000);
                } else {
                    // Handle error
                    console.error('Form submission error:', data);
                    alert('Transmission failed. Please try again.');
                }
            } catch (error) {
                console.error('Network error:', error);
                alert('Network error. Please check your connection and try again.');
            } finally {
                // 5. Re-enable Button
                submitBtn.disabled = false;
                if (btnText) btnText.textContent = "[TRANSMIT_DATA]";
            }
        });
    }

    // --- AI Hologram Sequence (Triple Transition) ---
    function initAISequence() {
        const container = document.getElementById('ai-face-container');
        if (!container || typeof THREE === 'undefined') return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(renderer.domElement);

        const particleCount = 30000; // Increased to include background waves
        const mainParticleCount = 25000;
        const backgroundWaveCount = 5000;


        const mainGeometry = new THREE.BufferGeometry();
        const eyePositions = new Float32Array(particleCount * 3);
        const globePositions = new Float32Array(particleCount * 3);
        const networkPositions = new Float32Array(particleCount * 3);
        const brainPositions = new Float32Array(particleCount * 3);
        const cellPositions = new Float32Array(particleCount * 3);
        const baseWavePositions = new Float32Array(particleCount * 3);
        const bgWaveInitialPositions = new Float32Array(backgroundWaveCount * 3); // Initial positions for persistent waves

        const eyeColors = new Float32Array(particleCount * 3);
        const globeColors = new Float32Array(particleCount * 3);
        const networkColors = new Float32Array(particleCount * 3);
        const brainColors = new Float32Array(particleCount * 3);
        const cellColors = new Float32Array(particleCount * 3);
        const bgWaveColors = new Float32Array(backgroundWaveCount * 3);

        const colorIris = new THREE.Color(0x00f3ff), colorPupil = new THREE.Color(0x001a1a), colorSclera = new THREE.Color(0x004488);
        const colorGlobe = new THREE.Color(0x00d2ff), colorNetHub = new THREE.Color(0x00f3ff), colorNetLink = new THREE.Color(0x004488);
        const colorBrainBody = new THREE.Color(0x00d2ff), colorCellBody = new THREE.Color(0x00f3ff), colorCellNucleus = new THREE.Color(0xffffff);

        // --- Computation Loops ---
        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            // Eye
            const pType = Math.random();
            if (pType < 0.75) {
                const r = 0.82 + Math.random() * 1.5, theta = Math.random() * Math.PI * 2;
                eyePositions[i3] = Math.cos(theta) * r; eyePositions[i3 + 1] = Math.sin(theta) * r; eyePositions[i3 + 2] = Math.sqrt(Math.max(0, 1 - (eyePositions[i3] ** 2 + eyePositions[i3 + 1] ** 2) / 9)) * 0.6;
                eyeColors[i3] = colorIris.r; eyeColors[i3 + 1] = colorIris.g; eyeColors[i3 + 2] = colorIris.b;
            } else if (pType < 0.85) {
                const r = 0.78 + Math.random() * 0.08, theta = Math.random() * Math.PI * 2;
                eyePositions[i3] = Math.cos(theta) * r; eyePositions[i3 + 1] = Math.sin(theta) * r; eyePositions[i3 + 2] = 0.1;
                eyeColors[i3] = colorPupil.r; eyeColors[i3 + 1] = colorPupil.g; eyeColors[i3 + 2] = colorPupil.b;
            } else {
                const sTheta = Math.random() * Math.PI * 2, sPhi = Math.acos(2 * Math.random() - 1), sR = 2.45;
                eyePositions[i3] = sR * Math.sin(sPhi) * Math.cos(sTheta); eyePositions[i3 + 1] = sR * Math.sin(sPhi) * Math.sin(sTheta); eyePositions[i3 + 2] = sR * Math.cos(sPhi);
                eyeColors[i3] = colorSclera.r; eyeColors[i3 + 1] = colorSclera.g; eyeColors[i3 + 2] = colorSclera.b;
            }
            // Globe
            const phi = Math.acos(-1 + (2 * i) / particleCount), thetaGlobe = Math.sqrt(particleCount * Math.PI) * phi, rGlobe = 2.5;
            globePositions[i3] = rGlobe * Math.sin(phi) * Math.cos(thetaGlobe); globePositions[i3 + 1] = rGlobe * Math.sin(phi) * Math.sin(thetaGlobe); globePositions[i3 + 2] = rGlobe * Math.cos(phi);
            const br = 0.8 + Math.random() * 0.4; globeColors[i3] = colorGlobe.r * br; globeColors[i3 + 1] = colorGlobe.g * br; globeColors[i3 + 2] = colorGlobe.b * br;
            // Waves
            baseWavePositions[i3] = (Math.random() - 0.5) * 22; baseWavePositions[i3 + 1] = (Math.random() - 0.5) * 22; baseWavePositions[i3 + 2] = -7 + (Math.random() - 0.5) * 2;
        }

        // --- Background Waves Setup ---
        const googleColors = [
            new THREE.Color(0x4285F4), // Blue
            new THREE.Color(0xEA4335), // Red
            new THREE.Color(0xFBBC05), // Yellow
            new THREE.Color(0x34A853)  // Green
        ];
        for (let i = 0; i < backgroundWaveCount; i++) {
            const i3 = i * 3;
            // Spread waves across a wider area initially to fill the full hero background
            bgWaveInitialPositions[i3] = (Math.random() - 0.5) * 40;
            bgWaveInitialPositions[i3 + 1] = (Math.random() - 0.5) * 30;
            bgWaveInitialPositions[i3 + 2] = (Math.random() - 0.5) * 15 - 5;

            const col = googleColors[Math.floor(Math.random() * googleColors.length)];
            bgWaveColors[i3] = col.r;
            bgWaveColors[i3 + 1] = col.g;
            bgWaveColors[i3 + 2] = col.b;
        }

        // Network Nodes
        const nodes = []; for (let j = 0; j < 12; j++) nodes.push(new THREE.Vector3((Math.random() - 0.5) * 5, (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 5));
        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3, pType = Math.random();
            let col = colorNetLink;
            if (pType < 0.4) {
                const node = nodes[i % 12], r = Math.pow(Math.random(), 2) * 0.4, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
                networkPositions[i3] = node.x + r * Math.sin(ph) * Math.cos(th); networkPositions[i3 + 1] = node.y + r * Math.sin(ph) * Math.sin(th); networkPositions[i3 + 2] = node.z + r * Math.cos(ph); col = colorNetHub;
            } else {
                const n1 = nodes[i % 12], n2 = nodes[(i + 1) % 12], l = Math.random();
                networkPositions[i3] = n1.x + (n2.x - n1.x) * l; networkPositions[i3 + 1] = n1.y + (n2.y - n1.y) * l; networkPositions[i3 + 2] = n1.z + (n2.z - n1.z) * l;
            }
            networkColors[i3] = col.r; networkColors[i3 + 1] = col.g; networkColors[i3 + 2] = col.b;
        }

        // Brain
        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3, ph = Math.random() * Math.PI * 2, th = Math.acos(2 * Math.random() - 1);
            let rx = 2.4, ry = 1.9, rz = 1.7;
            const folds = 0.15 * Math.sin(ph * 8) * Math.cos(th * 10) + 0.1 * Math.sin(th * 25);
            if (ry * Math.sin(th) * Math.sin(ph) < -0.8) { rx *= 0.6; rz *= 0.6; }
            brainPositions[i3] = rx * Math.sin(th) * Math.cos(ph) * (1 + folds); brainPositions[i3 + 1] = ry * Math.sin(th) * Math.sin(ph) * (1 + folds); brainPositions[i3 + 2] = rz * Math.cos(th) * (1 + folds);
            if (Math.abs(brainPositions[i3]) < 0.1) brainPositions[i3 + 2] += 0.2;
            const v = Math.abs(folds) * 2; brainColors[i3] = colorBrainBody.r + v; brainColors[i3 + 1] = colorBrainBody.g + v; brainColors[i3 + 2] = colorBrainBody.b + v;
        }

        // Cells
        const cellCenters = []; for (let j = 0; j < 18; j++) cellCenters.push(new THREE.Vector3((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6));
        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3, c = cellCenters[i % 18], isN = (i % 20 < 2), r = isN ? Math.random() * 0.15 : 0.3 + Math.random() * 0.4, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
            cellPositions[i3] = c.x + r * Math.sin(ph) * Math.cos(th); cellPositions[i3 + 1] = c.y + r * Math.sin(ph) * Math.sin(th); cellPositions[i3 + 2] = c.z + r * Math.cos(ph);
            const col = isN ? colorCellNucleus : colorCellBody; cellColors[i3] = col.r; cellColors[i3 + 1] = col.g; cellColors[i3 + 2] = col.b;
        }

        mainGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(particleCount * 3), 3));
        mainGeometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(particleCount * 3), 3));

        const material = new THREE.PointsMaterial({ size: 0.013, vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending });
        const points = new THREE.Points(mainGeometry, material); scene.add(points);
        const lensFlareMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff, transparent: true, opacity: 0, wireframe: true, blending: THREE.AdditiveBlending });
        const lensFlare = new THREE.Mesh(new THREE.SphereGeometry(2.6, 30, 30), lensFlareMat); scene.add(lensFlare);

        camera.position.z = 8.5;

        // Adjust camera position based on screen width
        const updateCameraPosition = () => {
            if (window.innerWidth < 768) {
                camera.position.x = 0; // Center on mobile
                camera.position.z = 6.5; // Zoom in on mobile (closer = larger)
            } else {
                camera.position.x = -5.5; // Shift right on desktop
                camera.position.z = 8.5; // Default zoom for desktop
            }
        };
        updateCameraPosition();
        let startTime = Date.now();
        const cycle = 32000;

        function animate() {
            requestAnimationFrame(animate);
            const now = Date.now(), elapsed = (now - startTime) % cycle, n = elapsed / cycle;
            const posAttr = mainGeometry.attributes.position, colAttr = mainGeometry.attributes.color;

            if (n < 0.1) { // 1. Waves -> Eye
                const t = n / 0.1, ease = t * t * (3 - 2 * t);
                for (let i = 0; i < mainParticleCount; i++) {
                    const i3 = i * 3, wx = baseWavePositions[i3], wy = baseWavePositions[i3 + 1], wz = baseWavePositions[i3 + 2] + Math.sin(now * 0.005 + wx * 0.3) * 0.8;
                    posAttr.array[i3] = wx + (eyePositions[i3] - wx) * ease; posAttr.array[i3 + 1] = wy + (eyePositions[i3 + 1] - wy) * ease; posAttr.array[i3 + 2] = wz + (eyePositions[i3 + 2] - wz) * ease;
                    colAttr.array[i3] = eyeColors[i3]; colAttr.array[i3 + 1] = eyeColors[i3 + 1]; colAttr.array[i3 + 2] = eyeColors[i3 + 2];
                }
                material.opacity = t * 0.9;
            } else if (n < 0.2) { // 2. Eye Stable
                const p = Math.sin(now * 0.001) * 0.02;
                for (let i = 0; i < mainParticleCount; i++) {
                    const i3 = i * 3;
                    posAttr.array[i3] = eyePositions[i3] * (1 + p); posAttr.array[i3 + 1] = eyePositions[i3 + 1] * (1 + p); posAttr.array[i3 + 2] = eyePositions[i3 + 2] * (1 + p);
                    colAttr.array[i3] = eyeColors[i3]; colAttr.array[i3 + 1] = eyeColors[i3 + 1]; colAttr.array[i3 + 2] = eyeColors[i3 + 2];
                }
                points.rotation.z += 0.0005; material.opacity = 0.9;
            } else if (n < 0.3) { // 3. Eye -> Globe
                const t = (n - 0.2) / 0.1, ease = t * t * (3 - 2 * t);
                for (let i = 0; i < mainParticleCount; i++) {
                    const i3 = i * 3;
                    posAttr.array[i3] = eyePositions[i3] + (globePositions[i3] - eyePositions[i3]) * ease; posAttr.array[i3 + 1] = eyePositions[i3 + 1] + (globePositions[i3 + 1] - eyePositions[i3 + 1]) * ease; posAttr.array[i3 + 2] = eyePositions[i3 + 2] + (globePositions[i3 + 2] - eyePositions[i3 + 2]) * ease;
                    colAttr.array[i3] = eyeColors[i3] + (globeColors[i3] - eyeColors[i3]) * ease; colAttr.array[i3 + 1] = eyeColors[i3 + 1] + (globeColors[i3 + 1] - eyeColors[i3 + 1]) * ease; colAttr.array[i3 + 2] = eyeColors[i3 + 2] + (globeColors[i3 + 2] - eyeColors[i3 + 2]) * ease;
                }
                lensFlareMat.opacity = t * 0.1; points.rotation.y += 0.005; material.opacity = 0.9;
            } else if (n < 0.4) { // 4. Globe Stable
                for (let i = 0; i < mainParticleCount; i++) {
                    const i3 = i * 3;
                    posAttr.array[i3] = globePositions[i3]; posAttr.array[i3 + 1] = globePositions[i3 + 1]; posAttr.array[i3 + 2] = globePositions[i3 + 2];
                    colAttr.array[i3] = globeColors[i3]; colAttr.array[i3 + 1] = globeColors[i3 + 1]; colAttr.array[i3 + 2] = globeColors[i3 + 2];
                }
                points.rotation.y += 0.008; material.opacity = 0.9; lensFlareMat.opacity = 0.15;
            } else if (n < 0.5) { // 5. Globe -> Network
                const t = (n - 0.4) / 0.1, ease = t * t * (3 - 2 * t);
                for (let i = 0; i < mainParticleCount; i++) {
                    const i3 = i * 3;
                    posAttr.array[i3] = globePositions[i3] + (networkPositions[i3] - globePositions[i3]) * ease; posAttr.array[i3 + 1] = globePositions[i3 + 1] + (networkPositions[i3 + 1] - globePositions[i3 + 1]) * ease; posAttr.array[i3 + 2] = globePositions[i3 + 2] + (networkPositions[i3 + 2] - globePositions[i3 + 2]) * ease;
                    colAttr.array[i3] = globeColors[i3] + (networkColors[i3] - globeColors[i3]) * ease; colAttr.array[i3 + 1] = globeColors[i3 + 1] + (networkColors[i3 + 1] - globeColors[i3 + 1]) * ease; colAttr.array[i3 + 2] = globeColors[i3 + 2] + (networkColors[i3 + 2] - globeColors[i3 + 2]) * ease;
                }
                lensFlareMat.opacity = 0.15 * (1 - t); material.opacity = 0.9;
            } else if (n < 0.547) { // 5.5. Network Rotate (1.5s @ 32s cycle)
                for (let i = 0; i < mainParticleCount; i++) {
                    const i3 = i * 3;
                    posAttr.array[i3] = networkPositions[i3]; posAttr.array[i3 + 1] = networkPositions[i3 + 1]; posAttr.array[i3 + 2] = networkPositions[i3 + 2];
                    colAttr.array[i3] = networkColors[i3]; colAttr.array[i3 + 1] = networkColors[i3 + 1]; colAttr.array[i3 + 2] = networkColors[i3 + 2];
                }
                points.rotation.y += 0.015; material.opacity = 0.9;
            } else if (n < 0.65) { // 6. Network -> Brain + Wave Spread
                const t = (n - 0.547) / 0.103, ease = t * t * (3 - 2 * t);
                for (let i = 0; i < mainParticleCount; i++) {
                    const i3 = i * 3;
                    posAttr.array[i3] = networkPositions[i3] + (brainPositions[i3] - networkPositions[i3]) * ease; posAttr.array[i3 + 1] = networkPositions[i3 + 1] + (brainPositions[i3 + 1] - networkPositions[i3 + 1]) * ease; posAttr.array[i3 + 2] = networkPositions[i3 + 2] + (brainPositions[i3 + 2] - networkPositions[i3 + 2]) * ease;
                    colAttr.array[i3] = networkColors[i3] + (brainColors[i3] - networkColors[i3]) * ease; colAttr.array[i3 + 1] = networkColors[i3 + 1] + (brainColors[i3 + 1] - networkColors[i3 + 1]) * ease; colAttr.array[i3 + 2] = networkColors[i3 + 2] + (brainColors[i3 + 2] - networkColors[i3 + 2]) * ease;
                }
                material.opacity = 0.9;
            } else if (n < 0.8) { // 7. Brain Stable
                const p = Math.sin(now * 0.001) * 0.025;
                for (let i = 0; i < mainParticleCount; i++) {
                    const i3 = i * 3;
                    posAttr.array[i3] = brainPositions[i3] * (1 + p); posAttr.array[i3 + 1] = brainPositions[i3 + 1] * (1 + p); posAttr.array[i3 + 2] = brainPositions[i3 + 2] * (1 + p);
                    colAttr.array[i3] = brainColors[i3]; colAttr.array[i3 + 1] = brainColors[i3 + 1]; colAttr.array[i3 + 2] = brainColors[i3 + 2];
                }
                points.rotation.y += 0.003; material.opacity = 0.9;
            } else if (n < 0.9) { // 8. Brain -> Cells
                const t = (n - 0.8) / 0.1, ease = t * t * (3 - 2 * t);
                for (let i = 0; i < mainParticleCount; i++) {
                    const i3 = i * 3;
                    posAttr.array[i3] = brainPositions[i3] + (cellPositions[i3] - brainPositions[i3]) * ease; posAttr.array[i3 + 1] = brainPositions[i3 + 1] + (cellPositions[i3 + 1] - brainPositions[i3 + 1]) * ease; posAttr.array[i3 + 2] = brainPositions[i3 + 2] + (cellPositions[i3 + 2] - brainPositions[i3 + 2]) * ease;
                    colAttr.array[i3] = brainColors[i3] + (cellColors[i3] - brainColors[i3]) * ease; colAttr.array[i3 + 1] = brainColors[i3 + 1] + (cellColors[i3 + 1] - brainColors[i3 + 1]) * ease; colAttr.array[i3 + 2] = brainColors[i3 + 2] + (cellColors[i3 + 2] - brainColors[i3 + 2]) * ease;
                }
                material.opacity = 0.9;
            } else if (n < 0.96) { // 9. Cells Stable
                for (let i = 0; i < mainParticleCount; i++) {
                    const i3 = i * 3;
                    posAttr.array[i3] = cellPositions[i3] + Math.sin(now * 0.002 + i) * 0.04; posAttr.array[i3 + 1] = cellPositions[i3 + 1] + Math.cos(now * 0.002 + i) * 0.04;
                    colAttr.array[i3] = cellColors[i3]; colAttr.array[i3 + 1] = cellColors[i3 + 1]; colAttr.array[i3 + 2] = cellColors[i3 + 2];
                }
                points.rotation.y += 0.002; material.opacity = 0.9;
            } else { // 10. Dissolve
                const t = (n - 0.96) / 0.04, ease = t * t;
                for (let i = 0; i < mainParticleCount; i++) {
                    const i3 = i * 3, d = (Math.random() - 0.5) * 12 * ease;
                    posAttr.array[i3] += d; posAttr.array[i3 + 1] += d; posAttr.array[i3 + 2] += d;
                }
                material.opacity = 0.9 * (1 - t); if (n > 0.99) { points.rotation.y = 0; points.rotation.z = 0; }
            }

            // --- Persistent Background Waves (Antigravity Theme) ---
            let spreadScale = 1.0;
            if (n > 0.547 && n < 0.75) {
                const spreadT = (n - 0.547) / 0.203;
                spreadScale = 1.0 + spreadT * 5.0; // Expand even more to reach HELLO_WORLD
            } else if (n >= 0.75 && n < 0.96) {
                spreadScale = 6.0;
            } else if (n >= 0.96) {
                spreadScale = 6.0 * (1 - (n - 0.96) / 0.04);
            }

            for (let i = 0; i < backgroundWaveCount; i++) {
                const i3 = (mainParticleCount + i) * 3;
                const i3_bg = i * 3;
                const sx = bgWaveInitialPositions[i3_bg] * spreadScale;
                const sy = bgWaveInitialPositions[i3_bg + 1] * spreadScale;
                const sz = bgWaveInitialPositions[i3_bg + 2] * spreadScale;

                posAttr.array[i3] = sx + Math.sin(now * 0.001 + sx) * 0.5;
                posAttr.array[i3 + 1] = sy + Math.cos(now * 0.0012 + sy) * 0.5;
                posAttr.array[i3 + 2] = sz + Math.sin(now * 0.0008 + sx + sy) * 0.5;


                colAttr.array[i3] = bgWaveColors[i3_bg];
                colAttr.array[i3 + 1] = bgWaveColors[i3_bg + 1];
                colAttr.array[i3 + 2] = bgWaveColors[i3_bg + 2];
            }

            posAttr.needsUpdate = true; colAttr.needsUpdate = true;
            renderer.render(scene, camera);
        }
        animate();
        window.addEventListener('resize', () => {
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
            updateCameraPosition();
        });
    }

    // --- AI Chatbot Logic (Gemini Powered) ---
    const chatToggle = document.getElementById('chat-toggle');
    const chatWindow = document.getElementById('chat-window');
    const chatIcon = document.getElementById('chat-icon');
    const chatClose = document.getElementById('chat-close');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');

    // CONFIGURE OPENAI API KEY HERE
    const OPENAI_API_KEY = ""; // USER: INSERT YOUR OPENAI API KEY HERE

    let isChatOpen = false;

    // Toggle Chat
    function toggleChat(forceClose = false) {
        if (forceClose) {
            isChatOpen = false;
        } else {
            isChatOpen = !isChatOpen;
        }

        if (isChatOpen) {
            chatWindow.classList.remove('scale-0', 'opacity-0', 'pointer-events-none');
            chatWindow.classList.add('scale-100', 'opacity-100', 'pointer-events-auto');
            chatIcon.classList.add('hidden');
            chatClose.classList.remove('hidden');

            // Focus immediately and again after transition for robustness
            chatInput.focus();
            setTimeout(() => chatInput.focus(), 300);
        } else {
            chatWindow.classList.add('scale-0', 'opacity-0', 'pointer-events-none');
            chatWindow.classList.remove('scale-100', 'opacity-100', 'pointer-events-auto');
            chatIcon.classList.remove('hidden');
            chatClose.classList.add('hidden');
        }
    }

    chatToggle.addEventListener('click', () => toggleChat());

    // Close on Escape Key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isChatOpen) {
            toggleChat(true);
        }
    });

    // Helper: Add Message to UI
    function addChatMessage(role, text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `${role}-msg p-3 rounded text-xs leading-relaxed ${role === 'ai' ? 'bg-neon-green/5 border border-neon-green/20 text-gray-300' : 'bg-circuit-blue/5 border border-circuit-blue/20 text-circuit-blue self-end'}`;

        const label = document.createElement('span');
        label.className = `font-bold block mb-1 ${role === 'ai' ? 'text-neon-green' : 'text-circuit-blue'}`;
        label.textContent = role === 'ai' ? '> KEVIN_CORE' : '> USER_INPUT';

        const content = document.createElement('div');
        content.textContent = text;

        msgDiv.appendChild(label);
        msgDiv.appendChild(content);
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Context Gathering (Proactively identifying projects/info)
    function getPortfolioContext() {
        const projects = Array.from(document.querySelectorAll('#projects .circuit-border')).map(p => ({
            title: p.querySelector('h3').textContent,
            desc: p.querySelector('p').textContent,
            tech: Array.from(p.querySelectorAll('.tech-tag, span')).map(s => s.textContent).join(', ')
        }));

        const specs = Array.from(document.querySelectorAll('#about ul li')).map(li => li.innerText).join('\n');

        return `
            Developer Name: Raj
            Role: Full Stack Developer
            Current Projects: ${JSON.stringify(projects)}
            System Specs: ${specs}
            MOB_UPLINK: http://192.168.1.6
            Instruction: You are KEVIN, an AI terminal assistant. Help users navigate Raj's portfolio. When a user says "hello" or greets you, respond with a warm terminal greeting and proactively ask if they need information about projects, skills, or system specs. Be concise, technical, and maintain the "hacker" persona.
        `;
    }

    // ChatGPT API Interaction
    async function askChatGPT(prompt) {
        if (!OPENAI_API_KEY) {
            // Local Simulation Fallback
            return new Promise(resolve => {
                setTimeout(() => {
                    const input = prompt.toLowerCase();
                    if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
                        resolve("GREETINGS_USER_01. I am KEVIN, your digital overseer. ChatGPT integration is active. How can I assist you today? Would you like to analyze Raj's specific projects or retrieve system architecture data?");
                    } else if (input.includes('project')) {
                        resolve("ANALYZING_DRIVES... Founding projects: E-Commerce App, Task Manager, and Portfolio Template. Which one should I detail?");
                    } else if (input.includes('who') || input.includes('you')) {
                        resolve("USER_QUERY_IDENTIFIED: This terminal belongs to RAJ, a Full Stack Developer with 5+ years of experience in React and Node.js.");
                    } else {
                        resolve("COMMAND_NOT_FOUND. I can help with Project Data Retrieval or System Specs Analysis.");
                    }
                }, 1000);
            });
        }

        try {
            const context = getPortfolioContext();
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${OPENAI_API_KEY}`
                },
                body: JSON.stringify({
                    model: "gpt-4o-mini",
                    messages: [
                        { role: "system", content: context },
                        { role: "user", content: prompt }
                    ],
                    temperature: 0.7
                })
            });
            const data = await response.json();
            if (data.error) throw new Error(data.error.message);
            return data.choices[0].message.content;
        } catch (error) {
            console.error("ChatGPT Error:", error);
            return `ERROR: UPLINK_FAILURE. ${error.message}`;
        }
    }

    // Handle Form Submission
    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const text = chatInput.value.trim();
        if (!text) return;

        addChatMessage('user', text);
        chatInput.value = '';

        // Processing Indicator
        const loadingMsg = document.createElement('div');
        loadingMsg.className = 'text-[10px] text-neon-green animate-pulse py-1';
        loadingMsg.textContent = 'CONNECTING_TO_UPLINK...';
        chatMessages.appendChild(loadingMsg);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        const aiResponse = await askChatGPT(text);
        chatMessages.removeChild(loadingMsg);
        addChatMessage('ai', aiResponse);
    });

    initAISequence();

});
