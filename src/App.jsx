
import { useState, useEffect } from "react";
import {
  Activity, Brain, HeartPulse, Search, Menu, X, ChevronRight,
  ArrowLeft, Upload, ShieldCheck, BookOpen, Stethoscope, Clock,
  AlertTriangle, CheckCircle, Users, Languages
} from "lucide-react";
import "./App.css";

const topics = [
  { id: "stroke", title: "Stroke", hiTitle: "स्ट्रोक", category: "Brain Health", hiCategory: "मस्तिष्क स्वास्थ्य", icon: Brain, color: "blue" },
  { id: "ischemic", title: "Ischemic Stroke", hiTitle: "इस्कीमिक स्ट्रोक", category: "Stroke Types", hiCategory: "स्ट्रोक के प्रकार", icon: Activity, color: "teal" },
  { id: "hemorrhagic", title: "Hemorrhagic Stroke", hiTitle: "हेमरेजिक स्ट्रोक", category: "Stroke Types", hiCategory: "स्ट्रोक के प्रकार", icon: HeartPulse, color: "purple" },
  { id: "tia", title: "Transient Ischemic Attack", hiTitle: "ट्रांजिएंट इस्कीमिक अटैक", category: "Brain Health", hiCategory: "मस्तिष्क स्वास्थ्य", icon: Clock, color: "orange" },
  { id: "brain", title: "Brain Health", hiTitle: "मस्तिष्क का स्वास्थ्य", category: "Wellness", hiCategory: "स्वास्थ्य", icon: Brain, color: "blue" },
  { id: "pressure", title: "Blood Pressure", hiTitle: "ब्लड प्रेशर", category: "Heart Health", hiCategory: "हृदय स्वास्थ्य", icon: HeartPulse, color: "teal" }
];

