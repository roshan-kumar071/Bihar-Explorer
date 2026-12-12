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
      const subtitleKey = ["heroSubtitleBodh", "heroSubtitleNalanda", "heroSubtitleRajgir", "heroSubtitleVaishali"][heroSlideIndex];
heroSlideSubtitle.textContent = translations[languageSelect.value][subtitleKey];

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
  $("#audioStatus").textContent = translations[languageSelect.value].audioReady + file.name;
  $("#audioPlayer").load();
});

// 8. Video player with local file upload
let videoObjectUrl = null;

$("#videoUpload").addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;

  if (videoObjectUrl) URL.revokeObjectURL(videoObjectUrl);

  videoObjectUrl = URL.createObjectURL(file);
  $("#videoPlayer").src = videoObjectUrl;

  $("#videoStatus").textContent =
    translations[languageSelect.value].videoReady + file.name;

  $("#videoPlayer").load();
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

const translations = {
  en: {
    navHome: "Home",
    navPlaces: "Destinations",
    navCulture: "Culture",
    navGallery: "Gallery",
    navMedia: "Media",
    navQuiz: "Quiz",
    heroEyebrow: "A JOURNEY THROUGH THE HEART OF INDIA",
    heroTitle: 'Discover the soul<br><em>of Bihar.</em>',
    heroDescription: "Explore ancient wisdom, remarkable places and living traditions through an interactive multimedia journey.",
    exploreButton: 'Explore destinations <span>↗</span>',
    discoverCulture: "Discover our culture",
    yearsHistory: "years of history",
    districts: "districts",
    stories: "stories to discover",
    introStrip: "From the birthplace of knowledge to landscapes rich with stories — Bihar welcomes you.",
    placesTitle: 'Places with a <em>story.</em>',
    placesNote: "Search and filter a few remarkable destinations across Bihar.",
    cultureTitle: 'A culture woven<br>with <em>colour.</em>',
    cultureDescription: "Bihar's identity lives in its art, festivals, food, music and the warmth of its people. Every tradition carries a story from one generation to the next.",
    galleryTitle: 'See Bihar <em>closer.</em>',
    mediaTitle: 'A richer way to <em>experience.</em>',
    quizTitle: 'How well do you<br>know <em>Bihar?</em>',
    readMore: "Discover place ↗",
    mapEyebrow: "EXPLORE BIHAR",
    mapTitle: "Interactive Map of Bihar",
    mapDescription: "Discover the famous destinations of Bihar on the map.",
    searchPlaceholder: "Search destinations...",
    searchLabel: "Search destinations",
    filterLabel: "Filter destinations",
    allPlaces: "All places",
    heritage: "Heritage",
    nature: "Nature",
    spiritual: "Spiritual",
    emptyState: "No destinations match your search. Try another word or category.",    
    bodhKicker: "GAYA DISTRICT · SPIRITUAL",
    bodhCaption: "THE PATH TO ENLIGHTENMENT",
    bodhDescription: "A globally respected Buddhist pilgrimage site associated with the enlightenment of Gautama Buddha.",

    nalandaKicker: "NALANDA DISTRICT · HERITAGE",
    nalandaCaption: "A LEGACY OF LEARNING",
    nalandaDescription: "Explore the remains of an ancient centre of learning that attracted students from many regions.",

    rajgirKicker: "NALANDA DISTRICT · NATURE",
    rajgirCaption: "HILLS & HORIZONS",
    rajgirDescription: "A historic town surrounded by scenic hills, known for its cultural and natural attractions.",    

    vaishaliKicker: "VAISHALI DISTRICT · HERITAGE",
    vaishaliCaption: "WHERE HISTORY SPEAKS",
    vaishaliDescription: "An important ancient settlement remembered for its links with early republican traditions and Buddhism.",
    cultureCardMadhubaniTitle: "Madhubani Painting",
    cultureCardMadhubaniDescription: "Traditional folk art known for intricate   patterns, nature and vibrant colours.",

    cultureCardChhathTitle: "Chhath Puja",
    cultureCardChhathDescription: "A major festival dedicated to the Sun,     celebrated with devotion and traditional rituals.",

    cultureCardCuisineTitle: "Bihari Cuisine",    
    cultureCardCuisineDescription: "Discover regional favourites such as     litti-chokha, thekua and sattu dishes.",

    cultureCardBidesiaTitle: "Bidesia Folk Theatre",
    cultureCardBidesiaDescription: "A traditional performance form associated with  Bihar's folk culture.",

    exploreMore: "Explore more ↗",

    learnCuisine: "Learn about Bihari Cuisine",
    learnBidesia: "Learn about Bidesia Folk Theatre",
    learnMadhubani: "Learn about Madhubani Painting",
    learnChhath: "Learn about Chhath Puja",
    placeModalKicker: "EXPLORE BIHAR",
    interestingFact: "Interesting Fact",
    bestTimeVisit: "Best Time to Visit",
    nearbyAttractions: "Nearby Attractions",
    readAloud: "🔊 Read Aloud",
    
    cultureModalKicker: "BIHAR CULTURE & HERITAGE",

    historyEyebrow: "02 / OUR HISTORY",
    historyTitle: 'A journey through <em>Bihar\'s past.</em>',
    historyNote: "Explore the important events and personalities that shaped Bihar.",

    historyEvent1Date: "6th Century BCE",
    historyEvent1Title: "Magadha and Vaishali",
    historyEvent1Summary: "Bihar becomes an important centre of political and intellectual life.",
    historyEvent1Detail: "Ancient Magadha grew into a powerful kingdom, while Vaishali became known for its Licchavi confederacy and collective decision-making traditions.",
    historyExplore: "Explore this period ↗",
    historyClose: "Close this period ↑",

    historyEvent2Date: "4th–3rd Century BCE",
    historyEvent2Title: "The Mauryan Empire",
    historyEvent2Summary: "Pataliputra becomes a major imperial centre.",
    historyEvent2Detail: "The Mauryan dynasty established a major empire with Pataliputra, present-day Patna, as its capital. Emperor Ashoka later became closely associated with the spread of Buddhism.",

    historyEvent3Date: "5th Century CE",
    historyEvent3Title: "Nalanda Mahavihara",
    historyEvent3Summary: "A remarkable centre of education and Buddhist learning.",
    historyEvent3Detail: "Nalanda Mahavihara was founded under the Gupta ruler Kumaragupta I. It attracted students and scholars from different parts of Asia and flourished for centuries.",

    historyEvent4Date: "16th Century",
    historyEvent4Title: "Sher Shah Suri",
    historyEvent4Summary: "A ruler remembered for administration and road development.",
    historyEvent4Detail: "Associated with Sasaram in Bihar, Sher Shah Suri founded the Suri Empire. He is remembered for administrative reforms and the development of the historic Grand Trunk Road.",

    historyEvent5Date: "1857",
    historyEvent5Title: "Revolt of Kunwar Singh",
    historyEvent5Summary: "Bihar plays an important role in the uprising against British rule.",
    historyEvent5Detail: "Babu Kunwar Singh of Jagdishpur became one of the prominent leaders of the 1857 uprising in Bihar and challenged East India Company rule.",

    historyEvent6Date: "22 March 1912",
    historyEvent6Title: "Formation of Bihar and Orissa Province",
    historyEvent6Summary: "A major milestone in Bihar's modern administrative history.",
    historyEvent6Detail: "Bihar and Orissa became a separate province after being separated from Bengal. Patna was selected as its headquarters. Orissa became a separate province in 1936.",

    historyEvent7Date: "1917",
    historyEvent7Title: "Champaran Satyagraha",
    historyEvent7Summary: "Gandhi's first Satyagraha movement in India.",
    historyEvent7Detail: "Mahatma Gandhi visited Champaran to investigate the problems faced by indigo cultivators. The movement became an important milestone in India's freedom struggle.",

    galleryNote: "Select an image to open the gallery viewer. Use the arrows to browse.",

    galleryEyebrow: "03 / VISUAL JOURNEY",

    galleryPrevious: "Previous image",
    galleryNext: "Next image",
    galleryStartSlideshow: "Start slideshow",

    galleryAltBodh: "Mahabodhi Temple, Bodh Gaya",
    galleryAltNalanda: "Ancient Nalanda University ruins",
    galleryAltRajgir: "Rajgir hills, Bihar",
    galleryAltVaishali: "Historical monument at Vaishali",

    galleryOpenBodh: "Open Bodh Gaya photograph",
    galleryOpenNalanda: "Open Nalanda photograph",
    galleryOpenRajgir: "Open Rajgir photograph",
    galleryOpenVaishali: "Open Vaishali photograph",

    galleryCaptionBodh: "01 / BODH GAYA",
    galleryCaptionNalanda: "02 / NALANDA",
    galleryCaptionRajgir: "03 / RAJGIR",
    galleryCaptionVaishali: "04 / VAISHALI",

    audioEyebrow: "04 / SOUND & MOTION",
    audioSectionNote: "Add your own audio and video files to demonstrate multimedia playback.",
    audioKicker: "AUDIO EXPERIENCE",
    audioTitle: "Listen to the journey.",
    audioDescription: "Choose an audio file from your computer to play a narration or background track.",
    audioChooseFile: "Choose audio file",
    audioNoSelection: "No audio selected yet.",
    audioReady: "Ready: ",

    videoKicker: "VIDEO EXPERIENCE",
    videoTitle: "Watch Bihar unfold.",
    videoDescription: "Choose a short travel video to play it directly inside this website.",
    videoChooseFile: "Choose video file",
    videoNoSelection: "No video selected yet.",
    videoReady: "Ready: ",

    quizEyebrow: "05 / TEST YOUR KNOWLEDGE",
    quizDescription: "Take this quick quiz and see what you have discovered.",

    heroKicker: "DISCOVER BIHAR",
    heroSubtitleBodh: "The land of enlightenment",
    heroSubtitleNalanda: "A timeless centre of learning",
    heroSubtitleRajgir: "Heritage surrounded by hills",
    heroSubtitleVaishali: "A remarkable chapter of ancient India",

    closingEyebrow: "YOUR JOURNEY STARTS HERE",
    closingTitle: "Many stories.",
    closingButton: "Back to the beginning ↑",
    closingTitleSecond: "One Bihar.",
    closePopup: "Close popup",

    footerDescription: "A student multimedia web-design project · 3IBCA504",
    footerTagline: "Designed with curiosity for Bihar, India.",
  },    

  hi: {
    navHome: "होम",
    navPlaces: "पर्यटन स्थल",
    navCulture: "संस्कृति",
    navGallery: "गैलरी",
    navMedia: "मीडिया",
    navQuiz: "प्रश्नोत्तरी",
    heroEyebrow: "भारत के हृदय की एक यात्रा",
    heroTitle: 'बिहार की आत्मा<br><em>को जानें।</em>',
    heroDescription: "इंटरैक्टिव मल्टीमीडिया यात्रा के माध्यम से प्राचीन ज्ञान, अद्भुत स्थानों और जीवंत परंपराओं को जानें।",
    exploreButton: 'पर्यटन स्थल देखें <span>↗</span>',
    discoverCulture: "हमारी संस्कृति जानें",
    yearsHistory: "वर्षों का इतिहास",
    districts: "जिले",
    stories: "खोजने के लिए कहानियाँ",
    introStrip: "ज्ञान की धरती से कहानियों से भरे नज़ारों तक — बिहार आपका स्वागत करता है।",
    placesTitle: 'कहानियों वाले <em>स्थान।</em>',
    placesNote: "बिहार के कुछ शानदार पर्यटन स्थलों को खोजें और फ़िल्टर करें।",
    cultureTitle: 'रंगों में बुनी<br><em>संस्कृति।</em>',
    cultureDescription: "बिहार की पहचान इसकी कला, त्योहारों, भोजन, संगीत और यहाँ के लोगों की आत्मीयता में बसती है। हर परंपरा एक पीढ़ी से दूसरी पीढ़ी तक कहानी पहुँचाती है।",
    galleryTitle: 'बिहार को <em>करीब से देखें।</em>',
    mediaTitle: 'अनुभव करने का <em>नया तरीका।</em>',
    quizTitle: 'आप बिहार को<br><em>कितना जानते हैं?</em>',
    readMore: "स्थान देखें ↗",
    mapEyebrow: "बिहार की खोज करें",
    mapTitle: "बिहार का इंटरैक्टिव नक्शा",
    mapDescription: "नक्शे पर बिहार के प्रसिद्ध पर्यटन स्थलों को देखें।",
    searchPlaceholder: "पर्यटन स्थल खोजें...",
    searchLabel: "पर्यटन स्थल खोजें",
    filterLabel: "पर्यटन स्थल फ़िल्टर करें",
    allPlaces: "सभी स्थान",
    heritage: "ऐतिहासिक धरोहर",
    nature: "प्रकृति",
    spiritual: "धार्मिक स्थल",
    emptyState: "आपकी खोज से कोई पर्यटन स्थल नहीं मिला। कोई दूसरा शब्द या श्रेणी आज़माएँ।",    
    bodhKicker: "गया जिला · आध्यात्मिक स्थल",
    bodhCaption: "ज्ञान प्राप्ति का मार्ग",
    bodhDescription: "बोधगया एक प्रसिद्ध बौद्ध तीर्थस्थल है, जहाँ गौतम बुद्ध को ज्ञान प्राप्त हुआ था।",
    
    nalandaKicker: "नालंदा जिला · ऐतिहासिक धरोहर",
    nalandaCaption: "ज्ञान की गौरवशाली विरासत",
    nalandaDescription: "प्राचीन नालंदा विश्वविद्यालय के अवशेषों को देखें, जहाँ  विभिन्न क्षेत्रों से विद्यार्थी शिक्षा प्राप्त करने आते थे।",

    rajgirKicker: "नालंदा जिला · प्राकृतिक स्थल",
    rajgirCaption: "पहाड़ियाँ और खूबसूरत नज़ारे",
    rajgirDescription: "पहाड़ियों से घिरा एक ऐतिहासिक शहर, जो अपनी सांस्कृतिक और प्राकृतिक सुंदरता के लिए प्रसिद्ध है।",

    vaishaliKicker: "वैशाली जिला · ऐतिहासिक धरोहर",
    vaishaliCaption: "जहाँ इतिहास बोलता है",
    vaishaliDescription: "एक महत्वपूर्ण प्राचीन नगर, जो अपनी शुरुआती गणतांत्रिक  परंपराओं और बौद्ध धर्म से जुड़े इतिहास के लिए जाना जाता है।",

    cultureCardMadhubaniTitle: "मधुबनी चित्रकला",
    cultureCardMadhubaniDescription: "जटिल आकृतियों, प्रकृति और सुंदर रंगों के लिए प्रसिद्ध पारंपरिक लोक कला।",

    cultureCardChhathTitle: "छठ पूजा",
    cultureCardChhathDescription: "सूर्य देव को समर्पित एक प्रमुख त्योहार, जिसे  श्रद्धा और पारंपरिक रीति-रिवाजों के साथ मनाया जाता है।",

    cultureCardCuisineTitle: "बिहारी व्यंजन",
    cultureCardCuisineDescription: "लिट्टी-चोखा, ठेकुआ और सत्तू से बने लोकप्रिय  बिहारी व्यंजनों को जानें।",

    cultureCardBidesiaTitle: "बिदेसिया लोक नाट्य",
    cultureCardBidesiaDescription: "बिहार की लोक संस्कृति से जुड़ी एक पारंपरिक  नाट्य शैली।",

    exploreMore: "और जानें ↗",

    learnMadhubani: "मधुबनी चित्रकला के बारे में जानें",
    learnChhath: "छठ पूजा के बारे में जानें",
    learnCuisine: "बिहारी व्यंजनों के बारे में जानें",
    learnBidesia: "बिदेसिया लोक नाट्य के बारे में जानें",    
    placeModalKicker: "बिहार की खोज करें",
    interestingFact: "रोचक तथ्य",
    bestTimeVisit: "घूमने का सबसे अच्छा समय",
    nearbyAttractions: "आसपास के दर्शनीय स्थल",
    readAloud: "🔊 सुनकर जानें",

    cultureModalKicker: "बिहार की संस्कृति और विरासत",

    historyEyebrow: "02 / हमारा इतिहास",
    historyTitle: 'बिहार के <em>गौरवशाली अतीत की यात्रा।</em>',
    historyNote: "बिहार को आकार देने वाली महत्वपूर्ण घटनाओं और महान व्यक्तित्वों को जानें।",

    historyEvent1Date: "ईसा पूर्व छठी शताब्दी",
    historyEvent1Title: "मगध और वैशाली",
    historyEvent1Summary: "बिहार राजनीतिक और बौद्धिक जीवन का एक महत्वपूर्ण केंद्र बना।",
    historyEvent1Detail: "प्राचीन मगध एक शक्तिशाली राज्य के रूप में विकसित हुआ, जबकि वैशाली अपने लिच्छवि संघ और सामूहिक निर्णय लेने की परंपराओं के लिए प्रसिद्ध हुआ।",
    historyExplore: "इस काल के बारे में जानें ↗",
    historyClose: "इस काल को बंद करें ↑",

    historyEvent2Date: "ईसा पूर्व चौथी–तीसरी शताब्दी",
    historyEvent2Title: "मौर्य साम्राज्य",
    historyEvent2Summary: "पाटलिपुत्र एक प्रमुख साम्राज्यिक केंद्र बना।",
    historyEvent2Detail: "मौर्य वंश ने एक विशाल साम्राज्य की स्थापना की, जिसकी राजधानी वर्तमान पटना का पाटलिपुत्र था। सम्राट अशोक बाद में बौद्ध धर्म के प्रसार से विशेष रूप से जुड़े।",    

    historyEvent3Date: "ईस्वी पाँचवीं शताब्दी",
    historyEvent3Title: "नालंदा महाविहार",
    historyEvent3Summary: "शिक्षा और बौद्ध ज्ञान का एक अद्भुत केंद्र।",
    historyEvent3Detail: "नालंदा महाविहार की स्थापना गुप्त शासक कुमारगुप्त प्रथम के शासनकाल में हुई थी। इसने एशिया के विभिन्न क्षेत्रों से विद्यार्थियों और विद्वानों को आकर्षित किया और कई शताब्दियों तक फलता-फूलता रहा।",

    historyEvent4Date: "16वीं शताब्दी",
    historyEvent4Title: "शेरशाह सूरी",
    historyEvent4Summary: "एक ऐसे शासक जिन्हें प्रशासनिक सुधारों और सड़क निर्माण के लिए याद किया जाता है।",
    historyEvent4Detail: "बिहार के सासाराम से जुड़े शेरशाह सूरी ने सूरी साम्राज्य की स्थापना की थी। उन्हें प्रशासनिक सुधारों और ऐतिहासिक ग्रैंड ट्रंक रोड के विकास के लिए याद किया जाता है।",

    historyEvent5Date: "1857",
    historyEvent5Title: "वीर कुँवर सिंह का विद्रोह",
    historyEvent5Summary: "ब्रिटिश शासन के विरुद्ध विद्रोह में बिहार की महत्वपूर्ण भूमिका रही।",
    historyEvent5Detail: "जगदीशपुर के बाबू कुँवर सिंह 1857 के विद्रोह में बिहार के प्रमुख नेताओं में से एक बने और उन्होंने ईस्ट इंडिया कंपनी के शासन को चुनौती दी।",

    historyEvent6Date: "22 मार्च 1912",
    historyEvent6Title: "बिहार और उड़ीसा प्रांत का गठन",
    historyEvent6Summary: "बिहार के आधुनिक प्रशासनिक इतिहास में एक महत्वपूर्ण पड़ाव।",
    historyEvent6Detail: "बंगाल से अलग होने के बाद बिहार और उड़ीसा एक अलग प्रांत बने। पटना को इसकी राजधानी चुना गया। 1936 में उड़ीसा एक अलग प्रांत बन गया।",

    historyEvent7Date: "1917",
    historyEvent7Title: "चंपारण सत्याग्रह",
    historyEvent7Summary: "भारत में गांधीजी का पहला सत्याग्रह आंदोलन।",
    historyEvent7Detail: "महात्मा गांधी नील की खेती करने वाले किसानों की समस्याओं की जाँच करने के लिए चंपारण आए थे। यह आंदोलन भारत के स्वतंत्रता संग्राम का एक महत्वपूर्ण पड़ाव बना।",

    galleryNote: "गैलरी देखने के लिए किसी तस्वीर को चुनें। तस्वीरें देखने के लिए तीर वाले बटनों का उपयोग करें।",

    galleryEyebrow: "03 / दृश्य यात्रा",

    galleryPrevious: "पिछली तस्वीर",
    galleryNext: "अगली तस्वीर",
    galleryStartSlideshow: "स्लाइडशो शुरू करें",

    galleryAltBodh: "बोधगया का महाबोधि मंदिर",
    galleryAltNalanda: "प्राचीन नालंदा विश्वविद्यालय के खंडहर",
    galleryAltRajgir: "बिहार की राजगीर पहाड़ियाँ",
    galleryAltVaishali: "वैशाली का ऐतिहासिक स्मारक",

    galleryOpenBodh: "बोधगया की तस्वीर खोलें",
    galleryOpenNalanda: "नालंदा की तस्वीर खोलें",
    galleryOpenRajgir: "राजगीर की तस्वीर खोलें",
    galleryOpenVaishali: "वैशाली की तस्वीर खोलें",

    galleryCaptionBodh: "01 / बोधगया",
    galleryCaptionNalanda: "02 / नालंदा",
    galleryCaptionRajgir: "03 / राजगीर",
    galleryCaptionVaishali: "04 / वैशाली",

    audioEyebrow: "04 / ध्वनि और दृश्य",
    audioSectionNote: "मल्टीमीडिया प्लेबैक दिखाने के लिए अपनी ऑडियो और वीडियो फ़ाइलें जोड़ें।",
    audioKicker: "ऑडियो अनुभव",
    audioTitle: "इस यात्रा को सुनें।",
    audioDescription: "कथन या बैकग्राउंड ऑडियो सुनने के लिए अपने कंप्यूटर से एक ऑडियो फ़ाइल चुनें।",
    audioChooseFile: "ऑडियो फ़ाइल चुनें",
    audioNoSelection: "अभी तक कोई ऑडियो फ़ाइल नहीं चुनी गई है।",
    audioReady: "तैयार: ",

    videoKicker: "वीडियो अनुभव",
    videoTitle: "बिहार की झलक देखें।",
    videoDescription: "इस वेबसाइट पर सीधे चलाने के लिए अपने कंप्यूटर से एक छोटा यात्रा वीडियो चुनें।",
    videoChooseFile: "वीडियो फ़ाइल चुनें",
    videoNoSelection: "अभी तक कोई वीडियो नहीं चुना गया है।",
    videoReady: "तैयार: ",

    quizEyebrow: "05 / अपने ज्ञान की परीक्षा लें",
    quizDescription: "यह छोटा क्विज़ खेलें और जानें कि आपने बिहार के बारे में कितना सीखा है।",

    heroKicker: "बिहार की खोज करें",
    heroSubtitleBodh: "ज्ञान और शांति की पावन भूमि",
    heroSubtitleNalanda: "ज्ञान का गौरवशाली केंद्र",
    heroSubtitleRajgir: "पहाड़ियों से घिरी ऐतिहासिक धरोहर",
    heroSubtitleVaishali: "प्राचीन भारत का एक गौरवशाली अध्याय",

    closingEyebrow: "आपकी यात्रा यहीं से शुरू होती है",
    closingTitle: "कई कहानियाँ।",
    closingButton: "शुरुआत पर वापस जाएँ ↑",
    closingTitleSecond: "एक बिहार।",
    closePopup: "पॉपअप बंद करें",

    footerDescription: "एक छात्र मल्टीमीडिया वेब-डिज़ाइन प्रोजेक्ट · 3IBCA504",
    footerTagline: "बिहार, भारत के प्रति जिज्ञासा के साथ डिज़ाइन किया गया।",
  }
};

