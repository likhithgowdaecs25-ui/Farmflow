(function () {
  "use strict";

  const PRODUCTS = [
    {
      id: "urea",
      name: "Urea",
      bagLines: ["UREA", "PRILLED"],
      category: "Nitrogen",
      npk: "46-0-0",
      nutrients: "nitrogen N 46%",
      packSize: "45 kg bag",
      weightLabel: "45 KG",
      bestFor: "Wheat, Paddy, Maize, Sugarcane",
      rating: 4.7,
      reviews: 312,
      price: 268,
      originalPrice: 320,
      arrivalDay: "Sat, 28 Nov",
      stockText: "In stock",
      lowStock: false,
      popularityRank: 1,
      bagTheme: {
        sack: "#E7DFC8",
        sackShadow: "#D5CAA9",
        band: "#1F4D3A",
        accent: "#D98A16",
        labelBg: "#FFFFFF",
      },
    },
    {
      id: "dap",
      name: "DAP",
      bagLines: ["DAP", "GRANULAR"],
      category: "Phosphate",
      npk: "18-46-0",
      nutrients: "diammonium phosphate phosphorus nitrogen P 46%",
      packSize: "50 kg bag",
      weightLabel: "50 KG",
      bestFor: "Wheat, Soybean, Groundnut, Pulses",
      rating: 4.8,
      reviews: 426,
      price: 1350,
      originalPrice: 1550,
      arrivalDay: "Sat, 28 Nov",
      stockText: "In stock",
      lowStock: false,
      popularityRank: 2,
      bagTheme: {
        sack: "#EBE2CC",
        sackShadow: "#D8CCB0",
        band: "#B86B09",
        accent: "#1F4D3A",
        labelBg: "#FFFFFF",
      },
    },
    {
      id: "npk-10-26-26",
      name: "NPK 10-26-26",
      bagLines: ["NPK", "10-26-26"],
      category: "Balanced (NPK)",
      npk: "10-26-26",
      nutrients: "balanced complex nitrogen phosphate potash potassium",
      packSize: "50 kg bag",
      weightLabel: "50 KG",
      bestFor: "Maize, Cotton, Potato, Vegetables",
      rating: 4.6,
      reviews: 275,
      price: 1580,
      originalPrice: 1820,
      arrivalDay: "Sun, 29 Nov",
      stockText: "Only 4 left",
      lowStock: true,
      popularityRank: 3,
      bagTheme: {
        sack: "#E4E8DF",
        sackShadow: "#CED5C7",
        band: "#245A4A",
        accent: "#C97D0C",
        labelBg: "#FFFFFF",
      },
    },
    {
      id: "potash-mop",
      name: "Potash (MOP)",
      bagLines: ["POTASH", "(MOP)"],
      category: "Potassium",
      npk: "0-0-60",
      nutrients: "muriate of potash potassium K 60%",
      packSize: "50 kg bag",
      weightLabel: "50 KG",
      bestFor: "Sugarcane, Banana, Potato, Cotton",
      rating: 4.4,
      reviews: 163,
      price: 1720,
      originalPrice: 1950,
      arrivalDay: "Mon, 30 Nov",
      stockText: "In stock",
      lowStock: false,
      popularityRank: 5,
      bagTheme: {
        sack: "#EFE3D8",
        sackShadow: "#DECBB8",
        band: "#8E3B2E",
        accent: "#D98A16",
        labelBg: "#FFFFFF",
      },
    },
    {
      id: "organic-compost",
      name: "Organic compost",
      bagLines: ["ORGANIC", "COMPOST"],
      category: "Organic",
      npk: "2-1.5-1.5",
      nutrients: "organic humus bio manure soil conditioner",
      packSize: "25 kg bag",
      weightLabel: "25 KG",
      bestFor: "Vegetables, Fruit Orchards, Nursery Beds",
      rating: 4.3,
      reviews: 148,
      price: 380,
      originalPrice: 450,
      arrivalDay: "Sun, 29 Nov",
      stockText: "In stock",
      lowStock: false,
      popularityRank: 6,
      bagTheme: {
        sack: "#E3DAC8",
        sackShadow: "#CFC2A8",
        band: "#5B4631",
        accent: "#2D6A4F",
        labelBg: "#FAF8F2",
      },
    },
    {
      id: "zinc-sulphate",
      name: "Zinc sulphate",
      bagLines: ["ZINC", "SULPHATE"],
      category: "Micronutrients",
      npk: "0-0-0 (21% Zn)",
      nutrients: "micronutrient zinc sulphur Zn 21% S 10%",
      packSize: "5 kg bag",
      weightLabel: "5 KG",
      bestFor: "Paddy, Wheat, Maize, Citrus",
      rating: 3.9,
      reviews: 64,
      price: 440,
      originalPrice: 520,
      arrivalDay: "Sun, 29 Nov",
      stockText: "Only 3 left",
      lowStock: true,
      popularityRank: 8,
      bagTheme: {
        sack: "#E2E8E9",
        sackShadow: "#CBD5D7",
        band: "#2B5668",
        accent: "#D98A16",
        labelBg: "#FFFFFF",
      },
    },
    {
      id: "ammonium-sulphate",
      name: "Ammonium sulphate",
      bagLines: ["AMMONIUM", "SULPHATE"],
      category: "Nitrogen",
      npk: "21-0-0 (24% S)",
      nutrients: "nitrogen sulphur ammonia N 21% S 24%",
      packSize: "25 kg bag",
      weightLabel: "25 KG",
      bestFor: "Mustard, Groundnut, Onion, Paddy",
      rating: 3.9,
      reviews: 94,
      price: 890,
      originalPrice: 1050,
      arrivalDay: "Mon, 30 Nov",
      stockText: "In stock",
      lowStock: false,
      popularityRank: 7,
      bagTheme: {
        sack: "#E6E4D5",
        sackShadow: "#D2CEB8",
        band: "#3A5F3B",
        accent: "#C97D0C",
        labelBg: "#FFFFFF",
      },
    },
    {
      id: "neem-cake",
      name: "Neem cake",
      bagLines: ["NEEM", "CAKE"],
      category: "Organic",
      npk: "4-1-1.5",
      nutrients: "organic neem seed cake soil pest protection",
      packSize: "20 kg bag",
      weightLabel: "20 KG",
      bestFor: "Cotton, Chillies, Tomato, Root Crops",
      rating: 4.5,
      reviews: 189,
      price: 640,
      originalPrice: 780,
      arrivalDay: "Sat, 28 Nov",
      stockText: "Only 5 left",
      lowStock: true,
      popularityRank: 4,
      bagTheme: {
        sack: "#E4DFCE",
        sackShadow: "#D0C8B0",
        band: "#2A573B",
        accent: "#B87312",
        labelBg: "#FAF8F2",
      },
    },
  ];

  const DELIVERY_THRESHOLD = 1000;
  const DELIVERY_FEE = 60;
  const STORAGE_KEY = "farmflow_fertilizer_cart_v1";
  const AUTH_SESSION_KEY = "farmflow_auth_session_v1";
  const AUTH_USERS_KEY = "farmflow_auth_users_v1";

  const DEFAULT_USERS = {
    amara: { password: "farmflow123", displayName: "Amara" },
  };

  const AUTH_I18N = {
    en: {
      heroTitle: "Smart farm operations, all in one portal.",
      heroSub: "Monitor field moisture, plan spraying windows, track mandi prices, and order certified fertilizers directly for your farm.",
      signinTab: "Sign in",
      signupTab: "Create account",
      signinTitle: "Welcome back",
      signinSubtitle: "Sign in with your username and password to enter your FarmFlow dashboard.",
      signupTitle: "Create your farm account",
      signupSubtitle: "Register a local username and password to access the FarmFlow portal.",
      usernameLabel: "Username",
      usernamePlaceholder: "Enter your username (e.g. amara)",
      passwordLabel: "Password",
      passwordPlaceholder: "Enter your password",
      confirmLabel: "Confirm password",
      confirmPlaceholder: "Re-enter your password",
      rememberText: "Keep me signed in",
      fillDemo: "Fill demo credentials",
      signinBtn: "Sign in to Dashboard",
      signupBtn: "Create account & enter Dashboard",
      signoutText: "Sign out",
      roleLabel: "Farm Manager",
      errEmpty: "Please enter both your username and password.",
      errUserShort: "Username must be at least 2 characters.",
      errPassShort: "Password must be at least 4 characters.",
      errMismatch: "Passwords do not match. Please re-enter.",
      errTaken: "That username is already registered. Please sign in or choose another.",
      errInvalid: "Invalid username or password. Use demo credentials (amara / farmflow123) or create an account.",
      signedOutMsg: "You have signed out of FarmFlow.",
    },
    hi: {
      heroTitle: "स्मार्ट कृषि संचालन, एक ही पोर्टल में।",
      heroSub: "खेत की नमी की निगरानी करें, छिड़काव का समय तय करें, मंडी भाव देखें और सीधे उर्वरक ऑर्डर करें।",
      signinTab: "साइन इन",
      signupTab: "नया खाता",
      signinTitle: "पुनः स्वागत है",
      signinSubtitle: "अपने FarmFlow डैशबोर्ड में प्रवेश करने के लिए उपयोगकर्ता नाम और पासवर्ड दर्ज करें।",
      signupTitle: "नया किसान खाता बनाएं",
      signupSubtitle: "FarmFlow पोर्टल के लिए अपना उपयोगकर्ता नाम और पासवर्ड सेट करें।",
      usernameLabel: "उपयोगकर्ता नाम",
      usernamePlaceholder: "उपयोगकर्ता नाम दर्ज करें (जैसे amara)",
      passwordLabel: "पासवर्ड",
      passwordPlaceholder: "अपना पासवर्ड दर्ज करें",
      confirmLabel: "पासवर्ड की पुष्टि करें",
      confirmPlaceholder: "पासवर्ड दोबारा दर्ज करें",
      rememberText: "मुझे साइन इन रखें",
      fillDemo: "डेमो विवरण भरें",
      signinBtn: "डैशबोर्ड में प्रवेश करें",
      signupBtn: "खाता बनाएं और डैशबोर्ड खोलें",
      signoutText: "साइन आउट",
      roleLabel: "फार्म प्रबंधक",
      errEmpty: "कृपया उपयोगकर्ता नाम और पासवर्ड दोनों दर्ज करें।",
      errUserShort: "उपयोगकर्ता नाम कम से कम 2 अक्षरों का होना चाहिए।",
      errPassShort: "पासवर्ड कम से कम 4 अक्षरों का होना चाहिए।",
      errMismatch: "पासवर्ड मेल नहीं खा रहे हैं। कृपया दोबारा जांचें।",
      errTaken: "यह उपयोगकर्ता नाम पहले से पंजीकृत है। कृपया साइन इन करें।",
      errInvalid: "अमान्य उपयोगकर्ता नाम या पासवर्ड। डेमो विवरण (amara / farmflow123) आज़माएं।",
      signedOutMsg: "आपने FarmFlow से साइन आउट कर लिया है।",
    },
    kn: {
      heroTitle: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ನಿರ್ವಹಣೆ, ಒಂದೇ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ.",
      heroSub: "ಹೊಲದ ತೇವಾಂಶವನ್ನು ಗಮನಿಸಿ, ಸಿಂಪಡಣೆ ಸಮಯ ಯೋಜಿಸಿ, ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ನೋಡಿ ಮತ್ತು ರಸಗೊಬ್ಬರಗಳನ್ನು ಆರ್ಡರ್ ಮಾಡಿ.",
      signinTab: "ಸೈನ್ ಇನ್",
      signupTab: "ಖಾತೆ ತೆರೆಯಿರಿ",
      signinTitle: "ಮತ್ತೆ ಸ್ವಾಗತ",
      signinSubtitle: "ನಿಮ್ಮ FarmFlow ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಪ್ರವೇಶಿಸಲು ಬಳಕೆದಾರಹೆಸರು ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.",
      signupTitle: "ಹೊಸ ಕೃಷಿ ಖಾತೆ ರಚಿಸಿ",
      signupSubtitle: "FarmFlow ಪೋರ್ಟಲ್ ಪ್ರವೇಶಿಸಲು ಸ್ಥಳೀಯ ಬಳಕೆದಾರಹೆಸರು ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ.",
      usernameLabel: "ಬಳಕೆದಾರಹೆಸರು",
      usernamePlaceholder: "ಬಳಕೆದಾರಹೆಸರು ನಮೂದಿಸಿ (ಉದಾ. amara)",
      passwordLabel: "ಪಾಸ್‌ವರ್ಡ್",
      passwordPlaceholder: "ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
      confirmLabel: "ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ",
      confirmPlaceholder: "ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತೆ ನಮೂದಿಸಿ",
      rememberText: "ನನ್ನನ್ನು ಸೈನ್ ಇನ್ ಆಗಿರಿಸಿ",
      fillDemo: "ಡೆಮೊ ವಿವರ ತುಂಬಿ",
      signinBtn: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ",
      signupBtn: "ಖಾತೆ ರಚಿಸಿ ಮತ್ತು ಪ್ರವೇಶಿಸಿ",
      signoutText: "ಸೈನ್ ಔಟ್",
      roleLabel: "ಫಾರ್ಮ್ ವ್ಯವಸ್ಥಾಪಕರು",
      errEmpty: "ದಯವಿಟ್ಟು ಬಳಕೆದಾರಹೆಸರು ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಎರಡನ್ನೂ ನಮೂದಿಸಿ.",
      errUserShort: "ಬಳಕೆದಾರಹೆಸರು ಕನಿಷ್ಠ 2 ಅಕ್ಷರಗಳಾಗಿರಬೇಕು.",
      errPassShort: "ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 4 ಅಕ್ಷರಗಳಾಗಿರಬೇಕು.",
      errMismatch: "ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ. ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ.",
      errTaken: "ಈ ಬಳಕೆದಾರಹೆಸರು ಈಗಾಗಲೇ ನೋಂದಾಯಿತವಾಗಿದೆ. ದಯವಿಟ್ಟು ಸೈನ್ ಇನ್ ಮಾಡಿ.",
      errInvalid: "ತಪ್ಪಾದ ಬಳಕೆದಾರಹೆಸರು ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್. ಡೆಮೊ ವಿವರ (amara / farmflow123) ಬಳಸಿ.",
      signedOutMsg: "ನೀವು FarmFlow ನಿಂದ ಸೈನ್ ಔಟ್ ಆಗಿದ್ದೀರಿ.",
    },
  };

  const state = {
    activeNav: "Dashboard",
    view: "module", // "module" | "catalog" | "cart"
    searchQuery: "",
    category: "All",
    priceRange: "all",
    fourStarsPlus: false,
    sortBy: "popular",
    cart: loadCart(), // { [productId]: quantity }
    lastOrder: null,
    user: loadAuthSession(),
    authMode: "signin", // "signin" | "signup"
  };


  function getTr() {
    return (window.FarmFlowModules && window.FarmFlowModules.tr) || ((s) => s);
  }

  function translateDOM() {
    const tr = getTr();
    document.querySelectorAll("[data-tr]").forEach((el) => {
      const orig = el.getAttribute("data-tr");
      el.textContent = tr(orig);
    });
  }

  // DOM Elements
  const authScreenEl = document.getElementById("auth-screen");
  const portalShellEl = document.getElementById("portal-shell");
  const authForm = document.getElementById("auth-form");
  const authUsernameInput = document.getElementById("auth-username");
  const authPasswordInput = document.getElementById("auth-password");
  const authConfirmField = document.getElementById("auth-confirm-field");
  const authConfirmInput = document.getElementById("auth-confirm-password");
  const authRememberCheckbox = document.getElementById("auth-remember-checkbox");
  const authErrorEl = document.getElementById("auth-error");
  const authSuccessEl = document.getElementById("auth-success");
  const authTabSignin = document.getElementById("auth-tab-signin");
  const authTabSignup = document.getElementById("auth-tab-signup");
  const authFormTitleEl = document.getElementById("auth-form-title");
  const authFormSubtitleEl = document.getElementById("auth-form-subtitle");
  const authSubmitBtn = document.getElementById("auth-submit-btn");
  const fillDemoBtn = document.getElementById("fill-demo-btn");
  const togglePasswordBtn = document.getElementById("toggle-password-btn");
  const eyeOpenIcon = document.getElementById("eye-open-icon");
  const eyeClosedIcon = document.getElementById("eye-closed-icon");
  const authHeroTitleEl = document.getElementById("auth-hero-title");
  const authHeroSubEl = document.getElementById("auth-hero-sub");
  const authUsernameLabelEl = document.getElementById("auth-username-label");
  const authPasswordLabelEl = document.getElementById("auth-password-label");
  const authConfirmLabelEl = document.getElementById("auth-confirm-label");
  const authRememberTextEl = document.getElementById("auth-remember-text");

  const sidebarUserAvatarEl = document.getElementById("sidebar-user-avatar");
  const sidebarUserNameEl = document.getElementById("sidebar-user-name");
  const sidebarUserRoleEl = document.getElementById("sidebar-user-role");
  const sidebarSignoutBtn = document.getElementById("sidebar-signout-btn");
  const sidebarSignoutTextEl = document.getElementById("sidebar-signout-text");
  const topSignoutBtn = document.getElementById("top-signout-btn");
  const topSignoutTextEl = document.getElementById("top-signout-text");

  const sidebarEl = document.getElementById("portal-sidebar");
  const sidebarBackdropEl = document.getElementById("sidebar-backdrop");
  const openSidebarBtn = document.getElementById("open-sidebar-btn");
  const closeSidebarBtn = document.getElementById("close-sidebar-btn");
  const brandHomeLink = document.getElementById("brand-home-link");
  const navButtons = document.querySelectorAll(".nav-item");
  const portalNoticeEl = document.getElementById("portal-notice");

  const pageTitleEl = document.getElementById("page-title");
  const pageSubtitleEl = document.getElementById("page-subtitle");
  const headerSampleBadgeEl = document.getElementById("header-sample-badge");
  const logActivityBtn = document.getElementById("log-activity-btn");
  const searchFieldWrapEl = document.getElementById("search-field-wrap");

  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search-btn");
  const cartNavBtn = document.getElementById("cart-nav-btn");
  const cartCountBadge = document.getElementById("cart-count-badge");

  const portalModuleViewEl = document.getElementById("portal-module-view");
  const catalogViewEl = document.getElementById("catalog-view");
  const cartViewEl = document.getElementById("cart-view");

  const categoryRadios = document.querySelectorAll('input[name="category"]');
  const priceRadios = document.querySelectorAll('input[name="price"]');
  const ratingCheckbox = document.getElementById("rating-4plus-checkbox");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const emptyClearFiltersBtn = document.getElementById("empty-clear-filters-btn");

  const resultsCountEl = document.getElementById("results-count");
  const sortButtons = document.querySelectorAll(".sort-btn");
  const productsGridEl = document.getElementById("products-grid");
  const emptyResultsStateEl = document.getElementById("empty-results-state");

  const continueShoppingBtn = document.getElementById("continue-shopping-btn");
  const browseFertilizersBtn = document.getElementById("browse-fertilizers-btn");
  const afterOrderBrowseBtn = document.getElementById("after-order-browse-btn");
  const emptyCartStateEl = document.getElementById("empty-cart-state");
  const orderPlacedStateEl = document.getElementById("order-placed-state");
  const cartActiveContentEl = document.getElementById("cart-active-content");
  const cartItemsListEl = document.getElementById("cart-items-list");

  const deliveryThresholdNoteEl = document.getElementById("delivery-threshold-note");
  const summarySubtotalEl = document.getElementById("summary-subtotal");
  const summarySavingsEl = document.getElementById("summary-savings");
  const summaryDeliveryEl = document.getElementById("summary-delivery");
  const summaryTotalEl = document.getElementById("summary-total");
  const placeOrderBtn = document.getElementById("place-order-btn");

  const orderConfirmationTextEl = document.getElementById("order-confirmation-text");
  const orderConfirmationDetailsEl = document.getElementById("order-confirmation-details");

  let noticeTimeout = null;

  function getAuthText() {
    const lang = (window.FarmFlowModules && window.FarmFlowModules.state && window.FarmFlowModules.state.lang) || "en";
    return AUTH_I18N[lang] || AUTH_I18N.en;
  }

  function formatDisplayName(username) {
    const clean = String(username || "").trim();
    if (!clean) return "Farmer";
    return clean.charAt(0).toUpperCase() + clean.slice(1);
  }

  function loadRegisteredUsers() {
    const merged = { ...DEFAULT_USERS };
    try {
      const raw = window.localStorage.getItem(AUTH_USERS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          Object.keys(parsed).forEach((key) => {
            const entry = parsed[key];
            if (entry && typeof entry.password === "string") {
              merged[key.toLowerCase()] = {
                password: entry.password,
                displayName: entry.displayName || formatDisplayName(key),
              };
            }
          });
        }
      }
    } catch (_) {
      // Ignore storage failures
    }
    return merged;
  }

  function saveRegisteredUser(username, password) {
    const key = username.toLowerCase();
    const displayName = formatDisplayName(username);
    try {
      const raw = window.localStorage.getItem(AUTH_USERS_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      const next = parsed && typeof parsed === "object" ? parsed : {};
      next[key] = { password, displayName };
      window.localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(next));
    } catch (_) {
      // Ignore storage failures
    }
    return { username: key, displayName };
  }

  function loadAuthSession() {
    try {
      const raw =
        window.sessionStorage.getItem(AUTH_SESSION_KEY) ||
        window.localStorage.getItem(AUTH_SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.username === "string" && parsed.username.trim()) {
        return {
          username: parsed.username.toLowerCase(),
          displayName: parsed.displayName || formatDisplayName(parsed.username),
        };
      }
    } catch (_) {
      // Ignore storage failures
    }
    return null;
  }

  function saveAuthSession(user, remember) {
    const payload = JSON.stringify({
      username: user.username,
      displayName: user.displayName,
    });
    try {
      window.sessionStorage.removeItem(AUTH_SESSION_KEY);
      window.localStorage.removeItem(AUTH_SESSION_KEY);
      if (remember) {
        window.localStorage.setItem(AUTH_SESSION_KEY, payload);
      } else {
        window.sessionStorage.setItem(AUTH_SESSION_KEY, payload);
      }
    } catch (_) {
      // Ignore storage failures
    }
  }

  function clearAuthSession() {
    try {
      window.sessionStorage.removeItem(AUTH_SESSION_KEY);
      window.localStorage.removeItem(AUTH_SESSION_KEY);
    } catch (_) {
      // Ignore storage failures
    }
  }

  function loadCart() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return {};
      const cleaned = {};
      for (const product of PRODUCTS) {
        const qty = Number(parsed[product.id]);
        if (Number.isInteger(qty) && qty > 0) {
          cleaned[product.id] = qty;
        }
      }
      return cleaned;
    } catch (_) {
      return {};
    }
  }

  function saveCart() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch (_) {
      // Ignore storage failures in restricted contexts
    }
  }

  function formatINR(amount) {
    return "\u20B9" + Number(amount).toLocaleString("en-IN");
  }

  function getDiscountPercent(product) {
    return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildProductImage(product) {
    return `<img class="bag-illustration bag-photo" src="images/${escapeHtml(product.id)}.jpg" alt="${escapeHtml(product.name)} ${escapeHtml(product.packSize)} fertilizer bag" loading="lazy" />`;
  }

  function buildStarsSvg(rating) {
    const stars = [];
    for (let i = 1; i <= 5; i += 1) {
      if (rating >= i) {
        stars.push(
          '<svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 1.8L12.5 6.9L18.1 7.7L14 11.7L15 17.3L10 14.6L5 17.3L6 11.7L1.9 7.7L7.5 6.9L10 1.8Z"/></svg>'
        );
      } else if (rating >= i - 0.5) {
        const clipId = "half-" + i + "-" + String(rating).replace(".", "");
        stars.push(
          `<svg width="14" height="14" viewBox="0 0 20 20" aria-hidden="true">
            <defs><clipPath id="${clipId}"><rect x="0" y="0" width="10" height="20"/></clipPath></defs>
            <path d="M10 1.8L12.5 6.9L18.1 7.7L14 11.7L15 17.3L10 14.6L5 17.3L6 11.7L1.9 7.7L7.5 6.9L10 1.8Z" fill="#DFD9C8"/>
            <path d="M10 1.8L12.5 6.9L18.1 7.7L14 11.7L15 17.3L10 14.6L5 17.3L6 11.7L1.9 7.7L7.5 6.9L10 1.8Z" fill="currentColor" clip-path="url(#${clipId})"/>
          </svg>`
        );
      } else {
        stars.push(
          '<svg width="14" height="14" viewBox="0 0 20 20" fill="#DFD9C8" aria-hidden="true"><path d="M10 1.8L12.5 6.9L18.1 7.7L14 11.7L15 17.3L10 14.6L5 17.3L6 11.7L1.9 7.7L7.5 6.9L10 1.8Z"/></svg>'
        );
      }
    }
    return stars.join("");
  }

  function getFilteredProducts() {
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      if (state.category !== "All" && product.category !== state.category) {
        return false;
      }

      if (state.priceRange === "under-500" && product.price >= 500) {
        return false;
      }
      if (state.priceRange === "500-1500" && (product.price < 500 || product.price > 1500)) {
        return false;
      }
      if (state.priceRange === "above-1500" && product.price <= 1500) {
        return false;
      }

      if (state.fourStarsPlus && product.rating < 4) {
        return false;
      }

      if (query) {
        const haystack = [
          product.name,
          product.category,
          product.npk,
          product.nutrients,
          product.bestFor,
          product.packSize,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }

      return true;
    });

    const sorted = filtered.slice();
    sorted.sort((a, b) => {
      if (state.sortBy === "price-asc") {
        return a.price - b.price;
      }
      if (state.sortBy === "price-desc") {
        return b.price - a.price;
      }
      if (state.sortBy === "rating") {
        return b.rating - a.rating || b.reviews - a.reviews;
      }
      return a.popularityRank - b.popularityRank;
    });

    return sorted;
  }

  function hasActiveFilters() {
    return (
      state.searchQuery.trim() !== "" ||
      state.category !== "All" ||
      state.priceRange !== "all" ||
      state.fourStarsPlus
    );
  }

  function getCartTotalCount() {
    return Object.values(state.cart).reduce((sum, qty) => sum + qty, 0);
  }

  function renderCartBadge() {
    const totalItems = getCartTotalCount();
    cartCountBadge.textContent = String(totalItems);
    cartNavBtn.setAttribute("aria-label", `Open cart, ${totalItems} item${totalItems === 1 ? "" : "s"}`);
  }

  function renderCardAction(product) {
    const qty = state.cart[product.id] || 0;
    if (qty <= 0) {
      return `
        <button type="button" class="primary-btn full-width-btn js-add-to-cart" data-id="${product.id}">
          ${getTr()("Add to cart")}
        </button>
      `;
    }
    return `
      <div class="card-qty-wrap">
        <div class="qty-stepper" role="group" aria-label="Quantity for ${escapeHtml(product.name)}">
          <button type="button" class="qty-btn js-qty-dec" data-id="${product.id}" aria-label="Decrease ${escapeHtml(product.name)} quantity">&minus;</button>
          <span class="qty-value" aria-live="polite">${qty}</span>
          <button type="button" class="qty-btn js-qty-inc" data-id="${product.id}" aria-label="Increase ${escapeHtml(product.name)} quantity">+</button>
        </div>
        <span class="in-cart-note">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          ${getTr()("In cart")}
        </span>
      </div>
    `;
  }

  function renderCatalog() {
    const items = getFilteredProducts();
    const total = PRODUCTS.length;

    resetFiltersBtn.hidden = !hasActiveFilters();
    clearSearchBtn.hidden = state.searchQuery === "";

    if (items.length === 1) {
      const tr = getTr(); resultsCountEl.textContent = `${tr("Showing")} 1 ${tr("of")} ${total} ${tr("fertilizers")}`;
    } else {
      const tr = getTr(); resultsCountEl.textContent = `${tr("Showing")} ${items.length} ${tr("of")} ${total} ${tr("fertilizers")}`;
    }

    if (items.length === 0) {
      productsGridEl.innerHTML = "";
      productsGridEl.hidden = true;
      emptyResultsStateEl.hidden = false;
      return;
    }

    emptyResultsStateEl.hidden = true;
    productsGridEl.hidden = false;

    productsGridEl.innerHTML = items
      .map((product) => {
        const discountPct = getDiscountPercent(product);
        const stockClass = product.lowStock ? "stock-note is-low" : "stock-note";
        return `
          <article class="product-card" data-product-id="${product.id}">
            <div class="product-media">
              <span class="discount-tag">${discountPct}% ${getTr()("off")}</span>
              <span class="category-chip">${escapeHtml(getTr()(product.category))}</span>
              ${buildProductImage(product)}
            </div>
            <div class="product-body">
              <div class="product-title-row">
                <h3 class="product-name">${escapeHtml(getTr()(product.name))}</h3>
              </div>

              <div class="product-specs">
                <span class="npk-pill">NPK ${escapeHtml(product.npk)}</span>
                <span class="pack-size">${escapeHtml(product.packSize)}</span>
              </div>

              <p class="product-crops"><strong>${getTr()("Best for:")}</strong> ${escapeHtml(getTr()(product.bestFor))}</p>

              <div class="rating-row" aria-label="Rated ${product.rating} out of 5 stars from ${product.reviews} reviews">
                <span class="stars-svg">${buildStarsSvg(product.rating)}</span>
                <span class="rating-score">${product.rating.toFixed(1)}</span>
                <span class="rating-reviews">(${product.reviews} reviews)</span>
              </div>

              <div class="price-row">
                <span class="selling-price">${formatINR(product.price)}</span>
                <span class="original-price">${formatINR(product.originalPrice)}</span>
              </div>

              <div class="logistics-row">
                <span class="delivery-note">${getTr()("Free delivery on orders ₹1,000+")}</span>
                <span class="${stockClass}">${escapeHtml(getTr()(product.stockText))}</span>
              </div>

              <div class="card-action-slot">
                ${renderCardAction(product)}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function computeCartTotals() {
    let subtotal = 0;
    let originalTotal = 0;
    const lines = [];

    for (const product of PRODUCTS) {
      const qty = state.cart[product.id] || 0;
      if (qty > 0) {
        const lineTotal = product.price * qty;
        const lineOriginal = product.originalPrice * qty;
        subtotal += lineTotal;
        originalTotal += lineOriginal;
        lines.push({
          product,
          qty,
          lineTotal,
        });
      }
    }

    const savings = originalTotal - subtotal;
    const delivery = subtotal === 0 ? 0 : subtotal >= DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const total = subtotal + delivery;

    return { lines, subtotal, savings, delivery, total };
  }

  function renderCartView() {
    const { lines, subtotal, savings, delivery, total } = computeCartTotals();

    if (state.lastOrder) {
      emptyCartStateEl.hidden = true;
      cartActiveContentEl.hidden = true;
      orderPlacedStateEl.hidden = false;

      const order = state.lastOrder;
      orderConfirmationTextEl.textContent = `Order ${order.orderId} for ${order.itemCount} bag${order.itemCount === 1 ? "" : "s"} has been recorded for your farm.`;
      orderConfirmationDetailsEl.innerHTML = `
        <div class="confirm-detail-row">
          <span>Order reference</span>
          <strong>${escapeHtml(order.orderId)}</strong>
        </div>
        <div class="confirm-detail-row">
          <span>Items</span>
          <strong>${escapeHtml(order.summaryLine)}</strong>
        </div>
        <div class="confirm-detail-row">
          <span>You saved</span>
          <strong>${formatINR(order.savings)}</strong>
        </div>
        <div class="confirm-detail-row">
          <span>Delivery</span>
          <strong>${order.delivery === 0 ? "Free" : formatINR(order.delivery)}</strong>
        </div>
        <div class="confirm-detail-row">
          <span>Total</span>
          <strong>${formatINR(order.total)}</strong>
        </div>
      `;
      return;
    }

    orderPlacedStateEl.hidden = true;

    if (lines.length === 0) {
      cartActiveContentEl.hidden = true;
      emptyCartStateEl.hidden = false;
      return;
    }

    emptyCartStateEl.hidden = true;
    cartActiveContentEl.hidden = false;

    cartItemsListEl.innerHTML = lines
      .map(({ product, qty, lineTotal }) => {
        return `
          <article class="cart-line-card" data-product-id="${product.id}">
            <div class="cart-line-thumb">
              ${buildProductImage(product)}
            </div>
            <div class="cart-line-info">
              <h3 class="cart-line-name">${escapeHtml(getTr()(product.name))}</h3>
              <p class="cart-line-meta">NPK ${escapeHtml(product.npk)} &middot; ${escapeHtml(product.packSize)}</p>
              <p class="cart-line-unit-price">
                ${formatINR(product.price)} each
                <span class="original-price">${formatINR(product.originalPrice)}</span>
              </p>
            </div>
            <div class="cart-line-controls">
              <span class="cart-line-total">${formatINR(lineTotal)}</span>
              <div class="cart-line-buttons">
                <div class="qty-stepper" role="group" aria-label="Quantity for ${escapeHtml(product.name)}">
                  <button type="button" class="qty-btn js-cart-dec" data-id="${product.id}" aria-label="Decrease ${escapeHtml(product.name)} quantity">&minus;</button>
                  <span class="qty-value" aria-live="polite">${qty}</span>
                  <button type="button" class="qty-btn js-cart-inc" data-id="${product.id}" aria-label="Increase ${escapeHtml(product.name)} quantity">+</button>
                </div>
                <button type="button" class="remove-btn js-cart-remove" data-id="${product.id}" aria-label="Remove ${escapeHtml(product.name)} from cart">${getTr()("Remove")}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    if (subtotal >= DELIVERY_THRESHOLD) {
      deliveryThresholdNoteEl.className = "delivery-progress-note is-free";
      deliveryThresholdNoteEl.textContent = "Your order qualifies for free delivery (₹1,000 and above).";
    } else {
      const remaining = DELIVERY_THRESHOLD - subtotal;
      deliveryThresholdNoteEl.className = "delivery-progress-note";
      deliveryThresholdNoteEl.textContent = `Add ${formatINR(remaining)} more to unlock free delivery (otherwise ${formatINR(DELIVERY_FEE)}).`;
    }

    summarySubtotalEl.textContent = formatINR(subtotal);
    summarySavingsEl.textContent = `-${formatINR(savings)}`;
    summaryDeliveryEl.textContent = delivery === 0 ? getTr()("Free") : formatINR(delivery);
    summaryTotalEl.textContent = formatINR(total);
  }

  function updateTopBarForSection(section, viewMode) {
    const modules = window.FarmFlowModules;
    const dict = modules ? modules.getI18n() : null;
    const authText = getAuthText();

    if (viewMode === "catalog" || viewMode === "cart") {
      pageTitleEl.textContent = (dict && dict.nav && dict.nav["Fertilizers"]) || "Fertilizers";
      pageSubtitleEl.textContent = (dict && dict.subtitles && dict.subtitles["Fertilizers"]) || "Direct farm-gate supply of certified nutrients, composts, and soil amendments.";
      headerSampleBadgeEl.textContent = (dict && dict.sampleData) || "Sample data";
      searchFieldWrapEl.hidden = false;
      logActivityBtn.hidden = true;
      cartNavBtn.hidden = false;
    } else if (dict) {
      let title = dict.titles[section] || section;
      if (section === "Dashboard" && state.user && state.user.displayName && state.user.username !== "amara") {
        title = title.replace(/Amara|अमारा|ಅಮರಾ/g, state.user.displayName);
      }
      pageTitleEl.textContent = title;
      pageSubtitleEl.textContent = dict.subtitles[section] || "";
      headerSampleBadgeEl.textContent = dict.sampleData;
      logActivityBtn.textContent = dict.logActivity;
      searchFieldWrapEl.hidden = true;
      logActivityBtn.hidden = section !== "Dashboard";
      cartNavBtn.hidden = false;
    }

    if (sidebarUserRoleEl) sidebarUserRoleEl.textContent = authText.roleLabel;
    if (sidebarSignoutTextEl) sidebarSignoutTextEl.textContent = authText.signoutText;
    if (topSignoutTextEl) topSignoutTextEl.textContent = authText.signoutText;
  }

  function updateSidebarActive(section) {
    navButtons.forEach((btn) => {
      const match = btn.getAttribute("data-nav") === section;
      btn.classList.toggle("is-active", match);
      if (match) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });
  }

  function switchView(nextView) {
    state.view = nextView;
    if (nextView === "cart") {
      state.activeNav = "Fertilizers";
      updateSidebarActive("Fertilizers");
      portalModuleViewEl.hidden = true;
      catalogViewEl.hidden = true;
      cartViewEl.hidden = false;
      cartNavBtn.classList.add("is-active");
      updateTopBarForSection("Fertilizers", "cart");
      renderCartView();
    } else if (nextView === "catalog") {
      state.activeNav = "Fertilizers";
      updateSidebarActive("Fertilizers");
      state.lastOrder = null;
      portalModuleViewEl.hidden = true;
      cartViewEl.hidden = true;
      catalogViewEl.hidden = false;
      cartNavBtn.classList.remove("is-active");
      updateTopBarForSection("Fertilizers", "catalog");
      renderCatalog();
    } else {
      state.lastOrder = null;
      catalogViewEl.hidden = true;
      cartViewEl.hidden = true;
      portalModuleViewEl.hidden = false;
      cartNavBtn.classList.remove("is-active");
      updateTopBarForSection(state.activeNav, "module");
      if (window.FarmFlowModules) {
        window.FarmFlowModules.renderSection(state.activeNav, portalModuleViewEl);
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function navigateToSection(section) {
    state.activeNav = section;
    updateSidebarActive(section);
    if (section === "Fertilizers") {
      switchView("catalog");
    } else {
      switchView("module");
    }
  }

  function updateProductQuantity(productId, delta) {
    state.lastOrder = null;
    const current = state.cart[productId] || 0;
    const next = current + delta;
    if (next <= 0) {
      delete state.cart[productId];
    } else {
      state.cart[productId] = next;
    }
    saveCart();
    renderCartBadge();
    if (state.view === "cart") {
      renderCartView();
    } else {
      renderCatalog();
    }
  }

  function removeProductFromCart(productId) {
    delete state.cart[productId];
    saveCart();
    renderCartBadge();
    renderCartView();
  }

  function clearAllFilters() {
    state.searchQuery = "";
    state.category = "All";
    state.priceRange = "all";
    state.fourStarsPlus = false;

    searchInput.value = "";
    categoryRadios.forEach((radio) => {
      radio.checked = radio.value === "All";
    });
    priceRadios.forEach((radio) => {
      radio.checked = radio.value === "all";
    });
    ratingCheckbox.checked = false;

    renderCatalog();
  }

  function placeDemoOrder() {
    const { lines, savings, delivery, total } = computeCartTotals();
    if (lines.length === 0) return;

    const itemCount = lines.reduce((sum, line) => sum + line.qty, 0);
    const summaryLine = lines.map((line) => `${line.product.name} x ${line.qty}`).join(", ");
    const orderNumber = "FF-DEMO-" + String(Math.floor(1000 + Math.random() * 9000));

    state.lastOrder = {
      orderId: orderNumber,
      itemCount,
      summaryLine,
      savings,
      delivery,
      total,
    };

    state.cart = {};
    saveCart();
    renderCartBadge();
    renderCartView();
  }

  function showNotice(message) {
    portalNoticeEl.textContent = message;
    portalNoticeEl.hidden = false;
    if (noticeTimeout) {
      window.clearTimeout(noticeTimeout);
    }
    noticeTimeout = window.setTimeout(() => {
      portalNoticeEl.hidden = true;
    }, 3500);
  }

  function openSidebar() {
    sidebarEl.classList.add("is-open");
    sidebarBackdropEl.hidden = false;
    openSidebarBtn.setAttribute("aria-expanded", "true");
  }

  function closeSidebar() {
    sidebarEl.classList.remove("is-open");
    sidebarBackdropEl.hidden = true;
    openSidebarBtn.setAttribute("aria-expanded", "false");
  }

  // Event Listeners
  searchInput.addEventListener("input", (event) => {
    state.searchQuery = event.target.value;
    if (state.view !== "catalog") {
      switchView("catalog");
    } else {
      renderCatalog();
    }
  });

  clearSearchBtn.addEventListener("click", () => {
    state.searchQuery = "";
    searchInput.value = "";
    searchInput.focus();
    renderCatalog();
  });

  categoryRadios.forEach((radio) => {
    radio.addEventListener("change", (event) => {
      state.category = event.target.value;
      renderCatalog();
    });
  });

  priceRadios.forEach((radio) => {
    radio.addEventListener("change", (event) => {
      state.priceRange = event.target.value;
      renderCatalog();
    });
  });

  ratingCheckbox.addEventListener("change", (event) => {
    state.fourStarsPlus = event.target.checked;
    renderCatalog();
  });

  sortButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const sortValue = btn.getAttribute("data-sort");
      state.sortBy = sortValue;
      sortButtons.forEach((other) => {
        const active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", active ? "true" : "false");
      });
      renderCatalog();
    });
  });

  resetFiltersBtn.addEventListener("click", clearAllFilters);
  emptyClearFiltersBtn.addEventListener("click", clearAllFilters);

  productsGridEl.addEventListener("click", (event) => {
    const addBtn = event.target.closest(".js-add-to-cart");
    if (addBtn) {
      updateProductQuantity(addBtn.getAttribute("data-id"), 1);
      return;
    }
    const incBtn = event.target.closest(".js-qty-inc");
    if (incBtn) {
      updateProductQuantity(incBtn.getAttribute("data-id"), 1);
      return;
    }
    const decBtn = event.target.closest(".js-qty-dec");
    if (decBtn) {
      updateProductQuantity(decBtn.getAttribute("data-id"), -1);
    }
  });

  cartItemsListEl.addEventListener("click", (event) => {
    const incBtn = event.target.closest(".js-cart-inc");
    if (incBtn) {
      updateProductQuantity(incBtn.getAttribute("data-id"), 1);
      return;
    }
    const decBtn = event.target.closest(".js-cart-dec");
    if (decBtn) {
      updateProductQuantity(decBtn.getAttribute("data-id"), -1);
      return;
    }
    const removeBtn = event.target.closest(".js-cart-remove");
    if (removeBtn) {
      removeProductFromCart(removeBtn.getAttribute("data-id"));
    }
  });

  cartNavBtn.addEventListener("click", () => {
    if (state.view === "cart") {
      switchView("catalog");
    } else {
      switchView("cart");
    }
  });

  continueShoppingBtn.addEventListener("click", () => switchView("catalog"));
  browseFertilizersBtn.addEventListener("click", () => switchView("catalog"));
  afterOrderBrowseBtn.addEventListener("click", () => switchView("catalog"));
  brandHomeLink.addEventListener("click", (event) => {
    event.preventDefault();
    navigateToSection("Dashboard");
    closeSidebar();
  });

  placeOrderBtn.addEventListener("click", placeDemoOrder);

  openSidebarBtn.addEventListener("click", openSidebar);
  closeSidebarBtn.addEventListener("click", closeSidebar);
  sidebarBackdropEl.addEventListener("click", closeSidebar);

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const section = btn.getAttribute("data-nav");
      closeSidebar();
      navigateToSection(section);
    });
  });


  logActivityBtn.addEventListener("click", () => {
    if (!window.FarmFlowModules) return;
    if (state.activeNav !== "Dashboard" || state.view !== "module") {
      navigateToSection("Dashboard");
    }
    window.FarmFlowModules.toggleActivityForm();
    window.FarmFlowModules.renderSection("Dashboard", portalModuleViewEl);
  });

  function clearAuthAlerts() {
    authErrorEl.hidden = true;
    authErrorEl.textContent = "";
    authSuccessEl.hidden = true;
    authSuccessEl.textContent = "";
  }

  function showAuthError(message) {
    authSuccessEl.hidden = true;
    authErrorEl.textContent = message;
    authErrorEl.hidden = false;
  }

  function showAuthSuccess(message) {
    authErrorEl.hidden = true;
    authSuccessEl.textContent = message;
    authSuccessEl.hidden = false;
  }

  function applyAuthTranslations() {
    const t = getAuthText();
    authHeroTitleEl.textContent = t.heroTitle;
    authHeroSubEl.textContent = t.heroSub;
    authTabSignin.textContent = t.signinTab;
    authTabSignup.textContent = t.signupTab;
    authUsernameLabelEl.textContent = t.usernameLabel;
    authUsernameInput.placeholder = t.usernamePlaceholder;
    authPasswordLabelEl.textContent = t.passwordLabel;
    authPasswordInput.placeholder = t.passwordPlaceholder;
    authConfirmLabelEl.textContent = t.confirmLabel;
    authConfirmInput.placeholder = t.confirmPlaceholder;
    authRememberTextEl.textContent = t.rememberText;
    fillDemoBtn.textContent = t.fillDemo;

    if (state.authMode === "signup") {
      authFormTitleEl.textContent = t.signupTitle;
      authFormSubtitleEl.textContent = t.signupSubtitle;
      authSubmitBtn.textContent = t.signupBtn;
    } else {
      authFormTitleEl.textContent = t.signinTitle;
      authFormSubtitleEl.textContent = t.signinSubtitle;
      authSubmitBtn.textContent = t.signinBtn;
    }
  }

  function setAuthMode(mode) {
    state.authMode = mode === "signup" ? "signup" : "signin";
    const isSignup = state.authMode === "signup";
    authTabSignin.classList.toggle("is-active", !isSignup);
    authTabSignin.setAttribute("aria-selected", !isSignup ? "true" : "false");
    authTabSignup.classList.toggle("is-active", isSignup);
    authTabSignup.setAttribute("aria-selected", isSignup ? "true" : "false");
    authConfirmField.hidden = !isSignup;
    authConfirmInput.required = isSignup;
    authPasswordInput.setAttribute("autocomplete", isSignup ? "new-password" : "current-password");
    clearAuthAlerts();
    applyAuthTranslations();
  }

  function syncUserUI() {
    const displayName = (state.user && state.user.displayName) || "Amara";
    sidebarUserNameEl.textContent = displayName;
    sidebarUserAvatarEl.textContent = displayName.charAt(0).toUpperCase();
    if (window.FarmFlowModules && window.FarmFlowModules.setCurrentUserName) {
      window.FarmFlowModules.setCurrentUserName(displayName);
    }
  }

  function enterPortal(user) {
    state.user = user;
    clearAuthAlerts();
    authScreenEl.hidden = true;
    portalShellEl.hidden = false;
    syncUserUI();
    renderCartBadge();
    navigateToSection("Dashboard");
  }

  function signOut() {
    clearAuthSession();
    state.user = null;
    closeSidebar();
    portalShellEl.hidden = true;
    authScreenEl.hidden = false;
    setAuthMode("signin");
    authPasswordInput.value = "";
    authConfirmInput.value = "";
    showAuthSuccess(getAuthText().signedOutMsg);
    authUsernameInput.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  authTabSignin.addEventListener("click", () => setAuthMode("signin"));
  authTabSignup.addEventListener("click", () => setAuthMode("signup"));

  togglePasswordBtn.addEventListener("click", () => {
    const show = authPasswordInput.type === "password";
    authPasswordInput.type = show ? "text" : "password";
    authConfirmInput.type = show ? "text" : "password";
    eyeOpenIcon.hidden = show;
    eyeClosedIcon.hidden = !show;
    togglePasswordBtn.setAttribute("aria-pressed", show ? "true" : "false");
    togglePasswordBtn.setAttribute("aria-label", show ? "Hide password" : "Show password");
  });

  fillDemoBtn.addEventListener("click", () => {
    if (state.authMode !== "signin") {
      setAuthMode("signin");
    }
    clearAuthAlerts();
    authUsernameInput.value = "amara";
    authPasswordInput.value = "farmflow123";
    authSubmitBtn.focus();
  });

  authForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearAuthAlerts();
    const t = getAuthText();

    const rawUsername = authUsernameInput.value.trim();
    const password = authPasswordInput.value;
    const confirmPassword = authConfirmInput.value;
    const remember = Boolean(authRememberCheckbox.checked);

    if (!rawUsername || !password) {
      showAuthError(t.errEmpty);
      if (!rawUsername) {
        authUsernameInput.focus();
      } else {
        authPasswordInput.focus();
      }
      return;
    }

    if (rawUsername.length < 2) {
      showAuthError(t.errUserShort);
      authUsernameInput.focus();
      return;
    }

    if (password.length < 4) {
      showAuthError(t.errPassShort);
      authPasswordInput.focus();
      return;
    }

    if (state.authMode === "signup" && password !== confirmPassword) {
      showAuthError(t.errMismatch);
      authConfirmInput.focus();
      return;
    }

    const key = rawUsername.toLowerCase();
    const users = loadRegisteredUsers();

    if (state.authMode === "signup") {
      if (users[key]) {
        showAuthError(t.errTaken);
        authUsernameInput.focus();
        return;
      }
      const createdUser = saveRegisteredUser(rawUsername, password);
      saveAuthSession(createdUser, remember);
      enterPortal(createdUser);
      return;
    }

    const matched = users[key];
    if (!matched || matched.password !== password) {
      showAuthError(t.errInvalid);
      authPasswordInput.focus();
      return;
    }

    const userSession = {
      username: key,
      displayName: matched.displayName || formatDisplayName(rawUsername),
    };
    saveAuthSession(userSession, remember);
    enterPortal(userSession);
  });

  sidebarSignoutBtn.addEventListener("click", signOut);
  topSignoutBtn.addEventListener("click", signOut);

  // Language Switcher
  const langButtons = document.querySelectorAll(".lang-btn");
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (!window.FarmFlowModules) return;

      // Update active button across both auth screen and sidebar
      langButtons.forEach((b) => {
        b.classList.toggle("is-active", b.getAttribute("data-lang") === lang);
      });

      // Set the language
      window.FarmFlowModules.setLang(lang);

      // Re-apply all translations
      window.FarmFlowModules.applyMenuTranslations(navButtons);
      translateDOM();
      applyAuthTranslations();

      // Update the top bar and re-render current view if signed in
      if (state.user) {
        updateTopBarForSection(state.activeNav, state.view);
        if (state.view === "module" && window.FarmFlowModules) {
          window.FarmFlowModules.renderSection(state.activeNav, portalModuleViewEl);
        } else if (state.view === "catalog") {
          renderCatalog();
        } else if (state.view === "cart") {
          renderCartView();
        }
      }
    });
  });

  if (window.FarmFlowModules) {
    window.FarmFlowModules.bindEvents(portalModuleViewEl, {
      navigateTo: navigateToSection,
      rerenderCurrent: () => {
        updateTopBarForSection(state.activeNav, state.view);
        window.FarmFlowModules.renderSection(state.activeNav, portalModuleViewEl);
      },
      notify: showNotice,
    });
    window.FarmFlowModules.applyMenuTranslations(navButtons);
    translateDOM();
  }

  // Initial render: gate Dashboard behind demo login/sign-in page
  applyAuthTranslations();
  if (state.user) {
    enterPortal(state.user);
  } else {
    portalShellEl.hidden = true;
    authScreenEl.hidden = false;
    setAuthMode("signin");
  }
})();