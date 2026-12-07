const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const destinations = [
  {
    id: "bodh",
    name: "Bodh Gaya",
    emoji: "🛕",
    className: "art-bodh",
    image: "images/bodh-gaya.jpg",
    description: "A globally respected Buddhist pilgrimage site associated with the enlightenment of Gautama Buddha."
  },
  {
    id: "nalanda",
    name: "Nalanda",
    emoji: "🏛️",
    className: "art-nalanda",
    image: "images/nalanda.jpg",
    description: "Explore the remains of an ancient centre of learning that attracted students from many regions."
  },
  {
    id: "rajgir",
    name: "Rajgir",
    emoji: "⛰️",
    className: "art-rajgir",
    image: "images/rajgir.jpg",
    description: "A historic town surrounded by scenic hills, known for its cultural and natural attractions."
  },
  {
    id: "vaishali",
    name: "Vaishali",
    emoji: "🏺",
    className: "art-vaishali",
    image: "images/vaishali.jpg",
    description: "An important ancient settlement remembered for its links with early republican traditions and Buddhism."
  }
];

/* Homepage Automatic Destination Slideshow */

const heroSlides = [
  {
    name: "Bodh Gaya",
    subtitle: "The land of enlightenment",
    image: "images/bodh-gaya.jpg",
    alt: "Mahabodhi Temple at Bodh Gaya"
  },
  {
    name: "Nalanda",
    subtitle: "A timeless centre of learning",
    image: "images/nalanda.jpg",
    alt: "Ancient Nalanda University ruins"
  },
  {
    name: "Rajgir",
    subtitle: "Heritage surrounded by hills",
    image: "images/rajgir.jpg",
    alt: "Scenic Rajgir landscape"
  },
  {
    name: "Vaishali",
    subtitle: "A remarkable chapter of ancient India",
    image: "images/vaishali.jpg",
    alt: "Historical site at Vaishali"
  }
];

const heroSlidePhoto = document.querySelector("#heroSlidePhoto");

if (heroSlidePhoto) {

  let heroSlideIndex = 0;
  let heroSlideTimer;

  const heroSlideName = document.querySelector("#heroSlideName");
  const heroSlideSubtitle = document.querySelector("#heroSlideSubtitle");
  const heroSlideCounter = document.querySelector("#heroSlideCounter");
  const heroSlideDots = document.querySelectorAll("[data-hero-slide]");
  const heroSlideshow = document.querySelector(".hero-slideshow");

  function showHeroSlide(index) {

    heroSlideIndex = (index + heroSlides.length) % heroSlides.length;

    const slide = heroSlides[heroSlideIndex];

    heroSlidePhoto.classList.add("is-changing");

    const nextImage = new Image();

    nextImage.onload = () => {

      heroSlidePhoto.src = slide.image;
      heroSlidePhoto.alt = slide.alt;

      heroSlideName.textContent = slide.name;
      heroSlideSubtitle.textContent = slide.subtitle;

      heroSlideCounter.textContent =
        String(heroSlideIndex + 1).padStart(2, "0") + " / 04";

      heroSlideDots.forEach((dot, i) => {
        dot.classList.toggle("active", i === heroSlideIndex);
      });

      requestAnimationFrame(() => {
        heroSlidePhoto.classList.remove("is-changing");
      });
    };

    nextImage.onerror = () => {
      heroSlidePhoto.classList.remove("is-changing");
    };

    nextImage.src = slide.image;
  }

  function restartHeroSlideTimer() {

    clearInterval(heroSlideTimer);

    heroSlideTimer = setInterval(() => {
      showHeroSlide(heroSlideIndex + 1);
    }, 4000);

  }

  document.querySelector("#heroSlidePrev").addEventListener("click", () => {
    showHeroSlide(heroSlideIndex - 1);
    restartHeroSlideTimer();
  });

  document.querySelector("#heroSlideNext").addEventListener("click", () => {
    showHeroSlide(heroSlideIndex + 1);
    restartHeroSlideTimer();
  });

  heroSlideDots.forEach(dot => {

    dot.addEventListener("click", () => {
      showHeroSlide(Number(dot.dataset.heroSlide));
      restartHeroSlideTimer();
    });

  });

  heroSlideshow.addEventListener("mouseenter", () => {
    clearInterval(heroSlideTimer);
  });

  heroSlideshow.addEventListener("mouseleave", restartHeroSlideTimer);

  restartHeroSlideTimer();
}

