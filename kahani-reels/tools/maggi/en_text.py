"""Switch the on-screen text of the two Maggi long pages to English (Hindi voice, English text, owner's rule for Money Secrets / Maggi).
python3 tools/maggi/en_text.py   (run in kahani-reels; rewrites the quoted strings, leaves WD() word needles in Hindi since they look up voice timings)"""
import re
Y = {
 "नीचे": "Down", "ऊपर": "Up", "यात्रा बंद": "YATRA CLOSED", "परमिट / अनुमति": "Permit / permission", "पैकेट ₹13": "Packet ₹13",
 "पहाड़ की चढ़ाई": "Steep climb", "घोड़े की पीठ": "On horseback", "बारिश का डर": "Fear of rain", "पहाड़ों वाली मैगी": "PAHADON WALI MAGGI",
 "का पूरा हिसाब": "the full maths", "हरीश": "Harish", "केदारनाथ के रास्ते पर घोड़ा चलाते हैं": "runs horses on the Kedarnath route",
 "स्टॉल का किराया": "Stall rent", "₹15,000 / महीना": "₹15,000 / month", "40 दुकानें · सब ₹50": "40 stalls · all ₹50",
 "नीचे: एक प्लेट की लागत": "Down: cost of one plate", "मैगी पैकेट (थोक)": "Maggi packet (wholesale)", "मक्खन": "Butter",
 "प्याज़, टमाटर, मिर्च": "Onion, tomato, chilli", "गैस": "Gas", "कागज़ का कटोरा + काँटा": "Paper bowl + fork", "पानी + बाक़ी": "Water + misc",
 "कुल लागत": "Total cost", "₹20 बचत": "₹20 margin", "हर महीने का खर्च (नीचे)": "Monthly costs (down)", "बिजली": "Electricity",
 "कुल": "Total", "800 प्लेट/महीना": "800 plates/month", "यानी खर्च निकालने को": "Just to cover costs", "27 प्लेट/दिन": "27 plates/day",
 "रोज़ कितनी प्लेट?": "Plates a day?", "कमला": "Kamla", "≈ ₹5,000 / महीना": "≈ ₹5,000 / month", "ताज़ा यात्री · 40 दुकानें": "Fresh pilgrims · 40 stalls",
 "लिनचोली": "Lincholi", "सबसे कड़ी चढ़ाई": "The hardest climb", "दुकानें कम": "Few shops", "ढुलाई": "Freight", "हर किलो": "Per kg",
 "एक प्लेट का वज़न": "Plate weight", "≈ 200 ग्राम": "≈ 200 g", "= हर प्लेट पर": "= per plate", "कूड़ा वापस नीचे": "Waste carried back down",
 "+ पानी छानना: ₹2": "+ water filtering: ₹2", "ऊपर: एक प्लेट की लागत": "Up: cost of one plate", "सामान (नीचे वाली लागत)": "Ingredients (same as down)",
 "खच्चर से ढुलाई": "Mule freight", "कूड़ा वापस + पानी": "Waste back + water", "₹60 बचत": "₹60 margin", "हर महीने का खर्च (ऊपर)": "Monthly costs (up)",
 "परमिट + जगह का किराया": "Permit + site rent", "हेल्पर (खाना-रहना समेत)": "Helper (with food & stay)", "तंबू, कंबल, राशन ढुलाई": "Tent, blankets, ration freight",
 "25 प्लेट/दिन": "25 plates/day", "नीचे चाहिए थीं 27, ऊपर सिर्फ़ 25": "Down needed 27, up only 25", "ऊपर मैगी महँगी क्यों?": "Why is Maggi costly up there?",
 "क्योंकि वहाँ पहुँचना महँगा है": "Because getting there is costly", "दुकान ऊपर: ₹60,000": "Shop carried up: ₹60,000", "कोई मोलभाव नहीं": "No bargaining",
 "बस: कितनी देर लगेगी?": "Only: how long will it take?", "अच्छे दिन: 150 प्लेट": "Good days: 150 plates", "अदरक वाली चाय": "Ginger tea",
 "₹30 − ₹10 = ₹20 · 60 कप/दिन": "₹30 − ₹10 = ₹20 · 60 cups/day", "मुफ़्त": "FREE", "गर्म पानी · ग्लूकोज़": "Hot water · glucose",
 "25 दिन बंद": "25 days closed", "यात्रा बंद, खर्च चालू": "Yatra closed, costs running", "₹45,000 / महीना": "₹45,000 / month", "नुकसान: ₹15,000": "Loss: ₹15,000",
 "मज़दूरों के लिए": "For the workers", "लागत के दाम पर": "At cost price", "सीज़न का हिसाब": "The season's maths",
 "बिक्री के दिन (5 महीने − 25 दिन)": "Selling days (5 months − 25)", "औसतन रोज़": "Average a day", "110 प्लेट": "110 plates",
 "चाय: 60 × ₹20 × 125": "Tea: 60 × ₹20 × 125", "कुल बचत": "Total margin", "खर्च घटाइए": "Minus the costs", "− 5 महीने × ₹45,000": "− 5 months × ₹45,000",
 "− दुकान ऊपर पहुँचाई": "− carrying the shop up", "− बारिश में ख़राब सामान": "− stock spoiled in the rain", "हाथ में": "In hand",
 "नीचे ≈ ₹25,000": "Down ≈ ₹25,000", "ऊपर ≈ ₹6,75,000": "Up ≈ ₹6,75,000", "अगले साल": "Next year", "4 दुकानदारों की अर्ज़ी": "4 new shop applications",
 "दाम सामान का नहीं,": "You don't pay for the food,", "मुश्किल का होता है": "you pay for the difficulty", "सबसे महँगी मैगी कितने की?": "Costliest Maggi you ate?",
 "जगह + दाम कमेंट में": "Place + price in comments", "केदारनाथ": "Kedarnath", "उत्तराखंड": "Uttarakhand", "नीचे ₹50, ऊपर ₹100": "₹50 DOWN, ₹100 UP",
 "लूट या हिसाब? 🤔": "LOOT OR MATHS? 🤔", "कमला का स्टॉल": "Kamla's stall", "नीचे ₹50 की प्लेट का हिसाब": "The ₹50 plate, down",
 "ऊपर ₹100 क्यों?": "Why ₹100 up?", "लिनचोली की दुकान": "The Lincholi shop", "बादल फटा": "The cloudburst", "सीज़न का असली हिसाब": "The real season maths", "सबक": "The lesson",
}
C = {
 "मेन्यू": "MENU", "चीज़ मैगी 150": "Cheese Maggi 150", "तंदूरी मैगी 180": "Tandoori Maggi 180", "पेरी-पेरी 170": "Peri-peri 170", "चाय / कॉफ़ी 40": "Tea / coffee 40",
 "मैगी": "MAGGI", "पहाड़ों वाला": "The mountain", "मैगी कैफ़े": "Maggi café", "पूरा हिसाब": "the full maths", "अमन · गुरुग्राम": "Aman · Gurugram",
 "सॉफ़्टवेयर · ₹70,000/महीना": "Software · ₹70,000/month", "रोहित": "Rohit", "होटल की रसोई में शेफ़": "Chef in a hotel kitchen", "कुल ₹12,00,000": "Total ₹12,00,000",
 "किराया": "Rent", "₹80,000 / महीना": "₹80,000 / month", "डिपॉज़िट ₹2,40,000": "Deposit ₹2,40,000", "फ़िट-आउट ₹4,00,000": "Fit-out ₹4,00,000",
 "लाइसेंस + काग़ज़": "Licence + papers", "कैफ़े खुलने से पहले": "Before the café opened", "डिपॉज़िट (3 महीने)": "Deposit (3 months)",
 "मेज़, सीटें, रसोई, लाइटें": "Tables, seats, kitchen, lights", "खुलने से पहले ख़र्च": "Spent before opening", "हाथ में बचे": "Left in hand",
 "चीज़ मैगी": "Cheese Maggi", "तंदूरी मैगी": "Tandoori Maggi", "पेरी-पेरी मैगी": "Peri-peri Maggi", "मसाला मैगी": "Masala Maggi", "+ 10 और…": "+ 10 more…",
 "पहाड़ी मैगी कैफ़े": "Pahadi Maggi Café", "पहली ग़लती?": "First mistake?", "एक ग्राहक का बिल": "One customer's bill", "≈ ₹180 (मैगी + चाय/कॉफ़ी)": "≈ ₹180 (Maggi + tea/coffee)",
 "एक ग्राहक का हिसाब": "Maths of one customer", "मैगी पैकेट": "Maggi packet", "चीज़ + मक्खन": "Cheese + butter", "सब्ज़ियाँ, सॉस, मसाले": "Veggies, sauce, spices",
 "गैस + धुलाई": "Gas + washing", "प्लेट की लागत": "Cost of a plate", "+ चाय / कॉफ़ी": "+ tea / coffee", "₹125 बचत": "₹125 margin", "सोने की खान?": "A gold mine?",
 "हर महीने का खर्च": "Monthly fixed costs", "दो हेल्पर": "Two helpers", "बिजली, गैस, हीटर": "Power, gas, heater", "इंटरनेट, सफ़ाई, बाक़ी": "Internet, cleaning, misc",
 "कुल": "Total", "मालिकों की तनख़्वाह": "Owners' salary", "रोज़ कितने ग्राहक चाहिए?": "Customers needed a day?", "≈ 1,040 / महीना": "≈ 1,040 / month",
 "÷ 30 दिन =": "÷ 30 days =", "35 ग्राहक / दिन": "35 customers / day", "जुलाई": "July", "आए": "Came", "पहाड़ पर मानसून": "Monsoon in the hills",
 "भूस्खलन · धुंध": "Landslides · fog", "टूरिस्ट लगभग ग़ायब": "Tourists almost gone", "घाटा ≈ ₹56,000/महीना": "Loss ≈ ₹56,000/month",
 "3 महीने: −₹1,70,000": "3 months: −₹1,70,000", "अक्टूबर": "October", "बस खर्च निकला": "Just covered costs", "सोमवार – शुक्रवार": "Monday – Friday",
 "कैफ़े लगभग ख़ाली": "Café almost empty", "हीटर का बिल 🔥": "The heater bill 🔥", "घाटा हर महीने": "Loss every month",
 "जुलाई −₹56,000": "Jul −₹56,000", "अगस्त −₹56,000": "Aug −₹56,000", "सितंबर −₹56,000": "Sep −₹56,000", "अक्टूबर ±0": "Oct ±0",
 "नवंबर −₹70,000": "Nov −₹70,000", "दिसंबर −₹70,000": "Dec −₹70,000", "जनवरी −₹70,000": "Jan −₹70,000", "बैंक": "BANK",
 "₹12 लाख → ₹1.5 लाख": "₹12 lakh → ₹1.5 lakh", "हर ग्राहक पर": "On every customer", "₹125 बचत ✓": "₹125 margin ✓", "दिक़्क़त मैगी में नहीं": "Maggi wasn't the problem",
 "साल भर: खर्च vs ग्राहक": "All year: costs vs customers", "ज फ़ म अ म ज ज अ स अ न द": "J F M A M J J A S O N D", "खर्च": "Costs", "ग्राहक": "Customers",
 "सौदा": "The deal", "3 साल का करार · 9 महीने किराया ₹50,000": "3-year lease · ₹50,000 rent for 9 months", "मकान मालिक मान गया ✓": "Landlord agreed ✓",
 "साल भर यहीं": "Here all year", "कैंपस · स्कूल · दफ़्तर · होटल स्टाफ़": "Campus · schools · offices · hotel staff", "12 महीने": "12 months",
 "कॉम्बो": "COMBO", "मैगी + चाय": "Maggi + tea", "हर ग्राहक पर बचत कम": "Smaller margin per customer", "₹75 · पर रोज़ आते हैं": "₹75 · but they come daily",
 "सर्दियों की रातें": "Winter nights", "होस्टलों तक डिलीवरी": "Delivery to hostels", "भीड़ वाले हफ़्ते": "Rush weeks", "एक और हेल्पर, दिहाड़ी पर": "One more helper, daily wage",
 "दूसरा साल: गर्मी (अप्रैल–जून)": "Year 2: summer (Apr–Jun)", "रोज़ औसतन": "Average a day", "110 ग्राहक": "110 customers", "− महीने का खर्च": "− monthly costs",
 "= हर महीने": "= every month", "3 महीने का मुनाफ़ा": "3-month profit", "बाक़ी 9 महीने": "The other 9 months", "लोकल 25 × ₹75": "Locals 25 × ₹75",
 "₹1,875/दिन": "₹1,875/day", "टूरिस्ट 15 × ₹125": "Tourists 15 × ₹125", "महीने की बचत": "Monthly margin", "− खर्च (नया किराया)": "− costs (new rent)",
 "पूरा दूसरा साल": "All of year 2", "मुनाफ़ा": "Profit", "हर दोस्त को": "Each friend gets", "नौकरी ₹8,40,000": "Job ₹8,40,000", "कैफ़े ₹4,40,000": "Café ₹4,40,000",
 "अब": "Now", "पूरे साल चलने वाला कैफ़े": "A café that runs all year", "पहले साल के ₹10 लाख": "Year 1's ₹10 lakh loss", "दूसरे साल में लगभग वापस": "almost recovered in year 2",
 "कैफ़े खोलने से पहले: 3 सवाल": "Before opening a café: 3 questions", "1. साल के कितने महीने ग्राहक आते हैं?": "1. How many months do customers come?",
 "2. रोज़ कितने ग्राहक चाहिए?": "2. How many customers a day to break even?", "3. कितने महीनों का पैसा हाथ में है?": "3. How many months of cash do you have?",
 "मैगी बेचना आसान,": "Selling Maggi is easy,", "पूरे साल कैफ़े चलाना मुश्किल": "running a café all year is hard", "सबसे अच्छी मैगी": "Best Maggi you've had?",
 "कहाँ खाई? कमेंट में": "Name the place below", "दिल्ली": "Delhi", "नैनीताल": "Nainital", "उत्तराखंड": "Uttarakhand", "पहाड़ों वाली मैगी": "PAHADON WALI MAGGI",
 "नौकरी छोड़ी, मैगी कैफ़े खोला": "QUIT THE JOB, OPENED A MAGGI CAFÉ", "₹12 लाख में से ₹10 लाख ख़त्म 😳": "₹10 LAKH OF ₹12 LAKH GONE 😳",
 "नौकरी छोड़ने का फ़ैसला": "Quitting the job", "खुलने से पहले का ख़र्च": "Cost before opening", "रोज़ कितने ग्राहक चाहिए": "Customers needed a day",
 "बरसात और सर्दी": "Monsoon and winter", "बचाने के तीन कदम": "Three steps to save it", "दूसरे साल का हिसाब": "Year 2 maths", "तीन सवाल": "Three questions",
}
import sys
for f, D in [("money-maggi-yatra-long.html", Y), ("money-maggi-cafe-long.html", C)]:
    s = open(f).read(); i = s.index('<script type="module">'); head, body = s[:i], s[i:]; miss = set()
    def sub(m):
        if m.group(1): return m.group(0)
        v = m.group(2)
        if not re.search("[\u0900-\u097F]", v): return m.group(0)
        if v in D: return '"' + D[v] + '"'
        miss.add(v); return m.group(0)
    body = re.sub(r'(WD\(\d+, )?"([^"\n]*)"', sub, body)
    open(f, "w").write(head + body); print(f, "missing:", miss)