const languageSelect = $("#languageSelect");

function applyLanguage(language) {
  const selectedLanguage = translations[language] ? language : "en";
  const dictionary = translations[selectedLanguage];

  // Translate elements marked with data-i18n
  $$("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;

    if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
      element.innerHTML = dictionary[key];
    }
  });

  // Translate accessibility labels
  $$("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria;

    if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
      element.setAttribute("aria-label", dictionary[key]);
    }
  });

  // Translate placeholders when data-i18n-placeholder is added
  $$("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;

    if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
      element.placeholder = dictionary[key];
    }
  });

  // Translate image descriptions
  $$("[data-i18n-alt]").forEach((element) => {
    const key = element.dataset.i18nAlt;

    if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
      element.alt = dictionary[key];
    }
  });

  document.documentElement.lang = selectedLanguage;
  languageSelect.value = selectedLanguage;

  localStorage.setItem("be-language", selectedLanguage);
}

languageSelect.addEventListener("change", event => {
  applyLanguage(event.target.value);
});

// Restore the previously selected language
const savedLanguage = localStorage.getItem("be-language") || "en";
applyLanguage(savedLanguage);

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
    en: {
      fact: "The Mahabodhi Temple Complex is a UNESCO World Heritage Site.",
      bestTime: "October to March, when the weather is generally cooler.",
      attractions: "Mahabodhi Temple, Great Buddha Statue and the Bodhi Tree."
    },
    hi: {
      fact: "महाबोधि मंदिर परिसर यूनेस्को की विश्व धरोहर स्थल सूची में शामिल है।",
      bestTime: "अक्टूबर से मार्च तक का समय घूमने के लिए अच्छा है, क्योंकि इस दौरान मौसम अपेक्षाकृत ठंडा रहता है।",
      attractions: "महाबोधि मंदिर, विशाल बुद्ध प्रतिमा और बोधि वृक्ष।"
    }
  },

  nalanda: {
    en: {
      fact: "Nalanda was one of the world's great ancient centres of learning.",
      bestTime: "October to March, when the weather is generally cooler.",
      attractions: "Nalanda Mahavihara ruins, Nalanda Archaeological Museum and Hiuen Tsang Memorial Hall."
    },
    hi: {
      fact: "नालंदा प्राचीन विश्व के प्रमुख शिक्षा केंद्रों में से एक था।",
      bestTime: "अक्टूबर से मार्च तक का समय घूमने के लिए अच्छा है।",
      attractions: "नालंदा महाविहार के अवशेष, नालंदा पुरातत्व संग्रहालय और ह्वेनसांग स्मारक हॉल।"
    }
  },

  rajgir: {
    en: {
      fact: "Rajgir has historical connections with both Buddhism and Jainism.",
      bestTime: "October to March, when the weather is generally cooler.",
      attractions: "Vishwa Shanti Stupa, Venu Vana and Rajgir hills."
    },
    hi: {
      fact: "राजगीर का बौद्ध और जैन दोनों धर्मों से ऐतिहासिक संबंध है।",
      bestTime: "अक्टूबर से मार्च तक का समय घूमने के लिए अच्छा है।",
      attractions: "विश्व शांति स्तूप, वेणु वन और राजगीर की पहाड़ियाँ।"
    }
  },

  vaishali: {
    en: {
      fact: "Vaishali is remembered for its ancient republican traditions and connections with Buddhism and Jainism.",
      bestTime: "October to March, when the weather is generally cooler.",
      attractions: "Ashokan Pillar, Buddha Stupa and Vaishali Museum."
    },
    hi: {
      fact: "वैशाली अपनी प्राचीन गणतांत्रिक परंपराओं तथा बौद्ध और जैन धर्म से जुड़े इतिहास के लिए प्रसिद्ध है।",
      bestTime: "अक्टूबर से मार्च तक का समय घूमने के लिए अच्छा है।",
      attractions: "अशोक स्तंभ, बुद्ध स्तूप और वैशाली संग्रहालय।"
    }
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
    const place = destinations.find((item) => item.id === button.dataset.place);

    const language = languageSelect.value;
    const details = placeDetails[button.dataset.place]?.[language];
    const dictionary = translations[language];
    const description =
      dictionary[button.dataset.place + "Description"] || place.description;

    if (!place || !details) return;

    previousPlaceButton = button;

    modalTitle.textContent = place.name;
    modalPhoto.src = place.image;
    modalPhoto.alt = place.name + " in Bihar";
    modalDescription.textContent = description;
    modalFact.textContent = details.fact;
    modalBestTime.textContent = details.bestTime;
    modalAttractions.textContent = details.attractions;

    currentPlaceText =
      place.name +
      ". " +
      description +
      " " +
      dictionary.interestingFact +
      ": " +
      details.fact +
      " " +
      dictionary.bestTimeVisit +
      ": " +
      details.bestTime +
      " " +
      dictionary.nearbyAttractions +
      ": " +
      details.attractions;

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

  document.querySelectorAll(".read-more").forEach((button) => {
    button.addEventListener("click", () => {
      openPlaceModal(button);
    });
  });

  modalClose.addEventListener("click", closePlaceModal);

  placeModal.addEventListener("click", (event) => {
    if (event.target === placeModal) {
      closePlaceModal();
    }
  });

  readAloudButton.addEventListener("click", () => {
    if (currentPlaceText) {
      speak(currentPlaceText);
    }
  });

  languageSelect.addEventListener("change", () => {
    if (!placeModal.hidden && previousPlaceButton) {
      openPlaceModal(previousPlaceButton);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !placeModal.hidden) {
      closePlaceModal();
    }
  });
}