// 1. Mobile navigation
const menuToggle = $("#menuToggle");
menuToggle.addEventListener("click", () => {
  const open = $("#mainNav").classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
$$(".main-nav a").forEach(link => link.addEventListener("click", () => $("#mainNav").classList.remove("open")));

// 2. Search + 3. Category filters
let activeFilter = "all";
function filterDestinations() {
  const query = $("#destinationSearch").value.trim().toLowerCase();
  let visible = 0;
  $$(".destination-card").forEach(card => {
    const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
    const matchesQuery = (card.dataset.search + " " + card.innerText).toLowerCase().includes(query);
    card.hidden = !(matchesCategory && matchesQuery);
    if (!card.hidden) visible++;
  });
  $("#emptyState").hidden = visible !== 0;
}
$("#destinationSearch").addEventListener("input", filterDestinations);
$$(".filter-btn").forEach(btn => btn.addEventListener("click", () => {
  $$(".filter-btn").forEach(item => item.classList.remove("active"));
  btn.classList.add("active"); activeFilter = btn.dataset.filter; filterDestinations();
}));

// 4. Image gallery + 5. Lightbox + 6. Slideshow
let galleryIndex = 0, slideTimer = null;
const modal = $("#galleryModal"), modalArt = $("#modalArt");
function showGallery(index) {
  galleryIndex = (index + destinations.length) % destinations.length;

  const item = destinations[galleryIndex];

  const photo = $("#modalPhoto");

  photo.src = item.image;
  photo.alt = item.name + ", Bihar";

  modalArt.className = "modal-art";

  $("#modalCaption").textContent =
    item.name.toUpperCase() + " · BIHAR";

  modal.hidden = false;
}
$$("[data-gallery]").forEach(tile => tile.addEventListener("click", () => showGallery(Number(tile.dataset.gallery))));
$("#modalClose").addEventListener("click", () => modal.hidden = true);
$("#modalPrev").addEventListener("click", () => showGallery(galleryIndex - 1));
$("#modalNext").addEventListener("click", () => showGallery(galleryIndex + 1));
modal.addEventListener("click", e => { if (e.target === modal) modal.hidden = true; });
document.addEventListener("keydown", e => { if (e.key === "Escape") modal.hidden = true; });
function moveSlide(step) { showGallery(galleryIndex + step); }
$("#prevSlide").addEventListener("click", () => moveSlide(-1));
$("#nextSlide").addEventListener("click", () => moveSlide(1));
$("#autoSlide").addEventListener("click", () => {
  if (slideTimer) { clearInterval(slideTimer); slideTimer = null; $("#autoSlide").textContent = "▶"; $("#autoSlide").title = "Play slideshow"; }
  else { showGallery(galleryIndex); slideTimer = setInterval(() => moveSlide(1), 2500); $("#autoSlide").textContent = "Ⅱ"; $("#autoSlide").title = "Pause slideshow"; }
});

// 7. Audio player with local file upload
let audioObjectUrl = null;
$("#audioUpload").addEventListener("change", e => {
  const file = e.target.files[0]; if (!file) return;
  if (audioObjectUrl) URL.revokeObjectURL(audioObjectUrl);
  audioObjectUrl = URL.createObjectURL(file);
  $("#audioPlayer").src = audioObjectUrl;
  $("#audioStatus").textContent = "Ready: " + file.name;
  $("#audioPlayer").load();
});

// 9. Dark / light mode
$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  $("#themeToggle").textContent = isDark ? "☀" : "☾";
  localStorage.setItem("be-theme", isDark ? "dark" : "light");
});
if (localStorage.getItem("be-theme") === "dark") { document.body.classList.add("dark"); $("#themeToggle").textContent = "☀"; }

// 10. Font-size controller
let fontScale = 1;
function setFontScale() { document.documentElement.style.setProperty("--font-scale", fontScale); }
$("#fontUp").addEventListener("click", () => { fontScale = Math.min(1.2, +(fontScale + .05).toFixed(2)); setFontScale(); });
$("#fontDown").addEventListener("click", () => { fontScale = Math.max(.9, +(fontScale - .05).toFixed(2)); setFontScale(); });

