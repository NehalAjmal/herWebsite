// src/legalContent.js
// Identical copy of herbloom/constants/legalContent.js (the app). Change both together.
//
// Blocks: { p: 'text' } a paragraph, { h: 'text' } a small heading,
// { list: ['item', ...] } a bulleted list. **text** is shown in bold.

export const LEGAL_UPDATED = '21 December 2026';

const SUPPORT_CONTACTS = ['WhatsApp: +91 92506 15962', 'WhatsApp: +91 87076 56458'];

export const PRIVACY = {
  title: 'Privacy Policy',
  updated: LEGAL_UPDATED,
  intro: [
    "HerBloom is a women's health app made in India. Your health information is personal. This policy explains in plain words what we collect, why, where it is stored, who else handles it, and how you can delete it.",
    "By using HerBloom you agree to this policy. If you don't agree, please don't use the app.",
  ],
  sections: [
    {
      title: '1. Who can use HerBloom',
      blocks: [
        { p: 'HerBloom is for people aged **18 or older**. We ask for your date of birth when you sign up and do not create accounts for anyone under 18.' },
        { p: 'If we learn that an account belongs to someone under 18, we will delete it and its data. If you tell us during sign-up that you are under 18, the account you just made is deleted straight away.' },
        { p: 'People under 18 can use **reading mode** to read our health guides. Reading mode needs no account, and we collect no personal information in it. The only thing saved is a setting on your own phone so the app opens in reading mode next time.' },
      ],
    },
    {
      title: '2. What we collect',
      blocks: [
        { h: 'Account details' },
        {
          list: [
            'Your name and email address.',
            'Your date of birth, to check your age and to show your age on the doctor summary.',
            'Your WhatsApp number, only if you add it. We use it only when you contact us for support or a payment.',
            'Your health goal, and when you agreed to these terms.',
          ],
        },
        { h: 'Health information you log' },
        {
          list: [
            'Period start and end dates, and flow.',
            'Your usual cycle and period length.',
            'Symptoms, mood and notes you add for a day or a period.',
          ],
        },
        { p: 'Logging is always optional. HerBloom uses it to show your predictions and insights.' },
        { h: 'Health Vault' },
        { p: 'The documents you upload, such as blood reports, ultrasounds and prescriptions, with the name, type and date you give them.' },
        { h: 'AI chat' },
        { p: 'The questions you ask HerBloom AI and its replies. They are saved in your account so you can read them again.' },
        { h: 'Payments' },
        { p: 'If you buy Premium: the plan, the amount, the UPI reference number (UTR) you enter, and the date. You pay in your own UPI app. We never see or store your UPI PIN, bank details or card details.' },
        { h: 'Technical error reports' },
        { p: 'If the app hits an error, it sends a short technical report: the error message, the screen, the app version, your phone model and operating system, and your account ID. These reports never include your health information.' },
        { p: "We don't use advertising, analytics or tracking tools. We don't collect your location or your contacts." },
      ],
    },
    {
      title: '3. How we use it',
      blocks: [
        {
          list: [
            'To run your account and keep you signed in.',
            'To predict your periods and fertile window, and to show your cycle insights.',
            'To send the reminders you turn on. Reminders are scheduled on your phone; we do not run a notification server.',
            'To store and show your Health Vault documents.',
            'To answer your questions in HerBloom AI.',
            'To check your payment and turn on Premium.',
            'To fix problems and keep the app working.',
            'To reply when you contact us.',
          ],
        },
        { p: "We don't sell your information and we don't use it for advertising." },
      ],
    },
    {
      title: '4. Where your data is stored and who handles it',
      blocks: [
        { p: 'We use a few trusted companies to run HerBloom. They handle your data only to provide their service to us.' },
        {
          list: [
            '**Google Firebase**: sign-in, and the database for your profile, logs, chats and vault records. The database is in Mumbai, India.',
            '**Appwrite**: storage for your Health Vault files, and the small server that connects the app to the AI. It is in Singapore.',
            '**Google Gemini**: the AI that writes HerBloom AI replies. Please read section 5.',
            '**Google Sign-In**: only if you choose to sign in with Google.',
          ],
        },
        { p: 'Some of this processing happens outside India, for example in Singapore.' },
        { p: 'We may share information if the law requires it, or to protect the safety of our users.' },
      ],
    },
    {
      title: '5. HerBloom AI and your privacy',
      blocks: [
        { p: "When you send a message to HerBloom AI, the message and your recent chat are sent to Google's Gemini service to write a reply. We don't send your name, email or other account details with it." },
        { p: "**Please note:** HerBloom currently uses Google's free Gemini service. On this service Google may use what you send to improve its products, and trained reviewers at Google may read some messages. Please don't share your name, phone number, address, or anything else that identifies you or someone else." },
        { p: 'We plan to move to a paid Gemini service, where Google does not use messages this way. We will update this policy when we do.' },
        { p: "Some messages never reach the AI. If a message sounds like an emergency, the app shows emergency numbers on your phone. Common questions are answered from HerBloom's own articles." },
      ],
    },
    {
      title: '6. On your phone',
      blocks: [
        { p: 'HerBloom keeps a copy of your data on your phone so the app works offline. It is removed when you log out.' },
        { p: 'The doctor summary PDF is made on your phone and is shared only if you choose to share it.' },
      ],
    },
    {
      title: '7. How we protect your data',
      blocks: [
        {
          list: [
            'Everything the app sends uses encrypted connections (HTTPS).',
            'Security rules let only you read and change your own data.',
            'Vault files are private to your account and open through short-lived links.',
            'Our AI and server keys are kept on our server, not inside the app.',
          ],
        },
        { p: 'No online service is perfectly secure, but we work hard to protect your data. Please use a strong password and keep it private.' },
      ],
    },
    {
      title: '8. Keeping and deleting your data',
      blocks: [
        { p: 'We keep your data while you have an account.' },
        { p: 'You can delete any vault document from the Vault at any time.' },
        { p: 'You can delete your whole account from **Profile > Settings > Delete Account**. This straight away deletes your profile, period and symptom logs, AI chats, vault documents and their files, and your AI usage count.' },
        { p: 'Two things are kept after you delete your account: payment records, which we may need for accounting and by law, and technical error reports, which contain no health information.' },
      ],
    },
    {
      title: '9. Your rights',
      blocks: [
        { p: "Under India's Digital Personal Data Protection Act, 2023, you can:" },
        {
          list: [
            'Ask what data we hold about you.',
            'Correct it. You can edit most of it in the app.',
            'Delete it.',
            'Withdraw your consent by deleting your account.',
            'Complain to us, and if you are not satisfied, to the Data Protection Board of India.',
            'Nominate someone to use these rights for you if you cannot.',
          ],
        },
        { p: 'To use any of these rights, contact us (section 11). We will reply within 30 days.' },
      ],
    },
    {
      title: '10. Changes to this policy',
      blocks: [
        { p: 'If we change this policy in an important way, we will tell you in the app. The date at the top shows when it last changed.' },
      ],
    },
    {
      title: '11. Contact us',
      blocks: [
        { p: 'For privacy questions, requests or complaints, message us on WhatsApp:' },
        { list: SUPPORT_CONTACTS },
        { p: 'Grievance contact: Nehal Ajmal, co-founder.' },
        { p: 'Thank you for trusting HerBloom with your health.' },
      ],
    },
  ],
};