const topicDetails = {
  stroke: {
    title: "Stroke",
    hiTitle: "स्ट्रोक",
    overview: "A stroke occurs when blood flow to part of the brain is interrupted or when a blood vessel in the brain bleeds. It is a medical emergency.",
    hiOverview: "स्ट्रोक तब होता है जब मस्तिष्क के किसी हिस्से में रक्त का प्रवाह रुक जाता है या मस्तिष्क की रक्त वाहिका से रक्तस्राव होता है। यह एक मेडिकल इमरजेंसी है।",
    types: ["Ischemic Stroke – caused by a blocked blood vessel.", "Hemorrhagic Stroke – caused by bleeding in or around the brain.", "Transient Ischemic Attack – temporary stroke-like symptoms."],
    hiTypes: ["इस्कीमिक स्ट्रोक – रक्त वाहिका में रुकावट के कारण।", "हेमरेजिक स्ट्रोक – मस्तिष्क में रक्तस्राव के कारण।", "TIA – कुछ समय के लिए स्ट्रोक जैसे लक्षण।"],
    causes: ["High blood pressure", "Blood clots", "Certain heart conditions", "Smoking", "Some blood vessel disorders"],
    hiCauses: ["हाई ब्लड प्रेशर", "खून के थक्के", "दिल की कुछ बीमारियाँ", "धूम्रपान", "रक्त वाहिकाओं की समस्याएँ"],
    symptoms: ["Sudden face drooping", "Weakness in one arm or leg", "Difficulty speaking", "Sudden vision problems", "Sudden loss of balance"],
    hiSymptoms: ["चेहरे का अचानक एक तरफ झुकना", "एक हाथ या पैर में कमजोरी", "बोलने में अचानक परेशानी", "अचानक दिखाई देने में समस्या", "अचानक संतुलन बिगड़ना"],
    evaluation: ["Medical history and physical examination", "Brain imaging such as CT or MRI", "Blood tests", "Heart and blood vessel tests when needed"],
    hiEvaluation: ["मेडिकल हिस्ट्री और शारीरिक जाँच", "CT या MRI जैसी ब्रेन इमेजिंग", "ब्लड टेस्ट", "ज़रूरत के अनुसार दिल की जाँच"],
    treatment: ["Treatment depends on the type of stroke.", "Hospital care and specialist evaluation may be needed.", "Rehabilitation can support recovery."],
    hiTreatment: ["इलाज स्ट्रोक के प्रकार पर निर्भर करता है।", "अस्पताल में इलाज और विशेषज्ञ की जाँच की आवश्यकता हो सकती है।", "रिहैबिलिटेशन रिकवरी में मदद कर सकता है।"],
    recovery: ["Recovery is different for every person.", "Physical, speech or occupational therapy may help.", "Regular follow-up care is important."],
    hiRecovery: ["हर व्यक्ति की रिकवरी अलग होती है।", "फिजिकल, स्पीच या ऑक्यूपेशनल थेरेपी मदद कर सकती है।", "नियमित मेडिकल फॉलो-अप ज़रूरी है।"]
  },
  ischemic: {
    title: "Ischemic Stroke",
    hiTitle: "इस्कीमिक स्ट्रोक",
    overview: "An ischemic stroke happens when a blood vessel supplying the brain becomes blocked, reducing blood flow and oxygen supply.",
    hiOverview: "इस्कीमिक स्ट्रोक तब होता है जब मस्तिष्क को रक्त पहुँचाने वाली रक्त वाहिका में रुकावट आ जाती है।",
    types: ["Thrombotic stroke – a clot forms in an artery.", "Embolic stroke – a clot travels from another part of the body."],
    hiTypes: ["थ्रोम्बोटिक स्ट्रोक – धमनी में थक्का बनता है।", "एम्बोलिक स्ट्रोक – शरीर के किसी अन्य हिस्से से थक्का मस्तिष्क तक पहुँचता है।"],
    causes: ["Blood clots", "Atherosclerosis", "Certain heart rhythm conditions", "High blood pressure"],
    hiCauses: ["खून के थक्के", "धमनियों में प्लाक जमा होना", "दिल की धड़कन से जुड़ी समस्याएँ", "हाई ब्लड प्रेशर"],
    symptoms: ["Sudden weakness", "Speech difficulty", "Vision changes", "Balance problems"],
    hiSymptoms: ["अचानक कमजोरी", "बोलने में परेशानी", "दृष्टि में बदलाव", "संतुलन बिगड़ना"],
    evaluation: ["Urgent medical assessment", "CT or MRI imaging", "Blood tests and heart evaluation"],
    hiEvaluation: ["तुरंत मेडिकल जाँच", "CT या MRI इमेजिंग", "ब्लड टेस्ट और दिल की जाँच"],
    treatment: ["Treatment is time-sensitive.", "Hospital treatment may be required.", "Rehabilitation may be recommended."],
    hiTreatment: ["इलाज समय पर मिलना बहुत ज़रूरी है।", "अस्पताल में इलाज की आवश्यकता हो सकती है।", "रिहैबिलिटेशन की सलाह दी जा सकती है।"],
    recovery: ["Recovery varies from person to person.", "Rehabilitation and follow-up care can help."],
    hiRecovery: ["रिकवरी हर व्यक्ति में अलग होती है।", "रिहैबिलिटेशन और नियमित जाँच मदद कर सकते हैं।"]
  },
  hemorrhagic: {
    title: "Hemorrhagic Stroke",
    hiTitle: "हेमरेजिक स्ट्रोक",
    overview: "A hemorrhagic stroke occurs when a blood vessel in or around the brain ruptures and causes bleeding.",
    hiOverview: "हेमरेजिक स्ट्रोक तब होता है जब मस्तिष्क के अंदर या आसपास कोई रक्त वाहिका फट जाती है और रक्तस्राव होता है।",
    types: ["Intracerebral hemorrhage – bleeding inside brain tissue.", "Subarachnoid hemorrhage – bleeding around the brain."],
    hiTypes: ["इंट्रासेरेब्रल हेमरेज – मस्तिष्क के अंदर रक्तस्राव।", "सब-अरैक्नॉइड हेमरेज – मस्तिष्क के आसपास रक्तस्राव।"],
    causes: ["Long-term uncontrolled high blood pressure", "Blood vessel abnormalities", "Certain medical conditions"],
    hiCauses: ["लंबे समय तक अनियंत्रित हाई ब्लड प्रेशर", "रक्त वाहिकाओं की असामान्यताएँ", "कुछ मेडिकल स्थितियाँ"],
    symptoms: ["Sudden severe headache", "Weakness", "Speech difficulty", "Vision or balance problems"],
    hiSymptoms: ["अचानक तेज सिरदर्द", "कमजोरी", "बोलने में परेशानी", "दृष्टि या संतुलन में समस्या"],
    evaluation: ["Emergency medical assessment", "Brain imaging", "Additional tests"],
    hiEvaluation: ["इमरजेंसी मेडिकल जाँच", "ब्रेन इमेजिंग", "अन्य आवश्यक जाँच"],
    treatment: ["Hospital treatment is required.", "Doctors manage bleeding and pressure.", "Some cases may require specialist procedures."],
    hiTreatment: ["अस्पताल में इलाज ज़रूरी होता है।", "डॉक्टर रक्तस्राव और दबाव को नियंत्रित करते हैं।", "कुछ मामलों में विशेषज्ञ प्रक्रिया की आवश्यकता हो सकती है।"],
    recovery: ["Recovery depends on the extent of bleeding.", "Follow-up care and rehabilitation may help."],
    hiRecovery: ["रिकवरी रक्तस्राव की गंभीरता पर निर्भर करती है।", "फॉलो-अप और रिहैबिलिटेशन मदद कर सकते हैं।"]
  },
  tia: {
    title: "Transient Ischemic Attack (TIA)",
    hiTitle: "ट्रांजिएंट इस्कीमिक अटैक (TIA)",
    overview: "A TIA causes temporary stroke-like symptoms when blood flow to part of the brain is briefly interrupted. It needs urgent medical evaluation.",
    hiOverview: "TIA में मस्तिष्क के किसी हिस्से में रक्त का प्रवाह थोड़े समय के लिए रुक जाता है। तुरंत मेडिकल जाँच ज़रूरी है।",
    types: ["Temporary interruption of blood flow to the brain."],
    hiTypes: ["मस्तिष्क में रक्त के प्रवाह का कुछ समय के लिए रुकना।"],
    causes: ["Temporary blood vessel blockage", "Blood clots", "Certain heart conditions"],
    hiCauses: ["रक्त वाहिका में अस्थायी रुकावट", "खून के थक्के", "दिल से जुड़ी कुछ समस्याएँ"],
    symptoms: ["Temporary weakness", "Speech difficulty", "Vision problems", "Dizziness"],
    hiSymptoms: ["कुछ समय के लिए कमजोरी", "बोलने में परेशानी", "दृष्टि में समस्या", "चक्कर आना"],
    evaluation: ["Urgent medical evaluation", "Brain and blood vessel imaging", "Heart checks"],
    hiEvaluation: ["तुरंत मेडिकल जाँच", "मस्तिष्क और रक्त वाहिकाओं की इमेजिंग", "दिल की जाँच"],
    treatment: ["Treatment aims to reduce future stroke risk.", "Doctors may recommend medicines or procedures."],
    hiTreatment: ["इलाज का उद्देश्य भविष्य में स्ट्रोक के जोखिम को कम करना है।", "डॉक्टर दवाइयों या प्रक्रिया की सलाह दे सकते हैं।"],
    recovery: ["Symptoms may disappear, but medical follow-up is essential."],
    hiRecovery: ["लक्षण खत्म हो सकते हैं, लेकिन मेडिकल फॉलो-अप ज़रूरी है।"]
  },
  brain: {
    title: "Brain Health",
    hiTitle: "मस्तिष्क का स्वास्थ्य",
    overview: "Brain health includes memory, learning, attention, movement and emotional wellbeing.",
    hiOverview: "मस्तिष्क का स्वास्थ्य याददाश्त, सीखने, ध्यान, गतिविधियों और भावनात्मक स्वास्थ्य से जुड़ा है।",
    types: ["Cognitive health", "Vascular health", "Emotional wellbeing"],
    hiTypes: ["सोचने और याद रखने की क्षमता", "रक्त वाहिकाओं का स्वास्थ्य", "भावनात्मक स्वास्थ्य"],
    causes: ["Age and genetics", "Sleep habits", "Nutrition", "Physical activity"],
    hiCauses: ["उम्र और आनुवंशिक कारण", "नींद की आदतें", "पोषण", "शारीरिक गतिविधि"],
    symptoms: ["Changes in memory", "Difficulty concentrating"],
    hiSymptoms: ["याददाश्त में बदलाव", "ध्यान लगाने में परेशानी"],
    evaluation: ["A healthcare professional can assess persistent concerns.", "Evaluation depends on symptoms."],
    hiEvaluation: ["लगातार परेशानी होने पर स्वास्थ्य विशेषज्ञ जाँच कर सकते हैं।", "जाँच लक्षणों पर निर्भर करती है।"],
    treatment: ["Adequate sleep", "Balanced nutrition", "Regular physical activity"],
    hiTreatment: ["पर्याप्त नींद", "संतुलित भोजन", "नियमित शारीरिक गतिविधि"],
    recovery: ["Healthy routines support long-term wellbeing."],
    hiRecovery: ["स्वस्थ दिनचर्या लंबे समय तक स्वास्थ्य बनाए रखने में मदद करती है।"]
  },
  pressure: {
    title: "Blood Pressure",
    hiTitle: "ब्लड प्रेशर",
    overview: "Blood pressure is the force of blood pushing against artery walls. Persistently high blood pressure is an important risk factor for stroke and heart disease.",
    hiOverview: "ब्लड प्रेशर वह दबाव है जिससे रक्त धमनियों की दीवारों पर पड़ता है। लगातार हाई ब्लड प्रेशर स्ट्रोक और हृदय रोग का जोखिम बढ़ाता है।",
    types: ["Systolic pressure – pressure when the heart beats.", "Diastolic pressure – pressure when the heart rests between beats."],
    hiTypes: ["सिस्टोलिक प्रेशर – जब दिल धड़कता है तब का दबाव।", "डायस्टोलिक प्रेशर – जब दिल आराम करता है तब का दबाव।"],
    causes: ["Family history", "Age", "Some medical conditions", "Lifestyle factors"],
    hiCauses: ["पारिवारिक इतिहास", "उम्र", "कुछ मेडिकल स्थितियाँ", "जीवनशैली से जुड़े कारण"],
    symptoms: ["High blood pressure often has no noticeable symptoms.", "A blood pressure measurement is needed."],
    hiSymptoms: ["हाई ब्लड प्रेशर में अक्सर कोई स्पष्ट लक्षण नहीं होते।", "इसे जानने के लिए ब्लड प्रेशर मापना ज़रूरी है।"],
    evaluation: ["Blood pressure measurement", "Repeated readings", "Additional tests if recommended"],
    hiEvaluation: ["ब्लड प्रेशर मापना", "बार-बार रीडिंग लेना", "ज़रूरत पड़ने पर अन्य जाँच"],
    treatment: ["Lifestyle changes may be recommended.", "Some people need prescribed medicines.", "Regular monitoring is important."],
    hiTreatment: ["जीवनशैली में बदलाव की सलाह दी जा सकती है।", "कुछ लोगों को डॉक्टर द्वारा दी गई दवाइयों की ज़रूरत होती है।", "नियमित निगरानी ज़रूरी है।"],
    recovery: ["Follow the healthcare professional's plan.", "Monitor blood pressure regularly."],
    hiRecovery: ["स्वास्थ्य विशेषज्ञ की सलाह का पालन करें।", "ब्लड प्रेशर की नियमित निगरानी करें।"]
  }
};