// 11. Language selector (English / Hindi for key interface labels)
const translations = {
  en: {navHome:"Home",navPlaces:"Destinations",navCulture:"Culture",navGallery:"Gallery",navMedia:"Media",navQuiz:"Quiz",heroEyebrow:"A JOURNEY THROUGH THE HEART OF INDIA",heroTitle:'Discover the soul<br><em>of Bihar.</em>',heroDescription:"Explore ancient wisdom, remarkable places and living traditions through an interactive multimedia journey.",exploreButton:'Explore destinations <span>↗</span>',discoverCulture:"Discover our culture",yearsHistory:"years of history",districts:"districts",stories:"stories to discover",introStrip:"From the birthplace of knowledge to landscapes rich with stories — Bihar welcomes you.",placesTitle:'Places with a <em>story.</em>',placesNote:"Search and filter a few remarkable destinations across Bihar.",cultureTitle:'A culture woven<br>with <em>colour.</em>',cultureDescription:"Bihar's identity lives in its art, festivals, food, music and the warmth of its people. Every tradition carries a story from one generation to the next.",galleryTitle:'See Bihar <em>closer.</em>',mediaTitle:'A richer way to <em>experience.</em>',quizTitle:'How well do you<br>know <em>Bihar?</em>',readMore:"Discover place ↗"},
  hi: {navHome:"होम",navPlaces:"पर्यटन स्थल",navCulture:"संस्कृति",navGallery:"गैलरी",navMedia:"मीडिया",navQuiz:"प्रश्नोत्तरी",heroEyebrow:"भारत के हृदय की एक यात्रा",heroTitle:'बिहार की आत्मा<br><em>को जानें।</em>',heroDescription:"इंटरैक्टिव मल्टीमीडिया यात्रा के माध्यम से प्राचीन ज्ञान, अद्भुत स्थानों और जीवंत परंपराओं को जानें।",exploreButton:'स्थल देखें <span>↗</span>',discoverCulture:"हमारी संस्कृति जानें",yearsHistory:"वर्षों का इतिहास",districts:"जिले",stories:"कहानियाँ",introStrip:"ज्ञान की धरती से कहानियों से भरे नज़ारों तक — बिहार आपका स्वागत करता है।",placesTitle:'कहानियों वाले <em>स्थान।</em>',placesNote:"बिहार के कुछ शानदार स्थान खोजें और फ़िल्टर करें।",cultureTitle:'रंगों में बुनी<br><em>संस्कृति।</em>',cultureDescription:"बिहार की पहचान इसकी कला, त्योहारों, भोजन, संगीत और लोगों की आत्मीयता में बसती है।",galleryTitle:'बिहार को <em>करीब से देखें।</em>',mediaTitle:'अनुभव करने का <em>नया तरीका।</em>',quizTitle:'आप बिहार को<br><em>कितना जानते हैं?</em>',readMore:"स्थान देखें ↗"}
};
$("#languageSelect").addEventListener("change", e => {
  const lang = translations[e.target.value];
  $$("[data-i18n]").forEach(el => { const key = el.dataset.i18n; if (lang[key]) el.innerHTML = lang[key]; });
  document.documentElement.lang = e.target.value;
});

// 12. Text-to-speech
function speak(text) {
  if (!("speechSynthesis" in window)) { toast("Text-to-speech is not supported in this browser."); return; }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = $("#languageSelect").value === "hi" ? "hi-IN" : "en-IN";
  window.speechSynthesis.speak(utterance);
}

/* Interactive Destination Details Popup */

