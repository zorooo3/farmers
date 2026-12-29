/*
 * All text in FarmEazy. Each line is  'key': [English, Hindi, Kannada].
 * {curly} parts are filled in by the page. Keep all three languages on every line:
 * tests/test.js fails if one is missing or if English letters slip into Hindi or Kannada.
 */
(function (root) {
  'use strict';

  var LANGS = ['en', 'hi', 'kn'];
  var LANG_NAMES = { en: 'English', hi: 'हिन्दी', kn: 'ಕನ್ನಡ' };

  var TEXT = {
    /* ---------- Common ---------- */
    'common.listen': ['Listen', 'सुनें', 'ಕೇಳಿ'],
    'common.stop': ['Stop', 'बंद करें', 'ನಿಲ್ಲಿಸಿ'],
    'common.sample': ['Sample data', 'नमूना डेटा', 'ಮಾದರಿ ಮಾಹಿತಿ'],
    'common.language': ['Change language', 'भाषा बदलें', 'ಭಾಷೆ ಬದಲಿಸಿ'],
    'common.skip': ['Skip to main part', 'सीधे मुख्य भाग पर जाएं', 'ಮುಖ್ಯ ಭಾಗಕ್ಕೆ ಹೋಗಿ'],
    'common.notSaved': [
      'This phone is not letting us save. Your orders and needs will go away when you close this page.',
      'इस फोन में जानकारी सेव नहीं हो रही है। पेज बंद करने पर आपके ऑर्डर और जरूरतें चली जाएंगी।',
      'ಈ ಫೋನ್‌ನಲ್ಲಿ ಮಾಹಿತಿ ಉಳಿಯುತ್ತಿಲ್ಲ. ಈ ಪುಟ ಮುಚ್ಚಿದರೆ ನಿಮ್ಮ ಆರ್ಡರ್‌ಗಳು ಮತ್ತು ಬೇಡಿಕೆಗಳು ಹೋಗುತ್ತವೆ.'
    ],

    /* ---------- Units ---------- */
    'unit.quintal': ['quintal', 'क्विंटल', 'ಕ್ವಿಂಟಾಲ್'],
    'unit.quintals': ['quintals', 'क्विंटल', 'ಕ್ವಿಂಟಾಲ್'],
    'unit.km': ['{n} km', '{n} किमी', '{n} ಕಿ.ಮೀ'],
    'unit.away': ['{n} km away', '{n} किमी दूर', '{n} ಕಿ.ಮೀ ದೂರ'],
    'unit.perQuintal': ['{amt} per quintal', '{amt} प्रति क्विंटल', 'ಕ್ವಿಂಟಾಲ್‌ಗೆ {amt}'],
    'unit.rupees': ['{n} rupees', '{n} रुपये', '{n} ರೂಪಾಯಿ'],
    'unit.range': ['{low} to {high}', '{low} से {high}', '{low} ರಿಂದ {high}'],

    /* ---------- Home ---------- */
    'home.sell': ['Sell my crop', 'मेरी फसल बेचें', 'ನನ್ನ ಬೆಳೆ ಮಾರಿ'],
    'home.transport': ['Transport and storage', 'गाड़ी और गोदाम', 'ಸಾಗಣೆ ಮತ್ತು ಗೋದಾಮು'],
    'home.orders': ['My orders', 'मेरे ऑर्डर', 'ನನ್ನ ಆರ್ಡರ್‌ಗಳು'],

    /* ---------- Sell: questions ---------- */
    'sell.cropTitle': ['Which crop?', 'कौन सी फसल?', 'ಯಾವ ಬೆಳೆ?'],
    'sell.cropHelp': ['Touch your crop', 'अपनी फसल छुएं', 'ನಿಮ್ಮ ಬೆಳೆಯನ್ನು ಒತ್ತಿ'],
    'sell.qtyTitle': ['How much?', 'कितनी फसल है?', 'ಎಷ್ಟು ಇದೆ?'],
    'sell.qtyHelp': ['1 quintal = 100 kg', '1 क्विंटल = 100 किलो', '1 ಕ್ವಿಂಟಾಲ್ = 100 ಕೆಜಿ'],
    'sell.qtyLabel': ['Quantity in quintals', 'कितने क्विंटल', 'ಎಷ್ಟು ಕ್ವಿಂಟಾಲ್'],
    'sell.less': ['1 quintal less', '1 क्विंटल कम करें', '1 ಕ್ವಿಂಟಾಲ್ ಕಡಿಮೆ ಮಾಡಿ'],
    'sell.more': ['1 quintal more', '1 क्विंटल बढ़ाएं', '1 ಕ್ವಿಂಟಾಲ್ ಹೆಚ್ಚಿಸಿ'],
    'sell.qtyError': ['Enter a quantity from 1 to 100', '1 से 100 के बीच की संख्या लिखें', '1 ರಿಂದ 100 ರ ಒಳಗೆ ಸಂಖ್ಯೆ ಬರೆಯಿರಿ'],
    'sell.qualityTitle': ['What quality?', 'फसल कैसी है?', 'ಬೆಳೆಯ ಗುಣಮಟ್ಟ ಹೇಗಿದೆ?'],
    'sell.qualityHelp': ['Choose the one closest to your crop', 'जो आपकी फसल जैसी हो, वह चुनें', 'ನಿಮ್ಮ ಬೆಳೆಗೆ ಹೊಂದುವುದನ್ನು ಆರಿಸಿ'],
    'sell.placeTitle': ['Where are you?', 'आप कहां हैं?', 'ನೀವು ಎಲ್ಲಿದ್ದೀರಿ?'],
    'sell.placeHelp': ['Choose your district', 'अपना जिला चुनें', 'ನಿಮ್ಮ ಜಿಲ್ಲೆ ಆರಿಸಿ'],

    'quality.good': ['Good', 'अच्छी', 'ಚೆನ್ನಾಗಿದೆ'],
    'quality.goodHelp': ['Fresh, clean and all alike', 'ताजी, साफ और एक जैसी', 'ತಾಜಾ, ಸ್ವಚ್ಛ, ಎಲ್ಲವೂ ಒಂದೇ ರೀತಿ'],
    'quality.medium': ['Medium', 'ठीक-ठाक', 'ಸಾಧಾರಣ'],
    'quality.mediumHelp': ['A few marks, mixed sizes', 'थोड़े दाग, छोटी-बड़ी मिली हुई', 'ಸ್ವಲ್ಪ ಕಲೆ, ಚಿಕ್ಕದು ದೊಡ್ಡದು ಬೆರೆತಿದೆ'],
    'quality.low': ['Low', 'कमजोर', 'ಕಡಿಮೆ'],
    'quality.lowHelp': ['Many marks, damp or damaged', 'ज्यादा दाग, नमी या खराबी', 'ತುಂಬಾ ಕಲೆ, ತೇವ ಅಥವಾ ಹಾಳಾಗಿದೆ'],

    /* ---------- Results ---------- */
    'results.title': ['Best places to sell', 'बेचने की सबसे अच्छी जगहें', 'ಮಾರಲು ಉತ್ತಮ ಜಾಗಗಳು'],
    'results.smart': ['Smart recommendation', 'समझदार सलाह', 'ಜಾಣ ಸಲಹೆ'],
    'results.best': ['Best choice', 'सबसे अच्छा विकल्प', 'ಉತ್ತಮ ಆಯ್ಕೆ'],
    'results.money': ['Money in your hand', 'हाथ में आने वाला पैसा', 'ಕೈಗೆ ಸಿಗುವ ಹಣ'],
    'results.expected': ['It may be {range}', '{range} तक हो सकता है', '{range} ವರೆಗೆ ಆಗಬಹುದು'],
    'results.why': ['Why this one?', 'यही क्यों?', 'ಇದೇ ಏಕೆ?'],
    'results.lesson': [
      'The highest price is not always the highest profit.',
      'सबसे ऊंचा भाव मतलब सबसे ज्यादा कमाई, यह जरूरी नहीं।',
      'ಹೆಚ್ಚು ಬೆಲೆ ಅಂದರೆ ಯಾವಾಗಲೂ ಹೆಚ್ಚು ಲಾಭ ಅಲ್ಲ.'
    ],
    'results.highestPrice': ['Highest price', 'सबसे ऊंचा भाव', 'ಅತಿ ಹೆಚ್ಚು ಬೆಲೆ'],
    'results.lessThanBest': ['{amt} less in your hand', 'हाथ में {amt} कम आएगा', 'ಕೈಗೆ {amt} ಕಡಿಮೆ ಸಿಗುತ್ತದೆ'],
    'results.almostSame': ['Almost the same money as the best choice', 'पैसा लगभग सबसे अच्छे विकल्प जितना ही', 'ಉತ್ತಮ ಆಯ್ಕೆಯಷ್ಟೇ ಹಣ ಸಿಗುತ್ತದೆ'],
    'results.loss': ['This would be a loss of {amt}', 'इसमें {amt} का घाटा होगा', 'ಇದರಲ್ಲಿ {amt} ನಷ್ಟ ಆಗುತ್ತದೆ'],
    'results.allLossTitle': ['Do not sell this way today', 'आज इस तरह न बेचें', 'ಇವತ್ತು ಹೀಗೆ ಮಾರಬೇಡಿ'],
    'results.allLoss': [
      'For this quantity, the costs are more than the crop value at every place. Try a bigger quantity or sell together with neighbours.',
      'इतनी फसल पर हर जगह खर्चा कमाई से ज्यादा है। ज्यादा फसल के साथ देखें या पड़ोसियों के साथ मिलकर बेचें।',
      'ಇಷ್ಟು ಬೆಳೆಗೆ ಎಲ್ಲಾ ಕಡೆ ಖರ್ಚೇ ಹೆಚ್ಚು. ಹೆಚ್ಚು ಬೆಳೆ ಸೇರಿಸಿ ನೋಡಿ ಅಥವಾ ಅಕ್ಕಪಕ್ಕದವರ ಜೊತೆ ಒಟ್ಟಾಗಿ ಮಾರಿ.'
    ],
    'results.changeQty': ['Change quantity', 'मात्रा बदलें', 'ಪ್ರಮಾಣ ಬದಲಿಸಿ'],
    'results.sellHere': ['Sell to this buyer', 'इस खरीदार को बेचें', 'ಈ ಖರೀದಿದಾರರಿಗೆ ಮಾರಿ'],

    'reason.both': [
      'This buyer pays {amt} less per quintal, but you save more on transport and commission.',
      'यह खरीदार हर क्विंटल पर {amt} कम देता है, लेकिन गाड़ी और कमीशन में आपकी उससे ज्यादा बचत होती है।',
      'ಇವರು ಕ್ವಿಂಟಾಲ್‌ಗೆ {amt} ಕಡಿಮೆ ಕೊಡುತ್ತಾರೆ. ಆದರೆ ಸಾಗಣೆ ಮತ್ತು ಕಮಿಷನ್‌ನಲ್ಲಿ ನಿಮಗೆ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚು ಉಳಿಯುತ್ತದೆ.'
    ],
    'reason.transport': [
      'This buyer pays {amt} less per quintal, but you save more on transport.',
      'यह खरीदार हर क्विंटल पर {amt} कम देता है, लेकिन गाड़ी के खर्चे में आपकी उससे ज्यादा बचत होती है।',
      'ಇವರು ಕ್ವಿಂಟಾಲ್‌ಗೆ {amt} ಕಡಿಮೆ ಕೊಡುತ್ತಾರೆ. ಆದರೆ ಸಾಗಣೆ ಖರ್ಚಿನಲ್ಲಿ ನಿಮಗೆ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚು ಉಳಿಯುತ್ತದೆ.'
    ],
    'reason.commission': [
      'This buyer pays {amt} less per quintal, but you save more on commission.',
      'यह खरीदार हर क्विंटल पर {amt} कम देता है, लेकिन कमीशन में आपकी उससे ज्यादा बचत होती है।',
      'ಇವರು ಕ್ವಿಂಟಾಲ್‌ಗೆ {amt} ಕಡಿಮೆ ಕೊಡುತ್ತಾರೆ. ಆದರೆ ಕಮಿಷನ್‌ನಲ್ಲಿ ನಿಮಗೆ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚು ಉಳಿಯುತ್ತದೆ.'
    ],
    'reason.highest': [
      'This place has the best price, and you still keep the most money after all costs.',
      'यहां भाव सबसे अच्छा है, और सारे खर्चे काटकर भी सबसे ज्यादा पैसा बचता है।',
      'ಇಲ್ಲಿ ಬೆಲೆ ಚೆನ್ನಾಗಿದೆ. ಎಲ್ಲಾ ಖರ್ಚು ಕಳೆದರೂ ಹೆಚ್ಚು ಹಣ ಉಳಿಯುತ್ತದೆ.'
    ],
    'reason.same': [
      'The price is the same as another place, but your costs are lower here.',
      'भाव दूसरी जगह जितना ही है, लेकिन यहां आपका खर्चा कम है।',
      'ಬೆಲೆ ಬೇರೆ ಕಡೆಯಷ್ಟೇ ಇದೆ. ಆದರೆ ಇಲ್ಲಿ ನಿಮ್ಮ ಖರ್ಚು ಕಡಿಮೆ.'
    ],
    'reason.demand': [
      'Another place gives almost the same money, but this buyer needs your crop more.',
      'दूसरी जगह भी लगभग इतना ही पैसा है, लेकिन इस खरीदार को आपकी फसल की ज्यादा जरूरत है।',
      'ಬೇರೆ ಕಡೆಯೂ ಸುಮಾರು ಇಷ್ಟೇ ಹಣ. ಆದರೆ ಇವರಿಗೆ ನಿಮ್ಮ ಬೆಳೆ ಹೆಚ್ಚು ಬೇಕಾಗಿದೆ.'
    ],
    'reason.near': [
      'Another place gives almost the same money, but this one is closer to you.',
      'दूसरी जगह भी लगभग इतना ही पैसा है, लेकिन यह जगह आपके ज्यादा पास है।',
      'ಬೇರೆ ಕಡೆಯೂ ಸುಮಾರು ಇಷ್ಟೇ ಹಣ. ಆದರೆ ಈ ಜಾಗ ನಿಮಗೆ ಹತ್ತಿರ.'
    ],

    /* ---------- How we calculated ---------- */
    'calc.cropValue': ['Crop value', 'फसल की कीमत', 'ಬೆಳೆಯ ಬೆಲೆ'],
    'calc.qualityCut': ['{quality} quality: {pct}% of full price', '{quality} फसल: पूरे भाव का {pct}%', 'ಗುಣಮಟ್ಟ {quality}: ಪೂರ್ತಿ ಬೆಲೆಯ {pct}%'],
    'calc.transport': ['Transport', 'गाड़ी का खर्चा', 'ಸಾಗಣೆ ಖರ್ಚು'],
    'calc.commission': ['Commission', 'कमीशन', 'ಕಮಿಷನ್'],
    'calc.loading': ['Loading', 'लदाई', 'ಲೋಡಿಂಗ್ ಕೂಲಿ'],
    'calc.minus': ['minus', 'घटाएं', 'ಕಳೆಯಿರಿ'],

    /* ---------- Sell now or wait ---------- */
    'wait.title': ['Sell now or wait?', 'अभी बेचें या रुकें?', 'ಈಗಲೇ ಮಾರುವುದಾ, ಕಾಯುವುದಾ?'],
    'wait.adviceNow': ['Sell now', 'अभी बेचें', 'ಈಗಲೇ ಮಾರಿ'],
    'wait.adviceWait': ['Wait', 'रुकें', 'ಕಾಯಿರಿ'],
    'wait.today': ['If you sell today', 'आज बेचने पर', 'ಇವತ್ತು ಮಾರಿದರೆ'],
    'wait.later': ['If you store for {n} days', '{n} दिन गोदाम में रखने पर', '{n} ದಿನ ಗೋದಾಮಿನಲ್ಲಿ ಇಟ್ಟರೆ'],
    'wait.whyNow': [
      'After storage cost and spoiled crop, waiting does not bring enough extra money.',
      'गोदाम का खर्चा और खराब हुई फसल काटकर, रुकने से खास फायदा नहीं है।',
      'ಗೋದಾಮಿನ ಖರ್ಚು ಮತ್ತು ಹಾಳಾಗುವ ಬೆಳೆ ಕಳೆದರೆ, ಕಾಯುವುದರಿಂದ ಹೆಚ್ಚು ಲಾಭ ಇಲ್ಲ.'
    ],
    'wait.whyWait': [
      'The price has been going up. You may get about {amt} more, after storage cost and spoiled crop.',
      'भाव बढ़ रहा है। गोदाम का खर्चा और खराब फसल काटकर भी लगभग {amt} ज्यादा मिल सकते हैं।',
      'ಬೆಲೆ ಏರುತ್ತಿದೆ. ಗೋದಾಮಿನ ಖರ್ಚು ಮತ್ತು ಹಾಳಾಗುವ ಬೆಳೆ ಕಳೆದರೂ ಸುಮಾರು {amt} ಹೆಚ್ಚು ಸಿಗಬಹುದು.'
    ],
    'wait.note': [
      'This is only a guess from last week. The price can also fall.',
      'यह पिछले हफ्ते के भाव से लगाया अंदाजा है। भाव गिर भी सकता है।',
      'ಇದು ಕಳೆದ ವಾರದ ಬೆಲೆ ನೋಡಿ ಮಾಡಿದ ಅಂದಾಜು. ಬೆಲೆ ಇಳಿಯಲೂಬಹುದು.'
    ],

    /* ---------- Sell together ---------- */
    'group.title': ['Sell together', 'मिलकर बेचें', 'ಒಟ್ಟಾಗಿ ಮಾರಿ'],
    'group.needs': ['Needs a group', 'समूह चाहिए', 'ಗುಂಪು ಬೇಕು'],
    'group.text': [
      '{buyer} buys only {min} or more. You have {have}.',
      '{buyer} कम से कम {min} ही खरीदता है। आपके पास {have} है।',
      '{buyer} ಕನಿಷ್ಠ {min} ಮಾತ್ರ ಕೊಳ್ಳುತ್ತದೆ. ನಿಮ್ಮ ಹತ್ತಿರ {have} ಇದೆ.'
    ],
    'group.you': ['You', 'आप', 'ನೀವು'],
    'group.others': ['Nearby farmers or a farmer group (FPO)', 'पास के किसान या किसान समूह', 'ಅಕ್ಕಪಕ್ಕದ ರೈತರು ಅಥವಾ ರೈತರ ಸಂಘ'],
    'group.share': ['Your share may be', 'आपका हिस्सा हो सकता है', 'ನಿಮ್ಮ ಪಾಲು ಇಷ್ಟು ಆಗಬಹುದು'],
    'group.more': ['About {amt} more than selling alone', 'अकेले बेचने से लगभग {amt} ज्यादा', 'ಒಬ್ಬರೇ ಮಾರುವುದಕ್ಕಿಂತ ಸುಮಾರು {amt} ಹೆಚ್ಚು'],
    'group.notMore': ['Today, selling alone gives you more', 'आज अकेले बेचने में ज्यादा पैसा है', 'ಇವತ್ತು ಒಬ್ಬರೇ ಮಾರಿದರೆ ಹೆಚ್ಚು ಹಣ ಸಿಗುತ್ತದೆ'],

    /* ---------- Confirm and orders ---------- */
    'confirm.title': ['Is this correct?', 'क्या यह सही है?', 'ಇದು ಸರಿ ಇದೆಯಾ?'],
    'confirm.button': ['Yes, confirm order', 'हां, ऑर्डर पक्का करें', 'ಹೌದು, ಆರ್ಡರ್ ಖಚಿತ ಮಾಡಿ'],
    'confirm.note': [
      'This is a demo. No real buyer is called and no money moves.',
      'यह सिर्फ दिखाने के लिए है। किसी असली खरीदार को खबर नहीं जाएगी और कोई पैसा नहीं कटेगा।',
      'ಇದು ತೋರಿಸಲು ಮಾತ್ರ. ನಿಜವಾದ ಖರೀದಿದಾರರಿಗೆ ಸುದ್ದಿ ಹೋಗುವುದಿಲ್ಲ, ಹಣವೂ ಹೋಗುವುದಿಲ್ಲ.'
    ],
    'field.crop': ['Crop', 'फसल', 'ಬೆಳೆ'],
    'field.quantity': ['Quantity', 'मात्रा', 'ಪ್ರಮಾಣ'],
    'field.quality': ['Quality', 'कैसी है', 'ಗುಣಮಟ್ಟ'],
    'field.place': ['Your district', 'आपका जिला', 'ನಿಮ್ಮ ಜಿಲ್ಲೆ'],
    'field.buyer': ['Buyer', 'खरीदार', 'ಖರೀದಿದಾರರು'],
    'field.price': ['Price', 'भाव', 'ಬೆಲೆ'],
    'field.distance': ['Distance', 'दूरी', 'ದೂರ'],

    'orders.empty': ['No orders yet', 'अभी कोई ऑर्डर नहीं है', 'ಇನ್ನೂ ಯಾವ ಆರ್ಡರ್ ಇಲ್ಲ'],
    'orders.emptyHelp': ['Sell a crop and you can follow it here.', 'फसल बेचें, फिर यहां देखें कि काम कहां तक पहुंचा।', 'ಬೆಳೆ ಮಾರಿ, ಆಮೇಲೆ ಅದು ಎಲ್ಲಿವರೆಗೆ ಬಂತು ಎಂದು ಇಲ್ಲಿ ನೋಡಿ.'],
    'orders.number': ['Order {n}', 'ऑर्डर {n}', 'ಆರ್ಡರ್ {n}'],
    'orders.date': ['Date', 'तारीख', 'ದಿನಾಂಕ'],
    'orders.nextDemo': ['Demo: next step', 'डेमो: अगला कदम', 'ಡೆಮೊ: ಮುಂದಿನ ಹಂತ'],
    'orders.progress': ['Where is my order?', 'मेरा ऑर्डर कहां पहुंचा?', 'ನನ್ನ ಆರ್ಡರ್ ಎಲ್ಲಿದೆ?'],
    'step.confirmed': ['Order confirmed', 'ऑर्डर पक्का हुआ', 'ಆರ್ಡರ್ ಖಚಿತವಾಗಿದೆ'],
    'step.confirmedHelp': ['The buyer has your order', 'खरीदार को आपका ऑर्डर मिल गया', 'ಖರೀದಿದಾರರಿಗೆ ನಿಮ್ಮ ಆರ್ಡರ್ ತಲುಪಿದೆ'],
    'step.pickup': ['Pickup', 'गाड़ी फसल लेने आएगी', 'ಬೆಳೆ ಒಯ್ಯಲು ಗಾಡಿ'],
    'step.pickupHelp': ['A vehicle comes to take your crop', 'फसल तैयार रखें', 'ಬೆಳೆ ಸಿದ್ಧವಾಗಿ ಇಡಿ'],
    'step.check': ['Quality and weight check', 'क्वालिटी और तौल की जांच', 'ಗುಣಮಟ್ಟ ಮತ್ತು ತೂಕ ಪರೀಕ್ಷೆ'],
    'step.checkHelp': ['Stand near the scale and see the weight', 'कांटे के पास खड़े होकर तौल देखें', 'ತಕ್ಕಡಿ ಹತ್ತಿರ ನಿಂತು ತೂಕ ನೋಡಿ'],
    'step.payment': ['Payment', 'पैसा मिलना', 'ಹಣ ಪಾವತಿ'],
    'step.paymentHelp': ['The buyer sends your money', 'खरीदार आपका पैसा भेजता है', 'ಖರೀದಿದಾರರು ನಿಮ್ಮ ಹಣ ಕಳುಹಿಸುತ್ತಾರೆ'],
    'step.completed': ['Completed', 'काम पूरा', 'ಎಲ್ಲಾ ಮುಗಿದಿದೆ'],
    'step.completedHelp': ['Crop sold and money received', 'फसल बिक गई, पैसा मिल गया', 'ಬೆಳೆ ಮಾರಾಟ ಆಯ್ತು, ಹಣ ಬಂತು'],
    'state.done': ['Done', 'हो गया', 'ಆಯ್ತು'],
    'state.now': ['Now', 'अभी', 'ಈಗ'],
    'state.later': ['Later', 'बाद में', 'ಆಮೇಲೆ'],

    /* ---------- Prices ---------- */
    'prices.near': ['Near {place}', '{place} के पास', '{place} ಹತ್ತಿರ'],
    'trend.up': ['Going up', 'बढ़ रहा है', 'ಏರುತ್ತಿದೆ'],
    'trend.down': ['Going down', 'गिर रहा है', 'ಇಳಿಯುತ್ತಿದೆ'],
    'trend.steady': ['Steady', 'स्थिर है', 'ಹಾಗೇ ಇದೆ'],

    /* ---------- Transport and storage ---------- */
    'move.vehicles': ['Vehicles', 'गाड़ियां', 'ಗಾಡಿಗಳು'],
    'move.stores': ['Storage', 'गोदाम', 'ಗೋದಾಮುಗಳು'],
    'move.capacity': ['Holds up to', 'कितना आएगा', 'ಎಷ್ಟು ಹಿಡಿಯುತ್ತದೆ'],
    'move.vehicleCost': ['{base} + {rate} per km', '{base} + {rate} प्रति किमी', '{base} + ಕಿ.ಮೀಗೆ {rate}'],
    'move.storeCost': ['{rate} per quintal per day', '{rate} प्रति क्विंटल, हर दिन', 'ಕ್ವಿಂಟಾಲ್‌ಗೆ ದಿನಕ್ಕೆ {rate}'],
    'move.goodFor': ['Good for', 'किसके लिए अच्छा', 'ಯಾವುದಕ್ಕೆ ಒಳ್ಳೆಯದು'],
    'move.fits': ['Right size for your {qty}', 'आपकी {qty} फसल के लिए सही', 'ನಿಮ್ಮ {qty} ಬೆಳೆಗೆ ಸರಿಯಾದ ಗಾತ್ರ'],
    'move.note': ['These names are made up for the demo.', 'ये नाम सिर्फ दिखाने के लिए बनाए गए हैं।', 'ಈ ಹೆಸರುಗಳು ತೋರಿಸಲು ಮಾತ್ರ, ನಿಜವಲ್ಲ.'],
    'vehicle.small': ['Small pickup', 'छोटी पिकअप गाड़ी', 'ಚಿಕ್ಕ ಪಿಕಪ್ ಗಾಡಿ'],
    'vehicle.medium': ['Medium truck', 'मझोला ट्रक', 'ಮಧ್ಯಮ ಲಾರಿ'],
    'vehicle.large': ['Big truck', 'बड़ा ट्रक', 'ದೊಡ್ಡ ಲಾರಿ'],
    'store.cold': ['Cold storage', 'ठंडा गोदाम', 'ತಂಪು ಗೋದಾಮು'],
    'store.shed': ['Airy shed', 'हवादार गोदाम', 'ಗಾಳಿ ಆಡುವ ಗೋದಾಮು'],
    'store.dry': ['Dry storage', 'सूखा गोदाम', 'ಒಣ ಗೋದಾಮು'],
    'owner.blueElephant': ['Blue Elephant Vehicles', 'नीला हाथी गाड़ी सेवा', 'ನೀಲಿ ಆನೆ ಗಾಡಿ ಸೇವೆ'],
    'owner.happyWheel': ['Happy Wheel Transport', 'खुश पहिया गाड़ी सेवा', 'ಖುಷಿ ಚಕ್ರ ಸಾಗಣೆ'],
    'owner.strongOx': ['Strong Ox Trucks', 'मजबूत बैल ट्रक सेवा', 'ಬಲಶಾಲಿ ಎತ್ತು ಲಾರಿ ಸೇವೆ'],
    'owner.coolCloud': ['Cool Cloud Storage', 'ठंडा बादल गोदाम', 'ತಂಪು ಮೋಡ ಗೋದಾಮು'],
    'owner.airyRoof': ['Airy Roof Storage', 'हवादार छत गोदाम', 'ಗಾಳಿ ಮಾಡು ಗೋದಾಮು'],
    'owner.dryFloor': ['Dry Floor Storage', 'सूखा फर्श गोदाम', 'ಒಣ ನೆಲ ಗೋದಾಮು'],

    /* ---------- Crops, places, buyers ---------- */
    'crop.tomato': ['Tomato', 'टमाटर', 'ಟೊಮೇಟೊ'],
    'crop.onion': ['Onion', 'प्याज', 'ಈರುಳ್ಳಿ'],
    'crop.potato': ['Potato', 'आलू', 'ಆಲೂಗಡ್ಡೆ'],
    'crop.wheat': ['Wheat', 'गेहूं', 'ಗೋಧಿ'],
    'crop.paddy': ['Paddy', 'धान', 'ಭತ್ತ'],
    'crop.ragi': ['Ragi', 'रागी', 'ರಾಗಿ'],
    'crop.maize': ['Maize', 'मक्का', 'ಮೆಕ್ಕೆಜೋಳ'],
    'crop.chilli': ['Chilli', 'मिर्च', 'ಮೆಣಸಿನಕಾಯಿ'],

    'district.kolar': ['Kolar', 'कोलार', 'ಕೋಲಾರ'],
    'district.mandya': ['Mandya', 'मंड्या', 'ಮಂಡ್ಯ'],
    'district.belagavi': ['Belagavi', 'बेलगावी', 'ಬೆಳಗಾವಿ'],
    'district.raichur': ['Raichur', 'रायचूर', 'ರಾಯಚೂರು'],
    'district.karnal': ['Karnal', 'करनाल', 'ಕರ್ನಾಲ್'],
    'district.ludhiana': ['Ludhiana', 'लुधियाना', 'ಲುಧಿಯಾನ'],
    'district.agra': ['Agra', 'आगरा', 'ಆಗ್ರಾ'],
    'district.jaipur': ['Jaipur', 'जयपुर', 'ಜೈಪುರ'],

    'type.mandi': ['Mandi', 'मंडी', 'ಮಂಡಿ'],
    'type.company': ['Company', 'कंपनी', 'ಕಂಪನಿ'],
    'type.processor': ['Processor', 'कारखाना', 'ಕಾರ್ಖಾನೆ'],

    'buyer.bigBanyan': ['Big Banyan Mandi', 'बड़ा बरगद मंडी', 'ದೊಡ್ಡ ಆಲದಮರ ಮಂಡಿ'],
    'buyer.greenBasket': ['Green Basket Company', 'हरी टोकरी कंपनी', 'ಹಸಿರು ಬುಟ್ಟಿ ಕಂಪನಿ'],
    'buyer.redSoil': ['Red Soil Mandi', 'लाल मिट्टी मंडी', 'ಕೆಂಪು ಮಣ್ಣು ಮಂಡಿ'],
    'buyer.lotusLake': ['Lotus Lake Mandi', 'कमल झील मंडी', 'ಕಮಲದ ಕೆರೆ ಮಂಡಿ'],
    'buyer.blackSoil': ['Black Soil Mandi', 'काली मिट्टी मंडी', 'ಕಪ್ಪು ಮಣ್ಣು ಮಂಡಿ'],
    'buyer.stoneHill': ['Stone Hill Mandi', 'पत्थर पहाड़ी मंडी', 'ಕಲ್ಲು ಬೆಟ್ಟ ಮಂಡಿ'],
    'buyer.goldenGrain': ['Golden Grain Mill', 'सुनहरा दाना मिल', 'ಚಿನ್ನದ ಕಾಳು ಮಿಲ್'],
    'buyer.redSpoon': ['Red Spoon Sauce Factory', 'लाल चम्मच चटनी कारखाना', 'ಕೆಂಪು ಚಮಚ ಸಾಸ್ ಕಾರ್ಖಾನೆ'],
    'buyer.fullCart': ['Full Cart Company', 'भरी गाड़ी कंपनी', 'ತುಂಬಿದ ಗಾಡಿ ಕಂಪನಿ'],
    'buyer.fiveWells': ['Five Wells Mandi', 'पांच कुआं मंडी', 'ಐದು ಬಾವಿ ಮಂಡಿ'],
    'buyer.neemTree': ['Neem Tree Mandi', 'नीम पेड़ मंडी', 'ಬೇವಿನಮರ ಮಂಡಿ'],
    'buyer.oldBridge': ['Old Bridge Mandi', 'पुराना पुल मंडी', 'ಹಳೆ ಸೇತುವೆ ಮಂಡಿ'],
    'buyer.sandDune': ['Sand Dune Mandi', 'रेत टीला मंडी', 'ಮರಳು ದಿಬ್ಬ ಮಂಡಿ'],
    'buyer.morningSun': ['Morning Sun Company', 'सुबह का सूरज कंपनी', 'ಬೆಳಗಿನ ಸೂರ್ಯ ಕಂಪನಿ'],
    'buyer.whiteFlour': ['White Flour Mill', 'सफेद आटा मिल', 'ಬಿಳಿ ಹಿಟ್ಟು ಮಿಲ್'],
    'buyer.tastySnack': ['Tasty Snack Factory', 'चटपटा नाश्ता कारखाना', 'ರುಚಿ ತಿಂಡಿ ಕಾರ್ಖಾನೆ'],

    /* ---------- About ---------- */
    'about.intro': [
      'FarmEazy is a college project. It helps small farmers see how much money really reaches their hand.',
      'FarmEazy एक कॉलेज प्रोजेक्ट है। यह छोटे किसानों को दिखाता है कि असल में कितना पैसा हाथ में आएगा।',
      'FarmEazy ಒಂದು ಕಾಲೇಜು ಯೋಜನೆ. ನಿಜವಾಗಿ ಎಷ್ಟು ಹಣ ಕೈಗೆ ಸಿಗುತ್ತದೆ ಎಂದು ಇದು ಸಣ್ಣ ರೈತರಿಗೆ ತೋರಿಸುತ್ತದೆ.'
    ],
    'about.problemTitle': ['The problem', 'परेशानी क्या है', 'ಸಮಸ್ಯೆ ಏನು'],
    'about.problem': [
      'Farmers often sell where the price is highest. But a far mandi means more transport cost, and commission is cut too. So the farmer can earn less, even at a higher price.',
      'किसान अक्सर वहीं बेचते हैं जहां भाव सबसे ऊंचा हो। लेकिन दूर की मंडी में गाड़ी का खर्चा ज्यादा होता है और कमीशन भी कटता है। इसलिए ऊंचे भाव पर भी कमाई कम हो सकती है।',
      'ರೈತರು ಹೆಚ್ಚಾಗಿ ಹೆಚ್ಚು ಬೆಲೆ ಇರುವ ಕಡೆ ಮಾರುತ್ತಾರೆ. ಆದರೆ ದೂರದ ಮಂಡಿಗೆ ಸಾಗಣೆ ಖರ್ಚು ಹೆಚ್ಚು, ಕಮಿಷನ್ ಕೂಡ ಹೋಗುತ್ತದೆ. ಹಾಗಾಗಿ ಬೆಲೆ ಹೆಚ್ಚಿದ್ದರೂ ಕೈಗೆ ಕಡಿಮೆ ಹಣ ಸಿಗಬಹುದು.'
    ],
    'about.how1': ['The farmer answers 4 easy questions.', 'किसान 4 आसान सवालों के जवाब देता है।', 'ರೈತರು 4 ಸುಲಭ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರ ಕೊಡುತ್ತಾರೆ.'],
    'about.how2': [
      'We remove buyers who cannot take the crop, quality or quantity.',
      'जो खरीदार वह फसल, क्वालिटी या मात्रा नहीं लेते, उन्हें हटा देते हैं।',
      'ಆ ಬೆಳೆ, ಗುಣಮಟ್ಟ ಅಥವಾ ಪ್ರಮಾಣ ತೆಗೆದುಕೊಳ್ಳದ ಖರೀದಿದಾರರನ್ನು ಬಿಡುತ್ತೇವೆ.'
    ],
    'about.how3': [
      'For the rest, we cut transport, commission and loading from the crop value.',
      'बाकी सबके लिए फसल की कीमत में से गाड़ी, कमीशन और लदाई का खर्चा काटते हैं।',
      'ಉಳಿದವರಿಗೆ, ಬೆಳೆಯ ಬೆಲೆಯಿಂದ ಸಾಗಣೆ, ಕಮಿಷನ್ ಮತ್ತು ಲೋಡಿಂಗ್ ಕೂಲಿ ಕಳೆಯುತ್ತೇವೆ.'
    ],
    'about.how4': [
      'The place that leaves the most money is shown first. If two are almost equal, we choose the one that needs the crop more, then the closer one.',
      'जहां सबसे ज्यादा पैसा बचता है, वह सबसे ऊपर दिखता है। दो जगह लगभग बराबर हों, तो जिसे फसल की ज्यादा जरूरत है उसे चुनते हैं, फिर जो पास हो।',
      'ಹೆಚ್ಚು ಹಣ ಉಳಿಯುವ ಜಾಗ ಮೊದಲು ಕಾಣುತ್ತದೆ. ಎರಡು ಜಾಗ ಸುಮಾರು ಒಂದೇ ಇದ್ದರೆ, ಬೆಳೆ ಹೆಚ್ಚು ಬೇಕಾದವರನ್ನು, ನಂತರ ಹತ್ತಿರ ಇರುವವರನ್ನು ಆರಿಸುತ್ತೇವೆ.'
    ],
    'about.howRule': [
      'The advice comes from these fixed rules. It is not a trained AI model.',
      'सलाह इन्हीं तय नियमों से बनती है। यह सीखा हुआ एआई मॉडल नहीं है।',
      'ಈ ಸಲಹೆ ಇದೇ ನಿಯಮಗಳಿಂದ ಬರುತ್ತದೆ. ಇದು ತರಬೇತಿ ಪಡೆದ ಎಐ ಅಲ್ಲ.'
    ],
    'about.benefitTitle': ['How it helps', 'इससे क्या फायदा है', 'ಇದರಿಂದ ಏನು ಉಪಯೋಗ'],
    'about.benefit1': ['The farmer knows the real money before loading the vehicle.', 'गाड़ी भरने से पहले ही असली कमाई पता चलती है।', 'ಗಾಡಿ ತುಂಬುವ ಮೊದಲೇ ನಿಜವಾದ ಹಣ ಎಷ್ಟು ಎಂದು ಗೊತ್ತಾಗುತ್ತದೆ.'],
    'about.benefit2': ['Every cost is shown, so nothing is hidden.', 'हर खर्चा साफ दिखता है, कुछ छिपा नहीं रहता।', 'ಎಲ್ಲಾ ಖರ್ಚು ಕಾಣುತ್ತದೆ, ಏನೂ ಮುಚ್ಚಿಡುವುದಿಲ್ಲ.'],
    'about.benefit3': ['Small farmers can join and reach bulk buyers.', 'छोटे किसान मिलकर बड़े खरीदारों तक पहुंच सकते हैं।', 'ಸಣ್ಣ ರೈತರು ಒಟ್ಟಾಗಿ ದೊಡ್ಡ ಖರೀದಿದಾರರಿಗೆ ಮಾರಬಹುದು.'],
    'about.benefit4': ['It works in 3 languages, and without internet after the first visit.', 'यह 3 भाषाओं में चलता है, और पहली बार खोलने के बाद बिना इंटरनेट भी।', 'ಇದು 3 ಭಾಷೆಗಳಲ್ಲಿ ಇದೆ. ಮೊದಲ ಸಲ ತೆರೆದ ಮೇಲೆ ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆಯೂ ನಡೆಯುತ್ತದೆ.'],
    'about.todayTitle': ['What is a demo today', 'आज क्या सिर्फ डेमो है', 'ಇವತ್ತು ಏನು ಬರೀ ಡೆಮೊ'],
    'about.today1': ['All prices, buyers, vehicles and storage are made-up samples.', 'सारे भाव, खरीदार, गाड़ियां और गोदाम नमूने के लिए बनाए गए हैं।', 'ಎಲ್ಲಾ ಬೆಲೆ, ಖರೀದಿದಾರರು, ಗಾಡಿ ಮತ್ತು ಗೋದಾಮು ಮಾದರಿಗಾಗಿ ಮಾಡಿದ್ದು.'],
    'about.today2': ['Orders and payment steps are only shown. No crop or money moves.', 'ऑर्डर और पैसे के कदम सिर्फ दिखाए जाते हैं। असल में फसल या पैसा कहीं नहीं जाता।', 'ಆರ್ಡರ್ ಮತ್ತು ಹಣದ ಹಂತಗಳು ತೋರಿಸಲು ಮಾತ್ರ. ನಿಜವಾಗಿ ಬೆಳೆ ಅಥವಾ ಹಣ ಹೋಗುವುದಿಲ್ಲ.'],
    'about.today3': ['Everything is saved only on this phone.', 'सारी जानकारी सिर्फ इसी फोन में रहती है।', 'ಎಲ್ಲಾ ಮಾಹಿತಿ ಈ ಫೋನ್‌ನಲ್ಲಿ ಮಾತ್ರ ಇರುತ್ತದೆ.'],
    'about.today4': [
      'Buyer needs are saved only on this device for now. A buyer and a farmer must use the same device to see each other.',
      'खरीदार की जरूरतें अभी सिर्फ इसी फोन या कंप्यूटर में रहती हैं। खरीदार और किसान को एक ही फोन या कंप्यूटर पर देखना होगा।',
      'ಖರೀದಿದಾರರ ಬೇಡಿಕೆಗಳು ಸದ್ಯಕ್ಕೆ ಈ ಫೋನ್ ಅಥವಾ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಇರುತ್ತವೆ. ಖರೀದಿದಾರರು ಮತ್ತು ರೈತರು ಒಂದೇ ಫೋನ್ ಅಥವಾ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ನೋಡಬೇಕು.'
    ],
    'about.plannedTitle': ['What we plan next', 'आगे क्या करना है', 'ಮುಂದೆ ಏನು ಮಾಡುತ್ತೇವೆ'],
    'about.planned1': ['Live mandi prices', 'मंडियों के ताजा असली भाव', 'ಮಂಡಿಗಳ ಈಗಿನ ನಿಜವಾದ ಬೆಲೆ'],
    'about.planned2': ['Price prediction trained on past prices', 'पुराने भावों से सीखकर आगे के भाव का अंदाजा', 'ಹಳೆಯ ಬೆಲೆಗಳಿಂದ ಕಲಿತು ಮುಂದಿನ ಬೆಲೆಯ ಅಂದಾಜು'],
    'about.planned3': ['Checking that buyers are real', 'खरीदार असली हैं या नहीं, इसकी जांच', 'ಖರೀದಿದಾರರು ನಿಜವೇ ಎಂದು ಪರಿಶೀಲನೆ'],
    'about.planned5': [
      'A shared database, so buyers and farmers on different phones can see each other',
      'सबका एक साझा डेटाबेस, ताकि अलग-अलग फोन वाले खरीदार और किसान एक-दूसरे को देख सकें',
      'ಎಲ್ಲರಿಗೂ ಒಂದೇ ಡೇಟಾಬೇಸ್, ಬೇರೆ ಬೇರೆ ಫೋನ್‌ನಲ್ಲಿರುವ ಖರೀದಿದಾರರು ಮತ್ತು ರೈತರು ಒಬ್ಬರನ್ನೊಬ್ಬರು ನೋಡಲು'
    ],
    'about.planned4': ['A server using PostgreSQL and Node.js', 'पोस्टग्रे-एसक्यूएल और नोड-जेएस वाला सर्वर', 'ಪೋಸ್ಟ್‌ಗ್ರೆ-ಎಸ್‌ಕ್ಯೂಎಲ್ ಮತ್ತು ನೋಡ್-ಜೆಎಸ್ ಬಳಸುವ ಸರ್ವರ್'],

    /* ---------- Header and footer ---------- */
    'nav.home': ['Home', 'होम', 'ಮುಖಪುಟ'],
    'nav.sell': ['Sell Crop', 'फसल बेचें', 'ಬೆಳೆ ಮಾರಿ'],
    'nav.prices': ['Mandi Prices', 'मंडी भाव', 'ಮಂಡಿ ಬೆಲೆ'],
    'nav.transport': ['Transport & Storage', 'गाड़ी और गोदाम', 'ಸಾಗಣೆ, ಗೋದಾಮು'],
    'nav.how': ['How It Works', 'कैसे काम करता है', 'ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ'],
    'nav.orders': ['My Orders', 'मेरे ऑर्डर', 'ನನ್ನ ಆರ್ಡರ್‌ಗಳು'],
    'nav.menu': ['Menu', 'मेन्यू', 'ಮೆನು'],
    'nav.main': ['Main menu', 'मुख्य मेन्यू', 'ಮುಖ್ಯ ಮೆನು'],
    'foot.tagline': [
      'Compare mandis and buyers by the money that really reaches your hand.',
      'मंडी और खरीदार की तुलना उस पैसे से करें जो सच में आपके हाथ में आता है।',
      'ನಿಜವಾಗಿ ಕೈಗೆ ಸಿಗುವ ಹಣ ನೋಡಿ ಮಂಡಿ ಮತ್ತು ಖರೀದಿದಾರರನ್ನು ಹೋಲಿಸಿ.'
    ],
    'foot.links': ['Quick links', 'जरूरी लिंक', 'ಮುಖ್ಯ ಲಿಂಕ್‌ಗಳು'],
    'foot.crops': ['Crops', 'फसलें', 'ಬೆಳೆಗಳು'],
    'foot.project': ['Project', 'प्रोजेक्ट', 'ಯೋಜನೆ'],
    'foot.about': ['About the project', 'प्रोजेक्ट के बारे में', 'ಯೋಜನೆಯ ಬಗ್ಗೆ'],
    'foot.demo': ['What is a demo today', 'आज क्या सिर्फ डेमो है', 'ಇವತ್ತು ಏನು ಬರೀ ಡೆಮೊ'],
    'foot.credits': ['Photo credits', 'तस्वीरें किसकी हैं', 'ಚಿತ್ರಗಳು ಯಾರದು'],
    'foot.team': ['INNOV8 – IDT project', 'INNOV8 – आईडीटी प्रोजेक्ट', 'INNOV8 – ಐಡಿಟಿ ಯೋಜನೆ'],
    'foot.sample': [
      'All prices, buyers, vehicles and storage on this website are made-up sample data. No real sale or payment happens here.',
      'इस वेबसाइट के सारे भाव, खरीदार, गाड़ियां और गोदाम नमूने के लिए बनाए गए हैं। यहां असली बिक्री या पैसे का लेन-देन नहीं होता।',
      'ಈ ವೆಬ್‌ಸೈಟ್‌ನ ಎಲ್ಲಾ ಬೆಲೆ, ಖರೀದಿದಾರರು, ಗಾಡಿ ಮತ್ತು ಗೋದಾಮು ಮಾದರಿಗಾಗಿ ಮಾಡಿದ್ದು. ಇಲ್ಲಿ ನಿಜವಾದ ಮಾರಾಟ ಅಥವಾ ಹಣದ ವ್ಯವಹಾರ ಇಲ್ಲ.'
    ],

    /* ---------- Home ---------- */
    'hero.title': ['Know where your crop earns the most', 'जानें, आपकी फसल कहां सबसे ज्यादा कमाएगी', 'ನಿಮ್ಮ ಬೆಳೆಗೆ ಎಲ್ಲಿ ಹೆಚ್ಚು ಹಣ ಸಿಗುತ್ತದೆ, ತಿಳಿಯಿರಿ'],
    'hero.text': [
      'FarmEazy compares mandis and buyers after transport and commission, so you see the money that reaches your hand.',
      'FarmEazy गाड़ी और कमीशन का खर्चा काटकर मंडी और खरीदार की तुलना करता है, ताकि आपको हाथ में आने वाला पैसा दिखे।',
      'ಸಾಗಣೆ ಮತ್ತು ಕಮಿಷನ್ ಖರ್ಚು ಕಳೆದು FarmEazy ಮಂಡಿ ಮತ್ತು ಖರೀದಿದಾರರನ್ನು ಹೋಲಿಸುತ್ತದೆ. ನಿಮ್ಮ ಕೈಗೆ ಸಿಗುವ ಹಣ ಎಷ್ಟು ಎಂದು ಕಾಣುತ್ತದೆ.'
    ],
    'hero.cta': ['Find my best price', 'मेरा सबसे अच्छा दाम देखें', 'ನನಗೆ ಒಳ್ಳೆಯ ಬೆಲೆ ಹುಡುಕಿ'],
    'hero.prices': ["See today's prices", 'आज के भाव देखें', 'ಇಂದಿನ ಬೆಲೆ ನೋಡಿ'],
    'quick.title': ['Quick check', 'झटपट हिसाब', 'ಬೇಗ ಲೆಕ್ಕ ನೋಡಿ'],
    'quick.text': ['See your best option in one tap', 'एक बार दबाएं, सबसे अच्छा विकल्प देखें', 'ಒಂದೇ ಸಲ ಒತ್ತಿ, ಉತ್ತಮ ಆಯ್ಕೆ ನೋಡಿ'],
    'quick.button': ['Show my money in hand', 'हाथ में कितना आएगा, दिखाएं', 'ಕೈಗೆ ಎಷ್ಟು ಸಿಗುತ್ತದೆ ತೋರಿಸಿ'],
    'quick.note': ['For a good quality crop. You can change this later.', 'अच्छी क्वालिटी की फसल के लिए। बाद में बदल सकते हैं।', 'ಚೆನ್ನಾಗಿರುವ ಬೆಳೆಗೆ ಲೆಕ್ಕ. ಆಮೇಲೆ ಬದಲಿಸಬಹುದು.'],
    'strip.title': ['Average mandi price per quintal', 'मंडियों का औसत भाव, प्रति क्विंटल', 'ಮಂಡಿಗಳ ಸರಾಸರಿ ಬೆಲೆ, ಕ್ವಿಂಟಾಲ್‌ಗೆ'],
    'trap.title': ['The higher price trap', 'ऊंचे भाव का धोखा', 'ಹೆಚ್ಚು ಬೆಲೆಯ ಮೋಸ'],
    'trap.text': [
      'One farmer in Kolar has 10 quintals of good tomatoes. The far mandi shouts a higher price. Look at what is left after the costs.',
      'कोलार के एक किसान के पास 10 क्विंटल अच्छे टमाटर हैं। दूर की मंडी ऊंचा भाव बोलती है। देखें, खर्चे काटकर कितना बचता है।',
      'ಕೋಲಾರದ ಒಬ್ಬ ರೈತರ ಹತ್ತಿರ 10 ಕ್ವಿಂಟಾಲ್ ಒಳ್ಳೆಯ ಟೊಮೇಟೊ ಇದೆ. ದೂರದ ಮಂಡಿ ಹೆಚ್ಚು ಬೆಲೆ ಹೇಳುತ್ತದೆ. ಖರ್ಚು ಕಳೆದ ಮೇಲೆ ಎಷ್ಟು ಉಳಿಯುತ್ತದೆ ನೋಡಿ.'
    ],
    'trap.far': ['Far mandi', 'दूर की मंडी', 'ದೂರದ ಮಂಡಿ'],
    'trap.near': ['Near buyer', 'पास का खरीदार', 'ಹತ್ತಿರದ ಖರೀದಿದಾರರು'],
    'trap.more': ['{amt} more in hand', 'हाथ में {amt} ज्यादा', 'ಕೈಗೆ {amt} ಹೆಚ್ಚು'],
    'trap.button': ['Try it with my crop', 'अपनी फसल का हिसाब देखें', 'ನನ್ನ ಬೆಳೆಗೆ ಲೆಕ್ಕ ನೋಡಿ'],
    'trap.bar': ['Where the money goes', 'पैसा कहां जाता है', 'ಹಣ ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತದೆ'],
    'crops.title': ['Choose your crop', 'अपनी फसल चुनें', 'ನಿಮ್ಮ ಬೆಳೆ ಆರಿಸಿ'],
    'crops.text': ['Start with a crop and see who pays you the most.', 'फसल चुनें और देखें कौन आपको सबसे ज्यादा पैसा देगा।', 'ಬೆಳೆ ಆರಿಸಿ, ಯಾರು ನಿಮಗೆ ಹೆಚ್ಚು ಹಣ ಕೊಡುತ್ತಾರೆ ನೋಡಿ.'],
    'steps.title': ['From field to payment in four steps', 'खेत से पैसे तक, चार कदम', 'ಹೊಲದಿಂದ ಹಣದವರೆಗೆ ನಾಲ್ಕು ಹೆಜ್ಜೆ'],
    'steps.1': ['Enter your crop', 'अपनी फसल बताएं', 'ನಿಮ್ಮ ಬೆಳೆ ಹೇಳಿ'],
    'steps.1t': ['Crop, quantity, quality and district. It takes less than a minute.', 'फसल, मात्रा, क्वालिटी और जिला। एक मिनट से भी कम लगता है।', 'ಬೆಳೆ, ಪ್ರಮಾಣ, ಗುಣಮಟ್ಟ ಮತ್ತು ಜಿಲ್ಲೆ. ಒಂದು ನಿಮಿಷವೂ ಬೇಡ.'],
    'steps.2': ['Compare buyers', 'खरीदारों की तुलना करें', 'ಖರೀದಿದಾರರನ್ನು ಹೋಲಿಸಿ'],
    'steps.2t': ['We cut every cost and put the most money in hand first.', 'हर खर्चा काटकर, सबसे ज्यादा पैसा देने वाला सबसे ऊपर दिखता है।', 'ಎಲ್ಲಾ ಖರ್ಚು ಕಳೆದು, ಹೆಚ್ಚು ಹಣ ಸಿಗುವುದನ್ನು ಮೊದಲು ತೋರಿಸುತ್ತೇವೆ.'],
    'steps.3': ['Arrange transport', 'गाड़ी का इंतजाम करें', 'ಗಾಡಿ ವ್ಯವಸ್ಥೆ ಮಾಡಿ'],
    'steps.3t': ['See which vehicle fits your load and what the trip costs.', 'देखें कौन सी गाड़ी सही रहेगी और कितना खर्चा आएगा।', 'ಯಾವ ಗಾಡಿ ಸರಿ, ಎಷ್ಟು ಖರ್ಚು ಆಗುತ್ತದೆ ನೋಡಿ.'],
    'steps.4': ['Track your payment', 'अपने पैसे पर नजर रखें', 'ನಿಮ್ಮ ಹಣ ಎಲ್ಲಿದೆ ನೋಡಿ'],
    'steps.4t': ['Follow the order from pickup to weighing to payment.', 'गाड़ी आने से तौल और पैसे तक, सब देखें।', 'ಗಾಡಿ ಬರುವುದರಿಂದ ತೂಕ, ಹಣದವರೆಗೆ ಎಲ್ಲವೂ ನೋಡಿ.'],
    'can.title': ['More than a price list', 'सिर्फ भाव की सूची नहीं', 'ಬರೀ ಬೆಲೆ ಪಟ್ಟಿ ಅಲ್ಲ'],
    'can.net': ['Compare real profit', 'असली कमाई की तुलना', 'ನಿಜವಾದ ಲಾಭ ಹೋಲಿಸಿ'],
    'can.netText': [
      'Every mandi and buyer is listed by the money left after transport, commission and loading.',
      'हर मंडी और खरीदार को गाड़ी, कमीशन और लदाई काटकर बचे पैसे के हिसाब से दिखाते हैं।',
      'ಸಾಗಣೆ, ಕಮಿಷನ್ ಮತ್ತು ಲೋಡಿಂಗ್ ಕಳೆದು ಉಳಿಯುವ ಹಣದ ಪ್ರಕಾರ ಎಲ್ಲಾ ಮಂಡಿ, ಖರೀದಿದಾರರನ್ನು ತೋರಿಸುತ್ತೇವೆ.'
    ],
    'can.wait': ['Sell now or wait a week', 'अभी बेचें या एक हफ्ता रुकें', 'ಈಗಲೇ ಮಾರಿ ಅಥವಾ ಒಂದು ವಾರ ಕಾಯಿರಿ'],
    'can.waitText': [
      'We compare today with 7 days in storage, after rent and spoiled crop. It is a guess, never a promise.',
      'आज बेचने और 7 दिन गोदाम में रखने की तुलना करते हैं, किराया और खराब फसल काटकर। यह अंदाजा है, पक्का वादा नहीं।',
      'ಇವತ್ತು ಮಾರುವುದನ್ನು 7 ದಿನ ಗೋದಾಮಿನಲ್ಲಿ ಇಡುವುದಕ್ಕೆ ಹೋಲಿಸುತ್ತೇವೆ. ಬಾಡಿಗೆ, ಹಾಳಾಗುವ ಬೆಳೆ ಕಳೆದು. ಇದು ಅಂದಾಜು, ಖಚಿತ ಅಲ್ಲ.'
    ],
    'can.group': ['Sell together as a group', 'समूह बनाकर मिलकर बेचें', 'ಗುಂಪಾಗಿ ಒಟ್ಟಾಗಿ ಮಾರಿ'],
    'can.groupText': [
      'Big buyers want big loads. Join nearby farmers or an FPO, share one truck and reach their minimum.',
      'बड़े खरीदार ज्यादा माल मांगते हैं। पास के किसानों या किसान समूह से जुड़ें, एक ट्रक में माल भेजें और उनकी मात्रा पूरी करें।',
      'ದೊಡ್ಡ ಖರೀದಿದಾರರಿಗೆ ಹೆಚ್ಚು ಮಾಲು ಬೇಕು. ಅಕ್ಕಪಕ್ಕದ ರೈತರು ಅಥವಾ ರೈತರ ಸಂಘದ ಜೊತೆ ಸೇರಿ, ಒಂದೇ ಲಾರಿಯಲ್ಲಿ ಕಳುಹಿಸಿ.'
    ],
    'can.move': ['Find transport and storage', 'गाड़ी और गोदाम खोजें', 'ಗಾಡಿ ಮತ್ತು ಗೋದಾಮು ಹುಡುಕಿ'],
    'can.moveText': [
      'See the size, distance and cost of vehicles and godowns near you before you decide.',
      'फैसला करने से पहले पास की गाड़ियों और गोदामों का आकार, दूरी और खर्चा देखें।',
      'ನಿರ್ಧರಿಸುವ ಮೊದಲು ಹತ್ತಿರದ ಗಾಡಿ ಮತ್ತು ಗೋದಾಮಿನ ಗಾತ್ರ, ದೂರ, ಖರ್ಚು ನೋಡಿ.'
    ],
    'can.example': ['Example: {crop}, {qty}, {place}', 'उदाहरण: {crop}, {qty}, {place}', 'ಉದಾಹರಣೆ: {crop}, {qty}, {place}'],
    'matter.title': ['Why it matters', 'यह क्यों जरूरी है', 'ಇದು ಏಕೆ ಮುಖ್ಯ'],
    'matter.figure': ['₹92,651 crore', '₹92,651 करोड़', '₹92,651 ಕೋಟಿ'],
    'matter.text': [
      "India's yearly harvest and post-harvest losses were estimated at this much. Farmers lose value after the crop is grown, on the way to the buyer.",
      'भारत में कटाई के समय और उसके बाद हर साल इतना नुकसान होने का अनुमान लगाया गया। फसल उगाने के बाद, खरीदार तक पहुंचते-पहुंचते किसान की कमाई घटती है।',
      'ಭಾರತದಲ್ಲಿ ಕೊಯ್ಲಿನ ಸಮಯದಲ್ಲಿ ಮತ್ತು ನಂತರ ಪ್ರತಿ ವರ್ಷ ಇಷ್ಟು ನಷ್ಟ ಎಂದು ಅಂದಾಜು ಮಾಡಲಾಗಿದೆ. ಬೆಳೆ ಬೆಳೆದ ಮೇಲೆ, ಖರೀದಿದಾರರಿಗೆ ತಲುಪುವ ದಾರಿಯಲ್ಲಿ ರೈತರ ಗಳಿಕೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ.'
    ],
    'matter.source': ['Source: ICAR-CIPHET study, reported by PIB (2012-13 crop, 2014 prices)', 'स्रोत: आईसीएआर-सीफेट का अध्ययन, पीआईबी की खबर (2012-13 की फसल, 2014 के भाव)', 'ಮೂಲ: ಐಸಿಎಆರ್-ಸಿಫೆಟ್ ಅಧ್ಯಯನ, ಪಿಐಬಿ ವರದಿ (2012-13 ರ ಬೆಳೆ, 2014 ರ ಬೆಲೆ)'],
    'matter.our': [
      'FarmEazy works on one part of this: choosing the right place to sell before the vehicle leaves.',
      'FarmEazy इसके एक हिस्से पर काम करता है: गाड़ी निकलने से पहले बेचने की सही जगह चुनना।',
      'FarmEazy ಇದರ ಒಂದು ಭಾಗಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ: ಗಾಡಿ ಹೊರಡುವ ಮೊದಲೇ ಮಾರಲು ಸರಿಯಾದ ಜಾಗ ಆರಿಸುವುದು.'
    ],
    'faq.title': ['Questions farmers ask', 'किसान क्या पूछते हैं', 'ರೈತರು ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು'],
    'faq.q1': ['Why not just go where the price is highest?', 'जहां भाव सबसे ऊंचा है, वहीं क्यों न जाएं?', 'ಹೆಚ್ಚು ಬೆಲೆ ಇರುವ ಕಡೆಗೇ ಏಕೆ ಹೋಗಬಾರದು?'],
    'faq.a1': [
      'Because a far mandi costs more to reach, and commission is cut there too. Sometimes a nearer buyer with a lower price leaves more money with you.',
      'क्योंकि दूर की मंडी तक गाड़ी का खर्चा ज्यादा होता है और वहां कमीशन भी कटता है। कई बार कम भाव वाला पास का खरीदार ज्यादा पैसा छोड़ता है।',
      'ಏಕೆಂದರೆ ದೂರದ ಮಂಡಿಗೆ ಸಾಗಣೆ ಖರ್ಚು ಹೆಚ್ಚು, ಕಮಿಷನ್ ಕೂಡ ಹೋಗುತ್ತದೆ. ಕೆಲವು ಸಲ ಕಡಿಮೆ ಬೆಲೆಯ ಹತ್ತಿರದ ಖರೀದಿದಾರರಿಂದಲೇ ಹೆಚ್ಚು ಹಣ ಉಳಿಯುತ್ತದೆ.'
    ],
    'faq.q2': ['Are these real prices?', 'क्या ये असली भाव हैं?', 'ಇವು ನಿಜವಾದ ಬೆಲೆಗಳಾ?'],
    'faq.a2': [
      'Not yet. This is a college project, so prices and buyers are samples. Please check with your mandi before you sell.',
      'अभी नहीं। यह कॉलेज प्रोजेक्ट है, इसलिए भाव और खरीदार नमूने के हैं। बेचने से पहले अपनी मंडी में पूछ लें।',
      'ಇನ್ನೂ ಇಲ್ಲ. ಇದು ಕಾಲೇಜು ಯೋಜನೆ, ಆದ್ದರಿಂದ ಬೆಲೆ ಮತ್ತು ಖರೀದಿದಾರರು ಮಾದರಿ ಮಾತ್ರ. ಮಾರುವ ಮೊದಲು ನಿಮ್ಮ ಮಂಡಿಯಲ್ಲಿ ಕೇಳಿ.'
    ],
    'faq.q3': ['I have only a little crop. Can I use it?', 'मेरे पास थोड़ी ही फसल है। क्या मैं इस्तेमाल कर सकता हूं?', 'ನನ್ನ ಹತ್ತಿರ ಸ್ವಲ್ಪವೇ ಬೆಳೆ ಇದೆ. ನಾನು ಬಳಸಬಹುದಾ?'],
    'faq.a3': [
      'Yes, from 1 quintal. If a big buyer needs more, we show how selling together with other farmers can reach that amount.',
      'हां, 1 क्विंटल से शुरू कर सकते हैं। बड़े खरीदार को ज्यादा चाहिए, तो हम दिखाते हैं कि दूसरे किसानों के साथ मिलकर कैसे बेचें।',
      'ಹೌದು, 1 ಕ್ವಿಂಟಾಲ್‌ನಿಂದ ಶುರು ಮಾಡಬಹುದು. ದೊಡ್ಡ ಖರೀದಿದಾರರಿಗೆ ಹೆಚ್ಚು ಬೇಕಿದ್ದರೆ, ಬೇರೆ ರೈತರ ಜೊತೆ ಒಟ್ಟಾಗಿ ಹೇಗೆ ಮಾರುವುದು ಎಂದು ತೋರಿಸುತ್ತೇವೆ.'
    ],
    'faq.q4': ['Do I need to log in or give bank details?', 'क्या लॉगिन या बैंक की जानकारी देनी होगी?', 'ಲಾಗಿನ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರ ಕೊಡಬೇಕಾ?'],
    'faq.a4': [
      'No. FarmEazy never asks for a password, bank details or Aadhaar. Your orders stay only on this phone or computer.',
      'नहीं। FarmEazy कभी पासवर्ड, बैंक की जानकारी या आधार नहीं मांगता। आपके ऑर्डर सिर्फ इसी फोन या कंप्यूटर में रहते हैं।',
      'ಇಲ್ಲ. FarmEazy ಯಾವತ್ತೂ ಪಾಸ್‌ವರ್ಡ್, ಬ್ಯಾಂಕ್ ವಿವರ ಅಥವಾ ಆಧಾರ್ ಕೇಳುವುದಿಲ್ಲ. ನಿಮ್ಮ ಆರ್ಡರ್‌ಗಳು ಈ ಫೋನ್ ಅಥವಾ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಇರುತ್ತವೆ.'
    ],
    'faq.q5': ['Does it work without internet?', 'क्या यह बिना इंटरनेट चलता है?', 'ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆ ನಡೆಯುತ್ತದೆಯಾ?'],
    'faq.a5': [
      'Yes. Open it once with internet. After that it also opens without a network.',
      'हां। एक बार इंटरनेट के साथ खोलें। उसके बाद नेटवर्क न हो, तब भी खुलेगा।',
      'ಹೌದು. ಒಂದು ಸಲ ಇಂಟರ್ನೆಟ್ ಇದ್ದಾಗ ತೆರೆಯಿರಿ. ಆಮೇಲೆ ನೆಟ್‌ವರ್ಕ್ ಇಲ್ಲದಿದ್ದರೂ ತೆರೆಯುತ್ತದೆ.'
    ],
    'final.title': ['Check before you load the vehicle', 'गाड़ी भरने से पहले हिसाब देख लें', 'ಗಾಡಿ ತುಂಬುವ ಮೊದಲು ಲೆಕ್ಕ ನೋಡಿ'],
    'final.text': ['Four short questions. No login. You see the real money before you leave home.', 'चार छोटे सवाल। लॉगिन नहीं। घर से निकलने से पहले असली कमाई देखें।', 'ನಾಲ್ಕು ಚಿಕ್ಕ ಪ್ರಶ್ನೆ. ಲಾಗಿನ್ ಬೇಡ. ಮನೆಯಿಂದ ಹೊರಡುವ ಮೊದಲೇ ನಿಜವಾದ ಹಣ ನೋಡಿ.'],

    /* ---------- Sell form ---------- */
    'form.title': ['Tell us about your crop', 'अपनी फसल के बारे में बताएं', 'ನಿಮ್ಮ ಬೆಳೆಯ ಬಗ್ಗೆ ಹೇಳಿ'],
    'form.text': ['Answer four short questions to see where you earn the most.', 'चार छोटे सवालों के जवाब दें और देखें कहां सबसे ज्यादा कमाई है।', 'ನಾಲ್ಕು ಚಿಕ್ಕ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರ ಕೊಡಿ, ಎಲ್ಲಿ ಹೆಚ್ಚು ಹಣ ಸಿಗುತ್ತದೆ ನೋಡಿ.'],
    'form.summary': ['Your crop', 'आपकी फसल', 'ನಿಮ್ಮ ಬೆಳೆ'],
    'form.notChosen': ['Not chosen yet', 'अभी नहीं चुना', 'ಇನ್ನೂ ಆರಿಸಿಲ್ಲ'],
    'form.best': ['Best so far', 'अभी सबसे अच्छा', 'ಸದ್ಯಕ್ಕೆ ಉತ್ತಮ'],
    'form.pending': ['Choose all four to see your money in hand.', 'चारों चुनें, फिर हाथ में आने वाला पैसा दिखेगा।', 'ನಾಲ್ಕೂ ಆರಿಸಿ, ಕೈಗೆ ಸಿಗುವ ಹಣ ಕಾಣುತ್ತದೆ.'],
    'form.submit': ['Compare buyers', 'खरीदारों की तुलना करें', 'ಖರೀದಿದಾರರನ್ನು ಹೋಲಿಸಿ'],
    'form.errCrop': ['Choose a crop to go on', 'आगे बढ़ने के लिए फसल चुनें', 'ಮುಂದೆ ಹೋಗಲು ಬೆಳೆ ಆರಿಸಿ'],
    'form.errQuality': ['Choose the quality to go on', 'आगे बढ़ने के लिए क्वालिटी चुनें', 'ಮುಂದೆ ಹೋಗಲು ಗುಣಮಟ್ಟ ಆರಿಸಿ'],
    'form.errPlace': ['Choose your district to go on', 'आगे बढ़ने के लिए जिला चुनें', 'ಮುಂದೆ ಹೋಗಲು ಜಿಲ್ಲೆ ಆರಿಸಿ'],
    'form.selectPlace': ['Select a district', 'जिला चुनें', 'ಜಿಲ್ಲೆ ಆರಿಸಿ'],

    /* ---------- Results ---------- */
    'results.edit': ['Edit', 'बदलें', 'ಬದಲಿಸಿ'],
    'results.compare': ['Compare other options', 'दूसरे विकल्पों से तुलना', 'ಬೇರೆ ಆಯ್ಕೆಗಳನ್ನು ಹೋಲಿಸಿ'],
    'results.sort': ['Sort by', 'किस हिसाब से', 'ಯಾವ ಕ್ರಮದಲ್ಲಿ'],
    'results.sortMoney': ['Most money in hand', 'हाथ में सबसे ज्यादा पैसा', 'ಕೈಗೆ ಹೆಚ್ಚು ಹಣ'],
    'results.sortPrice': ['Highest price', 'सबसे ऊंचा भाव', 'ಅತಿ ಹೆಚ್ಚು ಬೆಲೆ'],
    'results.sortDistance': ['Nearest first', 'सबसे पास पहले', 'ಹತ್ತಿರ ಇರುವುದು ಮೊದಲು'],
    'results.costs': ['Total costs', 'कुल खर्चा', 'ಒಟ್ಟು ಖರ್ಚು'],
    'results.choose': ['Choose', 'चुनें', 'ಆರಿಸಿ'],
    'results.seeCosts': ['See costs', 'खर्चा देखें', 'ಖರ್ಚು ನೋಡಿ'],
    'results.decide': ['Before you decide', 'फैसला करने से पहले', 'ನಿರ್ಧರಿಸುವ ಮೊದಲು'],
    'demand.1': ['Low demand', 'कम मांग', 'ಕಡಿಮೆ ಬೇಡಿಕೆ'],
    'demand.2': ['Medium demand', 'ठीक-ठाक मांग', 'ಸಾಧಾರಣ ಬೇಡಿಕೆ'],
    'demand.3': ['High demand', 'ज्यादा मांग', 'ಹೆಚ್ಚು ಬೇಡಿಕೆ'],

    /* ---------- Prices page ---------- */
    'prices.title': ["Today's mandi prices", 'आज के मंडी भाव', 'ಇಂದಿನ ಮಂಡಿ ಬೆಲೆಗಳು'],
    'prices.text': [
      'Check the price, then see what is left after transport and commission.',
      'भाव देखें, फिर देखें कि गाड़ी और कमीशन काटकर कितना बचता है।',
      'ಬೆಲೆ ನೋಡಿ, ಆಮೇಲೆ ಸಾಗಣೆ ಮತ್ತು ಕಮಿಷನ್ ಕಳೆದು ಎಷ್ಟು ಉಳಿಯುತ್ತದೆ ನೋಡಿ.'
    ],
    'prices.search': ['Search mandi or crop', 'मंडी या फसल खोजें', 'ಮಂಡಿ ಅಥವಾ ಬೆಳೆ ಹುಡುಕಿ'],
    'prices.allCrops': ['All crops', 'सारी फसलें', 'ಎಲ್ಲಾ ಬೆಳೆಗಳು'],
    'prices.allDistricts': ['All districts', 'सारे जिले', 'ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು'],
    'prices.mandi': ['Mandi', 'मंडी', 'ಮಂಡಿ'],
    'prices.change': ['7-day change', '7 दिन में बदलाव', '7 ದಿನದ ಬದಲಾವಣೆ'],
    'prices.trend': ['Last 7 days', 'पिछले 7 दिन', 'ಕಳೆದ 7 ದಿನ'],
    'prices.profit': ['Check my profit', 'मेरी कमाई देखें', 'ನನ್ನ ಲಾಭ ನೋಡಿ'],
    'prices.count': ['{n} prices', '{n} भाव', '{n} ಬೆಲೆಗಳು'],
    'prices.all': ['Show all {n} prices', 'सभी {n} भाव देखें', 'ಎಲ್ಲಾ {n} ಬೆಲೆ ನೋಡಿ'],
    'prices.none': ['No mandi matches this. Try another crop or district.', 'ऐसी कोई मंडी नहीं मिली। दूसरी फसल या जिला चुनकर देखें।', 'ಇಂತಹ ಮಂಡಿ ಸಿಗಲಿಲ್ಲ. ಬೇರೆ ಬೆಳೆ ಅಥವಾ ಜಿಲ್ಲೆ ಆರಿಸಿ ನೋಡಿ.'],
    'prices.clear': ['Clear filters', 'सब दिखाएं', 'ಎಲ್ಲಾ ತೋರಿಸಿ'],
    'prices.from': ['{n} km from {place}', '{place} से {n} किमी', '{place}ದಿಂದ {n} ಕಿ.ಮೀ'],

    /* ---------- Transport page ---------- */
    'move.title': ['Transport and storage near you', 'आपके पास की गाड़ियां और गोदाम', 'ನಿಮ್ಮ ಹತ್ತಿರದ ಗಾಡಿ ಮತ್ತು ಗೋದಾಮು'],
    'move.text': ['Know the cost before you book or store.', 'गाड़ी लेने या माल रखने से पहले खर्चा जान लें।', 'ಗಾಡಿ ಮಾಡುವ ಅಥವಾ ಬೆಳೆ ಇಡುವ ಮೊದಲು ಖರ್ಚು ತಿಳಿಯಿರಿ.'],
    'move.trip': ['Trip distance in km', 'कितने किमी जाना है', 'ಎಷ್ಟು ಕಿ.ಮೀ ಹೋಗಬೇಕು'],
    'move.days': ['Days in storage', 'कितने दिन रखना है', 'ಎಷ್ಟು ದಿನ ಇಡಬೇಕು'],
    'move.rate': ['Rate', 'दर', 'ದರ'],
    'move.estimate': ['Estimated cost', 'अंदाजन खर्चा', 'ಅಂದಾಜು ಖರ್ಚು'],
    'move.forTrip': ['for {n} km', '{n} किमी के लिए', '{n} ಕಿ.ಮೀಗೆ'],
    'move.forStore': ['for {qty}, {n} days', '{qty}, {n} दिन के लिए', '{qty}, {n} ದಿನಕ್ಕೆ'],
    'move.tooSmall': ['Too small for {qty} in one trip', '{qty} एक बार में नहीं आएगा', '{qty} ಒಂದೇ ಸಲ ಹಿಡಿಯುವುದಿಲ್ಲ'],
    'move.fromYou': ['From you', 'आपसे दूरी', 'ನಿಮ್ಮಿಂದ ದೂರ'],
    'move.check': ['Enter a number from {min} to {max}', '{min} से {max} के बीच की संख्या लिखें', '{min} ರಿಂದ {max} ರ ಒಳಗೆ ಸಂಖ್ಯೆ ಬರೆಯಿರಿ'],

    /* ---------- Orders ---------- */
    'orders.text': ['Follow every sale from pickup to payment.', 'गाड़ी आने से पैसे मिलने तक हर बिक्री देखें।', 'ಗಾಡಿ ಬರುವುದರಿಂದ ಹಣ ಸಿಗುವವರೆಗೆ ಪ್ರತಿ ಮಾರಾಟ ನೋಡಿ.'],
    'orders.view': ['View order', 'ऑर्डर देखें', 'ಆರ್ಡರ್ ನೋಡಿ'],
    'orders.details': ['Order details', 'ऑर्डर की जानकारी', 'ಆರ್ಡರ್ ವಿವರ'],

    /* ---------- How it works ---------- */
    'how.title': ['How FarmEazy works', 'FarmEazy कैसे काम करता है', 'FarmEazy ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ'],
    'how.rules': ['How we choose the best buyer', 'सबसे अच्छा खरीदार कैसे चुनते हैं', 'ಉತ್ತಮ ಖರೀದಿದಾರರನ್ನು ಹೇಗೆ ಆರಿಸುತ್ತೇವೆ'],
    'how.costs': ['The costs we include', 'कौन से खर्चे जोड़ते हैं', 'ಯಾವ ಖರ್ಚು ಸೇರಿಸುತ್ತೇವೆ'],
    'how.costsText': ['The same tomato example, for the far mandi.', 'वही टमाटर वाला उदाहरण, दूर की मंडी के लिए।', 'ಅದೇ ಟೊಮೇಟೊ ಉದಾಹರಣೆ, ದೂರದ ಮಂಡಿಗೆ.'],
    'how.transport': ['Vehicle charge plus a rate for every km. Bigger loads need a bigger vehicle.', 'गाड़ी का किराया और हर किमी का पैसा। ज्यादा माल के लिए बड़ी गाड़ी लगती है।', 'ಗಾಡಿ ಬಾಡಿಗೆ ಮತ್ತು ಪ್ರತಿ ಕಿ.ಮೀಗೆ ಹಣ. ಹೆಚ್ಚು ಮಾಲಿಗೆ ದೊಡ್ಡ ಗಾಡಿ ಬೇಕು.'],
    'how.commission': ['A part of the crop value that the mandi keeps. Some buyers take none.', 'फसल की कीमत का वह हिस्सा जो मंडी रखती है। कुछ खरीदार यह नहीं लेते।', 'ಬೆಳೆಯ ಬೆಲೆಯಲ್ಲಿ ಮಂಡಿ ಇಟ್ಟುಕೊಳ್ಳುವ ಪಾಲು. ಕೆಲವು ಖರೀದಿದಾರರು ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ.'],
    'how.loading': ['Labour to load the crop, for every quintal.', 'फसल लादने की मजदूरी, हर क्विंटल पर।', 'ಬೆಳೆ ತುಂಬುವ ಕೂಲಿ, ಪ್ರತಿ ಕ್ವಿಂಟಾಲ್‌ಗೆ.'],
    'how.farmers': ['For farmers', 'किसानों के लिए', 'ರೈತರಿಗೆ'],
    'how.fpo': ['For farmer groups (FPOs)', 'किसान समूहों के लिए', 'ರೈತರ ಸಂಘಗಳಿಗೆ'],
    'how.fpo1': ['See how much more crop is needed to reach a bulk buyer.', 'देखें कि बड़े खरीदार के लिए और कितनी फसल चाहिए।', 'ದೊಡ್ಡ ಖರೀದಿದಾರರಿಗೆ ಇನ್ನೂ ಎಷ್ಟು ಬೆಳೆ ಬೇಕು ಎಂದು ನೋಡಿ.'],
    'how.fpo2': ['One shared truck costs each farmer less.', 'एक साझे ट्रक से हर किसान का खर्चा घटता है।', 'ಒಂದೇ ಲಾರಿ ಹಂಚಿಕೊಂಡರೆ ಪ್ರತಿ ರೈತರಿಗೆ ಖರ್ಚು ಕಡಿಮೆ.'],
    'how.fpo3': ['Money is shared by how much each farmer brings.', 'जिसकी जितनी फसल, उसका उतना हिस्सा।', 'ಯಾರ ಬೆಳೆ ಎಷ್ಟೋ, ಅವರಿಗೆ ಅಷ್ಟು ಪಾಲು.'],
    'how.status': ['What is ready and what is next', 'क्या तैयार है और आगे क्या होगा', 'ಏನು ಸಿದ್ಧವಿದೆ, ಮುಂದೆ ಏನು'],

    'how.offers': ['How buyer offers work', 'खरीदारों की मांग कैसे काम करती है', 'ಖರೀದಿದಾರರ ಬೇಡಿಕೆ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ'],
    'how.buyers': ['For buyers', 'खरीदारों के लिए', 'ಖರೀದಿದಾರರಿಗೆ'],
    'how.buyer1': ['Switch to Buyer at the top and post the crop, quantity and price you need.', 'सबसे ऊपर खरीदार चुनें और बताएं कि कौन सी फसल, कितनी और किस भाव पर चाहिए।', 'ಮೇಲೆ ಖರೀದಿದಾರ ಆರಿಸಿ. ಯಾವ ಬೆಳೆ, ಎಷ್ಟು, ಯಾವ ಬೆಲೆಗೆ ಬೇಕು ಎಂದು ಹೇಳಿ.'],
    'how.buyer2': ['See how much is filled and which farmers accepted.', 'देखें कितनी मात्रा पूरी हुई और किन किसानों ने हां कहा।', 'ಎಷ್ಟು ಸಿಕ್ಕಿದೆ, ಯಾವ ರೈತರು ಒಪ್ಪಿದ್ದಾರೆ ನೋಡಿ.'],
    'how.buyer3': ['Change or close an open need. Accepted orders stay the same.', 'खुली जरूरत को बदलें या बंद करें। पक्के हो चुके ऑर्डर वैसे ही रहते हैं।', 'ತೆರೆದಿರುವ ಬೇಡಿಕೆಯನ್ನು ಬದಲಿಸಿ ಅಥವಾ ಮುಚ್ಚಿ. ಒಪ್ಪಿದ ಆರ್ಡರ್‌ಗಳು ಹಾಗೇ ಇರುತ್ತವೆ.'],
    'how.offer1': ['Open Buyer Offers and see who needs your crop.', 'खरीदारों की मांग खोलें और देखें किसे आपकी फसल चाहिए।', 'ಖರೀದಿದಾರರ ಬೇಡಿಕೆ ತೆರೆದು, ನಿಮ್ಮ ಬೆಳೆ ಯಾರಿಗೆ ಬೇಕು ನೋಡಿ.'],
    'how.offer2': ['There is no commission. Transport is free when the buyer picks up, up to 200 km away.', 'कोई कमीशन नहीं लगता। खरीदार खुद फसल लेने आए तो गाड़ी का खर्चा भी नहीं। वह 200 किमी तक ही आता है।', 'ಕಮಿಷನ್ ಇಲ್ಲ. ಖರೀದಿದಾರರೇ ಬಂದು ಒಯ್ದರೆ ಸಾಗಣೆ ಖರ್ಚೂ ಇಲ್ಲ. ಅವರು 200 ಕಿ.ಮೀ ವರೆಗೆ ಮಾತ್ರ ಬರುತ್ತಾರೆ.'],
    'how.offer3': ['You can give all that the buyer needs, or just a part.', 'खरीदार को जितना चाहिए, उसका एक हिस्सा भी दे सकते हैं।', 'ಖರೀದಿದಾರರಿಗೆ ಬೇಕಾದುದರಲ್ಲಿ ಸ್ವಲ್ಪ ಭಾಗ ಮಾತ್ರವೂ ಕೊಡಬಹುದು.'],

    /* ---------- Farmer / Buyer switch and reset ---------- */
    'mode.label': ['I am a', 'मैं हूं', 'ನಾನು'],
    'mode.farmer': ['Farmer', 'किसान', 'ರೈತ'],
    'mode.buyer': ['Buyer', 'खरीदार', 'ಖರೀದಿದಾರ'],
    'reset.title': ['Start the demo again', 'डेमो फिर से शुरू करें', 'ಡೆಮೊ ಮತ್ತೆ ಶುರು ಮಾಡಿ'],
    'reset.text': ['Clears the orders, needs and choices saved on this device.', 'इस फोन या कंप्यूटर में रखे ऑर्डर, जरूरतें और चुनी हुई बातें मिटा देता है।', 'ಈ ಫೋನ್ ಅಥವಾ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿರುವ ಆರ್ಡರ್, ಬೇಡಿಕೆ ಮತ್ತು ಆಯ್ಕೆಗಳನ್ನು ಅಳಿಸುತ್ತದೆ.'],
    'reset.button': ['Reset demo', 'डेमो रीसेट करें', 'ಡೆಮೊ ರೀಸೆಟ್ ಮಾಡಿ'],
    'reset.sure': ['Delete all orders and needs on this device? You cannot get them back.', 'क्या इस फोन या कंप्यूटर के सारे ऑर्डर और जरूरतें मिटा दें? ये वापस नहीं आएंगे।', 'ಈ ಫೋನ್ ಅಥವಾ ಕಂಪ್ಯೂಟರ್‌ನ ಎಲ್ಲಾ ಆರ್ಡರ್ ಮತ್ತು ಬೇಡಿಕೆ ಅಳಿಸಬೇಕಾ? ಅವು ಮತ್ತೆ ಸಿಗುವುದಿಲ್ಲ.'],
    'reset.yes': ['Yes, delete all', 'हां, सब मिटाएं', 'ಹೌದು, ಎಲ್ಲಾ ಅಳಿಸಿ'],
    'reset.no': ['No, keep them', 'नहीं, रहने दें', 'ಬೇಡ, ಹಾಗೇ ಇರಲಿ'],
    'reset.done': ['Done. The demo is fresh again.', 'हो गया। डेमो फिर से नया है।', 'ಆಯ್ತು. ಡೆಮೊ ಮತ್ತೆ ಹೊಸದಾಗಿದೆ.'],

    /* ---------- Buyer offers, seen by farmers ---------- */
    'nav.offers': ['Buyer Offers', 'खरीदारों की मांग', 'ಖರೀದಿದಾರರ ಬೇಡಿಕೆ'],
    'offers.text': ['Buyers say what they need and what they pay. You choose.', 'खरीदार बताते हैं कि उन्हें क्या चाहिए और कितना पैसा देंगे। चुनना आपके हाथ में है।', 'ಖರೀದಿದಾರರು ಏನು ಬೇಕು, ಎಷ್ಟು ಹಣ ಕೊಡುತ್ತಾರೆ ಎಂದು ಹೇಳುತ್ತಾರೆ. ಆಯ್ಕೆ ನಿಮ್ಮದು.'],
    'offers.homeText': ['These buyers need a crop now. You can give all of it or only a part.', 'इन खरीदारों को अभी फसल चाहिए। आप पूरी मात्रा दें या उसका एक हिस्सा।', 'ಈ ಖರೀದಿದಾರರಿಗೆ ಈಗ ಬೆಳೆ ಬೇಕು. ನೀವು ಪೂರ್ತಿ ಕೊಡಬಹುದು ಅಥವಾ ಸ್ವಲ್ಪ ಭಾಗ ಕೊಡಬಹುದು.'],
    'offers.seeAll': ['See all {n} offers', 'सभी {n} मांग देखें', 'ಎಲ್ಲಾ {n} ಬೇಡಿಕೆ ನೋಡಿ'],
    'offers.seeOne': ['See {n} offer', '{n} मांग देखें', '{n} ಬೇಡಿಕೆ ನೋಡಿ'],
    'offers.distanceFrom': ['Distance is counted from {place}.', 'दूरी {place} से गिनी गई है।', 'ದೂರವನ್ನು {place}ದಿಂದ ಲೆಕ್ಕ ಹಾಕಲಾಗಿದೆ.'],
    'offers.wants': ['{crop} needed', '{crop} चाहिए', '{crop} ಬೇಕಾಗಿದೆ'],
    'offers.left': ['Still needed', 'अभी और चाहिए', 'ಇನ್ನೂ ಬೇಕಾಗಿರುವುದು'],
    'offers.pays.pickup': ['Buyer comes and pays for transport', 'खरीदार लेने आएगा, गाड़ी का खर्चा उसका', 'ಖರೀದಿದಾರರೇ ಬರುತ್ತಾರೆ, ಸಾಗಣೆ ಖರ್ಚು ಅವರದು'],
    'offers.pays.deliver': ['You deliver and pay for transport', 'आप पहुंचाएंगे, गाड़ी का खर्चा आपका', 'ನೀವು ತಲುಪಿಸಬೇಕು, ಸಾಗಣೆ ಖರ್ಚು ನಿಮ್ಮದು'],
    'offers.far': ['Too far for this buyer to pick up', 'यह खरीदार इतनी दूर फसल लेने नहीं आ सकता', 'ಇಷ್ಟು ದೂರ ಬಂದು ಬೆಳೆ ಒಯ್ಯಲು ಈ ಖರೀದಿದಾರರಿಗೆ ಆಗುವುದಿಲ್ಲ'],
    'offers.see': ['See my money', 'मेरा पैसा देखें', 'ನನ್ನ ಹಣ ನೋಡಿ'],
    'offers.yes': ['Accept offer', 'सौदा मंजूर है', 'ಒಪ್ಪುತ್ತೇನೆ'],
    'offers.no': ['Not interested', 'मुझे नहीं चाहिए', 'ನನಗೆ ಬೇಡ'],
    'offers.here': ['Count distance from', 'दूरी कहां से गिनें', 'ದೂರ ಎಲ್ಲಿಂದ ಲೆಕ್ಕ'],
    'offers.countAll': ['{n} buyer offers. The ones you can accept come first.', '{n} खरीदारों की मांग। जो आप मंजूर कर सकते हैं, वे पहले हैं।', '{n} ಬೇಡಿಕೆಗಳು. ನೀವು ಒಪ್ಪಬಹುದಾದವು ಮೊದಲು ಇವೆ.'],
    'offers.countOne': ['{n} buyer offer', '{n} खरीदार की मांग', '{n} ಬೇಡಿಕೆ'],
    'offers.none': ['No buyer offers here right now. Try another crop or district.', 'अभी यहां कोई मांग नहीं है। दूसरी फसल या जिला चुनकर देखें।', 'ಈಗ ಇಲ್ಲಿ ಯಾವ ಬೇಡಿಕೆಯೂ ಇಲ್ಲ. ಬೇರೆ ಬೆಳೆ ಅಥವಾ ಜಿಲ್ಲೆ ಆರಿಸಿ ನೋಡಿ.'],
    'offers.skipped': ['Offers you did not want', 'जो आपको नहीं चाहिए थीं', 'ನಿಮಗೆ ಬೇಡವಾದ ಬೇಡಿಕೆಗಳು'],
    'offers.back': ['Bring back', 'वापस लाएं', 'ಮತ್ತೆ ತೋರಿಸಿ'],
    'offers.forCrop': ['{n} buyer offers for {crop}', '{crop} के लिए {n} खरीदारों की मांग', '{crop} ಬೇಕಾಗಿರುವ {n} ಖರೀದಿದಾರರು'],
    'offers.forCropOne': ['{n} buyer offer for {crop}', '{crop} के लिए {n} खरीदार की मांग', '{crop} ಬೇಕಾಗಿರುವ {n} ಖರೀದಿದಾರರು'],
    'offers.yours': ['What can you give?', 'आप कितना दे सकते हैं?', 'ನೀವು ಎಷ್ಟು ಕೊಡಬಹುದು?'],
    'offers.part': ['Give all of it, or just a part.', 'पूरी मात्रा दें या उसका एक हिस्सा।', 'ಪೂರ್ತಿ ಕೊಡಿ ಅಥವಾ ಸ್ವಲ್ಪ ಭಾಗ ಕೊಡಿ.'],
    'offers.errQty': ['Enter a quantity from {min} to {max}. The buyer needs no more than that.', '{min} से {max} के बीच की संख्या लिखें। खरीदार को इससे ज्यादा नहीं चाहिए।', '{min} ರಿಂದ {max} ರ ಒಳಗೆ ಸಂಖ್ಯೆ ಬರೆಯಿರಿ. ಖರೀದಿದಾರರಿಗೆ ಇದಕ್ಕಿಂತ ಹೆಚ್ಚು ಬೇಡ.'],
    'offers.errQuality': ['This buyer cannot take that quality. They take: {quality}.', 'यह खरीदार ऐसी फसल नहीं लेता। वह लेता है: {quality}।', 'ಈ ಖರೀದಿದಾರರು ಅಂತಹ ಬೆಳೆ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ. ಅವರಿಗೆ ಬೇಕಾದ ಗುಣಮಟ್ಟ: {quality}.'],
    'offers.loss': ['The costs are more than the crop value, so you cannot accept this. Try a bigger quantity or a nearer buyer.', 'खर्चा फसल की कीमत से ज्यादा है, इसलिए यह सौदा नहीं हो सकता। ज्यादा मात्रा या पास का खरीदार देखें।', 'ಬೆಳೆಯ ಬೆಲೆಗಿಂತ ಖರ್ಚೇ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಇದನ್ನು ಒಪ್ಪಲು ಆಗುವುದಿಲ್ಲ. ಹೆಚ್ಚು ಬೆಳೆ ಅಥವಾ ಹತ್ತಿರದ ಖರೀದಿದಾರರನ್ನು ನೋಡಿ.'],
    'offers.pending': ['Fill in your quantity, quality and district to see your money.', 'अपनी मात्रा, क्वालिटी और जिला भरें, फिर पैसा दिखेगा।', 'ನಿಮ್ಮ ಪ್ರಮಾಣ, ಗುಣಮಟ್ಟ ಮತ್ತು ಜಿಲ್ಲೆ ತುಂಬಿ, ನಿಮ್ಮ ಹಣ ಕಾಣುತ್ತದೆ.'],
    'offers.change': ['Change my answers', 'मेरे जवाब बदलें', 'ನನ್ನ ಉತ್ತರ ಬದಲಿಸಿ'],

    /* ---------- Buyer needs ---------- */
    'nav.needs': ['My Needs', 'मेरी जरूरतें', 'ನನ್ನ ಬೇಡಿಕೆಗಳು'],
    'need.post': ['Post what you need', 'अपनी जरूरत बताएं', 'ನಿಮಗೆ ಬೇಕಾದುದನ್ನು ಹೇಳಿ'],
    'need.postShort': ['I need this', 'मुझे यह चाहिए', 'ನನಗೆ ಇದು ಬೇಕು'],
    'need.postText': ['Farmers will see this and choose how much they can give.', 'किसान इसे देखेंगे और बताएंगे कि कितना दे सकते हैं।', 'ರೈತರು ಇದನ್ನು ನೋಡಿ, ಎಷ್ಟು ಕೊಡಬಹುದು ಎಂದು ಹೇಳುತ್ತಾರೆ.'],
    'need.listText': ['See what farmers have accepted and what is still needed.', 'देखें किसानों ने कितना देने को कहा और कितना अभी चाहिए।', 'ರೈತರು ಎಷ್ಟು ಒಪ್ಪಿದ್ದಾರೆ, ಇನ್ನೂ ಎಷ್ಟು ಬೇಕು ನೋಡಿ.'],
    'need.business': ['Business name', 'दुकान या कंपनी का नाम', 'ಅಂಗಡಿ ಅಥವಾ ಕಂಪನಿ ಹೆಸರು'],
    'need.businessHelp': ['Farmers will see this name. Do not write a phone number.', 'यह नाम किसानों को दिखेगा। फोन नंबर न लिखें।', 'ಈ ಹೆಸರು ರೈತರಿಗೆ ಕಾಣುತ್ತದೆ. ಫೋನ್ ನಂಬರ್ ಬರೆಯಬೇಡಿ.'],
    'need.district': ['District', 'जिला', 'ಜಿಲ್ಲೆ'],
    'need.buyerPlace': ["Buyer's district", 'खरीदार का जिला', 'ಖರೀದಿದಾರರ ಜಿಲ್ಲೆ'],
    'need.quality': ['Lowest quality accepted', 'कम से कम कैसी फसल चलेगी', 'ಕನಿಷ್ಠ ಎಂತಹ ಗುಣಮಟ್ಟ ಬೇಕು'],
    'need.min.good': ['Good only', 'सिर्फ अच्छी', 'ಚೆನ್ನಾಗಿರುವುದು ಮಾತ್ರ'],
    'need.min.goodHelp': ['Fresh, clean and all alike', 'ताजी, साफ और एक जैसी', 'ತಾಜಾ, ಸ್ವಚ್ಛ, ಎಲ್ಲವೂ ಒಂದೇ ರೀತಿ'],
    'need.min.medium': ['Medium or better', 'ठीक-ठाक या उससे अच्छी', 'ಸಾಧಾರಣ ಅಥವಾ ಅದಕ್ಕಿಂತ ಒಳ್ಳೆಯದು'],
    'need.min.mediumHelp': ['A few marks are fine', 'थोड़े दाग चलेंगे', 'ಸ್ವಲ್ಪ ಕಲೆ ಇದ್ದರೂ ಸರಿ'],
    'need.min.low': ['Any quality', 'कैसी भी फसल', 'ಯಾವ ಗುಣಮಟ್ಟವೂ ಸರಿ'],
    'need.min.lowHelp': ['Marked or damp crop is fine too', 'दाग या नमी वाली भी चलेगी', 'ಕಲೆ ಅಥವಾ ತೇವ ಇದ್ದರೂ ಸರಿ'],
    'need.price': ['Price per quintal in rupees', 'एक क्विंटल का भाव, रुपये में', 'ಕ್ವಿಂಟಾಲ್‌ಗೆ ಬೆಲೆ, ರೂಪಾಯಿಯಲ್ಲಿ'],
    'need.priceHelp': ['This is for good quality. Medium gets 90% of it and low gets 75%.', 'यह अच्छी फसल का भाव है। ठीक-ठाक फसल को इसका 90% और कमजोर को 75% मिलता है।', 'ಇದು ಚೆನ್ನಾಗಿರುವ ಬೆಳೆಯ ಬೆಲೆ. ಸಾಧಾರಣ ಬೆಳೆಗೆ ಇದರ 90%, ಕಡಿಮೆ ಗುಣಮಟ್ಟಕ್ಕೆ 75% ಸಿಗುತ್ತದೆ.'],
    'need.date': ['Needed by', 'कब तक चाहिए', 'ಯಾವಾಗಿನೊಳಗೆ ಬೇಕು'],
    'need.transport': ['Who arranges transport?', 'गाड़ी कौन करेगा?', 'ಗಾಡಿ ಯಾರು ಮಾಡುತ್ತಾರೆ?'],
    'need.by.pickup': ['Buyer picks up', 'खरीदार लेने आएगा', 'ಖರೀದಿದಾರರು ಬಂದು ಒಯ್ಯುತ್ತಾರೆ'],
    'need.by.pickupHelp': ['Only from farmers within 200 km. They pay nothing for transport.', 'सिर्फ 200 किमी तक के किसानों से। उन्हें गाड़ी का कोई खर्चा नहीं।', '200 ಕಿ.ಮೀ ಒಳಗಿನ ರೈತರಿಂದ ಮಾತ್ರ. ಅವರಿಗೆ ಸಾಗಣೆ ಖರ್ಚು ಇಲ್ಲ.'],
    'need.by.deliver': ['Farmer delivers', 'किसान पहुंचाएगा', 'ರೈತರು ತಲುಪಿಸುತ್ತಾರೆ'],
    'need.by.deliverHelp': ['The farmer pays for transport', 'गाड़ी का खर्चा किसान का', 'ಸಾಗಣೆ ಖರ್ಚು ರೈತರದು'],
    'need.selectCrop': ['Select a crop', 'फसल चुनें', 'ಬೆಳೆ ಆರಿಸಿ'],
    'need.selectQuality': ['Select the quality', 'क्वालिटी चुनें', 'ಗುಣಮಟ್ಟ ಆರಿಸಿ'],
    'need.submit': ['Post my need', 'मेरी जरूरत भेजें', 'ನನ್ನ ಬೇಡಿಕೆ ಹಾಕಿ'],
    'need.save': ['Save changes', 'बदलाव सेव करें', 'ಬದಲಾವಣೆ ಉಳಿಸಿ'],
    'need.note': ['Saved only on this device for now. No payment happens here.', 'अभी यह सिर्फ इसी फोन या कंप्यूटर में रहेगा। यहां पैसे का लेन-देन नहीं होता।', 'ಸದ್ಯಕ್ಕೆ ಇದು ಈ ಫೋನ್ ಅಥವಾ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಇರುತ್ತದೆ. ಇಲ್ಲಿ ಹಣದ ವ್ಯವಹಾರ ಇಲ್ಲ.'],
    'need.editTitle': ['Change your need', 'अपनी जरूरत बदलें', 'ನಿಮ್ಮ ಬೇಡಿಕೆ ಬದಲಿಸಿ'],
    'need.editText': ['Orders that farmers already accepted will not change.', 'किसान जो ऑर्डर मंजूर कर चुके हैं, वे नहीं बदलेंगे।', 'ರೈತರು ಈಗಾಗಲೇ ಒಪ್ಪಿದ ಆರ್ಡರ್‌ಗಳು ಬದಲಾಗುವುದಿಲ್ಲ.'],
    'need.cropLocked': ['Farmers have accepted, so the crop cannot change.', 'किसान हां कह चुके हैं, इसलिए फसल नहीं बदल सकती।', 'ರೈತರು ಒಪ್ಪಿದ್ದಾರೆ, ಆದ್ದರಿಂದ ಬೆಳೆ ಬದಲಿಸಲು ಆಗುವುದಿಲ್ಲ.'],
    'need.already': ['Farmers have already accepted {qty}.', 'किसान {qty} देने को हां कह चुके हैं।', 'ರೈತರು ಈಗಾಗಲೇ {qty} ಕೊಡಲು ಒಪ್ಪಿದ್ದಾರೆ.'],
    'need.errBusiness': ['Write your business name', 'दुकान या कंपनी का नाम लिखें', 'ಅಂಗಡಿ ಅಥವಾ ಕಂಪನಿ ಹೆಸರು ಬರೆಯಿರಿ'],
    'need.errLong': ['Use a shorter name, up to {n} letters', 'छोटा नाम लिखें, {n} अक्षर तक', 'ಚಿಕ್ಕ ಹೆಸರು ಬರೆಯಿರಿ, {n} ಅಕ್ಷರದವರೆಗೆ'],
    'need.errPhone': ['Do not write a phone number here', 'यहां फोन नंबर न लिखें', 'ಇಲ್ಲಿ ಫೋನ್ ನಂಬರ್ ಬರೆಯಬೇಡಿ'],
    'need.errAccepted': ['Farmers have already accepted {n} quintals. Enter from {n} to 100.', 'किसान {n} क्विंटल देने को हां कह चुके हैं। {n} से 100 के बीच लिखें।', 'ರೈತರು ಈಗಾಗಲೇ {n} ಕ್ವಿಂಟಾಲ್ ಒಪ್ಪಿದ್ದಾರೆ. {n} ರಿಂದ 100 ರ ಒಳಗೆ ಬರೆಯಿರಿ.'],
    'need.errQuality': ['Choose the lowest quality you accept', 'चुनें कि कम से कम कैसी फसल चलेगी', 'ಕನಿಷ್ಠ ಎಂತಹ ಗುಣಮಟ್ಟ ಬೇಕು ಎಂದು ಆರಿಸಿ'],
    'need.errPrice': ['Enter a price from ₹100 to ₹50,000', '₹100 से ₹50,000 के बीच का भाव लिखें', '₹100 ರಿಂದ ₹50,000 ರ ಒಳಗೆ ಬೆಲೆ ಬರೆಯಿರಿ'],
    'need.errDate': ['Choose the date you need it by', 'तारीख चुनें, कब तक चाहिए', 'ಯಾವಾಗಿನೊಳಗೆ ಬೇಕು, ದಿನಾಂಕ ಆರಿಸಿ'],
    'need.errPast': ['This date is over. Choose today or a later day.', 'यह तारीख निकल चुकी है। आज या आगे की तारीख चुनें।', 'ಈ ದಿನಾಂಕ ಮುಗಿದಿದೆ. ಇವತ್ತು ಅಥವಾ ಮುಂದಿನ ದಿನ ಆರಿಸಿ.'],
    'need.errTransport': ['Choose who arranges transport', 'चुनें कि गाड़ी कौन करेगा', 'ಗಾಡಿ ಯಾರು ಮಾಡುತ್ತಾರೆ ಆರಿಸಿ'],
    'need.status.open': ['Open', 'खुली है', 'ತೆರೆದಿದೆ'],
    'need.status.filled': ['Filled', 'पूरी हुई', 'ಪೂರ್ತಿ ಆಯ್ತು'],
    'need.status.closed': ['Closed', 'बंद है', 'ಮುಚ್ಚಿದೆ'],
    'need.status.expired': ['Expired', 'तारीख निकल गई', 'ದಿನಾಂಕ ಮುಗಿದಿದೆ'],
    'need.filled': ['Filled', 'मिल गई', 'ಸಿಕ್ಕಿದೆ'],
    'need.remaining': ['Remaining', 'बाकी', 'ಬಾಕಿ'],
    'need.takes': ['Farmers who accepted', 'जिन किसानों ने हां कहा', 'ಒಪ್ಪಿದ ರೈತರು'],
    'need.noTakes': ['No farmer has accepted yet.', 'अभी किसी किसान ने हां नहीं कहा।', 'ಇನ್ನೂ ಯಾವ ರೈತರೂ ಒಪ್ಪಿಲ್ಲ.'],
    'need.farmerFrom': ['Farmer in {place}', '{place} का किसान', '{place} ರೈತರು'],
    'need.close': ['Close need', 'जरूरत बंद करें', 'ಬೇಡಿಕೆ ಮುಚ್ಚಿ'],
    'need.closeSure': ['Farmers will no longer see this, and you cannot open it again. Accepted orders stay.', 'किसानों को यह नहीं दिखेगी और इसे फिर से खोल नहीं सकते। मंजूर हुए ऑर्डर बने रहेंगे।', 'ಇದು ರೈತರಿಗೆ ಕಾಣುವುದಿಲ್ಲ, ಮತ್ತೆ ತೆರೆಯಲೂ ಆಗುವುದಿಲ್ಲ. ಒಪ್ಪಿದ ಆರ್ಡರ್‌ಗಳು ಇರುತ್ತವೆ.'],
    'need.closeYes': ['Yes, close it', 'हां, बंद करें', 'ಹೌದು, ಮುಚ್ಚಿ'],
    'need.closeNo': ['Keep it open', 'खुली रहने दें', 'ತೆರೆದಿರಲಿ'],
    'need.posted': ['Posted. Farmers can see it now. Switch to Farmer at the top to try it.', 'जरूरत भेज दी गई। अब किसान इसे देख सकते हैं। देखने के लिए ऊपर किसान चुनें।', 'ಬೇಡಿಕೆ ಹಾಕಲಾಗಿದೆ. ಈಗ ರೈತರಿಗೆ ಕಾಣುತ್ತದೆ. ನೋಡಲು ಮೇಲೆ ರೈತ ಆರಿಸಿ.'],
    'need.savedDone': ['Your changes are saved.', 'आपके बदलाव सेव हो गए।', 'ನಿಮ್ಮ ಬದಲಾವಣೆ ಉಳಿದಿದೆ.'],
    'need.closedDone': ['Closed. Farmers no longer see this need.', 'बंद हो गई। अब किसानों को यह नहीं दिखेगी।', 'ಮುಚ್ಚಲಾಗಿದೆ. ಈ ಬೇಡಿಕೆ ಇನ್ನು ರೈತರಿಗೆ ಕಾಣುವುದಿಲ್ಲ.'],
    'need.empty': ['You have not posted a need yet', 'आपने अभी कोई जरूरत नहीं बताई', 'ನೀವು ಇನ್ನೂ ಬೇಡಿಕೆ ಹಾಕಿಲ್ಲ'],
    'need.emptyHelp': ['Say which crop you need and your price. Farmers will choose how much they can give.', 'बताएं कौन सी फसल चाहिए और क्या भाव देंगे। किसान बताएंगे कि कितना दे सकते हैं।', 'ಯಾವ ಬೆಳೆ ಬೇಕು, ಎಷ್ಟು ಬೆಲೆ ಕೊಡುತ್ತೀರಿ ಹೇಳಿ. ಎಷ್ಟು ಕೊಡಬಹುದು ಎಂದು ರೈತರು ಹೇಳುತ್ತಾರೆ.'],
    'need.onDevice': ['Posted on this device', 'इसी फोन या कंप्यूटर से', 'ಈ ಸಾಧನದಿಂದ ಹಾಕಿದ್ದು'],
    'need.pricesText': ['See what mandis pay today before you set your price.', 'अपना भाव तय करने से पहले देखें कि आज मंडी में क्या भाव है।', 'ನಿಮ್ಮ ಬೆಲೆ ನಿರ್ಧರಿಸುವ ಮೊದಲು ಇವತ್ತು ಮಂಡಿಯಲ್ಲಿ ಎಷ್ಟಿದೆ ನೋಡಿ.'],
    'need.finalTitle': ['Need a crop for your business?', 'अपने काम के लिए फसल चाहिए?', 'ನಿಮ್ಮ ವ್ಯಾಪಾರಕ್ಕೆ ಬೆಳೆ ಬೇಕಾ?'],
    'need.finalText': ['Say what you need in one short form. No login.', 'एक छोटे फॉर्म में बताएं क्या चाहिए। लॉगिन नहीं।', 'ಒಂದು ಚಿಕ್ಕ ಫಾರ್ಮ್‌ನಲ್ಲಿ ಏನು ಬೇಕು ಹೇಳಿ. ಲಾಗಿನ್ ಬೇಡ.'],

    /* Made-up buyers of the sample needs in data.js */
    'need.s1': ['Happy Kitchen Company', 'खुश रसोई कंपनी', 'ಖುಷಿ ಅಡುಗೆಮನೆ ಕಂಪನಿ'],
    'need.s2': ['Red Kite Sauce Factory', 'लाल पतंग चटनी कारखाना', 'ಕೆಂಪು ಗಾಳಿಪಟ ಸಾಸ್ ಕಾರ್ಖಾನೆ'],
    'need.s3': ['Silver Spoon Hotel', 'चांदी चम्मच होटल', 'ಬೆಳ್ಳಿ ಚಮಚ ಹೋಟೆಲ್'],
    'need.s4': ['White Crane Rice Mill', 'सफेद बगुला चावल मिल', 'ಬಿಳಿ ಕೊಕ್ಕರೆ ಅಕ್ಕಿ ಮಿಲ್'],
    'need.s5': ['Warm Bread Bakery', 'गरम रोटी बेकरी', 'ಬಿಸಿ ಬ್ರೆಡ್ ಬೇಕರಿ'],
    'need.s6': ['Crispy Moon Chips', 'कुरकुरा चांद चिप्स', 'ಗರಿಗರಿ ಚಂದ್ರ ಚಿಪ್ಸ್'],
    'need.s7': ['Brown Hen Feeds', 'भूरी मुर्गी दाना कंपनी', 'ಕಂದು ಕೋಳಿ ಆಹಾರ ಕಂಪನಿ'],
    'need.s8': ['Spicy Parrot Masala', 'तीखा तोता मसाला', 'ಖಾರದ ಗಿಳಿ ಮಸಾಲೆ'],

    /* ---------- Photo descriptions ---------- */
    'alt.hero': ['A farmer sowing in a green paddy field, with coconut palms behind', 'धान के हरे खेत में बुवाई करता किसान, पीछे नारियल के पेड़', 'ಹಸಿರು ಭತ್ತದ ಗದ್ದೆಯಲ್ಲಿ ಬಿತ್ತುತ್ತಿರುವ ರೈತ, ಹಿಂದೆ ತೆಂಗಿನ ಮರಗಳು'],
    'alt.mandi': ['A vegetable seller sitting among heaps of beans, carrots and brinjal', 'फली, गाजर और बैंगन के ढेर के बीच बैठा सब्जी वाला', 'ಬೀನ್ಸ್, ಕ್ಯಾರೆಟ್, ಬದನೆಕಾಯಿ ರಾಶಿಯ ನಡುವೆ ಕುಳಿತ ತರಕಾರಿ ವ್ಯಾಪಾರಿ'],
    'alt.porters': ['Workers carrying vegetable baskets on their heads in a wholesale market', 'थोक मंडी में सिर पर सब्जी की टोकरी उठाए मजदूर', 'ಸಗಟು ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ತಲೆಯ ಮೇಲೆ ತರಕಾರಿ ಬುಟ್ಟಿ ಹೊತ್ತ ಕೆಲಸಗಾರರು'],
    'alt.group': ['Four women farmers walking through a green field', 'हरे खेत में चलती चार महिला किसान', 'ಹಸಿರು ಹೊಲದಲ್ಲಿ ನಡೆಯುತ್ತಿರುವ ನಾಲ್ಕು ರೈತ ಮಹಿಳೆಯರು'],
    'alt.truck': ['An orange goods truck on a village road', 'गांव की सड़क पर नारंगी रंग का ट्रक', 'ಹಳ್ಳಿ ರಸ್ತೆಯಲ್ಲಿ ಕಿತ್ತಳೆ ಬಣ್ಣದ ಲಾರಿ'],
    'alt.farmer': ['A farmer standing with two white bullocks', 'दो सफेद बैलों के साथ खड़ा किसान', 'ಎರಡು ಬಿಳಿ ಎತ್ತುಗಳ ಜೊತೆ ನಿಂತಿರುವ ರೈತ']
  };

  function translate(lang, key, values) {
    var row = TEXT[key];
    if (!row) {
      console.error('Missing text key: ' + key);
      return '';
    }
    return row[LANGS.indexOf(lang)].replace(/\{(\w+)\}/g, function (m, name) {
      return values && values[name] !== undefined ? values[name] : m;
    });
  }

  var I18n = { LANGS: LANGS, LANG_NAMES: LANG_NAMES, TEXT: TEXT, translate: translate };
  if (typeof module !== 'undefined' && module.exports) module.exports = I18n;
  else root.I18n = I18n;
})(this);
