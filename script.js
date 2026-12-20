/* ============================================================
   Multi-language support: Bengali / English / Hindi
   ============================================================ */
(() => {
  'use strict';

  const translations = {
    bn: {
      nav_home: 'প্রধান পৃষ্ঠা',
      nav_pages: 'পৃষ্ঠাসমূহ',
      nav_memory: 'স্মৃতি',
      eyebrow: 'একটু স্বীকারোক্তি',
      title1: 'তোমার কাছে',
      title2: 'একটা কথা ছিল...',
      signature: '— তোমার কাছে একজন',
      cta: 'আমাকে উত্তর দাও 💌',
      pages_title: 'কিছু ছোট ছোট কথা',
      reason_title: 'কেন আমি তোমাকে ভালোবাসি',
      reason_text: 'তুমি জানো না, তোমার ছোট ছোট অভ্যাসগুলোই আমাকে তোমার প্রেমে ফেলেছে।',
      reason_btn: 'একটা কারণ দেখতে ক্লিক করো 💗',
      message_title: 'তোমার জন্য একটা বার্তা',
      message_text: 'তুমি যদি কখনো দুঃখ পাও, মনে রেখো — কেউ একজন সবসময় তোমার পাশে আছে।',
      message_btn: 'একটা গোপন বার্তা প্রকাশ করো 💌',
      answer_title: 'তো... তুমি কি বলবে?',
      answer_sub: 'তুমি যা বলবে, সেটাই আমার কাছে সবচেয়ে গুরুত্বপূর্ণ।',
      label_name: 'তোমার নাম',
      ph_name: 'তোমার নাম',
      label_answer: 'তোমার উত্তর',
      radio_yes: 'হ্যাঁ, আমি রাজি 💖',
      radio_maybe: 'আমাকে একটু ভাবতে দাও...',
      radio_no: 'না, দুঃখিত 😔',
      label_msg: 'কিছু বলতে চাইলে লেখো (ঐচ্ছিক)',
      ph_msg: 'কিছু বলতে চাইলে লেখো...',
      submit: 'আমার উত্তর পাঠাও 💌',
      success_title: 'ধন্যবাদ!',
      success_text: 'তোমার উত্তর আমার কাছে পৌঁছে যাবে। 🫶',
      memory_title: 'ছোট ছোট মুহূর্ত',
      memory_sub: 'যে মুহূর্তগুলো আমাকে তোমার প্রেমে ফেলেছে।',
      mem1: 'রাত জুড়ে তোমার সাথে কথা বলা।',
      mem2: 'সকালে তোমার প্রথম মেসেজটা।',
      mem3: 'তোমার প্রিয় গানগুলো শোনা।',
      mem4: 'তোমার হাসিটা দেখার জন্য অপেক্ষা করা।'
    },
    en: {
      nav_home: 'Home',
      nav_pages: 'Pages',
      nav_memory: 'Memories',
      eyebrow: 'A little confession',
      title1: 'To you',
      title2: 'I have something to say...',
      signature: '— someone who cares',
      cta: 'Give me your answer 💌',
      pages_title: 'Some little things',
      reason_title: 'Why I love you',
      reason_text: 'You don\'t know, but your little habits made me fall for you.',
      reason_btn: 'Click to see one reason 💗',
      message_title: 'A message for you',
      message_text: 'If you ever feel sad, remember — someone is always by your side.',
      message_btn: 'Reveal a secret message 💌',
      answer_title: 'So... what do you say?',
      answer_sub: 'Whatever you say matters most to me.',
      label_name: 'Your name',
      ph_name: 'Your name',
      label_answer: 'Your answer',
      radio_yes: 'Yes, I will 💖',
      radio_maybe: 'Let me think...',
      radio_no: 'No, sorry 😔',
      label_msg: 'Anything you want to say (optional)',
      ph_msg: 'Write something...',
      submit: 'Send my answer 💌',
      success_title: 'Thank you!',
      success_text: 'Your answer will reach me. 🫶',
      memory_title: 'Little moments',
      memory_sub: 'The moments that made me fall for you.',
      mem1: 'Talking to you all night.',
      mem2: 'Your first message in the morning.',
      mem3: 'Listening to your favourite songs.',
      mem4: 'Waiting to see your smile.'
    },
    hi: {
      nav_home: 'होम',
      nav_pages: 'पेज',
      nav_memory: 'यादें',
      eyebrow: 'एक छोटी सी स्वीकारोक्ति',
      title1: 'तुमसे',
      title2: 'एक बात कहनी थी...',
      signature: '— तुम्हारा कोई',
      cta: 'मुझे अपना जवाब दो 💌',
      pages_title: 'कुछ छोटी-छोटी बातें',
      reason_title: 'मैं तुम्हें क्यों प्यार करता हूँ',
      reason_text: 'तुम नहीं जानती, तुम्हारी छोटी-छोटी आदतों ने मुझे तुमसे प्यार करा दिया।',
      reason_btn: 'एक कारण देखने के लिए क्लिक करो 💗',
      message_title: 'तुम्हारे लिए एक संदेश',
      message_text: 'अगर तुम्हें कभी उदासी हो, याद रखना — कोई हमेशा तुम्हारे साथ है।',
      message_btn: 'एक गुप्त संदेश प्रकट करो 💌',
      answer_title: 'तो... तुम क्या कहोगी?',
      answer_sub: 'तुम जो कहोगी, वही मेरे लिए सबसे ज़रूरी है।',
      label_name: 'तुम्हारा नाम',
      ph_name: 'तुम्हारा नाम',
      label_answer: 'तुम्हारा जवाब',
      radio_yes: 'हाँ, मैं राज़ी हूँ 💖',
      radio_maybe: 'मुझे थोड़ा सोचने दो...',
      radio_no: 'नहीं, माफ़ करना 😔',
      label_msg: 'कुछ कहना चाहते हो (वैकल्पिक)',
      ph_msg: 'कुछ लिखो...',
      submit: 'अपना जवाब भेजो 💌',
      success_title: 'धन्यवाद!',
      success_text: 'तुम्हारा जवाब मुझे मिल जाएगा। 🫶',
      memory_title: 'छोटी-छोटी यादें',
      memory_sub: 'वे पल जिन्होंने मुझे तुमसे प्यार कराया।',
      mem1: 'रात भर तुमसे बात करना।',
      mem2: 'सुबह तुम्हारा पहला संदेश।',
      mem3: 'तुम्हारे पसंदीदा गाने सुनना।',
      mem4: 'तुम्हारी मुस्कान देखने का इंतज़ार करना।'
    }
  };

  let currentLanguage = 'en';

  function applyTranslations(language) {
    currentLanguage = translations[language] ? language : 'en';
    const strings = translations[currentLanguage];

    document.documentElement.lang = currentLanguage;
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      if (strings[key]) element.textContent = strings[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
      const key = element.dataset.i18nPlaceholder;
      if (strings[key]) element.placeholder = strings[key];
    });
  }

  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.addEventListener('click', () => applyTranslations(button.dataset.lang));
  });

  const reasonButton = document.querySelector('[data-reason-btn]');
  const reasonText = document.querySelector('[data-reason-text]');
  if (reasonButton && reasonText) {
    reasonButton.addEventListener('click', () => {
      reasonText.hidden = false;
    });
  }

  const messageButton = document.querySelector('[data-message-btn]');
  const messageText = document.querySelector('[data-message-text]');
  if (messageButton && messageText) {
    messageButton.addEventListener('click', () => {
      messageText.hidden = false;
    });
  }

  const form = document.querySelector('[data-answer-form]');
  const success = document.querySelector('[data-success]');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (success) success.hidden = false;
    });
  }

  applyTranslations(currentLanguage);
})();