const placeDetails = {
  bodh: {
    fact: "The Mahabodhi Temple Complex is a UNESCO World Heritage Site.",
    bestTime: "October to March, when the weather is generally cooler.",
    attractions: "Mahabodhi Temple, Great Buddha Statue and the Bodhi Tree."
  },
  nalanda: {
    fact: "Nalanda was one of the world's great ancient centres of learning.",
    bestTime: "October to March, when the weather is generally cooler.",
    attractions: "Nalanda Mahavihara ruins, Nalanda Archaeological Museum and Hiuen Tsang Memorial Hall."
  },
  rajgir: {
    fact: "Rajgir has historical connections with both Buddhism and Jainism.",
    bestTime: "October to March, when the weather is generally cooler.",
    attractions: "Vishwa Shanti Stupa, Venu Vana and Rajgir hills."
  },
  vaishali: {
    fact: "Vaishali is remembered for its ancient republican traditions and connections with Buddhism and Jainism.",
    bestTime: "October to March, when the weather is generally cooler.",
    attractions: "Ashokan Pillar, Buddha Stupa and Vaishali Museum."
  }
};

const placeModal = document.querySelector("#placeModal");

if (placeModal) {
  const modalTitle = document.querySelector("#placeModalTitle");
  const modalPhoto = document.querySelector("#placeModalPhoto");
  const modalDescription = document.querySelector("#placeModalDescription");
  const modalFact = document.querySelector("#placeModalFact");
  const modalBestTime = document.querySelector("#placeModalBestTime");
  const modalAttractions = document.querySelector("#placeModalAttractions");
  const modalClose = document.querySelector("#placeModalClose");
  const readAloudButton = document.querySelector("#placeReadAloud");

  let previousPlaceButton = null;
  let currentPlaceText = "";

  function openPlaceModal(button) {
    const place = destinations.find(
      item => item.id === button.dataset.place
    );

    const details = placeDetails[button.dataset.place];

    if (!place || !details) return;

    previousPlaceButton = button;

    modalTitle.textContent = place.name;
    modalPhoto.src = place.image;
    modalPhoto.alt = place.name + " in Bihar";
    modalDescription.textContent = place.description;
    modalFact.textContent = details.fact;
    modalBestTime.textContent = details.bestTime;
    modalAttractions.textContent = details.attractions;

    currentPlaceText =
      place.name + ". " +
      place.description + " " +
      "Interesting fact: " + details.fact + " " +
      "Best time to visit: " + details.bestTime + " " +
      "Nearby attractions: " + details.attractions;

    placeModal.hidden = false;
    document.body.style.overflow = "hidden";

    modalClose.focus();
  }

  function closePlaceModal() {
    placeModal.hidden = true;
    document.body.style.overflow = "";

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    if (previousPlaceButton) {
      previousPlaceButton.focus();
    }
  }

  document.querySelectorAll(".read-more").forEach(button => {
    button.addEventListener("click", () => {
      openPlaceModal(button);
    });
  });

  modalClose.addEventListener("click", closePlaceModal);

  placeModal.addEventListener("click", event => {
    if (event.target === placeModal) {
      closePlaceModal();
    }
  });

  readAloudButton.addEventListener("click", () => {
    if (currentPlaceText) {
      speak(currentPlaceText);
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !placeModal.hidden) {
      closePlaceModal();
    }
  });
}

