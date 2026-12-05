
import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

const LanguageContext = createContext(null);

// =====================================
// ENGLISH & GUJARATI TRANSLATIONS
// =====================================

const translations = {
    English: {
        // NAVBAR
        home: "Home",
        about: "About",
        dailyRecord: "Daily Record",
        monthlyBill: "Monthly Bill",
        myProfile: "My Profile",
        contact: "Contact",
        register: "Register",
        login: "Login",
        logout: "Logout",
        language: "Language",
        english: "English",
        gujarati: "ગુજરાતી",

        // ADMIN NAVIGATION
        dashboard: "Dashboard",
        customers: "Customers",
        dailyMilkEntry: "Daily Milk Entry",
        monthlyBills: "Monthly Bills",
        payments: "Payments",
        reports: "Reports",
        settings: "Settings",

        // COMMON
        save: "Save",
        cancel: "Cancel",
        delete: "Delete",
        edit: "Edit",
        search: "Search",
        submit: "Submit",
        name: "Name",
        email: "Email",
        phone: "Phone",
        address: "Address",
        password: "Password",
        confirmPassword: "Confirm Password",
        morning: "Morning",
        evening: "Evening",
        quantity: "Quantity",
        rate: "Rate",
        amount: "Amount",
        date: "Date",
        status: "Status",
        paid: "Paid",
        pending: "Pending",
        total: "Total",
        welcome: "Welcome",
        noRecords: "No Records Found",
        loading: "Loading...",

        // FOOTER
        dailyMilkRecords: "Daily Milk Records",
        morningEveningEntry: "Morning & Evening Entry",
        monthlyBillCalculation: "Monthly Bill Calculation",
        paymentManagement: "Payment Management",
        customerManagement: "Customer Management",
        footerDescription: "MilkCare makes daily milk management simple and smart. Manage daily milk records, customer details and monthly bills easily from one platform.",
        footerTagline: "Fresh. Simple. Smart.",
        quickLinks: "Quick Links",
        ourServices: "Our Services",
        contactUs: "Contact Us",
        gujaratIndia: "Gujarat, India",
        joinMilkCare: "Join MilkCare",
        allRightsReserved: " All Rights Reserved.",
        madeWith: "Made with",
        forBetterMilkManagement: "for better milk management.",

        // HOME - HERO
        smartMilkManagement: "SMART MILK MANAGEMENT SYSTEM",
        freshMilk: "Fresh Milk,",
        smartLiving: "Smart Living.",
        heroDescription: "Manage your daily milk records, track monthly bills, and check payment details easily with MilkCare. Simple, secure and smart milk management for everyone.",
        getStarted: "Get Started",
        exploreMore: "Explore More",
        easyTracking: "Easy Tracking",
        recordAccess: "Record Access",
        easy: "Easy",
        billManagement: "Bill Management",
        dailyRecords: "Daily Records",
        easyBilling: "Easy Billing",
        monthlyTracking: "Monthly Tracking",

        // HOME - ABOUT
        aboutMilkCare: "ABOUT MILKCARE",
        makingMilkManagement: "Making Milk Management",
        simpleAndSmart: " Simple & Smart",
        aboutDescription: "MilkCare is a simple milk management platform designed to make daily milk records and monthly billing easier. Customers can view their milk usage, check bills and manage payment information in one place.",
        easyCustomerAccess: "Easy customer account access",
        accurateDailyRecords: "Accurate daily milk records",
        automaticMonthlyBilling: "Automatic monthly billing",

        // HOME - SERVICES
        everythingYouNeed: "Everything You Need,",
        inOnePlace: " In One Place",
        servicesDescription: "Smart features to make your daily milk management easy.",
        freshMilkDelivery: "Fresh Milk Delivery",
        freshMilkDeliveryDesc: "Get your daily fresh milk delivery with easy and reliable service.",
        dailyMilkTracking: "Daily Milk Tracking",
        dailyMilkTrackingDesc: "Track your morning and evening milk quantity every day.",
        monthlyBilling: "Monthly Billing",
        monthlyBillingDesc: "View your monthly milk usage and automatically calculated bills.",
        paymentManagementDesc: "Keep your payment records organized and easy to check.",
        learnMore: "Learn More",

        // HOME - STEPS
        howItWorks: "HOW IT WORKS",
        fourSimpleSteps: "Four Simple Steps",
        toGetStarted: " To Get Started",
        stepsDescription: "Start managing your milk records in just a few steps.",
        getApproved: "Get Approved",
        getApprovedDesc: "Wait for admin approval of your account.",
        registerStepDesc: "Create your MilkCare customer account.",
        trackRecords: "Track Records",
        trackRecordsDesc: "Check your daily morning and evening milk records.",
        getYourBill: "Get Your Bill",
        getYourBillDesc: "View your monthly bill and payment details.",

        // HOME - FEATURES
        whyChooseMilkCare: "WHY CHOOSE MILKCARE?",
        manageYourMilk: "Manage Your Milk",
        withoutHassle: "Without Any Hassle.",
        featuresDescription: "Everything you need to manage your milk account is available in one simple and easy-to-use platform.",
        exploreDashboard: "Explore Your Dashboard",
        featureDailyRecords: "Daily Milk Records",
        featureMorningEvening: "Morning & Evening Tracking",
        featureMonthlyBill: "Monthly Bill Calculation",
        featurePaymentRecords: "Easy Payment Records",
        featureSecureAccount: "Secure Customer Account",
        featureSimpleDashboard: "Simple Dashboard",

        // HOME - CONTACT
        getIn: "Get In ",
        touchWithUs: "Touch With Us!",
        contactDescription: "Have questions about MilkCare? We are happy to help you.",
        phoneSupport: "Phone Support",
        contactSupportTeam: "Contact our support team",
        emailSupport: "Email Support",
        sendQueries: "Send us your queries",
        ourLocation: "Our Location",
        sendMessage: "Send a Message",
        hearFromYou: "We would love to hear from you.",
        fullName: "Full Name",
        yourFullName: "Your full name",
        emailAddress: "Email Address",
        yourEmailAddress: "Your email address",
        message: "Message",
        writeYourMessage: "Write your message...",

        // ABOUT PAGE
        trustedService: "Trusted Service",
        trustedServiceDesc: "Reliable and transparent milk management for every customer.",
        dailyMilkRecordsDesc: "Easy tracking of morning and evening milk records.",
        accurateMonthlyBills: "Accurate Monthly Bills",
        accurateMonthlyBillsDesc: "Get clear and accurate monthly bill calculations.",
        customerSupport: "Customer Support",
        customerSupportDesc: "We care about our customers and their satisfaction.",

        freshMilkSupply: "Fresh Milk Supply",
        freshMilkSupplyDesc: "Daily milk supply with convenient morning and evening records.",
        milkRecordManagement: "Milk Record Management",
        milkRecordManagementDesc: "Keep all your daily milk consumption records organized.",
        monthlyBillManagement: "Monthly Bill Management",
        monthlyBillManagementDesc: "View your monthly milk quantity and total bill easily.",

        aboutWelcomeDescription: "Welcome to MilkCare! We make daily milk records, customer management and monthly billing simple, transparent and convenient.",
        smartManagement: "Smart Management",
        simpleAndReliable: "Simple & Reliable",

        whoWeAre: "WHO WE ARE",
        welcomeTo: "Welcome to",
        aboutWhoDescription1: "MilkCare is a smart milk management platform designed to make daily milk services easier for customers and milk suppliers.",
        aboutWhoDescription2: "Our platform helps customers check their daily milk records, monthly bills and account details in one place. We focus on accuracy, transparency and convenience.",
        easyMilkRecordTracking: "Easy milk record tracking",
        transparentMonthlyBilling: "Transparent monthly billing",
        simpleCustomerExperience: "Simple customer experience",

        ourPurpose: "OUR PURPOSE",
        ourMissionVision: "Our Mission & Vision",
        missionVisionDescription: "Our goal is to make milk management simple and reliable.",
        ourMission: "Our Mission",
        ourMissionDescription: "To provide an easy and transparent milk management system where customers can track their daily milk usage and monthly bills without confusion.",
        ourVision: "Our Vision",
        ourVisionDescription: "To create a smarter and more organized milk management experience through technology, accuracy and customer satisfaction.",

        whyMilkCare: "WHY MILKCARE?",
        easyMilkManagementDescription: "Everything you need for easy milk management.",

        whatWeOffer: "WHAT WE OFFER",
        aboutServicesDescription: "Smart services designed to make everyday milk management easier.",

        joinOurMilkCareFamily: "JOIN OUR MILKCARE FAMILY",
        readyForSmarterMilkManagement: "Ready for Smarter Milk Management?",
        aboutCtaDescription: "Create your MilkCare account and manage your milk records with ease.",
        registerNow: "Register Now",

        // REGISTER PAGE
        createAccount: "Create Your Account",
        registerDescription: "Register with MilkCare and manage your milk records easily.",
        enterFullName: "Enter your full name",
        enterEmail: "Enter your email",
        mobileNumber: "Mobile Number",
        enterMobileNumber: "Enter your mobile number",
        enterAddress: "Enter your address",
        dailyMilkQuantity: "Daily Milk Quantity",
        "250ML": "250 ML",
        "500ML": "500 ML",
        "750ML": "750 ML",
        "1Litre": "1 Litre",
        "1_5Litre": "1.5 Litre",
        "2Litre": "2 Litre",
        "2_5Litre": "2.5 Litre",
        "3Litre": "3 Litre",
        milkDeliveryTime: "Milk Delivery Time",
        morningEvening: "Morning & Evening",
        estimatedDailyMilkPrice: "Estimated Daily Milk Price",
        perLitre: "per litre",
        litre: "litre",
        createPassword: "Create password",
        creatingAccount: "Creating Account...",
        alreadyHaveAccount: "Already have an account?",
        loginHere: "Login Here",
        passwordMinLength: "Password must be at least 6 characters.",
        registrationSuccess: "Registration successful! Wait for admin approval.",
        registrationFailed: "Registration failed. Please try again.",

        // LOGIN PAGE
        loginFreshMilk: "Fresh Milk,",
        betterManagement: "Better Management.",
        loginWelcomeDescription: "Manage your daily milk records, customer details, milk collection and monthly bills easily with MilkCare.",
        loginDailyRecords: "Daily Milk Records",
        loginDailyRecordsDesc: "Manage morning and evening entries.",
        loginMonthlyBills: "Monthly Bill Management",
        loginMonthlyBillsDesc: "Track monthly milk quantity and bills.",
        loginSimpleSecure: "Simple & Secure",
        loginSimpleSecureDesc: "Keep your milk records organized.",
        loginWelcomeFooter: "Smart Dairy Management • Made Simple",
        welcomeBack: "Welcome Back!",
        loginAccountDescription: "Login to your MilkCare Account",
        enterPassword: "Enter your password",
        loggingIn: "Logging in...",
        dontHaveAccount: "Don't have an account?",
        registerHere: "Register Here",
        milkCareManagementSystem: "MilkCare - Milk Management System",
        invalidUserRole: "Invalid user role.",
        loginFailed: "Login failed. Please check your details.",


        // MILK RECORDS PAGE
        myMilkRecords: "My Milk Records",
        milkRecordsDescription: "View your daily morning and evening milk records.",
        totalMilk: "Total Milk",
        litres: "Litres",
        totalDays: "Total Days",
        days: "Days",
        totalAmount: "Total Amount",
        dailyMilkHistory: "Daily Milk History",
        dailyMilkHistoryDescription: "Your daily milk collection details",
        noMilkRecordsAvailable: "No Milk Records Available",
        milkRecordsEmptyDescription: "Your milk records will appear here once they are connected to your MilkCare account.",

        milkCareCustomer: "MILKCARE CUSTOMER",
        monthlyMilkBill: "Monthly Milk Bill",
        monthlyBillDescription: "Check your daily milk usage and monthly bill details.",
        printBill: "Print Bill",
        customerName: "Customer Name",
        customerId: "Customer ID",
        milkRate: "Milk Rate",
        monthlySummary: "Monthly Summary",
        monthlySummaryDescription: "View your selected month's milk calculation.",
        milkConsumed: "Milk consumed",
        milkTakenDays: "Milk Taken Days",
        daysWithMilkTaken: "Days with milk taken",
        totalBill: "Total Bill",
        calculatedAmount: "Calculated amount",
        noEntryDays: "No Entry Days",
        recordsNotEntered: "Records not entered",
        dailyMilkCalculation: "Daily Milk Calculation",
        dailyRecordsFor: "Daily records for",
        rate: "Rate",
        morningAmount: "Morning Amount",
        eveningAmount: "Evening Amount",
        dailyAmount: "Daily Amount",
        noMilkRecordsAvailable: "No Milk Records Available",
        monthlyBillEmptyDescription: "Your daily milk records and monthly calculations will appear here once your account is connected to the database.",
        noEntryNote: "No Entry means the record has not been entered. It will not be treated as a confirmed zero-milk entry.",
        monthlyMilkTotal: "Monthly Milk Total",
        monthlyAmount: "Monthly Amount",
        monthlyBillFooterNote: "Your monthly bill will be calculated from actual daily milk records stored in the database.",

        profileDescription: "View your personal information and account details.",
        customerProfile: "Customer Profile",
        personalAccountInformation: "Your personal account information",
        accountStatus: "Account Status",
        registrationDate: "Registration Date",
        profileDatabaseNote: "Your profile information will appear here after your account is connected to the database.",
        changePassword: "Change Password",

        myDailyMilkRecords: "My Daily Milk Records",
        dailyRecordsDescription: "Check your daily morning and evening milk details.",
        refresh: "Refresh",
        totalEntries: "Total Entries",
        dayStatus: "Day Status",
        taken: "Taken",
        notTaken: "Not Taken",
        noEntry: "No Entry",
        quantity: "Quantity",
        dailyTotalAmount: "Daily Total Amount",
        loadingMilkRecords: "Loading your milk records...",
        noMilkRecordsFound: "No Milk Records Found",
        noDailyRecordsDescription: "Admin has not added your daily milk entry yet. Your records will appear here after entry.",
        unableToLoadRecords: "Unable to load your milk records.",

        unableToLoadMonthlyBills: "Unable to load monthly milk details.",
        loadingMonthlyBills: "Loading monthly bills...",
        monthlyBills: "Monthly Bills",
        monthlyBillsDescription: "View your milk records and payment summary",
        refreshing: "Refreshing...",
        totalBills: "Total Bills",
        totalBillAmount: "Total Bill Amount",
        totalPaid: "Total Paid",
        remainingAmount: "Remaining Amount",
        dateWiseMilkDetails: "Date-wise milk consumption details",
        entries: "Entries",
        noDailyMilkRecords: "No daily milk records available yet.",
        morningStatus: "Morning Status",
        eveningStatus: "Evening Status",
        morningQty: "Morning Qty",
        eveningQty: "Evening Qty",

        unableToLoadProfile: "Unable to load profile. Please try again.",
        loadingProfile: "Loading profile...",
        tryAgain: "Try Again",
        registeredAccountInformation: "View your registered account information",
        personalInformation: "Personal Information",
        dailyMilkQuantity: "Daily Milk Quantity",
        deliveryTime: "Delivery Time",
        accountInformation: "Account Information",
        accountRole: "Account Role",
        registeredOn: "Registered On",
        notAvailable: "Not Available",
        customerRole: "Customer",
        adminRole: "Admin",
        approved: "Approved",
        rejected: "Rejected",








    },

    Gujarati: {
        // NAVBAR
        home: "હોમ",
        about: "અમારા વિશે",
        dailyRecord: "દૈનિક રેકોર્ડ",
        monthlyBill: "માસિક બિલ",
        myProfile: "મારી પ્રોફાઇલ",
        contact: "સંપર્ક",
        register: "રજિસ્ટર",
        login: "લોગિન",
        logout: "લોગઆઉટ",
        language: "ભાષા",
        english: "English",
        gujarati: "ગુજરાતી",

        // ADMIN NAVIGATION
        dashboard: "ડેશબોર્ડ",
        customers: "ગ્રાહકો",
        dailyMilkEntry: "દૈનિક દૂધ એન્ટ્રી",
        monthlyBills: "માસિક બિલ",
        payments: "ચુકવણીઓ",
        reports: "રિપોર્ટ્સ",
        settings: "સેટિંગ્સ",

        // COMMON
        save: "સેવ કરો",
        cancel: "રદ કરો",
        delete: "ડિલીટ કરો",
        edit: "ફેરફાર કરો",
        search: "શોધો",
        submit: "સબમિટ કરો",
        name: "નામ",
        email: "ઈમેઇલ",
        phone: "ફોન નંબર",
        address: "સરનામું",
        password: "પાસવર્ડ",
        confirmPassword: "પાસવર્ડની પુષ્ટિ કરો",
        morning: "સવાર",
        evening: "સાંજ",
        quantity: "જથ્થો",
        rate: "દર",
        amount: "રકમ",
        date: "તારીખ",
        status: "સ્થિતિ",
        paid: "ચૂકવેલ",
        pending: "બાકી",
        total: "કુલ",
        welcome: "આપનું સ્વાગત છે",
        noRecords: "કોઈ રેકોર્ડ મળ્યો નથી",
        loading: "લોડ થઈ રહ્યું છે...",

        // FOOTER
        dailyMilkRecords: "દૈનિક દૂધના રેકોર્ડ",
        morningEveningEntry: "સવાર અને સાંજની એન્ટ્રી",
        monthlyBillCalculation: "માસિક બિલની ગણતરી",
        paymentManagement: "ચુકવણી વ્યવસ્થાપન",
        customerManagement: "ગ્રાહક વ્યવસ્થાપન",
        footerDescription: "MilkCare દૈનિક દૂધનું સંચાલન સરળ અને સ્માર્ટ બનાવે છે. એક જ પ્લેટફોર્મ પરથી દૈનિક દૂધના રેકોર્ડ, ગ્રાહકોની વિગતો અને માસિક બિલ સરળતાથી મેનેજ કરો.",
        footerTagline: "તાજું. સરળ. સ્માર્ટ.",
        quickLinks: "ઝડપી લિંક્સ",
        ourServices: "અમારી સેવાઓ",
        contactUs: "અમારો સંપર્ક કરો",
        gujaratIndia: "ગુજરાત, ભારત",
        joinMilkCare: "MilkCare સાથે જોડાઓ",
        allRightsReserved: " સર્વાધિકાર સુરક્ષિત.",
        madeWith: "બનાવ્યું છે",
        forBetterMilkManagement: "દૂધના વધુ સારા સંચાલન માટે.",

        // HOME - HERO
        smartMilkManagement: "સ્માર્ટ દૂધ વ્યવસ્થાપન સિસ્ટમ",
        freshMilk: "તાજું દૂધ,",
        smartLiving: "સ્માર્ટ જીવન.",
        heroDescription: "MilkCare દ્વારા તમારા દૈનિક દૂધના રેકોર્ડ મેનેજ કરો, માસિક બિલ જુઓ અને ચુકવણીની વિગતો સરળતાથી તપાસો. દરેક માટે સરળ, સુરક્ષિત અને સ્માર્ટ દૂધ વ્યવસ્થાપન.",
        getStarted: "શરૂ કરો",
        exploreMore: "વધુ જાણો",
        easyTracking: "સરળ ટ્રેકિંગ",
        recordAccess: "રેકોર્ડની સુવિધા",
        easy: "સરળ",
        billManagement: "બિલ વ્યવસ્થાપન",
        dailyRecords: "દૈનિક રેકોર્ડ",
        easyBilling: "સરળ બિલિંગ",
        monthlyTracking: "માસિક ટ્રેકિંગ",

        // HOME - ABOUT
        aboutMilkCare: "MILKCARE વિશે",
        makingMilkManagement: "દૂધનું વ્યવસ્થાપન બનાવીએ",
        simpleAndSmart: " સરળ અને સ્માર્ટ",
        aboutDescription: "MilkCare એક સરળ દૂધ વ્યવસ્થાપન પ્લેટફોર્મ છે, જે દૈનિક દૂધના રેકોર્ડ અને માસિક બિલિંગને સરળ બનાવવા માટે બનાવવામાં આવ્યું છે. ગ્રાહકો તેમના દૂધનો વપરાશ જોઈ શકે છે, બિલ તપાસી શકે છે અને ચુકવણીની માહિતી એક જ જગ્યાએ મેનેજ કરી શકે છે.",
        easyCustomerAccess: "ગ્રાહકના એકાઉન્ટની સરળ સુવિધા",
        accurateDailyRecords: "ચોક્કસ દૈનિક દૂધના રેકોર્ડ",
        automaticMonthlyBilling: "આપમેળે માસિક બિલિંગ",

        // HOME - SERVICES
        everythingYouNeed: "તમને જરૂરી બધું,",
        inOnePlace: " એક જ જગ્યાએ",
        servicesDescription: "તમારા દૈનિક દૂધ વ્યવસ્થાપનને સરળ બનાવતી સ્માર્ટ સુવિધાઓ.",
        freshMilkDelivery: "તાજા દૂધની ડિલિવરી",
        freshMilkDeliveryDesc: "સરળ અને વિશ્વસનીય સેવા સાથે દરરોજ તાજું દૂધ મેળવો.",
        dailyMilkTracking: "દૈનિક દૂધ ટ્રેકિંગ",
        dailyMilkTrackingDesc: "દરરોજ સવાર અને સાંજના દૂધનો જથ્થો ટ્રેક કરો.",
        monthlyBilling: "માસિક બિલિંગ",
        monthlyBillingDesc: "તમારા માસિક દૂધના વપરાશ અને આપમેળે તૈયાર થતા બિલ જુઓ.",
        paymentManagementDesc: "તમારી ચુકવણીના રેકોર્ડ વ્યવસ્થિત રાખો અને સરળતાથી તપાસો.",
        learnMore: "વધુ જાણો",

        // HOME - STEPS
        howItWorks: "કેવી રીતે કાર્ય કરે છે",
        fourSimpleSteps: "ચાર સરળ પગલાં",
        toGetStarted: " શરૂઆત કરવા માટે",
        stepsDescription: "થોડાં જ પગલાંમાં તમારા દૂધના રેકોર્ડ મેનેજ કરવાનું શરૂ કરો.",
        getApproved: "મંજૂરી મેળવો",
        getApprovedDesc: "તમારા એકાઉન્ટને એડમિન દ્વારા મંજૂરી મળે તેની રાહ જુઓ.",
        registerStepDesc: "તમારું MilkCare ગ્રાહક એકાઉન્ટ બનાવો.",
        trackRecords: "રેકોર્ડ તપાસો",
        trackRecordsDesc: "તમારા દૈનિક સવાર અને સાંજના દૂધના રેકોર્ડ તપાસો.",
        getYourBill: "તમારું બિલ મેળવો",
        getYourBillDesc: "તમારું માસિક બિલ અને ચુકવણીની વિગતો જુઓ.",

        // HOME - FEATURES
        whyChooseMilkCare: "MILKCARE શા માટે પસંદ કરવું?",
        manageYourMilk: "તમારા દૂધનું સંચાલન કરો",
        withoutHassle: "કોઈ મુશ્કેલી વગર.",
        featuresDescription: "તમારા દૂધના એકાઉન્ટનું સંચાલન કરવા માટે જરૂરી બધી સુવિધાઓ એક જ સરળ પ્લેટફોર્મ પર ઉપલબ્ધ છે.",
        exploreDashboard: "તમારું ડેશબોર્ડ જુઓ",
        featureDailyRecords: "દૈનિક દૂધના રેકોર્ડ",
        featureMorningEvening: "સવાર અને સાંજનું ટ્રેકિંગ",
        featureMonthlyBill: "માસિક બિલની ગણતરી",
        featurePaymentRecords: "સરળ ચુકવણીના રેકોર્ડ",
        featureSecureAccount: "સુરક્ષિત ગ્રાહક એકાઉન્ટ",
        featureSimpleDashboard: "સરળ ડેશબોર્ડ",

        // HOME - CONTACT
        getIn: "અમારો ",
        touchWithUs: "સંપર્ક કરો!",
        contactDescription: "MilkCare વિશે કોઈ પ્રશ્ન છે? અમને તમારી મદદ કરવામાં આનંદ થશે.",
        phoneSupport: "ફોન દ્વારા સહાય",
        contactSupportTeam: "અમારી સપોર્ટ ટીમનો સંપર્ક કરો",
        emailSupport: "ઈમેઇલ દ્વારા સહાય",
        sendQueries: "તમારા પ્રશ્નો અમને મોકલો",
        ourLocation: "અમારું સ્થાન",
        sendMessage: "સંદેશ મોકલો",
        hearFromYou: "અમે તમારી પાસેથી સાંભળવા આતુર છીએ.",
        fullName: "પૂરું નામ",
        yourFullName: "તમારું પૂરું નામ",
        emailAddress: "ઈમેઇલ સરનામું",
        yourEmailAddress: "તમારું ઈમેઇલ સરનામું",
        message: "સંદેશ",
        writeYourMessage: "તમારો સંદેશ લખો...",

        // ABOUT PAGE
        trustedService: "વિશ્વસનીય સેવા",
        trustedServiceDesc: "દરેક ગ્રાહક માટે વિશ્વસનીય અને પારદર્શક દૂધ વ્યવસ્થાપન.",
        dailyMilkRecordsDesc: "સવાર અને સાંજના દૂધના રેકોર્ડ સરળતાથી ટ્રેક કરો.",
        accurateMonthlyBills: "ચોક્કસ માસિક બિલ",
        accurateMonthlyBillsDesc: "સ્પષ્ટ અને ચોક્કસ માસિક બિલની ગણતરી મેળવો.",
        customerSupport: "ગ્રાહક સહાય",
        customerSupportDesc: "અમે અમારા ગ્રાહકો અને તેમના સંતોષની કાળજી રાખીએ છીએ.",

        freshMilkSupply: "તાજા દૂધનો પુરવઠો",
        freshMilkSupplyDesc: "સવાર અને સાંજના સરળ રેકોર્ડ સાથે દરરોજ દૂધનો પુરવઠો.",
        milkRecordManagement: "દૂધના રેકોર્ડનું સંચાલન",
        milkRecordManagementDesc: "તમારા દરરોજના દૂધના વપરાશના રેકોર્ડ વ્યવસ્થિત રાખો.",
        monthlyBillManagement: "માસિક બિલ વ્યવસ્થાપન",
        monthlyBillManagementDesc: "તમારા માસિક દૂધના જથ્થા અને કુલ બિલ સરળતાથી જુઓ.",

        aboutWelcomeDescription: "મિલ્કકેરમાં આપનું સ્વાગત છે! અમે દરરોજના દૂધના રેકોર્ડ, ગ્રાહક વ્યવસ્થાપન અને માસિક બિલિંગને સરળ, પારદર્શક અને અનુકૂળ બનાવીએ છીએ.",
        smartManagement: "સ્માર્ટ વ્યવસ્થાપન",
        simpleAndReliable: "સરળ અને વિશ્વસનીય",

        whoWeAre: "અમે કોણ છીએ",
        welcomeTo: "સ્વાગત છે",
        aboutWhoDescription1: "મિલ્કકેર એક સ્માર્ટ દૂધ વ્યવસ્થાપન પ્લેટફોર્મ છે, જે ગ્રાહકો અને દૂધ સપ્લાયર્સ માટે દરરોજની દૂધ સેવા સરળ બનાવવા માટે બનાવવામાં આવ્યું છે.",
        aboutWhoDescription2: "અમારું પ્લેટફોર્મ ગ્રાહકોને તેમના દૈનિક દૂધના રેકોર્ડ, માસિક બિલ અને એકાઉન્ટની વિગતો એક જ જગ્યાએ જોવામાં મદદ કરે છે. અમે ચોકસાઈ, પારદર્શિતા અને સુવિધા પર ધ્યાન આપીએ છીએ.",
        easyMilkRecordTracking: "દૂધના રેકોર્ડ સરળતાથી ટ્રેક કરો",
        transparentMonthlyBilling: "પારદર્શક માસિક બિલિંગ",
        simpleCustomerExperience: "સરળ ગ્રાહક અનુભવ",

        ourPurpose: "અમારો હેતુ",
        ourMissionVision: "અમારું મિશન અને વિઝન",
        missionVisionDescription: "અમારો હેતુ દૂધ વ્યવસ્થાપનને સરળ અને વિશ્વસનીય બનાવવાનો છે.",
        ourMission: "અમારું મિશન",
        ourMissionDescription: "ગ્રાહકો કોઈપણ ગૂંચવણ વગર તેમના દૈનિક દૂધના વપરાશ અને માસિક બિલ ટ્રેક કરી શકે તેવી સરળ અને પારદર્શક દૂધ વ્યવસ્થાપન સિસ્ટમ પૂરી પાડવી.",
        ourVision: "અમારું વિઝન",
        ourVisionDescription: "ટેકનોલોજી, ચોકસાઈ અને ગ્રાહક સંતોષ દ્વારા વધુ સ્માર્ટ અને વ્યવસ્થિત દૂધ વ્યવસ્થાપનનો અનુભવ બનાવવો.",

        whyMilkCare: "મિલ્કકેર શા માટે?",
        easyMilkManagementDescription: "સરળ દૂધ વ્યવસ્થાપન માટે તમને જરૂરી દરેક સુવિધા.",

        whatWeOffer: "અમે શું આપીએ છીએ",
        aboutServicesDescription: "દરરોજના દૂધ વ્યવસ્થાપનને સરળ બનાવવા માટે સ્માર્ટ સેવાઓ.",

        joinOurMilkCareFamily: "અમારા મિલ્કકેર પરિવાર સાથે જોડાઓ",
        readyForSmarterMilkManagement: "સ્માર્ટ દૂધ વ્યવસ્થાપન માટે તૈયાર છો?",
        aboutCtaDescription: "તમારું મિલ્કકેર એકાઉન્ટ બનાવો અને તમારા દૂધના રેકોર્ડ સરળતાથી મેનેજ કરો.",
        registerNow: "હમણાં રજિસ્ટર કરો",


        // REGISTER PAGE
        createAccount: "તમારું એકાઉન્ટ બનાવો",
        registerDescription: "MilkCare સાથે રજીસ્ટર કરો અને તમારા દૂધના રેકોર્ડ સરળતાથી મેનેજ કરો.",
        enterFullName: "તમારું પૂરું નામ દાખલ કરો",
        enterEmail: "તમારું ઈમેલ દાખલ કરો",
        mobileNumber: "મોબાઇલ નંબર",
        enterMobileNumber: "તમારો મોબાઇલ નંબર દાખલ કરો",
        enterAddress: "તમારું સરનામું દાખલ કરો",
        dailyMilkQuantity: "રોજના દૂધનો જથ્થો",
        "250ML": "250 મી.લી.",
        "500ML": "500 મી.લી.",
        "750ML": "750 મી.લી.",
        "1Litre": "1 લિટર",
        "1_5Litre": "1.5 લિટર",
        "2Litre": "2 લિટર",
        "2_5Litre": "2.5 લિટર",
        "3Litre": "3 લિટર",
        milkDeliveryTime: "દૂધ પહોંચાડવાનો સમય",
        morningEvening: "સવાર અને સાંજ",
        estimatedDailyMilkPrice: "અંદાજિત દૈનિક દૂધની કિંમત",
        perLitre: "પ્રતિ લિટર",
        litre: "લિટર",
        createPassword: "પાસવર્ડ બનાવો",
        creatingAccount: "એકાઉન્ટ બની રહ્યું છે...",
        alreadyHaveAccount: "પહેલેથી એકાઉન્ટ છે?",
        loginHere: "અહીં લોગિન કરો",
        passwordMinLength: "પાસવર્ડ ઓછામાં ઓછા 6 અક્ષરનો હોવો જોઈએ.",
        registrationSuccess: "રજીસ્ટ્રેશન સફળ થયું! એડમિનની મંજૂરીની રાહ જુઓ.",
        registrationFailed: "રજીસ્ટ્રેશન નિષ્ફળ થયું. કૃપા કરીને ફરી પ્રયાસ કરો.",


        // LOGIN PAGE
        loginFreshMilk: "તાજું દૂધ,",
        betterManagement: "વધુ સારું વ્યવસ્થાપન.",
        loginWelcomeDescription: "MilkCare દ્વારા તમારા દૈનિક દૂધના રેકોર્ડ, ગ્રાહકોની વિગતો, દૂધની એન્ટ્રી અને માસિક બિલ સરળતાથી મેનેજ કરો.",
        loginDailyRecords: "દૈનિક દૂધના રેકોર્ડ",
        loginDailyRecordsDesc: "સવાર અને સાંજની એન્ટ્રી મેનેજ કરો.",
        loginMonthlyBills: "માસિક બિલ વ્યવસ્થાપન",
        loginMonthlyBillsDesc: "માસિક દૂધનો જથ્થો અને બિલ ટ્રેક કરો.",
        loginSimpleSecure: "સરળ અને સુરક્ષિત",
        loginSimpleSecureDesc: "તમારા દૂધના રેકોર્ડ વ્યવસ્થિત રાખો.",
        loginWelcomeFooter: "સ્માર્ટ ડેરી વ્યવસ્થાપન • હવે સરળ",
        welcomeBack: "ફરીથી આપનું સ્વાગત છે!",
        loginAccountDescription: "તમારા MilkCare એકાઉન્ટમાં લોગિન કરો",
        enterPassword: "તમારો પાસવર્ડ દાખલ કરો",
        loggingIn: "લોગિન થઈ રહ્યું છે...",
        dontHaveAccount: "એકાઉન્ટ નથી?",
        registerHere: "અહીં રજિસ્ટર કરો",
        milkCareManagementSystem: "MilkCare - દૂધ વ્યવસ્થાપન સિસ્ટમ",
        invalidUserRole: "અમાન્ય યુઝર રોલ.",
        loginFailed: "લોગિન નિષ્ફળ થયું. કૃપા કરીને તમારી વિગતો તપાસો.",

        // MILK RECORDS PAGE
        myMilkRecords: "મારા દૂધના રેકોર્ડ",
        milkRecordsDescription: "તમારા દૈનિક સવાર અને સાંજના દૂધના રેકોર્ડ જુઓ.",
        totalMilk: "કુલ દૂધ",
        litres: "લિટર",
        totalDays: "કુલ દિવસો",
        days: "દિવસો",
        totalAmount: "કુલ રકમ",
        dailyMilkHistory: "દૈનિક દૂધનો ઇતિહાસ",
        dailyMilkHistoryDescription: "તમારા દૈનિક દૂધની વિગતો",
        noMilkRecordsAvailable: "હાલ કોઈ દૂધનો રેકોર્ડ ઉપલબ્ધ નથી",
        milkRecordsEmptyDescription: "તમારા MilkCare એકાઉન્ટ સાથે દૂધના રેકોર્ડ જોડાયા પછી અહીં દેખાશે.",

        milkCareCustomer: "MILKCARE ગ્રાહક",
        monthlyMilkBill: "માસિક દૂધનું બિલ",
        monthlyBillDescription: "તમારા દૈનિક દૂધનો વપરાશ અને માસિક બિલની વિગતો જુઓ.",
        printBill: "બિલ પ્રિન્ટ કરો",
        customerName: "ગ્રાહકનું નામ",
        customerId: "ગ્રાહક ID",
        milkRate: "દૂધનો દર",
        monthlySummary: "માસિક સારાંશ",
        monthlySummaryDescription: "પસંદ કરેલા મહિનાના દૂધની ગણતરી જુઓ.",
        milkConsumed: "વપરાયેલ દૂધ",
        milkTakenDays: "દૂધ લીધેલા દિવસો",
        daysWithMilkTaken: "જે દિવસોમાં દૂધ લીધું છે",
        totalBill: "કુલ બિલ",
        calculatedAmount: "ગણતરી કરેલી રકમ",
        noEntryDays: "નો એન્ટ્રી દિવસો",
        recordsNotEntered: "જેના રેકોર્ડ દાખલ થયા નથી",
        dailyMilkCalculation: "દૈનિક દૂધની ગણતરી",
        dailyRecordsFor: "દૈનિક રેકોર્ડ",
        rate: "દર",
        morningAmount: "સવારની રકમ",
        eveningAmount: "સાંજની રકમ",
        dailyAmount: "દૈનિક રકમ",
        noMilkRecordsAvailable: "હાલ કોઈ દૂધનો રેકોર્ડ ઉપલબ્ધ નથી",
        monthlyBillEmptyDescription: "તમારું એકાઉન્ટ ડેટાબેઝ સાથે જોડાયા પછી તમારા દૈનિક દૂધના રેકોર્ડ અને માસિક ગણતરી અહીં દેખાશે.",
        noEntryNote: "નો એન્ટ્રીનો અર્થ છે કે રેકોર્ડ દાખલ કરવામાં આવ્યો નથી. તેને દૂધ લીધું નથી એવી પુષ્ટિ થયેલી એન્ટ્રી ગણવામાં આવશે નહીં.",
        monthlyMilkTotal: "માસિક દૂધનો કુલ જથ્થો",
        monthlyAmount: "માસિક રકમ",
        monthlyBillFooterNote: "તમારું માસિક બિલ ડેટાબેઝમાં સાચવેલા વાસ્તવિક દૈનિક દૂધના રેકોર્ડના આધારે ગણવામાં આવશે.",

        profileDescription: "તમારી વ્યક્તિગત માહિતી અને એકાઉન્ટની વિગતો જુઓ.",
        customerProfile: "ગ્રાહકની પ્રોફાઇલ",
        personalAccountInformation: "તમારા વ્યક્તિગત એકાઉન્ટની માહિતી",
        accountStatus: "એકાઉન્ટની સ્થિતિ",
        registrationDate: "રજીસ્ટ્રેશન તારીખ",
        profileDatabaseNote: "તમારું એકાઉન્ટ ડેટાબેઝ સાથે જોડાયા પછી તમારી પ્રોફાઇલની માહિતી અહીં દેખાશે.",
        changePassword: "પાસવર્ડ બદલો",

        myDailyMilkRecords: "મારા દૈનિક દૂધના રેકોર્ડ",
        dailyRecordsDescription: "તમારી સવાર અને સાંજના દૈનિક દૂધની વિગતો જુઓ.",
        refresh: "ફરીથી લોડ કરો",
        totalEntries: "કુલ એન્ટ્રીઓ",
        dayStatus: "દિવસની સ્થિતિ",
        taken: "લીધું છે",
        notTaken: "લીધું નથી",
        noEntry: "નો એન્ટ્રી",
        quantity: "જથ્થો",
        dailyTotalAmount: "દૈનિક કુલ રકમ",
        loadingMilkRecords: "તમારા દૂધના રેકોર્ડ લોડ થઈ રહ્યા છે...",
        noMilkRecordsFound: "કોઈ દૂધના રેકોર્ડ મળ્યા નથી",
        noDailyRecordsDescription: "એડમિને હજુ સુધી તમારી દૈનિક દૂધની એન્ટ્રી કરી નથી. એન્ટ્રી થયા પછી તમારા રેકોર્ડ અહીં દેખાશે.",
        unableToLoadRecords: "તમારા દૂધના રેકોર્ડ લોડ થઈ શક્યા નથી.",

        unableToLoadMonthlyBills: "માસિક દૂધની વિગતો લોડ થઈ શકી નથી.",
        loadingMonthlyBills: "માસિક બિલ લોડ થઈ રહ્યાં છે...",
        monthlyBills: "માસિક બિલ",
        monthlyBillsDescription: "તમારા દૂધના રેકોર્ડ અને પેમેન્ટનો સારાંશ જુઓ.",
        refreshing: "ફરીથી લોડ થઈ રહ્યું છે...",
        totalBills: "કુલ બિલ",
        totalBillAmount: "કુલ બિલની રકમ",
        totalPaid: "કુલ ચૂકવેલી રકમ",
        remainingAmount: "બાકી રકમ",
        dateWiseMilkDetails: "તારીખ પ્રમાણે દૂધના વપરાશની વિગતો",
        entries: "એન્ટ્રીઓ",
        noDailyMilkRecords: "હજુ સુધી કોઈ દૈનિક દૂધના રેકોર્ડ ઉપલબ્ધ નથી.",
        morningStatus: "સવારની સ્થિતિ",
        eveningStatus: "સાંજની સ્થિતિ",
        morningQty: "સવારનો જથ્થો",
        eveningQty: "સાંજનો જથ્થો",

        unableToLoadProfile: "પ્રોફાઇલ લોડ થઈ શકી નથી. કૃપા કરીને ફરી પ્રયાસ કરો.",
        loadingProfile: "પ્રોફાઇલ લોડ થઈ રહી છે...",
        tryAgain: "ફરી પ્રયાસ કરો",
        registeredAccountInformation: "તમારા રજીસ્ટર કરેલા એકાઉન્ટની માહિતી જુઓ",
        personalInformation: "વ્યક્તિગત માહિતી",
        dailyMilkQuantity: "રોજના દૂધનો જથ્થો",
        deliveryTime: "દૂધ પહોંચાડવાનો સમય",
        accountInformation: "એકાઉન્ટની માહિતી",
        accountRole: "એકાઉન્ટનો પ્રકાર",
        registeredOn: "રજીસ્ટ્રેશન તારીખ",
        notAvailable: "ઉપલબ્ધ નથી",
        customerRole: "ગ્રાહક",
        adminRole: "એડમિન",
        approved: "મંજૂર",
        rejected: "નામંજૂર",







    }
};


