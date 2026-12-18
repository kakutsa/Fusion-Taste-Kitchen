'use strict';
const PHONE = '918867256096';
const DEFAULT_MENU = [
  {
    "id": "puri",
    "name": "ಪೂರಿ",
    "price": 50,
    "description": "ಗರಿಗರಿಯಾದ ಪೂರಿ.",
    "name_en": "Puri",
    "description_en": "Golden puris.",
    "category": "breakfast",
    "unit": "full-plate",
    "photo": "puri"
  },
  {
    "id": "idli",
    "name": "ಇಡ್ಲಿ",
    "price": 50,
    "description": "ಮೃದುವಾದ ಹಬೆಯಲ್ಲಿ ಬೇಯಿಸಿದ ಇಡ್ಲಿ.",
    "name_en": "Idli",
    "description_en": "Soft steamed idlis.",
    "category": "breakfast",
    "unit": "full-plate",
    "photo": "idli"
  },
  {
    "id": "pohe",
    "name": "ಅವಲಕ್ಕಿ",
    "price": 50,
    "description": "ರುಚಿಯಾದ ಅವಲಕ್ಕಿ ಉಪಾಹಾರ.",
    "name_en": "Pohe (Avalakki)",
    "description_en": "A comforting flattened rice breakfast.",
    "category": "breakfast",
    "unit": "full-plate",
    "photo": "pohe"
  },
  {
    "id": "uppittu",
    "name": "ಉಪ್ಪಿಟ್ಟು",
    "price": 50,
    "description": "ರವೆಯಿಂದ ತಯಾರಿಸಿದ ರುಚಿಕರ ಉಪ್ಪಿಟ್ಟು.",
    "name_en": "Uppittu",
    "description_en": "Traditional savoury semolina breakfast.",
    "category": "breakfast",
    "unit": "full-plate",
    "photo": "uppittu"
  },
  {
    "id": "shira",
    "name": "ಶಿರಾ (ಕೇಸರಿಬಾತ್)",
    "price": 50,
    "description": "ಸಿಹಿಯಾದ ರವೆಯ ತಿಂಡಿ.",
    "name_en": "Shira",
    "description_en": "Sweet semolina dish.",
    "category": "breakfast",
    "unit": "full-plate",
    "photo": "shira"
  },
  {
    "id": "rice-bath",
    "name": "ರೈಸ್ ಬಾತ್",
    "price": 50,
    "description": "ರುಚಿಕರವಾದ ಅನ್ನದ ಉಪಾಹಾರ.",
    "name_en": "Rice Bath",
    "description_en": "Flavourful morning rice dish.",
    "category": "breakfast",
    "unit": "full-plate",
    "photo": "rice-bath"
  },
  {
    "id": "lunch-jolada-rotti",
    "name": "ಜೋಳದ ರೊಟ್ಟಿ ಮತ್ತು ಪಲ್ಯ",
    "price": 120,
    "description": "ಉತ್ತರ ಕರ್ನಾಟಕದ ಜೋಳದ ರೊಟ್ಟಿ ಮತ್ತು ಪಲ್ಯ.",
    "name_en": "Jolada Rotti & Palya",
    "description_en": "North Karnataka jowar rotti with vegetable palya.",
    "category": "lunch",
    "unit": "meal",
    "photo": "jolada-rotti"
  },
  {
    "id": "lunch-chapati",
    "name": "ಚಪಾತಿ ಮತ್ತು ಪಲ್ಯ",
    "price": 120,
    "description": "ಮೃದುವಾದ ಚಪಾತಿ ಮತ್ತು ಪಲ್ಯ.",
    "name_en": "Chapati & Palya",
    "description_en": "Soft chapati with vegetable palya.",
    "category": "lunch",
    "unit": "meal",
    "photo": "chapati"
  },
  {
    "id": "lunch-kadak-rotti",
    "name": "ಕಡಕ್ ರೊಟ್ಟಿ ಮತ್ತು ಪಲ್ಯ",
    "price": 120,
    "description": "ಗರಿಗರಿಯಾದ ಕಡಕ್ ರೊಟ್ಟಿ ಮತ್ತು ಪಲ್ಯ.",
    "name_en": "Kadak Rotti & Palya",
    "description_en": "Crisp North Karnataka rotti with vegetable palya.",
    "category": "lunch",
    "unit": "meal",
    "photo": "kadak-rotti"
  },
  {
    "id": "mirchi-bajji",
    "name": "ಮಿರ್ಚಿ ಬಜ್ಜಿ",
    "price": 20,
    "description": "ಹಸಿಮೆಣಸಿನಕಾಯಿ ಬಜ್ಜಿ.",
    "name_en": "Mirchi Bajji",
    "description_en": "Crispy green chilli fritters.",
    "category": "snacks",
    "unit": "four",
    "photo": "mirchi-bajji"
  },
  {
    "id": "kanda-bajji",
    "name": "ಕಂದ ಬಜ್ಜಿ (ಈರುಳ್ಳಿ)",
    "price": 20,
    "description": "ಗರಿಗರಿಯಾದ ಈರುಳ್ಳಿ ಬಜ್ಜಿ.",
    "name_en": "Kanda Bajji (Onion)",
    "description_en": "Crispy onion fritters.",
    "category": "snacks",
    "unit": "four",
    "photo": "kanda-bajji"
  },
  {
    "id": "girmit",
    "name": "ಗಿರ್ಮಿಟ್",
    "price": 50,
    "description": "ಉತ್ತರ ಕರ್ನಾಟಕದ ಖಾರ ಮಂಡಕ್ಕಿ.",
    "name_en": "Girmit",
    "description_en": "Spiced North Karnataka puffed rice.",
    "category": "snacks",
    "unit": "plate",
    "photo": "girmit"
  },
  {
    "id": "susala",
    "name": "ಸುಸಲಾ",
    "price": 50,
    "description": "ಮಂಡಕ್ಕಿಯಿಂದ ತಯಾರಿಸಿದ ಉತ್ತರ ಕರ್ನಾಟಕದ ತಿಂಡಿ.",
    "name_en": "Susala",
    "description_en": "North Karnataka seasoned soaked puffed rice.",
    "category": "snacks",
    "unit": "plate",
    "photo": "susala"
  },
  {
    "id": "samosa",
    "name": "ಸಮೋಸಾ",
    "price": 30,
    "description": "ರುಚಿಕರ ಆಲೂಗಡ್ಡೆ ಪೂರಣದ ಸಮೋಸಾ.",
    "name_en": "Samosa",
    "description_en": "Vegetarian potato samosa.",
    "category": "snacks",
    "unit": "plate",
    "photo": "samosa"
  },
  {
    "id": "kachori",
    "name": "ಕಚೋರಿ",
    "price": 30,
    "description": "ಗರಿಗರಿಯಾದ ಸಸ್ಯಾಹಾರಿ ಕಚೋರಿ.",
    "name_en": "Kachori",
    "description_en": "Crispy vegetarian kachori.",
    "category": "snacks",
    "unit": "plate",
    "photo": "kachori"
  },
  {
    "id": "bajji-susala-mirchi",
    "name": "ಮಿರ್ಚಿ ಬಜ್ಜಿ + ಸುಸಲಾ",
    "price": 60,
    "description": "ರುಚಿಯಾದ ಸಂಜೆ ಕಾಂಬೋ.",
    "name_en": "Mirchi Bajji + Susala",
    "description_en": "A tasty evening combo.",
    "category": "combos",
    "unit": "combo",
    "photo": "bajji-susala-mirchi"
  },
  {
    "id": "bajji-girmit-mirchi",
    "name": "ಮಿರ್ಚಿ ಬಜ್ಜಿ + ಗಿರ್ಮಿಟ್",
    "price": 60,
    "description": "ರುಚಿಯಾದ ಸಂಜೆ ಕಾಂಬೋ.",
    "name_en": "Mirchi Bajji + Girmit",
    "description_en": "A tasty evening combo.",
    "category": "combos",
    "unit": "combo",
    "photo": "bajji-girmit-mirchi"
  },
  {
    "id": "bajji-susala-kanda",
    "name": "ಕಂದ ಬಜ್ಜಿ + ಸುಸಲಾ",
    "price": 60,
    "description": "ರುಚಿಯಾದ ಸಂಜೆ ಕಾಂಬೋ.",
    "name_en": "Kanda Bajji + Susala",
    "description_en": "A tasty evening combo.",
    "category": "combos",
    "unit": "combo",
    "photo": "bajji-susala-kanda"
  },
  {
    "id": "bajji-girmit-kanda",
    "name": "ಕಂದ ಬಜ್ಜಿ + ಗಿರ್ಮಿಟ್",
    "price": 60,
    "description": "ರುಚಿಯಾದ ಸಂಜೆ ಕಾಂಬೋ.",
    "name_en": "Kanda Bajji + Girmit",
    "description_en": "A tasty evening combo.",
    "category": "combos",
    "unit": "combo",
    "photo": "bajji-girmit-kanda"
  },
  {
    "id": "samosa-kachori",
    "name": "ಸಮೋಸಾ + ಕಚೋರಿ",
    "price": 50,
    "description": "ಎರಡು ನೆಚ್ಚಿನ ತಿಂಡಿಗಳು ಒಂದೇ ಕಾಂಬೋದಲ್ಲಿ.",
    "name_en": "Samosa + Kachori",
    "description_en": "Two favourites in one combo.",
    "category": "combos",
    "unit": "combo",
    "photo": "samosa-kachori"
  },
  {
    "id": "dinner-jolada-rotti",
    "name": "ಜೋಳದ ರೊಟ್ಟಿ ಮತ್ತು ಪಲ್ಯ",
    "price": 120,
    "description": "ಉತ್ತರ ಕರ್ನಾಟಕದ ಜೋಳದ ರೊಟ್ಟಿ ಮತ್ತು ಪಲ್ಯ.",
    "name_en": "Jolada Rotti & Palya",
    "description_en": "North Karnataka jowar rotti with vegetable palya.",
    "category": "dinner",
    "unit": "meal",
    "photo": "jolada-rotti"
  },
  {
    "id": "dinner-chapati",
    "name": "ಚಪಾತಿ ಮತ್ತು ಪಲ್ಯ",
    "price": 120,
    "description": "ಮೃದುವಾದ ಚಪಾತಿ ಮತ್ತು ಪಲ್ಯ.",
    "name_en": "Chapati & Palya",
    "description_en": "Soft chapati with vegetable palya.",
    "category": "dinner",
    "unit": "meal",
    "photo": "chapati"
  },
  {
    "id": "dinner-kadak-rotti",
    "name": "ಕಡಕ್ ರೊಟ್ಟಿ ಮತ್ತು ಪಲ್ಯ",
    "price": 120,
    "description": "ಗರಿಗರಿಯಾದ ಕಡಕ್ ರೊಟ್ಟಿ ಮತ್ತು ಪಲ್ಯ.",
    "name_en": "Kadak Rotti & Palya",
    "description_en": "Crisp North Karnataka rotti with vegetable palya.",
    "category": "dinner",
    "unit": "meal",
    "photo": "kadak-rotti"
  }
];
const LEGACY_MENU = [{"id":"puri","name":"Puri","price":50,"description":"Golden puris."},{"id":"idli","name":"Idli","price":50,"description":"Soft steamed idlis."},{"id":"pohe","name":"Pohe (Avalakki)","price":50,"description":"A comforting flattened rice breakfast."},{"id":"uppittu","name":"Uppittu","price":50,"description":"Traditional savoury semolina breakfast."},{"id":"shira","name":"Shira","price":50,"description":"Sweet semolina dish."},{"id":"rice-bath","name":"Rice Bath","price":50,"description":"Flavourful morning rice dish."}];
const languageKey='fusion-taste-language';
let language='kn';
try{if(localStorage.getItem(languageKey)==='en')language='en';}catch{}
const t=(kn,en)=>language==='en'?en:kn;
const itemName=m=>language==='en'?(m.name_en||m.name):m.name;
const itemDescription=m=>language==='en'?(m.description_en||m.description):m.description;
const STATIC_TRANSLATIONS = {
  "ಉತ್ತರ ಕರ್ನಾಟಕದ ರುಚಿ.": "North Karnataka flavours.",
  "ಮನೆಯ ಅಡುಗೆಯ ಸವಿ.": "The taste of home.",
  "ಮಾಸಿಕ ಚಂದಾದಾರಿಕೆ · ಉಚಿತ ಮನೆ ವಿತರಣೆ": "Monthly subscription · free home delivery",
  "ಮಾಸಿಕ ಚಂದಾದಾರಿಕೆ": "Monthly subscription",
  "ತಿಂಡಿ ಹುಡುಕಿ": "Search food",
  "ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ": "Clear search",
  "ನಮ್ಮ ಆಯ್ಕೆ": "Kitchen picks",
  "ಇಂದಿನ ವಿಶೇಷ": "Today's special",
  "ಎಲ್ಲಾ ತಿಂಡಿಗಳು": "All dishes",
  "ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಯಾವುದೇ ತಿಂಡಿ ಸಿಗಲಿಲ್ಲ.": "No dishes match your search.",
  "ಸಂಪರ್ಕಿಸಿ": "Contact",
  "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ": "Mobile number",
  "ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ": "Your mobile number",
  "ಸರಿಯಾದ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.": "Enter a valid mobile number.",
  "ಹೆಚ್ಚು ಮಾರಾಟವಾದ ತಿಂಡಿ (ದೃಢೀಕರಿಸಿದಾಗ ಮಾತ್ರ)": "Mark as best seller (only when verified)",

"ಬೆಳಿಗ್ಗೆಯಿಂದ ರಾತ್ರಿಯವರೆಗೆ ಶುದ್ಧ ಸಸ್ಯಾಹಾರಿ ಉತ್ತರ ಕರ್ನಾಟಕದ ಮನೆಯ ರುಚಿ. ನಿಮ್ಮ ನೆಚ್ಚಿನ ತಿಂಡಿ ಮತ್ತು ಊಟವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ, WhatsApp ಮೂಲಕ ಆರ್ಡರ್ ಮಾಡಿ.": "Homestyle vegetarian North Karnataka food from morning to night. Choose your favourites and order on WhatsApp.",
  "ದಿನವಿಡೀ ಸಸ್ಯಾಹಾರಿ": "Vegetarian all day",
  "ಪೂರ್ಣ ದಿನದ ಮೆನು": "Full-day menu",
  "ಮಾಸಿಕ ಊಟದ ಚಂದಾದಾರಿಕೆ": "Monthly meal subscription",
  "ಉಚಿತ ಮನೆ ವಿತರಣೆ": "FREE HOME DELIVERY",
  "ವಿದ್ಯಾರ್ಥಿಗಳು, ಉದ್ಯೋಗಿಗಳು ಹಾಗೂ ಕುಟುಂಬಗಳಿಗೆ ಬೆಳಗಿನ ನಾಷ್ಟಾ, ಮಧ್ಯಾಹ್ನದ ಊಟ ಮತ್ತು ರಾತ್ರಿ ಊಟದ ಮಾಸಿಕ ಚಂದಾದಾರಿಕೆ. ದರ ಮತ್ತು ಸೇವೆಯ ವಿವರಗಳಿಗೆ ಸಂಪರ್ಕಿಸಿ.": "Monthly breakfast, lunch and dinner subscriptions for students, professionals and families. Contact us for pricing and service details.",
  "WhatsApp ಮೂಲಕ ವಿಚಾರಿಸಿ": "Enquire on WhatsApp",
  "ವಿಚಾರಣೆಗೆ ಕರೆ ಮಾಡಿ": "Enquire — call us",
  "ಬೆಳಗಿನ ನಾಷ್ಟಾ": "Morning breakfast",
  "ಪ್ರತಿದಿನ ಮನೆಯ ರುಚಿ": "Homestyle meals every day",
  "ವಿದ್ಯಾರ್ಥಿಗಳು, ಉದ್ಯೋಗಿಗಳು ಹಾಗೂ ಕುಟುಂಬಗಳಿಗೆ ನಿಯಮಿತ ಬೆಳಗಿನ ತಿಂಡಿಯ ಆಯ್ಕೆ. ದರ, ದಿನಗಳು ಮತ್ತು ವಿತರಣೆಯನ್ನು ನಮ್ಮೊಂದಿಗೆ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.": "A regular breakfast option for students, professionals and families. Ask us about pricing, days and delivery.",
  "ಚಂದಾದಾರಿಕೆ ವಿಚಾರಿಸಿ": "Enquire about subscription",
  "ವಿಭಾಗ": "Category",
  "ಬೆಳಗಿನ ತಿಂಡಿ": "Morning tiffin",
  "ಮಧ್ಯಾಹ್ನದ ಊಟ": "Afternoon meals",
  "ಸಂಜೆಯ ತಿಂಡಿಗಳು": "Evening snacks",
  "ಕಾಂಬೋಗಳು": "Combos",
  "ರಾತ್ರಿಯ ಊಟ": "Night meals",
  "ದರ (₹)": "Price (₹)",
  "ಪ್ರಮಾಣದ ಘಟಕ": "Serving unit",
  "ಪೂರ್ಣ ಪ್ಲೇಟ್": "Full plate",
  "ಪ್ಲೇಟ್": "Plate",
  "4 ತುಂಡುಗಳು": "4 pieces",
  "ಒಂದು ಊಟ": "One meal",
  "ಒಂದು ಕಾಂಬೋ": "One combo",

  "ಚಿತ್ರಗಳು ಉದಾಹರಣೆಗೆ ಮಾತ್ರ. ನಿಜವಾದ ಬಡಿಸುವ ವಿಧಾನ ಬದಲಾಗಬಹುದು.": "Illustrative food photos. Actual presentation may vary.",
  "ತಿಂಡಿಗಳ ಪಟ್ಟಿಗೆ ಹೋಗಿ": "Skip to menu",
  "ಕ್ಲೌಡ್ ಕಿಚನ್ · ಸಸ್ಯಾಹಾರಿ": "Cloud Kitchen · Veg Only",
  "ತಿಂಡಿಗಳ ಪಟ್ಟಿ": "Menu",
  "ನಮ್ಮ ಬಗ್ಗೆ": "About us",
  "ನನ್ನ ಆರ್ಡರ್": "My order",
  "ಮನೆಯ ರುಚಿ · ತಾಜಾ ಮತ್ತು ಸ್ವಚ್ಛ": "Homestyle · Fresh and clean",
  "ಪ್ರೀತಿಯಿಂದ ತಯಾರಿ.": "Made with love.",
  "ಕಾಳಜಿಯಿಂದ ಬಡಿಸುತ್ತೇವೆ.": "Served with care.",
  "ನಿಮ್ಮ ದಿನವನ್ನು ರುಚಿಕರವಾದ ಸಸ್ಯಾಹಾರಿ ತಿಂಡಿಯೊಂದಿಗೆ ಪ್ರಾರಂಭಿಸಿ. ನಿಮ್ಮ ನೆಚ್ಚಿನ ತಿಂಡಿಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ, ನೇರವಾಗಿ WhatsApp ಮೂಲಕ ಆರ್ಡರ್ ಮಾಡಿ.": "Start your day with delicious vegetarian breakfast. Choose your favourites and order directly on WhatsApp.",
  "ತಿಂಡಿಗಳ ಪಟ್ಟಿ ನೋಡಿ": "View menu",
  "WhatsApp ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ": "Contact on WhatsApp",
  "ತಿಂಡಿ ಲಭ್ಯತೆ ಮತ್ತು ದರವನ್ನು ನಮ್ಮೊಂದಿಗೆ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.": "Confirm availability and pricing with us.",
  "ಬೆಳಗಿನ ತಿಂಡಿ": "Morning tiffin",
  "ತಾಜಾ ತಿಂಡಿ.": "Fresh breakfast.",
  "ಮನೆಯ ರುಚಿ.": "Homestyle taste.",
  "ಇಂದಿನ ತಿಂಡಿ ನೋಡಿ": "View today's menu",
  "ಶುದ್ಧ ಮತ್ತು ಸರಳ": "Pure and simple",
  "ಮನೆಯ ರುಚಿ": "Homestyle taste",
  "ಶುದ್ಧ ಸಸ್ಯಾಹಾರಿ": "Pure vegetarian",
  "ಕಾಳಜಿಯ ತಯಾರಿ": "Made with care",
  "ಸರಳ, ರುಚಿಕರ ಅಡುಗೆ": "Simple, delicious cooking",
  "ನಮ್ಮ ತಿಂಡಿಗಳು": "Our tiffin",
  "ಬೆಳಗಿನ ತಿಂಡಿಗಳ ಪಟ್ಟಿ": "Morning tiffin menu",
  "ನಿಮಗೆ ಬೇಕಾದ ತಿಂಡಿಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ಆರ್ಡರ್ ಕಳುಹಿಸಿ.": "Choose your favourite dishes and send your order.",
  "6 ತಿಂಡಿಗಳು": "6 items",
  "ಆರ್ಡರ್ ಮಾಡಲು JavaScript ಸಕ್ರಿಯಗೊಳಿಸಿ ಅಥವಾ WhatsApp ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ.": "Enable JavaScript to order, or contact us on WhatsApp.",
  "ಆರ್ಡರ್ ಮಾಡುವುದು ಹೇಗೆ?": "How to order",
  "ರುಚಿಕರ ತಿಂಡಿ ಈಗ ನಿಮ್ಮ ಬೆರಳ ತುದಿಯಲ್ಲಿ.": "Delicious breakfast at your fingertips.",
  "ನೆಚ್ಚಿನ ತಿಂಡಿ ಆಯ್ಕೆ ಮಾಡಿ": "Choose your favourites",
  "ಬೇಕಾದ ತಿಂಡಿ ಮತ್ತು ಪ್ರಮಾಣ ಸೇರಿಸಿ.": "Add items and quantities.",
  "ಆರ್ಡರ್ ಕಳುಹಿಸಿ": "Send your order",
  "WhatsApp ಮೂಲಕ ಆರ್ಡರ್ ಕಳುಹಿಸಿ.": "Send your order on WhatsApp.",
  "ಆರ್ಡರ್ ಖಚಿತಪಡಿಸಿ": "Confirm your order",
  "ದರ, ಲಭ್ಯತೆ ಮತ್ತು ವಿತರಣೆಯನ್ನು ನಾವು ಖಚಿತಪಡಿಸುತ್ತೇವೆ.": "We confirm prices, availability and delivery.",
  "ಕ್ಲೌಡ್ ಕಿಚನ್ · ತಾಜಾ ಮತ್ತು ಸ್ವಚ್ಛ": "Cloud Kitchen · Fresh and clean",
  "ನಿರ್ವಾಹಕರ ತಿಂಡಿ ನಿರ್ವಹಣೆ": "Admin menu management",
  "ಪ್ರಾಯೋಗಿಕ ವೆಬ್‌ಸೈಟ್ · ಅಡುಗೆಮನೆಯಿಂದ ದೃಢೀಕರಣ ದೊರೆತ ನಂತರವೇ ಆರ್ಡರ್ ಖಚಿತವಾಗುತ್ತದೆ.": "Preview website · Orders are confirmed only after the kitchen responds.",
  "0 ತಿಂಡಿಗಳು": "0 items",
  "ಆರ್ಡರ್ ನೋಡಿ": "View order",
  "ನಿಮ್ಮ ಆಯ್ಕೆ": "Your selection",
  "ಆರ್ಡರ್ ವಿವರಗಳು": "Order details",
  "ಗ್ರಾಹಕರ ಹೆಸರು": "Customer name",
  "ತಿಂಡಿ ಪಡೆಯುವ ವಿಧಾನ": "Fulfilment method",
  "ಅಡುಗೆಮನೆಯೊಂದಿಗೆ ಚರ್ಚಿಸಿ": "Discuss with kitchen",
  "ನೀವೇ ಬಂದು ಪಡೆಯಿರಿ": "Pickup",
  "ಮನೆಗೆ ವಿತರಣೆ": "Delivery",
  "ವಿತರಣೆಯ ಪ್ರದೇಶ / ವಿಳಾಸ": "Delivery area / address",
  "ವಿಶೇಷ ಸೂಚನೆಗಳು (ಐಚ್ಛಿಕ)": "Special instructions (optional)",
  "ಆರ್ಡರ್ ಸ್ವೀಕರಿಸುವ ಮೊದಲು ದರ, ವಿತರಣೆಯ ಲಭ್ಯತೆ ಮತ್ತು ಸಮಯವನ್ನು WhatsApp ಮೂಲಕ ಖಚಿತಪಡಿಸಲಾಗುತ್ತದೆ. ಇಲ್ಲಿ ಪಾವತಿ ಸ್ವೀಕರಿಸುವುದಿಲ್ಲ.": "Prices, delivery availability and timing are confirmed on WhatsApp before accepting orders. No payment is collected here.",
  "WhatsApp ಮೂಲಕ ಆರ್ಡರ್ ಕಳುಹಿಸಿ": "Send order on WhatsApp",
  "ತಿಂಡಿ ನಿರ್ವಹಣೆ": "Menu management",
  "ಪ್ರಾಯೋಗಿಕ ನಿರ್ವಹಣೆ: ಬದಲಾವಣೆಗಳು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತವೆ. ಎಲ್ಲ ಗ್ರಾಹಕರಿಗೆ ಹೊಸ ದರ ತೋರಿಸಲು menu.json ರಫ್ತು ಮಾಡಿ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಪ್ರಕಟಿಸಿ. ಇದು ಸುರಕ್ಷಿತ ಲಾಗಿನ್ ಅಲ್ಲ.": "Admin preview: changes are saved only in this browser. Export menu.json and publish it on the website to update prices for all customers. This is not a secure login.",
  "ಹೊಸ ತಿಂಡಿ ಸೇರಿಸಿ": "Add new item",
  "ತಿಂಡಿಯ ಹೆಸರು": "Item name (Kannada)",
  "ಪೂರ್ಣ ಪ್ಲೇಟ್ ದರ (₹)": "Full plate price (₹)",
  "ವಿವರಣೆ (ಐಚ್ಛಿಕ)": "Description (Kannada, optional)",
  "ತಿಂಡಿ ಸೇರಿಸಿ": "Add item",
  "ರದ್ದುಮಾಡಿ": "Cancel",
  "ಪ್ರಸ್ತುತ ತಿಂಡಿಗಳು": "Current items",
  "menu.json ರಫ್ತು ಮಾಡಿ": "Export menu.json",
  "ಪ್ರಕಟಿತ ಪಟ್ಟಿಯನ್ನು ಬಳಸಿ": "Restore published menu",
  "Fusion Taste ಮುಖಪುಟ": "Fusion Taste home",
  "ಮುಖ್ಯ ಸಂಚರಣೆ": "Main navigation",
  "ಆರ್ಡರ್ ತೆರೆಯಿರಿ": "Open order",
  "ಸಸ್ಯಾಹಾರಿ": "Vegetarian",
  "ತಿಂಡಿಗಳ ಆಯ್ಕೆ": "Menu selection",
  "ಆರ್ಡರ್ ಮುಚ್ಚಿರಿ": "Close order",
  "ನಿಮ್ಮ ಹೆಸರು": "Your name",
  "ಪ್ರದೇಶ ಅಥವಾ ವಿಳಾಸ": "Area or address",
  "ಯಾವುದಾದರೂ ವಿಶೇಷ ಬೇಡಿಕೆ ಇದೆಯೇ?": "Any special requests?",
  "ತಿಂಡಿ ನಿರ್ವಹಣೆ ಮುಚ್ಚಿರಿ": "Close menu management",
  "ಉದಾ: ದೋಸೆ": "e.g. Dosa in Kannada",
  "ತಿಂಡಿಯ ಚಿಕ್ಕ ವಿವರಣೆ": "Short description in Kannada",
  "ತಿಂಡಿಯ ಹೆಸರು (ಕನ್ನಡ)": "Item name (Kannada)",
  "ವಿವರಣೆ (ಕನ್ನಡ, ಐಚ್ಛಿಕ)": "Description (Kannada, optional)",
  "ತಿಂಡಿಯ ಹೆಸರು (English, ಐಚ್ಛಿಕ)": "Item name (English, optional)",
  "ವಿವರಣೆ (English, ಐಚ್ಛಿಕ)": "Description (English, optional)"
};
const staticText=[], staticAttrs=[];
function captureStatic(){
  if(!document.createTreeWalker)return;
  const walker=document.createTreeWalker(document.body,4);
  let node;
  while((node=walker.nextNode())){
    if(node.parentElement.closest('#menu-count,#mobile-count,#item-form-title,#save-item'))continue;
    const kn=node.nodeValue.trim(), en=STATIC_TRANSLATIONS[kn];
    if(en)staticText.push([node,node.nodeValue,node.nodeValue.replace(kn,en)]);
  }
  document.querySelectorAll('[aria-label],[placeholder]').forEach(el=>{
    for(const attr of ['aria-label','placeholder']){
      const kn=el.getAttribute(attr),en=STATIC_TRANSLATIONS[kn];
      if(en)staticAttrs.push([el,attr,kn,en]);
    }
  });
}
function applyLanguage(){
  if(document.documentElement)document.documentElement.lang=language;
  document.title=t('Fusion Taste Cloud Kitchen | ಶುದ್ಧ ಸಸ್ಯಾಹಾರಿ','Fusion Taste Cloud Kitchen | Pure vegetarian');
  staticText.forEach(([node,kn,en])=>node.nodeValue=t(kn,en));
  staticAttrs.forEach(([el,attr,kn,en])=>el.setAttribute(attr,t(kn,en)));
  const btn=$('language-toggle');
  btn.textContent=t('English','ಕನ್ನಡ');
  if(btn.setAttribute){btn.setAttribute('lang',t('en','kn'));btn.setAttribute('aria-label',t('Switch to English','ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಿ'));}
  if(document.querySelector){const meta=document.querySelector('meta[name="description"]');if(meta)meta.content=t('Fusion Taste Cloud Kitchen — ಶುದ್ಧ ಸಸ್ಯಾಹಾರಿ ಉತ್ತರ ಕರ್ನಾಟಕದ ಊಟ ಮತ್ತು ತಿಂಡಿ. WhatsApp ಮೂಲಕ ಆರ್ಡರ್ ಮಾಡಿ.','Fusion Taste Cloud Kitchen — pure vegetarian North Karnataka meals and snacks. Order on WhatsApp.');}
  updateFormLabels();
  $('admin-status').textContent='';
  refresh();
}
function setLanguage(next){language=next==='en'?'en':'kn';try{localStorage.setItem(languageKey,language);}catch{}applyLanguage();}
const menuKey = 'fusion-taste-menu-preview-v2';
const CATEGORIES=[
  ['breakfast','ಬೆಳಗಿನ ತಿಂಡಿ','Morning tiffin'],
  ['lunch','ಮಧ್ಯಾಹ್ನದ ಊಟ','Afternoon meals'],
  ['snacks','ಸಂಜೆಯ ತಿಂಡಿಗಳು','Evening snacks'],
  ['combos','ಕಾಂಬೋಗಳು','Combos'],
  ['dinner','ರಾತ್ರಿಯ ಊಟ','Night meals']
];
const UNITS=[['full-plate','ಪೂರ್ಣ ಪ್ಲೇಟ್','Full plate'],['plate','ಪ್ಲೇಟ್','Plate'],['four','4 ತುಂಡುಗಳು','4 pieces'],['meal','ಒಂದು ಊಟ','One meal'],['combo','ಒಂದು ಕಾಂಬೋ','One combo']];
const categoryId=m=>CATEGORIES.some(x=>x[0]===m.category)?m.category:'breakfast';
const unitId=m=>UNITS.some(x=>x[0]===m.unit)?m.unit:'full-plate';
const categoryName=m=>{const x=CATEGORIES.find(x=>x[0]===categoryId(m));return t(x[1],x[2]);};
const unitName=m=>{const x=UNITS.find(x=>x[0]===unitId(m));return t(x[1],x[2]);};
const PHOTO_IDS=new Set(DEFAULT_MENU.map(m=>m.photo));
function withMetadata(m){const def=DEFAULT_MENU.find(x=>x.id===m.id);return {...m,category:m.category||def?.category||'breakfast',unit:m.unit||def?.unit||'full-plate',photo:m.photo||def?.photo||''};}
function mergePublished(data){const local=data.map(withMetadata);return [...local,...DEFAULT_MENU.filter(m=>!local.some(x=>x.id===m.id))];}