// 13. Interactive quiz
const questions = [
  {q:"Which place is associated with the enlightenment of Gautama Buddha?",a:["Nalanda","Bodh Gaya","Vaishali","Patna"],correct:1,why:"Bodh Gaya is traditionally associated with the Buddha's enlightenment."},
  {q:"Which famous folk art is associated with Bihar?",a:["Warli","Madhubani","Pattachitra","Phad"],correct:1,why:"Madhubani painting is a well-known folk art tradition of the Mithila region."},
  {q:"Nalanda is especially remembered as an ancient centre of what?",a:["Shipbuilding","Learning","Mining","Textile trade"],correct:1,why:"Nalanda was a renowned ancient centre of learning."},
  {q:"Chhath Puja is primarily associated with worship of which celestial body?",a:["Moon","Mars","Sun","Venus"],correct:2,why:"Chhath is a festival dedicated to the Sun."},
  {q:"Litti-chokha is best known as a dish from which Indian state?",a:["Bihar","Kerala","Punjab","Assam"],correct:0,why:"Litti-chokha is a much-loved traditional dish associated with Bihar."}
];
let questionIndex = 0, score = 0, answered = false;
function renderQuestion() {
  const q = questions[questionIndex]; answered = false;
  $("#questionCount").textContent = `QUESTION ${questionIndex+1} / ${questions.length}`;
  $("#quizScore").textContent = `SCORE: ${score}`;
  $("#progressFill").style.width = `${(questionIndex+1)/questions.length*100}%`;
  $("#questionText").textContent = q.q; $("#quizFeedback").textContent = "";
  $("#quizNext").disabled = true; $("#quizNext").textContent = questionIndex === questions.length-1 ? "See results →" : "Next question →";
  $("#answerList").innerHTML = "";
  q.a.forEach((answer,i) => {
    const button = document.createElement("button"); button.className = "answer-option"; button.textContent = answer;
    button.addEventListener("click", () => chooseAnswer(i, button)); $("#answerList").appendChild(button);
  });
}
function chooseAnswer(choice, selected) {
  if (answered) return; answered = true;
  const q = questions[questionIndex], options = $$(".answer-option");
  options.forEach((btn,i) => { btn.disabled = true; if (i === q.correct) btn.classList.add("correct"); });
  if (choice === q.correct) { score++; selected.classList.add("correct"); $("#quizFeedback").textContent = "Correct! " + q.why; }
  else { selected.classList.add("wrong"); $("#quizFeedback").textContent = "Not quite. " + q.why; }
  $("#quizScore").textContent = `SCORE: ${score}`; $("#quizNext").disabled = false;
}
$("#quizNext").addEventListener("click", () => {
  if (!answered) return;
  if (questionIndex < questions.length-1) { questionIndex++; renderQuestion(); }
  else {
    $("#questionCount").textContent = "QUIZ COMPLETE"; $("#progressFill").style.width = "100%";
    $("#questionText").textContent = `You scored ${score} out of ${questions.length}!`;
    $("#answerList").innerHTML = `<p>${score >= 4 ? "Excellent work — you know Bihar well!" : "Good effort! Explore the website and try again."}</p>`;
    $("#quizFeedback").textContent = "Your result is ready.";
    $("#quizNext").textContent = "Try again"; $("#quizNext").disabled = false;
    $("#quizNext").onclick = () => { questionIndex = 0; score = 0; $("#quizNext").onclick = null; renderQuestion(); };
  }
});
renderQuestion();

// 14. Back-to-top control
const backToTop = $("#backToTop");
window.addEventListener("scroll", () => backToTop.classList.toggle("visible", window.scrollY > 450));
backToTop.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));

// 15. Small toast notification helper
let toastTimer;
function toast(message) {
  const el = $("#toast"); el.textContent = message; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 4200);
}

/* Interactive Culture Cards */
const cultureDetails = {
  madhubani: {
    title: "Madhubani Painting",
    icon: "🎨",
    image: "images/madhubani.jpg",
    description:
      "Madhubani painting is a traditional folk art associated with the Mithila region of Bihar. Artists use detailed lines, geometric patterns and colourful designs to represent nature, festivals and everyday life.",
    fact:
      "Madhubani art is also known as Mithila painting."
  },

  chhath: {
    title: "Chhath Puja",
    icon: "🌅",
    image: "images/chhath.jpg",
    description:
      "Chhath Puja is an important festival celebrated in Bihar and other parts of India. Devotees offer prayers to the Sun and Chhathi Maiya, often gathering near rivers and water bodies.",
    fact:
      "Devotees offer prayers to the setting Sun as well as the rising Sun."
  },

  cuisine: {
    title: "Bihari Cuisine",
    icon: "🍲",
    image: "images/litti-chokha.jpg",
    description:
      "Bihari cuisine is known for its regional flavours and traditional recipes. Popular foods include litti-chokha, sattu preparations, thekua and many seasonal dishes.",
    fact:
      "Litti is traditionally served with chokha, made using vegetables such as roasted eggplant or potato."
  },

  bidesia: {
    title: "Bidesia Folk Theatre",
    icon: "🎭",
    image: "images/bidesia.jpg",
    description:
      "Bidesia is a popular folk theatre tradition of Bihar. Its performances explore themes such as migration, family, society and everyday life through acting, music and dance.",
    fact:
      "Bidesia is strongly associated with the playwright and performer Bhikhari Thakur."
  }
};

const cultureModal = document.querySelector("#cultureModal");