const articles = [
  {
    id: "fast",
    title: "Recognising Stroke Warning Signs",
    hiTitle: "स्ट्रोक के चेतावनी संकेत पहचानें",
    category: "Stroke Awareness",
    hiCategory: "स्ट्रोक जागरूकता",
    read: "4 min read",
    hiRead: "4 मिनट",
    description: "Learn the common warning signs of stroke and why fast medical attention matters.",
    hiDescription: "स्ट्रोक के आम चेतावनी संकेतों और तुरंत मेडिकल सहायता के महत्व को समझें।",
    icon: AlertTriangle,
    paragraphs: [
      "Stroke is a medical emergency. Recognising warning signs early can help someone get medical attention quickly.",
      "Remember FAST: Face drooping, Arm weakness, Speech difficulty and Time to contact emergency services.",
      "Other possible symptoms include sudden vision changes, dizziness, loss of balance or a sudden severe headache.",
      "If stroke is suspected, contact emergency services immediately."
    ],
    hiParagraphs: [
      "स्ट्रोक एक मेडिकल इमरजेंसी है। इसके संकेतों को जल्दी पहचानने से समय पर मेडिकल सहायता मिल सकती है।",
      "FAST याद रखें: Face यानी चेहरे का झुकना, Arm यानी हाथ में कमजोरी, Speech यानी बोलने में परेशानी और Time यानी तुरंत इमरजेंसी सेवा को कॉल करना।",
      "अन्य संकेतों में अचानक दृष्टि में बदलाव, चक्कर या संतुलन बिगड़ना शामिल हो सकते हैं।",
      "स्ट्रोक का शक होने पर तुरंत इमरजेंसी सेवा से संपर्क करें।"
    ]
  },
  {
    id: "recovery",
    title: "Understanding Stroke Recovery",
    hiTitle: "स्ट्रोक के बाद रिकवरी को समझें",
    category: "Recovery",
    hiCategory: "रिकवरी",
    read: "6 min read",
    hiRead: "6 मिनट",
    description: "An introduction to rehabilitation and support after a stroke.",
    hiDescription: "स्ट्रोक के बाद रिहैबिलिटेशन और सहायता के बारे में जानें।",
    icon: Activity,
    paragraphs: [
      "Stroke recovery is different for every person.",
      "Rehabilitation may include physical therapy, speech therapy and occupational therapy.",
      "Family support, follow-up appointments and professional guidance can be helpful.",
      "A healthcare team can guide each person's individual plan."
    ],
    hiParagraphs: [
      "स्ट्रोक के बाद हर व्यक्ति की रिकवरी अलग होती है।",
      "रिहैबिलिटेशन में फिजिकल थेरेपी, स्पीच थेरेपी और ऑक्यूपेशनल थेरेपी शामिल हो सकती हैं।",
      "परिवार का सहयोग और नियमित जाँच मददगार हो सकती है।",
      "मेडिकल टीम व्यक्ति के अनुसार योजना बना सकती है।"
    ]
  },
  {
    id: "brain-health",
    title: "Protecting Your Brain Health",
    hiTitle: "अपने मस्तिष्क के स्वास्थ्य की देखभाल",
    category: "Prevention",
    hiCategory: "बचाव",
    read: "5 min read",
    hiRead: "5 मिनट",
    description: "Explore everyday habits that support brain and cardiovascular health.",
    hiDescription: "मस्तिष्क और हृदय के स्वास्थ्य के लिए अच्छी आदतें जानें।",
    icon: Brain,
    paragraphs: [
      "Brain health is connected to sleep, nutrition, physical activity and overall health.",
      "Regular physical activity and balanced meals can support general wellbeing.",
      "Managing blood pressure with professional guidance is important.",
      "Speak with a healthcare professional about persistent or sudden health changes."
    ],
    hiParagraphs: [
      "मस्तिष्क का स्वास्थ्य नींद, पोषण, शारीरिक गतिविधि और पूरे शरीर के स्वास्थ्य से जुड़ा है।",
      "नियमित शारीरिक गतिविधि और संतुलित भोजन सामान्य स्वास्थ्य के लिए अच्छे हैं।",
      "विशेषज्ञ की सलाह से ब्लड प्रेशर को नियंत्रित रखना महत्वपूर्ण है।",
      "स्वास्थ्य में अचानक बदलाव होने पर स्वास्थ्य विशेषज्ञ से बात करें।"
    ]
  }
];