// =====================================
// LANGUAGE PROVIDER
// =====================================

export function LanguageProvider({ children }) {
    const [language, setLanguageState] = useState(() => {
        const savedLanguage = localStorage.getItem("milkcare-language");

        return savedLanguage === "Gujarati" ||
            savedLanguage === "English"
            ? savedLanguage
            : "English";
    });

    const setLanguage = (newLanguage) => {
        if (
            newLanguage !== "English" &&
            newLanguage !== "Gujarati"
        ) {
            return;
        }

        localStorage.setItem("milkcare-language", newLanguage);
        setLanguageState(newLanguage);
    };

    useEffect(() => {
        document.documentElement.lang =
            language === "Gujarati" ? "gu" : "en";
    }, [language]);

    const t = (key) => {
        return (
            translations[language]?.[key] ??
            translations.English[key] ??
            key
        );
    };

    return (
        <LanguageContext.Provider
            value={{
                language,
                setLanguage,
                t
            }}
        >
            {children}
        </LanguageContext.Provider>
    );
}

// =====================================
// CUSTOM LANGUAGE HOOK
// =====================================

export function useLanguage() {
    const context = useContext(LanguageContext);

    if (!context) {
        throw new Error(
            "useLanguage must be used inside LanguageProvider"
        );
    }

    return context;
}
