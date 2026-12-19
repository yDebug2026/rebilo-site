/**
 * Content for the "How to cancel" guides. Every step here was checked against the service's own
 * help pages on CHECKED. When you update a guide, re-check the official page and bump CHECKED.
 * Use **double asterisks** around button and menu labels.
 */
const CHECKED = '2026-12-05';

const PLAY_SUBS = 'https://play.google.com/store/account/subscriptions';

/** Shared section for services that can also be bought through Google Play. */
const playBilled = (name) => ({
  title: 'If you pay through Google Play',
  intro: `If you subscribed to ${name} inside its Android app and pay through Google Play, cancel it in Google Play instead:`,
  steps: [
    'Open the **Play Store** app and go to your subscriptions, or visit play.google.com/store/account/subscriptions. ([Full Google Play guide](google-play-subscription))',
    `Select ${name}.`,
    'Tap **Cancel subscription** and follow the instructions.',
  ],
});

const guides = [
  {
    slug: 'netflix',
    name: 'Netflix',
    company: 'Netflix',
    teaser: 'including plans billed by Jio, Airtel or Vi',
    description:
      'How to cancel your Netflix membership in India on the website, what to do if Jio, Airtel or Vi bills you, and how long you can keep watching.',
    summary:
      'Netflix is cancelled from its Manage your membership page in a browser. Signing out or deleting the app does not cancel it. You can keep watching until the end of the period you have paid for.',
    directUrl: 'https://www.netflix.com/cancelplan',
    directLabel: 'Open Netflix’s cancel page',
    sections: [
      {
        title: 'Cancel on the Netflix website',
        steps: [
          'Go to netflix.com/cancelplan and sign in if asked.',
          'Select **Cancel**.',
          'Select **Finish Cancellation**.',
        ],
        note: 'Netflix sends a confirmation email when it is done. You can do this in your phone’s browser too.',
      },
      {
        title: 'If Jio, Airtel or Vi bills you',
        intro:
          'If there is no cancel option, open the **Membership** section at netflix.com/account. It either shows a cancel link or tells you to contact the partner that bills you.',
      },
      {
        title: 'What happens after you cancel',
        bullets: [
          'You can keep watching until the end of your billing period. After that the account closes and you are not charged again.',
          'If your account is on hold because a payment failed, it closes straight away.',
          'Netflix keeps your viewing history and settings for 24 months, so you can come back later.',
        ],
      },
    ],
    sources: [
      { label: 'Netflix Help: how to cancel', url: 'https://help.netflix.com/en/node/407' },
      { label: 'Netflix Help: payment options', url: 'https://help.netflix.com/en/node/116380' },
    ],
  },
  {
    slug: 'amazon-prime',
    name: 'Amazon Prime',
    company: 'Amazon',
    teaser: 'on amazon.in, plus Google Play and refund rules',
    description:
      'How to end your Amazon Prime membership on amazon.in, what to do if you joined through Google Play, and when Amazon gives a full refund on annual Prime.',
    summary:
      'Amazon Prime is ended from the Prime membership page on amazon.in. If you joined through Google Play in the Amazon or Prime Video Android app, you have to cancel it in Google Play instead.',
    directUrl: 'https://www.amazon.in/gp/primecentral',
    directLabel: 'Open your Prime membership',
    sections: [
      {
        title: 'On amazon.in',
        steps: [
          'Open your **Amazon Prime membership** page (the button above) and sign in.',
          'Select **End membership**.',
          'Follow the on-screen instructions to confirm.',
        ],
      },
      {
        ...playBilled('Amazon Prime'),
        intro:
          'If you signed up through Google Play in the Amazon shopping app or the Prime Video app, Amazon cannot cancel or refund it for you. Cancel it in Google Play:',
      },
      {
        title: 'If you pay through a banking app',
        intro: 'If you set up Prime through Bharat Connect (BBPS) or your bank’s app, stop it in that app. Amazon does not refund these.',
      },
      {
        title: 'Refunds',
        bullets: [
          'Annual Prime, Prime Lite and Prime Shopping Edition: you get a full refund if you have not used any Prime benefits or made eligible purchases since your last charge. Otherwise there is no refund.',
          'Joined through Google Play: you can ask Google Play for a refund within 48 hours.',
        ],
      },
    ],
    sources: [
      { label: 'Amazon.in Help: end your Prime membership', url: 'https://www.amazon.in/gp/help/customer/display.html?nodeId=GTJQ7QZY7QL2HK4Y' },
      { label: 'Amazon Prime terms', url: 'https://www.amazon.in/gp/help/customer/display.html?nodeId=G2B9L3YR7LR8J4XP' },
    ],
  },
  {
    slug: 'jiohotstar',
    name: 'JioHotstar',
    company: 'JioStar',
    teaser: 'stop auto-renewal in the app, and what to do for Jio or Airtel plans',
    description:
      'How to stop JioHotstar auto-renewal in the app or browser, cancel a Google Play, iPhone or UPI Autopay subscription, and what happens to plans that came with a Jio, Airtel or Vi recharge.',
    summary:
      'Cancelling JioHotstar means turning off auto-renewal. You keep watching until your plan ends, and JioHotstar does not refund the rest of the period. Plans that came free with a recharge simply expire.',
    sections: [
      {
        title: 'In the JioHotstar app or browser',
        intro: 'For plans you paid for directly by card, net banking, Paytm or UPI. Update the app first.',
        steps: [
          'Open **My Space**.',
          'Go to **Help & Settings**.',
          'Open **Account Settings** (in a browser it is called **Subscriptions & Devices**).',
          'Select **Cancel**. A pop-up shows how long your plan is valid.',
          'Select **Cancel Auto renewal**.',
        ],
        note: 'JioHotstar says the change can take up to 24 hours.',
      },
      {
        ...playBilled('JioHotstar'),
        intro: 'If Google Play bills you, you cannot cancel inside the JioHotstar app. Cancel it in Google Play:',
      },
      {
        title: 'Other ways you might be paying',
        bullets: [
          'iPhone (billed by Apple): cancel it in your iPhone settings. See [how to cancel an Apple subscription](apple-subscription).',
          'UPI Autopay: you can also revoke the Autopay mandate in your UPI app. The subscription then stops after the current cycle.',
          'Came with a Jio, Airtel, Vi or BSNL recharge, or a Flipkart coupon: nothing to cancel. These plans expire on their own. Contact the provider for anything else.',
        ],
      },
      {
        title: 'What happens after you cancel',
        bullets: [
          'You can watch until the end of your current billing period.',
          'JioHotstar says all plans are non-refundable, with no credit for unused days.',
        ],
      },
    ],
    sources: [
      { label: 'JioHotstar Help: cancel your subscription', url: 'https://help.hotstar.com/in/en/support/solutions/articles/61000278411' },
      { label: 'JioHotstar Help: partner plans', url: 'https://help.hotstar.com/in/en/support/solutions/articles/61000278426' },
    ],
  },
  {
    slug: 'spotify',
    name: 'Spotify Premium',
    company: 'Spotify',
    teaser: 'Individual, Duo and Family plans',
    description:
      'How to cancel Spotify Premium in India from your account page, who can cancel a Family or Duo plan, and what happens to your playlists afterwards.',
    summary:
      'Spotify Premium is cancelled from your account page in a browser. Your playlists stay, and you keep Premium until your next billing date before switching to the free plan.',
    directUrl: 'https://www.spotify.com/account/',
    directLabel: 'Open your Spotify account',
    sections: [
      {
        title: 'On your Spotify account page',
        steps: [
          'Go to spotify.com/account and sign in.',
          'Select **Cancel plan**. It is under **Your plan** at the top, or under **Manage your plan**.',
          'Continue until you see the confirmation message.',
        ],
      },
      {
        title: 'Family, Duo and partner plans',
        bullets: [
          'Only the plan manager can cancel a Family or Duo plan. If a member follows these steps, they just leave the plan.',
          'Billed by a mobile or internet provider: if there is no option to change your plan, check **Payment** at spotify.com/account/subscription/manage to see who to contact.',
        ],
      },
      {
        title: 'What happens after you cancel',
        bullets: [
          'You keep Premium until your next billing date, then your account switches to the free plan. Your playlists and saved music stay.',
          'If you cancel a free trial, you switch to the free plan straight away.',
          'Spotify does not refund the current period, and cannot refund payments made through a partner.',
        ],
      },
    ],
    sources: [
      { label: 'Spotify Support: cancel Premium', url: 'https://support.spotify.com/in-en/article/cancel-premium/' },
      { label: 'Spotify refund policy', url: 'https://support.spotify.com/in-en/article/refund-policy/' },
    ],
  },
  {
    slug: 'google-play-subscription',
    name: 'a Google Play subscription',
    company: 'Google',
    teaser: 'any app subscription you pay for through the Play Store',
    description:
      'How to cancel any subscription you pay for through Google Play on Android or a computer, what happens after you cancel, and a note on UPI Autopay in India.',
    summary:
      'Any subscription you started inside an Android app and pay for through Google Play is cancelled in Google Play, not in the app. Uninstalling the app does not cancel it.',
    directUrl: PLAY_SUBS,
    directLabel: 'Open your Google Play subscriptions',
    sections: [
      {
        title: 'On your Android phone',
        steps: [
          'Open your subscriptions in Google Play (the button above opens them).',
          'Select the subscription you want to stop.',
          'Tap **Cancel subscription**.',
          'Follow the instructions to confirm.',
        ],
      },
      {
        title: 'On a computer',
        steps: [
          'Go to play.google.com/store/account/subscriptions and sign in.',
          'Click **Manage** next to the subscription.',
          'Click **Cancel subscription**.',
          'Choose a reason and click **Continue**.',
        ],
      },
      {
        title: 'What happens after you cancel',
        bullets: [
          'You keep access for the time you have already paid for. A yearly plan cancelled in July stays active until the end of that year.',
          'Uninstalling the app does not cancel the subscription.',
          'Past payments are generally not refunded, though Google lists some exceptions in its refund policy.',
          'In India, a subscription paid with **UPI Autopay** may still show as active until the billing period ends, even after you cancel.',
        ],
      },
    ],
    sources: [
      { label: 'Google Play Help', url: 'https://support.google.com/googleplay/answer/7018481' },
      { label: 'Google Play refund policy', url: 'https://support.google.com/googleplay/answer/2479637' },
    ],
  },
  {
    slug: 'chatgpt-plus',
    name: 'ChatGPT Plus',
    company: 'OpenAI',
    teaser: 'on the website, iPhone or Android',
    description:
      'How to cancel ChatGPT Plus on chatgpt.com, in the iPhone app or in the Android app, and what OpenAI says about access and refunds after cancelling.',
    summary:
      'Where you cancel ChatGPT Plus depends on where you bought it: on chatgpt.com, through Apple on an iPhone, or through Google Play on Android. Deleting the app or your account does not cancel an Apple or Google Play subscription.',
    sections: [
      {
        title: 'Bought on chatgpt.com',
        steps: [
          'Sign in to ChatGPT.',
          'Open the account menu and select **Settings**.',
          'Select **Billing**.',
          'Under **Cancel plan**, select **Cancel**.',
        ],
        note: 'If you cannot see the billing options, OpenAI suggests signing in to the same account in a different browser.',
      },
      {
        title: 'Bought in the iPhone app',
        intro: 'These subscriptions are billed by Apple and cannot be cancelled on chatgpt.com.',
        steps: [
          'Open the iPhone **Settings** app and tap your name.',
          'Tap **Subscriptions**, then **ChatGPT**.',
          'Tap **Cancel Subscription** and confirm.',
        ],
      },
      playBilled('ChatGPT'),
      {
        title: 'What happens after you cancel',
        bullets: [
          'Plus features stay available until the end of the period you have paid for.',
          'Cancel at least 24 hours before your next billing date to avoid that charge.',
          'Cancelling does not refund earlier payments. OpenAI says payments are generally non-refundable.',
          'Purchases made through Apple are refunded by Apple, not OpenAI.',
        ],
      },
    ],
    sources: [
      { label: 'OpenAI Help Center', url: 'https://help.openai.com/en/articles/7232927-how-do-i-cancel-my-chatgpt-plus-subscription' },
    ],
  },
  {
    slug: 'apple-subscription',
    name: 'an Apple subscription on iPhone',
    company: 'Apple',
    teaser: 'Apple Music, iCloud+ and App Store subscriptions',
    description:
      'How to cancel Apple Music, iCloud+ or any App Store subscription from your iPhone, and how to ask Apple for a refund.',
    summary:
      'Apple Music, iCloud+ and subscriptions you bought through the App Store are all cancelled from the Subscriptions list in your iPhone settings.',
    directUrl: 'https://account.apple.com/account/manage/section/subscriptions',
    directLabel: 'Manage subscriptions on the web',
    sections: [
      {
        title: 'On your iPhone',
        steps: [
          'Open **Settings** and tap your name.',
          'Tap **Subscriptions**.',
          'Tap the subscription you want to stop.',
          'Tap **Cancel Subscription**. You may need to scroll down to see it.',
        ],
        note: 'No Cancel button, or an expiry date shown in red? Then the subscription is already cancelled.',
      },
      {
        title: 'iCloud+ on older iPhones',
        intro:
          'On iOS 18.4 and later, iCloud+ is in the same Subscriptions list. On earlier versions, go to **Settings** › your name › **iCloud**, then **Manage Plan** (iOS 18 to 18.3) or **Manage Account Storage** (iOS 17 and earlier), and choose **Downgrade Options**.',
      },
      {
        title: 'Refunds and family members',
        bullets: [
          'iCloud+ changes take effect when the current billing period ends.',
          'To ask for a refund, go to reportaproblem.apple.com, choose **Request a refund** and follow the steps. Apple decides each request.',
          'You cannot cancel a family member’s subscription. The person whose Apple Account is on the receipt has to do it.',
        ],
      },
    ],
    sources: [
      { label: 'Apple Support: cancel a subscription', url: 'https://support.apple.com/en-in/118428' },
      { label: 'Apple Support: iCloud+', url: 'https://support.apple.com/en-in/108318' },
      { label: 'Apple Support: refunds', url: 'https://support.apple.com/en-in/118223' },
    ],
  },
  {
    slug: 'microsoft-365',
    name: 'Microsoft 365',
    company: 'Microsoft',
    teaser: 'Personal and Family plans, plus refund rules in India',
    description:
      'How to cancel a Microsoft 365 Personal or Family subscription, when Microsoft gives a refund, and what happens to your OneDrive storage.',
    summary:
      'Microsoft 365 bought from Microsoft is cancelled on your Microsoft account page. If you bought it through Apple, Google Play or a shop, cancel it with them instead.',
    directUrl: 'https://account.microsoft.com/services/microsoft365',
    directLabel: 'Open your Microsoft 365 subscription',
    sections: [
      {
        title: 'Cancel on your Microsoft account',
        steps: [
          'Go to account.microsoft.com/services/microsoft365 and sign in with the account you used to buy it.',
          'Select **Cancel subscription** (it may say **Upgrade or Cancel**).',
          'Read the **Please review** section at the top.',
          'At the bottom, select **I don’t want my subscription**.',
        ],
        note: 'If you see **Turn on recurring billing** instead, the subscription is already set to end and will not charge you again.',
      },
      {
        title: 'Refunds and storage',
        bullets: [
          'You usually keep access until the end of the current billing period, unless you get a refund.',
          'Microsoft may refund you if you cancel within 30 days of your first purchase, or within 30 days of a renewal charge (once per account per product). It decides this automatically while you cancel.',
          'Prorated refunds are not available in India.',
          'After it ends, your free storage drops to 5 GB in OneDrive and 15 GB in Outlook.com. If you stay over the limit, OneDrive files may be deleted after 6 months.',
        ],
      },
    ],
    sources: [
      { label: 'Microsoft Support: cancel Microsoft 365', url: 'https://support.microsoft.com/en-us/accounts-billing/subscriptions/cancel-a-microsoft-365-subscription' },
      { label: 'Microsoft refund policy', url: 'https://support.microsoft.com/en-us/accounts-billing/subscriptions/microsoft-subscription-refund-policy' },
    ],
  },
  {
    slug: 'youtube-premium',
    name: 'YouTube Premium',
    company: 'Google',
    teaser: 'and YouTube Music Premium, on the web or Android',
    description:
      'How to cancel YouTube Premium or YouTube Music Premium on a computer or in the Android app, and what happens to your benefits after cancelling.',
    summary:
      'YouTube Premium and YouTube Music Premium are cancelled from your paid memberships page. Your benefits continue until the end of the billing period you have paid for.',
    directUrl: 'https://www.youtube.com/paid_memberships',
    directLabel: 'Open your YouTube memberships',
    sections: [
      {
        title: 'On a computer',
        steps: [
          'Go to youtube.com/paid_memberships and sign in.',
          'Click **Manage membership**.',
          'Click **Deactivate**, then **Continue**.',
          'Pick a reason and click **Next**.',
          'Click **Yes, cancel**.',
        ],
      },
      {
        title: 'In the YouTube Android app',
        steps: [
          'Tap your profile picture, then **Paid memberships**.',
          'Tap the membership you want to stop.',
          'Tap **Continue**.',
          'Pick a reason and tap **Next**.',
          'Tap **Yes, cancel**.',
        ],
      },
      {
        title: 'If you joined from an iPhone or through Google Play',
        bullets: [
          'Joined in the iPhone app: cancel it in your Apple account settings. See [how to cancel an Apple subscription](apple-subscription).',
          'Billed by Google Play: cancel it in Google Play. See [how to cancel a Google Play subscription](google-play-subscription).',
        ],
      },
      {
        title: 'What happens after you cancel',
        bullets: [
          'You will not be charged again.',
          'Premium benefits continue until the end of your current billing period.',
          'YouTube also offers to pause the membership instead, if you only need a break.',
        ],
      },
    ],
    sources: [{ label: 'YouTube Help', url: 'https://support.google.com/youtube/answer/6308278' }],
  },
  {
    slug: 'google-one',
    name: 'Google One',
    company: 'Google',
    teaser: 'storage plans, and what happens when you drop back to 15 GB',
    description:
      'How to cancel a Google One storage plan on the web or in the Android app, and what happens to Gmail, Drive and Photos if you are over 15 GB afterwards.',
    summary:
      'A Google One plan is cancelled from Google One settings on the web or in the app. Before you cancel, check how much storage you use: above 15 GB, Gmail, Drive and Photos stop working normally.',
    directUrl: 'https://one.google.com/',
    directLabel: 'Open Google One',
    sections: [
      {
        title: 'On a computer',
        steps: [
          'Go to one.google.com and sign in.',
          'Click the **Settings** icon.',
          'Click **Cancel membership**, then **Cancel membership** again to confirm.',
        ],
      },
      {
        title: 'In the Google One Android app',
        steps: [
          'Open the Google One app.',
          'Tap **Menu**, then **Settings**.',
          'Tap **Cancel membership**, then **Cancel membership** again.',
        ],
      },
      {
        title: 'If you pay through Apple or a partner',
        bullets: [
          'Signed up on an iPhone: cancel in the App Store under **Subscriptions** › **Google One**. You cannot change it from the Android app.',
          'Paying through a phone or internet provider: cancel in the Google One app or with that provider. The provider handles any refund.',
        ],
      },
      {
        title: 'What happens after you cancel',
        bullets: [
          'Your plan’s benefits last until the end of the billing cycle, then your storage drops to the free 15 GB.',
          'If you use more than 15 GB, Gmail stops sending and receiving email, Drive stops syncing and Photos stops backing up until you free up space.',
          'Google says storage plans are non-refundable in most countries.',
        ],
      },
    ],
    sources: [
      { label: 'Google One Help', url: 'https://support.google.com/googleone/answer/9056360' },
      { label: 'Google One Help: other billing', url: 'https://support.google.com/googleone/answer/15801606' },
    ],
  },
  {
    slug: 'zee5',
    name: 'ZEE5',
    company: 'ZEE5',
    teaser: 'stop auto-renewal on the web, Android or iPhone',
    description:
      'How to stop ZEE5 auto-renewal on the website, in the Android app or on an iPhone, and what ZEE5’s terms say about refunds.',
    summary:
      'Cancelling ZEE5 means turning off auto-renewal. You keep watching until your current plan runs out, and ZEE5 does not refund the unused time.',
    sections: [
      {
        title: 'On the ZEE5 website',
        steps: [
          'Sign in at zee5.com.',
          'Open **Profile**, then **Control Center**.',
          'Go to **Account Management** › **My Subscription**.',
          'Select **Cancel Renewal** (it may say **Cancel Subscription**) and confirm.',
        ],
      },
      {
        title: 'In the ZEE5 Android app',
        steps: [
          'Tap **Profile**, then **Control Center**.',
          'Tap **Plans & Rentals**, then **Manage Subscription**.',
          'Tap **Cancel Subscription**.',
        ],
        note: 'If it does not work in the app, ZEE5 suggests doing it from a computer browser instead.',
      },
      {
        title: 'On iPhone or iPad',
        intro:
          'If you pay through Apple, open **Settings** › your name › **Subscriptions**, choose ZEE5 and tap **Cancel Subscription**.',
      },
      {
        title: 'Refunds and help',
        bullets: [
          'Your access ends when the current subscription term runs out.',
          'ZEE5’s terms say there is no refund for the unused part of a plan.',
          'Stuck? ZEE5 support: support.in@zee5.com or 080-4226-5555.',
        ],
      },
    ],
    sources: [
      { label: 'ZEE5 Help Center', url: 'https://helpcenter.zee5.com/portal/en/kb/articles/how-do-i-cancel-auto-renewal-of-my-subscription' },
      { label: 'ZEE5 terms of use', url: 'https://www.zee5.com/termsofuse' },
    ],
  },
  {
    slug: 'sonyliv',
    name: 'SonyLIV',
    company: 'Sony Pictures Networks India',
    teaser: 'by how you pay: Google Play, Apple, Amazon, ACT or mobile bill',
    description:
      'How to cancel SonyLIV in India depending on how you pay: Google Play, Apple, Amazon, ACT Fibernet or your mobile operator bill.',
    summary:
      'How you cancel SonyLIV depends on who bills you. SonyLIV’s own cancel page gives a different route for each payment method.',
    directUrl: 'https://www.sonyliv.com/cancelsubscription',
    directLabel: 'SonyLIV’s cancel page',
    sections: [
      playBilled('SonyLIV'),
      {
        title: 'If you pay through Apple',
        intro:
          'Cancel it from the Subscriptions list in your iPhone settings. See [how to cancel an Apple subscription](apple-subscription) for the current steps.',
      },
      {
        title: 'If you pay through Amazon',
        steps: [
          'In your Amazon account, go to **Your Memberships and Subscriptions**.',
          'Select **Manage Subscription** next to SonyLIV.',
          'Follow the link under **Advance Controls** to the main subscription page.',
          'Open the **Actions** menu next to SonyLIV and choose **Turn off auto-renewal**.',
        ],
      },
      {
        title: 'If it is on your mobile bill',
        intro:
          'Send an SMS with the word **STOP** to **155223**, then follow the instructions your operator sends back. SonyLIV says this SMS is free in India.',
      },
      {
        title: 'If it came with ACT Fibernet',
        intro: 'Contact ACT to deactivate it.',
      },
      {
        title: 'If you paid SonyLIV directly',
        intro:
          'SonyLIV’s cancel page does not list steps for plans bought on sonyliv.com with a card or UPI. Use the chat on SonyLIV’s help site (help.sonyliv.com) and ask them to stop auto-renewal.',
      },
    ],
    sources: [{ label: 'SonyLIV: cancel subscription', url: 'https://www.sonyliv.com/cancelsubscription' }],
  },
  {
    slug: 'upi-autopay',
    name: 'UPI AutoPay',
    company: 'NPCI or any UPI app',
    checked: '2026-12-19',
    teaser: 'in Google Pay, PhonePe, Paytm or BHIM, or all in one place with NPCI’s MyUPI',
    description:
      'How to cancel a UPI AutoPay mandate in Google Pay, PhonePe, Paytm or BHIM, or find every mandate with NPCI’s MyUPI, and what happens to the subscription afterwards.',
    summary:
      'A UPI AutoPay mandate lets a company take money from your bank account on a schedule. You cancel (revoke) it in the UPI app you used to set it up, and confirm with your UPI PIN. This stops future debits only. Money already taken is not refunded.',
    sections: [
      {
        title: 'Cancel in Google Pay',
        steps: [
          'Open Google Pay and tap your profile picture at the top right.',
          'Tap **Autopay**.',
          'In the **Live** tab, tap the mandate you want to stop.',
          'Tap **Cancel autopay**. To stop it only for a while, tap **Pause autopay** and pick dates instead.',
          'Enter your UPI PIN.',
        ],
        note: 'Google Pay says loan mandates can’t be cancelled in the app; ask the lender. The bank account linked to the mandate must be active for the cancellation to work.',
      },
      {
        title: 'Cancel in PhonePe, Paytm, BHIM or another UPI app',
        intro: 'These are the general steps HDFC Bank gives for any UPI app. Menu names differ between apps.',
        steps: [
          'Open the UPI app you used to set up the mandate. It shows only in that app.',
          'Go to **Profile** or **Settings**, then open **AutoPay**, **Mandates** or **Subscriptions**.',
          'Open the **Active** or **Live** tab.',
          'Pick the mandate and tap **Cancel** or **Revoke**.',
          'Enter your UPI PIN to confirm.',
        ],
        note: 'If you can’t find the mandate, use MyUPI below.',
      },
      {
        title: 'See all your mandates with NPCI’s MyUPI',
        intro:
          'MyUPI is NPCI’s help service. It lists your UPI AutoPay mandates from all your UPI apps in one place, and lets you pause, resume or revoke them. It then opens the app where you set up the mandate to finish.',
        steps: [
          'In a supported UPI app, tap the **MyUPI** tab, or open upihelp.npci.org.in and choose your UPI app.',
          'Give one-time consent if asked.',
          'Open **UPI Transaction Mandate Management** to see your mandates.',
          'Choose to pause, resume or revoke, and finish in the UPI app that opens.',
        ],
        note: 'NPCI lists PhonePe, Paytm, BHIM, Navi, super.money, Kotak, POP and INDmoney among the apps that work with MyUPI.',
      },
      {
        title: 'What happens after you cancel',
        bullets: [
          'The company can’t debit your account for that mandate any more. Payments already made are not reversed.',
          'Your plan with the company may stay open. Cancel it on the company’s website or app too, for example [Netflix](netflix) or [Spotify](spotify).',
          'If you cancelled with the company first, check your UPI app afterwards. The mandate should show as cancelled or revoked.',
        ],
      },
      {
        title: 'Rules worth knowing',
        bullets: [
          'You get a notice at least 24 hours before each debit. In Google Pay you can tap it to pause or cancel.',
          'Mandates up to ₹15,000 need your UPI PIN only once, when you set them up. Above that, you enter your PIN for each payment.',
          'If a debit looks like fraud, contact your bank straight away, call 1930, or report it at cybercrime.gov.in.',
        ],
      },
    ],
    sources: [
      { label: 'Google Pay Help: manage UPI Autopay mandates', url: 'https://support.google.com/pay/india/answer/10840624?hl=en' },
      { label: 'NPCI: MyUPI', url: 'https://www.npci.org.in/product/myupi.html' },
      { label: 'HDFC Bank: cancel a UPI AutoPay mandate', url: 'https://www.hdfc.bank.in/payments/services/cancel-upi-autopay-mandate' },
    ],
  },
  {
    slug: 'card-autopay',
    name: 'a card autopay (e-mandate)',
    company: 'any bank or card network',
    checked: '2026-12-19',
    teaser: 'stop a recurring charge on a debit or credit card: SiHub, HDFC Bank, SBI Card, ICICI Bank',
    description:
      'How to stop a recurring payment on an Indian debit or credit card: your rights under RBI’s e-mandate rules, the SiHub portal, and steps for HDFC Bank, SBI Card and ICICI Bank.',
    summary:
      'When you let a company charge your card every month, your bank records an e-mandate (a standing instruction). RBI rules say your bank must let you withdraw it at any time. Most banks do this through an online portal, often SiHub.',
    sections: [
      {
        title: 'Your rights under RBI rules',
        bullets: [
          'Your bank must notify you at least 24 hours before each charge, with the merchant, amount, date and the e-mandate reference number.',
          'You can opt out of a single charge or withdraw the whole e-mandate at any time.',
          'Charges up to ₹15,000 can go through without an OTP. Above that, you approve each one (₹1,00,000 for insurance, mutual funds and credit card bills).',
          'Banks can’t charge you for using e-mandates.',
        ],
        note: 'The pre-debit SMS or email usually has a link to your bank’s mandate portal. That is the quickest way in.',
      },
      {
        title: 'HDFC Bank debit and credit cards',
        steps: [
          'On the HDFC Bank website, click **Login**.',
          'Choose **Merchant Standing Instructions**. HDFC Bank’s mandate portal opens.',
          'Sign in and find the e-mandate you want to stop.',
          'Cancel (withdraw) it.',
        ],
        note: 'HDFC Bank says mandates on an old or inactive card can’t be cancelled on the portal. Cancel those with the merchant.',
      },
      {
        title: 'SBI Card (credit cards)',
        steps: [
          'Open sbicard.com/emandates and log in. In the SBI Card app, open the menu, then **Services** › **Manage Recurring Transactions**.',
          'Pick the card with the e-mandate and click **Proceed**, then **Proceed** again after the disclaimer.',
          'Click **Delete** next to the e-mandate, then **Yes**.',
          'Enter the OTP sent to your registered mobile number and click **Submit**.',
        ],
        note: 'The OTP screen shows a ₹2 transaction. SBI Card says this only checks the OTP and your card is not charged.',
      },
      {
        title: 'ICICI Bank debit and credit cards',
        steps: [
          'Find your Mandate ID in the SMS or email you got when you set up the mandate, or in a pre-debit notice.',
          'Open ICICI Bank’s **Manage Standing Instructions** page.',
          'If the Mandate ID starts with IC, choose the **mandate HQ** portal; otherwise choose the **SI hub** portal.',
          'Log in with your card number and manage the mandate there.',
        ],
        note: 'ICICI Bank says it can’t cancel a standing instruction for you, and that opting out or pausing stops it only for a while.',
      },
      {
        title: 'After you cancel',
        bullets: [
          'Stopping the e-mandate stops future charges to your card. Your plan with the company may stay open, so cancel it with the company too.',
          'If your card is replaced or renewed, old e-mandates don’t move to the new card.',
          'Paying by UPI instead? See [how to cancel UPI AutoPay](upi-autopay).',
        ],
      },
    ],
    sources: [
      { label: 'RBI: Digital Payments – E-mandate Framework, 2026', url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13374' },
      { label: 'HDFC Bank: e-mandate for cards', url: 'https://www.hdfc.bank.in/cards/services/emandate-for-debit-credit-cards' },
      { label: 'SBI Card: recurring e-mandates', url: 'https://www.sbicard.com/en/personal/benefits/utility-bill-payments/recurring-e-mandates.page' },
      { label: 'ICICI Bank: manage standing instructions', url: 'https://www.icici.bank.in/personal-banking/cards/merchant-standing-instructions' },
    ],
  },
  {
    slug: 'jiosaavn-pro',
    name: 'JioSaavn Pro',
    company: 'JioSaavn',
    checked: '2026-12-19',
    teaser: 'in the app, on the website, or through Google Play, Apple or a Jio recharge',
    description:
      'How to cancel JioSaavn Pro in India in the app, on the website, or through Google Play or Apple. What happens after cancelling, Jio recharge plans and refunds.',
    summary:
      'JioSaavn Pro renews automatically unless you turn off auto-renewal at least 24 hours before the current period ends. How you cancel depends on how you paid. After cancelling, you keep Pro until the end of the period you’ve paid for.',
    sections: [
      {
        title: 'Check how you pay first',
        bullets: [
          'One-time purchases don’t need to be cancelled. They simply end when they run out.',
          'To see your plan’s validity in the app, tap **Pro** at the bottom of the home screen. On the website, log in and open the Pro page.',
          'If you pay through Google Play or Apple, your renewal date is in that store’s subscription settings or on its invoice.',
        ],
      },
      {
        title: 'Cancel in the JioSaavn app (UPI, card or net banking)',
        steps: [
          'Open the JioSaavn app and go to **Settings**.',
          'Tap **Manage Plan**, then **Change Plan**.',
          'Choose **No Plan/Free Plan**.',
          'Add feedback about why you’re cancelling if you’re asked, then confirm.',
        ],
        note: 'JioSaavn’s help pages don’t say whether cancelling also removes a UPI AutoPay mandate. If JioSaavn still shows in your UPI app’s AutoPay list, see [how to cancel UPI AutoPay](upi-autopay).',
      },
      {
        title: 'Cancel on the website',
        intro: 'Use this if you bought Pro on jiosaavn.com.',
        steps: [
          'Log in at jiosaavn.com on a laptop or phone browser.',
          'Click the profile icon in the top-right corner.',
          'Click **Account Settings**.',
          'Under the **Subscriptions** tab, click **Cancel**.',
        ],
      },
      {
        title: 'If you pay through Google Play or Apple',
        steps: [
          'In the JioSaavn app, go to **Settings**, then **Manage Plan**, then **Change Plan**, and choose **No Plan/Free Plan**.',
          'Then turn off the subscription in the store: see [Google Play](google-play-subscription) or [Apple](apple-subscription).',
        ],
      },
      {
        title: 'If Pro came with a Jio recharge',
        intro:
          'JioSaavn says that when Pro comes with a Jio recharge, how long it lasts depends on that offer. You can see the offer details in the MyJio app. JioSaavn’s help pages don’t give separate steps to cancel it.',
      },
      {
        title: 'What happens after you cancel',
        bullets: [
          'You keep all Pro benefits until the end of your current billing period. After that, the plan doesn’t renew.',
          'If you cancel a Family or Duo plan, every member moves to JioSaavn’s free tier with ads when the plan ends.',
          'JioSaavn says subscriptions are not refundable once purchased, including ones that auto-renewed, and there is no partial refund for the rest of the period.',
        ],
      },
    ],
    sources: [
      { label: 'JioSaavn Help: cancel my subscription', url: 'https://help.jiosaavn.com/hc/en-us/articles/360020522171-How-do-I-cancel-my-subscription' },
      { label: 'JioSaavn Help: refunds', url: 'https://help.jiosaavn.com/hc/en-us/articles/360020522251-How-can-I-get-a-refund' },
      { label: 'JioSaavn Help: days left before renewal', url: 'https://help.jiosaavn.com/hc/en-us/articles/360020258072-How-many-days-are-left-before-my-subscription-expires-renews' },
      { label: 'JioSaavn terms', url: 'https://www.jiosaavn.com/corporate/terms/' },
    ],
  },
  {
    slug: 'swiggy-one',
    name: 'Swiggy One',
    company: 'Swiggy',
    checked: '2026-12-19',
    teaser: 'what Swiggy’s terms say about cancelling, refunds and renewal',
    description:
      'Can you cancel Swiggy One in India? What Swiggy’s own terms say about cancelling Swiggy One and One Lite, refunds and renewal, and the one case where you get your money back.',
    summary:
      'Swiggy’s terms say a Swiggy One or Swiggy One Lite membership cannot be cancelled once you buy it. It runs until the end of the period you paid for. The one exception is a membership bought together with a food order that then gets cancelled.',
    sections: [
      {
        title: 'Can you cancel Swiggy One?',
        bullets: [
          'No. Swiggy’s terms say that once you buy Swiggy One or Swiggy One Lite, it cannot be cancelled or ended during its period.',
          'If you don’t want it any more, don’t buy a new plan when this one ends.',
          'The terms describe paying a fee for a fixed plan and do not mention automatic renewal. Plan lengths and prices are shown in the Swiggy app.',
        ],
        note: 'If your UPI app ever shows a Swiggy AutoPay mandate, you can cancel it there: see [how to cancel UPI AutoPay](upi-autopay).',
      },
      {
        title: 'If you bought it together with a food order',
        intro:
          'Swiggy’s terms say that if you add Swiggy One or One Lite to an order and that order is cancelled, the membership is cancelled too and its fee is refunded.',
        steps: [
          'Act quickly, before the restaurant accepts the order.',
          'Open the help section in the Swiggy app, search for your issue and start a chat.',
          'Ask Swiggy to cancel the order.',
        ],
        note: 'Swiggy says it may charge a cancellation fee once an order is confirmed.',
      },
      {
        title: 'Refunds',
        bullets: [
          'There is no refund for stopping partway through, because the plan cannot be cancelled.',
          'If Swiggy itself cancels or changes your membership, it refunds the full months left.',
          'There is no refund if Swiggy ends a membership because it decides you misused it or broke its terms.',
          'For anything else, chat with Swiggy from the help section of the app or email support@swiggy.in.',
        ],
      },
    ],
    sources: [
      { label: 'Swiggy terms, section 9c: Swiggy One and Swiggy One Lite', url: 'https://www.swiggy.com/terms-and-conditions' },
      { label: 'Swiggy help FAQs', url: 'https://www.swiggy.com/support/issues/faq' },
    ],
  },
  {
    slug: 'linkedin-premium',
    name: 'LinkedIn Premium',
    company: 'LinkedIn',
    checked: '2026-12-19',
    teaser: 'on desktop or phone, plus Google Play, Apple and free trials',
    description:
      'How to cancel LinkedIn Premium on desktop, Android or iPhone, including Google Play and Apple billing, what happens to free trials, and LinkedIn’s 7-day refund rule.',
    summary:
      'How you cancel LinkedIn Premium depends on where you bought it: from LinkedIn, the Apple App Store or Google Play. Cancel at least one day before your billing date to avoid the next charge. Paid features stay until the end of the billing cycle, but a free trial ends straight away.',
    sections: [
      {
        title: 'Cancel on desktop (bought from LinkedIn)',
        steps: [
          'Click the **Me** icon at the top of your LinkedIn homepage.',
          'Select **Premium features**.',
          'Click **Manage subscription** under **Plan Details**. This opens the LinkedIn Admin Center.',
          'Click **Purchases** on the left and select your active subscription.',
          'Click **Cancel subscription** under **Actions**.',
          'Click **Confirm cancel**.',
        ],
        note: 'If you bought Premium on an iPhone through LinkedIn’s mobile website (not the App Store), LinkedIn bills you, so cancel on desktop.',
      },
      {
        title: 'Cancel in the LinkedIn app',
        intro: 'Works for plans bought from LinkedIn or through Google Play.',
        steps: [
          'Tap your profile photo.',
          'Tap **Premium features**.',
          'Tap **Manage your subscription**.',
          'Tap **Cancel subscription** and follow the prompts.',
        ],
        note: 'You can also cancel a Google Play plan in Google Play: see [how to cancel a Google Play subscription](google-play-subscription).',
      },
      {
        title: 'If you pay through Apple',
        intro:
          'Cancel in the LinkedIn app on your iPhone or iPad using the steps above, or from your Apple subscriptions list: see [how to cancel an Apple subscription](apple-subscription). Billing questions and refunds for App Store purchases go to Apple, not LinkedIn.',
      },
      {
        title: 'Sales Navigator',
        steps: [
          'Click the icon in the top-right corner and choose **Settings & Privacy**.',
          'Select **Account Preferences**, then scroll to **Subscriptions & payments**.',
          'Click **Manage Premium account**, then **Manage Subscription**. The LinkedIn Admin Center opens.',
          'Click **Purchases** and select the subscription.',
          'In **Actions**, choose **Cancel free trial** or **Cancel subscription** and follow the steps.',
        ],
        note: 'If your employer provides Sales Navigator, ask your admin to remove you instead.',
      },
      {
        title: 'What happens after you cancel',
        bullets: [
          'Premium features, including InMail, stay until the end of your billing cycle. Then you go back to a free Basic account and keep your profile and connections.',
          'A cancelled free trial ends straight away, and you can’t start another free trial for at least 12 months.',
          'Unused InMail credits are not credited back, and a cancelled discounted offer can’t be bought again later.',
          'LinkedIn says Premium may be refunded within 7 days of the charge if you haven’t used it. Ask on LinkedIn’s refund request page; App Store refunds come from Apple.',
        ],
      },
    ],
    sources: [
      { label: 'LinkedIn Help: cancel Premium', url: 'https://www.linkedin.com/help/linkedin/answer/a545578' },
      { label: 'LinkedIn Help: cancel Premium FAQ', url: 'https://www.linkedin.com/help/linkedin/answer/125589' },
      { label: 'LinkedIn Help: Premium bought via Google Play', url: 'https://www.linkedin.com/help/linkedin/answer/a569644' },
      { label: 'LinkedIn Help: Premium bought via the App Store', url: 'https://www.linkedin.com/help/linkedin/answer/a563180' },
      { label: 'LinkedIn Help: cancel Sales Navigator Core', url: 'https://www.linkedin.com/help/sales-navigator/answer/a719066' },
      { label: 'LinkedIn Help: refund policy', url: 'https://www.linkedin.com/help/linkedin/answer/a1337140' },
    ],
  },
  {
    slug: 'canva-pro',
    name: 'Canva Pro',
    company: 'Canva',
    checked: '2026-12-19',
    teaser: 'on the web, Android or iPhone, plus how to pause instead',
    description:
      'How to cancel Canva Pro on the web, Android or iPhone, including plans billed through Google Play or the App Store, how to pause instead, and what happens to your designs.',
    summary:
      'Cancelling Canva Pro stops it from renewing. You keep paid features until your current billing period ends, then your account moves to Canva Free. Your account and designs stay.',
    sections: [
      {
        title: 'Check where you pay first',
        intro: 'Cancel through the service you subscribed with, whatever device you use now. Your receipt or billing email shows which one it was.',
        bullets: [
          'Paid on canva.com: cancel in Canva’s **Billing** settings.',
          'Paid through Google Play or the Apple App Store: cancel in that store. You can’t cancel it inside the Canva app.',
          'Log in to the Canva account, and switch to the team, that holds the plan. Signing in with Google, Apple, Facebook or email can create separate Canva accounts.',
        ],
      },
      {
        title: 'Cancel on the web',
        steps: [
          'Log in to the right Canva account or team.',
          'From the homepage, select your account profile to open the menu.',
          'Select **Settings**, then **Billing**.',
          'Under your plan, select **Cancel plan**.',
          'Follow the prompts to confirm.',
        ],
        note: 'Canva sends a confirmation email. If you don’t get one, the cancellation may not have gone through, so try again.',
      },
      {
        title: 'Cancel in the Canva app (paid through Canva)',
        steps: [
          'From the homepage, go to **More**, then **Settings**.',
          'Go to **Subscription** (in a mobile browser it is called **Billing**).',
          'From your plan details, follow the prompts to cancel.',
        ],
      },
      {
        title: 'If you pay through Google Play or Apple',
        bullets: [
          'Google Play: open the Play Store, tap your profile icon, then **Payments & subscriptions** › **Subscriptions** › Canva › **Cancel subscription**. See [how to cancel a Google Play subscription](google-play-subscription).',
          'iPhone or iPad: **Settings** › your name › **Subscriptions** › **Canva** › **Cancel Subscription**. See [how to cancel an Apple subscription](apple-subscription). Refunds for App Store purchases come from Apple.',
        ],
      },
      {
        title: 'Pause instead of cancelling',
        intro:
          'Eligible plans can be paused for 3 months. You aren’t charged during the pause, and the plan restarts at the same price afterwards. A yearly plan can be paused only when it has less than two months left before it renews.',
        steps: [
          'Go to **Settings**, then **Billing**.',
          'On your plan, select **Cancel plan**, then **Continue cancellation**.',
          'Select **I want to pause my subscription**, then **Continue cancellation**.',
          'Select **Pause for 3 months** to confirm.',
        ],
      },
      {
        title: 'What happens after you cancel',
        bullets: [
          'You keep paid features until the billing period ends. After that your plan becomes Canva Free, and your designs stay saved.',
          'On Canva Business and Enterprise, only owners and admins can cancel. Canva Teams is closed to new subscribers, so once cancelled you can’t rejoin it.',
          'If you used a Teams workspace, download important designs first. Canva says members can lose access to designs made in that team.',
          'Canva says subscriptions are usually not refundable, but it reviews every request. Approved refunds take up to 20 business days to UPI.',
          'Canva bills in UTC, so cancel a free trial at least one day before it ends.',
        ],
      },
    ],
    sources: [
      { label: 'Canva Help: cancel a Canva plan', url: 'https://www.canva.com/en_in/help/cancel-canva-plan/' },
      { label: 'Canva Help: pause a plan', url: 'https://www.canva.com/en_in/help/pause-annual-canva-plan/' },
      { label: 'Canva Help: refunds', url: 'https://www.canva.com/en_in/help/subscription-refunds/' },
      { label: 'Canva Help: about Canva Teams', url: 'https://www.canva.com/en_in/help/about-canva-teams/' },
    ],
  },
  {
    slug: 'adobe',
    name: 'an Adobe subscription',
    company: 'Adobe',
    checked: '2026-12-19',
    teaser: 'Creative Cloud, Photoshop or Acrobat, and the 50% fee on annual plans',
    description:
      'How to cancel Adobe Creative Cloud, Photoshop or Acrobat in India. Covers the 14-day full refund, the 50% fee on annual plans paid monthly, and app store plans.',
    summary:
      'If you bought from Adobe, cancel on the Plans page of your Adobe account. Cancel within 14 days of your first order and you get a full refund. After that, an annual plan paid monthly carries a fee of 50% of what is left on the contract.',
    directUrl: 'https://account.adobe.com/plans',
    directLabel: 'Open your Adobe plans',
    sections: [
      {
        title: 'Cancel on account.adobe.com',
        steps: [
          'Sign in to your Adobe account at account.adobe.com.',
          'Select **Manage plan** for the plan you want to cancel.',
          'Select **Cancel your plan**.',
          'Check your plan details, then select **Continue to cancel**.',
          'Choose a reason, then select **Continue**.',
          'Review the details, then select **Confirm cancellation**.',
        ],
        note: 'Adobe sends a confirmation email. You can’t cancel while a payment is being processed; wait 24 hours and try again. The same steps cancel a free trial.',
      },
      {
        title: 'The fee and refunds (India terms)',
        intro: 'Your plan card on account.adobe.com shows which plan type you have.',
        bullets: [
          'Within 14 days of your first order: full refund on any plan.',
          'Annual plan, billed monthly, after 14 days: Adobe charges a lump sum of 50% of your remaining contract obligation. You keep access until the end of that month’s billing period.',
          'Annual plan, prepaid, after 14 days: no refund. You keep access until the end of the contract term.',
          'Monthly plan, after 14 days: no refund. You keep access until the end of that month.',
          'After the first year, an annual plan renews for another year unless you cancel.',
        ],
      },
      {
        title: 'Bought through the App Store or Google Play',
        intro:
          'Cancel in that store with the Apple ID or Google account you bought it with: see [Apple](apple-subscription) or [Google Play](google-play-subscription). The store’s refund rules apply, not Adobe’s. Your Adobe Plans page shows a **Go to App Store** or **Go to Google Store** button for these plans.',
      },
      {
        title: 'Creative Cloud for teams',
        intro: 'Adobe’s India terms say teams plans are cancelled by contacting Adobe Customer Support. The same 14-day refund and 50% fee apply.',
      },
      {
        title: 'What happens after you cancel',
        bullets: [
          'You keep paid apps until the end of your billing period, then your account becomes a free membership.',
          'Cloud storage drops to 5 GB. If you are over, you have 30 days to reduce it or you may lose access to files saved on Creative Cloud.',
          'Files on your computer stay there. Lightroom originals can be downloaded for one year.',
          'Any remaining generative credits expire.',
        ],
      },
    ],
    sources: [
      { label: 'Adobe Help: cancel your trial or subscription', url: 'https://helpx.adobe.com/in/account/individual/subscriptions-and-plans/renewals-and-cancellations/cancel-adobe-subscription.html' },
      { label: 'Adobe India subscription and cancellation terms', url: 'https://www.adobe.com/in/legal/subscription-terms.html' },
      { label: 'Adobe Help: access after cancellation', url: 'https://helpx.adobe.com/in/account/individual/subscriptions-and-plans/renewals-and-cancellations/account-access-after-plan-cancellation.html' },
    ],
  },
];

/** Headings for the guide list on cancel/index.html. Every guide must be in exactly one group. */
const groups = [
  { title: 'Streaming and music', slugs: ['netflix', 'amazon-prime', 'jiohotstar', 'spotify', 'youtube-premium', 'zee5', 'sonyliv', 'jiosaavn-pro'] },
  { title: 'Apps, software and memberships', slugs: ['chatgpt-plus', 'microsoft-365', 'google-one', 'canva-pro', 'adobe', 'linkedin-premium', 'swiggy-one'] },
  { title: 'App stores, UPI and cards', slugs: ['google-play-subscription', 'apple-subscription', 'upi-autopay', 'card-autopay'] },
];

module.exports = { CHECKED, guides, groups, playBilled };