let publishedMenu = DEFAULT_MENU;
let MENU = DEFAULT_MENU.map(m=>({...m}));
function validMenu(data) {
  return Array.isArray(data)&&data.length>0&&data.every(m=>m&&typeof m.id==='string'&&/^[a-z0-9-]+$/.test(m.id)&&typeof m.name==='string'&&m.name.trim()&&m.name.length<=80&&typeof m.description==='string'&&m.description.length<=200&&(!('name_en' in m)||typeof m.name_en==='string'&&m.name_en.length<=80)&&(!('description_en' in m)||typeof m.description_en==='string'&&m.description_en.length<=200)&&(!m.category||CATEGORIES.some(x=>x[0]===m.category))&&(!m.unit||UNITS.some(x=>x[0]===m.unit))&&(!m.photo||PHOTO_IDS.has(m.photo))&&typeof m.price==='number'&&Number.isFinite(m.price)&&m.price>=1&&m.price<=99999)&&new Set(data.map(m=>m.id)).size===data.length;
}
function localizeLegacy(data){return data.map(m=>{const old=LEGACY_MENU.find(x=>x.id===m.id);const kn=DEFAULT_MENU.find(x=>x.id===m.id);if(!old||!kn)return m;const name=m.name===old.name?kn.name:m.name,description=m.description===old.description?kn.description:m.description;return {...m,name,description,name_en:m.name_en??(name===kn.name?old.name:''),description_en:m.description_en??(description===kn.description?old.description:'')};});}
function localMenu(){try{const local=JSON.parse(localStorage.getItem(menuKey)||'null');return validMenu(local)?mergePublished(localizeLegacy(local)):null;}catch{return null;}}
MENU=localMenu()||MENU;
const money=n=>'₹'+Number(n).toLocaleString('en-IN',{maximumFractionDigits:2});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const total=chosen=>Math.round(chosen.reduce((sum,m)=>sum+Math.round(m.price*100)*cart[m.id],0))/100;
const storageKey = 'fusion-taste-order-v1';
let cart = {};
try {
  const saved=JSON.parse(localStorage.getItem(storageKey)||'{}');
  for(const [id,q] of Object.entries(saved)){if(/^[a-z0-9-]+$/.test(id)&&Number.isInteger(q)&&q>0&&q<=99)cart[id]=q;}
} catch {}

