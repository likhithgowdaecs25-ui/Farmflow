(function () {
  "use strict";

  const I18N = {
    en: {
            cartText: "Cart",
      searchPlaceholder: "Search fertilizers, nutrients or crops",
      seasonLabel: "Season · Sample data",
      seasonValue: "Rabi Sowing Window",
      seasonSub: "Free delivery on orders ₹1,000+",
      banner: {
        season: "<strong>Rabi Season 2026</strong> · Sowing Window Active",
        weather: "<strong>26°C Clear Sky</strong> · Humidity 54% · Wind 8 km/h",
        soil: "<strong>Soil Moisture: 48%</strong> · Optimal for Sowing",
        advisory: "<strong>Advisory:</strong> Field spraying recommended before 3 PM"
      },
sampleData: "Sample data",
      logActivity: "+ Log activity",
      nav: {
        Dashboard: "Dashboard",
        "AI Assistant": "AI Assistant",
        Fields: "Fields",
        "Crops & Seasons": "Crops & Seasons",
        Tasks: "Tasks",
        Inventory: "Inventory",
        Fertilizers: "Fertilizers",
        Harvest: "Harvest",
        Weather: "Weather",
        "Market & Sales": "Market & Sales",
        "Govt. Schemes": "Govt. Schemes",
        Community: "Community",
        Reports: "Reports",
      },
      titles: {
        Dashboard: "Good morning, Amara",
        "AI Assistant": "AI Assistant",
        Fields: "Fields",
        "Crops & Seasons": "Crops & Seasons",
        Tasks: "Tasks",
        Inventory: "Inventory",
        Harvest: "Harvest",
        Weather: "Weather",
        "Market & Sales": "Market & Sales",
        "Govt. Schemes": "Govt. Schemes",
        Community: "Community",
        Reports: "Reports",
      },
      subtitles: {
        Dashboard: "Here is what needs attention across your farm today.",
        "AI Assistant": "Ask FarmFlow about spraying windows, market prices, crop nutrition, or schemes.",
        Fields: "Monitor all 6 farm plots, soil moisture, crop stage, and readiness.",
        "Crops & Seasons": "Plan sowing and harvest windows across Rabi, Kharif, and Zaid seasons.",
        Tasks: "Track daily farm operations, due days, and crew assignments.",
        Inventory: "Monitor input stock levels; amber bars mark items that need reordering.",
        Harvest: "Upcoming harvest windows, moisture readiness, and monthly yield output.",
        Weather: "7-day agricultural outlook with wind, rainfall probability, and spraying advisories.",
        "Market & Sales": "Monthly farm revenue and mandi prices across 4 local markets.",
        "Govt. Schemes": "Track agricultural subsidies, insurance, and application status.",
        Community: "Connect with regional grower groups and browse practical field questions.",
        Reports: "Download structured farm summaries as CSV files (sample data).",
      },
      tags: {
        Policy: "Policy",
        Weather: "Weather",
        Prices: "Prices",
        Technology: "Technology",
        Inputs: "Inputs",
        Growing: "Growing",
        Harvest: "Harvest",
        Sowing: "Sowing",
        Ready: "Ready",
        Eligible: "Eligible",
        "Closing soon": "Closing soon",
        Applied: "Applied",
        "Low stock": "Low stock",
        "In stock": "In stock",
        Good: "Good",
        Delay: "Delay",
        Avoid: "Avoid",
        Open: "Open",
        Done: "Done",
      },
      dashboard: {
        kpiFields: "Active fields",
        kpiFieldsSub: "3 ready to harvest",
        kpiTasks: "Open tasks",
        kpiTasksSub: "4 due today",
        kpiWater: "Water usage (week)",
        kpiWaterVal: "42 kL",
        kpiWaterSub: "8% below plan",
        kpiStock: "Low stock items",
        kpiStockSub: "Reorder soon",
        newsTitle: "Today's farm news",
        newsSub: "Updated daily from agriculture sources",
        fieldStatus: "Field status",
        toHarvest: "to harvest",
        yieldChart: "Yield by month (t)",
        forecastLabel: "Today · Field forecast",
        forecastBody: "Light rain from 3 pm. Delay spraying on North Paddock.",
        tasksTitle: "Today's tasks",
        activityTitle: "Log farm activity",
        activityPlaceholder: "Describe field work (e.g. Top-dressed Urea on River Block)",
        activityFieldLabel: "Field",
        saveActivity: "Save activity",
        cancel: "Cancel",
        activityLogged: "Activity logged to Today's tasks.",
      },
      news: [
        {
          title: "Support price for wheat announced ahead of sowing season",
          source: "Agri Daily",
          time: "1 hour ago",
          tag: "Policy",
        },
        {
          title: "Cold spell expected in northern districts this weekend",
          source: "Weather Desk",
          time: "3 hours ago",
          tag: "Weather",
        },
        {
          title: "Export demand lifts maize prices at port markets",
          source: "Market Watch",
          time: "5 hours ago",
          tag: "Prices",
        },
        {
          title: "Low-cost soil testing kits reach village service centres",
          source: "Farm Tech Weekly",
          time: "Yesterday",
          tag: "Technology",
        },
        {
          title: "Fertiliser stocks stable ahead of the winter crop season",
          source: "Agri Daily",
          time: "Yesterday",
          tag: "Inputs",
        },
      ],
      fieldsPage: {
        allStatuses: "All",
        areaLabel: "Area",
        moistureLabel: "Moisture",
        soilLabel: "Soil pH",
        progressLabel: "Season progress",
      },
      cropsPage: {
        allSeasons: "All seasons",
        sowingWindow: "Sowing window",
        harvestWindow: "Harvest window",
        duration: "Duration",
        targetYield: "Target yield",
        buyInputs: "Open Fertilizers store",
      },
      tasksPage: {
        newTaskBtn: "+ New task",
        taskPlaceholder: "Task title (e.g. Inspect drip lines on East Terrace)",
        dueLabel: "Due",
        fieldLabel: "Field",
        addTask: "Add task",
        filterAll: "All",
        filterOpen: "Open",
        filterDone: "Completed",
        duePrefix: "Due:",
        remove: "Delete",
      },
      inventoryPage: {
        reorderBtn: "Reorder in Fertilizers",
        thresholdNote: "Amber items are below minimum farm reserve.",
        unitLeft: "left",
        minReserve: "Min reserve",
      },
      harvestPage: {
        scheduleTitle: "Harvest schedule",
        yieldTitle: "Monthly harvest output (tonnes)",
        readyOn: "Target date",
        estYield: "Est. yield",
        moisture: "Grain moisture",
        markComplete: "Mark harvested",
        completedLabel: "Harvested",
      },
      weatherPage: {
        advisoryTitle: "Spraying & field operations advisory",
        advisoryNote: "Light rain starts around 3 pm today with 18 km/h gusts. Delay foliar spraying on North Paddock until tomorrow morning between 6 am and 10 am.",
        outlookTitle: "7-day farm outlook",
        rainChance: "Rain",
        wind: "Wind",
        sprayStatus: "Spray window",
      },
      marketPage: {
        salesChartTitle: "Monthly sales revenue (INR)",
        mandiTitle: "Crop prices across 4 markets",
        trendTitle: "30-day price trend",
        perQuintal: "per quintal",
        volumeNote: "4-market sample quotes",
      },
      schemesPage: {
        filterAll: "All",
        benefitLabel: "Benefit",
        deadlineLabel: "Deadline",
        applyBtn: "Mark as applied",
        appliedBtn: "Application recorded",
      },
      communityPage: {
        groupsTitle: "Active grower groups",
        questionsTitle: "Recent field questions",
        askBtn: "Ask a question",
        questionPlaceholder: "Ask the community about pests, irrigation, or fertilizer timing...",
        groupLabel: "Group",
        postQuestion: "Post question",
        helpfulBtn: "Helpful",
        membersLabel: "members",
      },
      assistantPage: {
        welcome: "Hello Amara. I have reviewed your field status, weather forecast, and market quotes. Choose a suggested question or type your own below.",
        suggestionsTitle: "Suggested questions",
        suggestions: [
          {
            id: "spray",
            q: "When to spray North Paddock?",
            a: "Hold off on spraying today. Light rain begins around 3 pm with 18 km/h wind, which will wash off foliar inputs. Your best window is tomorrow between 6:00 am and 10:00 am when rain chance drops to 10% and wind eases to 7 km/h.",
          },
          {
            id: "maize",
            q: "Where to sell maize?",
            a: "Hassan Market currently offers the strongest maize quote at Rs 2,340/qtl (+6.4% over 30 days), followed by Tumkur Mandi at Rs 2,290/qtl. Holding 2 to 3 days for dry grain under 14% moisture should improve net realization.",
          },
          {
            id: "schemes",
            q: "Which schemes I qualify for?",
            a: "Based on your 30.5 ha farm profile, you are marked Eligible for the Soil Health Card Micronutrient Grant (closing soon) and PM-KISAN Seasonal Installment. Your PM Fasal Bima Yojana Rabi cover is already marked Applied.",
          },
        ],
        placeholder: "Ask about spraying, crops, market prices, or schemes...",
        sendBtn: "Send",
        fallbackPrefix: "Sample guidance for",
        fallbackBody: "Check the Weather tab for tomorrow's 6–10 am low-wind spray slot, compare 4-market prices in Market & Sales, or browse matching inputs in the Fertilizers store.",
      },
      reportsPage: {
        downloadBtn: "Download CSV",
        downloadedMsg: "Downloaded CSV summary:",
        rowsLabel: "Records",
        updatedLabel: "Updated",
      },
    },
    hi: {
            cartText: "कार्ट",
      searchPlaceholder: "उर्वरक, पोषक तत्व या फसलें खोजें",
      seasonLabel: "मौसम · नमूना डेटा",
      seasonValue: "रबी बुवाई अवधि",
      seasonSub: "₹1,000+ के ऑर्डर पर मुफ्त डिलीवरी",
      banner: {
        season: "<strong>रबी मौसम 2026</strong> · बुवाई का समय सक्रिय है",
        weather: "<strong>26°C साफ आसमान</strong> · आर्द्रता 54% · हवा 8 किमी/घंटा",
        soil: "<strong>मिट्टी की नमी: 48%</strong> · बुवाई के लिए अनुकूल",
        advisory: "<strong>सलाह:</strong> दोपहर 3 बजे से पहले छिड़काव की सिफारिश की जाती है"
      },
sampleData: "नमूना डेटा",
      logActivity: "+ गतिविधि दर्ज करें",
      nav: {
        Dashboard: "डैशबोर्ड",
        "AI Assistant": "एआई सहायक",
        Fields: "खेत",
        "Crops & Seasons": "फसल और मौसम",
        Tasks: "कार्य",
        Inventory: "भंडार",
        Fertilizers: "उर्वरक",
        Harvest: "कटाई",
        Weather: "मौसम",
        "Market & Sales": "बाजार और बिक्री",
        "Govt. Schemes": "सरकारी योजनाएं",
        Community: "समुदाय",
        Reports: "रिपोर्ट",
      },
      titles: {
        Dashboard: "सुप्रभात, अमारा",
        "AI Assistant": "एआई कृषि सहायक",
        Fields: "खेत प्रबंधन",
        "Crops & Seasons": "फसल और मौसम योजना",
        Tasks: "खेत के कार्य",
        Inventory: "इनपुट भंडार",
        Harvest: "कटाई अनुसूची",
        Weather: "मौसम पूर्वानुमान",
        "Market & Sales": "बाजार और बिक्री",
        "Govt. Schemes": "सरकारी योजनाएं",
        Community: "किसान समुदाय",
        Reports: "रिपोर्ट केंद्र",
      },
      subtitles: {
        Dashboard: "आज आपके खेत में जिन बातों पर ध्यान देना है, उनका सारांश यहाँ है।",
        "AI Assistant": "छिड़काव समय, मंडी भाव, पोषण या सरकारी योजनाओं के बारे में पूछें।",
        Fields: "सभी 6 खेतों, मिट्टी की नमी, फसल चरण और तैयारी की निगरानी करें।",
        "Crops & Seasons": "रबी, खरीफ और जायद मौसम के लिए बुवाई और कटाई का समय देखें।",
        Tasks: "दैनिक कृषि कार्यों, नियत दिनों और कार्य स्थिति को ट्रैक करें।",
        Inventory: "स्टॉक स्तर देखें; एम्बर बार कम स्टॉक को दर्शाते हैं।",
        Harvest: "आगामी कटाई तिथियां, नमी स्तर और मासिक उपज।",
        Weather: "हवा, बारिश की संभावना और छिड़काव सलाह के साथ 7-दिन का पूर्वानुमान।",
        "Market & Sales": "मासिक बिक्री आय और 4 स्थानीय मंडियों के फसल भाव।",
        "Govt. Schemes": "कृषि सब्सिडी, बीमा और आवेदन स्थिति की जांच करें।",
        Community: "क्षेत्रीय किसान समूहों से जुड़ें और व्यावहारिक प्रश्न पूछें।",
        Reports: "संरचित फार्म सारांश CSV फ़ाइल के रूप में डाउनलोड करें (नमूना डेटा)।",
      },
      tags: {
        Policy: "नीति",
        Weather: "मौसम",
        Prices: "भाव",
        Technology: "तकनीक",
        Inputs: "इनपुट",
        Growing: "बढ़वार",
        Harvest: "कटाई",
        Sowing: "बुवाई",
        Ready: "तैयार",
        Eligible: "पात्र",
        "Closing soon": "जल्द बंद",
        Applied: "आवेदित",
        "Low stock": "कम स्टॉक",
        "In stock": "उपलब्ध",
        Good: "उत्तम",
        Delay: "टालें",
        Avoid: "न करें",
        Open: "लंबित",
        Done: "पूर्ण",
      },
      dashboard: {
        kpiFields: "सक्रिय खेत",
        kpiFieldsSub: "3 कटाई के लिए तैयार",
        kpiTasks: "लंबित कार्य",
        kpiTasksSub: "4 आज देय हैं",
        kpiWater: "जल उपयोग (सप्ताह)",
        kpiWaterVal: "42 kL",
        kpiWaterSub: "योजना से 8% कम",
        kpiStock: "कम स्टॉक वस्तुएं",
        kpiStockSub: "जल्द ऑर्डर करें",
        newsTitle: "आज की कृषि खबरें",
        newsSub: "कृषि स्रोतों से दैनिक अपडेट",
        fieldStatus: "खेत की स्थिति",
        toHarvest: "कटाई तक",
        yieldChart: "मासिक उपज (टन)",
        forecastLabel: "आज · खेत का मौसम",
        forecastBody: "दोपहर 3 बजे से हल्की बारिश। नॉर्थ पैडॉक पर छिड़काव टालें।",
        tasksTitle: "आज के कार्य",
        activityTitle: "कृषि गतिविधि दर्ज करें",
        activityPlaceholder: "कार्य लिखें (जैसे रिवर ब्लॉक में यूरिया टॉप-ड्रेसिंग)",
        activityFieldLabel: "खेत",
        saveActivity: "गतिविधि सहेजें",
        cancel: "रद्द करें",
        activityLogged: "गतिविधि आज के कार्यों में जोड़ दी गई।",
      },
      news: [
        {
          title: "बुवाई से पहले गेहूं के न्यूनतम समर्थन मूल्य की घोषणा",
          source: "एग्री डेली",
          time: "1 घंटा पहले",
          tag: "Policy",
        },
        {
          title: "इस सप्ताहांत उत्तरी जिलों में शीत लहर की संभावना",
          source: "वेदर डेस्क",
          time: "3 घंटे पहले",
          tag: "Weather",
        },
        {
          title: "निर्यात मांग से बंदरगाह मंडियों में मक्का भाव बढ़े",
          source: "मार्केट वॉच",
          time: "5 घंटे पहले",
          tag: "Prices",
        },
        {
          title: "कम लागत वाली मिट्टी जांच किट ग्राम सेवा केंद्रों पर पहुंची",
          source: "फार्म टेक वीकली",
          time: "कल",
          tag: "Technology",
        },
        {
          title: "सर्दियों की फसल से पहले उर्वरक भंडार स्थिर",
          source: "एग्री डेली",
          time: "कल",
          tag: "Inputs",
        },
      ],
      fieldsPage: {
        allStatuses: "सभी",
        areaLabel: "क्षेत्रफल",
        moistureLabel: "नमी",
        soilLabel: "मिट्टी pH",
        progressLabel: "मौसम प्रगति",
      },
      cropsPage: {
        allSeasons: "सभी मौसम",
        sowingWindow: "बुवाई समय",
        harvestWindow: "कटाई समय",
        duration: "अवधि",
        targetYield: "लक्ष्य उपज",
        buyInputs: "उर्वरक स्टोर खोलें",
      },
      tasksPage: {
        newTaskBtn: "+ नया कार्य",
        taskPlaceholder: "कार्य लिखें (जैसे ईस्ट टेरेस ड्रिप लाइन जांच)",
        dueLabel: "नियत समय",
        fieldLabel: "खेत",
        addTask: "कार्य जोड़ें",
        filterAll: "सभी",
        filterOpen: "लंबित",
        filterDone: "पूर्ण",
        duePrefix: "देय:",
        remove: "हटाएं",
      },
      inventoryPage: {
        reorderBtn: "उर्वरक में पुनः ऑर्डर करें",
        thresholdNote: "एम्बर रंग न्यूनतम सुरक्षित स्टॉक से कम सामग्री दिखाता है।",
        unitLeft: "शेष",
        minReserve: "न्यूनतम स्टॉक",
      },
      harvestPage: {
        scheduleTitle: "कटाई अनुसूची",
        yieldTitle: "मासिक कटाई उत्पादन (टन)",
        readyOn: "लक्ष्य तिथि",
        estYield: "अनुमानित उपज",
        moisture: "दाने की नमी",
        markComplete: "कटाई पूर्ण चिह्नित करें",
        completedLabel: "कटाई पूर्ण",
      },
      weatherPage: {
        advisoryTitle: "छिड़काव और खेत कार्य सलाह",
        advisoryNote: "आज दोपहर 3 बजे के बाद हल्की बारिश और 18 किमी/घंटा हवा रहेगी। नॉर्थ पैडॉक पर छिड़काव कल सुबह 6 से 10 बजे के बीच करें।",
        outlookTitle: "7-दिन का मौसम पूर्वानुमान",
        rainChance: "बारिश",
        wind: "हवा",
        sprayStatus: "छिड़काव",
      },
      marketPage: {
        salesChartTitle: "मासिक बिक्री आय (रुपये)",
        mandiTitle: "4 मंडियों में फसल भाव",
        trendTitle: "30-दिन का मूल्य रुझान",
        perQuintal: "प्रति क्विंटल",
        volumeNote: "4-मंडी नमूना भाव",
      },
      schemesPage: {
        filterAll: "सभी",
        benefitLabel: "लाभ",
        deadlineLabel: "अंतिम तिथि",
        applyBtn: "आवेदित चिह्नित करें",
        appliedBtn: "आवेदन दर्ज",
      },
      communityPage: {
        groupsTitle: "सक्रिय किसान समूह",
        questionsTitle: "हाल के प्रश्न",
        askBtn: "प्रश्न पूछें",
        questionPlaceholder: "कीट नियंत्रण, सिंचाई या खाद के समय के बारे में पूछें...",
        groupLabel: "समूह",
        postQuestion: "प्रश्न पोस्ट करें",
        helpfulBtn: "उपयोगी",
        membersLabel: "सदस्य",
      },
      assistantPage: {
        welcome: "नमस्ते अमारा। मैंने आपके खेत, मौसम और मंडी भाव की समीक्षा की है। नीचे दिए गए सुझाव चुनें या अपना प्रश्न लिखें।",
        suggestionsTitle: "सुझाए गए प्रश्न",
        suggestions: [
          {
            id: "spray",
            q: "नॉर्थ पैडॉक में छिड़काव कब करें?",
            a: "आज छिड़काव न करें। दोपहर 3 बजे से हल्की बारिश और 18 किमी/घंटा हवा चलेगी। सबसे अच्छा समय कल सुबह 6:00 से 10:00 बजे के बीच है जब बारिश की संभावना 10% और हवा 7 किमी/घंटा रहेगी।",
          },
          {
            id: "maize",
            q: "मक्का कहाँ बेचना बेहतर रहेगा?",
            a: "हासन मंडी में मक्का का सबसे ऊँचा भाव 2,340 रुपये/क्विंटल (+6.4% 30-दिन वृद्धि) है, उसके बाद तुमकुर मंडी 2,290 रुपये/क्विंटल पर है। 14% से कम नमी होने पर बेचने से बेहतर लाभ मिलेगा।",
          },
          {
            id: "schemes",
            q: "मैं किन योजनाओं के लिए पात्र हूँ?",
            a: "आपके 30.5 हेक्टेयर खेत के आधार पर आप मृदा स्वास्थ्य कार्ड सूक्ष्म पोषक अनुदान (जल्द बंद) और पीएम-किसान किस्त के लिए पात्र हैं। पीएम फसल बीमा योजना (रबी) पहले से आवेदित है।",
          },
        ],
        placeholder: "छिड़काव, फसल, मंडी भाव या योजना के बारे में पूछें...",
        sendBtn: "भेजें",
        fallbackPrefix: "नमूना सलाह:",
        fallbackBody: "कल सुबह 6–10 बजे की कम हवा वाली छिड़काव खिड़की के लिए मौसम टैब देखें, बाजार और बिक्री में 4 मंडियों के भाव तुलना करें, या उर्वरक स्टोर से इनपुट चुनें।",
      },
      reportsPage: {
        downloadBtn: "CSV डाउनलोड करें",
        downloadedMsg: "CSV सारांश डाउनलोड किया गया:",
        rowsLabel: "रिकॉर्ड",
        updatedLabel: "अद्यतन",
      },
    },
    ta: {
            cartText: "கார்ட்",
      searchPlaceholder: "உரங்கள், ஊட்டச்சத்துக்கள் அல்லது பயிர்களைத் தேடுங்கள்",
      seasonLabel: "பருவம் · மாதிரி தரவு",
      seasonValue: "ரபி விதைப்பு காலம்",
      seasonSub: "₹1,000+ ஆர்டர்களுக்கு இலவச டெலிவரி",
      banner: {
        season: "<strong>ரபி பருவம் 2026</strong> · விதைப்பு காலம் தொடங்குகிறது",
        weather: "<strong>26°C தெளிவான வானம்</strong> · ஈரப்பதம் 54% · காற்று 8 கிಮೀ/மணி",
        soil: "<strong>மண் ஈரப்பதம்: 48%</strong> · விதைப்புக்கு உகந்தது",
        advisory: "<strong>ஆலோசனை:</strong> மதியம் 3 மணிக்குள் மருந்து தெளிப்பது நல்லது"
      },
sampleData: "மாதிரி தரவு",
      logActivity: "+ செயல் பதிவு",
      nav: {
        Dashboard: "முகப்பு",
        "AI Assistant": "AI உதவியாளர்",
        Fields: "வயல்கள்",
        "Crops & Seasons": "பயிர் & பருவம்",
        Tasks: "பணிகள்",
        Inventory: "கையிருப்பு",
        Fertilizers: "உரங்கள்",
        Harvest: "அறுவடை",
        Weather: "வானிலை",
        "Market & Sales": "சந்தை & விற்பனை",
        "Govt. Schemes": "அரசு திட்டங்கள்",
        Community: "சமூகம்",
        Reports: "அறிக்கைகள்",
      },
      titles: {
        Dashboard: "காலை வணக்கம், அமரா",
        "AI Assistant": "AI வேளாண் உதவியாளர்",
        Fields: "வயல் மேலாண்மை",
        "Crops & Seasons": "பயிர்கள் & பருவங்கள்",
        Tasks: "பண்ணை பணிகள்",
        Inventory: "கையிருப்பு நிலை",
        Harvest: "அறுவடை அட்டவணை",
        Weather: "வானிலை முன்னறிவிப்பு",
        "Market & Sales": "சந்தை & விற்பனை",
        "Govt. Schemes": "அரசு திட்டங்கள்",
        Community: "விவசாயிகள் சமூகம்",
        Reports: "அறிக்கைகள்",
      },
      subtitles: {
        Dashboard: "இன்று உங்கள் பண்ணையில் கவனிக்க வேண்டிய முக்கிய விவரங்கள்.",
        "AI Assistant": "தெளிப்பு நேரம், சந்தை விலை, உர ஆலோசனை அல்லது திட்டங்கள் குறித்து கேளுங்கள்.",
        Fields: "6 வயல்கள், மண் ஈரப்பதம், பயிர் வளர்ச்சி நிலை ஆகியவற்றை கண்காணிக்கவும்.",
        "Crops & Seasons": "ரபி, கரீப், சைத் பருவங்களுக்கான விதைப்பு மற்றும் அறுவடை கால அட்டவணை.",
        Tasks: "தினசரி பண்ணை பணிகள் மற்றும் கால அவகாசங்களை நிர்வகிக்கவும்.",
        Inventory: "உள்ளீட்டு கையிருப்பைப் பார்க்கவும்; குறைந்த கையிருப்பு ஆம்பர் நிறத்தில் காட்டப்படும்.",
        Harvest: "அறுவடை கால அட்டவணை, தானிய ஈரப்பதம் மற்றும் மாதாந்திர மகசூல்.",
        Weather: "காற்று வேகம், மழை வாய்ப்பு மற்றும் தெளிப்பு ஆலோசனையுடன் 7-நாள் வானிலை.",
        "Market & Sales": "மாதாந்திர விற்பனை வருவாய் மற்றும் 4 உள்ளூர் சந்தை விலைகள்.",
        "Govt. Schemes": "வேளாண் மானியங்கள், காப்பீடு மற்றும் விண்ணப்ப நிலையை பார்க்கவும்.",
        Community: "பகுதி விவசாயிகள் குழுக்களுடன் இணைந்து கேள்விகள் கேட்கவும்.",
        Reports: "பண்ணை சுருக்க அறிக்கைகளை CSV கோப்பாக பதிவிறக்கவும் (மாதிரி தரவு).",
      },
      tags: {
        Policy: "கொள்கை",
        Weather: "வானிலை",
        Prices: "விலை",
        Technology: "தொழில்நுட்பம்",
        Inputs: "உள்ளீடு",
        Growing: "வளர்ச்சி",
        Harvest: "அறுவடை",
        Sowing: "விதைப்பு",
        Ready: "தயார்",
        Eligible: "தகுதி",
        "Closing soon": "விரைவில் முடிவு",
        Applied: "விண்ணப்பித்தது",
        "Low stock": "குறைந்த கையிருப்பு",
        "In stock": "கையிருப்பில்",
        Good: "சிறந்தது",
        Delay: "தாமதிக்கவும்",
        Avoid: "தவிர்க்கவும்",
        Open: "நிலுவை",
        Done: "முடிந்தது",
      },
      dashboard: {
        kpiFields: "செயலில் உள்ள வயல்கள்",
        kpiFieldsSub: "3 அறுவடைக்கு தயார்",
        kpiTasks: "நிலுவை பணிகள்",
        kpiTasksSub: "4 இன்று முடிக்க வேண்டும்",
        kpiWater: "நீர் பயன்பாடு (வாரம்)",
        kpiWaterVal: "42 kL",
        kpiWaterSub: "திட்டத்தை விட 8% குறைவு",
        kpiStock: "குறைந்த கையிருப்பு",
        kpiStockSub: "விரைவில் ஆர்டர் செய்யவும்",
        newsTitle: "இன்றைய வேளாண் செய்திகள்",
        newsSub: "வேளாண் ஆதாரங்களில் இருந்து தினசரி புதுப்பிப்பு",
        fieldStatus: "வயல் நிலை",
        toHarvest: "அறுவடைக்கு",
        yieldChart: "மாதாந்திர மகசூல் (டன்)",
        forecastLabel: "இன்று · வயல் வானிலை",
        forecastBody: "மதியம் 3 மணி முதல் லேசான மழை. நார்த் பேடாக்கில் தெளிப்பை ஒத்திவைக்கவும்.",
        tasksTitle: "இன்றைய பணிகள்",
        activityTitle: "பண்ணை செயல் பதிவு",
        activityPlaceholder: "செயலை உள்ளிடவும் (எ.கா. ரிவர் பிளாக்கில் யூரியா இடப்பட்டது)",
        activityFieldLabel: "வயல்",
        saveActivity: "செயலை சேமி",
        cancel: "ரத்து",
        activityLogged: "இன்றைய பணிகளில் செயல் சேர்க்கப்பட்டது.",
      },
      news: [
        {
          title: "விதைப்பு பருவத்திற்கு முன் கோதுமை ஆதரவு விலை அறிவிப்பு",
          source: "அக்ரி டெய்லி",
          time: "1 மணி முன்",
          tag: "Policy",
        },
        {
          title: "வார இறுதியில் வட மாவட்டங்களில் குளிர் அலை வாய்ப்பு",
          source: "வானிலை பிரிவு",
          time: "3 மணி முன்",
          tag: "Weather",
        },
        {
          title: "ஏற்றுமதி தேவையால் துறைமுக சந்தைகளில் மக்காச்சோள விலை உயர்வு",
          source: "சந்தை கண்காணிப்பு",
          time: "5 மணி முன்",
          tag: "Prices",
        },
        {
          title: "குறைந்த விலை மண் பரிசோதனை கருவிகள் கிராம சேவை மையங்களுக்கு வந்தன",
          source: "பண்ணை தொழில்நுட்பம்",
          time: "நேற்று",
          tag: "Technology",
        },
        {
          title: "குளிர்கால பயிர் பருவத்திற்கு முன் உர கையிருப்பு சீராக உள்ளது",
          source: "அக்ரி டெய்லி",
          time: "நேற்று",
          tag: "Inputs",
        },
      ],
      fieldsPage: {
        allStatuses: "அனைத்தும்",
        areaLabel: "பரப்பளவு",
        moistureLabel: "ஈரப்பதம்",
        soilLabel: "மண் pH",
        progressLabel: "பருவ முன்னேற்றம்",
      },
      cropsPage: {
        allSeasons: "அனைத்து பருவங்கள்",
        sowingWindow: "விதைப்பு காலம்",
        harvestWindow: "அறுவடை காலம்",
        duration: "கால அளவு",
        targetYield: "இலக்கு மகசூல்",
        buyInputs: "உரங்கள் கடை திற",
      },
      tasksPage: {
        newTaskBtn: "+ புதிய பணி",
        taskPlaceholder: "பணியை உள்ளிடவும் (எ.கா. ஈஸ்ட் டெரஸ் சொட்டு நீர் குழாய் சரிபார்)",
        dueLabel: "காலக்கெடு",
        fieldLabel: "வயல்",
        addTask: "பணி சேர்",
        filterAll: "அனைத்தும்",
        filterOpen: "நிலுவை",
        filterDone: "முடிந்தவை",
        duePrefix: "கெடு:",
        remove: "நீக்கு",
      },
      inventoryPage: {
        reorderBtn: "உரங்களில் மீண்டும் ஆர்டர் செய்",
        thresholdNote: "ஆம்பர் நிறம் குறைந்தபட்ச கையிருப்புக்கு கீழே உள்ளதைக் காட்டுகிறது.",
        unitLeft: "மீதம்",
        minReserve: "குறைந்தபட்ச இருப்பு",
      },
      harvestPage: {
        scheduleTitle: "அறுவடை அட்டவணை",
        yieldTitle: "மாதாந்திர அறுவடை அளவு (டன்)",
        readyOn: "இலக்கு தேதி",
        estYield: "மதிப்பீட்டு மகசூல்",
        moisture: "தானிய ஈரப்பதம்",
        markComplete: "அறுவடை முடிந்தது",
        completedLabel: "அறுவடை செய்யப்பட்டது",
      },
      weatherPage: {
        advisoryTitle: "தெளிப்பு மற்றும் வயல் செயல்பாடு ஆலோசனை",
        advisoryNote: "இன்று மதியம் 3 மணிக்கு லேசான மழை மற்றும் 18 கி.மீ/மணி காற்று வீசும். நார்த் பேடாக்கில் தெளிப்பை நாளை காலை 6 முதல் 10 மணிக்குள் செய்யவும்.",
        outlookTitle: "7-நாள் வானிலை முன்னறிவிப்பு",
        rainChance: "மழை",
        wind: "காற்று",
        sprayStatus: "தெளிப்பு",
      },
      marketPage: {
        salesChartTitle: "மாதாந்திர விற்பனை வருவாய் (INR)",
        mandiTitle: "4 சந்தைகளில் பயிர் விலைகள்",
        trendTitle: "30-நாள் விலை போக்கு",
        perQuintal: "குவிண்டால்",
        volumeNote: "4-சந்தை மாதிரி விலை",
      },
      schemesPage: {
        filterAll: "அனைத்தும்",
        benefitLabel: "பயன்",
        deadlineLabel: "கடைசி தேதி",
        applyBtn: "விண்ணப்பித்ததாக குறி",
        appliedBtn: "விண்ணப்பம் பதிவு",
      },
      communityPage: {
        groupsTitle: "செயலில் உள்ள விவசாய குழுக்கள்",
        questionsTitle: "சமீபத்திய கேள்விகள்",
        askBtn: "கேள்வி கேள்",
        questionPlaceholder: "பூச்சி கட்டுப்பாடு, பாசனம் அல்லது உர நேரம் குறித்து கேளுங்கள்...",
        groupLabel: "குழு",
        postQuestion: "கேள்வி பதிவிடு",
        helpfulBtn: "பயனுள்ளது",
        membersLabel: "உறுப்பினர்கள்",
      },
      assistantPage: {
        welcome: "வணக்கம் அமரா. உங்கள் வயல் நிலை, வானிலை மற்றும் சந்தை விலையை ஆய்வு செய்துள்ளேன். கீழே உள்ள கேள்விகளை தேர்ந்தெடுக்கவும் அல்லது உங்கள் கேள்வியை தட்டச்சு செய்யவும்.",
        suggestionsTitle: "பரிந்துரைக்கப்பட்ட கேள்விகள்",
        suggestions: [
          {
            id: "spray",
            q: "நார்த் பேடாக்கில் எப்போது தெளிக்க வேண்டும்?",
            a: "இன்று தெளிக்க வேண்டாம். மதியம் 3 மணி முதல் லேசான மழையும் 18 கி.மீ/மணி காற்றும் இருக்கும். நாளை காலை 6:00 முதல் 10:00 மணிக்குள் தெளிப்பது சிறந்தது (மழை வாய்ப்பு 10%, காற்று 7 கி.மீ/மணி).",
          },
          {
            id: "maize",
            q: "மக்காச்சோளத்தை எங்கு விற்பது சிறந்தது?",
            a: "ஹாசன் சந்தையில் மக்காச்சோளம் குவிண்டாலுக்கு ரூ.2,340 (+6.4% 30-நாள் உயர்வு) என அதிக விலையில் உள்ளது; தும்கூர் மண்டியில் ரூ.2,290 உள்ளது.",
          },
          {
            id: "schemes",
            q: "நான் எந்த அரசு திட்டங்களுக்கு தகுதியானவர்?",
            a: "உங்கள் 30.5 ஹெக்டேர் பண்ணை விவரப்படி, மண் வள அட்டை நுண்ணூட்ட மானியம் (விரைவில் முடிவு) மற்றும் பிஎம்-கிசான் தவணைக்கு தகுதியுள்ளீர்கள். பிஎம் பயிர் காப்பீடு ஏற்கனவே விண்ணப்பிக்கப்பட்டுள்ளது.",
          },
        ],
        placeholder: "தெளிப்பு, பயிர், சந்தை விலை அல்லது திட்டம் குறித்து கேளுங்கள்...",
        sendBtn: "அனுப்பு",
        fallbackPrefix: "மாதிரி ஆலோசனை:",
        fallbackBody: "நாளை காலை 6–10 மணி குறைந்த காற்று நேரத்தை வானிலை பக்கத்தில் பார்க்கவும், சந்தை & விற்பனையில் 4 சந்தை விலைகளை ஒப்பிடவும், அல்லது உரங்கள் கடையில் இடுபொருட்களை பார்க்கவும்.",
      },
      reportsPage: {
        downloadBtn: "CSV பதிவிறக்கு",
        downloadedMsg: "CSV சுருக்கம் பதிவிறக்கப்பட்டது:",
        rowsLabel: "பதிவுகள்",
        updatedLabel: "புதுப்பிப்பு",
      },
    },
    kn: {
        sampleData: "ಮಾದರಿ ಡೇಟಾ",
        logActivity: "+ ಚಟುವಟಿಕೆ ದಾಖಲಿಸಿ",
        cartText: "ಕಾರ್ಟ್",
        searchPlaceholder: "ಗೊಬ್ಬರಗಳು, ಪೋಷಕಾಂಶಗಳು ಅಥವಾ ಬೆಳೆಗಳನ್ನು ಹುಡುಕಿ",
        seasonLabel: "ಋತು · ಮಾದರಿ ಡೇಟಾ",
        seasonValue: "ರಬಿ ಬಿತ್ತನೆ ಅವಧಿ",
        seasonSub: "₹1,000+ ಆರ್ಡರ್‌ಗಳಿಗೆ ಉಚಿತ ವಿತರಣೆ",
        banner: {
          season: "<strong>ರಬಿ ಋತು 2026</strong> · ಬಿತ್ತನೆ ಅವಧಿ ಸಕ್ರಿಯವಾಗಿದೆ",
          weather: "<strong>26°C ಸ್ಪಷ್ಟ ಆಕಾಶ</strong> · ತೇವಾಂಶ 54% · ಗಾಳಿ 8 ಕಿಮೀ/ಗಂ",
          soil: "<strong>ಮಣ್ಣಿನ ತೇವಾಂಶ: 48%</strong> · ಬಿತ್ತನೆಗೆ ಸೂಕ್ತವಾಗಿದೆ",
          advisory: "<strong>ಸಲಹೆ:</strong> ಮಧ್ಯಾಹ್ನ 3 ಗಂಟೆಯ ಮೊದಲು ಔಷಧ ಸಿಂಪರಣೆ ಸೂಕ್ತ"
        },
        nav: {
          Dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
          "AI Assistant": "AI ಸಹಾಯಕ",
          Fields: "ಹೊಲಗಳು",
          "Crops & Seasons": "ಬೆಳೆಗಳು & ಋತುಗಳು",
          Tasks: "ಕಾರ್ಯಗಳು",
          Inventory: "ದಾಸ್ತಾನು",
          Fertilizers: "ರಸಗೊಬ್ಬರಗಳು",
          Harvest: "ಕೊಯ್ಲು",
          Weather: "ಹವಾಮಾನ",
          "Market & Sales": "ಮಾರುಕಟ್ಟೆ & ಮಾರಾಟ",
          "Govt. Schemes": "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
          Community: "ರೈತ ಸಮುದಾಯ",
          Reports: "ವರದಿಗಳು"
        },
        titles: {
          Dashboard: "ಶುಭೋದಯ, ಅಮರಾ",
          "AI Assistant": "AI ಕೃಷಿ ಸಹಾಯಕ",
          Fields: "ಹೊಲಗಳ ನಿರ್ವಹಣೆ",
          "Crops & Seasons": "ಬೆಳೆಗಳು & ಋತುಗಳು",
          Tasks: "ದೈನಂದಿನ ಕೃಷಿ ಕಾರ್ಯಗಳು",
          Inventory: "ಇನ್‌ಪುಟ್ ದಾಸ್ತಾನು ಸ್ಥಿತಿ",
          Fertilizers: "ರಸಗೊಬ್ಬರಗಳ ಅಂಗಡಿ",
          Harvest: "ಕೊಯ್ಲು ವೇಳಾಪಟ್ಟಿ",
          Weather: "ಕೃಷಿ ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ",
          "Market & Sales": "ಮಾರುಕಟ್ಟೆ & ಮಾರಾಟ ದರಗಳು",
          "Govt. Schemes": "ಕೃಷಿ ಸಬ್ಸಿಡಿ & ಯೋಜನೆಗಳು",
          Community: "ರೈತರ ಚರ್ಚಾ ಸಮುದಾಯ",
          Reports: "ಕೃಷಿ ವರದಿಗಳು"
        },
        subtitles: {
          Dashboard: "ಇಂದು ನಿಮ್ಮ ಹೊಲಗಳಲ್ಲಿ ಗಮನಿಸಬೇಕಾದ ಮುಖ್ಯ ವಿವರಗಳು.",
          "AI Assistant": "ಸಿಂಪರಣೆ ಸಮಯ, ಮಾರುಕಟ್ಟೆ ಬೆಲೆ, ಬೆಳೆ ಪೋಷಣೆ ಅಥವಾ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ.",
          Fields: "ಎಲ್ಲಾ 6 ಜಮೀನುಗಳು, ಮಣ್ಣಿನ ತೇವಾಂಶ ಮತ್ತು ಬೆಳೆ ಬೆಳವಣಿಗೆ ಹಂತಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
          "Crops & Seasons": "ರಬಿ, ಮುಂಗಾರು ಮತ್ತು ಬೇಸಿಗೆ ಬೆಳೆಗಳ ಬಿತ್ತನೆ ಮತ್ತು ಕೊಯ್ಲು ಯೋಜನೆ.",
          Tasks: "ದೈನಂದಿನ ಕೃಷಿ ಕೆಲಸಗಳು ಮತ್ತು ಗಡುವುಗಳನ್ನು ನಿರ್ವಹಿಸಿ.",
          Inventory: "ದಾಸ್ತಾನು ಪರಿಶೀಲಿಸಿ; ಕಡಿಮೆ ಇರುವ ವಸ್ತುಗಳನ್ನು ಹಳದಿ ಬಣ್ಣದಲ್ಲಿ ಗುರುತಿಸಲಾಗಿದೆ.",
          Fertilizers: "ಪ್ರಮಾಣೀಕೃತ ರಸಗೊಬ್ಬರಗಳು, ಕಾಂಪೋಸ್ಟ್ ಮತ್ತು ಪೋಷಕಾಂಶಗಳ ನೇರ ಪೂರೈಕೆ.",
          Harvest: "ಮುಂಬರುವ ಕೊಯ್ಲು ದಿನಗಳು, ಧಾನ್ಯದ ತೇವಾಂಶ ಮತ್ತು ಮಾಸಿಕ ಇಳುವರಿ.",
          Weather: "ಗಾಳಿಯ ವೇಗ, ಮಳೆ ಸಂಭವನೀಯತೆ ಮತ್ತು ಸಿಂಪರಣೆ ಸಲಹೆಯೊಂದಿಗೆ 7 ದಿನಗಳ ಹವಾಮಾನ.",
          "Market & Sales": "ಮಾಸಿಕ ಆದಾಯ ಮತ್ತು 4 ಸ್ಥಳೀಯ ಎಪಿಎಂಸಿ ಮಾರುಕಟ್ಟೆ ದರಗಳು.",
          "Govt. Schemes": "ಕೃಷಿ ಸಹಾಯಧನ, ಬೆಳೆ ವಿಮೆ ಮತ್ತು ಅರ್ಜಿ ಸ್ಥಿತಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.",
          Community: "ಪ್ರಾದೇಶಿಕ ಬೆಳೆಗಾರರ ಗುಂಪುಗಳೊಂದಿಗೆ ಸಂಪರ್ಕ ಸಾಧಿಸಿ ಮತ್ತು ಕೃಷಿ ಪ್ರಶ್ನೆಗಳನ್ನು ಚರ್ಚಿಸಿ.",
          Reports: "ಕೃಷಿ ವಿವರಗಳ ಸಾರಾಂಶವನ್ನು CSV ಫೈಲ್ ಆಗಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ."
        },
        tags: {
          Policy: "ನೀತಿ",
          Weather: "ಹವಾಮಾನ",
          Prices: "ಬೆಲೆಗಳು",
          Technology: "ತಂತ್ರಜ್ಞಾನ",
          Inputs: "ಪರಿಕರಗಳು",
          Growing: "ಬೆಳವಣಿಗೆ",
          Harvest: "ಕೊಯ್ಲು",
          Sowing: "ಬಿತ್ತನೆ",
          Ready: "ಸಿದ್ಧ",
          Eligible: "ಅರ್ಹ",
          "Closing soon": "ಶೀಘ್ರ ಮುಕ್ತಾಯ",
          Applied: "ಅರ್ಜಿ ಸಲ್ಲಿಸಲಾಗಿದೆ",
          "Low stock": "ಕಡಿಮೆ ದಾಸ್ತಾನು",
          "In stock": "ದಾಸ್ತಾನಿನಲ್ಲಿದೆ",
          Good: "ಉತ್ತಮ",
          Delay: "ವಿಳಂಬಿಸಿ",
          Avoid: "ತಪ್ಪಿಸಿ",
          Open: "ಬಾಕಿ",
          Done: "ಪೂರ್ಣಗೊಂಡಿದೆ"
        },
        dashboard: {
          kpiFields: "ಸಕ್ರಿಯ ಜಮೀನುಗಳು",
          kpiFieldsSub: "3 ಕೊಯ್ಲಿಗೆ ಸಿದ್ಧವಾಗಿವೆ",
          kpiTasks: "ಬಾಕಿ ಕೆಲಸಗಳು",
          kpiTasksSub: "4 ಇಂದು ಮುಗಿಸಬೇಕಿದೆ",
          kpiWater: "ವಾರದ ನೀರಿನ ಬಳಕೆ",
          kpiWaterVal: "42 kL",
          kpiWaterSub: "ಯೋಜನೆಗಿಂತ 8% ಕಡಿಮೆ",
          kpiStock: "ಕಡಿಮೆ ದಾಸ್ತಾನು ಐಟಂಗಳು",
          kpiStockSub: "ಶೀಘ್ರದಲ್ಲೇ ಮರು-ಆರ್ಡರ್ ಮಾಡಿ",
          newsTitle: "ಇಂದಿನ ಕೃಷಿ ಸುದ್ದಿಗಳು",
          newsSub: "ಕೃಷಿ ಮೂಲಗಳಿಂದ ದಿನಂಪ್ರತಿ ನವೀಕರಣ",
          fieldStatus: "ಜಮೀನಿನ ಸ್ಥಿತಿ",
          toHarvest: "ಕೊಯ್ಲಿಗೆ ಬಾಕಿ",
          yieldChart: "ಮಾಸಿಕ ಇಳುವರಿ (ಟನ್)",
          forecastLabel: "ಇಂದು · ಕೃಷಿ ಹವಾಮಾನ",
          forecastBody: "ಮಧ್ಯಾಹ್ನ 3 ಗಂಟೆಯಿಂದ ಸಾಧಾರಣ ಮಳೆ. ನಾರ್ತ್ ಪ್ಯಾಡಾಕ್‌ನಲ್ಲಿ ಸಿಂಪರಣೆ ಮುಂದೂಡಿ.",
          tasksTitle: "ಇಂದಿನ ಕೆಲಸಗಳು",
          activityTitle: "ಕೃಷಿ ಚಟುವಟಿಕೆ ದಾಖಲಿಸಿ",
          activityPlaceholder: "ಕೆಲಸವನ್ನು ವಿವರಿಸಿ (ಉದಾ: ರಿವರ್ ಬ್ಲಾಕ್‌ನಲ್ಲಿ ಯೂರಿಯಾ ಸಿಂಪರಣೆ ಮಾಡಲಾಗಿದೆ)",
          activityFieldLabel: "ಜಮೀನು",
          saveActivity: "ದಾಖಲಿಸಿ",
          cancel: "ರದ್ದುಮಾಡಿ",
          activityLogged: "ಕೆಲಸವನ್ನು ಇಂದಿನ ಪಟ್ಟಿಗೆ ಸೇರಿಸಲಾಗಿದೆ."
        },
        news: [
          {
            title: "ಬಿತ್ತನೆ ಹಂಗಾಮಿಗೂ ಮುನ್ನ ಗೋಧಿಗೆ ಬೆಂಬಲ ಬೆಲೆ ಘೋಷಣೆ",
            source: "ಕೃಷಿ ದಿನಪತ್ರಿಕೆ",
            time: "1 ಗಂಟೆ ಮುಂಚೆ",
            tag: "Policy"
          },
          {
            title: "ವಾರಾಂತ್ಯದಲ್ಲಿ ಉತ್ತರದ ಜಿಲ್ಲೆಗಳಲ್ಲಿ ಚಳಿ ಅಲೆ ಸಾಧ್ಯತೆ",
            source: "ಹವಾಮಾನ ವಿಭಾಗ",
            time: "3 ಗಂಟೆ ಮುಂಚೆ",
            tag: "Weather"
          },
          {
            title: "ರಫ್ತು ಬೇಡಿಕೆಯಿಂದ ಬಂದರು ಮಾರುಕಟ್ಟೆಗಳಲ್ಲಿ ಮೆಕ್ಕೆಜೋಳ ಬೆಲೆ ಏರಿಕೆ",
            source: "ಮಾರುಕಟ್ಟೆ ವಾಚ್",
            time: "5 ಗಂಟೆ ಮುಂಚೆ",
            tag: "Prices"
          },
          {
            title: "ಗ್ರಾಮ ಸೇವಾ ಕೇಂದ್ರಗಳಿಗೆ ಕಡಿಮೆ ವೆಚ್ಚದ ಮಣ್ಣು ಪರೀಕ್ಷಾ ಕಿಟ್‌ಗಳು",
            source: "ಕೃಷಿ ತಂತ್ರಜ್ಞಾನ",
            time: "ನಿನ್ನೆ",
            tag: "Technology"
          },
          {
            title: "ಚಳಿಗಾಲದ ಬೆಳೆ ಹಂಗಾಮಿಗಾಗಿ ರಸಗೊಬ್ಬರ ದಾಸ್ತಾನು ಸುಸ್ಥಿರ",
            source: "ಕೃಷಿ ದಿನಪತ್ರಿಕೆ",
            time: "ನಿನ್ನೆ",
            tag: "Inputs"
          }
        ],
        fieldsPage: {
          allStatuses: "ಎಲ್ಲಾ",
          areaLabel: "ವಿಸ್ತೀರ್ಣ",
          moistureLabel: "ತೇವಾಂಶ",
          soilLabel: "ಮಣ್ಣಿನ pH",
          progressLabel: "ಋತುವಿನ ಪ್ರಗತಿ"
        },
        cropsPage: {
          allSeasons: "ಎಲ್ಲಾ ಋತುಗಳು",
          sowingWindow: "ಬಿತ್ತನೆ ಕಾಲಾವಧಿ",
          harvestWindow: "ಕೊಯ್ಲು ಕಾಲಾವಧಿ",
          duration: "ಅವಧಿ",
          targetYield: "ನಿರೀಕ್ಷಿತ ಇಳುವರಿ",
          buyInputs: "ರಸಗೊಬ್ಬರ ಅಂಗಡಿ ತೆರೆಯಿರಿ"
        },
        tasksPage: {
          newTaskBtn: "+ ಹೊಸ ಕೆಲಸ",
          taskPlaceholder: "ಕೆಲಸದ ಹೆಸರು (ಉದಾ: ಈಸ್ಟ್ ಟೆರೇಸ್ ಹನಿ ನೀರಾವರಿ ಪರಿಶೀಲಿಸಿ)",
          dueLabel: "ಗಡುವು",
          fieldLabel: "ಜಮೀನು",
          addTask: "ಕೆಲಸ ಸೇರಿಸಿ",
          filterAll: "ಎಲ್ಲಾ",
          filterOpen: "ಬಾಕಿ",
          filterDone: "ಪೂರ್ಣಗೊಂಡಿದೆ",
          duePrefix: "ಗಡುವು:",
          remove: "ಅಳಿಸಿ"
        },
        inventoryPage: {
          reorderBtn: "ರಸಗೊಬ್ಬರದಲ್ಲಿ ಮರು-ಆರ್ಡರ್ ಮಾಡಿ",
          thresholdNote: "ಹಳದಿ ಬಣ್ಣದ ವಸ್ತುಗಳು ಕನಿಷ್ಠ ಮೀಸಲು ಮಿತಿಗಿಂತ ಕಡಿಮೆಯಿವೆ.",
          unitLeft: "ಉಳಿದಿದೆ",
          minReserve: "ಕನಿಷ್ಠ ಮೀಸಲು"
        },
        harvestPage: {
          scheduleTitle: "ಕೊಯ್ಲು ವೇಳಾಪಟ್ಟಿ",
          yieldTitle: "ಮಾಸಿಕ ಕೊಯ್ಲು ಪ್ರಮಾಣ (ಟನ್‌ಗಳು)",
          readyOn: "ಗುರಿ ದಿನಾಂಕ",
          estYield: "ಅಂದಾಜು ಇಳುವರಿ",
          moisture: "ಧಾನ್ಯದ ತೇವಾಂಶ",
          markComplete: "ಕೊಯ್ಲು ಮುಗಿದಿದೆ ಎಂದು ಗುರುತಿಸಿ",
          completedLabel: "ಕೊಯ್ಲು ಮಾಡಲಾಗಿದೆ"
        },
        weatherPage: {
          advisoryTitle: "ಸಿಂಪರಣೆ ಮತ್ತು ಕ್ಷೇತ್ರ ಕಾರ್ಯಾಚರಣೆಗಳ ಸಲಹೆ",
          advisoryNote: "ಇಂದು ಮಧ್ಯಾಹ್ನ 3 ಗಂಟೆಗೆ ಲಘು ಮಳೆ ಹಾಗೂ 18 ಕಿಮೀ/ಗಂ ಗಾಳಿ ಬೀಸಲಿದೆ. ನಾರ್ತ್ ಪ್ಯಾಡಾಕ್ ಸಿಂಪರಣೆಯನ್ನು ನಾಳೆ ಬೆಳಿಗ್ಗೆ 6 ರಿಂದ 10 ಗಂಟೆಗೆ ಮುಂದೂಡಿ.",
          outlookTitle: "7 ದಿನಗಳ ಕೃಷಿ ಮುನ್ಸೂಚನೆ",
          rainChance: "ಮಳೆ",
          wind: "ಗಾಳಿ",
          sprayStatus: "ಸಿಂಪರಣೆ ಕಿಟಕಿ"
        },
        marketPage: {
          salesChartTitle: "ಮಾಸಿಕ ಮಾರಾಟ ಆದಾಯ (INR)",
          mandiTitle: "4 ಮಾರುಕಟ್ಟೆಗಳಲ್ಲಿ ಬೆಳೆ ಬೆಲೆಗಳು",
          trendTitle: "30-ದಿನಗಳ ಬೆಲೆ ಪ್ರವೃತ್ತಿ",
          perQuintal: "ಕ್ವಿಂಟಾಲ್ ಬೆಲೆ",
          volumeNote: "4-ಮಾರುಕಟ್ಟೆ ಮಾದರಿ ದರಗಳು"
        },
        schemesPage: {
          filterAll: "ಎಲ್ಲಾ",
          benefitLabel: "ಪ್ರಯೋಜನ",
          deadlineLabel: "ಕೊನೆಯ ದಿನಾಂಕ",
          applyBtn: "ಅರ್ಜಿ ಸಲ್ಲಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ",
          appliedBtn: "ಅರ್ಜಿ ದಾಖಲಾಗಿದೆ"
        },
        communityPage: {
          groupsTitle: "ಸಕ್ರಿಯ ಬೆಳೆಗಾರರ ಗುಂಪುಗಳು",
          questionsTitle: "ಇತ್ತೀಚಿನ ಕೃಷಿ ಪ್ರಶ್ನೆಗಳು",
          askBtn: "ಪ್ರಶ್ನೆ ಕೇಳಿ",
          questionPlaceholder: "ಕೀಟ ನಿರ್ವಹಣೆ, ನೀರಾವರಿ ಅಥವಾ ಗೊಬ್ಬರ ನೀಡುವ ಸಮಯದ ಬಗ್ಗೆ ಸಮುದಾಯಕ್ಕೆ ಕೇಳಿ...",
          groupLabel: "ಗುಂಪು",
          postQuestion: "ಪ್ರಶ್ನೆ ಪ್ರಕಟಿಸಿ",
          helpfulBtn: "ಉಪಯುಕ್ತ",
          membersLabel: "ಸದಸ್ಯರು"
        },
        assistantPage: {
          welcome: "ನಮಸ್ಕಾರ ಅಮರಾ. ನಿಮ್ಮ ಹೊಲಗಳ ಸ್ಥಿತಿ, ಹವಾಮಾನ ಮತ್ತು ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳನ್ನು ನಾನು ಪರಿಶೀಲಿಸಿದ್ದೇನೆ. ಕೆಳಗಿನ ಪ್ರಶ್ನೆಗಳಲ್ಲಿ ಒಂದನ್ನು ಆರಿಸಿ ಅಥವಾ ನಿಮ್ಮದೇ ಪ್ರಶ್ನೆಯನ್ನು ಬರೆಯಿರಿ.",
          suggestionsTitle: "ಸೂಚಿಸಲಾದ ಪ್ರಶ್ನೆಗಳು",
          suggestions: [
            {
              id: "spray",
              q: "ನಾರ್ತ್ ಪ್ಯಾಡಾಕ್‌ನಲ್ಲಿ ಯಾವಾಗ ಸಿಂಪರಣೆ ಮಾಡಬೇಕು?",
              a: "ಇಂದು ಸಿಂಪರಣೆ ಮಾಡಬೇಡಿ. ಮಧ್ಯಾಹ್ನ 3 ರಿಂದ ಲಘು ಮಳೆ ಮತ್ತು 18 ಕಿಮೀ/ಗಂ ಗಾಳಿ ಇರಲಿದೆ. ನಾಳೆ ಬೆಳಿಗ್ಗೆ 6:00 ರಿಂದ 10:00 ರ ನಡುವೆ ಸಿಂಪರಣೆಗೆ ಅತ್ಯುತ್ತಮ ಸಮಯ (ಮಳೆ ಸಂಭವನೀಯತೆ 10%, ಗಾಳಿ 7 ಕಿಮೀ/ಗಂ)."
            },
            {
              id: "maize",
              q: "ಮೆಕ್ಕೆಜೋಳವನ್ನು ಎಲ್ಲಿ ಮಾರಾಟ ಮಾಡುವುದು ಉತ್ತಮ?",
              a: "ಹಾಸನ ಎಪಿಎಂಸಿ ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಕ್ವಿಂಟಾಲ್‌ಗೆ ₹2,340 (+6.4% ಏರಿಕೆ) ಅತ್ಯುತ್ತಮ ದರ ಲಭ್ಯವಿದೆ; ತುಮಕೂರು ಮಂಡಿಯಲ್ಲಿ ₹2,290 ಇದೆ."
            },
            {
              id: "schemes",
              q: "ನಾನು ಯಾವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳಿಗೆ ಅರ್ಹನಾಗಿದ್ದೇನೆ?",
              a: "ನಿಮ್ಮ 30.5 ಹೆಕ್ಟೇರ್ ಜಮೀನು ವಿವರದ ಪ್ರಕಾರ, ನೀವು ಮಣ್ಣು ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಸೂಕ್ಷ್ಮ ಪೋಷಕಾಂಶ ಅನುದಾನ ಮತ್ತು ಪಿಎಂ-ಕಿಸಾನ್ ಕಂತಿಗೆ ಅರ್ಹರಾಗಿದ್ದೀರಿ. ಪಿಎಂ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆಗೆ ಈಗಾಗಲೇ ಅರ್ಜಿ ಸಲ್ಲಿಸಲಾಗಿದೆ."
            }
          ],
          placeholder: "ಸಿಂಪರಣೆ, ಬೆಳೆಗಳು, ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಅಥವಾ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ...",
          sendBtn: "ಕಳುಹಿಸಿ",
          fallbackPrefix: "ಮಾದರಿ ಮಾರ್ಗದರ್ಶನ:",
          fallbackBody: "ನಾಳೆಯ ಕಡಿಮೆ ಗಾಳಿಯ ಸಿಂಪರಣೆ ಸಮಯವನ್ನು ಹವಾಮಾನ ವಿಭಾಗದಲ್ಲಿ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳನ್ನು ಹೋಲಿಕೆ ಮಾಡಿ."
        },
        reportsPage: {
          downloadBtn: "CSV ಡೌನ್‌ಲೋಡ್",
          downloadedMsg: "CSV ಸಾರಾಂಶ ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ:",
          rowsLabel: "ದಾಖಲೆಗಳು",
          updatedLabel: "ನವೀಕರಿಸಲಾಗಿದೆ"
        }
      },
    te: {
        sampleData: "నమూనా డేటా",
        logActivity: "+ పనిని నమోదు చేయండి",
        cartText: "కార్ట్",
        searchPlaceholder: "ఎరువులు, పోషకాలు లేదా పంటల కోసం వెతకండి",
        seasonLabel: "సీజన్ · నమూనా డేటా",
        seasonValue: "రబీ విత్తే సమయం",
        seasonSub: "₹1,000+ ఆర్డర్‌లపై ఉచిత డెలివరీ",
        banner: {
          season: "<strong>రబీ సీజన్ 2026</strong> · విత్తన సమయం చురుగ్గా ఉంది",
          weather: "<strong>26°C నిర్మలమైన ఆకాశం</strong> · తేమ 54% · గాలి 8 కిమీ/గం",
          soil: "<strong>నేల తేమ: 48%</strong> · విత్తడానికి అనుకూలం",
          advisory: "<strong>సలహా:</strong> మధ్యాహ్నం 3 గంటల లోపు మందుల పిచికారీ ఉత్తమం"
        },
        nav: {
          Dashboard: "డాష్‌బోర్డ్",
          "AI Assistant": "AI సహాయకుడు",
          Fields: "పొలాలు",
          "Crops & Seasons": "పంటలు & సీజన్లు",
          Tasks: "పనులు",
          Inventory: "స్టాక్ నిల్వ",
          Fertilizers: "ఎరువులు",
          Harvest: "కోత",
          Weather: "వాతావరణం",
          "Market & Sales": "మార్కెట్ & అమ్మకాలు",
          "Govt. Schemes": "ప్రభుత్వ పథకాలు",
          Community: "రైతు సంఘం",
          Reports: "నివేదికలు"
        },
        titles: {
          Dashboard: "శుభోదయం, అమరా",
          "AI Assistant": "AI వ్యవసాయ సహాయకుడు",
          Fields: "పొలాల పర్యవేక్షణ",
          "Crops & Seasons": "పంటలు & సీజన్లు",
          Tasks: "వ్యవసాయ పనులు",
          Inventory: "ఇన్‌పుట్ నిల్వలు",
          Fertilizers: "ఎరువుల దుకాణం",
          Harvest: "పంట కోత షెడ్యూల్",
          Weather: "వ్యవసాయ వాతావరణం",
          "Market & Sales": "మార్కెట్ & అమ్మకాల ధరలు",
          "Govt. Schemes": "వ్యవసాయ పథకాలు",
          Community: "రైతుల చర్చా వేదిక",
          Reports: "వ్యవసాయ నివేదికలు"
        },
        subtitles: {
          Dashboard: "ఈ రోజు మీ పొలాల్లో శ్రద్ధ వహించాల్సిన ముఖ్య విషయాలు.",
          "AI Assistant": "పిచికారీ సమయం, మార్కెట్ ధరలు, పంట పోషణ లేదా పథకాల గురించి అడగండి.",
          Fields: "మొత్తం 6 పొలాలు, నేల తేమ మరియు పంట దశలను పర్యవేక్షించండి.",
          "Crops & Seasons": "రబీ, ఖరీఫ్ మరియు జైద్ సీజన్ల కోసం విత్తే మరియు కోత ప్రణాళిక.",
          Tasks: "రోజువారీ వ్యవసాయ కార్యకలాపాలు మరియు గడువులను ట్రాక్ చేయండి.",
          Inventory: "ఇన్‌పుట్ నిల్వలను చూడండి; తక్కువగా ఉన్నవి పసుపు రంగులో చూపబడతాయి.",
          Fertilizers: "ధృవీకరించబడిన ఎరువులు, కంపోస్ట్ మరియు పోషకాల సరఫరా.",
          Harvest: "రాబోయే పంట కోత రోజులు, ధాన్యం తేమ మరియు నెలవారీ దిగుబడి.",
          Weather: "గాలి వేగం, వర్షం సంభావ్యత మరియు పిచికారీ సలహాతో 7 రోజుల వాతావరణం.",
          "Market & Sales": "నెలవారీ ఆదాయం మరియు 4 స్థానిక మార్కెట్ ధరలు.",
          "Govt. Schemes": "రైతు సబ్సిడీలు, పంట బీమా మరియు దరఖాస్తు స్థితిని తెలుసుకోండి.",
          Community: "ప్రాంతీయ రైతు సమూహాలతో కనెక్ట్ అవ్వండి మరియు ప్రశ్నలు అడగండి.",
          Reports: "వ్యవసాయ నివేదికల సారాంశాన్ని CSV ఫైల్‌గా డౌన్‌లోడ్ చేయండి."
        },
        tags: {
          Policy: "విధానం",
          Weather: "వాతావరణం",
          Prices: "ధరలు",
          Technology: "సాంకేతికత",
          Inputs: "ఇన్‌పుట్‌లు",
          Growing: "పెరుగుదల",
          Harvest: "కోత",
          Sowing: "విత్తడం",
          Ready: "సిద్ధం",
          Eligible: "అర్హులు",
          "Closing soon": "త్వరలో ముగుస్తుంది",
          Applied: "దరఖాస్తు చేసారు",
          "Low stock": "తక్కువ నిల్వ",
          "In stock": "నిల్వ ఉంది",
          Good: "బాగుంది",
          Delay: "ఆలస్యం చేయండి",
          Avoid: "నివారించండి",
          Open: "పెండింగ్",
          Done: "పూర్తయింది"
        },
        dashboard: {
          kpiFields: "చురుకైన పొలాలు",
          kpiFieldsSub: "3 కోతకు సిద్ధంగా ఉన్నాయి",
          kpiTasks: "పెండింగ్ పనులు",
          kpiTasksSub: "4 ఈ రోజు చేయాలి",
          kpiWater: "నీటి వినియోగం (వారం)",
          kpiWaterVal: "42 kL",
          kpiWaterSub: "ప్లాన్ కంటే 8% తక్కువ",
          kpiStock: "తక్కువ నిల్వ ఉన్నవి",
          kpiStockSub: "త్వరగా ఆర్డర్ చేయండి",
          newsTitle: "నేటి వ్యవసాయ వార్తలు",
          newsSub: "వ్యవసాయ వనరుల నుండి రోజువారీ సమాచారం",
          fieldStatus: "పొలం స్థితి",
          toHarvest: "కోతకు సిద్ధం",
          yieldChart: "నెలవారీ దిగుబడి (టన్నులు)",
          forecastLabel: "ఈ రోజు · వాతావరణ అంచనా",
          forecastBody: "మధ్యాహ్నం 3 గంటల నుండి తేలికపాటి వర్షం. నార్త్ ప్యాడాక్‌లో పిచికారీ వాయిదా వేయండి.",
          tasksTitle: "ఈనాటి పనులు",
          activityTitle: "పనిని నమోదు చేయండి",
          activityPlaceholder: "పని వివరాలు (ఉదా: రివర్ బ్లాక్‌లో యూరియా వేయబడింది)",
          activityFieldLabel: "పొలం",
          saveActivity: "సేవ్ చేయండి",
          cancel: "రద్దు",
          activityLogged: "పని జాబితాలో చేర్చబడింది."
        },
        news: [
          {
            title: "విత్తన సీజన్ కంటే ముందే గోధుమ మద్దతు ధర ప్రకటన",
            source: "అగ్రి డైలీ",
            time: "1 గంట క్రితం",
            tag: "Policy"
          },
          {
            title: "వారాంతంలో ఉత్తర జిల్లాల్లో చలి తీవ్రత పెరిగే అవకాశం",
            source: "వాతావరణ విభాగం",
            time: "3 గంటల క్రితం",
            tag: "Weather"
          },
          {
            title: "ఎగుమతి డిమాండ్‌తో మార్కెట్లలో మొక్కజొన్న ధరలకు రెక్కలు",
            source: "మార్కెట్ వాచ్",
            time: "5 గంటల క్రితం",
            tag: "Prices"
          },
          {
            title: "గ్రామ రైతు సేవా కేంద్రాలకు తక్కువ ధరకే నేల పరీక్ష కిట్లు",
            source: "ఫార్మ్ టెక్",
            time: "నిన్న",
            tag: "Technology"
          },
          {
            title: "శీతాకాల పంటల సీజన్ కోసం సరిపడా ఎరువుల నిల్వలు",
            source: "అగ్రి డైలీ",
            time: "నిన్న",
            tag: "Inputs"
          }
        ],
        fieldsPage: {
          allStatuses: "అన్నీ",
          areaLabel: "విస్తీర్ణం",
          moistureLabel: "తేమ",
          soilLabel: "నేల pH",
          progressLabel: "సీజన్ పురోగతి"
        },
        cropsPage: {
          allSeasons: "అన్ని సీజన్లు",
          sowingWindow: "విత్తే సమయం",
          harvestWindow: "కోత సమయం",
          duration: "కాల వ్యవధి",
          targetYield: "లక్ష్య దిగుబడి",
          buyInputs: "ఎరువుల దుకాణం తెరవండి"
        },
        tasksPage: {
          newTaskBtn: "+ కొత్త పని",
          taskPlaceholder: "పని పేరు నమోదు చేయండి",
          dueLabel: "గడువు",
          fieldLabel: "పొలం",
          addTask: "పని జోడించు",
          filterAll: "అన్నీ",
          filterOpen: "పెండింగ్",
          filterDone: "పూర్తయినవి",
          duePrefix: "గడువు:",
          remove: "తొలగించు"
        },
        inventoryPage: {
          reorderBtn: "ఎరువులలో రీ-ఆర్డర్ చేయండి",
          thresholdNote: "పసుపు గుర్తు ఉన్న వస్తువులు కనీస నిల్వ కంటే తక్కువగా ఉన్నాయి.",
          unitLeft: "మిగిలి ఉంది",
          minReserve: "కనీస నిల్వ"
        },
        harvestPage: {
          scheduleTitle: "పంట కోత షెడ్యూల్",
          yieldTitle: "నెలవారీ దిగుబడి (టన్నులు)",
          readyOn: "లక్ష్య తేదీ",
          estYield: "అంచనా దిగుబడి",
          moisture: "గింజ తేమ",
          markComplete: "కోత పూర్తయినట్లు గుర్తించు",
          completedLabel: "కోత పూర్తయింది"
        },
        weatherPage: {
          advisoryTitle: "పిచికారీ మరియు పొలం పనుల సలహా",
          advisoryNote: "ఈ రోజు మధ్యాహ్నం 3 గంటలకు తేలికపాటి వర్షం మరియు గాలి వేగం ఉంటుంది. నార్త్ ప్యాడాక్ పిచికారీ రేపు ఉదయం 6 నుండి 10 గంటల మధ్య చేయండి.",
          outlookTitle: "7 రోజుల వాతావరణం",
          rainChance: "వర్షం",
          wind: "గాలి",
          sprayStatus: "పిచికారీ సమయం"
        },
        marketPage: {
          salesChartTitle: "నెలవారీ అమ్మకాల ఆదాయం (INR)",
          mandiTitle: "4 మార్కెట్లలో పంట ధరలు",
          trendTitle: "30 రోజుల ధర ట్రెండ్",
          perQuintal: "క్వింటాల్‌కు",
          volumeNote: "4-మార్కెట్ నమూనా ధరలు"
        },
        schemesPage: {
          filterAll: "అన్నీ",
          benefitLabel: "ప్రయోజనం",
          deadlineLabel: "చివరి తేదీ",
          applyBtn: "దరఖాస్తు చేసినట్లు గుర్తించు",
          appliedBtn: "దరఖాస్తు నమోదైంది"
        },
        communityPage: {
          groupsTitle: "చురుకైన రైతు సమూహాలు",
          questionsTitle: "ఇటీవలి ప్రశ్నలు",
          askBtn: "ప్రశ్న అడగండి",
          questionPlaceholder: "పురుగుల నివారణ, నీటి పారుదల లేదా ఎరువుల సమయం గురించి అడగండి...",
          groupLabel: "సమూహం",
          postQuestion: "ప్రశ్న పోస్ట్ చేయండి",
          helpfulBtn: "ఉపయోగపడింది",
          membersLabel: "సభ్యులు"
        },
        assistantPage: {
          welcome: "నమస్కారం అమరా. మీ పొలాల వివరాలు, వాతావరణం మరియు మార్కెట్ ధరలను సమీక్షించాను. క్రింది ప్రశ్నలలో ఒకదాన్ని ఎంచుకోండి లేదా మీ సొంత ప్రశ్నను టైప్ చేయండి.",
          suggestionsTitle: "సూచించిన ప్రశ్నలు",
          suggestions: [
            {
              id: "spray",
              q: "నార్త్ ప్యాడాక్‌లో ఎప్పుడు పిచికారీ చేయాలి?",
              a: "ఈ రోజు పిచికారీ చేయవద్దు. మధ్యాహ్నం 3 గంటల నుండి తేలికపాటి వర్షం మరియు గాలి ఉంటుంది. రేపు ఉదయం 6:00 నుండి 10:00 మధ్య పిచికారీ చేయడానికి అనువైన సమయం."
            },
            {
              id: "maize",
              q: "మొక్కజొన్న ఎక్కడ అమ్మడం మంచిది?",
              a: "హాసన్ మార్కెట్‌లో మొక్కజొన్న క్వింటాల్‌కు రూ. 2,340 (+6.4% పెరుగుదల) ఉత్తమ ధర ఉంది; తుమకూరులో రూ. 2,290 ఉంది."
            },
            {
              id: "schemes",
              q: "నేను ఏ ప్రభుత్వ పథకాలకు అర్హుడిని?",
              a: "మీ 30.5 హెక్టార్ల వివరాల ప్రకారం, మీరు సాయిల్ హెల్త్ కార్డ్ మైక్రోన్యూట్రియెంట్ గ్రాంట్ మరియు పీఎం-కిసాన్ వాయిదాకు అర్హులు."
            }
          ],
          placeholder: "పిచికారీ, పంటలు, ధరలు లేదా పథకాల గురించి అడగండి...",
          sendBtn: "పంపు",
          fallbackPrefix: "నమూనా సలహా:",
          fallbackBody: "వాతావరణ ట్యాబ్‌లో రేపటి గాలి తక్కువగా ఉండే సమయాన్ని తనిఖీ చేయండి లేదా మార్కెట్ ధరలను సరిపోల్చండి."
        },
        reportsPage: {
          downloadBtn: "CSV డౌన్‌లోడ్",
          downloadedMsg: "CSV నివేదిక డౌన్‌లోడ్ చేయబడింది:",
          rowsLabel: "రికార్డులు",
          updatedLabel: "నవీకరించబడింది"
        }
      },
    mr: {
        sampleData: "नमुना डेटा",
        logActivity: "+ शेती काम नोंदवा",
        cartText: "कार्ट",
        searchPlaceholder: "खते, पोषक घटक किंवा पिके शोधा",
        seasonLabel: "हंगाम · नमुना डेटा",
        seasonValue: "रब्बी पेरणीचा काळ",
        seasonSub: "₹1,000+ च्या ऑर्डर्सवर मोफत डिलिव्हरी",
        banner: {
          season: "<strong>रब्बी हंगाम 2026</strong> · पेरणीचा काळ सुरू आहे",
          weather: "<strong>26°C निरभ्र आकाश</strong> · आर्द्रता 54% · वारा 8 किमी/तास",
          soil: "<strong>जमिनीतील ओलावा: 48%</strong> · पेरणीसाठी उत्तम",
          advisory: "<strong>सल्ला:</strong> दुपारी 3 वाजेपूर्वी फवारणी करणे योग्य राहील"
        },
        nav: {
          Dashboard: "डॅशबोर्ड",
          "AI Assistant": "AI सहाय्यक",
          Fields: "शेते",
          "Crops & Seasons": "पिके आणि हंगाम",
          Tasks: "कामे",
          Inventory: "साठा",
          Fertilizers: "खते",
          Harvest: "कापणी",
          Weather: "हवामान",
          "Market & Sales": "बाजार आणि विक्री",
          "Govt. Schemes": "शासकीय योजना",
          Community: "शेतकरी समुदाय",
          Reports: "अहवाल"
        },
        titles: {
          Dashboard: "शुभ प्रभात, अमरा",
          "AI Assistant": "AI कृषी सहाय्यक",
          Fields: "शेत व्यवस्थापन",
          "Crops & Seasons": "पिके आणि हंगाम",
          Tasks: "दैनंदिन कामे",
          Inventory: "खते व औषधे साठा",
          Fertilizers: "खते दालन",
          Harvest: "कापणी वेळापत्रक",
          Weather: "हवामान अंदाज",
          "Market & Sales": "बाजार भाव आणि विक्री",
          "Govt. Schemes": "शासकीय कृषी योजना",
          Community: "शेतकरी संवाद",
          Reports: "शेती अहवाल"
        },
        subtitles: {
          Dashboard: "आज तुमच्या शेतात लक्ष देण्यासारख्या महत्त्वाच्या बाबी.",
          "AI Assistant": "फवारणी वेळ, बाजार भाव, पीक पोषण किंवा योजनांबद्दल विचारा.",
          Fields: "सर्व 6 शेतांचे निरीक्षण, जमिनीतील ओलावा आणि पीक वाढीचा टप्पा.",
          "Crops & Seasons": "रब्बी, खरीप आणि उन्हाळी पिकांच्या पेरणी आणि कापणीचे नियोजन.",
          Tasks: "दैनंदिन शेती कामे आणि जबाबदाऱ्यांचे व्यवस्थापन.",
          Inventory: "उपलब्ध साठा तपासा; कमी साठा पिवळ्या रंगात दर्शवला आहे.",
          Fertilizers: "प्रमाणित खते, सेंद्रिय खत आणि सूक्ष्म पोषक घटकांचा पुरवठा.",
          Harvest: "कापणीची तारीख, धान्यातील ओलावा आणि अंदाजे उत्पादन.",
          Weather: "वाऱ्याचा वेग, पाऊस अंदाज आणि फवारणी सल्ल्यासह 7 दिवसांचे हवामान.",
          "Market & Sales": "मासिक उत्पन्न आणि 4 स्थानिक बाजार समित्यांमधील भाव.",
          "Govt. Schemes": "कृषी अनुदाने, पीक विमा आणि अर्ज स्थिती तपासा.",
          Community: "इतर शेतकऱ्यांशी जोडून शेतीविषयक प्रश्नांवर चर्चा करा.",
          Reports: "शेतीचा सारांश CSV फाईल स्वरूपात डाउनलोड करा."
        },
        tags: {
          Policy: "धोरण",
          Weather: "हवामान",
          Prices: "दर",
          Technology: "तंत्रज्ञान",
          Inputs: "साहित्य",
          Growing: "वाढ",
          Harvest: "कापणी",
          Sowing: "पेरणी",
          Ready: "तयार",
          Eligible: "पात्र",
          "Closing soon": "लवकर संपत आहे",
          Applied: "अर्ज केला",
          "Low stock": "कमी साठा",
          "In stock": "उपलब्ध",
          Good: "चांगले",
          Delay: "पुढे ढकला",
          Avoid: "टाळा",
          Open: "प्रलंबित",
          Done: "पूर्ण"
        },
        dashboard: {
          kpiFields: "सक्रिय शेते",
          kpiFieldsSub: "3 कापणीसाठी तयार",
          kpiTasks: "प्रलंबित कामे",
          kpiTasksSub: "4 आज पूर्ण करायची आहेत",
          kpiWater: "पाण्याचा वापर (आठवडा)",
          kpiWaterVal: "42 kL",
          kpiWaterSub: "नियोजनापेक्षा 8% कमी",
          kpiStock: "कमी साठा असलेल्या वस्तू",
          kpiStockSub: "लवकर मागवा",
          newsTitle: "आजच्या कृषी बातम्या",
          newsSub: "कृषी जगतातील ताज्या घडामोडी",
          fieldStatus: "शेतांची स्थिती",
          toHarvest: "कापणीस तयार",
          yieldChart: "मासिक उत्पादन (टन)",
          forecastLabel: "आज · शेती हवामान",
          forecastBody: "दुपारी 3 नंतर हलका पाऊस. नॉर्थ पॅडॉकमध्ये फवारणी पुढे ढकला.",
          tasksTitle: "आजची कामे",
          activityTitle: "शेती कामाची नोंद करा",
          activityPlaceholder: "कामाचे वर्णन (उदा. रिव्हर ब्लॉकमध्ये युरिया दिला)",
          activityFieldLabel: "शेत",
          saveActivity: "नोंद ठेवा",
          cancel: "रद्द करा",
          activityLogged: "काम आजच्या यादीत जोडले गेले."
        },
        news: [
          {
            title: "पेरणी हंगामापूर्वी गव्हाच्या हमीभावात वाढ जाहीर",
            source: "अॅग्री डेली",
            time: "1 तासापूर्वी",
            tag: "Policy"
          },
          {
            title: "आठवड्याच्या शेवटी उत्तरेकडील भागात थंडीची लाट येण्याची शक्यता",
            source: "हवामान विभाग",
            time: "3 तासांपूर्वी",
            tag: "Weather"
          },
          {
            title: "निर्यात मागणीमुळे मक्याच्या बाजारभावात सुधारणा",
            source: "मार्केट वॉच",
            time: "5 तासांपूर्वी",
            tag: "Prices"
          },
          {
            title: "गावपातळीवरील केंद्रांवर माफक दरात माती परीक्षण किट्स उपलब्ध",
            source: "फार्म टेक",
            time: "काल",
            tag: "Technology"
          },
          {
            title: "हिवाळी हंगामासाठी खतांचा मुबलक साठा उपलब्ध",
            source: "अॅग्री डेली",
            time: "काल",
            tag: "Inputs"
          }
        ],
        fieldsPage: {
          allStatuses: "सर्व",
          areaLabel: "क्षेत्रफळ",
          moistureLabel: "ओलावा",
          soilLabel: "माती सामू (pH)",
          progressLabel: "हंगाम प्रगती"
        },
        cropsPage: {
          allSeasons: "सर्व हंगाम",
          sowingWindow: "पेरणी कालावधी",
          harvestWindow: "कापणी कालावधी",
          duration: "कालावधी",
          targetYield: "अपेक्षित उत्पादन",
          buyInputs: "खते दालन उघडा"
        },
        tasksPage: {
          newTaskBtn: "+ नवीन काम",
          taskPlaceholder: "कामाचे नाव टाका",
          dueLabel: "मुदत",
          fieldLabel: "शेत",
          addTask: "काम जोडा",
          filterAll: "सर्व",
          filterOpen: "प्रलंबित",
          filterDone: "पूर्ण",
          duePrefix: "मुदत:",
          remove: "हटवा"
        },
        inventoryPage: {
          reorderBtn: "खते दालनात मागवा",
          thresholdNote: "पिवळ्या रंगातील वस्तू किमान साठ्यापेक्षा कमी आहेत.",
          unitLeft: "शिल्लक",
          minReserve: "किमान साठा"
        },
        harvestPage: {
          scheduleTitle: "कापणी वेळापत्रक",
          yieldTitle: "मासिक उत्पादन (टन)",
          readyOn: "कापणी तारीख",
          estYield: "अंदाजे उत्पादन",
          moisture: "धान्यातील ओलावा",
          markComplete: "कापणी पूर्ण नोंदवा",
          completedLabel: "कापणी झाली"
        },
        weatherPage: {
          advisoryTitle: "फवारणी व शेती कामे सल्ला",
          advisoryNote: "आज दुपारी 3 वाजता हलका पाऊस आणि 18 किमी/तास वारा असेल. नॉर्थ पॅडॉकमध्ये फवारणी उद्या सकाळी 6 ते 10 दरम्यान करा.",
          outlookTitle: "7 दिवसांचा हवामान अंदाज",
          rainChance: "पाऊस",
          wind: "वारा",
          sprayStatus: "फवारणी वेळ"
        },
        marketPage: {
          salesChartTitle: "मासिक विक्री उत्पन्न (INR)",
          mandiTitle: "4 बाजार समित्यांमधील भाव",
          trendTitle: "30 दिवसांचा भाव कल",
          perQuintal: "प्रति क्विंटल",
          volumeNote: "4 बाजारांमधील नमुना दर"
        },
        schemesPage: {
          filterAll: "सर्व",
          benefitLabel: "लाभ",
          deadlineLabel: "शेवटची तारीख",
          applyBtn: "अर्ज केला म्हणून नोंदवा",
          appliedBtn: "नोंद झाली"
        },
        communityPage: {
          groupsTitle: "सक्रिय शेतकरी गट",
          questionsTitle: "नुकतेच विचारलेले प्रश्न",
          askBtn: "प्रश्न विचारा",
          questionPlaceholder: "कीड नियंत्रण, सिंचन किंवा खतांच्या वेळेबाबत विचारा...",
          groupLabel: "गट",
          postQuestion: "प्रश्न पाठवा",
          helpfulBtn: "उपयुक्त",
          membersLabel: "सदस्य"
        },
        assistantPage: {
          welcome: "नमस्कार अमरा. मी तुमच्या शेतांची स्थिती, हवामान आणि बाजार भाव तपासले आहेत. खालीलपैकी प्रश्न निवडा किंवा तुमचा प्रश्न विचारा.",
          suggestionsTitle: "सुचवलेले प्रश्न",
          suggestions: [
            {
              id: "spray",
              q: "नॉर्थ पॅडॉकमध्ये फवारणी कधी करावी?",
              a: "आज फवारणी करू नका. दुपारी 3 वाजल्यापासून हलका पाऊस आणि वारा असेल. उद्या सकाळी 6 ते 10 दरम्यान फवारणी करणे सर्वात उत्तम राहील."
            },
            {
              id: "maize",
              q: "मका कुठे विकणे जास्त फायदेशीर ठरेल?",
              a: "हासन बाजारात मक्याला ₹2,340/क्विंटल सर्वाधिक भाव मिळत आहे; तुमकूरमध्ये ₹2,290 भाव आहे."
            },
            {
              id: "schemes",
              q: "मी कोणत्या योजनांसाठी पात्र आहे?",
              a: "तुमच्या 30.5 हेक्टर क्षेत्रानुसार तुम्ही सॉईल हेल्थ कार्ड अनुदान आणि पीएम-किसान हप्त्यासाठी पात्र आहात."
            }
          ],
          placeholder: "फवारणी, पिके, बाजार भाव किंवा योजनांबद्दल विचारा...",
          sendBtn: "पाठवा",
          fallbackPrefix: "नमुना सल्ला:",
          fallbackBody: "हवामान विभागात उद्याच्या फवारणीची वेळ तपासा किंवा बाजार समितीमधील भावांची तुलना करा."
        },
        reportsPage: {
          downloadBtn: "CSV डाउनलोड करा",
          downloadedMsg: "CSV सारांश डाउनलोड झाला:",
          rowsLabel: "नोंदी",
          updatedLabel: "अद्यतनित"
        }
      },
    pa: {
        sampleData: "ਨਮੂਨਾ ਡੇਟਾ",
        logActivity: "+ ਖੇਤੀ ਕੰਮ ਦਰਜ ਕਰੋ",
        cartText: "ਕਾਰਟ",
        searchPlaceholder: "ਖਾਦਾਂ, ਪੋਸ਼ਕ ਤੱਤ ਜਾਂ ਫਸਲਾਂ ਦੀ ਖੋਜ ਕਰੋ",
        seasonLabel: "ਸੀਜ਼ਨ · ਨਮੂਨਾ ਡੇਟਾ",
        seasonValue: "ਹਾੜ੍ਹੀ ਬਿਜਾਈ ਸਮਾਂ",
        seasonSub: "₹1,000+ ਦੇ ਆਰਡਰ 'ਤੇ ਮੁਫ਼ਤ ਡਿਲੀਵਰੀ",
        banner: {
          season: "<strong>ਹਾੜ੍ਹੀ ਸੀਜ਼ਨ 2026</strong> · ਬਿਜਾਈ ਦਾ ਸਮਾਂ ਚੱਲ ਰਿਹਾ ਹੈ",
          weather: "<strong>26°C ਸਾਫ਼ ਅਸਮਾਨ</strong> · ਨਮੀ 54% · ਹਵਾ 8 ਕਿਲੋਮੀਟਰ/ਘੰਟਾ",
          soil: "<strong>ਜ਼ਮੀਨ ਦੀ ਨਮੀ: 48%</strong> · ਬਿਜਾਈ ਲਈ ਢੁਕਵੀਂ",
          advisory: "<strong>ਸਲਾਹ:</strong> ਦੁਪਹਿਰ 3 ਵਜੇ ਤੋਂ ਪਹਿਲਾਂ ਛਿੜਕਾਅ ਕਰਨ ਦੀ ਸਲਾਹ"
        },
        nav: {
          Dashboard: "ਡੈਸ਼ਬੋਰਡ",
          "AI Assistant": "AI ਸਹਾਇਕ",
          Fields: "ਖੇਤ",
          "Crops & Seasons": "ਫਸਲਾਂ ਅਤੇ ਸੀਜ਼ਨ",
          Tasks: "ਕੰਮ",
          Inventory: "ਸਟਾਕ",
          Fertilizers: "ਖਾਦਾਂ",
          Harvest: "ਵਾਢੀ",
          Weather: "ਮੌਸਮ",
          "Market & Sales": "ਮੰਡੀ ਅਤੇ ਵਿਕਰੀ",
          "Govt. Schemes": "ਸਰਕਾਰੀ ਸਕੀਮਾਂ",
          Community: "ਕਿਸਾਨ ਭਾਈਚਾਰਾ",
          Reports: "ਰਿਪੋਰਟਾਂ"
        },
        titles: {
          Dashboard: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ, ਅਮਰਾ",
          "AI Assistant": "AI ਖੇਤੀਬਾੜੀ ਸਹਾਇਕ",
          Fields: "ਖੇਤ ਪ੍ਰਬੰਧਨ",
          "Crops & Seasons": "ਫਸਲਾਂ ਅਤੇ ਸੀਜ਼ਨ",
          Tasks: "ਰੋਜ਼ਾਨਾ ਖੇਤੀ ਕੰਮ",
          Inventory: "ਇਨਪੁਟ ਸਟਾਕ ਸਥਿਤੀ",
          Fertilizers: "ਖਾਦਾਂ ਦੀ ਦੁਕਾਨ",
          Harvest: "ਵਾਢੀ ਸ਼ਡਿਊਲ",
          Weather: "ਖੇਤੀਬਾੜੀ ਮੌਸਮ ਅਨੁਮਾਨ",
          "Market & Sales": "ਮੰਡੀ ਭਾਅ ਅਤੇ ਵਿਕਰੀ",
          "Govt. Schemes": "ਸਰਕਾਰੀ ਸਬਸਿਡੀਆਂ ਅਤੇ ਸਕੀਮਾਂ",
          Community: "ਕਿਸਾਨ ਚਰਚਾ ਫੋਰਮ",
          Reports: "ਖੇਤੀ ਰਿਪੋਰਟਾਂ"
        },
        subtitles: {
          Dashboard: "ਅੱਜ ਤੁਹਾਡੇ ਖੇਤਾਂ ਵਿੱਚ ਧਿਆਨ ਦੇਣ ਯੋਗ ਜ਼ਰੂਰੀ ਜਾਣਕਾਰੀ।",
          "AI Assistant": "ਛਿੜਕਾਅ ਸਮਾਂ, ਮੰਡੀ ਭਾਅ, ਖਾਦਾਂ ਜਾਂ ਸਕੀਮਾਂ ਬਾਰੇ ਪੁੱਛੋ।",
          Fields: "ਸਾਰੇ 6 ਪਲਾਟਾਂ ਦੀ ਜ਼ਮੀਨੀ ਨਮੀ ਅਤੇ ਫਸਲ ਵਾਧੇ ਦੀ ਨਿਗਰਾਨੀ ਕਰੋ।",
          "Crops & Seasons": "ਹਾੜ੍ਹੀ, ਸਾਉਣੀ ਅਤੇ ਜ਼ਾਇਦ ਫਸਲਾਂ ਦੀ ਬਿਜਾਈ ਅਤੇ ਵਾਢੀ ਦੀ ਯੋਜਨਾ।",
          Tasks: "ਰੋਜ਼ਾਨਾ ਦੇ ਖੇਤੀ ਕੰਮਾਂ ਅਤੇ ਸਮਾਂ-ਸੀਮਾ ਦਾ ਪ੍ਰਬੰਧਨ।",
          Inventory: "ਸਟਾਕ ਵੇਖੋ; ਘੱਟ ਸਟਾਕ ਵਾਲੀਆਂ ਚੀਜ਼ਾਂ ਪੀਲੇ ਰੰਗ ਵਿੱਚ ਦਰਸਾਈਆਂ ਗਈਆਂ ਹਨ।",
          Fertilizers: "ਪ੍ਰਮਾਣਿਤ ਖਾਦਾਂ, ਕੰਪੋਸਟ ਅਤੇ ਪੋਸ਼ਕ ਤੱਤਾਂ ਦੀ ਸਪਲਾਈ।",
          Harvest: "ਆਉਣ ਵਾਲੀ ਵਾਢੀ ਦੇ ਦਿਨ, ਦਾਣਿਆਂ ਦੀ ਨਮੀ ਅਤੇ ਅੰਦਾਜ਼ਨ ਝਾੜ।",
          Weather: "ਹਵਾ ਦੀ ਗਤੀ, ਬਾਰਿਸ਼ ਸੰਭਾਵਨਾ ਅਤੇ ਛਿੜਕਾਅ ਸਲਾਹ ਨਾਲ 7 ਦਿਨਾਂ ਦਾ ਮੌਸਮ।",
          "Market & Sales": "ਮਹੀਨਾਵਾਰ ਆਮਦਨ ਅਤੇ 4 ਸਥਾਨਕ ਮੰਡੀਆਂ ਦੇ ਭਾਅ।",
          "Govt. Schemes": "ਖੇਤੀਬਾੜੀ ਸਬਸਿਡੀਆਂ, ਫਸਲ ਬੀਮਾ ਅਤੇ ਅਰਜ਼ੀ ਸਥਿਤੀ।",
          Community: "ਇਲਾਕੇ ਦੇ ਕਿਸਾਨਾਂ ਨਾਲ ਜੁੜੋ ਅਤੇ ਸਵਾਲ ਪੁੱਛੋ।",
          Reports: "ਖੇਤੀ ਰਿਪੋਰਟਾਂ ਦਾ ਸਾਰ CSV ਫਾਈਲ ਵਜੋਂ ਡਾਊਨਲੋਡ ਕਰੋ।"
        },
        tags: {
          Policy: "ਨੀਤੀ",
          Weather: "ਮੌਸਮ",
          Prices: "ਭਾਅ",
          Technology: "ਤਕਨਾਲੋਜੀ",
          Inputs: "ਸਮੱਗਰੀ",
          Growing: "ਵਾਧਾ",
          Harvest: "ਵਾਢੀ",
          Sowing: "ਬਿਜਾਈ",
          Ready: "ਤਿਆਰ",
          Eligible: "ਯੋਗ",
          "Closing soon": "ਜਲਦੀ ਖਤਮ",
          Applied: "ਅਰਜ਼ੀ ਦਿੱਤੀ",
          "Low stock": "ਘੱਟ ਸਟਾਕ",
          "In stock": "ਸਟਾਕ ਵਿੱਚ",
          Good: "ਵਧੀਆ",
          Delay: "ਦੇਰੀ ਕਰੋ",
          Avoid: "ਬਚੋ",
          Open: "ਬਾਕੀ",
          Done: "ਮੁਕੰਮਲ"
        },
        dashboard: {
          kpiFields: "ਸਰਗਰਮ ਖੇਤ",
          kpiFieldsSub: "3 ਵਾਢੀ ਲਈ ਤਿਆਰ",
          kpiTasks: "ਬਾਕੀ ਕੰਮ",
          kpiTasksSub: "4 ਅੱਜ ਮੁਕੰਮਲ ਕਰਨੇ ਹਨ",
          kpiWater: "ਪਾਣੀ ਦੀ ਵਰਤੋਂ (ਹਫ਼ਤਾ)",
          kpiWaterVal: "42 kL",
          kpiWaterSub: "ਯੋਜਨਾ ਨਾਲੋਂ 8% ਘੱਟ",
          kpiStock: "ਘੱਟ ਸਟਾਕ ਵਾਲੀਆਂ ਚੀਜ਼ਾਂ",
          kpiStockSub: "ਜਲਦੀ ਆਰਡਰ ਕਰੋ",
          newsTitle: "ਅੱਜ ਦੀਆਂ ਖੇਤੀ ਖ਼ਬਰਾਂ",
          newsSub: "ਖੇਤੀਬਾੜੀ ਸ੍ਰੋਤਾਂ ਤੋਂ ਰੋਜ਼ਾਨਾ ਅਪਡੇਟ",
          fieldStatus: "ਖੇਤਾਂ ਦੀ ਸਥਿਤੀ",
          toHarvest: "ਵਾਢੀ ਲਈ",
          yieldChart: "ਮਹੀਨਾਵਾਰ ਝਾੜ (ਟਨ)",
          forecastLabel: "ਅੱਜ · ਖੇਤੀ ਮੌਸਮ",
          forecastBody: "ਦੁਪਹਿਰ 3 ਵਜੇ ਤੋਂ ਹਲਕੀ ਬਾਰਿਸ਼। ਨਾਰਥ ਪੈਡੌਕ ਵਿੱਚ ਸਪਰੇਅ ਅੱਗੇ ਪਾਓ।",
          tasksTitle: "ਅੱਜ ਦੇ ਕੰਮ",
          activityTitle: "ਖੇਤੀ ਕੰਮ ਦਰਜ ਕਰੋ",
          activityPlaceholder: "ਕੰਮ ਦਾ ਵੇਰਵਾ (ਜਿਵੇਂ ਕਿ ਰਿਵਰ ਬਲਾਕ ਵਿੱਚ ਯੂਰੀਆ ਪਾਇਆ)",
          activityFieldLabel: "ਖੇਤ",
          saveActivity: "ਸੇਵ ਕਰੋ",
          cancel: "ਰੱਦ ਕਰੋ",
          activityLogged: "ਕੰਮ ਅੱਜ ਦੀ ਸੂਚੀ ਵਿੱਚ ਦਰਜ ਹੋ ਗਿਆ।"
        },
        news: [
          {
            title: "ਬਿਜਾਈ ਸੀਜ਼ਨ ਤੋਂ ਪਹਿਲਾਂ ਕਣਕ ਦੇ ਸਮਰਥਨ ਮੁੱਲ ਵਿੱਚ ਵਾਧਾ",
            source: "ਐਗਰੀ ਡੇਲੀ",
            time: "1 ਘੰਟਾ ਪਹਿਲਾਂ",
            tag: "Policy"
          },
          {
            title: "ਹਫ਼ਤੇ ਦੇ ਅੰਤ ਵਿੱਚ ਉੱਤਰੀ ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚ ਠੰਡ ਦੀ ਲਹਿਰ ਦੀ ਸੰਭਾਵਨਾ",
            source: "ਮੌਸਮ ਵਿਭਾਗ",
            time: "3 ਘੰਟੇ ਪਹਿਲਾਂ",
            tag: "Weather"
          },
          {
            title: "ਬਰਾਮਦ ਮੰਗ ਕਾਰਨ ਮੰਡੀਆਂ ਵਿੱਚ ਮੱਕੀ ਦੇ ਭਾਅ ਚੜ੍ਹੇ",
            source: "ਮਾਰਕੀਟ ਵਾਚ",
            time: "5 ਘੰਟੇ ਪਹਿਲਾਂ",
            tag: "Prices"
          },
          {
            title: "ਪਿੰਡ ਪੱਧਰੀ ਸੇਵਾ ਕੇਂਦਰਾਂ 'ਤੇ ਸਸਤੀਆਂ ਮਿੱਟੀ ਪਰਖ ਕਿੱਟਾਂ ਉਪਲਬਧ",
            source: "ਫਾਰਮ ਟੈਕ",
            time: "ਕੱਲ੍ਹ",
            tag: "Technology"
          },
          {
            title: "ਹਾੜ੍ਹੀ ਦੀਆਂ ਫਸਲਾਂ ਲਈ ਖਾਦਾਂ ਦਾ ਢੁਕਵਾਂ ਸਟਾਕ ਮੌਜੂਦ",
            source: "ਐਗਰੀ ਡੇਲੀ",
            time: "ਕੱਲ੍ਹ",
            tag: "Inputs"
          }
        ],
        fieldsPage: {
          allStatuses: "ਸਾਰੇ",
          areaLabel: "ਰਕਬਾ",
          moistureLabel: "ਨਮੀ",
          soilLabel: "ਮਿੱਟੀ ਦਾ pH",
          progressLabel: "ਸੀਜ਼ਨ ਪ੍ਰਗਤੀ"
        },
        cropsPage: {
          allSeasons: "ਸਾਰੇ ਸੀਜ਼ਨ",
          sowingWindow: "ਬਿਜਾਈ ਸਮਾਂ",
          harvestWindow: "ਵਾਢੀ ਸਮਾਂ",
          duration: "ਮਿਆਦ",
          targetYield: "ਟਾਰਗੇਟ ਝਾੜ",
          buyInputs: "ਖਾਦਾਂ ਦੀ ਦੁਕਾਨ ਖੋਲ੍ਹੋ"
        },
        tasksPage: {
          newTaskBtn: "+ ਨਵਾਂ ਕੰਮ",
          taskPlaceholder: "ਕੰਮ ਦਾ ਨਾਮ ਲਿਖੋ",
          dueLabel: "ਮਿਆਦ",
          fieldLabel: "ਖੇਤ",
          addTask: "ਕੰਮ ਜੋੜੋ",
          filterAll: "ਸਾਰੇ",
          filterOpen: "ਬਾਕੀ",
          filterDone: "ਮੁਕੰਮਲ",
          duePrefix: "ਮਿਆਦ:",
          remove: "ਹਟਾਓ"
        },
        inventoryPage: {
          reorderBtn: "ਖਾਦਾਂ ਵਿੱਚ ਮੁੜ ਆਰਡਰ ਕਰੋ",
          thresholdNote: "ਪੀਲੀਆਂ ਚੀਜ਼ਾਂ ਘੱਟੋ-ਘੱਟ ਸਟਾਕ ਤੋਂ ਘੱਟ ਹਨ।",
          unitLeft: "ਬਾਕੀ",
          minReserve: "ਘੱਟੋ-ਘੱਟ ਸਟਾਕ"
        },
        harvestPage: {
          scheduleTitle: "ਵਾਢੀ ਸ਼ਡਿਊਲ",
          yieldTitle: "ਮਹੀਨਾਵਾਰ ਝਾੜ (ਟਨ)",
          readyOn: "ਮਿੱਥੀ ਤਾਰੀਖ",
          estYield: "ਅੰਦਾਜ਼ਨ ਝਾੜ",
          moisture: "ਦਾਣਿਆਂ ਦੀ ਨਮੀ",
          markComplete: "ਵਾਢੀ ਮੁਕੰਮਲ ਦਰਜ ਕਰੋ",
          completedLabel: "ਵਾਢੀ ਹੋ ਗਈ"
        },
        weatherPage: {
          advisoryTitle: "ਸਪਰੇਅ ਅਤੇ ਖੇਤੀ ਕੰਮਾਂ ਬਾਰੇ ਸਲਾਹ",
          advisoryNote: "ਅੱਜ ਦੁਪਹਿਰ 3 ਵਜੇ ਹਲਕੀ ਬਾਰਿਸ਼ ਅਤੇ ਹਵਾ ਚੱਲਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ। ਨਾਰਥ ਪੈਡੌਕ ਵਿੱਚ ਸਪਰੇਅ ਭਲਕੇ ਸਵੇਰੇ 6 ਤੋਂ 10 ਵਜੇ ਵਿਚਕਾਰ ਕਰੋ।",
          outlookTitle: "7 ਦਿਨਾਂ ਦਾ ਮੌਸਮ ਅਨੁਮਾਨ",
          rainChance: "ਮੀਂਹ",
          wind: "ਹਵਾ",
          sprayStatus: "ਸਪਰੇਅ ਸਮਾਂ"
        },
        marketPage: {
          salesChartTitle: "ਮਹੀਨਾਵਾਰ ਵਿਕਰੀ ਆਮਦਨ (INR)",
          mandiTitle: "4 ਮੰਡੀਆਂ ਵਿੱਚ ਫਸਲਾਂ ਦੇ ਭਾਅ",
          trendTitle: "30 ਦਿਨਾਂ ਦਾ ਭਾਅ ਰੁਝਾਨ",
          perQuintal: "ਪ੍ਰਤੀ ਕੁਇੰਟਲ",
          volumeNote: "4 ਮੰਡੀਆਂ ਦੇ ਨਮੂਨਾ ਭਾਅ"
        },
        schemesPage: {
          filterAll: "ਸਾਰੇ",
          benefitLabel: "ਲਾਭ",
          deadlineLabel: "ਆਖਰੀ ਮਿਤੀ",
          applyBtn: "ਅਰਜ਼ੀ ਦਿੱਤੀ ਵਜੋਂ ਦਰਜ ਕਰੋ",
          appliedBtn: "ਅਰਜ਼ੀ ਦਰਜ ਹੋਈ"
        },
        communityPage: {
          groupsTitle: "ਸਰਗਰਮ ਕਿਸਾਨ ਗਰੁੱਪ",
          questionsTitle: "ਤਾਜ਼ਾ ਪੁੱਛੇ ਗਏ ਸਵਾਲ",
          askBtn: "ਸਵਾਲ ਪੁੱਛੋ",
          questionPlaceholder: "ਕੀੜੇ-ਮਕੌੜੇ, ਸਿੰਚਾਈ ਜਾਂ ਖਾਦਾਂ ਬਾਰੇ ਪੁੱਛੋ...",
          groupLabel: "ਗਰੁੱਪ",
          postQuestion: "ਸਵਾਲ ਪੋਸਟ ਕਰੋ",
          helpfulBtn: "ਲਾਹੇਵੰਦ",
          membersLabel: "ਮੈਂਬਰ"
        },
        assistantPage: {
          welcome: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਅਮਰਾ। ਮੈਂ ਤੁਹਾਡੇ ਖੇਤਾਂ ਦੀ ਸਥਿਤੀ, ਮੌਸਮ ਅਤੇ ਮੰਡੀ ਭਾਅ ਵੇਖੇ ਹਨ। ਹੇਠਾਂ ਦਿੱਤੇ ਸਵਾਲਾਂ ਵਿੱਚੋਂ ਚੁਣੋ ਜਾਂ ਆਪਣਾ ਸਵਾਲ ਪੁੱਛੋ।",
          suggestionsTitle: "ਸੁਝਾਏ ਗਏ ਸਵਾਲ",
          suggestions: [
            {
              id: "spray",
              q: "ਨਾਰਥ ਪੈਡੌਕ ਵਿੱਚ ਸਪਰੇਅ ਕਦੋਂ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ?",
              a: "ਅੱਜ ਸਪਰੇਅ ਨਾ ਕਰੋ। ਦੁਪਹਿਰ 3 ਵਜੇ ਤੋਂ ਹਲਕਾ ਮੀਂਹ ਅਤੇ ਹਵਾ ਰਹੇਗੀ। ਭਲਕੇ ਸਵੇਰੇ 6:00 ਤੋਂ 10:00 ਵਜੇ ਵਿਚਕਾਰ ਸਪਰੇਅ ਕਰਨਾ ਸਭ ਤੋਂ ਵਧੀਆ ਰਹੇਗਾ।"
            },
            {
              id: "maize",
              q: "ਮੱਕੀ ਕਿੱਥੇ ਵੇਚਣਾ ਸਭ ਤੋਂ ਵਧੀਆ ਰਹੇਗਾ?",
              a: "ਹਾਸਨ ਮੰਡੀ ਵਿੱਚ ਮੱਕੀ ਦਾ ਸਭ ਤੋਂ ਵੱਧ ਭਾਅ ₹2,340/ਕੁਇੰਟਲ ਮਿਲ ਰਿਹਾ ਹੈ; ਤੁਮਕੁਰ ਮੰਡੀ ਵਿੱਚ ₹2,290 ਹੈ।"
            },
            {
              id: "schemes",
              q: "ਮੈਂ ਕਿਹੜੀਆਂ ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਲਈ ਯੋਗ ਹਾਂ?",
              a: "ਤੁਹਾਡੇ 30.5 ਹੈਕਟੇਅਰ ਰਕਬੇ ਅਨੁਸਾਰ ਤੁਸੀਂ ਸੋਇਲ ਹੈਲਥ ਕਾਰਡ ਗ੍ਰਾਂਟ ਅਤੇ ਪੀਐੱਮ-ਕਿਸਾਨ ਕਿਸ਼ਤ ਲਈ ਯੋਗ ਹੋ।"
            }
          ],
          placeholder: "ਸਪਰੇਅ, ਫਸਲਾਂ, ਭਾਅ ਜਾਂ ਸਕੀਮਾਂ ਬਾਰੇ ਪੁੱਛੋ...",
          sendBtn: "ਭੇਜੋ",
          fallbackPrefix: "ਨਮੂਨਾ ਸਲਾਹ:",
          fallbackBody: "ਮੌਸਮ ਵਿਭਾਗ ਵਿੱਚ ਭਲਕੇ ਦੀ ਸਪਰੇਅ ਵਿੰਡੋ ਵੇਖੋ ਜਾਂ ਮੰਡੀ ਭਾਵਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ।"
        },
        reportsPage: {
          downloadBtn: "CSV ਡਾਊਨਲੋਡ ਕਰੋ",
          downloadedMsg: "CSV ਰਿਪੋਰਟ ਡਾਊਨਲੋਡ ਹੋ ਗਈ:",
          rowsLabel: "ਰਿਕਾਰਡ",
          updatedLabel: "ਅਪਡੇਟ ਹੋਇਆ"
        }
      },
    bn: {
        sampleData: "নমুনা তথ্য",
        logActivity: "+ কাজ নথিভুক্ত করুন",
        cartText: "কার্ট",
        searchPlaceholder: "সার, পুষ্টি উপাদান বা ফসল অনুসন্ধান করুন",
        seasonLabel: "মৌসুম · নমুনা তথ্য",
        seasonValue: "রবি বপন মৌসুম",
        seasonSub: "₹১,০০০+ অর্ডারে বিনামূল্যে ডেলিভারি",
        banner: {
          season: "<strong>রবি মৌসুম ২০২৬</strong> · বপনের সময় সক্রিয়",
          weather: "<strong>২৬°সে পরিষ্কার আকাশ</strong> · আর্দ্রতা ৫৪% · বাতাস ৮ কিমি/ঘণ্টা",
          soil: "<strong>মাটির আর্দ্রতা: ৪৮%</strong> · বপনের জন্য উপযুক্ত",
          advisory: "<strong>পরামর্শ:</strong> দুপুর ৩টার আগে স্প্রে করার পরামর্শ দেওয়া হচ্ছে"
        },
        nav: {
          Dashboard: "ড্যাশবোর্ড",
          "AI Assistant": "এআই সহায়ক",
          Fields: "জমি ও খামার",
          "Crops & Seasons": "ফসল ও মৌসুম",
          Tasks: "কাজসমূহ",
          Inventory: "মজুদ সম্ভার",
          Fertilizers: "সার ও পুষ্টি",
          Harvest: "ফসল তোলা",
          Weather: "আবহাওয়া",
          "Market & Sales": "বাজার ও বিক্রয়",
          "Govt. Schemes": "সরকারি প্রকল্প",
          Community: "কৃষক সমাজ",
          Reports: "প্রতিবেদন"
        },
        titles: {
          Dashboard: "সুপ্রভাত, অমরা",
          "AI Assistant": "এআই কৃষি সহায়ক",
          Fields: "খামার ব্যবস্থাপনা",
          "Crops & Seasons": "ফসল ও মৌসুম",
          Tasks: "দৈনন্দিন কৃষি কাজ",
          Inventory: "কৃষি উপকরণের মজুদ",
          Fertilizers: "সারের দোকান",
          Harvest: "ফসল তোলার সূচি",
          Weather: "কৃষি আবহাওয়া পূর্বাভাস",
          "Market & Sales": "বাজার দর ও বিক্রয়",
          "Govt. Schemes": "সরকারি কৃষি প্রকল্প",
          Community: "কৃষক আলোচনা সভা",
          Reports: "কৃষি প্রতিবেদন"
        },
        subtitles: {
          Dashboard: "আজ আপনার খামারে যে বিষয়গুলোতে নজর দেওয়া প্রয়োজন।",
          "AI Assistant": "স্প্রে করার সময়, বাজার দর, ফসলের পুষ্টি বা প্রকল্প সম্পর্কে জানুন।",
          Fields: "৬টি জমির মাটির আর্দ্রতা ও ফসলের বৃদ্ধি পর্যবেক্ষণ করুন।",
          "Crops & Seasons": "রবি, খরিফ ও জাইদ মৌসুমের বপন ও ফসল তোলার পরিকল্পনা।",
          Tasks: "দৈনন্দিন খামার পরিচালনা ও সময়সীমা ব্যবস্থাপনা।",
          Inventory: "মজুদ স্তর পরীক্ষা করুন; কম মজুদ হলুদ রঙে চিহ্নিত।",
          Fertilizers: "প্রত্যয়িত সার, জৈব কম্পোস্ট ও অনুখাদ্যের সরাসরি সরবরাহ।",
          Harvest: "আসন্ন ফসল তোলার তারিখ, দানার আর্দ্রতা ও ফলন।",
          Weather: "বাতাসের গতি, বৃষ্টিপাত ও স্প্রে করার পরামর্শসহ ৭ দিনের আবহাওয়া।",
          "Market & Sales": "মাসিক আয় ও ৪টি স্থানীয় মান্ডির ফসলের দর।",
          "Govt. Schemes": "কৃষি ভর্তুকি, ফসল বিমা ও আবেদনের স্থিতি।",
          Community: "স্থানীয় কৃষক দলগুলোর সাথে যুক্ত হন ও মতামত আদান-প্রদান করুন।",
          Reports: "খামারের সারাংশ CSV ফাইল হিসেবে ডাউনলোড করুন।"
        },
        tags: {
          Policy: "নীতি",
          Weather: "আবহাওয়া",
          Prices: "দর",
          Technology: "প্রযুক্তি",
          Inputs: "উপকরণ",
          Growing: "বৃদ্ধি",
          Harvest: "ফসল তোলা",
          Sowing: "বপন",
          Ready: "প্রস্তুত",
          Eligible: "যোগ্য",
          "Closing soon": "শীঘ্রই শেষ",
          Applied: "আবেদিত",
          "Low stock": "কম মজুদ",
          "In stock": "মজুদ আছে",
          Good: "ভালো",
          Delay: "দেরি করুন",
          Avoid: "এড়িয়ে চলুন",
          Open: "বাকি",
          Done: "সম্পন্ন"
        },
        dashboard: {
          kpiFields: "সক্রিয় জমি",
          kpiFieldsSub: "৩টি জমি ফসল কাটার উপযোগী",
          kpiTasks: "বাকি কাজ",
          kpiTasksSub: "৪টি কাজ আজ সম্পন্ন করতে হবে",
          kpiWater: "সাপ্তাহিক জলের ব্যবহার",
          kpiWaterVal: "৪২ kL",
          kpiWaterSub: "পরিকল্পনার চেয়ে ৮% কম",
          kpiStock: "স্বল্প মজুদের আইটেম",
          kpiStockSub: "শীঘ্রই অর্ডার করুন",
          newsTitle: "আজকের কৃষি খবর",
          newsSub: "কৃষি সূত্র থেকে দৈনন্দিন তথ্য",
          fieldStatus: "জমির অবস্থা",
          toHarvest: "ফসল কাটার বাকি",
          yieldChart: "মাসিক ফলন (টন)",
          forecastLabel: "আজ · খামার আবহাওয়া",
          forecastBody: "দুপুর ৩টা থেকে হালকা বৃষ্টি। নর্থ প্যাডকে স্প্রে করা স্থগিত রাখুন।",
          tasksTitle: "আজকের কাজ",
          activityTitle: "কাজের বিবরণ লিখুন",
          activityPlaceholder: "কাজের বিবরণ দিন (যেমন রিভার ব্লকে ইউরিয়া দেওয়া হয়েছে)",
          activityFieldLabel: "জমি",
          saveActivity: "সংরক্ষণ করুন",
          cancel: "বাতিল",
          activityLogged: "কাজটি আজকের তালিকায় যুক্ত হয়েছে।"
        },
        news: [
          {
            title: "বপন মৌসুমের আগে গমের সরকারি সহায়ক মূল্য বৃদ্ধি",
            source: "অ্যাগ্রি ডেইলি",
            time: "১ ঘণ্টা আগে",
            tag: "Policy"
          },
          {
            title: "সপ্তাহান্তে উত্তরাঞ্চলের জেলাগুলোতে শৈত্যপ্রবাহের সম্ভাবনা",
            source: "আবহাওয়া দপ্তর",
            time: "৩ ঘণ্টা আগে",
            tag: "Weather"
          },
          {
            title: "রপ্তানি চাহিদায় সমুদ্রবন্দর বাজারে ভুট্টার দর বৃদ্ধি",
            source: "মার্কেট ওয়াচ",
            time: "৫ ঘণ্টা আগে",
            tag: "Prices"
          },
          {
            title: "গ্রামের সেবা কেন্দ্রগুলোতে স্বল্পমূল্যের মৃত্তিকা পরীক্ষা কিট",
            source: "ফার্ম টেক",
            time: "গতকাল",
            tag: "Technology"
          },
          {
            title: "শীতকালীন ফসলের জন্য সারের পর্যাপ্ত মজুদ রয়েছে",
            source: "অ্যাগ্রি ডেইলি",
            time: "গতকাল",
            tag: "Inputs"
          }
        ],
        fieldsPage: {
          allStatuses: "সব",
          areaLabel: "আয়তন",
          moistureLabel: "আর্দ্রতা",
          soilLabel: "মাটির pH",
          progressLabel: "মৌসুমের অগ্রগতি"
        },
        cropsPage: {
          allSeasons: "সব মৌসুম",
          sowingWindow: "বপনের সময়",
          harvestWindow: "ফসল তোলার সময়",
          duration: "মেয়াদ",
          targetYield: "লক্ষ্যমাত্রা ফলন",
          buyInputs: "সারের দোকান খুলুন"
        },
        tasksPage: {
          newTaskBtn: "+ নতুন কাজ",
          taskPlaceholder: "কাজের নাম লিখুন",
          dueLabel: "সময়সীমা",
          fieldLabel: "জমি",
          addTask: "কাজ যোগ করুন",
          filterAll: "সব",
          filterOpen: "বাকি",
          filterDone: "সম্পন্ন",
          duePrefix: "সময়সীমা:",
          remove: "মুছুন"
        },
        inventoryPage: {
          reorderBtn: "সার বিভাগে পুনরায় অর্ডার করুন",
          thresholdNote: "হলুদ চিহ্নিত আইটেমগুলো ন্যূনতম মজুদের নিচে রয়েছে।",
          unitLeft: "অবশিষ্ট",
          minReserve: "ন্যূনতম মজুদ"
        },
        harvestPage: {
          scheduleTitle: "ফসল তোলার সূচি",
          yieldTitle: "মাসিক ফলন (টন)",
          readyOn: "নির্ধারিত তারিখ",
          estYield: "আনুমানিক ফলন",
          moisture: "দানার আর্দ্রতা",
          markComplete: "ফসল কাটা সম্পন্ন চিহ্নিত করুন",
          completedLabel: "ফসল কাটা হয়েছে"
        },
        weatherPage: {
          advisoryTitle: "স্প্রে ও মাঠের কাজ সংক্রান্ত পরামর্শ",
          advisoryNote: "আজ দুপুর ৩টায় হালকা বৃষ্টি ও ১৮ কিমি/ঘণ্টা বাতাস হতে পারে। নর্থ প্যাডকে স্প্রে আগামীকাল সকাল ৬টা থেকে ১০টার মধ্যে করুন।",
          outlookTitle: "৭ দিনের আবহাওয়া",
          rainChance: "বৃষ্টিপাত",
          wind: "বাতাস",
          sprayStatus: "স্প্রে করার সময়"
        },
        marketPage: {
          salesChartTitle: "মাসিক বিক্রয় আয় (INR)",
          mandiTitle: "৪টি মান্ডিতে ফসলের দর",
          trendTitle: "৩০ দিনের দরের ধারা",
          perQuintal: "প্রতি কুইন্টাল",
          volumeNote: "৪টি বাজারের নমুনা দর"
        },
        schemesPage: {
          filterAll: "সব",
          benefitLabel: "সুবিধা",
          deadlineLabel: "শেষ তারিখ",
          applyBtn: "আবেদিত হিসেবে চিহ্নিত করুন",
          appliedBtn: "আবেদন নথিভুক্ত"
        },
        communityPage: {
          groupsTitle: "সক্রিয় কৃষক দল",
          questionsTitle: "সাম্প্রতিক প্রশ্নাবলী",
          askBtn: "প্রশ্ন করুন",
          questionPlaceholder: "কীটপতঙ্গ দমন, সেচ বা সারের সময়সূচি সম্পর্কে জিজ্ঞাসা করুন...",
          groupLabel: "দল",
          postQuestion: "প্রশ্ন পোস্ট করুন",
          helpfulBtn: "উপকারী",
          membersLabel: "সদস্য"
        },
        assistantPage: {
          welcome: "নমস্কার অমরা। আমি আপনার জমির অবস্থা, আবহাওয়া এবং বাজার দর পরীক্ষা করেছি। নিচের একটি প্রশ্ন বেছে নিন বা আপনার নিজের প্রশ্ন লিখুন।",
          suggestionsTitle: "প্রস্তাবিত প্রশ্নাবলী",
          suggestions: [
            {
              id: "spray",
              q: "নর্থ প্যাডকে কখন স্প্রে করা উচিত?",
              a: "আজ স্প্রে করবেন না। দুপুর ৩টা থেকে হালকা বৃষ্টি ও বাতাস থাকবে। আগামীকাল সকাল ৬:০০ থেকে ১০:০০ টার মধ্যে স্প্রে করার উপযুক্ত সময়।"
            },
            {
              id: "maize",
              q: "ভুট্টা কোথায় বিক্রি করলে ভালো দাম পাওয়া যাবে?",
              a: "হাসান মান্ডিতে ভুট্টা প্রতি কুইন্টাল ₹২,৩৪০ (+৬.৪% বৃদ্ধি) দরে বিক্রি হচ্ছে; তুমকুরে ₹২,২৯০।"
            },
            {
              id: "schemes",
              q: "আমি কোন কোন সরকারি প্রকল্পের জন্য যোগ্য?",
              a: "আপনার ৩০.৫ হেক্টর খামার তথ্য অনুযায়ী, আপনি মৃত্তিকা স্বাস্থ্য কার্ড অনুদান ও পিএম-কিসান কিস্তির জন্য যোগ্য।"
            }
          ],
          placeholder: "স্প্রে, ফসল, বাজার দর বা প্রকল্প সম্পর্কে জিজ্ঞাসা করুন...",
          sendBtn: "পাঠান",
          fallbackPrefix: "নমুনা পরামর্শ:",
          fallbackBody: "আবহাওয়া পাতায় কম বাতাসের সময় দেখুন বা বাজার দরের তুলনা করুন।"
        },
        reportsPage: {
          downloadBtn: "CSV ডাউনলোড",
          downloadedMsg: "CSV প্রতিবেদন ডাউনলোড হয়েছে:",
          rowsLabel: "রেকর্ড",
          updatedLabel: "আপডেট"
        }
      },
    gu: {
        sampleData: "નમૂના ડેટા",
        logActivity: "+ પ્રવૃત્તિ નોંધો",
        cartText: "કાર્ટ",
        searchPlaceholder: "ખાતરો, પોષક તત્વો અથવા પાક શોધો",
        seasonLabel: "સીઝન · નમૂના ડેટા",
        seasonValue: "રવી વાવણી સમયગાળો",
        seasonSub: "₹1,000+ ના ઓર્ડર પર મફત ડિલિવરી",
        banner: {
          season: "<strong>રવી સીઝન 2026</strong> · વાવણીનો સમય સક્રિય છે",
          weather: "<strong>26°C સ્વચ્છ આકાશ</strong> · ભેજ 54% · પવન 8 કિમી/કલાક",
          soil: "<strong>જમીનનો ભેજ: 48%</strong> · વાવણી માટે ઉત્તમ",
          advisory: "<strong>સલાહ:</strong> બપોરે 3 વાગ્યા પહેલા છંટકાવ કરવાની ભલામણ"
        },
        nav: {
          Dashboard: "ડેશબોર્ડ",
          "AI Assistant": "AI સહાયક",
          Fields: "ખેતરો",
          "Crops & Seasons": "પાક અને સીઝન",
          Tasks: "કાર્યો",
          Inventory: "સ્ટોક ઇન્વેન્ટરી",
          Fertilizers: "ખાતરો",
          Harvest: "લણણી",
          Weather: "હવામાન",
          "Market & Sales": "બજાર અને વેચાણ",
          "Govt. Schemes": "સરકારી યોજનાઓ",
          Community: "ખેડૂત સમુદાય",
          Reports: "અહેવાલો"
        },
        titles: {
          Dashboard: "સુપ્રભાત, અમરા",
          "AI Assistant": "AI કૃષિ સહાયક",
          Fields: "ખેતર વ્યવસ્થાપન",
          "Crops & Seasons": "પાક અને સીઝન",
          Tasks: "દૈનિક ખેતી કાર્યો",
          Inventory: "ખાતર અને બિયારણ સ્ટોક",
          Fertilizers: "ખાતર સ્ટોર",
          Harvest: "લણણી સમયપત્રક",
          Weather: "કૃષિ હવામાન આગાહી",
          "Market & Sales": "બજાર ભાવ અને વેચાણ",
          "Govt. Schemes": "સરકારી કૃષિ યોજનાઓ",
          Community: "ખેડૂત ચર્ચા મંચ",
          Reports: "ખેતી અહેવાલો"
        },
        subtitles: {
          Dashboard: "આજે તમારા ખેતરોમાં ધ્યાન આપવા જેવી મહત્વની વિગતો.",
          "AI Assistant": "દવા છંટકાવનો સમય, બજાર ભાવ, પાક પોષણ અથવા યોજનાઓ વિશે પૂછો.",
          Fields: "તમામ 6 ખેતરોની જમીનનો ભેજ અને પાક વિકાસના તબક્કાઓ તપાસો.",
          "Crops & Seasons": "રવી, ખરીફ અને ઉનાળુ પાકની વાવણી અને લણણીનું આયોજન.",
          Tasks: "દૈનિક ખેતી કાર્યો અને સમયમર્યાદાનું સંચાલન.",
          Inventory: "ઉપલબ્ધ સ્ટોક તપાસો; ઓછો સ્ટોક પીળા રંગમાં દર્શાવેલ છે.",
          Fertilizers: "પ્રમાણિત ખાતરો, ઓર્ગેનિક કમ્પોસ્ટ અને સૂક્ષ્મ તત્વોનો સીધો સપ્લાય.",
          Harvest: "આગામી લણણીની તારીખ, દાણાનો ભેજ અને અંદાજિત ઉત્પાદન.",
          Weather: "પવનની ગતિ, વરસાદની સંભાવના અને છંટકાવ સલાહ સાથે 7 દિવસનું હવામાન.",
          "Market & Sales": "માસિક આવક અને 4 સ્થાનિક માર્કેટિંગ યાર્ડના ભાવ.",
          "Govt. Schemes": "કૃષિ સબસિડી, પાક વીમો અને અરજીની સ્થિતિ તપાસો.",
          Community: "પ્રાદેશિક ખેડૂતો સાથે જોડાઓ અને ખેતી સંબંધિત પ્રશ્નો પૂછો.",
          Reports: "ખેતીની વિગતોનો સારાંશ CSV ફાઇલ તરીકે ડાઉનલોડ કરો."
        },
        tags: {
          Policy: "નીતિ",
          Weather: "હવામાન",
          Prices: "ભાવ",
          Technology: "ટેકનોલોજી",
          Inputs: "સામગ્રી",
          Growing: "વૃદ્ધિ",
          Harvest: "લણણી",
          Sowing: "વાવણી",
          Ready: "તૈયાર",
          Eligible: "પાત્ર",
          "Closing soon": "ટૂંક સમયમાં પૂર્ણ",
          Applied: "અરજી કરી",
          "Low stock": "ઓછો સ્ટોક",
          "In stock": "સ્ટોકમાં છે",
          Good: "સારું",
          Delay: "વિલંબ કરો",
          Avoid: "ટાળો",
          Open: "બાકી",
          Done: "પૂર્ણ"
        },
        dashboard: {
          kpiFields: "સક્રિય ખેતરો",
          kpiFieldsSub: "3 લણણી માટે તૈયાર",
          kpiTasks: "બાકી કાર્યો",
          kpiTasksSub: "4 આજે પૂર્ણ કરવાના છે",
          kpiWater: "સાપ્તાહિક પાણી વપરાશ",
          kpiWaterVal: "42 kL",
          kpiWaterSub: "આયોજન કરતાં 8% ઓછો",
          kpiStock: "ઓછા સ્ટોકવાળી વસ્તુઓ",
          kpiStockSub: "જલ્દી ઓર્ડર કરો",
          newsTitle: "આજના કૃષિ સમાચાર",
          newsSub: "કૃષિ સ્ત્રોતોમાંથી દૈનિક અપડેટ્સ",
          fieldStatus: "ખેતરોની સ્થિતિ",
          toHarvest: "લણણી બાકી",
          yieldChart: "માસિક ઉત્પાદન (ટન)",
          forecastLabel: "આજે · ખેતી હવામાન",
          forecastBody: "બપોરે 3 વાગ્યા પછી હળવો વરસાદ. નોર્થ પેડોકમાં છંટકાવ મુલતવી રાખો.",
          tasksTitle: "આજના કાર્યો",
          activityTitle: "ખેતી કાર્ય નોંધો",
          activityPlaceholder: "કાર્યનું વર્ણન (દા.ત. રિવર બ્લોકમાં યુરિયા ખાતર આપ્યું)",
          activityFieldLabel: "ખેતર",
          saveActivity: "સેવ કરો",
          cancel: "રદ કરો",
          activityLogged: "કાર્ય આજના લિસ્ટમાં ઉમેરાઈ ગયું."
        },
        news: [
          {
            title: "વાવણી સીઝન પૂર્વે ઘઉંના ટેકાના ભાવમાં વધારો જાહેર",
            source: "એગ્રી ડેઇલી",
            time: "1 કલાક પહેલાં",
            tag: "Policy"
          },
          {
            title: "સપ્તાહના અંતે ઉત્તરના જિલ્લાઓમાં ઠંડીનું મોજું આવવાની શક્યતા",
            source: "હવામાન વિભાગ",
            time: "3 કલાક પહેલાં",
            tag: "Weather"
          },
          {
            title: "નિકાસ માંગને પગલે બંદરીય બજારોમાં મકાઈના ભાવ વધ્યા",
            source: "માર્કેટ વોચ",
            time: "5 કલાક પહેલાં",
            tag: "Prices"
          },
          {
            title: "ગ્રામ સેવા કેન્દ્રો પર સસ્તા ભાવે સોઇલ ટેસ્ટિંગ કિટ્સ ઉપલબ્ધ",
            source: "ફાર્મ ટેક",
            time: "ગઈકાલે",
            tag: "Technology"
          },
          {
            title: "શિયાળુ પાક સીઝન માટે ખાતરોનો પર્યાપ્ત જથ્થો ઉપલબ્ધ",
            source: "એગ્રી ડેઇલી",
            time: "ગઈકાલે",
            tag: "Inputs"
          }
        ],
        fieldsPage: {
          allStatuses: "બધા",
          areaLabel: "વિસ્તાર",
          moistureLabel: "ભેજ",
          soilLabel: "જમીન pH",
          progressLabel: "સીઝન પ્રગતિ"
        },
        cropsPage: {
          allSeasons: "બધી સીઝન",
          sowingWindow: "વાવણી સમય",
          harvestWindow: "લણણી સમય",
          duration: "સમયગાળો",
          targetYield: "અપેક્ષિત ઉત્પાદન",
          buyInputs: "ખાતર સ્ટોર ખોલો"
        },
        tasksPage: {
          newTaskBtn: "+ નવું કાર્ય",
          taskPlaceholder: "કાર્યનું નામ દાખલ કરો",
          dueLabel: "મુદત",
          fieldLabel: "ખેતર",
          addTask: "કાર્ય ઉમેરો",
          filterAll: "બધા",
          filterOpen: "બાકી",
          filterDone: "પૂર્ણ",
          duePrefix: "મુદત:",
          remove: "કાઢી નાખો"
        },
        inventoryPage: {
          reorderBtn: "ખાતર વિભાગમાં ફરી ઓર્ડર કરો",
          thresholdNote: "પીળી વસ્તુઓ ન્યૂનતમ સ્ટોક કરતાં ઓછી છે.",
          unitLeft: "બાકી",
          minReserve: "ન્યૂનતમ સ્ટોક"
        },
        harvestPage: {
          scheduleTitle: "લણણી સમયપત્રક",
          yieldTitle: "માસિક ઉત્પાદન (ટન)",
          readyOn: "નિર્ધારિત તારીખ",
          estYield: "અંદાજિત ઉત્પાદન",
          moisture: "દાણાનો ભેજ",
          markComplete: "લણણી પૂર્ણ તરીકે માર્ક કરો",
          completedLabel: "લણણી પૂર્ણ થઈ"
        },
        weatherPage: {
          advisoryTitle: "છંટકાવ અને ખેતી કામ અંગે સલાહ",
          advisoryNote: "આજે બપોરે 3 વાગ્યે હળવો વરસાદ અને 18 કિમી/કલાક પવન ફૂંકાશે. નોર્થ પેડોકમાં છંટકાવ આવતીકાલે સવારે 6 થી 10 વચ્ચે કરો.",
          outlookTitle: "7 દિવસનું હવામાન",
          rainChance: "વરસાદ",
          wind: "પવન",
          sprayStatus: "છંટકાવ સમય"
        },
        marketPage: {
          salesChartTitle: "માસિક વેચાણ આવક (INR)",
          mandiTitle: "4 યાર્ડમાં પાકના ભાવ",
          trendTitle: "30 દિવસનો ભાવ ટ્રેન્ડ",
          perQuintal: "પ્રતિ ક્વિન્ટલ",
          volumeNote: "4 યાર્ડના સેમ્પલ ભાવ"
        },
        schemesPage: {
          filterAll: "બધા",
          benefitLabel: "લાભ",
          deadlineLabel: "છેલ્લી તારીખ",
          applyBtn: "અરજી કરી તરીકે માર્ક કરો",
          appliedBtn: "અરજી નોંધાઈ ગઈ"
        },
        communityPage: {
          groupsTitle: "સક્રિય ખેડૂત જૂથો",
          questionsTitle: "તાજેતરના પ્રશ્નો",
          askBtn: "પ્રશ્ન પૂછો",
          questionPlaceholder: "જીવાત નિયંત્રણ, પિયત અથવા ખાતરના સમય અંગે પૂછો...",
          groupLabel: "જૂથ",
          postQuestion: "પ્રશ્ન મોકલો",
          helpfulBtn: "ઉપયોગી",
          membersLabel: "સભ્યો"
        },
        assistantPage: {
          welcome: "નમસ્તે અમરા. મેં તમારા ખેતરોની સ્થિતિ, હવામાન અને બજાર ભાવો તપાસ્યા છે. નીચેનામાંથી કોઈ પ્રશ્ન પસંદ કરો અથવા તમારો પ્રશ્ન લખો.",
          suggestionsTitle: "સૂચવેલા પ્રશ્નો",
          suggestions: [
            {
              id: "spray",
              q: "નોર્થ પેડોકમાં ક્યારે દવા છાંટવી?",
              a: "આજે દવા ન છાંટો. બપોરે 3 વાગ્યા પછી હળવો વરસાદ અને પવન રહેશે. આવતીકાલે સવારે 6:00 થી 10:00 વચ્ચે દવા છાંટવાનો સૌથી અનુકૂળ સમય છે."
            },
            {
              id: "maize",
              q: "મકાઈ ક્યાં વેચવાથી વધુ ભાવ મળશે?",
              a: "હસન યાર્ડમાં મકાઈનો ₹2,340/ક્વિન્ટલ (+6.4% વધારો) શ્રેષ્ઠ ભાવ મળી રહ્યો છે; તુમકુરમાં ₹2,290 છે."
            },
            {
              id: "schemes",
              q: "હું કઈ સરકારી યોજનાઓ માટે પાત્ર છું?",
              a: "તમારી 30.5 હેક્ટર જમીન મુજબ તમે સોઇલ હેલ્થ કાર્ડ ગ્રાન્ટ અને પીએમ-કિસાન હપ્તા માટે પાત્ર છો."
            }
          ],
          placeholder: "છંટકાવ, પાક, બજાર ભાવ અથવા યોજનાઓ વિશે પૂછો...",
          sendBtn: "મોકલો",
          fallbackPrefix: "નમૂના સલાહ:",
          fallbackBody: "હવામાન ટેબમાં આવતીકાલનો સાનુકૂળ સમય તપાસો અથવા બજાર ભાવોની સરખામણી કરો."
        },
        reportsPage: {
          downloadBtn: "CSV ડાઉનલોડ",
          downloadedMsg: "CSV અહેવાલ ડાઉનલોડ થયો:",
          rowsLabel: "રેકોર્ડ્સ",
          updatedLabel: "અપડેટ"
        }
      },
  };

  const moduleState = {
    lang: "en",
    currentUserName: "Amara",
    showActivityForm: false,
    fieldFilter: "All",
    cropSeasonFilter: "All",
    taskFilter: "All",
    showNewTaskForm: false,
    selectedMarketCrop: "Maize",
    schemeFilter: "All",
    showAskForm: false,
    chatMessages: [],
    fields: [
      { id: "north", name: "North Paddock", crop: "Maize", area: "14.2 ha", status: "Growing", progress: 68, moisture: "44%", ph: "6.6", npkStatus: "Needs split N in 4 days" },
      { id: "river", name: "River Block", crop: "Wheat", area: "9.8 ha", status: "Harvest", progress: 94, moisture: "18%", ph: "6.9", npkStatus: "Optimal for maturity" },
      { id: "east", name: "East Terrace", crop: "Soybean", area: "6.5 ha", status: "Sowing", progress: 22, moisture: "52%", ph: "6.4", npkStatus: "Basal DAP applied" },
      { id: "south", name: "South Orchard", crop: "Pomegranate", area: "4.0 ha", status: "Growing", progress: 56, moisture: "48%", ph: "6.8", npkStatus: "Zinc & compost scheduled" },
      { id: "west", name: "West Meadow", crop: "Mustard", area: "5.4 ha", status: "Growing", progress: 41, moisture: "39%", ph: "7.1", npkStatus: "Sulphur top-dress due" },
      { id: "canal", name: "Canal Plot", crop: "Paddy", area: "8.2 ha", status: "Harvest", progress: 89, moisture: "21%", ph: "6.2", npkStatus: "Drainage active" },
    ],
    tasks: [
      { id: "t1", title: "Irrigate East Terrace", field: "East Terrace", due: "Today", done: false },
      { id: "t2", title: "Service combine harvester", field: "River Block", due: "Today", done: false },
      { id: "t3", title: "Order seed for next season", field: "North Paddock", due: "Tomorrow", done: false },
      { id: "t4", title: "Soil sample, River Block", field: "River Block", due: "Today", done: false },
      { id: "t5", title: "Top-dress Ammonium sulphate on Mustard", field: "West Meadow", due: "In 2 days", done: true },
      { id: "t6", title: "Inspect drip emitters in orchard", field: "South Orchard", due: "In 4 days", done: false },
    ],
    inventory: [
      { id: "inv1", name: "Urea (45 kg bags)", category: "Fertilizer", current: 6, max: 30, min: 10, unit: "bags", productId: "urea" },
      { id: "inv2", name: "DAP (50 kg bags)", category: "Fertilizer", current: 18, max: 30, min: 10, unit: "bags", productId: "dap" },
      { id: "inv3", name: "Zinc sulphate (5 kg)", category: "Micronutrient", current: 3, max: 20, min: 6, unit: "bags", productId: "zinc-sulphate" },
      { id: "inv4", name: "Organic compost (25 kg)", category: "Organic", current: 4, max: 25, min: 8, unit: "bags", productId: "organic-compost" },
      { id: "inv5", name: "Maize hybrid seed", category: "Seed", current: 5, max: 24, min: 8, unit: "bags", productId: null },
      { id: "inv6", name: "Diesel reserve", category: "Fuel", current: 110, max: 500, min: 150, unit: "L", productId: null },
      { id: "inv7", name: "Neem cake (20 kg)", category: "Organic", current: 14, max: 25, min: 6, unit: "bags", productId: "neem-cake" },
    ],
    cropsSchedule: [
      { crop: "Wheat (HD-2967)", season: "Rabi", field: "River Block", sowing: "Nov 10 – Nov 28", harvest: "Mar 18 – Apr 05", duration: "130 days", yield: "4.6 t/ha", status: "Harvest" },
      { crop: "Maize (Hybrid)", season: "Kharif", field: "North Paddock", sowing: "Jun 18 – Jul 05", harvest: "Oct 10 – Oct 25", duration: "112 days", yield: "5.2 t/ha", status: "Growing" },
      { crop: "Soybean (JS-335)", season: "Kharif", field: "East Terrace", sowing: "Jun 25 – Jul 12", harvest: "Oct 05 – Oct 20", duration: "102 days", yield: "2.4 t/ha", status: "Sowing" },
      { crop: "Mustard (Pusa Bold)", season: "Rabi", field: "West Meadow", sowing: "Oct 20 – Nov 10", harvest: "Feb 22 – Mar 10", duration: "120 days", yield: "2.1 t/ha", status: "Growing" },
      { crop: "Paddy (IR-64)", season: "Kharif", field: "Canal Plot", sowing: "Jul 01 – Jul 20", harvest: "Nov 05 – Nov 25", duration: "125 days", yield: "5.8 t/ha", status: "Harvest" },
      { crop: "Moong (Green Gram)", season: "Zaid", field: "East Terrace", sowing: "Mar 15 – Apr 02", harvest: "May 25 – Jun 08", duration: "68 days", yield: "1.3 t/ha", status: "Ready" },
    ],
    harvestSchedule: [
      { id: "h1", field: "River Block", crop: "Wheat", date: "Dec 02", estYield: "44.5 t", moisture: "13.2%", status: "Ready" },
      { id: "h2", field: "Canal Plot", crop: "Paddy", date: "Dec 06", estYield: "47.2 t", moisture: "14.8%", status: "Ready" },
      { id: "h3", field: "North Paddock", crop: "Maize", date: "Dec 19", estYield: "73.8 t", moisture: "17.4%", status: "Growing" },
      { id: "h4", field: "West Meadow", crop: "Mustard", date: "Jan 14", estYield: "11.3 t", moisture: "19.0%", status: "Growing" },
    ],
    weatherDays: [
      { day: "Today", cond: "Afternoon rain", high: "24°C", low: "16°C", rain: "70%", wind: "18 km/h", spray: "Delay" },
      { day: "Sat", cond: "Clear morning", high: "26°C", low: "15°C", rain: "10%", wind: "7 km/h", spray: "Good" },
      { day: "Sun", cond: "Partly cloudy", high: "27°C", low: "16°C", rain: "15%", wind: "9 km/h", spray: "Good" },
      { day: "Mon", cond: "Sunny & dry", high: "28°C", low: "16°C", rain: "5%", wind: "8 km/h", spray: "Good" },
      { day: "Tue", cond: "Breezy", high: "26°C", low: "15°C", rain: "20%", wind: "22 km/h", spray: "Avoid" },
      { day: "Wed", cond: "Light showers", high: "23°C", low: "15°C", rain: "60%", wind: "16 km/h", spray: "Delay" },
      { day: "Thu", cond: "Clear skies", high: "27°C", low: "15°C", rain: "10%", wind: "8 km/h", spray: "Good" },
    ],
    marketData: {
      monthlySales: [
        { month: "Jun", value: 145000 },
        { month: "Jul", value: 168000 },
        { month: "Aug", value: 152000 },
        { month: "Sep", value: 210000 },
        { month: "Oct", value: 248000 },
        { month: "Nov", value: 286000 },
      ],
      crops: {
        Maize: {
          unit: "Rs 2,290",
          trend: "+6.4%",
          series: [2120, 2145, 2130, 2180, 2210, 2255, 2290],
          markets: [
            { name: "Hassan Market", price: 2340, change: "+3.1%" },
            { name: "Tumkur Mandi", price: 2290, change: "+2.4%" },
            { name: "Mysuru APMC", price: 2255, change: "+1.8%" },
            { name: "Mandya Yard", price: 2210, change: "+1.2%" },
          ],
        },
        Wheat: {
          unit: "Rs 2,580",
          trend: "+3.8%",
          series: [2470, 2490, 2505, 2520, 2540, 2560, 2580],
          markets: [
            { name: "Mysuru APMC", price: 2610, change: "+2.0%" },
            { name: "Tumkur Mandi", price: 2580, change: "+1.6%" },
            { name: "Hassan Market", price: 2550, change: "+1.1%" },
            { name: "Mandya Yard", price: 2525, change: "+0.9%" },
          ],
        },
        Soybean: {
          unit: "Rs 4,620",
          trend: "-1.2%",
          series: [4710, 4690, 4675, 4660, 4640, 4630, 4620],
          markets: [
            { name: "Tumkur Mandi", price: 4680, change: "-0.4%" },
            { name: "Hassan Market", price: 4620, change: "-1.2%" },
            { name: "Mysuru APMC", price: 4590, change: "-1.5%" },
            { name: "Mandya Yard", price: 4560, change: "-1.8%" },
          ],
        },
      },
    },
    schemes: [
      { id: "s1", name: "Soil Health Card Micronutrient Grant", benefit: "50% subsidy on Zinc & Boron inputs", deadline: "Dec 15, 2026", status: "Closing soon" },
      { id: "s2", name: "PM-KISAN Seasonal Installment", benefit: "Rs 2,000 direct bank support", deadline: "Rolling", status: "Eligible" },
      { id: "s3", name: "PM Fasal Bima Yojana (Rabi)", benefit: "Crop loss & weather cover up to Rs 65,000/ha", deadline: "Jan 10, 2027", status: "Applied" },
      { id: "s4", name: "Micro-Irrigation Drip Expansion Grant", benefit: "55% capital subsidy on drip lines", deadline: "Feb 20, 2027", status: "Eligible" },
    ],
    communityGroups: [
      { name: "Maize & Cereal Growers", members: 412, topic: "Fall armyworm scouting & split N" },
      { name: "Organic & Soil Health Circle", members: 286, topic: "Compost curing & neem cake rates" },
      { name: "Drip & Water Savers", members: 194, topic: "Solar pump timers & moisture probes" },
    ],
    communityQuestions: [
      { id: "q1", author: "Ramesh K.", group: "Maize & Cereal Growers", time: "2 hours ago", text: "Is splitting Urea into 3 doses better than 2 doses on sandy loam maize?", votes: 14, voted: false },
      { id: "q2", author: "Lakshmi N.", group: "Organic & Soil Health Circle", time: "Yesterday", text: "What neem cake rate per acre works best before transplanting tomatoes?", votes: 9, voted: false },
      { id: "q3", author: "Suresh P.", group: "Drip & Water Savers", time: "2 days ago", text: "How many kL/ha are you running for Rabi wheat after first crown-root irrigation?", votes: 11, voted: false },
    ],
    reports: [
      { id: "r1", title: "Monthly Yield & Harvest Summary", rows: 18, updated: "Nov 27, 2026", csv: "Month,Field,Crop,Yield_Tonnes\nJun,North Paddock,Maize,14.2\nJul,Canal Plot,Paddy,19.6\nAug,West Meadow,Mustard,16.1\nSep,River Block,Wheat,24.4\nOct,North Paddock,Maize,21.0\nNov,River Block,Wheat,31.2" },
      { id: "r2", title: "Fertilizer & Input Stock Ledger", rows: 7, updated: "Nov 27, 2026", csv: "Item,Category,Current_Stock,Min_Reserve,Unit\nUrea,Fertilizer,6,10,bags\nDAP,Fertilizer,18,10,bags\nZinc sulphate,Micronutrient,3,6,bags\nOrganic compost,Organic,4,8,bags" },
      { id: "r3", title: "4-Market Crop Price Snapshot", rows: 12, updated: "Nov 27, 2026", csv: "Crop,Market,Price_INR_Quintal,Trend\nMaize,Hassan Market,2340,+3.1%\nMaize,Tumkur Mandi,2290,+2.4%\nWheat,Mysuru APMC,2610,+2.0%\nSoybean,Tumkur Mandi,4680,-0.4%" },
      { id: "r4", title: "Weekly Water & Irrigation Log", rows: 6, updated: "Nov 27, 2026", csv: "Field,Crop,Weekly_kL,Plan_kL,Variance\nNorth Paddock,Maize,14.5,16.0,-9.4%\nRiver Block,Wheat,9.2,10.0,-8.0%\nEast Terrace,Soybean,10.3,11.0,-6.4%\nSouth Orchard,Pomegranate,8.0,8.6,-7.0%" },
    ],
  };

  const GLOSSARY = {
  "kn": {
    "Wheat": "ಗೋಧಿ",
    "Maize": "ಮೆಕ್ಕೆಜೋಳ",
    "Soybean": "ಸೋಯಾಬೀನ್",
    "Pomegranate": "ದಾಳಿಂಬೆ",
    "Mustard": "ಸಾಸಿವೆ",
    "Paddy": "ಭತ್ತ",
    "Rice": "ಅಕ್ಕಿ",
    "Sugarcane": "ಕಬ್ಬು",
    "Groundnut": "ಕಡಲೆಕಾಯಿ",
    "Pulses": "ಬೇಳೆಕಾಳುಗಳು",
    "Cotton": "ಹತ್ತಿ",
    "Chillies": "ಮೆಣಸಿನಕಾಯಿ",
    "Tomato": "ಟೊಮ್ಯಾಟೊ",
    "Root Crops": "ಗೆಡ್ಡೆ-ಗೆಣಸು ಬೆಳೆಗಳು",
    "Onion": "ಈರುಳ್ಳಿ",
    "North Paddock": "ಉತ್ತರ ಜಮೀನು",
    "River Block": "ನದಿ ಬ್ಲಾಕ್",
    "East Terrace": "ಪೂರ್ವ ಟೆರೇಸ್",
    "South Orchard": "ದಕ್ಷಿಣ ತೋಟ",
    "West Meadow": "ಪಶ್ಚಿಮ ಹುಲ್ಲುಗಾವಲು",
    "Canal Plot": "ಕಾಲುವೆ ಜಮೀನು",
    "Growing": "ಬೆಳವಣಿಗೆ",
    "Harvest": "ಕೊಯ್ಲು",
    "Sowing": "ಬಿತ್ತನೆ",
    "Needs split N in 4 days": "4 ದಿನಗಳಲ್ಲಿ ಸಾರಜನಕ ಸಿಂಪರಣೆ ಅಗತ್ಯ",
    "Optimal for maturity": "ಪಕ್ವತೆಗೆ ಸೂಕ್ತ ಸ್ಥಿತಿ",
    "Basal DAP applied": "ತಳಗೊಬ್ಬರವಾಗಿ ಡಿಎಪಿ ಹಾಕಲಾಗಿದೆ",
    "Zinc & compost scheduled": "ಜಿಂಕ್ ಮತ್ತು ಕಾಂಪೋಸ್ಟ್ ನಿಗದಿಪಡಿಸಲಾಗಿದೆ",
    "Sulphur top-dress due": "ಗಂಧಕ ಮೇಲುಗೊಬ್ಬರ ನೀಡಬೇಕಿದೆ",
    "Drainage active": "ನೀರು ಬಸಿದುಹೋಗುವಿಕೆ ಸಕ್ರಿಯವಾಗಿದೆ",
    "Irrigate East Terrace": "ಪೂರ್ವ ಟೆರೇಸ್‌ಗೆ ನೀರುಣಿಸಿ",
    "Service combine harvester": "ಕಂಬೈನ್ ಹಾರ್ವೆಸ್ಟರ್ ಸರ್ವೀಸ್ ಮಾಡಿ",
    "Order seed for next season": "ಮುಂದಿನ ಋತುವಿಗೆ ಬೀಜ ಆರ್ಡರ್ ಮಾಡಿ",
    "Soil sample, River Block": "ಮಣ್ಣಿನ ಮಾದರಿ ಪರೀಕ್ಷೆ, ನದಿ ಬ್ಲಾಕ್",
    "Today": "ಇಂದು",
    "Tomorrow": "ನಾಳೆ",
    "Due": "ಗಡುವು",
    "Due:": "ಗಡುವು:",
    "Urea (45 kg)": "ಯೂರಿಯಾ (45 ಕೆಜಿ)",
    "DAP (50 kg)": "ಡಿಎಪಿ (50 ಕೆಜಿ)",
    "MOP Potash (50 kg)": "ಎಂಒಪಿ ಪೊಟ್ಯಾಷ್ (50 ಕೆಜಿ)",
    "Zinc Sulphate (25 kg)": "ಜಿಂಕ್ ಸಲ್ಫೇಟ್ (25 ಕೆಜಿ)",
    "Neem Cake (20 kg)": "ಬೇವಿನ ಹಿಂಡಿ (20 ಕೆಜಿ)",
    "Bio-NPK (1 L)": "ಬಯೋ-ಎನ್‌ಪಿಕೆ (1 ಲೀ)",
    "bags": "ಚೀಲಗಳು",
    "bottles": "ಬಾಟಲಿಗಳು",
    "left": "ಉಳಿದಿದೆ",
    "Rabi": "ರಬಿ",
    "Kharif": "ಖರೀಫ್",
    "Zaid": "ಬೇಸಿಗೆ (ಝೈದ್)",
    "All seasons": "ಎಲ್ಲಾ ಋತುಗಳು",
    "Jun": "ಜೂನ್",
    "Jul": "ಜುಲೈ",
    "Aug": "ಆಗಸ್ಟ್",
    "Sep": "ಸೆಪ್ಟೆಂಬರ್",
    "Oct": "ಅಕ್ಟೋಬರ್",
    "Nov": "ನವೆಂಬರ್",
    "Dec": "ಡಿಸೆಂಬರ್",
    "Jan": "ಜನವರಿ",
    "Feb": "ಫೆಬ್ರವರಿ",
    "Mar": "ಮಾರ್ಚ್",
    "Apr": "ಏಪ್ರಿಲ್",
    "May": "ಮೇ",
    "Thu": "ಗುರು",
    "Fri": "ಶುಕ್ರ",
    "Sat": "ಶನಿ",
    "Sun": "ಭಾನು",
    "Mon": "ಸೋಮ",
    "Tue": "ಮಂಗಳ",
    "Wed": "ಬುಧ",
    "Sat, 28 Nov": "ಶನಿ, 28 ನವೆಂಬರ್",
    "Mon, 30 Nov": "ಸೋಮ, 30 ನವೆಂಬರ್",
    "Light rain from 3 pm": "ಮಧ್ಯಾಹ್ನ 3 ರಿಂದ ಸಾಧಾರಣ ಮಳೆ",
    "Delay spraying on North Paddock": "ಉತ್ತರ ಜಮೀನಿನಲ್ಲಿ ಸಿಂಪರಣೆ ಮುಂದೂಡಿ",
    "Light rain": "ಸಾಧಾರಣ ಮಳೆ",
    "Clear sky": "ಸ್ಪಷ್ಟ ಆಕಾಶ",
    "Sunny": "ಬಿಸಿಲು",
    "Overcast": "ಮೋಡ ಕವಿದ ವಾತಾವರಣ",
    "Isolated showers": "ಅಲ್ಲಲ್ಲಿ ಮಳೆ",
    "Scattered clouds": "ಚದುರಿದ ಮೋಡಗಳು",
    "Good": "ಉತ್ತಮ",
    "Delay": "ವಿಳಂಬಿಸಿ",
    "Avoid": "ತಪ್ಪಿಸಿ",
    "Optimal 6–10 am": "ಬೆಳಿಗ್ಗೆ 6–10 ಸೂಕ್ತ",
    "Marginal (wind)": "ಮಧ್ಯಮ (ಗಾಳಿ)",
    "Rain risk": "ಮಳೆಯ ಸಾಧ್ಯತೆ",
    "Optimal all day": "ದಿನವಿಡೀ ಸೂಕ್ತ",
    "Low wind": "ಕಡಿಮೆ ಗಾಳಿ",
    "Hassan Market": "ಹಾಸನ ಎಪಿಎಂಸಿ ಮಾರುಕಟ್ಟೆ",
    "Tumkur Mandi": "ತುಮಕೂರು ಮಂಡಿ",
    "Mysuru APMC": "ಮೈಸೂರು ಎಪಿಎಂಸಿ",
    "Shivamogga Mandi": "ಶಿವಮೊಗ್ಗ ಮಂಡಿ",
    "PM-KISAN Seasonal Installment": "ಪಿಎಂ-ಕಿಸಾನ್ ಋತುಮಾನದ ಕಂತು",
    "PM Fasal Bima Yojana (Rabi)": "ಪಿಎಂ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ (ರಬಿ)",
    "Soil Health Card Micronutrient Grant": "ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಸೂಕ್ಷ್ಮ ಪೋಷಕಾಂಶ ಅನುದಾನ",
    "Sub-Mission on Agricultural Mechanization": "ಕೃಷಿ ಯಾಂತ್ರೀಕರಣ ಉಪ-ಯೋಜನೆ",
    "Per Drop More Crop (Micro-Irrigation)": "ಪ್ರತಿ ಹನಿಗೆ ಹೆಚ್ಚು ಬೆಳೆ (ಹನಿ ನೀರಾವರಿ)",
    "Dept of Agriculture & Farmers Welfare": "ಕೃಷಿ ಮತ್ತು ರೈತರ ಕಲ್ಯಾಣ ಇಲಾಖೆ",
    "Ministry of Agriculture": "ಕೃಷಿ ಸಚಿವಾಲಯ",
    "State Horticulture Mission": "ರಾಜ್ಯ ತೋಟಗಾರಿಕಾ ಮಿಷನ್",
    "Direct bank transfer of ₹2,000 per eligible landholding.": "ಪ್ರತಿ ಅರ್ಹ ಹಿಡುವಳಿಗೆ ₹2,000 ನೇರ ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ.",
    "Comprehensive risk insurance covering yield losses and post-harvest risk.": "ಇಳುವರಿ ನಷ್ಟ ಮತ್ತು ಕೊಯ್ಲಿನ ನಂತರದ ನಷ್ಟವನ್ನು ಸರಿದೂಗಿಸುವ ಸಮಗ್ರ ವಿಮೆ.",
    "50% assistance on soil testing, zinc sulphate, and bio-fertilizer inputs.": "ಮಣ್ಣು ಪರೀಕ್ಷೆ, ಜಿಂಕ್ ಸಲ್ಫೇಟ್ ಮತ್ತು ಜೈವಿಕ ಗೊಬ್ಬರಗಳಿಗೆ 50% ಸಹಾಯಧನ.",
    "40–50% subsidy on custom hiring machinery including combine harvesters.": "ಕಂಬೈನ್ ಹಾರ್ವೆಸ್ಟರ್ ಸೇರಿದಂತೆ ಕೃಷಿ ಯಂತ್ರೋಪಕರಣಗಳಿಗೆ 40-50% ಸಬ್ಸಿಡಿ.",
    "Up to 55% subsidy for small and marginal farmers on drip & sprinkler setups.": "ಸಣ್ಣ ಮತ್ತು ಅತಿ ಸಣ್ಣ ರೈತರಿಗೆ ಹನಿ ಮತ್ತು ತುಂತುರು ನೀರಾವರಿಗೆ 55% ವರೆಗೆ ಸಬ್ಸಿಡಿ.",
    "Eligible": "ಅರ್ಹ",
    "Closing soon": "ಶೀಘ್ರ ಮುಕ್ತಾಯ",
    "Applied": "ಅರ್ಜಿ ಸಲ್ಲಿಸಲಾಗಿದೆ",
    "Hassan Maize & Cereal Growers": "ಹಾಸನ ಮೆಕ್ಕೆಜೋಳ ಮತ್ತು ಧಾನ್ಯ ಬೆಳೆಗಾರರು",
    "Cauvery Basin Paddy Network": "ಕಾವೇರಿ ಜಲಾನಯನ ಭತ್ತ ಬೆಳೆಗಾರರ ಜಾಲ",
    "South Karnataka Organic Growers": "ದಕ್ಷಿಣ ಕರ್ನಾಟಕ ಸಾವಯವ ಬೆಳೆಗಾರರು",
    "Karnataka Precision Horticulture": "ಕರ್ನಾಟಕ ಸುಧಾರಿತ ತೋಟಗಾರಿಕೆ ಸಂಘ",
    "members": "ಸದಸ್ಯರು",
    "Helpful": "ಉಪಯುಕ್ತ",
    "Filters": "ಫಿಲ್ಟರ್‌ಗಳು",
    "Reset all": "ಮರುಹೊಂದಿಸಿ",
    "Category": "ವರ್ಗ",
    "All": "ಎಲ್ಲಾ",
    "Nitrogen": "ಸಾರಜನಕ (Nitrogen)",
    "Phosphate": "ರಂಜಕ (Phosphate)",
    "Potassium": "ಪೊಟ್ಯಾಷ್ (Potassium)",
    "Balanced (NPK)": "ಸಮತೋಲಿತ (NPK)",
    "Organic": "ಸಾವಯವ (Organic)",
    "Micronutrients": "ಸೂಕ್ಷ್ಮ ಪೋಷಕಾಂಶಗಳು",
    "Price range": "ಬೆಲೆ ಶ್ರೇಣಿ",
    "All prices": "ಎಲ್ಲಾ ಬೆಲೆಗಳು",
    "Under ₹500": "₹500 ಕ್ಕಿಂತ ಕಡಿಮೆ",
    "₹500 to ₹1,500": "₹500 ರಿಂದ ₹1,500",
    "Above ₹1,500": "₹1,500 ಕ್ಕಿಂತ ಹೆಚ್ಚು",
    "Customer rating": "ಗ್ರಾಹಕರ ರೇಟಿಂಗ್",
    "4 stars and above": "4 ಸ್ಟಾರ್ ಮತ್ತು ಹೆಚ್ಚು",
    "Sort by:": "ವಿಂಗಡಿಸಿ:",
    "Popular": "ಜನಪ್ರಿಯ",
    "Price: Low to High": "ಬೆಲೆ: ಕಡಿಮೆಯಿಂದ ಹೆಚ್ಚು",
    "Price: High to Low": "ಬೆಲೆ: ಹೆಚ್ಚಿನಿಂದ ಕಡಿಮೆ",
    "Customer Rating": "ಗ್ರಾಹಕ ರೇಟಿಂಗ್",
    "Add to cart": "ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ",
    "In cart": "ಕಾರ್ಟ್‌ನಲ್ಲಿದೆ",
    "Best for:": "ಸೂಕ್ತ ಬೆಳೆಗಳು:",
    "In stock": "ದಾಸ್ತಾನಿನಲ್ಲಿದೆ",
    "Only 3 left": "ಕೇವಲ 3 ಉಳಿದಿದೆ",
    "Only 5 left": "ಕೇವಲ 5 ಉಳಿದಿದೆ",
    "reviews": "ವಿಮರ್ಶೆಗಳು",
    "off": "ರಿಯಾಯಿತಿ",
    "Shopping Cart": "ಖರೀದಿ ಕಾರ್ಟ್",
    "Delivery address": "ವಿತರಣಾ ವಿಳಾಸ",
    "Order summary": "ಆರ್ಡರ್ ಸಾರಾಂಶ",
    "Subtotal": "ಉಪಮೊತ್ತ",
    "Estimated delivery": "ಅಂದಾಜು ವಿತರಣೆ",
    "Total savings": "ಒಟ್ಟು ಉಳಿತಾಯ",
    "Total amount": "ಒಟ್ಟು ಮೊತ್ತ",
    "Place order": "ಆರ್ಡರ್ ಪೂರ್ಣಗೊಳಿಸಿ",
    "Free": "ಉಚಿತ",
    "Continue shopping": "ಖರೀದಿ ಮುಂದುವರಿಸಿ",
    "Your cart is empty": "ನಿಮ್ಮ ಕಾರ್ಟ್ ಖಾಲಿಯಾಗಿದೆ",
    "Browse certified fertilizers and nutrients": "ಪ್ರಮಾಣೀಕೃತ ರಸಗೊಬ್ಬರಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
    "Browse fertilizers": "ರಸಗೊಬ್ಬರಗಳನ್ನು ಬ್ರೌಸ್ ಮಾಡಿ",
    "Order placed successfully!": "ಆರ್ಡರ್ ಯಶಸ್ವಿಯಾಗಿ ದಾಖಲಾಗಿದೆ!",
    "Order ID:": "ಆರ್ಡರ್ ಸಂಖ್ಯೆ:",
    "Thank you for ordering with FarmFlow. Your delivery is scheduled.": "ಫಾರ್ಮ್‌ಫ್ಲೋ ಜೊತೆ ಆರ್ಡರ್ ಮಾಡಿದ್ದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು. ವಿತರಣೆ ನಿಗದಿಯಾಗಿದೆ.",
    "Back to fertilizers store": "ರಸಗೊಬ್ಬರಗಳ ಅಂಗಡಿಗೆ ಹಿಂತಿರುಗಿ",
    "Urea": "ಯೂರಿಯಾ",
    "DAP": "ಡಿಎಪಿ",
    "NPK 10-26-26": "ಎನ್‌ಪಿಕೆ 10-26-26",
    "Potash (MOP)": "ಪೊಟ್ಯಾಷ್ (MOP)",
    "Organic compost": "ಸಾವಯವ ಕಾಂಪೋಸ್ಟ್",
    "Zinc sulphate": "ಜಿಂಕ್ ಸಲ್ಫೇಟ್",
    "Ammonium sulphate": "ಅಮೋನಿಯಂ ಸಲ್ಫೇಟ್",
    "Neem cake": "ಬೇವಿನ ಹಿಂಡಿ"
  },
  "hi": {
    "Wheat": "गेहूं",
    "Maize": "मक्का",
    "Soybean": "सोयाबीन",
    "Pomegranate": "अनार",
    "Mustard": "सरसों",
    "Paddy": "धान",
    "Rice": "चावल",
    "Sugarcane": "गन्ना",
    "Groundnut": "मूंगफली",
    "Pulses": "दालें",
    "Cotton": "कपास",
    "Chillies": "मिर्च",
    "Tomato": "टमाटर",
    "Root Crops": "कंदमूल फसलें",
    "Onion": "प्याज",
    "North Paddock": "उत्तरी खेत",
    "River Block": "नदी खंड",
    "East Terrace": "पूर्वी ढलान",
    "South Orchard": "दक्षिणी बाग",
    "West Meadow": "पश्चिमी चारागाह",
    "Canal Plot": "नहर खंड",
    "Growing": "बढ़वार",
    "Harvest": "कटाई",
    "Sowing": "बुवाई",
    "Needs split N in 4 days": "4 दिन में नाइट्रोजन छिड़काव जरूरी",
    "Optimal for maturity": "परिपक्वता के लिए अनुकूल",
    "Basal DAP applied": "डीएपी दिया गया",
    "Zinc & compost scheduled": "जिंक और खाद निर्धारित",
    "Sulphur top-dress due": "सल्फर छिड़काव बाकी",
    "Drainage active": "जल निकासी चालू",
    "Irrigate East Terrace": "पूर्वी ढलान पर सिंचाई करें",
    "Service combine harvester": "कंबाइन हार्वेस्टर की सर्विस करें",
    "Order seed for next season": "अगले सीजन के लिए बीज मंगाएं",
    "Soil sample, River Block": "मिट्टी का नमूना लें, नदी खंड",
    "Today": "आज",
    "Tomorrow": "कल",
    "Due": "तय तारीख",
    "Due:": "तय तारीख:",
    "Urea (45 kg)": "यूरिया (45 किग्रा)",
    "DAP (50 kg)": "डीएपी (50 किग्रा)",
    "MOP Potash (50 kg)": "एमओपी पोटाश (50 किग्रा)",
    "Zinc Sulphate (25 kg)": "जिंक सल्फेट (25 किग्रा)",
    "Neem Cake (20 kg)": "नीम खली (20 किग्रा)",
    "Bio-NPK (1 L)": "बायो-एनपीके (1 ली)",
    "bags": "बोरी",
    "bottles": "बोतल",
    "left": "शेष",
    "Rabi": "रबी",
    "Kharif": "खरीफ",
    "Zaid": "जायद",
    "All seasons": "सभी मौसम",
    "Jun": "जून",
    "Jul": "जुलाई",
    "Aug": "अगस्त",
    "Sep": "सितंबर",
    "Oct": "अक्टूबर",
    "Nov": "नवंबर",
    "Dec": "दिसंबर",
    "Jan": "जनवरी",
    "Feb": "फरवरी",
    "Mar": "मार्च",
    "Apr": "अप्रैल",
    "May": "मई",
    "Thu": "गुरु",
    "Fri": "शुक्र",
    "Sat": "शनि",
    "Sun": "रवि",
    "Mon": "सोम",
    "Tue": "मंगल",
    "Wed": "बुध",
    "Sat, 28 Nov": "शनि, 28 नवं",
    "Mon, 30 Nov": "सोम, 30 नवं",
    "Light rain from 3 pm": "दोपहर 3 बजे से हल्की बारिश",
    "Delay spraying on North Paddock": "उत्तरी खेत में छिड़काव टालें",
    "Light rain": "हल्की बारिश",
    "Clear sky": "साफ आसमान",
    "Sunny": "धूप",
    "Overcast": "बादल छाए रहेंगे",
    "Isolated showers": "कहीं-कहीं बौछारें",
    "Scattered clouds": "आंशिक बादल",
    "Good": "अच्छा",
    "Delay": "टालें",
    "Avoid": "बचें",
    "Optimal 6–10 am": "सुबह 6–10 अनुकूल",
    "Marginal (wind)": "मध्यम (हवा)",
    "Rain risk": "बारिश की संभावना",
    "Optimal all day": "दिनभर अनुकूल",
    "Low wind": "शांत हवा",
    "Hassan Market": "हासन मंडी",
    "Tumkur Mandi": "तुमकुर मंडी",
    "Mysuru APMC": "मैसूर एपीएमसी",
    "Shivamogga Mandi": "शिमोगा मंडी",
    "PM-KISAN Seasonal Installment": "पीएम-किसान मौसमी किस्त",
    "PM Fasal Bima Yojana (Rabi)": "पीएम फसल बीमा योजना (रबी)",
    "Soil Health Card Micronutrient Grant": "मृदा स्वास्थ्य कार्ड सूक्ष्म पोषक अनुदान",
    "Sub-Mission on Agricultural Mechanization": "कृषि यंत्रीकरण उप-मिशन",
    "Per Drop More Crop (Micro-Irrigation)": "प्रति बूंद अधिक फसल (सूक्ष्म सिंचाई)",
    "Dept of Agriculture & Farmers Welfare": "कृषि एवं किसान कल्याण विभाग",
    "Ministry of Agriculture": "कृषि मंत्रालय",
    "State Horticulture Mission": "राज्य बागवानी मिशन",
    "Direct bank transfer of ₹2,000 per eligible landholding.": "प्रत्येक पात्र किसान के खाते में ₹2,000 का सीधा अंतरण।",
    "Comprehensive risk insurance covering yield losses and post-harvest risk.": "फसल नुकसान की व्यापक भरपाई हेतु फसल बीमा।",
    "50% assistance on soil testing, zinc sulphate, and bio-fertilizer inputs.": "मिट्टी जांच, जिंक सल्फेट और जैव उर्वरकों पर 50% अनुदान।",
    "40–50% subsidy on custom hiring machinery including combine harvesters.": "कंबाइन हार्वेस्टर सहित कृषि यंत्रों पर 40-50% सब्सिडी।",
    "Up to 55% subsidy for small and marginal farmers on drip & sprinkler setups.": "ड्रिप और स्प्रिंकलर सिस्टम पर 55% तक की सब्सिडी।",
    "Eligible": "पात्र",
    "Closing soon": "जल्द समाप्त",
    "Applied": "आवेदन किया गया",
    "Hassan Maize & Cereal Growers": "हासन मक्का उत्पादक समूह",
    "Cauvery Basin Paddy Network": "कावेरी बेसिन धान नेटवर्क",
    "South Karnataka Organic Growers": "दक्षिण कर्नाटक जैविक किसान",
    "Karnataka Precision Horticulture": "कर्नाटक उन्नत बागवानी समूह",
    "members": "सदस्य",
    "Helpful": "उपयोगी",
    "Filters": "फिल्टर",
    "Reset all": "रीसेट करें",
    "Category": "श्रेणी",
    "All": "सभी",
    "Nitrogen": "नाइट्रोजन",
    "Phosphate": "फॉस्फेट",
    "Potassium": "पोटाश",
    "Balanced (NPK)": "संतुलित (NPK)",
    "Organic": "जैविक",
    "Micronutrients": "सूक्ष्म पोषक",
    "Price range": "मूल्य सीमा",
    "All prices": "सभी मूल्य",
    "Under ₹500": "₹500 से कम",
    "₹500 to ₹1,500": "₹500 से ₹1,500",
    "Above ₹1,500": "₹1,500 से अधिक",
    "Customer rating": "ग्राहक रेटिंग",
    "4 stars and above": "4 स्टार और अधिक",
    "Sort by:": "क्रमबद्ध करें:",
    "Popular": "लोकप्रिय",
    "Price: Low to High": "मूल्य: कम से ज्यादा",
    "Price: High to Low": "मूल्य: ज्यादा से कम",
    "Customer Rating": "ग्राहक रेटिंग",
    "Add to cart": "कार्ट में जोड़ें",
    "In cart": "कार्ट में",
    "Best for:": "उपयुक्त फसलें:",
    "In stock": "उपलब्ध",
    "Only 3 left": "केवल 3 शेष",
    "Only 5 left": "केवल 5 शेष",
    "reviews": "समीक्षाएं",
    "off": "छूट",
    "Shopping Cart": "शॉपिंग कार्ट",
    "Delivery address": "डिलीवरी का पता",
    "Order summary": "ऑर्डर सारांश",
    "Subtotal": "उप-योग",
    "Estimated delivery": "अनुमानित डिलीवरी",
    "Total savings": "कुल बचत",
    "Total amount": "कुल राशि",
    "Place order": "ऑर्डर करें",
    "Free": "मुफ्त",
    "Continue shopping": "खरीदारी जारी रखें",
    "Your cart is empty": "आपकी कार्ट खाली है",
    "Browse certified fertilizers and nutrients": "प्रमाणित उर्वरक और पोषक तत्व देखें",
    "Browse fertilizers": "उर्वरक देखें",
    "Order placed successfully!": "ऑर्डर सफलतापूर्वक दर्ज हो गया!",
    "Order ID:": "ऑर्डर आईडी:",
    "Thank you for ordering with FarmFlow. Your delivery is scheduled.": "फार्मफ्लो से ऑर्डर करने के लिए धन्यवाद। आपकी डिलीवरी निर्धारित है।",
    "Back to fertilizers store": "उर्वरक स्टोर पर वापस जाएं",
    "Urea": "यूरिया",
    "DAP": "डीएपी",
    "NPK 10-26-26": "एनपीके 10-26-26",
    "Potash (MOP)": "पोटाश (MOP)",
    "Organic compost": "जैविक कम्पोस्ट",
    "Zinc sulphate": "जिंक सल्फेट",
    "Ammonium sulphate": "अमोनियम सल्फेट",
    "Neem cake": "नीम खली"
  },
  "te": {
    "Wheat": "గోధుమ",
    "Maize": "మొక్కజొన్న",
    "Soybean": "సోయాబీన్",
    "Pomegranate": "దానిమ్మ",
    "Mustard": "ఆవాలు",
    "Paddy": "వరి",
    "Rice": "బియ్యం",
    "Sugarcane": "చెరకు",
    "Groundnut": "వేరుశెనగ",
    "Pulses": "పప్పుధాన్యాలు",
    "Cotton": "పత్తి",
    "Chillies": "మిరపకాయలు",
    "Tomato": "టమోటా",
    "Root Crops": "దుంప పంటలు",
    "Onion": "ఉల్లిపాయ",
    "North Paddock": "ఉత్తర పొలం",
    "River Block": "నది బ్లాక్",
    "East Terrace": "తూర్పు టెర్రస్",
    "South Orchard": "దక్షిణ తోట",
    "West Meadow": "పశ్చిమ మైదానం",
    "Canal Plot": "కాలువ ప్లాట్",
    "Growing": "పెరుగుదల",
    "Harvest": "కోత",
    "Sowing": "విత్తడం",
    "Needs split N in 4 days": "4 రోజుల్లో నత్రజని పిచికారీ అవసరం",
    "Optimal for maturity": "పక్వతకు అనుకూలం",
    "Basal DAP applied": "డిఎపి వేయబడింది",
    "Zinc & compost scheduled": "జింక్ మరియు కంపోస్ట్ నిర్ణయించబడింది",
    "Sulphur top-dress due": "సల్ఫర్ వేయడం మిగిలి ఉంది",
    "Drainage active": "నీటి పారుదల చురుగ్గా ఉంది",
    "Irrigate East Terrace": "తూర్పు టెర్రస్‌కు నీరు పెట్టండి",
    "Service combine harvester": "కంబైన్ హార్వెస్టర్ సర్వీసింగ్ చేయండి",
    "Order seed for next season": "తదుపరి సీజన్ కోసం విత్తనాలు ఆర్డర్ చేయండి",
    "Soil sample, River Block": "మట్టి నమూనా తీయండి, నది బ్లాక్",
    "Today": "ఈ రోజు",
    "Tomorrow": "రేపు",
    "Due": "గడువు",
    "Due:": "గడువు:",
    "Urea (45 kg)": "యూరియా (45 కిలోలు)",
    "DAP (50 kg)": "డిఎపి (50 కిలోలు)",
    "MOP Potash (50 kg)": "ఎంఓపి పొటాష్ (50 కిలోలు)",
    "Zinc Sulphate (25 kg)": "జింక్ సల్ఫేట్ (25 కిలోలు)",
    "Neem Cake (20 kg)": "వేప పిండి (20 కిలోలు)",
    "Bio-NPK (1 L)": "బయో-ఎన్‌పికె (1 లీ)",
    "bags": "సంచులు",
    "bottles": "సీసాలు",
    "left": "మిగిలింది",
    "Rabi": "రబీ",
    "Kharif": "ఖరీఫ్",
    "Zaid": "జైద్",
    "All seasons": "అన్ని సీజన్లు",
    "Jun": "జూన్",
    "Jul": "జూలై",
    "Aug": "ఆగస్టు",
    "Sep": "సెప్టెంబర్",
    "Oct": "అక్టోబర్",
    "Nov": "నవంబర్",
    "Dec": "డిసెంబర్",
    "Thu": "గురు",
    "Fri": "శుక్ర",
    "Sat": "శని",
    "Sun": "ఆది",
    "Mon": "సోమ",
    "Tue": "మంగళ",
    "Wed": "బుధ",
    "Light rain from 3 pm": "మధ్యాహ్నం 3 గంటల నుండి తేలికపాటి వర్షం",
    "Delay spraying on North Paddock": "ఉత్తర పొలంలో పిచికారీ వాయిదా వేయండి",
    "Light rain": "తేలికపాటి వర్షం",
    "Clear sky": "నిర్మలమైన ఆకాశం",
    "Sunny": "ఎండ",
    "Overcast": "మేఘావృతం",
    "Isolated showers": "అక్కడక్కడా వర్షం",
    "Scattered clouds": "చెల్లాచెదురు మేఘాలు",
    "Good": "బాగుంది",
    "Delay": "ఆలస్యం చేయండి",
    "Avoid": "నివారించండి",
    "Hassan Market": "హాసన్ మార్కెట్",
    "Tumkur Mandi": "తుమకూరు మండి",
    "Mysuru APMC": "మైసూరు ఏపీఎంసీ",
    "Shivamogga Mandi": "శివమొగ్గ మండి",
    "PM-KISAN Seasonal Installment": "పీఎం-కిసాన్ విడత",
    "PM Fasal Bima Yojana (Rabi)": "పీఎం ఫసల్ బీమా యోజన (రబీ)",
    "Soil Health Card Micronutrient Grant": "నేల ఆరోగ్య కార్డు సూక్ష్మ పోషకాల గ్రాంట్",
    "Sub-Mission on Agricultural Mechanization": "వ్యవసాయ యాంత్రీకరణ సబ్-మిషన్",
    "Per Drop More Crop (Micro-Irrigation)": "ప్రతి చుక్కకు ఎక్కువ పంట (సూక్ష్మ సేద్యం)",
    "Dept of Agriculture & Farmers Welfare": "వ్యవసాయ & రైతు సంక్షేమ శాఖ",
    "Ministry of Agriculture": "వ్యవసాయ మంత్రిత్వ శాఖ",
    "State Horticulture Mission": "రాష్ట్ర ఉద్యానవన మిషన్",
    "Eligible": "అర్హులు",
    "Closing soon": "త్వరలో ముగుస్తుంది",
    "Applied": "దరఖాస్తు చేసారు",
    "Filters": "ఫిల్టర్లు",
    "Reset all": "రీసెట్ చేయండి",
    "Category": "వర్గం",
    "All": "అన్నీ",
    "Nitrogen": "నత్రజని",
    "Phosphate": "భాస్వరం",
    "Potassium": "పొటాషియం",
    "Balanced (NPK)": "సమతుల్య (NPK)",
    "Organic": "సేంద్రీయ",
    "Micronutrients": "సూక్ష్మ పోషకాలు",
    "Price range": "ధర పరిధి",
    "All prices": "అన్ని ధరలు",
    "Under ₹500": "₹500 కంటే తక్కువ",
    "₹500 to ₹1,500": "₹500 నుండి ₹1,500",
    "Above ₹1,500": "₹1,500 కంటే ఎక్కువ",
    "Customer rating": "కస్టమర్ రేటింగ్",
    "4 stars and above": "4 స్టార్స్ మరియు పైన",
    "Sort by:": "క్రమబద్ధీకరించు:",
    "Popular": "జనాదరణ పొందిన",
    "Price: Low to High": "ధర: తక్కువ నుండి ఎక్కువ",
    "Price: High to Low": "ధర: ఎక్కువ నుండి తక్కువ",
    "Customer Rating": "కస్టమర్ రేటింగ్",
    "Add to cart": "కార్ట్‌కు జోడించు",
    "In cart": "కార్ట్‌లో ఉంది",
    "Best for:": "అనుకూల పంటలు:",
    "In stock": "స్టాక్‌లో ఉంది",
    "Only 3 left": "కేవలం 3 మిగిలాయి",
    "Only 5 left": "కేవలం 5 మిగిలాయి",
    "reviews": "సమీక్షలు",
    "off": "రాయితీ",
    "Shopping Cart": "షాపింగ్ కార్ట్",
    "Delivery address": "డెలివరీ చిరునామా",
    "Order summary": "ఆర్డర్ సారాంశం",
    "Subtotal": "ఉప మొత్తం",
    "Estimated delivery": "అంచనా డెలివరీ",
    "Total savings": "మొత్తం పొదుపు",
    "Total amount": "మొత్తం మొత్తం",
    "Place order": "ఆర్డర్ చేయండి",
    "Free": "ఉచితం",
    "Continue shopping": "షాపింగ్ కొనసాగించండి",
    "Your cart is empty": "మీ కార్ట్ ఖాళీగా ఉంది",
    "Browse fertilizers": "ఎరువులు చూడండి",
    "Order placed successfully!": "ఆర్డర్ విజయవంతంగా నమోదైంది!",
    "Order ID:": "ఆర్డర్ ఐడి:",
    "Back to fertilizers store": "ఎరువుల దుకాణానికి తిరిగి వెళ్ళు",
    "Urea": "యూరియా",
    "DAP": "డిఎపి",
    "NPK 10-26-26": "ఎన్‌పికె 10-26-26",
    "Potash (MOP)": "పొటాష్ (MOP)",
    "Organic compost": "సేంద్రీయ కంపోస్ట్",
    "Zinc sulphate": "జింక్ సల్ఫేట్",
    "Ammonium sulphate": "అమ్మోనియం సల్ఫేట్",
    "Neem cake": "వేప పిండి"
  },
  "mr": {
    "Wheat": "गहू",
    "Maize": "मका",
    "Soybean": "सोयाबीन",
    "Pomegranate": "डाळिंब",
    "Mustard": "मोहरी",
    "Paddy": "भात",
    "Rice": "तांदूळ",
    "Sugarcane": "ऊस",
    "Groundnut": "भुईमूग",
    "Pulses": "कઠોળ",
    "Cotton": "कापूस",
    "Chillies": "मिरची",
    "Tomato": "टोमॅटो",
    "Root Crops": "कंदमुळे",
    "Onion": "कांदा",
    "North Paddock": "उत्तर शेत",
    "River Block": "नदी शेत",
    "East Terrace": "पूर्व शेत",
    "South Orchard": "दक्षिण बाग",
    "West Meadow": "पश्चिम शेत",
    "Canal Plot": "कालवा शेत",
    "Growing": "वाढ",
    "Harvest": "कापणी",
    "Sowing": "पेरणी",
    "Needs split N in 4 days": "4 दिवसांत नत्राचा हप्ता देणे आवश्यक",
    "Optimal for maturity": "पक्वतेसाठी उत्तम",
    "Basal DAP applied": "डीएपी खत दिले",
    "Zinc & compost scheduled": "झिंक व कंपोस्टचे नियोजन",
    "Sulphur top-dress due": "सल्फर देणे बाकी",
    "Drainage active": "पाण्याचा निचरा चालू",
    "Irrigate East Terrace": "पूर्व शेतात पाणी द्या",
    "Service combine harvester": "कापणी यंत्राची दुरुस्ती करा",
    "Order seed for next season": "पुढील हंगामासाठी बियाणे मागवा",
    "Soil sample, River Block": "माती परीक्षण नमुना, नदी शेत",
    "Today": "आज",
    "Tomorrow": "उद्या",
    "Due": "मुदत",
    "Due:": "मुदत:",
    "Urea (45 kg)": "युरिया (45 किलो)",
    "DAP (50 kg)": "डीएपी (50 किलो)",
    "MOP Potash (50 kg)": "पोटॅश (50 किलो)",
    "Zinc Sulphate (25 kg)": "झिंक सल्फेट (25 किलो)",
    "Neem Cake (20 kg)": "कडुनिंब पेंड (20 किलो)",
    "Bio-NPK (1 L)": "बायो-एनपीके (1 लि)",
    "bags": "पोती",
    "bottles": "बाटल्या",
    "left": "शिल्लक",
    "Rabi": "रब्बी",
    "Kharif": "खरीप",
    "Zaid": "उन्हाळी",
    "All seasons": "सर्व हंगाम",
    "Jun": "जून",
    "Jul": "जुलै",
    "Aug": "ऑगस्ट",
    "Sep": "सप्टेंबर",
    "Oct": "ऑक्टोबर",
    "Nov": "नोव्हेंबर",
    "Dec": "डिसेंबर",
    "Thu": "गुरु",
    "Fri": "शुक्र",
    "Sat": "शनि",
    "Sun": "रवि",
    "Mon": "सोम",
    "Tue": "मंगळ",
    "Wed": "बुध",
    "Light rain from 3 pm": "दुपारी 3 नंतर हलका पाऊस",
    "Delay spraying on North Paddock": "उत्तर शेतात फवारणी पुढे ढकला",
    "Light rain": "हलका पाऊस",
    "Clear sky": "निरभ्र आकाश",
    "Sunny": "ऊन",
    "Overcast": "ढगाळ",
    "Good": "चांगले",
    "Delay": "पुढे ढकला",
    "Avoid": "टाळा",
    "Hassan Market": "हासन बाजार",
    "Tumkur Mandi": "तुमकूर बाजार",
    "Mysuru APMC": "म्हैसूर एपीएमसी",
    "Shivamogga Mandi": "शिमोगा बाजार",
    "PM-KISAN Seasonal Installment": "पीएम-किसान हप्ता",
    "PM Fasal Bima Yojana (Rabi)": "पीएम पीक विमा योजना (रब्बी)",
    "Soil Health Card Micronutrient Grant": "मृदा आरोग्य पत्रिका सूक्ष्म अन्नद्रव्य अनुदान",
    "Sub-Mission on Agricultural Mechanization": "कृषी यांत्रिकीकरण उप-अभियान",
    "Per Drop More Crop (Micro-Irrigation)": "प्रति थेंब अधिक पीक (सूक्ष्म सिंचन)",
    "Eligible": "पात्र",
    "Closing soon": "लवकर संपत आहे",
    "Applied": "अर्ज केला",
    "Filters": "फिल्टर्स",
    "Reset all": "सर्व रीसेट",
    "Category": "प्रवर्ग",
    "All": "सर्व",
    "Nitrogen": "नायट्रोजन",
    "Phosphate": "फॉस्फेट",
    "Potassium": "पोटॅश",
    "Balanced (NPK)": "संतुलित (NPK)",
    "Organic": "सेंद्रिय",
    "Micronutrients": "सूक्ष्म अन्नद्रव्ये",
    "Price range": "किंमत मर्यादा",
    "All prices": "सर्व किमती",
    "Under ₹500": "₹500 पेक्षा कमी",
    "₹500 to ₹1,500": "₹500 ते ₹1,500",
    "Above ₹1,500": "₹1,500 पेक्षा जास्त",
    "Customer rating": "ग्राहक रेटिंग",
    "4 stars and above": "4 स्टार आणि अधिक",
    "Sort by:": "क्रमवारी:",
    "Popular": "लोकप्रिय",
    "Price: Low to High": "किंमत: कमी ते जास्त",
    "Price: High to Low": "किंमत: जास्त ते कमी",
    "Customer Rating": "ग्राहक रेटिंग",
    "Add to cart": "कार्टमध्ये जोडा",
    "In cart": "कार्टमध्ये आहे",
    "Best for:": "योग्य पिके:",
    "In stock": "उपलब्ध",
    "Only 3 left": "फक्त 3 शिल्लक",
    "Only 5 left": "फक्त 5 शिल्लक",
    "reviews": "पुनरावलोकने",
    "off": "सूट",
    "Shopping Cart": "खरेदी कार्ट",
    "Delivery address": "डिलिव्हरी पत्ता",
    "Order summary": "ऑर्डर सारांश",
    "Subtotal": "उप-एकूण",
    "Estimated delivery": "अंदाजे डिलिव्हरी",
    "Total savings": "एकूण बचत",
    "Total amount": "एकूण रक्कम",
    "Place order": "ऑर्डर करा",
    "Free": "मोफत",
    "Continue shopping": "खरेदी सुरू ठेवा",
    "Your cart is empty": "तुमची कार्ट रिकामੀ आहे",
    "Browse fertilizers": "खते पहा",
    "Order placed successfully!": "ऑर्डर यशस्वीरित्या नोंदवली गेली!",
    "Order ID:": "ऑर्डर आयडी:",
    "Back to fertilizers store": "खते दालनात परत जा",
    "Urea": "युरिया",
    "DAP": "डीएपी",
    "NPK 10-26-26": "एनपीके 10-26-26",
    "Potash (MOP)": "पोटॅश (MOP)",
    "Organic compost": "सेंद्रिय कंपोस्ट",
    "Zinc sulphate": "झिंक सल्फेट",
    "Ammonium sulphate": "अमोनियम सल्फेट",
    "Neem cake": "कडुनिंब पेंड"
  },
  "pa": {
    "Wheat": "ਕਣਕ",
    "Maize": "ਮੱਕੀ",
    "Soybean": "ਸੋਇਆਬੀਨ",
    "Pomegranate": "ਅਨਾਰ",
    "Mustard": "ਸਰ੍ਹੋਂ",
    "Paddy": "ਝੋਨਾ",
    "Rice": "ਚੌਲ",
    "Sugarcane": "ਗੰਨਾ",
    "Groundnut": "ਮੂੰਗਫਲੀ",
    "Pulses": "ਦਾਲਾਂ",
    "Cotton": "ਕਪਾਹ",
    "Chillies": "ਮਿਰਚਾਂ",
    "Tomato": "ਟਮਾਟਰ",
    "Root Crops": "ਜੜ੍ਹਾਂ ਵਾਲੀਆਂ ਫਸਲਾਂ",
    "Onion": "ਪਿਆਜ਼",
    "North Paddock": "ਉੱਤਰੀ ਖੇਤ",
    "River Block": "ਦਰਿਆਈ ਬਲਾਕ",
    "East Terrace": "ਪੂਰਬੀ ਢਲਾਨ",
    "South Orchard": "ਦੱਖਣੀ ਬਾਗ",
    "West Meadow": "ਪੱਛਮੀ ਮੈਦਾਨ",
    "Canal Plot": "ਨਹਿਰੀ ਪਲਾਟ",
    "Growing": "ਵਾਧਾ",
    "Harvest": "ਵਾਢੀ",
    "Sowing": "ਬਿਜਾਈ",
    "Needs split N in 4 days": "4 ਦਿਨਾਂ ਵਿੱਚ ਨਾਈਟ੍ਰੋਜਨ ਪਾਉਣੀ ਜ਼ਰੂਰੀ",
    "Optimal for maturity": "ਪੱਕਣ ਲਈ ਢੁਕਵਾਂ",
    "Basal DAP applied": "ਡੀਏਪੀ ਪਾਈ ਗਈ",
    "Zinc & compost scheduled": "ਜ਼ਿੰਕ ਅਤੇ ਖਾਦ ਦੀ ਯੋਜਨਾ",
    "Sulphur top-dress due": "ਸਲਫਰ ਪਾਉਣਾ ਬਾਕੀ",
    "Drainage active": "ਨਿਕਾਸੀ ਚਾਲੂ",
    "Irrigate East Terrace": "ਪੂਰਬੀ ਖੇਤ ਨੂੰ ਪਾਣੀ ਦਿਓ",
    "Service combine harvester": "ਕੰਬਾਈਨ ਦੀ ਸਰਵਿਸ ਕਰੋ",
    "Order seed for next season": "ਅਗਲੇ ਸੀਜ਼ਨ ਲਈ ਬੀਜ ਮੰਗਵਾਓ",
    "Soil sample, River Block": "ਮਿੱਟੀ ਦਾ ਨਮੂਨਾ, ਦਰਿਆਈ ਬਲਾਕ",
    "Today": "ਅੱਜ",
    "Tomorrow": "ਭਲਕੇ",
    "Due": "ਮਿਆਦ",
    "Due:": "ਮਿਆਦ:",
    "Urea (45 kg)": "ਯੂਰੀਆ (45 ਕਿਲੋ)",
    "DAP (50 kg)": "ਡੀਏਪੀ (50 ਕਿਲੋ)",
    "MOP Potash (50 kg)": "ਪੋਟਾਸ਼ (50 ਕਿਲੋ)",
    "Zinc Sulphate (25 kg)": "ਜ਼ਿੰਕ ਸਲਫੇਟ (25 ਕਿਲੋ)",
    "Neem Cake (20 kg)": "ਨਿੰਮ ਖਲ (20 ਕਿਲੋ)",
    "Bio-NPK (1 L)": "ਬਾਇਓ-ਐੱਨਪੀਕੇ (1 ਲੀ)",
    "bags": "ਬੋਰੀਆਂ",
    "bottles": "ਬੋਤਲਾਂ",
    "left": "ਬਾਕੀ",
    "Rabi": "ਹਾੜ੍ਹੀ",
    "Kharif": "ਸਾਉਣੀ",
    "Zaid": "ਜ਼ਾਇਦ",
    "All seasons": "ਸਾਰੇ ਸੀਜ਼ਨ",
    "Jun": "ਜੂਨ",
    "Jul": "ਜੁਲਾਈ",
    "Aug": "ਅਗਸਤ",
    "Sep": "ਸਤੰਬਰ",
    "Oct": "ਅਕਤੂਬਰ",
    "Nov": "ਨਵੰਬਰ",
    "Dec": "ਦਸੰਬਰ",
    "Thu": "ਵੀਰ",
    "Fri": "ਸ਼ੁੱਕਰ",
    "Sat": "ਸ਼ਨੀ",
    "Sun": "ਐਤ",
    "Mon": "ਸੋਮ",
    "Tue": "ਮੰਗਲ",
    "Wed": "ਬੁੱਧ",
    "Light rain from 3 pm": "ਦੁਪਹਿਰ 3 ਵਜੇ ਤੋਂ ਹਲਕਾ ਮੀਂਹ",
    "Delay spraying on North Paddock": "ਉੱਤਰੀ ਖੇਤ ਵਿੱਚ ਸਪਰੇਅ ਅੱਗੇ ਪਾਓ",
    "Light rain": "ਹਲਕਾ ਮੀਂਹ",
    "Clear sky": "ਸਾਫ਼ ਅਸਮਾਨ",
    "Sunny": "ਧੁੱਪ",
    "Good": "ਵਧੀਆ",
    "Delay": "ਦੇਰੀ ਕਰੋ",
    "Avoid": "ਬਚੋ",
    "Eligible": "ਯੋਗ",
    "Closing soon": "ਜਲਦੀ ਖਤਮ",
    "Applied": "ਅਰਜ਼ੀ ਦਿੱਤੀ",
    "Filters": "ਫਿਲਟਰ",
    "Reset all": "ਸਾਰੇ ਰੀਸੈਟ",
    "Category": "ਸ਼੍ਰੇਣੀ",
    "All": "ਸਾਰੇ",
    "Nitrogen": "ਨਾਈਟ੍ਰੋਜਨ",
    "Phosphate": "ਫਾਸਫੇਟ",
    "Potassium": "ਪੋਟਾਸ਼",
    "Balanced (NPK)": "ਸੰਤੁਲਿਤ (NPK)",
    "Organic": "ਜੈਵਿਕ",
    "Micronutrients": "ਸੂਖਮ ਪੋਸ਼ਕ",
    "Price range": "ਕੀਮਤ ਰੇਂਜ",
    "All prices": "ਸਾਰੀਆਂ ਕੀਮਤਾਂ",
    "Under ₹500": "₹500 ਤੋਂ ਘੱਟ",
    "₹500 to ₹1,500": "₹500 ਤੋਂ ₹1,500",
    "Above ₹1,500": "₹1,500 ਤੋਂ ਵੱਧ",
    "Customer rating": "ਗਾਹਕ ਰੇਟਿੰਗ",
    "4 stars and above": "4 ਸਟਾਰ ਅਤੇ ਵੱਧ",
    "Sort by:": "ਤਰਤੀਬ:",
    "Popular": "ਪ੍ਰਸਿੱਧ",
    "Price: Low to High": "ਕੀਮਤ: ਘੱਟ ਤੋਂ ਵੱਧ",
    "Price: High to Low": "ਕੀਮਤ: ਵੱਧ ਤੋਂ ਘੱਟ",
    "Customer Rating": "ਗਾਹਕ ਰੇਟਿੰਗ",
    "Add to cart": "ਕਾਰਟ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ",
    "In cart": "ਕਾਰਟ ਵਿੱਚ ਹੈ",
    "Best for:": "ਢੁਕਵੀਆਂ ਫਸਲਾਂ:",
    "In stock": "ਸਟਾਕ ਵਿੱਚ",
    "Only 3 left": "ਸਿਰਫ 3 ਬਾਕੀ",
    "Only 5 left": "ਸਿਰਫ 5 ਬਾਕੀ",
    "reviews": "ਸਮੀਖਿਆਵਾਂ",
    "off": "ਛੋਟ",
    "Shopping Cart": "ਖਰੀਦਦਾਰੀ ਕਾਰਟ",
    "Delivery address": "ਡਿਲੀਵਰੀ ਪਤਾ",
    "Order summary": "ਆਰਡਰ ਦਾ ਸਾਰ",
    "Subtotal": "ਉਪ-ਕੁੱਲ",
    "Estimated delivery": "ਅੰਦਾਜ਼ਨ ਡਿਲੀਵਰੀ",
    "Total savings": "ਕੁੱਲ ਬੱਚਤ",
    "Total amount": "ਕੁੱਲ ਰਕਮ",
    "Place order": "ਆਰਡਰ ਕਰੋ",
    "Free": "ਮੁਫ਼ਤ",
    "Continue shopping": "ਖਰੀਦਦਾਰੀ ਜਾਰੀ ਰੱਖੋ",
    "Your cart is empty": "ਤੁਹਾਡਾ ਕਾਰਟ ਖਾਲੀ ਹੈ",
    "Browse fertilizers": "ਖਾਦਾਂ ਵੇਖੋ",
    "Order placed successfully!": "ਆਰਡਰ ਸਫਲਤਾਪੂਰਵਕ ਦਰਜ ਹੋਇਆ!",
    "Order ID:": "ਆਰਡਰ ਆਈਡੀ:",
    "Back to fertilizers store": "ਖਾਦਾਂ ਦੀ ਦੁਕਾਨ 'ਤੇ ਵਾਪਸ ਜਾਓ",
    "Urea": "ਯੂਰੀਆ",
    "DAP": "ਡੀਏਪੀ",
    "NPK 10-26-26": "ਐੱਨਪੀਕੇ 10-26-26",
    "Potash (MOP)": "ਪੋਟਾਸ਼ (MOP)",
    "Organic compost": "ਜੈਵਿਕ ਖਾਦ",
    "Zinc sulphate": "ਜ਼ਿੰਕ ਸਲਫੇਟ",
    "Ammonium sulphate": "ਅਮੋਨੀਅਮ ਸਲਫੇਟ",
    "Neem cake": "ਨਿੰਮ ਖਲ"
  },
  "bn": {
    "Wheat": "গম",
    "Maize": "ভুট্টা",
    "Soybean": "সয়াবিন",
    "Pomegranate": "বেদানা",
    "Mustard": "সরিষা",
    "Paddy": "ধান",
    "Rice": "চাল",
    "Sugarcane": "আখ",
    "Groundnut": "চীনাবাদাম",
    "Pulses": "ডাল",
    "Cotton": "তুলা",
    "Chillies": "মরিচ",
    "Tomato": "টমেটো",
    "Root Crops": "মূলজাতীয় ফসল",
    "Onion": "পেঁয়াজ",
    "North Paddock": "উত্তর জমি",
    "River Block": "নদী খামার",
    "East Terrace": "পূর্ব ধাপ জমি",
    "South Orchard": "দক্ষিণ ফলের বাগান",
    "West Meadow": "পশ্চিম তৃণভূমি",
    "Canal Plot": "খাল জমি",
    "Growing": "বৃদ্ধি",
    "Harvest": "ফসল তোলা",
    "Sowing": "বপন",
    "Needs split N in 4 days": "৪ দিনে নাইট্রোজেন স্প্রে প্রয়োজন",
    "Optimal for maturity": "পরিপক্কতার জন্য উপযুক্ত",
    "Basal DAP applied": "ডিএপি সার প্রয়োগ করা হয়েছে",
    "Zinc & compost scheduled": "জিঙ্ক ও কম্পোস্ট নির্ধারিত",
    "Sulphur top-dress due": "সালফার প্রয়োগ বাকি",
    "Drainage active": "নিকাশী সক্রিয়",
    "Irrigate East Terrace": "পূর্ব জমিতে সেচ দিন",
    "Service combine harvester": "ফসল কাটার যন্ত্র মেরামত করুন",
    "Order seed for next season": "পরবর্তী মৌসুমের জন্য বীজ বুক করুন",
    "Soil sample, River Block": "মাটি পরীক্ষা, নদী খামার",
    "Today": "আজ",
    "Tomorrow": "আগামীকাল",
    "Due": "সময়সীমা",
    "Due:": "সময়সীমা:",
    "Urea (45 kg)": "ইউরিয়া (৪৫ কেজি)",
    "DAP (50 kg)": "ডিএপি (৫০ কেজি)",
    "MOP Potash (50 kg)": "এমওপি পটাশ (৫০ কেজি)",
    "Zinc Sulphate (25 kg)": "জিঙ্ক সালফেট (২৫ কেজি)",
    "Neem Cake (20 kg)": "নিম খৈল (২০ কেজি)",
    "Bio-NPK (1 L)": "বায়ো-এনপিকে (১ লি)",
    "bags": "ব্যাগ",
    "bottles": "বোতল",
    "left": "অবশিষ্ট",
    "Rabi": "রবি",
    "Kharif": "খরিফ",
    "Zaid": "জাইদ",
    "All seasons": "সব মৌসুম",
    "Jun": "জুন",
    "Jul": "জুলাই",
    "Aug": "আগস্ট",
    "Sep": "সেপ্টেম্বর",
    "Oct": "অক্টোবর",
    "Nov": "নভেম্বর",
    "Dec": "ডিসেম্বর",
    "Thu": "বৃহঃ",
    "Fri": "শুক্র",
    "Sat": "শনি",
    "Sun": "রবি",
    "Mon": "সোম",
    "Tue": "মঙ্গল",
    "Wed": "বুধ",
    "Light rain from 3 pm": "দুপুর ৩টা থেকে হালকা বৃষ্টি",
    "Delay spraying on North Paddock": "উত্তর জমিতে স্প্রে করা স্থগিত রাখুন",
    "Light rain": "হালকা বৃষ্টি",
    "Clear sky": "পরিষ্কার আকাশ",
    "Sunny": "রৌদ্রোজ্জ্বল",
    "Good": "ভালো",
    "Delay": "দেরি করুন",
    "Avoid": "এড়িয়ে চলুন",
    "Eligible": "যোগ্য",
    "Closing soon": "শীঘ্রই শেষ",
    "Applied": "আবেদিত",
    "Filters": "ফিল্টার",
    "Reset all": "রিসেট",
    "Category": "বিভাগ",
    "All": "সব",
    "Nitrogen": "নাইট্রোজেন",
    "Phosphate": "ফসফেট",
    "Potassium": "পটাশিয়াম",
    "Balanced (NPK)": "ভারসাম্যপূর্ণ (NPK)",
    "Organic": "জৈব সার",
    "Micronutrients": "অণু পুষ্টি",
    "Price range": "মূল্য পরিসীমা",
    "All prices": "সব দাম",
    "Under ₹500": "₹৫০০ এর নিচে",
    "₹500 to ₹1,500": "₹৫০০ থেকে ₹১,৫০০",
    "Above ₹1,500": "₹১,৫০০ এর বেশি",
    "Customer rating": "গ্রাহক রেটিং",
    "4 stars and above": "৪ স্টার বা তার বেশি",
    "Sort by:": "সাজান:",
    "Popular": "জনপ্রিয়",
    "Price: Low to High": "দাম: কম থেকে বেশি",
    "Price: High to Low": "দাম: বেশি থেকে কম",
    "Customer Rating": "গ্রাহক রেটিং",
    "Add to cart": "কার্টে যোগ করুন",
    "In cart": "কার্টে আছে",
    "Best for:": "উপযুক্ত ফসল:",
    "In stock": "মজুদ আছে",
    "Only 3 left": "মাত্র ৩টি বাকি",
    "Only 5 left": "মাত্র ৫টি বাকি",
    "reviews": "রিভিউ",
    "off": "ছাড়",
    "Shopping Cart": "কেনাকাটার কার্ট",
    "Delivery address": "ডেলিভারি ঠিকানা",
    "Order summary": "অর্ডার সারাংশ",
    "Subtotal": "মোটের অংশ",
    "Estimated delivery": "ডেলিভারি চার্জ",
    "Total savings": "মোট সাশ্রয়",
    "Total amount": "সর্বমোট",
    "Place order": "অর্ডার সম্পন্ন করুন",
    "Free": "বিনামূল্যে",
    "Continue shopping": "কেনাকাটা চালিয়ে যান",
    "Your cart is empty": "আপনার কার্ট খালি",
    "Browse fertilizers": "সার দেখুন",
    "Order placed successfully!": "অর্ডার সফলভাবে সম্পন্ন হয়েছে!",
    "Order ID:": "অর্ডার আইডি:",
    "Back to fertilizers store": "সারের দোকানে ফিরে যান",
    "Urea": "ইউরিয়া",
    "DAP": "ডিএপি",
    "NPK 10-26-26": "এনপিকে ১০-২৬-২৬",
    "Potash (MOP)": "পটাশ (এমওপি)",
    "Organic compost": "জৈব কম্পোস্ট",
    "Zinc sulphate": "জিঙ্ক সালফেট",
    "Ammonium sulphate": "অ্যামোনিয়াম সালফেট",
    "Neem cake": "নিম খৈল"
  },
  "gu": {
    "Wheat": "ઘઉં",
    "Maize": "મકાઈ",
    "Soybean": "સોયાબીન",
    "Pomegranate": "દાડમ",
    "Mustard": "રાય",
    "Paddy": "ડાંગર",
    "Rice": "ચોખા",
    "Sugarcane": "શેરડી",
    "Groundnut": "મગફળી",
    "Pulses": "કઠોળ",
    "Cotton": "કપાસ",
    "Chillies": "મરચાં",
    "Tomato": "ટામેટા",
    "Root Crops": "કંદમૂળ પાકો",
    "Onion": "ડુંગળી",
    "North Paddock": "ઉત્તર ખેતર",
    "River Block": "નદી બ્લોક",
    "East Terrace": "પૂર્વ ટેરેસ",
    "South Orchard": "દક્ષિણ બગીચો",
    "West Meadow": "પશ્ચિમ ઘાસનું મેદાન",
    "Canal Plot": "નહેર પ્લોટ",
    "Growing": "વૃદ્ધિ",
    "Harvest": "લણણી",
    "Sowing": "વાવણી",
    "Needs split N in 4 days": "4 દિવસમાં નાઇટ્રોજન છંટકાવ જરૂરી",
    "Optimal for maturity": "પરિપક્વતા માટે અનુકૂળ",
    "Basal DAP applied": "ડીએપી ખાતર આપેલ છે",
    "Zinc & compost scheduled": "ઝીંક અને કમ્પોસ્ટ નક્કી થયેલ",
    "Sulphur top-dress due": "સલ્ફર આપવાનું બાકી",
    "Drainage active": "પાણીનો નિકાલ સક્રિય",
    "Irrigate East Terrace": "પૂર્વ ટેરેસમાં પિયત આપો",
    "Service combine harvester": "કમ્બાઈન હાર્વેસ્ટર સર્વિસ કરો",
    "Order seed for next season": "આગામી સીઝન માટે બિયારણ ઓર્ડર કરો",
    "Soil sample, River Block": "માટી પરીક્ષણ નમૂનો, નદી બ્લોક",
    "Today": "આજે",
    "Tomorrow": "આવતીકાલે",
    "Due": "મુદત",
    "Due:": "મુદત:",
    "Urea (45 kg)": "યુરિયા (45 કિગ્રા)",
    "DAP (50 kg)": "ડીએપી (50 કિગ્રા)",
    "MOP Potash (50 kg)": "પોટાશ (50 કિગ્રા)",
    "Zinc Sulphate (25 kg)": "ઝીંક સલ્ફેટ (25 કિગ્રા)",
    "Neem Cake (20 kg)": "લીંબોળી ખોળ (20 કિગ્રા)",
    "Bio-NPK (1 L)": "બાયો-એનપીકે (1 લિ)",
    "bags": "થેલી",
    "bottles": "બોટલ",
    "left": "બાકી",
    "Rabi": "રવી",
    "Kharif": "ખરીફ",
    "Zaid": "જાયદ",
    "All seasons": "બધી સીઝન",
    "Jun": "જૂન",
    "Jul": "જુલાઈ",
    "Aug": "ઓગસ્ટ",
    "Sep": "સપ્ટેમ્બર",
    "Oct": "ઓક્ટોબર",
    "Nov": "નવેમ્બર",
    "Dec": "ડિસેમ્બર",
    "Thu": "ગુરુ",
    "Fri": "શુક્ર",
    "Sat": "શનિ",
    "Sun": "રવિ",
    "Mon": "સોમ",
    "Tue": "મંગળ",
    "Wed": "બુધ",
    "Light rain from 3 pm": "બપોરે 3 વાગ્યા પછી હળવો વરસાદ",
    "Delay spraying on North Paddock": "ઉત્તર ખેતરમાં છંટકાવ મુલતવી રાખો",
    "Light rain": "હળવો વરસાદ",
    "Clear sky": "સ્વચ્છ આકાશ",
    "Sunny": "તડકો",
    "Good": "સારું",
    "Delay": "વિલંબ કરો",
    "Avoid": "ટાળો",
    "Eligible": "પાત્ર",
    "Closing soon": "ટૂંક સમયમાં પૂર્ણ",
    "Applied": "અરજી કરી",
    "Filters": "ફિલ્ટર્સ",
    "Reset all": "રીસેટ કરો",
    "Category": "કેટેગરી",
    "All": "બધા",
    "Nitrogen": "નાઇટ્રોજન",
    "Phosphate": "ફોસ્ફેટ",
    "Potassium": "પોટેશિયમ",
    "Balanced (NPK)": "સંતુલિત (NPK)",
    "Organic": "ઓર્ગેનિક",
    "Micronutrients": "સૂક્ષ્મ પોષક તત્વો",
    "Price range": "કિંમત શ્રેણી",
    "All prices": "બધી કિંમતો",
    "Under ₹500": "₹500 થી ઓછી",
    "₹500 to ₹1,500": "₹500 થી ₹1,500",
    "Above ₹1,500": "₹1,500 થી વધુ",
    "Customer rating": "ગ્રાહક રેટિંગ",
    "4 stars and above": "4 સ્ટાર અને વધુ",
    "Sort by:": "ક્રમબદ્ધ કરો:",
    "Popular": "લોકપ્રિય",
    "Price: Low to High": "કિંમત: ઓછાથી વધુ",
    "Price: High to Low": "કિંમત: વધુથી ઓછી",
    "Customer Rating": "ગ્રાહક રેટિંગ",
    "Add to cart": "કાર્ટમાં ઉમેરો",
    "In cart": "કાર્ટમાં છે",
    "Best for:": "ઉત્તમ પાક:",
    "In stock": "સ્ટોકમાં છે",
    "Only 3 left": "માત્ર 3 બાકી",
    "Only 5 left": "માત્ર 5 બાકી",
    "reviews": "સમીક્ષાઓ",
    "off": "છૂટ",
    "Shopping Cart": "શોપિંગ કાર્ટ",
    "Delivery address": "ડિલિવરી સરનામું",
    "Order summary": "ઓર્ડર સારાંશ",
    "Subtotal": "પેટા સરવાળો",
    "Estimated delivery": "અંદાજિત ડિલિવરી",
    "Total savings": "કુલ બચત",
    "Total amount": "કુલ રકમ",
    "Place order": "ઓર્ડર આપો",
    "Free": "મફત",
    "Continue shopping": "શોપિંગ ચાલુ રાખો",
    "Your cart is empty": "તમારું કાર્ટ ખાલી છે",
    "Browse fertilizers": "ખાતરો જુઓ",
    "Order placed successfully!": "ઓર્ડર સફળતાપૂર્વક નોંધાયો!",
    "Order ID:": "ઓર્ડર આઈડી:",
    "Back to fertilizers store": "ખાતર સ્ટોર પર પાછા જાઓ",
    "Urea": "યુરિયા",
    "DAP": "ડીએપી",
    "NPK 10-26-26": "એનપીકે 10-26-26",
    "Potash (MOP)": "પોટાશ (MOP)",
    "Organic compost": "ઓર્ગેનિક કમ્પોસ્ટ",
    "Zinc sulphate": "ઝીંક સલ્ફેટ",
    "Ammonium sulphate": "એમોનિયમ સલ્ફેટ",
    "Neem cake": "લીંબોળી ખોળ"
  },
  "ta": {
    "Wheat": "கோதுமை",
    "Maize": "மக்காச்சோளம்",
    "Soybean": "சோயாபீன்",
    "Pomegranate": "மாதுளை",
    "Mustard": "கடுகு",
    "Paddy": "நெல்",
    "Rice": "அரிசி",
    "Sugarcane": "கரும்பு",
    "Groundnut": "வேர்க்கடலை",
    "Pulses": "பருப்பு வகைகள்",
    "Cotton": "பருத்தி",
    "Chillies": "மிளகாய்",
    "Tomato": "தக்காளி",
    "Root Crops": "கிழங்கு பயிர்கள்",
    "Onion": "வெங்காயம்",
    "North Paddock": "வடக்கு வயல்",
    "River Block": "ஆற்று வயல்",
    "East Terrace": "கிழக்கு வயல்",
    "South Orchard": "தெற்கு தோட்டம்",
    "West Meadow": "மேற்கு புல்வெளி",
    "Canal Plot": "கால்வாய் வயல்",
    "Growing": "வளர்ச்சி",
    "Harvest": "அறுவடை",
    "Sowing": "விதைப்பு",
    "Needs split N in 4 days": "4 நாட்களில் நைட்ரஜன் தெளிப்பு தேவை",
    "Optimal for maturity": "முதிர்ச்சிக்கு உகந்தது",
    "Basal DAP applied": "டிஏபி உரமிடப்பட்டது",
    "Zinc & compost scheduled": "துத்தநாகம் & மண்புழு உரம் திட்டமிடப்பட்டது",
    "Sulphur top-dress due": "கந்தகம் இடப்பட வேண்டும்",
    "Drainage active": "வடிகால் வசதி உள்ளது",
    "Irrigate East Terrace": "கிழக்கு வயலுக்கு பாசனம் செய்",
    "Service combine harvester": "அறுவடை இயந்திரத்தை பழுதுபார்",
    "Order seed for next season": "அடுத்த பருவத்திற்கான விதை ஆர்டர் செய்",
    "Soil sample, River Block": "மண் மாதிரி சேகரிப்பு, ஆற்று வயல்",
    "Today": "இன்று",
    "Tomorrow": "நாளை",
    "Due": "காலக்கெடு",
    "Due:": "காலக்கெடு:",
    "Urea (45 kg)": "யூரியா (45 கிலோ)",
    "DAP (50 kg)": "டிஏபி (50 கிலோ)",
    "MOP Potash (50 kg)": "பொட்டாஷ் (50 கிலோ)",
    "Zinc Sulphate (25 kg)": "துத்தநாக சல்பேட் (25 கிலோ)",
    "Neem Cake (20 kg)": "வேப்பம் புண்ணாக்கு (20 கிலோ)",
    "Bio-NPK (1 L)": "உயிர்-என்பிகே (1 லி)",
    "bags": "மூட்டைகள்",
    "bottles": "பாட்டில்கள்",
    "left": "மீதம்",
    "Rabi": "ரபி",
    "Kharif": "கரீப்",
    "Zaid": "சைத்",
    "All seasons": "அனைத்து பருவங்கள்",
    "Jun": "ஜூன்",
    "Jul": "ஜூலை",
    "Aug": "ஆகஸ்ட்",
    "Sep": "செப்டம்பர்",
    "Oct": "அக்டோபர்",
    "Nov": "நவம்பர்",
    "Dec": "டிசம்பர்",
    "Thu": "வியாழன்",
    "Fri": "வெள்ளி",
    "Sat": "சனி",
    "Sun": "ஞாயிறு",
    "Mon": "திங்கள்",
    "Tue": "செவ்வாய்",
    "Wed": "புதன்",
    "Light rain from 3 pm": "மதியம் 3 மணி முதல் லேசான மழை",
    "Delay spraying on North Paddock": "வடக்கு வயலில் தெளிப்பை ஒத்திவைக்கவும்",
    "Light rain": "லேசான மழை",
    "Clear sky": "தெளிவான வானம்",
    "Sunny": "வெயில்",
    "Good": "சிறந்தது",
    "Delay": "தாமதிக்கவும்",
    "Avoid": "தவிர்க்கவும்",
    "Eligible": "தகுதி",
    "Closing soon": "விரைவில் முடிவு",
    "Applied": "விண்ணப்பித்தது",
    "Filters": "வடிகட்டிகள்",
    "Reset all": "அனைத்தும் மீட்டமை",
    "Category": "வகை",
    "All": "அனைத்தும்",
    "Nitrogen": "நைட்ரஜன்",
    "Phosphate": "பாஸ்பேட்",
    "Potassium": "பொட்டாசியம்",
    "Balanced (NPK)": "சமச்சீர் (NPK)",
    "Organic": "இயற்கை உரம்",
    "Micronutrients": "நுண்ணூட்டச்சத்துக்கள்",
    "Price range": "விலை வரம்பு",
    "All prices": "அனைத்து விலைகள்",
    "Under ₹500": "₹500க்கு கீழ்",
    "₹500 to ₹1,500": "₹500 முதல் ₹1,500",
    "Above ₹1,500": "₹1,500க்கு மேல்",
    "Customer rating": "வாடிக்கையாளர் மதிப்பீடு",
    "4 stars and above": "4 நட்சத்திரம் மற்றும் அதற்கு மேல்",
    "Sort by:": "வரிசைப்படுத்து:",
    "Popular": "பிரபலமான",
    "Price: Low to High": "விலை: குறைவு முதல் அதிகம்",
    "Price: High to Low": "விலை: அதிகம் முதல் குறைவு",
    "Customer Rating": "வாடிக்கையாளர் மதிப்பீடு",
    "Add to cart": "கார்ட்டில் சேர்",
    "In cart": "கார்ட்டில் உள்ளது",
    "Best for:": "ஏற்ற பயிர்கள்:",
    "In stock": "கையிருப்பில் உள்ளது",
    "Only 3 left": "3 மட்டுமே மீதம்",
    "Only 5 left": "5 மட்டுமே மீதம்",
    "reviews": "மதிப்பீடுகள்",
    "off": "தள்ளுபடி",
    "Shopping Cart": "ஷாப்பிங் கார்ட்",
    "Delivery address": "டெலிவரி முகவரி",
    "Order summary": "ஆர்டர் சுருக்கம்",
    "Subtotal": "துணை மொத்தம்",
    "Estimated delivery": "மதிப்பிடப்பட்ட டெலிவரி",
    "Total savings": "மொத்த சேமிப்பு",
    "Total amount": "மொத்த தொகை",
    "Place order": "ஆர்டர் செய்",
    "Free": "இலவசம்",
    "Continue shopping": "ஷாப்பிங் தொடரவும்",
    "Your cart is empty": "உங்கள் கார்ட் காலியாக உள்ளது",
    "Browse fertilizers": "உரங்களை பார்க்கவும்",
    "Order placed successfully!": "ஆர்டர் வெற்றிகரமாக பதிவு செய்யப்பட்டது!",
    "Order ID:": "ஆர்டர் ஐடி:",
    "Back to fertilizers store": "உரங்கள் கடைக்கு திரும்பு",
    "Urea": "யூரியா",
    "DAP": "டிஏபி",
    "NPK 10-26-26": "என்பிகே 10-26-26",
    "Potash (MOP)": "பொட்டாஷ் (MOP)",
    "Organic compost": "மண்புழு உரம்",
    "Zinc sulphate": "துத்தநாக சல்பேட்",
    "Ammonium sulphate": "அம்மோனியம் சல்பேட்",
    "Neem cake": "வேப்பம் புண்ணாக்கு"
  }
};

  function tr(text) {
    if (!text) return "";
    const lang = moduleState.lang;
    if (lang === "en" || !GLOSSARY[lang]) {
      return text;
    }
    const dict = GLOSSARY[lang];
    if (dict[text]) {
      return dict[text];
    }
    let res = String(text);
    for (const [k, v] of Object.entries(dict)) {
      if (res.includes(k)) {
        res = res.split(k).join(v);
      }
    }
    return res;
  }

  function esc(val) {
    return String(val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function t() {
    return I18N[moduleState.lang] || I18N.en;
  }

  function tagLabel(key) {
    const dict = t().tags;
    return dict[key] || key;
  }

  function getLowStockCount() {
    return moduleState.inventory.filter((item) => item.current < item.min).length;
  }

  function getOpenTasksCount() {
    return moduleState.tasks.filter((task) => !task.done).length;
  }

  function initAssistantConversation() {
    if (moduleState.chatMessages.length === 0) {
      moduleState.chatMessages.push({ role: "assistant", key: "welcome" });
    }
  }

  function renderMonthlySalesLineSvg(points) {
    const w = 520;
    const h = 190;
    const padX = 44;
    const padY = 22;
    const maxVal = Math.max(...points.map((p) => p.value)) * 1.1;
    const minVal = Math.min(...points.map((p) => p.value)) * 0.85;
    const stepX = (w - padX * 2) / (points.length - 1);

    const coords = points.map((p, idx) => {
      const x = padX + idx * stepX;
      const y = h - padY - ((p.value - minVal) / (maxVal - minVal)) * (h - padY * 2);
      return { x, y, month: p.month, value: p.value };
    });

    const polyline = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
    const area = `${coords[0].x.toFixed(1)},${h - padY} ${polyline} ${coords[coords.length - 1].x.toFixed(1)},${h - padY}`;

    return `
      <svg viewBox="0 0 ${w} ${h}" class="chart-svg" role="img" aria-label="Monthly sales line chart">
        <defs>
          <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1F4D3A" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#1F4D3A" stop-opacity="0.02"/>
          </linearGradient>
        </defs>
        <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="#E2DDD0" stroke-width="1.2"/>
        <polygon points="${area}" fill="url(#salesFill)" />
        <polyline points="${polyline}" fill="none" stroke="#1F4D3A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        ${coords
          .map(
            (c, i) => `
          <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="5" fill="${i === coords.length - 1 ? "#DC8E14" : "#1F4D3A"}" stroke="#FFFFFF" stroke-width="2"/>
          <text x="${c.x.toFixed(1)}" y="${h - 4}" text-anchor="middle" fill="#6C7870" font-family="Inter, sans-serif" font-size="11">${esc(c.month)}</text>
          <text x="${c.x.toFixed(1)}" y="${(c.y - 11).toFixed(1)}" text-anchor="middle" fill="#1A241E" font-family="Space Grotesk, sans-serif" font-size="10.5" font-weight="600">${Math.round(c.value / 1000)}k</text>
        `
          )
          .join("")}
      </svg>
    `;
  }

  function renderTrendSparkSvg(values) {
    const w = 320;
    const h = 110;
    const padX = 16;
    const padY = 16;
    const maxV = Math.max(...values);
    const minV = Math.min(...values);
    const span = maxV - minV || 1;
    const stepX = (w - padX * 2) / (values.length - 1);
    const coords = values.map((v, idx) => {
      const x = padX + idx * stepX;
      const y = h - padY - ((v - minV) / span) * (h - padY * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });

    return `
      <svg viewBox="0 0 ${w} ${h}" class="chart-svg" role="img" aria-label="30-day crop price trend">
        <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="#E2DDD0" stroke-width="1"/>
        <polyline points="${coords.join(" ")}" fill="none" stroke="#C97D0C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
  }

  function renderDashboard() {
    const dict = t();
    const d = dict.dashboard;
    const yieldMonths = [
      { label: "Jun", val: 42, pct: 46 },
      { label: "Jul", val: 58, pct: 64 },
      { label: "Aug", val: 51, pct: 56 },
      { label: "Sep", val: 72, pct: 79 },
      { label: "Oct", val: 65, pct: 72 },
      { label: "Nov", val: 90, pct: 98, highlight: true },
    ];
    const openCount = 14 + getOpenTasksCount();
    const lowStockCount = getLowStockCount();

    return `
      <div class="dashboard-stack">
        ${
          moduleState.showActivityForm
            ? `
          <form id="dashboard-activity-form" class="portal-inline-form">
            <div class="inline-form-grid">
              <label class="inline-field">
                <span>${esc(d.activityTitle)}</span>
                <input type="text" id="activity-text-input" class="portal-input" placeholder="${esc(d.activityPlaceholder)}" required />
              </label>
              <label class="inline-field">
                <span>${esc(d.activityFieldLabel)}</span>
                <select id="activity-field-select" class="portal-input">
                  ${moduleState.fields.map((f) => `<option value="${esc(f.name)}">${esc(f.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="inline-form-actions">
              <button type="submit" class="primary-btn">${esc(d.saveActivity)}</button>
              <button type="button" id="cancel-activity-btn" class="secondary-btn">${esc(d.cancel)}</button>
            </div>
          </form>
        `
            : ""
        }

        <!-- 4 Summary KPI Cards -->
        <section class="kpi-grid" aria-label="Farm summary metrics">
          <button type="button" class="kpi-card js-jump-nav" data-target="Fields">
            <span class="kpi-label">${esc(d.kpiFields)}</span>
            <strong class="kpi-value">12</strong>
            <span class="kpi-sub is-green">${esc(d.kpiFieldsSub)}</span>
          </button>
          <button type="button" class="kpi-card js-jump-nav" data-target="Tasks">
            <span class="kpi-label">${esc(d.kpiTasks)}</span>
            <strong class="kpi-value">${openCount}</strong>
            <span class="kpi-sub is-amber">${esc(d.kpiTasksSub)}</span>
          </button>
          <div class="kpi-card">
            <span class="kpi-label">${esc(d.kpiWater)}</span>
            <strong class="kpi-value">${esc(d.kpiWaterVal)}</strong>
            <span class="kpi-sub is-green">${esc(d.kpiWaterSub)}</span>
          </div>
          <button type="button" class="kpi-card js-jump-nav" data-target="Inventory">
            <span class="kpi-label">${esc(d.kpiStock)}</span>
            <strong class="kpi-value">${lowStockCount}</strong>
            <span class="kpi-sub is-amber">${esc(d.kpiStockSub)}</span>
          </button>
        </section>

        <!-- Today's Farm News -->
        <section class="portal-card">
          <div class="portal-card-header">
            <div>
              <h2>${esc(d.newsTitle)}</h2>
              <p class="portal-card-sub">${esc(d.newsSub)}</p>
            </div>
            <span class="sample-badge">${esc(dict.sampleData)}</span>
          </div>
          <div class="news-list">
            ${dict.news
              .map(
                (item) => `
              <div class="news-row">
                <div class="news-copy">
                  <strong class="news-headline">${esc(item.title)}</strong>
                  <span class="news-meta">${esc(item.source)} &middot; ${esc(item.time)}</span>
                </div>
                <span class="status-pill pill-${esc(item.tag.toLowerCase())}">${esc(tagLabel(item.tag))}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </section>

        <!-- Middle 2-col row: Field Status + Forecast, Yield Chart + Today's Tasks -->
        <section class="dashboard-bottom-grid">
          <div class="dashboard-left-col">
            <div class="portal-card">
              <div class="portal-card-header">
                <h2>${esc(d.fieldStatus)}</h2>
              </div>
              <div class="mini-fields-grid">
                ${moduleState.fields
                  .slice(0, 3)
                  .map(
                    (f) => `
                  <div class="mini-field-card">
                    <div class="mini-field-top">
                      <strong>${esc(tr(f.name))}</strong>
                      <span class="status-pill pill-${esc(f.status.toLowerCase())}">${esc(tagLabel(f.status))}</span>
                    </div>
                    <p class="mini-field-meta">${esc(tr(f.crop))} &middot; ${esc(f.area)}</p>
                    <div class="progress-track" aria-label="${f.progress}%">
                      <div class="progress-fill" style="width: ${f.progress}%"></div>
                    </div>
                    <span class="mini-field-pct">${f.progress}% ${esc(d.toHarvest)}</span>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>

            <div class="portal-card">
              <div class="portal-card-header">
                <h2>${esc(d.yieldChart)}</h2>
              </div>
              <div class="bar-chart" role="img" aria-label="${esc(d.yieldChart)}">
                ${yieldMonths
                  .map(
                    (m) => `
                  <div class="bar-col">
                    <div class="bar-track">
                      <div class="bar-rect ${m.highlight ? "is-amber" : ""}" style="height: ${m.pct}%" title="${m.label}: ${m.val} t"></div>
                    </div>
                    <span class="bar-label">${esc(tr(m.label))}</span>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>

          <div class="dashboard-right-col">
            <div class="forecast-dark-card">
              <span class="forecast-eyebrow">${esc(d.forecastLabel)}</span>
              <strong class="forecast-temp">24&deg;C</strong>
              <p class="forecast-note">${esc(d.forecastBody)}</p>
            </div>

            <div class="portal-card">
              <div class="portal-card-header">
                <h2>${esc(d.tasksTitle)}</h2>
              </div>
              <div class="task-checklist">
                ${moduleState.tasks
                  .slice(0, 5)
                  .map(
                    (task) => `
                  <label class="task-check-item ${task.done ? "is-done" : ""}">
                    <input type="checkbox" class="js-toggle-task" data-id="${esc(task.id)}" ${task.done ? "checked" : ""} />
                    <span class="checkbox-control" aria-hidden="true">
                      <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                        <path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    </span>
                    <span class="task-title-text">${esc(tr(task.title))}</span>
                  </label>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderFields() {
    const dict = t();
    const fp = dict.fieldsPage;
    const statuses = ["All", "Growing", "Harvest", "Sowing"];
    const visible = moduleState.fields.filter(
      (f) => moduleState.fieldFilter === "All" || f.status === moduleState.fieldFilter
    );

    return `
      <div class="module-stack">
        <div class="module-toolbar">
          <div class="chip-group" role="group" aria-label="Field status filter">
            ${statuses
              .map(
                (st) => `
              <button type="button" class="chip-btn js-field-filter ${moduleState.fieldFilter === st ? "is-active" : ""}" data-status="${st}" aria-pressed="${moduleState.fieldFilter === st}">
                ${st === "All" ? esc(fp.allStatuses) : esc(tagLabel(st))}
              </button>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="module-grid-3">
          ${visible
            .map(
              (f) => `
            <article class="portal-card">
              <div class="portal-card-header">
                <div>
                  <h3>${esc(tr(f.name))}</h3>
                  <p class="portal-card-sub">${esc(tr(f.crop))} &middot; ${esc(f.area)}</p>
                </div>
                <span class="status-pill pill-${esc(f.status.toLowerCase())}">${esc(tagLabel(f.status))}</span>
              </div>
              <div class="field-metrics-row">
                <div><span class="metric-k">${esc(fp.moistureLabel)}</span><strong>${esc(f.moisture)}</strong></div>
                <div><span class="metric-k">${esc(fp.soilLabel)}</span><strong>${esc(f.ph)}</strong></div>
              </div>
              <div class="progress-block">
                <div class="progress-labels">
                  <span>${esc(fp.progressLabel)}</span>
                  <strong>${f.progress}%</strong>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" style="width: ${f.progress}%"></div>
                </div>
              </div>
              <p class="field-advisory-note">${esc(tr(f.npkStatus))}</p>
            </article>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function renderCropsAndSeasons() {
    const dict = t();
    const cp = dict.cropsPage;
    const seasons = ["All", "Rabi", "Kharif", "Zaid"];
    const visible = moduleState.cropsSchedule.filter(
      (c) => moduleState.cropSeasonFilter === "All" || c.season === moduleState.cropSeasonFilter
    );

    return `
      <div class="module-stack">
        <div class="module-toolbar">
          <div class="chip-group" role="group" aria-label="Season filter">
            ${seasons
              .map(
                (s) => `
              <button type="button" class="chip-btn js-season-filter ${moduleState.cropSeasonFilter === s ? "is-active" : ""}" data-season="${s}" aria-pressed="${moduleState.cropSeasonFilter === s}">
                ${s === "All" ? esc(cp.allSeasons) : esc(s)}
              </button>
            `
              )
              .join("")}
          </div>
          <button type="button" class="secondary-btn js-jump-nav" data-target="Fertilizers">${esc(cp.buyInputs)}</button>
        </div>

        <div class="module-grid-2">
          ${visible
            .map(
              (c) => `
            <article class="portal-card">
              <div class="portal-card-header">
                <div>
                  <h3>${esc(c.crop)}</h3>
                  <p class="portal-card-sub">${esc(tr(c.season))} &middot; ${esc(c.field)}</p>
                </div>
                <span class="status-pill pill-${esc(c.status.toLowerCase())}">${esc(tagLabel(c.status))}</span>
              </div>
              <dl class="detail-grid">
                <div><dt>${esc(cp.sowingWindow)}</dt><dd>${esc(c.sowing)}</dd></div>
                <div><dt>${esc(cp.harvestWindow)}</dt><dd>${esc(c.harvest)}</dd></div>
                <div><dt>${esc(cp.duration)}</dt><dd>${esc(c.duration)}</dd></div>
                <div><dt>${esc(cp.targetYield)}</dt><dd>${esc(c.yield)}</dd></div>
              </dl>
            </article>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function renderTasks() {
    const dict = t();
    const tp = dict.tasksPage;
    const visible = moduleState.tasks.filter((task) => {
      if (moduleState.taskFilter === "Open") return !task.done;
      if (moduleState.taskFilter === "Done") return task.done;
      return true;
    });

    return `
      <div class="module-stack">
        <div class="module-toolbar">
          <div class="chip-group" role="group" aria-label="Task filter">
            <button type="button" class="chip-btn js-task-filter ${moduleState.taskFilter === "All" ? "is-active" : ""}" data-filter="All">${esc(tp.filterAll)}</button>
            <button type="button" class="chip-btn js-task-filter ${moduleState.taskFilter === "Open" ? "is-active" : ""}" data-filter="Open">${esc(tp.filterOpen)}</button>
            <button type="button" class="chip-btn js-task-filter ${moduleState.taskFilter === "Done" ? "is-active" : ""}" data-filter="Done">${esc(tp.filterDone)}</button>
          </div>
          <button type="button" id="toggle-new-task-btn" class="primary-btn">${esc(tp.newTaskBtn)}</button>
        </div>

        ${
          moduleState.showNewTaskForm
            ? `
          <form id="new-task-form" class="portal-inline-form">
            <div class="inline-form-grid">
              <label class="inline-field">
                <span>${esc(tp.newTaskBtn)}</span>
                <input type="text" id="new-task-title" class="portal-input" placeholder="${esc(tp.taskPlaceholder)}" required />
              </label>
              <label class="inline-field">
                <span>${esc(tp.fieldLabel)}</span>
                <select id="new-task-field" class="portal-input">
                  ${moduleState.fields.map((f) => `<option value="${esc(f.name)}">${esc(f.name)}</option>`).join("")}
                </select>
              </label>
              <label class="inline-field">
                <span>${esc(tp.dueLabel)}</span>
                <select id="new-task-due" class="portal-input">
                  <option value="Today">Today</option>
                  <option value="Tomorrow">Tomorrow</option>
                  <option value="In 2 days">In 2 days</option>
                  <option value="In 5 days">In 5 days</option>
                </select>
              </label>
            </div>
            <div class="inline-form-actions">
              <button type="submit" class="primary-btn">${esc(tp.addTask)}</button>
              <button type="button" id="cancel-new-task-btn" class="secondary-btn">${esc(dict.dashboard.cancel)}</button>
            </div>
          </form>
        `
            : ""
        }

        <div class="portal-card">
          <div class="task-list-full">
            ${visible
              .map(
                (task) => `
              <div class="task-row-full">
                <label class="task-check-item ${task.done ? "is-done" : ""}">
                  <input type="checkbox" class="js-toggle-task" data-id="${esc(task.id)}" ${task.done ? "checked" : ""} />
                  <span class="checkbox-control" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                      <path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </span>
                  <span class="task-row-copy">
                    <strong class="task-title-text">${esc(tr(task.title))}</strong>
                    <span class="task-meta-sub">${esc(tr(task.field))} &middot; ${esc(tp.duePrefix)} ${esc(task.due)}</span>
                  </span>
                </label>
                <div class="task-row-actions">
                  <span class="status-pill ${task.done ? "pill-good" : "pill-amber"}">${esc(tagLabel(task.done ? "Done" : "Open"))}</span>
                  <button type="button" class="remove-btn js-delete-task" data-id="${esc(task.id)}">${esc(tp.remove)}</button>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderInventory() {
    const dict = t();
    const ip = dict.inventoryPage;

    return `
      <div class="module-stack">
        <div class="portal-notice-inline">${esc(ip.thresholdNote)}</div>
        <div class="module-grid-2">
          ${moduleState.inventory
            .map((item) => {
              const isLow = item.current < item.min;
              const pct = Math.min(100, Math.round((item.current / item.max) * 100));
              return `
                <article class="portal-card">
                  <div class="portal-card-header">
                    <div>
                      <h3>${esc(tr(item.name))}</h3>
                      <p class="portal-card-sub">${esc(item.category)} &middot; ${esc(ip.minReserve)}: ${item.min} ${esc(item.unit)}</p>
                    </div>
                    <span class="status-pill ${isLow ? "pill-amber" : "pill-good"}">${esc(tagLabel(isLow ? "Low stock" : "In stock"))}</span>
                  </div>
                  <div class="progress-block">
                    <div class="progress-labels">
                      <strong>${item.current} / ${item.max} ${esc(item.unit)} ${esc(ip.unitLeft)}</strong>
                      <span>${pct}%</span>
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill ${isLow ? "is-amber" : ""}" style="width: ${pct}%"></div>
                    </div>
                  </div>
                  <div class="inventory-actions-row">
                    <div class="qty-stepper" role="group" aria-label="Adjust ${esc(item.name)}">
                      <button type="button" class="qty-btn js-inv-dec" data-id="${esc(item.id)}" aria-label="Decrease ${esc(item.name)}">&minus;</button>
                      <span class="qty-value">${item.current}</span>
                      <button type="button" class="qty-btn js-inv-inc" data-id="${esc(item.id)}" aria-label="Increase ${esc(item.name)}">+</button>
                    </div>
                    ${
                      item.productId
                        ? `<button type="button" class="secondary-btn js-jump-nav" data-target="Fertilizers">${esc(ip.reorderBtn)}</button>`
                        : ""
                    }
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  function renderHarvest() {
    const dict = t();
    const hp = dict.harvestPage;
    const months = [
      { label: "Jun", val: 38, pct: 42 },
      { label: "Jul", val: 52, pct: 58 },
      { label: "Aug", val: 48, pct: 53 },
      { label: "Sep", val: 68, pct: 76 },
      { label: "Oct", val: 74, pct: 82 },
      { label: "Nov", val: 88, pct: 96, highlight: true },
    ];

    return `
      <div class="module-stack">
        <div class="portal-card">
          <div class="portal-card-header">
            <h2>${esc(hp.yieldTitle)}</h2>
            <span class="sample-badge">${esc(dict.sampleData)}</span>
          </div>
          <div class="bar-chart">
            ${months
              .map(
                (m) => `
              <div class="bar-col">
                <div class="bar-track">
                  <div class="bar-rect ${m.highlight ? "is-amber" : ""}" style="height: ${m.pct}%"></div>
                </div>
                <span class="bar-label">${esc(m.label)} (${m.val}t)</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="portal-card">
          <div class="portal-card-header">
            <h2>${esc(hp.scheduleTitle)}</h2>
          </div>
          <div class="module-grid-2">
            ${moduleState.harvestSchedule
              .map(
                (h) => `
              <div class="sub-panel">
                <div class="portal-card-header">
                  <div>
                    <strong>${esc(h.field)} &mdash; ${esc(h.crop)}</strong>
                    <p class="portal-card-sub">${esc(hp.readyOn)}: ${esc(h.date)}</p>
                  </div>
                  <span class="status-pill pill-${esc(h.status.toLowerCase())}">${esc(tagLabel(h.status))}</span>
                </div>
                <dl class="detail-grid">
                  <div><dt>${esc(hp.estYield)}</dt><dd>${esc(h.estYield)}</dd></div>
                  <div><dt>${esc(hp.moisture)}</dt><dd>${esc(h.moisture)}</dd></div>
                </dl>
                <div class="sub-panel-action">
                  <button type="button" class="${h.status === "Harvest" ? "secondary-btn" : "primary-btn"} js-toggle-harvest" data-id="${esc(h.id)}">
                    ${h.status === "Harvest" ? esc(hp.completedLabel) : esc(hp.markComplete)}
                  </button>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderWeather() {
    const dict = t();
    const wp = dict.weatherPage;

    return `
      <div class="module-stack">
        <div class="forecast-dark-card">
          <span class="forecast-eyebrow">${esc(wp.advisoryTitle)}</span>
          <strong class="forecast-temp">24&deg;C &middot; ${esc(tagLabel("Delay"))}</strong>
          <p class="forecast-note">${esc(wp.advisoryNote)}</p>
        </div>

        <div class="portal-card">
          <div class="portal-card-header">
            <h2>${esc(wp.outlookTitle)}</h2>
            <span class="sample-badge">${esc(dict.sampleData)}</span>
          </div>
          <div class="weather-7day-grid">
            ${moduleState.weatherDays
              .map(
                (w) => `
              <div class="weather-day-card">
                <span class="weather-day-name">${esc(w.day)}</span>
                <strong class="weather-day-temp">${esc(w.high)} / ${esc(w.low)}</strong>
                <span class="weather-day-cond">${esc(w.cond)}</span>
                <span class="weather-day-meta">${esc(wp.rainChance)}: ${esc(w.rain)}</span>
                <span class="weather-day-meta">${esc(wp.wind)}: ${esc(w.wind)}</span>
                <span class="status-pill pill-${esc(w.spray.toLowerCase())}">${esc(wp.sprayStatus)}: ${esc(tagLabel(w.spray))}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderMarketAndSales() {
    const dict = t();
    const mp = dict.marketPage;
    const cropKeys = Object.keys(moduleState.marketData.crops);
    const activeCrop = moduleState.marketData.crops[moduleState.selectedMarketCrop] || moduleState.marketData.crops.Maize;

    return `
      <div class="module-stack">
        <div class="portal-card">
          <div class="portal-card-header">
            <h2>${esc(mp.salesChartTitle)}</h2>
            <span class="sample-badge">${esc(dict.sampleData)}</span>
          </div>
          ${renderMonthlySalesLineSvg(moduleState.marketData.monthlySales)}
        </div>

        <div class="portal-card">
          <div class="portal-card-header">
            <div>
              <h2>${esc(mp.mandiTitle)}</h2>
              <p class="portal-card-sub">${esc(mp.volumeNote)}</p>
            </div>
            <div class="chip-group" role="group" aria-label="Select crop">
              ${cropKeys
                .map(
                  (crop) => `
                <button type="button" class="chip-btn js-market-crop ${moduleState.selectedMarketCrop === crop ? "is-active" : ""}" data-crop="${esc(crop)}" aria-pressed="${moduleState.selectedMarketCrop === crop}">
                  ${esc(crop)}
                </button>
              `
                )
                .join("")}
            </div>
          </div>

          <div class="market-split-grid">
            <div class="markets-table-grid">
              ${activeCrop.markets
                .map(
                  (m) => `
                <div class="market-quote-card">
                  <span class="market-name">${esc(m.name)}</span>
                  <strong class="market-price">Rs ${m.price.toLocaleString("en-IN")}</strong>
                  <span class="market-unit">${esc(mp.perQuintal)} &middot; ${esc(m.change)}</span>
                </div>
              `
                )
                .join("")}
            </div>

            <div class="sub-panel">
              <div class="portal-card-header">
                <h3>${esc(moduleState.selectedMarketCrop)} &mdash; ${esc(mp.trendTitle)}</h3>
                <span class="status-pill pill-amber">${esc(activeCrop.trend)}</span>
              </div>
              ${renderTrendSparkSvg(activeCrop.series)}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderSchemes() {
    const dict = t();
    const sp = dict.schemesPage;
    const filters = ["All", "Eligible", "Closing soon", "Applied"];
    const visible = moduleState.schemes.filter(
      (s) => moduleState.schemeFilter === "All" || s.status === moduleState.schemeFilter
    );

    return `
      <div class="module-stack">
        <div class="module-toolbar">
          <div class="chip-group" role="group" aria-label="Scheme status filter">
            ${filters
              .map(
                (st) => `
              <button type="button" class="chip-btn js-scheme-filter ${moduleState.schemeFilter === st ? "is-active" : ""}" data-status="${esc(st)}">
                ${st === "All" ? esc(sp.filterAll) : esc(tagLabel(st))}
              </button>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="module-grid-2">
          ${visible
            .map((s) => {
              const cls = s.status === "Eligible" ? "pill-good" : s.status === "Closing soon" ? "pill-amber" : "pill-policy";
              return `
                <article class="portal-card">
                  <div class="portal-card-header">
                    <h3>${esc(tr(s.name))}</h3>
                    <span class="status-pill ${cls}">${esc(tagLabel(s.status))}</span>
                  </div>
                  <dl class="detail-grid">
                    <div><dt>${esc(sp.benefitLabel)}</dt><dd>${esc(s.benefit)}</dd></div>
                    <div><dt>${esc(sp.deadlineLabel)}</dt><dd>${esc(s.deadline)}</dd></div>
                  </dl>
                  <div class="sub-panel-action">
                    <button type="button" class="${s.status === "Applied" ? "secondary-btn" : "primary-btn"} js-apply-scheme" data-id="${esc(s.id)}">
                      ${s.status === "Applied" ? esc(sp.appliedBtn) : esc(sp.applyBtn)}
                    </button>
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  function renderCommunity() {
    const dict = t();
    const cp = dict.communityPage;

    return `
      <div class="module-stack">
        <div class="portal-card">
          <div class="portal-card-header">
            <h2>${esc(cp.groupsTitle)}</h2>
            <button type="button" id="toggle-ask-btn" class="primary-btn">${esc(cp.askBtn)}</button>
          </div>
          <div class="module-grid-3">
            ${moduleState.communityGroups
              .map(
                (g) => `
              <div class="sub-panel">
                <strong>${esc(tr(g.name))}</strong>
                <p class="portal-card-sub">${g.members} ${esc(cp.membersLabel)}</p>
                <p class="field-advisory-note">${esc(g.topic)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>

        ${
          moduleState.showAskForm
            ? `
          <form id="ask-question-form" class="portal-inline-form">
            <div class="inline-form-grid">
              <label class="inline-field">
                <span>${esc(cp.askBtn)}</span>
                <input type="text" id="community-question-input" class="portal-input" placeholder="${esc(cp.questionPlaceholder)}" required />
              </label>
              <label class="inline-field">
                <span>${esc(cp.groupLabel)}</span>
                <select id="community-group-select" class="portal-input">
                  ${moduleState.communityGroups.map((g) => `<option value="${esc(g.name)}">${esc(tr(g.name))}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="inline-form-actions">
              <button type="submit" class="primary-btn">${esc(cp.postQuestion)}</button>
              <button type="button" id="cancel-ask-btn" class="secondary-btn">${esc(dict.dashboard.cancel)}</button>
            </div>
          </form>
        `
            : ""
        }

        <div class="portal-card">
          <div class="portal-card-header">
            <h2>${esc(cp.questionsTitle)}</h2>
          </div>
          <div class="news-list">
            ${moduleState.communityQuestions
              .map(
                (q) => `
              <div class="community-q-row">
                <div class="news-copy">
                  <strong class="news-headline">${esc(q.text)}</strong>
                  <span class="news-meta">${esc(q.author)} &middot; ${esc(q.group)} &middot; ${esc(q.time)}</span>
                </div>
                <button type="button" class="secondary-btn js-vote-q ${q.voted ? "is-voted" : ""}" data-id="${esc(q.id)}">
                  ${esc(cp.helpfulBtn)} (${q.votes})
                </button>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderAssistant() {
    const dict = t();
    const ap = dict.assistantPage;
    initAssistantConversation();

    return `
      <div class="module-stack">
        <div class="portal-card">
          <div class="portal-card-header">
            <h2>${esc(ap.suggestionsTitle)}</h2>
            <span class="sample-badge">${esc(dict.sampleData)}</span>
          </div>
          <div class="chip-group">
            ${ap.suggestions
              .map(
                (s) => `
              <button type="button" class="chip-btn js-assistant-suggest" data-suggest-id="${esc(s.id)}">
                ${esc(s.q)}
              </button>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="portal-card chat-panel-card">
          <div class="chat-messages" id="assistant-chat-log" aria-live="polite">
            ${moduleState.chatMessages
              .map((msg) => {
                let text = "";
                if (msg.key === "welcome") {
                  text = ap.welcome;
                } else if (msg.suggestId) {
                  const found = ap.suggestions.find((s) => s.id === msg.suggestId);
                  text = found ? (msg.role === "user" ? found.q : found.a) : "";
                } else if (msg.customReplyFor) {
                  text = `${ap.fallbackPrefix} "${msg.customReplyFor}" — ${ap.fallbackBody}`;
                } else {
                  text = msg.text || "";
                }
                return `
                  <div class="chat-bubble ${msg.role === "user" ? "is-user" : "is-assistant"}">
                    <span class="chat-role">${msg.role === "user" ? esc(moduleState.currentUserName || "Amara") : "FarmFlow AI"}</span>
                    <p>${esc(text)}</p>
                  </div>
                `;
              })
              .join("")}
          </div>

          <form id="assistant-chat-form" class="chat-input-row">
            <label for="assistant-input" class="sr-only">${esc(ap.placeholder)}</label>
            <input type="text" id="assistant-input" class="portal-input chat-text-input" placeholder="${esc(ap.placeholder)}" />
            <button type="submit" class="primary-btn">${esc(ap.sendBtn)}</button>
          </form>
        </div>
      </div>
    `;
  }

  function renderReports() {
    const dict = t();
    const rp = dict.reportsPage;

    return `
      <div class="module-grid-2">
        ${moduleState.reports
          .map(
            (r) => `
          <article class="portal-card">
            <div class="portal-card-header">
              <div>
                <h3>${esc(r.title)}</h3>
                <p class="portal-card-sub">${esc(rp.rowsLabel)}: ${r.rows} &middot; ${esc(rp.updatedLabel)}: ${esc(r.updated)}</p>
              </div>
              <span class="sample-badge">${esc(dict.sampleData)}</span>
            </div>
            <div class="sub-panel-action">
              <button type="button" class="primary-btn js-download-report" data-id="${esc(r.id)}">${esc(rp.downloadBtn)}</button>
            </div>
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderSection(section, container) {
    if (!container) return;
    let html = "";
    switch (section) {
      case "Dashboard":
        html = renderDashboard();
        break;
      case "Fields":
        html = renderFields();
        break;
      case "Crops & Seasons":
        html = renderCropsAndSeasons();
        break;
      case "Tasks":
        html = renderTasks();
        break;
      case "Inventory":
        html = renderInventory();
        break;
      case "Harvest":
        html = renderHarvest();
        break;
      case "Weather":
        html = renderWeather();
        break;
      case "Market & Sales":
        html = renderMarketAndSales();
        break;
      case "Govt. Schemes":
        html = renderSchemes();
        break;
      case "Community":
        html = renderCommunity();
        break;
      case "AI Assistant":
        html = renderAssistant();
        break;
      case "Reports":
        html = renderReports();
        break;
      default:
        html = renderDashboard();
    }
    container.innerHTML = html;
  }

  function applyMenuTranslations(navButtons) {
    const dict = t();
    if (navButtons) {
      navButtons.forEach((btn) => {
        const key = btn.getAttribute("data-nav");
        if (dict.nav && dict.nav[key]) {
          btn.textContent = dict.nav[key];
        }
      });
    }

    // Sidebar Season Card
    const seasonLabelEl = document.getElementById("sidebar-season-label");
    if (seasonLabelEl && dict.seasonLabel) seasonLabelEl.textContent = dict.seasonLabel;
    const seasonValEl = document.getElementById("sidebar-season-value");
    if (seasonValEl && dict.seasonValue) seasonValEl.textContent = dict.seasonValue;
    const seasonSubEl = document.getElementById("sidebar-season-sub");
    if (seasonSubEl && dict.seasonSub) seasonSubEl.textContent = dict.seasonSub;

    // Farm Conditions Banner
    if (dict.banner) {
      const bSeason = document.getElementById("banner-season-text");
      if (bSeason && dict.banner.season) bSeason.innerHTML = dict.banner.season;
      const bWeather = document.getElementById("banner-weather-text");
      if (bWeather && dict.banner.weather) bWeather.innerHTML = dict.banner.weather;
      const bSoil = document.getElementById("banner-soil-text");
      if (bSoil && dict.banner.soil) bSoil.innerHTML = dict.banner.soil;
      const bAdvisory = document.getElementById("banner-advisory-text");
      if (bAdvisory && dict.banner.advisory) bAdvisory.innerHTML = dict.banner.advisory;
    }

    // Cart Navigation Label
    const cartLabel = document.getElementById("cart-label-text");
    if (cartLabel && dict.cartText) cartLabel.textContent = dict.cartText;

    // Search Input Placeholder
    const searchInput = document.getElementById("search-input");
    if (searchInput && dict.searchPlaceholder) searchInput.placeholder = dict.searchPlaceholder;
  }

  function bindEvents(container, hooks) {
    container.addEventListener("click", (event) => {
      const jumpBtn = event.target.closest(".js-jump-nav");
      if (jumpBtn) {
        hooks.navigateTo(jumpBtn.getAttribute("data-target"));
        return;
      }

      const fieldFilterBtn = event.target.closest(".js-field-filter");
      if (fieldFilterBtn) {
        moduleState.fieldFilter = fieldFilterBtn.getAttribute("data-status");
        hooks.rerenderCurrent();
        return;
      }

      const seasonBtn = event.target.closest(".js-season-filter");
      if (seasonBtn) {
        moduleState.cropSeasonFilter = seasonBtn.getAttribute("data-season");
        hooks.rerenderCurrent();
        return;
      }

      const taskFilterBtn = event.target.closest(".js-task-filter");
      if (taskFilterBtn) {
        moduleState.taskFilter = taskFilterBtn.getAttribute("data-filter");
        hooks.rerenderCurrent();
        return;
      }

      if (event.target.closest("#toggle-new-task-btn")) {
        moduleState.showNewTaskForm = !moduleState.showNewTaskForm;
        hooks.rerenderCurrent();
        return;
      }

      if (event.target.closest("#cancel-new-task-btn")) {
        moduleState.showNewTaskForm = false;
        hooks.rerenderCurrent();
        return;
      }

      if (event.target.closest("#cancel-activity-btn")) {
        moduleState.showActivityForm = false;
        hooks.rerenderCurrent();
        return;
      }

      const deleteTaskBtn = event.target.closest(".js-delete-task");
      if (deleteTaskBtn) {
        const id = deleteTaskBtn.getAttribute("data-id");
        moduleState.tasks = moduleState.tasks.filter((task) => task.id !== id);
        hooks.rerenderCurrent();
        return;
      }

      const invInc = event.target.closest(".js-inv-inc");
      if (invInc) {
        const item = moduleState.inventory.find((i) => i.id === invInc.getAttribute("data-id"));
        if (item) item.current = Math.min(item.max, item.current + 1);
        hooks.rerenderCurrent();
        return;
      }

      const invDec = event.target.closest(".js-inv-dec");
      if (invDec) {
        const item = moduleState.inventory.find((i) => i.id === invDec.getAttribute("data-id"));
        if (item) item.current = Math.max(0, item.current - 1);
        hooks.rerenderCurrent();
        return;
      }

      const harvestBtn = event.target.closest(".js-toggle-harvest");
      if (harvestBtn) {
        const item = moduleState.harvestSchedule.find((h) => h.id === harvestBtn.getAttribute("data-id"));
        if (item) item.status = item.status === "Harvest" ? "Ready" : "Harvest";
        hooks.rerenderCurrent();
        return;
      }

      const marketCropBtn = event.target.closest(".js-market-crop");
      if (marketCropBtn) {
        moduleState.selectedMarketCrop = marketCropBtn.getAttribute("data-crop");
        hooks.rerenderCurrent();
        return;
      }

      const schemeFilterBtn = event.target.closest(".js-scheme-filter");
      if (schemeFilterBtn) {
        moduleState.schemeFilter = schemeFilterBtn.getAttribute("data-status");
        hooks.rerenderCurrent();
        return;
      }

      const applySchemeBtn = event.target.closest(".js-apply-scheme");
      if (applySchemeBtn) {
        const s = moduleState.schemes.find((item) => item.id === applySchemeBtn.getAttribute("data-id"));
        if (s) s.status = "Applied";
        hooks.rerenderCurrent();
        return;
      }

      if (event.target.closest("#toggle-ask-btn")) {
        moduleState.showAskForm = !moduleState.showAskForm;
        hooks.rerenderCurrent();
        return;
      }

      if (event.target.closest("#cancel-ask-btn")) {
        moduleState.showAskForm = false;
        hooks.rerenderCurrent();
        return;
      }

      const voteBtn = event.target.closest(".js-vote-q");
      if (voteBtn) {
        const q = moduleState.communityQuestions.find((item) => item.id === voteBtn.getAttribute("data-id"));
        if (q) {
          q.voted = !q.voted;
          q.votes += q.voted ? 1 : -1;
        }
        hooks.rerenderCurrent();
        return;
      }

      const suggestBtn = event.target.closest(".js-assistant-suggest");
      if (suggestBtn) {
        const sid = suggestBtn.getAttribute("data-suggest-id");
        moduleState.chatMessages.push({ role: "user", suggestId: sid });
        moduleState.chatMessages.push({ role: "assistant", suggestId: sid });
        hooks.rerenderCurrent();
        return;
      }

      const downloadBtn = event.target.closest(".js-download-report");
      if (downloadBtn) {
        const report = moduleState.reports.find((r) => r.id === downloadBtn.getAttribute("data-id"));
        if (report) {
          const blob = new Blob([report.csv], { type: "text/csv;charset=utf-8;" });
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = `${report.id}-farmflow-sample.csv`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
          hooks.notify(`${t().reportsPage.downloadedMsg} ${report.title}`);
        }
      }
    });

    container.addEventListener("change", (event) => {
      const checkbox = event.target.closest(".js-toggle-task");
      if (checkbox) {
        const id = checkbox.getAttribute("data-id");
        const task = moduleState.tasks.find((item) => item.id === id);
        if (task) {
          task.done = checkbox.checked;
          hooks.rerenderCurrent();
        }
      }
    });

    container.addEventListener("submit", (event) => {
      if (event.target.id === "dashboard-activity-form") {
        event.preventDefault();
        const input = document.getElementById("activity-text-input");
        const fieldSel = document.getElementById("activity-field-select");
        if (input && input.value.trim()) {
          moduleState.tasks.unshift({
            id: "t" + Date.now(),
            title: input.value.trim(),
            field: fieldSel ? fieldSel.value : "North Paddock",
            due: "Today",
            done: true,
          });
          moduleState.showActivityForm = false;
          hooks.rerenderCurrent();
          hooks.notify(t().dashboard.activityLogged);
        }
        return;
      }

      if (event.target.id === "new-task-form") {
        event.preventDefault();
        const titleEl = document.getElementById("new-task-title");
        const fieldEl = document.getElementById("new-task-field");
        const dueEl = document.getElementById("new-task-due");
        if (titleEl && titleEl.value.trim()) {
          moduleState.tasks.unshift({
            id: "t" + Date.now(),
            title: titleEl.value.trim(),
            field: fieldEl ? fieldEl.value : "North Paddock",
            due: dueEl ? dueEl.value : "Today",
            done: false,
          });
          moduleState.showNewTaskForm = false;
          hooks.rerenderCurrent();
        }
        return;
      }

      if (event.target.id === "ask-question-form") {
        event.preventDefault();
        const qEl = document.getElementById("community-question-input");
        const gEl = document.getElementById("community-group-select");
        if (qEl && qEl.value.trim()) {
          moduleState.communityQuestions.unshift({
            id: "q" + Date.now(),
            author: moduleState.currentUserName || "Amara",
            group: gEl ? gEl.value : "Maize & Cereal Growers",
            time: "Just now",
            text: qEl.value.trim(),
            votes: 1,
            voted: true,
          });
          moduleState.showAskForm = false;
          hooks.rerenderCurrent();
        }
        return;
      }

      if (event.target.id === "assistant-chat-form") {
        event.preventDefault();
        const inputEl = document.getElementById("assistant-input");
        if (inputEl && inputEl.value.trim()) {
          const raw = inputEl.value.trim();
          const lower = raw.toLowerCase();
          moduleState.chatMessages.push({ role: "user", text: raw });

          if (lower.includes("spray") || lower.includes("rain") || lower.includes("weather")) {
            moduleState.chatMessages.push({ role: "assistant", suggestId: "spray" });
          } else if (lower.includes("maize") || lower.includes("sell") || lower.includes("price") || lower.includes("market")) {
            moduleState.chatMessages.push({ role: "assistant", suggestId: "maize" });
          } else if (lower.includes("scheme") || lower.includes("qualify") || lower.includes("subsidy")) {
            moduleState.chatMessages.push({ role: "assistant", suggestId: "schemes" });
          } else {
            moduleState.chatMessages.push({ role: "assistant", customReplyFor: raw });
          }

          hooks.rerenderCurrent();
        }
      }
    });
  }

  window.FarmFlowModules = {
    state: moduleState,
    getI18n: t,
    tr: tr,
    glossary: GLOSSARY,
    renderSection,
    applyMenuTranslations,
    bindEvents,
    toggleActivityForm: function () {
      moduleState.showActivityForm = !moduleState.showActivityForm;
    },
    setLang: function (lang) {
      if (I18N[lang]) {
        moduleState.lang = lang;
      }
    },
    setCurrentUserName: function (name) {
      moduleState.currentUserName = name || "Amara";
    },
  };
})();