const text = {
  en: {
    home: "Home", encyclopedia: "Health Encyclopedia", articles: "Articles",
    about: "About", heroTag: "YOUR GUIDE TO BRAIN HEALTH",
    heroTitle: "Understand Your Health.", heroSecond: "Protect Your Future.",
    heroDesc: "Explore reliable educational information about stroke, brain health, warning signs, prevention and recovery — all in one place.",
    explore: "Explore Health Topics", learn: "Learn About Us",
    emergency: "Know the signs. Act FAST.",
    emergencyDesc: "Sudden face drooping, arm weakness or speech difficulty may be signs of stroke. Contact emergency services immediately.",
    sectionTag: "HEALTH ENCYCLOPEDIA", sectionTitle: "Explore Health Topics",
    sectionDesc: "Clear, organised information to help you understand important health topics.",
    search: "Search health topics...", read: "Read topic",
    featuredTag: "LEARN AND DISCOVER", featuredTitle: "Featured Health Articles",
    featuredDesc: "Explore short educational guides on brain and stroke health.",
    readArticle: "Read article", scanTitle: "MRI Image Preview",
    scanDesc: "This educational demo lets you preview a JPG or PNG image in your browser. It does not analyse medical scans, detect stroke, or provide a diagnosis.",
    choose: "Choose Image", upload: "Upload an Image",
    uploadDesc: "Choose a JPG or PNG image for a local preview.",
    aboutTitle: "Making Health Knowledge Easier to Understand",
    aboutDesc: "StrokeSense 360 is an educational project. It is not a medical service and does not replace professional medical advice, diagnosis or treatment.",
    overview: "Overview", types: "Types and Categories",
    causes: "Causes and Risk Factors", symptoms: "Signs and Symptoms",
    evaluation: "Evaluation and Diagnosis", treatment: "Treatment Overview",
    recovery: "Recovery and Support", faq: "Important Information",
    emergencyTitle: "Medical Emergency?",
    emergencyInfo: "If you suspect a stroke, contact your local emergency service immediately.",
    back: "Back to Home", further: "Further Reading",
    warning: "Important: Sudden stroke-like symptoms require immediate emergency medical attention. Do not wait to see whether they disappear.",
    footer: "Learn. Understand. Stay Aware.",
    noResults: "No topics found. Try another search."
  },
  hi: {
    home: "होम", encyclopedia: "स्वास्थ्य ज्ञानकोश", articles: "लेख",
    about: "हमारे बारे में", heroTag: "मस्तिष्क स्वास्थ्य की जानकारी",
    heroTitle: "अपने स्वास्थ्य को समझें।", heroSecond: "अपने भविष्य की रक्षा करें।",
    heroDesc: "स्ट्रोक, मस्तिष्क स्वास्थ्य, चेतावनी संकेत, बचाव और रिकवरी के बारे में आसान जानकारी पाएँ।",
    explore: "स्वास्थ्य विषय देखें", learn: "हमारे बारे में जानें",
    emergency: "संकेत पहचानें। तुरंत कदम उठाएँ।",
    emergencyDesc: "चेहरे का झुकना, हाथ में कमजोरी या बोलने में परेशानी स्ट्रोक के संकेत हो सकते हैं। तुरंत इमरजेंसी सेवा से संपर्क करें।",
    sectionTag: "स्वास्थ्य ज्ञानकोश", sectionTitle: "स्वास्थ्य विषय जानें",
    sectionDesc: "महत्वपूर्ण स्वास्थ्य विषयों की आसान और व्यवस्थित जानकारी।",
    search: "स्वास्थ्य विषय खोजें...", read: "विषय पढ़ें",
    featuredTag: "सीखें और जानें", featuredTitle: "विशेष स्वास्थ्य लेख",
    featuredDesc: "मस्तिष्क और स्ट्रोक स्वास्थ्य पर उपयोगी लेख पढ़ें।",
    readArticle: "लेख पढ़ें", scanTitle: "MRI इमेज प्रीव्यू",
    scanDesc: "इस शैक्षिक डेमो में आप JPG या PNG इमेज का प्रीव्यू देख सकते हैं। यह स्कैन का विश्लेषण या बीमारी की पहचान नहीं करता।",
    choose: "इमेज चुनें", upload: "इमेज अपलोड करें",
    uploadDesc: "प्रीव्यू के लिए JPG या PNG इमेज चुनें।",
    aboutTitle: "स्वास्थ्य की जानकारी को आसान बनाना",
    aboutDesc: "StrokeSense 360 एक शैक्षिक प्रोजेक्ट है। यह मेडिकल सेवा नहीं है और डॉक्टर की सलाह, जाँच या इलाज का विकल्प नहीं है।",
    overview: "परिचय", types: "प्रकार और श्रेणियाँ",
    causes: "कारण और जोखिम कारक", symptoms: "लक्षण और संकेत",
    evaluation: "जाँच और निदान", treatment: "इलाज की जानकारी",
    recovery: "रिकवरी और सहायता", faq: "महत्वपूर्ण जानकारी",
    emergencyTitle: "मेडिकल इमरजेंसी?",
    emergencyInfo: "स्ट्रोक का शक होने पर तुरंत स्थानीय इमरजेंसी सेवा से संपर्क करें।",
    back: "होम पर वापस जाएँ", further: "आगे पढ़ें",
    warning: "ज़रूरी: स्ट्रोक जैसे अचानक लक्षणों में तुरंत इमरजेंसी मेडिकल सहायता लें।",
    footer: "सीखें। समझें। जागरूक रहें।",
    noResults: "कोई विषय नहीं मिला। कुछ और खोजें।"
  }
};