const $=id=>document.getElementById(id);
const dialog=$('cart-dialog');
function cropImage(el, [x,y,w]){
  const img=document.createElement('img');
  img.src='./menu-poster.jpg';
  img.alt='';
  img.decoding='async';
  img.style.width=(1024/w*100)+'%';
  img.style.left=(-x/w*100)+'%';
  img.style.transform='translateY('+(-y/1536*100)+'%)';
  el.append(img);
}
document.querySelectorAll('[data-crop]').forEach(el=>cropImage(el,el.dataset.crop.split(',').map(Number)));
function control(id){
  const q=cart[id]||0;
  if(!q)return '<button class="add-button" type="button" data-change="1" data-id="'+id+'">'+t('ಸೇರಿಸಿ +','Add +')+'</button>';
  return '<div class="stepper"><button type="button" class="quantity-button" data-id="'+id+'" data-change="-1" aria-label="'+t('ಪ್ರಮಾಣ ಕಡಿಮೆ ಮಾಡಿ','Decrease quantity')+'">−</button><span>'+q+'</span><button type="button" class="quantity-button" data-id="'+id+'" data-change="1" aria-label="'+t('ಪ್ರಮಾಣ ಹೆಚ್ಚಿಸಿ','Increase quantity')+'" '+(q>=99?'disabled':'')+'>+</button></div>';
}
let selectedCategory='all',searchQuery='';
const PICK_IDS=['girmit','lunch-jolada-rotti','mirchi-bajji','idli'];
const SPECIAL_IDS=['bajji-girmit-mirchi','bajji-susala-kanda','samosa-kachori'];
function normalizeSearch(v){return String(v||'').normalize('NFKC').toLowerCase().trim();}
function matchingMenu(){const terms=normalizeSearch(searchQuery).split(/\s+/).filter(Boolean);return MENU.filter(m=>{
if(selectedCategory!=='all'&&categoryId(m)!==selectedCategory)return false;
const cat=CATEGORIES.find(c=>c[0]===categoryId(m))||[];
const extra=m.id.includes('jolada')?'jowar jolad roti rotti':m.id==='pohe'?'poha pohe avalakki':m.id==='susala'?'susla susala':m.id.includes('girmit')?'mandakki puffed rice':'';
return terms.every(term=>normalizeSearch([m.name,m.name_en,m.description,m.description_en,m.id.replace(/-/g,' '),...cat,extra].join(' ')).includes(term));});}
function renderFilters(){const f=$('filters'),left=f.scrollLeft||0;const cats=[['all','ಎಲ್ಲಾ','All'],...CATEGORIES.filter(c=>MENU.some(m=>categoryId(m)===c[0]))];f.innerHTML=cats.map(([id,kn,en])=>'<button type="button" class="category-chip theme-'+id+'" data-category="'+id+'" aria-pressed="'+(selectedCategory===id)+'">'+t(kn,en)+'</button>').join('')+'<a class="category-chip subscription-chip" href="#subscription">'+t('ಮಾಸಿಕ ಚಂದಾದಾರಿಕೆ','Monthly subscription')+'</a>';f.scrollLeft=left;}
function menuPhoto(m){const photo=m.photo||DEFAULT_MENU.find(x=>x.id===m.id)?.photo;if(!PHOTO_IDS.has(photo))return '<div class="item-photo photo-placeholder"><span class="veg-symbol" aria-hidden="true"><span></span></span></div>';return '<div class="item-photo"><img src="./food-'+photo+'.jpg" alt="'+esc(itemName(m))+'" loading="lazy" decoding="async" width="750" height="500"></div>';}
function itemCard(m,featured=false){const badge=m.bestSeller===true?'<span class="best-badge">'+t('ಹೆಚ್ಚು ಮಾರಾಟ','Best seller')+'</span>':'';return '<article class="item-card'+(featured?' featured-card':'')+'">'+menuPhoto(m)+badge+'<div class="item-body"><div class="item-category"><span class="veg-symbol" aria-label="'+t('ಸಸ್ಯಾಹಾರಿ','Vegetarian')+'"><span></span></span>'+esc(categoryName(m))+'</div><h4 class="item-name">'+esc(itemName(m))+'</h4><p class="item-desc">'+esc(itemDescription(m))+'</p><div class="item-bottom"><span class="price">'+money(m.price)+' <small>'+esc(unitName(m))+'</small></span><div data-controls="'+m.id+'">'+control(m.id)+'</div></div></div></article>';}
function renderFeatured(){const actual=MENU.filter(m=>m.bestSeller===true);const picks=actual.length?actual:PICK_IDS.map(id=>MENU.find(m=>m.id===id)).filter(Boolean);$('best-heading').textContent=actual.length?t('ಹೆಚ್ಚು ಮಾರಾಟವಾದ ತಿಂಡಿಗಳು','Best sellers'):t('ನಮ್ಮ ಆಯ್ಕೆ','Kitchen picks');$('best-grid').innerHTML=picks.map(m=>itemCard(m,true)).join('');$('special-grid').innerHTML=SPECIAL_IDS.map(id=>MENU.find(m=>m.id===id)).filter(Boolean).map(m=>itemCard(m,true)).join('');$('featured-sections').hidden=selectedCategory!=='all'||!!searchQuery.trim();}
function renderMenu(){const matching=matchingMenu();$('menu-count').textContent=matching.length+' '+t('ತಿಂಡಿಗಳು','items');$('search-empty').hidden=matching.length>0;$('clear-search').hidden=!searchQuery;$('all-menu-heading').hidden=selectedCategory!=='all'||!!searchQuery.trim();renderFilters();renderFeatured();$('menu-grid').innerHTML=CATEGORIES.map(([id,kn,en])=>{const items=matching.filter(m=>categoryId(m)===id);if(!items.length)return '';const heading=t(kn,en)+(id==='lunch'||id==='dinner'?' · '+t('ಉತ್ತರ ಕರ್ನಾಟಕದ ಊಟ','North Karnataka meals'):'');return '<section class="menu-group theme-'+id+'" id="menu-'+id+'"><div class="category-heading"><h3>'+heading+'</h3><span>'+items.length+' '+t('ತಿಂಡಿಗಳು','items')+'</span></div><div class="menu-grid">'+items.map(m=>itemCard(m)).join('')+'</div></section>';}).join('');}
$('food-search').addEventListener('input',e=>{searchQuery=e.target.value;renderMenu();});
$('clear-search').addEventListener('click',()=>{$('food-search').value='';searchQuery='';renderMenu();$('food-search').focus();});
$('filters').addEventListener('click',e=>{const b=e.target.closest('button[data-category]');if(!b)return;selectedCategory=b.dataset.category;renderMenu();if(document.querySelector)document.querySelector('#filters [data-category="'+selectedCategory+'"]')?.focus({preventScroll:true});});
function renderCart(){
  const chosen=MENU.filter(m=>cart[m.id]);
  const count=chosen.reduce((sum,m)=>sum+cart[m.id],0);
  $('cart-count').textContent=count;
  $('mobile-total').textContent=money(total(chosen));
  $('cart-total').hidden=!count;
  $('cart-total').textContent=t('ತಿಂಡಿಯ ಒಟ್ಟು ದರ: ','Food subtotal: ')+money(total(chosen));
  $('mobile-count').textContent=count+' '+t('ತಿಂಡಿಗಳು','items');
  $('mobile-cart').hidden=count===0;
  $('cart-items').innerHTML=chosen.length?chosen.map(m=>'<div class="cart-item"><div><strong>'+esc(itemName(m))+'</strong><small>'+esc(categoryName(m))+' · '+esc(unitName(m))+'</small><small>'+money(m.price)+' × '+cart[m.id]+' = '+money(m.price*cart[m.id])+'</small></div>'+control(m.id)+'</div>').join(''):'<div class="empty-cart"><strong>'+t('ನಿಮ್ಮ ಆರ್ಡರ್ ಖಾಲಿಯಾಗಿದೆ.','Your order is empty.')+'</strong><p>'+t('ತಿಂಡಿಗಳ ಪಟ್ಟಿಯಿಂದ ನಿಮಗೆ ಬೇಕಾದ ತಿಂಡಿ ಸೇರಿಸಿ.','Add your favourites from the menu.')+'</p></div>';
  $('order-form').hidden=chosen.length===0;
  document.querySelectorAll('[data-controls]').forEach(el=>el.innerHTML=control(el.dataset.controls));
}
function change(id,delta){
  const item=MENU.find(m=>m.id===id);
  if(!item)return;
  const q=Math.max(0,Math.min(99,(cart[id]||0)+delta));
  if(q)cart[id]=q;else delete cart[id];
  try{localStorage.setItem(storageKey,JSON.stringify(cart));}catch{}
  const focus=document.activeElement,focused=focus?.dataset?.id===id?focus.dataset.change:null,scope=focus?.closest?.('.item-card,.cart-item'),container=scope?.parentElement,position=scope&&container?[...container.children].indexOf(scope):-1;
  renderCart();
  const nextScope=position>=0?container?.children[position]:null;
  if(focused&&nextScope){const buttons=[...nextScope.querySelectorAll('[data-id="'+id+'"]')];(buttons.find(el=>el.dataset.change===focused&&!el.disabled)||buttons[0])?.focus({preventScroll:true});}
  for(const el of document.querySelectorAll('[data-controls="'+id+'"]')){el.classList?.remove('cart-pop');void el.offsetWidth;el.classList?.add('cart-pop');}
  $('announcement').textContent=itemName(item)+': '+q+t(' ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ',' selected');
}
document.addEventListener('click',event=>{
  const b=event.target.closest('button[data-change]');
  if(b){const id=b.dataset.id,delta=Number(b.dataset.change);change(id,delta);return;}

});
function openCart(){if(!dialog.open){dialog.showModal();document.body.style.overflow='hidden';$('close-cart').focus();}}
$('open-cart').addEventListener('click',openCart);
$('mobile-open').addEventListener('click',openCart);
$('floating-whatsapp').addEventListener('click',()=>{if(MENU.some(m=>cart[m.id]))openCart();else window.open('https://wa.me/'+PHONE,'_blank','noopener,noreferrer');});
$('close-cart').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{document.body.style.overflow='';});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();}});
$('customer-phone').addEventListener('input',()=>{$('phone-error').hidden=true;$('customer-phone').removeAttribute?.('aria-invalid');});
$('fulfilment').addEventListener('change',()=>{
  const delivery=$('fulfilment').value==='Delivery';
  $('area-label').hidden=!delivery;
  $('area').required=delivery;
});
$('order-form').addEventListener('submit',e=>{
  e.preventDefault();
  const chosen=MENU.filter(m=>cart[m.id]);
  if(!chosen.length)return;
  const name=$('customer-name').value.trim();
  if(!name){$('customer-name').focus();return;}
  const phone=$('customer-phone').value.trim();
  const digits=phone.replace(/[^0-9]/g,'');
  const validPhone=/^\+?[0-9 ()-]+$/.test(phone)&&digits.length>=10&&digits.length<=15;
  $('phone-error').hidden=validPhone;
  if(!validPhone){$('customer-phone').setAttribute?.('aria-invalid','true');$('customer-phone').focus();return;}
  $('customer-phone').removeAttribute?.('aria-invalid');
  const fulfilment=$('fulfilment').value;
  const area=$('area').value.trim();
  if(fulfilment==='Delivery'&&!area){$('area').focus();return;}
  const lines=[t('ನಮಸ್ಕಾರ Fusion Taste! ನಾನು ಕೆಳಗಿನ ತಿಂಡಿಗಳನ್ನು ಆರ್ಡರ್ ಮಾಡಲು ಬಯಸುತ್ತೇನೆ.','Hello Fusion Taste! I would like to order the following items.'),'',t('*ಆರ್ಡರ್ ವಿವರಗಳು:*','*Order details:*'),...chosen.map(m=>'- '+itemName(m)+' x '+cart[m.id]+' ('+categoryName(m)+' · '+unitName(m)+') @ '+money(m.price)+' = '+money(m.price*cart[m.id])),'',t('ತಿಂಡಿಯ ಒಟ್ಟು ದರ: ','Food subtotal: ')+money(total(chosen)),'',t('ಹೆಸರು: ','Name: ')+name,t('ಮೊಬೈಲ್ ಸಂಖ್ಯೆ: ','Mobile number: ')+phone,t('ಪಡೆಯುವ ವಿಧಾನ: ','Fulfilment: ')+({'Delivery':t('ಮನೆಗೆ ವಿತರಣೆ','Delivery'),'Pickup':t('ನೀವೇ ಬಂದು ಪಡೆಯುವುದು','Pickup'),'Discuss with kitchen':t('ಅಡುಗೆಮನೆಯೊಂದಿಗೆ ಚರ್ಚಿಸಿ','Discuss with kitchen')}[fulfilment]||fulfilment)];
  if(fulfilment==='Delivery')lines.push(t('ವಿತರಣೆಯ ಪ್ರದೇಶ/ವಿಳಾಸ: ','Delivery area/address: ')+area);
  const notes=$('notes').value.trim();if(notes)lines.push(t('ಸೂಚನೆಗಳು: ','Notes: ')+notes);
  lines.push('',t('ದಯವಿಟ್ಟು ಲಭ್ಯತೆ, ದರ, ವಿತರಣೆ ಮತ್ತು ಒಟ್ಟು ಮೊತ್ತವನ್ನು ಖಚಿತಪಡಿಸಿ. ಧನ್ಯವಾದಗಳು!','Please confirm availability, price, delivery and total. Thank you!'));
  const url='https://wa.me/'+PHONE+'?text='+encodeURIComponent(lines.join('\n'));
  window.open(url,'_blank','noopener,noreferrer');
  $('announcement').textContent=t('WhatsApp ನಲ್ಲಿ ನಿಮ್ಮ ಆರ್ಡರ್ ಸಿದ್ಧವಾಗಿದೆ. ದೃಢೀಕರಣಕ್ಕಾಗಿ ಸಂದೇಶ ಕಳುಹಿಸಿ.','Your WhatsApp order is ready. Send the message for confirmation.');
});
let editingId=null;
function refresh(){renderMenu();renderCart();renderAdmin();}
function renderAdmin(){
  $('admin-items').innerHTML=MENU.map(m=>'<div class="admin-row"><div><strong>'+esc(itemName(m))+'</strong><small>'+money(m.price)+' / '+esc(unitName(m))+' · '+esc(categoryName(m))+'</small></div><button class="button button-outline" type="button" data-edit="'+m.id+'">'+t('ತಿದ್ದುಪಡಿ','Edit')+'</button></div>').join('');
}
function updateFormLabels(){
  $('item-form-title').textContent=editingId?t('ತಿಂಡಿ / ದರ ತಿದ್ದುಪಡಿ','Edit item / price'):t('ಹೊಸ ತಿಂಡಿ ಸೇರಿಸಿ','Add new item');
  $('save-item').textContent=editingId?t('ಬದಲಾವಣೆ ಉಳಿಸಿ','Save changes'):t('ತಿಂಡಿ ಸೇರಿಸಿ','Add item');
}
function resetForm(){
  editingId=null;for(const id of ['item-name','item-name-en','item-description','item-description-en'])$(id).value='';
  $('item-best').checked=false;
  $('item-price').value='50';$('item-category').value='breakfast';$('item-unit').value='full-plate';updateFormLabels();$('cancel-edit').hidden=true;
}
function editItem(id){
  const m=MENU.find(x=>x.id===id);if(!m)return;
  $('item-best').checked=m.bestSeller===true;
  editingId=id;$('item-name').value=m.name;$('item-name-en').value=m.name_en||'';$('item-price').value=m.price;$('item-category').value=categoryId(m);$('item-unit').value=unitId(m);$('item-description').value=m.description;$('item-description-en').value=m.description_en||'';updateFormLabels();$('cancel-edit').hidden=false;$('item-name').focus();
}
function saveMenu(next){
  if(!validMenu(next))return false;
  try{localStorage.setItem(menuKey,JSON.stringify(next));}catch{$('admin-status').textContent=t('ಉಳಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ. ಬ್ರೌಸರ್ ಸಂಗ್ರಹಣೆ ಲಭ್ಯವಿಲ್ಲ.','Unable to save. Browser storage is unavailable.');return false;}
  MENU=next;
  refresh();return true;
}
$('item-form').addEventListener('submit',e=>{
  e.preventDefault();
  const name=$('item-name').value.trim(), price=Math.round(Number($('item-price').value)*100)/100, description=$('item-description').value.trim();
  if(!name||!Number.isFinite(price)||price<1||price>99999){$('admin-status').textContent=t('ಹೆಸರು ಮತ್ತು ಸರಿಯಾದ ದರ ನಮೂದಿಸಿ.','Enter a name and valid price.');return;}
  const id=editingId||'item-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);
  const item={...MENU.find(m=>m.id===id),id,name,price,description,category:$('item-category').value||'breakfast',unit:$('item-unit').value||'full-plate',name_en:$('item-name-en').value.trim(),description_en:$('item-description-en').value.trim(),bestSeller:$('item-best').checked===true};
  if(saveMenu(editingId?MENU.map(m=>m.id===id?item:m):[...MENU,item])){resetForm();$('admin-status').textContent=t('ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ. ಪ್ರಕಟಿಸಲು ರಫ್ತು ಮಾಡಿ.','Saved in this browser. Export to publish.');}
});
document.addEventListener('click',e=>{const b=e.target.closest('button[data-edit]');if(b)editItem(b.dataset.edit);});
$('open-admin').addEventListener('click',()=>{renderAdmin();$('admin-dialog').showModal();});
$('close-admin').addEventListener('click',()=>$('admin-dialog').close());
$('cancel-edit').addEventListener('click',resetForm);
$('reset-menu').addEventListener('click',()=>{
  if(!window.confirm(t('ಸ್ಥಳೀಯ ಬದಲಾವಣೆಗಳನ್ನು ರದ್ದುಮಾಡಿ ಪ್ರಕಟಿತ ಪಟ್ಟಿಯನ್ನು ಮರುಸ್ಥಾಪಿಸಬೇಕೇ?','Discard local changes and restore the published menu?')))return;
  try{localStorage.removeItem(menuKey);MENU=publishedMenu.map(m=>({...m}));resetForm();refresh();$('admin-status').textContent=t('ಪ್ರಕಟಿತ ಪಟ್ಟಿಯನ್ನು ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ.','Published menu restored.');}catch{$('admin-status').textContent=t('ಬ್ರೌಸರ್ ಸಂಗ್ರಹಣೆಯನ್ನು ಮರುಹೊಂದಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.','Unable to reset browser storage.');}
});
$('export-menu').addEventListener('click',()=>{
  const url=URL.createObjectURL(new Blob([JSON.stringify(MENU,null,2)+'\n'],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='menu.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
captureStatic();$('language-toggle').addEventListener('click',()=>setLanguage(t('en','kn')));$('subscription-enquiry').addEventListener('click',()=>{const msg=t('ನಮಸ್ಕಾರ Fusion Taste! ಉಚಿತ ಮನೆ ವಿತರಣೆಯೊಂದಿಗೆ ಬೆಳಗಿನ ನಾಷ್ಟಾ, ಮಧ್ಯಾಹ್ನದ ಊಟ ಮತ್ತು ರಾತ್ರಿ ಊಟದ ಮಾಸಿಕ ಚಂದಾದಾರಿಕೆಯ ದರ, ಮೆನು ಮತ್ತು ಸೇವೆಯ ವಿವರಗಳನ್ನು ತಿಳಿಸಿ.','Hello Fusion Taste! Please share pricing, menu and service details for monthly breakfast, lunch and dinner subscriptions with free home delivery.');window.open('https://wa.me/'+PHONE+'?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer');});applyLanguage();
if(typeof fetch==='function')fetch('./menu.json?v=fullmenu1',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Menu unavailable');return r.json();}).then(data=>{if(validMenu(data)){publishedMenu=mergePublished(localizeLegacy(data));if(!localMenu()){MENU=publishedMenu;refresh();}}}).catch(()=>{});