if (cultureModal) {

  const cultureModalTitle = document.querySelector("#cultureModalTitle");
  const cultureModalIcon = document.querySelector("#cultureModalIcon");
  const cultureModalPhoto = document.querySelector("#cultureModalPhoto");
  const cultureModalDescription = document.querySelector("#cultureModalDescription");
  const cultureModalFact = document.querySelector("#cultureModalFact");
  const cultureModalClose = document.querySelector("#cultureModalClose");

  let previousCultureCard = null;

  function openCultureModal(card) {

    const key = card.dataset.culture;
    const item = cultureDetails[key];

    if (!item) return;

    previousCultureCard = card;

    cultureModalTitle.textContent = item.title;
    if (item.image) {
      cultureModalPhoto.src = item.image;
      cultureModalPhoto.hidden = false;
      cultureModalIcon.hidden = true;
    } else {
      cultureModalPhoto.hidden = true;
      cultureModalIcon.hidden = false;
      cultureModalIcon.textContent = item.icon;
    }
    cultureModalDescription.textContent = item.description;
    cultureModalFact.textContent = item.fact;

    cultureModal.hidden = false;
    document.body.style.overflow = "hidden";

    cultureModalClose.focus();
  }

  function closeCultureModal() {

    cultureModal.hidden = true;
    document.body.style.overflow = "";

    if (previousCultureCard) {
      previousCultureCard.focus();
    }
  }

  document.querySelectorAll("[data-culture]").forEach(card => {

    card.addEventListener("click", () => {
      openCultureModal(card);
    });

    card.addEventListener("keydown", event => {

      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openCultureModal(card);
      }

    });

  });

  cultureModalClose.addEventListener("click", closeCultureModal);

  cultureModal.addEventListener("click", event => {
    if (event.target === cultureModal) {
      closeCultureModal();
    }
  });

  document.addEventListener("keydown", event => {

    if (event.key === "Escape" && !cultureModal.hidden) {
      closeCultureModal();
    }

  });

}

const mapElement = document.getElementById("biharMap");

if (mapElement && typeof L !== "undefined") {

    const biharMap = L.map("biharMap").setView([25.8, 85.3], 7);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(biharMap);

    const destinations = [
        {
            name: "Bodh Gaya",
            coordinates: [24.695, 84.991],
            description: "A famous Buddhist pilgrimage destination, home to the Mahabodhi Temple."
        },
        {
            name: "Nalanda",
            coordinates: [25.136, 85.443],
            description: "Known for the ancient Nalanda University and its historic ruins."
        },
        {
            name: "Rajgir",
            coordinates: [25.028, 85.42],
            description: "A historic destination surrounded by scenic hills."
        },
        {
            name: "Vaishali",
            coordinates: [25.99, 85.13],
            description: "An important ancient historical and archaeological site."
        },
        {
            name: "Patna",
            coordinates: [25.594, 85.137],
            description: "The capital city of Bihar, rich in history and culture."
        }
    ];
    destinations.forEach(destination => {
        L.marker(destination.coordinates)
            .addTo(biharMap)
            .bindPopup(`
                <h3>${destination.name}</h3>
                <p>${destination.description}</p>
            `);
    });
}

const historyTimeline = document.getElementById("historyTimeline");

if (historyTimeline) {
    const timelineButtons = historyTimeline.querySelectorAll(".timeline-trigger");

    timelineButtons.forEach(button => {
        button.addEventListener("click", () => {
            const detailId = button.getAttribute("aria-controls");
            const detail = document.getElementById(detailId);

            const isExpanded =
                button.getAttribute("aria-expanded") === "true";

            timelineButtons.forEach(otherButton => {
                const otherId = otherButton.getAttribute("aria-controls");
                const otherDetail = document.getElementById(otherId);

                otherButton.setAttribute("aria-expanded", "false");
                otherDetail.hidden = true;

                const otherToggle =
                    otherButton.querySelector(".timeline-toggle");

                otherToggle.textContent = "Explore this period ↗";
            });

            if (!isExpanded) {
                button.setAttribute("aria-expanded", "true");
                detail.hidden = false;

                const toggle = button.querySelector(".timeline-toggle");
                toggle.textContent = "Close this period ↑";
            }
        });
    });
}
