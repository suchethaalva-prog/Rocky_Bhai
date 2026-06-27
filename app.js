document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // NAVIGATION & HEADER LOGIC
    // ==========================================================================
    const header = document.querySelector('.header');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-link');

    // Header scroll background effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when link is clicked & highlight active section
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            
            navItems.forEach(link => link.classList.remove('active'));
            item.classList.add('active');
        });
    });

    // Scroll spy: Update active navigation link based on scroll position
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 120)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    // ==========================================================================
    // SCROLL REVEAL ANIMATIONS
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ==========================================================================
    // LEDGER METRICS COUNTER ANIMATION
    // ==========================================================================
    const counters = document.querySelectorAll('.counter');
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000; // 2 seconds animation
                const stepTime = Math.max(Math.floor(duration / target), 15);
                let currentCount = 0;
                
                // Calculate step increments to keep smooth timing
                const increment = Math.ceil(target / (duration / stepTime));

                const timer = setInterval(() => {
                    currentCount += increment;
                    if (currentCount >= target) {
                        counter.innerText = target.toLocaleString();
                        clearInterval(timer);
                    } else {
                        counter.innerText = currentCount.toLocaleString();
                    }
                }, stepTime);

                observer.unobserve(counter);
            }
        });
    }, {
        threshold: 0.5
    });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

    // ==========================================================================
    // VOICE OF KGF: QUOTES GENERATOR
    // ==========================================================================
    const quoteList = [
        {
            text: "Violence... Violence... Violence! I don't like it. I avoid. But, Violence likes me! I can't avoid!",
            context: "Delivered during the epic police station takeover scene."
        },
        {
            text: "If you think you are bad, I am your dad.",
            context: "Delivered to Andrews and Shetty's henchmen in the Mumbai docks."
        },
        {
            text: "Gangsters come with a gang... A monster comes alone.",
            context: "Warning delivered to the coalition gangsters prior to the border clash."
        },
        {
            text: "History says powerful people come from powerful places. History was wrong. Powerful people make places powerful!",
            context: "The iconic narration introducing the global weight of the Narachi Empire."
        },
        {
            text: "Ghaayal sher ki saansein uski dahaad se bhi zyada khaufnaak hoti hain.",
            context: "Warning spoken to his adversaries during his recovery."
        },
        {
            text: "If you stand between me and my gold, I will not hesitate to rewrite the maps of this country.",
            context: "Delivered to Prime Minister Ramika Sen inside the Parliament."
        },
        {
            text: "Gangsters are not born, they are made. But a king is chosen by his people, not his gun.",
            context: "Rocky's speech to the miners of Narachi."
        }
    ];

    const quoteText = document.getElementById('quote-text');
    const quoteContext = document.getElementById('quote-context');
    const nextQuoteBtn = document.getElementById('next-quote-btn');
    const quoteCard = document.querySelector('.quote-display-card');
    let lastQuoteIndex = -1;

    nextQuoteBtn.addEventListener('click', () => {
        // Find a random index different from the last one
        let randomIndex = Math.floor(Math.random() * quoteList.length);
        while (randomIndex === lastQuoteIndex) {
            randomIndex = Math.floor(Math.random() * quoteList.length);
        }
        lastQuoteIndex = randomIndex;
        const selectedQuote = quoteList[randomIndex];

        // Apply shake & glow animation
        quoteCard.classList.add('shake-element', 'glow-element');
        quoteText.style.opacity = 0;
        quoteContext.style.opacity = 0;

        setTimeout(() => {
            quoteText.innerText = `"${selectedQuote.text}"`;
            quoteContext.innerText = selectedQuote.context;
            quoteText.style.opacity = 1;
            quoteContext.style.opacity = 1;
        }, 150);

        // Remove animation classes after completion so they can be re-triggered
        setTimeout(() => {
            quoteCard.classList.remove('shake-element', 'glow-element');
        }, 400);
    });

    // ==========================================================================
    // ACCURACY VERIFICATION STATION (QUIZ LOGIC)
    // ==========================================================================
    const quizData = [
        {
            question: "Is the character of Rocky Bhai based on a real-life person?",
            options: [
                { text: "Yes, he is a 100% accurate biographical depiction of a KGF owner.", isCorrect: false },
                { text: "No, he is entirely fictional, though his Robin Hood legend shares similarities with local outlaw Rowdy Thangam.", isCorrect: true },
                { text: "Yes, he is based on a real politician who owned KGF in the 1980s.", isCorrect: false }
            ],
            explanation: "Rocky Bhai is a fictional character created by director Prashanth Neel. He is a cinematic mashup of typical 70s-80s angry-young-man archetypes (modeled after Amitabh Bachchan's films) and mythological themes like Karna from the Mahabharata. Although his Robin Hood image resembles real outlaw Rowdy Thangam, the director explicitly denied any direct biographical connection."
        },
        {
            question: "Is the Kolar Gold Fields (K.G.F) a real location in India?",
            options: [
                { text: "No, it is a completely imaginary country created for the movie franchise.", isCorrect: false },
                { text: "Yes, it is a real gold-mining region in the Kolar district of Karnataka.", isCorrect: true },
                { text: "Yes, but it is located in Mumbai, not Karnataka.", isCorrect: false }
            ],
            explanation: "Kolar Gold Fields (KGF) is a real mining area in Karnataka. It was one of the premier gold mines in India, operated by British firms and later nationalized. It produced huge wealth for over 120 years before shutting down in 2001 because gold deposits were running low and extraction became too expensive."
        },
        {
            question: "Did a female Prime Minister named 'Ramika Sen' order a military raid on KGF in 1982?",
            options: [
                { text: "Yes, historical archives verify Prime Minister Ramika Sen's military records.", isCorrect: false },
                { text: "No, Ramika Sen is fictional, but her character is inspired by real PM Indira Gandhi and her historic crackdowns.", isCorrect: true },
                { text: "No, India never had a female Prime Minister in the 1980s.", isCorrect: false }
            ],
            explanation: "Ramika Sen is a fictional character. However, her aggressive leadership style, iron-fisted governance, and deployment of military forces closely mirror real-life Prime Minister Indira Gandhi, who ruled during the early 1980s and was known for ordering direct military actions like Operation Blue Star."
        },
        {
            question: "Who was 'Rowdy Thangam' in real KGF history?",
            options: [
                { text: "He was a notorious outlaw in KGF in the 90s, known for his Robin Hood reputation among miners.", isCorrect: true },
                { text: "He was the real British engineer who first discovered gold in Kolar.", isCorrect: false },
                { text: "He was Rocky's real-life son who survived the ship sinking.", isCorrect: false }
            ],
            explanation: "Rowdy Thangam was a real-life gangster active in KGF during the 1990s. He led Pouli's Gang (named after his mother) and smuggled gold. Locals often saw him as a Robin Hood figure because he distributed wealth to poor miners. His mother actually filed a petition to stall KGF: Chapter 2, claiming the movie negatively represented her son's legacy."
        },
        {
            question: "Did Rocky actually smuggle Soviet DShK machine guns and control global mafia cartels?",
            options: [
                { text: "Yes, historical intelligence reports from the Cold War confirm these details.", isCorrect: false },
                { text: "No, the global arms smuggling and high-caliber combat are cinematic exaggerations to elevate the film's scale.", isCorrect: true },
                { text: "Yes, Shetty supplied the DShK heavy weapons from local Bombay warehouses.", isCorrect: false }
            ],
            explanation: "The global arms smuggling deals, international cartel shootouts in Dubai, and the deployment of massive Soviet DShK heavy weaponry ('Khalaas') are 100% fictional cinematic action. Real-world gold smugglers in KGF operated on a local/regional level and used basic small arms, eventually getting halted by regional state police rather than navy fleets."
        }
    ];

    let currentQuestionIndex = 0;
    let score = 0;

    const questionNum = document.getElementById('question-num');
    const questionText = document.getElementById('question-text');
    const quizOptions = document.getElementById('quiz-options');
    const explanationBox = document.getElementById('quiz-explanation-box');
    const explanationStatus = document.getElementById('explanation-status');
    const statusText = document.getElementById('status-text');
    const explanationText = document.getElementById('explanation-text');
    const nextQuestionBtn = document.getElementById('next-question-btn');
    const quizCard = document.getElementById('quiz-card');
    const finalScoreBox = document.getElementById('quiz-final-score');
    const scoreVal = document.getElementById('score-val');
    const totalVal = document.getElementById('total-val');
    const scoreGrade = document.getElementById('score-grade');
    const restartQuizBtn = document.getElementById('restart-quiz-btn');
    const quizProgressBar = document.getElementById('quiz-progress');

    // Load question function
    function loadQuestion() {
        // Reset state
        explanationBox.classList.add('hidden');
        quizCard.classList.remove('hidden');
        finalScoreBox.classList.add('hidden');
        
        const currentQuestion = quizData[currentQuestionIndex];
        
        // Progress bar
        const progressPercentage = ((currentQuestionIndex) / quizData.length) * 100;
        quizProgressBar.style.width = `${progressPercentage || 5}%`;

        // Text
        questionNum.innerText = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
        questionText.innerText = currentQuestion.question;
        
        // Options
        quizOptions.innerHTML = '';
        currentQuestion.options.forEach(option => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerHTML = `<span>${option.text}</span> <i class="far fa-circle"></i>`;
            btn.addEventListener('click', () => selectOption(btn, option));
            quizOptions.appendChild(btn);
        });
    }

    // Select Option function
    function selectOption(selectedBtn, option) {
        const optionButtons = quizOptions.querySelectorAll('.option-btn');
        
        // Disable all buttons immediately
        optionButtons.forEach(btn => btn.classList.add('disabled'));

        const currentQuestion = quizData[currentQuestionIndex];

        // Check if correct
        if (option.isCorrect) {
            selectedBtn.classList.add('selected-correct');
            selectedBtn.querySelector('i').className = 'fas fa-check-circle';
            statusText.innerText = "ACCURATE!";
            explanationStatus.querySelector('i').className = 'fas fa-check-circle correct-icon';
            score++;
        } else {
            selectedBtn.classList.add('selected-incorrect');
            selectedBtn.querySelector('i').className = 'fas fa-times-circle';
            statusText.innerText = "CINEMATIC MYTH!";
            explanationStatus.querySelector('i').className = 'fas fa-times-circle incorrect-icon';
            
            // Highlight the correct option
            optionButtons.forEach((btn, idx) => {
                if (currentQuestion.options[idx].isCorrect) {
                    btn.classList.add('selected-correct');
                    btn.querySelector('i').className = 'fas fa-check-circle';
                }
            });
        }

        // Show Explanation
        explanationText.innerText = currentQuestion.explanation;
        explanationBox.classList.remove('hidden');
    }

    // Next Question Button handler
    nextQuestionBtn.addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            loadQuestion();
        } else {
            showFinalScore();
        }
    });

    // Show Final Score
    function showFinalScore() {
        quizProgressBar.style.width = '100%';
        quizCard.classList.add('hidden');
        explanationBox.classList.add('hidden');
        finalScoreBox.classList.remove('hidden');

        scoreVal.innerText = score;
        totalVal.innerText = quizData.length;

        // Grade assignments
        if (score === quizData.length) {
            scoreGrade.innerText = "GRADE: NARACHI SCHOLAR (100% ACCURATE)";
        } else if (score >= 3) {
            scoreGrade.innerText = "GRADE: KGF OUTLAW (70% - 90% ACCURATE)";
        } else {
            scoreGrade.innerText = "GRADE: SHETTY'S HENCHMAN (BELOW 50% ACCURATE)";
        }
    }

    // Restart Quiz
    restartQuizBtn.addEventListener('click', () => {
        currentQuestionIndex = 0;
        score = 0;
        loadQuestion();
    });

    // Initialize Quiz
    loadQuestion();
});