// 13. Interactive quiz
const questions = [
  {
    q: {
      en: "Which place is associated with the enlightenment of Gautama Buddha?",
      hi: "गौतम बुद्ध को ज्ञान की प्राप्ति किस स्थान पर हुई थी?"
    },
    a: [
      {en:"Nalanda",hi:"नालंदा"},
      {en:"Bodh Gaya",hi:"बोधगया"},
      {en:"Vaishali",hi:"वैशाली"},
      {en:"Patna",hi:"पटना"}
    ],
    correct:1,
    why: {
      en:"Bodh Gaya is traditionally associated with the Buddha's enlightenment.",
      hi:"बोधगया पारंपरिक रूप से बुद्ध की ज्ञान प्राप्ति से जुड़ा हुआ है।"
    }
  },
  {
    q: {
      en:"Which famous folk art is associated with Bihar?",
      hi:"बिहार की कौन-सी प्रसिद्ध लोक कला है?"
    },
    a:[
      {en:"Warli",hi:"वारली"},
      {en:"Madhubani",hi:"मधुबनी"},
      {en:"Pattachitra",hi:"पट्टचित्र"},
      {en:"Phad",hi:"फड़"}
    ],
    correct:1,
    why:{
      en:"Madhubani painting is a well-known folk art tradition of the Mithila region.",
      hi:"मधुबनी चित्रकला मिथिला क्षेत्र की एक प्रसिद्ध लोक कला परंपरा है।"
    }
  },
  {
    q:{
      en:"Nalanda is especially remembered as an ancient centre of what?",
      hi:"नालंदा प्राचीन काल में किसके प्रमुख केंद्र के रूप में प्रसिद्ध था?"
    },
    a:[
      {en:"Shipbuilding",hi:"जहाज़ निर्माण"},
      {en:"Learning",hi:"शिक्षा"},
      {en:"Mining",hi:"खनन"},
      {en:"Textile trade",hi:"कपड़ा व्यापार"}
    ],
    correct:1,
    why:{
      en:"Nalanda was a renowned ancient centre of learning.",
      hi:"नालंदा प्राचीन काल में शिक्षा का एक प्रसिद्ध केंद्र था।"
    }
  },
  {
    q:{
      en:"Chhath Puja is primarily associated with worship of which celestial body?",
      hi:"छठ पूजा में मुख्य रूप से किस खगोलीय पिंड की उपासना की जाती है?"
    },
    a:[
      {en:"Moon",hi:"चंद्रमा"},
      {en:"Mars",hi:"मंगल"},
      {en:"Sun",hi:"सूर्य"},
      {en:"Venus",hi:"शुक्र"}
    ],
    correct:2,
    why:{
      en:"Chhath is a festival dedicated to the Sun.",
      hi:"छठ सूर्य देव को समर्पित एक प्रमुख त्योहार है।"
    }
  },
  {
    q:{
      en:"Litti-chokha is best known as a dish from which Indian state?",
      hi:"लिट्टी-चोखा भारत के किस राज्य का प्रसिद्ध व्यंजन है?"
    },
    a:[
      {en:"Bihar",hi:"बिहार"},
      {en:"Kerala",hi:"केरल"},
      {en:"Punjab",hi:"पंजाब"},
      {en:"Assam",hi:"असम"}
    ],
    correct:0,
    why:{
      en:"Litti-chokha is a much-loved traditional dish associated with Bihar.",
      hi:"लिट्टी-चोखा बिहार का एक लोकप्रिय पारंपरिक व्यंजन है।"
    }
  }
];
let questionIndex = 0, score = 0, answered = false;
function renderQuestion() {
  const q = questions[questionIndex]; answered = false;
  $("#questionCount").textContent = languageSelect.value === "hi"
  ? `प्रश्न ${questionIndex + 1} / ${questions.length}`
  : `QUESTION ${questionIndex + 1} / ${questions.length}`;
  $("#quizScore").textContent = languageSelect.value === "hi"
  ? `स्कोर: ${score}`
  : `SCORE: ${score}`;
  $("#progressFill").style.width = `${(questionIndex+1)/questions.length*100}%`;
  $("#questionText").textContent = q.q[languageSelect.value]; $("#quizFeedback").textContent = "";
  $("#quizNext").disabled = true; $("#quizNext").textContent = languageSelect.value === "hi"
  ? (questionIndex === questions.length - 1 ? "परिणाम देखें →" : "अगला प्रश्न →")
  : (questionIndex === questions.length - 1 ? "See results →" : "Next question →");
  $("#answerList").innerHTML = "";
  q.a.forEach((answer,i) => {
    const button = document.createElement("button"); button.className = "answer-option"; button.textContent = answer[languageSelect.value];
    button.addEventListener("click", () => chooseAnswer(i, button)); $("#answerList").appendChild(button);
  });
}
function chooseAnswer(choice, selected) {
  if (answered) return; answered = true;
  const q = questions[questionIndex], options = $$(".answer-option");
  options.forEach((btn,i) => { btn.disabled = true; if (i === q.correct) btn.classList.add("correct"); });
  if (choice === q.correct) { score++; selected.classList.add("correct"); 
    $("#quizFeedback").textContent =
  (languageSelect.value === "hi" ? "सही जवाब! " : "Correct! ") +
  q.why[languageSelect.value]; }
  else { selected.classList.add("wrong"); $("#quizFeedback").textContent =
  (languageSelect.value === "hi" ? "सही जवाब नहीं। " : "Not quite. ") +
  q.why[languageSelect.value]; }
  $("#quizScore").textContent = languageSelect.value === "hi"
    ? `स्कोर: ${score}`
    : `SCORE: ${score}`; $("#quizNext").disabled = false;
}
$("#quizNext").addEventListener("click", () => {
  if (!answered) return;
  if (questionIndex < questions.length-1) { questionIndex++; renderQuestion(); }
  else {
  $("#questionCount").textContent = languageSelect.value === "hi"
    ? "क्विज़ पूरा हुआ"
    : "QUIZ COMPLETE"; $("#progressFill").style.width = "100%";
  $("#questionText").textContent = languageSelect.value === "hi"
    ? `आपने ${questions.length} में से ${score} अंक प्राप्त किए!`
    : `You scored ${score} out of ${questions.length}!`;
  $("#answerList").innerHTML = `<p>${languageSelect.value === "hi"
    ? (score >= 4 ? "बहुत बढ़िया! आपको बिहार के बारे में अच्छी जानकारी है!" : "अच्छी कोशिश! वेबसाइट देखें और फिर से प्रयास करें।")
    : (score >= 4 ? "Excellent work — you know Bihar well!" : "Good effort! Explore the website and try again.")}</p>`;
  $("#quizFeedback").textContent = languageSelect.value === "hi"
    ? "आपका परिणाम तैयार है।"
    : "Your result is ready.";
  $("#quizNext").textContent = languageSelect.value === "hi"
    ? "फिर से प्रयास करें"
    : "Try again"; $("#quizNext").disabled = false;
    $("#quizNext").onclick = () => { questionIndex = 0; score = 0; $("#quizNext").onclick = null; renderQuestion(); };
  }
});
renderQuestion();
languageSelect.addEventListener("change", () => {
  renderQuestion();
});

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
    icon: "🎨",
    image: "images/madhubani.jpg",
    en: {
      title: "Madhubani Painting",
      description: "Madhubani painting is a traditional folk art associated with the Mithila region of Bihar. Artists use detailed lines, geometric patterns and colourful designs to represent nature, festivals and everyday life.",
      fact: "Madhubani art is also known as Mithila painting."
    },
    hi: {
      title: "मधुबनी चित्रकला",
      description: "मधुबनी चित्रकला बिहार के मिथिला क्षेत्र से जुड़ी एक पारंपरिक लोक कला है। कलाकार बारीक रेखाओं, ज्यामितीय आकृतियों और रंगीन डिज़ाइनों के माध्यम से प्रकृति, त्योहारों और दैनिक जीवन को दर्शाते हैं।",
      fact: "मधुबनी कला को मिथिला चित्रकला के नाम से भी जाना जाता है।"
    }
  },

  chhath: {
    icon: "🌅",
    image: "images/chhath.jpg",
    en: {
      title: "Chhath Puja",
      description: "Chhath Puja is an important festival celebrated in Bihar and other parts of India. Devotees offer prayers to the Sun and Chhathi Maiya, often gathering near rivers and water bodies.",
      fact: "Devotees offer prayers to the setting Sun as well as the rising Sun."
    },
    hi: {
      title: "छठ पूजा",
      description: "छठ पूजा बिहार और भारत के अन्य हिस्सों में मनाया जाने वाला एक महत्वपूर्ण त्योहार है। श्रद्धालु सूर्य देव और छठी मैया की पूजा करते हैं और अक्सर नदियों तथा जलाशयों के किनारे एकत्र होते हैं।",
      fact: "श्रद्धालु डूबते और उगते दोनों सूर्य को अर्घ्य देते हैं।"
    }
  },

  cuisine: {
    icon: "🍲",
    image: "images/litti-chokha.jpg",
    en: {
      title: "Bihari Cuisine",
      description: "Bihari cuisine is known for its regional flavours and traditional recipes. Popular foods include litti-chokha, sattu preparations, thekua and many seasonal dishes.",
      fact: "Litti is traditionally served with chokha, made using vegetables such as roasted eggplant or potato."
    },
    hi: {
      title: "बिहारी व्यंजन",
      description: "बिहारी भोजन अपने क्षेत्रीय स्वाद और पारंपरिक व्यंजनों के लिए प्रसिद्ध है। लोकप्रिय खाद्य पदार्थों में लिट्टी-चोखा, सत्तू से बने व्यंजन, ठेकुआ और कई मौसमी पकवान शामिल हैं।",
      fact: "लिट्टी को पारंपरिक रूप से भुने हुए बैंगन या आलू जैसी सब्जियों से बने चोखे के साथ परोसा जाता है।"
    }
  },

  bidesia: {
    icon: "🎭",
    image: "images/bidesia.jpg",
    en: {
      title: "Bidesia Folk Theatre",
      description: "Bidesia is a popular folk theatre tradition of Bihar. Its performances explore themes such as migration, family, society and everyday life through acting, music and dance.",
      fact: "Bidesia is strongly associated with the playwright and performer Bhikhari Thakur."
    },
    hi: {
      title: "बिदेसिया लोक नाट्य",
      description: "बिदेसिया बिहार की एक प्रसिद्ध लोक नाट्य परंपरा है। इसके मंचन में अभिनय, संगीत और नृत्य के माध्यम से पलायन, परिवार, समाज और दैनिक जीवन जैसे विषयों को प्रस्तुत किया जाता है।",
      fact: "बिदेसिया का विशेष संबंध नाटककार और कलाकार भिखारी ठाकुर से है।"
    }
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
        
  const cultureReadAloud = document.querySelector("#cultureReadAloud");

  if (cultureReadAloud) {
  cultureReadAloud.addEventListener("click", () => {
    const factLabel = translations[languageSelect.value].interestingFact;

    const narration =
      `${cultureModalTitle.textContent}. ` +
      `${cultureModalDescription.textContent}. ` +
      `${factLabel}: ${cultureModalFact.textContent}`;

    speak(narration);
  });
}

  let previousCultureCard = null;
  
function openCultureModal(card) {
  const key = card.dataset.culture;
  const item = cultureDetails[key];

  if (!item) return;

  const language = languageSelect.value;
  const content = item[language] || item.en;

  previousCultureCard = card;

  cultureModalTitle.textContent = content.title;

  if (item.image) {
    cultureModalPhoto.src = item.image;
    cultureModalPhoto.hidden = false;
    cultureModalIcon.hidden = true;
  } else {
    cultureModalPhoto.hidden = true;
    cultureModalIcon.hidden = false;
    cultureModalIcon.textContent = item.icon;
  }

  cultureModalDescription.textContent = content.description;
  cultureModalFact.textContent = content.fact;

  currentCultureText =
    content.title + ". " +
    content.description + " " +
    translations[language].interestingFact + ": " +
    content.fact;

  cultureModal.hidden = false;
  document.body.style.overflow = "hidden";

  cultureModalClose.focus();
}

  function closeCultureModal() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }    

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
  languageSelect.addEventListener("change", () => {
  if (!cultureModal.hidden && previousCultureCard) {
    openCultureModal(previousCultureCard);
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

                otherToggle.textContent = translations[languageSelect.value].historyExplore;
            });

            if (!isExpanded) {
                button.setAttribute("aria-expanded", "true");
                detail.hidden = false;

                const toggle = button.querySelector(".timeline-toggle");
                toggle.textContent = translations[languageSelect.value].historyClose;
            }
        });
    });
}