function App() {
  const [language, setLanguage] = useState("en");
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);

  const t = text[language];
  const isHindi = language === "hi";

  const filteredTopics = topics.filter((topic) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    const searchable = [
      topic.title, topic.hiTitle, topic.category, topic.hiCategory
    ].join(" ").toLowerCase();
    return searchable.includes(query);
  });

  const goHome = () => {
    setSelectedTopic(null);
    setSelectedArticle(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openTopic = (id) => {
    setSelectedTopic(id);
    setSelectedArticle(null);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const openArticle = (id) => {
    setSelectedArticle(id);
    setSelectedTopic(null);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const navigateHomeSection = (section) => {
    setSelectedTopic(null);
    setSelectedArticle(null);
    setMobileMenuOpen(false);

    setTimeout(() => {
      if (section === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
      }
    }, 0);
  };

  const handleUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      alert("Please select a JPG or PNG image.");
      event.target.value = "";
      return;
    }

    if (uploadedImage) URL.revokeObjectURL(uploadedImage);
    setUploadedImage(URL.createObjectURL(file));
  };

  useEffect(() => {
    return () => {
      if (uploadedImage) URL.revokeObjectURL(uploadedImage);
    };
  }, [uploadedImage]);

  const currentTopic = selectedTopic ? topicDetails[selectedTopic] : null;
  const currentArticle = articles.find((article) => article.id === selectedArticle);

  if (currentArticle) {
    const paragraphs = isHindi ? currentArticle.hiParagraphs : currentArticle.paragraphs;

    return (
      <div className="app detail-page">
        <Header
          t={t}
          goHome={goHome}
          navigateHomeSection={navigateHomeSection}
          language={language}
          setLanguage={setLanguage}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />
        <main className="detail-main">
          <button className="back-button" onClick={goHome}>
            <ArrowLeft size={17} /> {t.back}
          </button>

          <section className="detail-hero article-detail-hero">
            <span className="eyebrow">{isHindi ? currentArticle.hiCategory : currentArticle.category}</span>
            <h1>{isHindi ? currentArticle.hiTitle : currentArticle.title}</h1>
            <p>{isHindi ? currentArticle.hiDescription : currentArticle.description}</p>
            <span className="read-time">
              <Clock size={14} /> {isHindi ? currentArticle.hiRead : currentArticle.read}
            </span>
          </section>

          <article className="article-detail-content">
            <h2>{t.overview}</h2>
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            <div className="important-note">
              <AlertTriangle size={22} />
              <p>{t.warning}</p>
            </div>
            <button className="return-home-button" onClick={goHome}>
              <ArrowLeft size={17} /> {t.back}
            </button>
          </article>
        </main>
        <Footer t={t} />
      </div>
    );
  }

  if (currentTopic) {
    const title = isHindi ? currentTopic.hiTitle : currentTopic.title;

    const sections = [
      [t.overview, isHindi ? currentTopic.hiOverview : currentTopic.overview],
      [t.types, isHindi ? currentTopic.hiTypes : currentTopic.types],
      [t.causes, isHindi ? currentTopic.hiCauses : currentTopic.causes],
      [t.symptoms, isHindi ? currentTopic.hiSymptoms : currentTopic.symptoms],
      [t.evaluation, isHindi ? currentTopic.hiEvaluation : currentTopic.evaluation],
      [t.treatment, isHindi ? currentTopic.hiTreatment : currentTopic.treatment],
      [t.recovery, isHindi ? currentTopic.hiRecovery : currentTopic.recovery]
    ];

    return (
      <div className="app detail-page">
        <Header
          t={t}
          goHome={goHome}
          navigateHomeSection={navigateHomeSection}
          language={language}
          setLanguage={setLanguage}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />
        <main className="detail-main">
          <button className="back-button" onClick={goHome}>
            <ArrowLeft size={17} /> {t.back}
          </button>

          <section className="detail-hero">
            <span className="eyebrow">{t.sectionTag}</span>
            <h1>{title}</h1>
          </section>

          <div className="detail-layout">
            <article className="detail-content">
              {sections.map(([heading, content]) => (
                <section className="detail-section" key={heading}>
                  <h2>{heading}</h2>
                  {Array.isArray(content) ? (
                    <ul className="detail-list">
                      {content.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                  ) : (
                    <p>{content}</p>
                  )}

                  {heading === t.symptoms && (
                    <div className="important-note">
                      <AlertTriangle size={22} />
                      <p>{t.warning}</p>
                    </div>
                  )}
                </section>
              ))}

              <section className="references-section">
                <h2>{t.further}</h2>
                <ul className="detail-list">
                  <li>
                    <a href="https://www.who.int/health-topics/cardiovascular-diseases" target="_blank" rel="noreferrer">
                      World Health Organization
                    </a>
                  </li>
                  <li>
                    <a href="https://www.cdc.gov/stroke/" target="_blank" rel="noreferrer">
                      CDC – Stroke Information
                    </a>
                  </li>
                  <li>
                    <a href="https://www.ninds.nih.gov/health-information/disorders/stroke" target="_blank" rel="noreferrer">
                      National Institute of Neurological Disorders and Stroke
                    </a>
                  </li>
                </ul>
              </section>
            </article>

            <aside className="detail-sidebar">
              <div className="sidebar-warning">
                <AlertTriangle size={23} />
                <h3>{t.emergencyTitle}</h3>
                <p>{t.emergencyInfo}</p>
              </div>
            </aside>
          </div>

          <button className="return-home-button" onClick={goHome}>
            <ArrowLeft size={17} /> {t.back}
          </button>
        </main>
        <Footer t={t} />
      </div>
    );
  }

  return (
    <div className="app">
      <Header
        t={t}
        goHome={goHome}
        navigateHomeSection={navigateHomeSection}
        language={language}
        setLanguage={setLanguage}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">
              <Activity size={15} /> {t.heroTag}
            </span>
            <h1>{t.heroTitle}<span>{t.heroSecond}</span></h1>
            <p>{t.heroDesc}</p>
            <div className="hero-actions">
              <a className="primary-button" href="#encyclopedia">
                {t.explore} <ChevronRight size={18} />
              </a>
              <a className="secondary-button" href="#about">{t.learn}</a>
            </div>
            <div className="hero-trust">
              <span><ShieldCheck size={17} /> Educational information</span>
              <span><BookOpen size={17} /> Easy-to-understand guides</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-circle">
              <div className="brain-illustration">
                <Brain size={150} strokeWidth={1.1} />
              </div>
              <div className="floating-card floating-card-one">
                <HeartPulse size={22} />
                <span><strong>Brain Health</strong><small>Knowledge matters</small></span>
              </div>
              <div className="floating-card floating-card-two">
                <ShieldCheck size={22} />
                <span><strong>Stay Informed</strong><small>Learn the warning signs</small></span>
              </div>
            </div>
          </div>
        </section>

        <section className="emergency-strip">
          <div className="emergency-icon"><AlertTriangle size={24} /></div>
          <div>
            <strong>{t.emergency}</strong>
            <p>{t.emergencyDesc}</p>
          </div>
        </section>

        <section className="stats-section">
          <div className="stat-item">
            <Brain size={27} />
            <div><strong>Brain</strong><span>Health Education</span></div>
          </div>
          <div className="stat-item">
            <BookOpen size={27} />
            <div><strong>Simple</strong><span>Learning Resources</span></div>
          </div>
          <div className="stat-item">
            <ShieldCheck size={27} />
            <div><strong>Awareness</strong><span>Prevention Information</span></div>
          </div>
          <div className="stat-item">
            <Users size={27} />
            <div><strong>Everyone</strong><span>Learning Together</span></div>
          </div>
        </section>

        <section className="encyclopedia-section" id="encyclopedia">
          <div className="section-heading">
            <span className="eyebrow">{t.sectionTag}</span>
            <h2>{t.sectionTitle}</h2>
            <p>{t.sectionDesc}</p>
          </div>

          <div className="search-box">
            <Search size={20} />
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={t.search}
              aria-label={t.search}
            />
          </div>

          <div className="topic-grid">
            {filteredTopics.map((topic) => {
              const Icon = topic.icon;
              const detail = topicDetails[topic.id];

              return (
                <button
                  className="topic-card"
                  key={topic.id}
                  onClick={() => openTopic(topic.id)}
                >
                  <span className={`topic-icon ${topic.color}`}>
                    <Icon size={27} />
                  </span>
                  <span className="topic-category">
                    {isHindi ? topic.hiCategory : topic.category}
                  </span>
                  <strong>{isHindi ? detail.hiTitle : topic.title}</strong>
                  <span className="topic-description">
                    {isHindi ? detail.hiOverview : detail.overview}
                  </span>
                  <span className="topic-link">
                    {t.read} <ChevronRight size={17} />
                  </span>
                </button>
              );
            })}
          </div>

          {filteredTopics.length === 0 && (
            <p className="no-results">{t.noResults}</p>
          )}
        </section>

        <section className="articles-section" id="articles">
          <div className="section-heading">
            <span className="eyebrow">{t.featuredTag}</span>
            <h2>{t.featuredTitle}</h2>
            <p>{t.featuredDesc}</p>
          </div>

          <div className="article-grid">
            {articles.map((article) => {
              const Icon = article.icon;

              return (
                <button
                  className="article-card article-clickable"
                  key={article.id}
                  onClick={() => openArticle(article.id)}
                >
                  <div className={`article-art art-${article.id}`}>
                    <Icon size={48} />
                  </div>
                  <div className="article-content">
                    <span className="article-category">
                      {isHindi ? article.hiCategory : article.category}
                    </span>
                    <h3>{isHindi ? article.hiTitle : article.title}</h3>
                    <p>{isHindi ? article.hiDescription : article.description}</p>
                    <span className="read-time">
                      <Clock size={14} /> {isHindi ? article.hiRead : article.read}
                    </span>
                    <span className="topic-link">
                      {t.readArticle} <ChevronRight size={17} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section className="scan-section" id="scan">
          <div className="scan-copy">
            <span className="eyebrow">PROJECT DEMONSTRATION</span>
            <h2>{t.scanTitle}</h2>
            <p>{t.scanDesc}</p>
            <ul>
              <li><CheckCircle size={17} /> JPG and PNG image preview</li>
              <li><CheckCircle size={17} /> Frontend demonstration</li>
              <li><CheckCircle size={17} /> No medical interpretation</li>
            </ul>
          </div>

          <div className="upload-card">
            <div className="upload-icon"><Upload size={32} /></div>
            <h3>{t.upload}</h3>
            <p>{t.uploadDesc}</p>

            <label className="upload-button">
              {t.choose}
              <input
                type="file"
                accept="image/png,image/jpeg"
                onChange={handleUpload}
                hidden
              />
            </label>

            {uploadedImage && (
              <div className="preview-area">
                <img src={uploadedImage} alt="Uploaded image preview" />
                <p>Preview only — not a medical analysis.</p>
              </div>
            )}

            <small>Do not upload identifiable patient or private medical images.</small>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-icon"><Stethoscope size={38} /></div>
          <div>
            <span className="eyebrow">{t.about}</span>
            <h2>{t.aboutTitle}</h2>
            <p>{t.aboutDesc}</p>
          </div>
        </section>
      </main>

      <Footer t={t} />
    </div>
  );
}

function Header({
  t,
  goHome,
  navigateHomeSection,
  language,
  setLanguage,
  mobileMenuOpen,
  setMobileMenuOpen
}) {
  const handleNavigation = (section) => {
    navigateHomeSection(section);
  };

  return (
    <header className="navbar">
      <div className="nav-container">
        <button className="brand" onClick={goHome}>
          <span className="brand-icon"><Brain size={25} /></span>
          <span><strong>StrokeSense</strong><small>360</small></span>
        </button>

        <nav className={mobileMenuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={(event) => { event.preventDefault(); handleNavigation("home"); }}>
            {t.home}
          </a>
          <a href="#encyclopedia" onClick={(event) => { event.preventDefault(); handleNavigation("encyclopedia"); }}>
            {t.encyclopedia}
          </a>
          <a href="#articles" onClick={(event) => { event.preventDefault(); handleNavigation("articles"); }}>
            {t.articles}
          </a>
          <a href="#about" onClick={(event) => { event.preventDefault(); handleNavigation("about"); }}>
            {t.about}
          </a>
        </nav>

        <div className="nav-actions">
          <button
            className="language-toggle"
            onClick={() => setLanguage(language === "en" ? "hi" : "en")}
            type="button"
          >
            <Languages size={16} />
            {language === "en" ? "हिन्दी" : "English"}
          </button>

          <button
            className="mobile-menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            type="button"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <Brain size={24} />
        <strong>StrokeSense 360</strong>
      </div>
      <p>{t.footer}</p>
      <small>
        © 2026 StrokeSense 360. Educational project. Not a substitute for professional medical advice.
      </small>
    </footer>
  );
}

export default App;