export const TERMS = {
  title: 'Terms of Service',
  updated: LEGAL_UPDATED,
  intro: [
    "These terms are the agreement between you and HerBloom for using the HerBloom app. By creating an account or using the app, you agree to them. If you don't agree, please don't use HerBloom.",
  ],
  sections: [
    {
      title: '1. What HerBloom is',
      blocks: [
        { p: 'HerBloom helps you track your periods and cycle, log symptoms and mood, see cycle insights, keep health documents in the Health Vault, read health articles, get reminders, and ask questions to HerBloom AI.' },
        { p: "Support for more life stages, such as pregnancy and menopause, is planned. These are marked 'Available soon' in the app." },
      ],
    },
    {
      title: '2. HerBloom is not medical advice',
      blocks: [
        { p: '**HerBloom is not a medical device and does not give medical advice, diagnosis or treatment.** Predictions, insights, articles, reminders and AI replies are for information only.' },
        { p: 'Always ask a qualified doctor about symptoms, medicines, pregnancy or any health concern.' },
        { p: "**Don't use HerBloom's predictions as contraception**, or to plan or avoid a pregnancy." },
        { p: 'If you think you have a medical emergency, call **112** or go to the nearest hospital straight away.' },
      ],
    },
    {
      title: '3. Your account',
      blocks: [
        {
          list: [
            'You must be **18 or older** to create an account. People under 18 can read our health guides in reading mode, without an account.',
            'The information you give must be true and up to date.',
            'One account is for one person. Keep your password private.',
            'You are responsible for what happens in your account. Tell us straight away if you think someone else has used it.',
          ],
        },
      ],
    },
    {
      title: '4. Your data',
      blocks: [
        { p: 'Your health data belongs to you. You allow us to store and process it only to run HerBloom, as explained in our Privacy Policy. You can delete it at any time.' },
      ],
    },
    {
      title: '5. Free plan',
      blocks: [
        {
          list: [
            'Period tracking, predictions, reminders and articles.',
            'Basic cycle insights.',
            'Up to **5 documents** in the Health Vault.',
            'Up to **10 HerBloom AI messages a day**. The count resets at midnight, your time.',
          ],
        },
      ],
    },
    {
      title: '6. Premium',
      blocks: [
        { h: 'Prices' },
        { list: ['Monthly: ₹149 a month.', 'Yearly: ₹1199 a year.'] },
        { h: 'What you get' },
        {
          list: [
            'Unlimited Health Vault documents.',
            'Up to 50 HerBloom AI messages a day.',
            'Advanced cycle insights and the doctor summary PDF.',
            'Priority support from our team.',
          ],
        },
        { h: 'How to pay' },
        { p: "Tap **Pay with UPI app** in HerBloom and pay in your UPI app. Then tap **I've paid** and enter the UPI reference number (UTR). We check the payment and turn on Premium, usually within a few hours. You can also send your payment screenshot to us on WhatsApp." },
        { p: 'UPI ID: **9250615962@ybl**' },
        { h: 'Renewal' },
        { p: 'Premium does not renew automatically. We remind you before it ends. When it ends you move back to the Free plan. Documents you already stored stay in your vault, but you can only add new ones while you are within the free limit.' },
        { h: 'Refunds' },
        { p: 'Message us on WhatsApp about any payment problem. We look at refund requests one by one.' },
        { h: 'Changes' },
        { p: "We may change features, limits or prices. We will tell you in the app first, and changes won't affect a plan you have already paid for." },
      ],
    },
    {
      title: '7. Fair use',
      blocks: [
        { p: 'Please do not:' },
        {
          list: [
            "Access someone else's account or data.",
            'Try to get around limits or security.',
            'Copy, change or reverse engineer the app.',
            "Upload anything illegal, harmful, or that isn't yours to share.",
            'Use bots or scripts to send messages to HerBloom AI.',
            'Use HerBloom for fraud.',
          ],
        },
        { p: 'We may suspend or close accounts that break these terms.' },
      ],
    },
    {
      title: '8. HerBloom AI',
      blocks: [
        { p: 'HerBloom AI gives general health information. It can be wrong, incomplete or out of date, so check anything important with a doctor.' },
        { p: "Don't share details that identify you or others in the chat. Our Privacy Policy explains how AI messages are handled." },
        { p: 'HerBloom AI is not for emergencies.' },
      ],
    },
    {
      title: '9. Predictions and insights',
      blocks: [
        { p: "Every body is different. Predictions and insights are estimates based on what you log, and they won't always match what happens. HerBloom does not promise that they are accurate." },
      ],
    },
    {
      title: '10. Health Vault',
      blocks: [
        { p: 'You are responsible for the documents you upload. Please keep your own copies of important medical records.' },
      ],
    },
    {
      title: '11. Our responsibility',
      blocks: [
        { p: 'We work to keep HerBloom running and accurate, but we provide it "as is" and cannot promise it will always be available or free of errors.' },
        { p: 'As far as the law allows, HerBloom is not responsible for indirect or unexpected losses from using the app. Nothing in these terms takes away rights you have under Indian consumer law.' },
      ],
    },
    {
      title: '12. Ending your account',
      blocks: [
        { p: 'You can delete your account at any time from Profile > Settings > Delete Account.' },
      ],
    },
    {
      title: '13. Law',
      blocks: [{ p: 'These terms are governed by the laws of India, and disputes go to the courts of India.' }],
    },
    {
      title: '14. Changes to these terms',
      blocks: [
        { p: 'If we change these terms in an important way, we will tell you in the app. Using HerBloom after that means you accept the new terms.' },
      ],
    },
    {
      title: '15. Contact us',
      blocks: [
        { p: 'For support, payments, feedback or complaints, message us on WhatsApp:' },
        { list: SUPPORT_CONTACTS },
        { p: 'Thank you for being part of HerBloom.' },
      ],
    },
  ],
};
