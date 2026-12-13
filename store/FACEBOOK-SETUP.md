# Facebook (Meta) বিজ্ঞাপনের জন্য SDK চালু করার নিয়ম

গেমে Meta SDK আগে থেকেই বসানো আছে (v1.0.43 থেকে), কিন্তু এখন **বন্ধ** অবস্থায় আছে।
নিচের দুইটা জিনিস GitHub এ বসালে পরের build থেকে এটা নিজে থেকেই চালু হবে। কোড বদলানোর দরকার নেই।

চালু হলে SDK শুধু Facebook কে জানায় গেম কখন ইনস্টল হলো আর কখন খোলা হলো।
এতে Facebook এর বিজ্ঞাপন কতগুলো ইনস্টল আনল সেটা গোনা যায়। গেমের UI তে কিছু বদলায় না।

---

## ধাপ ১: Meta Developer অ্যাকাউন্ট আর App বানানো

1. PC তে (অথবা ফোনে Incognito ট্যাব + Desktop site দিয়ে) যাও: https://developers.facebook.com/apps
2. নিজের আসল Facebook দিয়ে লগইন করো, তারপর Developer হিসেবে রেজিস্টার করো।
   ফোনে কোড না এলে কয়েক ঘণ্টা পর একবার চেষ্টা করো, বা অন্য অপারেটরের নম্বর দাও।
3. **Create App** চাপো:
   - App name: `Marblo: Island Roll`
   - Contact email: তোমার ইমেইল
   - Use case জিজ্ঞেস করলে বেছে নাও **"Other"**, তারপর App type এ **"Business"**।
     (অপশনগুলো দেখতে আলাদা হলে "app ads" / "measure app events" এর সাথে মেলে এমন অপশন বেছে নাও।)
4. App তৈরি হলে বামদিকে **App settings → Basic** এ যাও:
   - **App ID** নম্বরটা কোথাও লিখে রাখো (ধাপ ২ এ লাগবে)।
   - **Privacy Policy URL:** তোমার গেমের privacy policy এর লিংক দাও।
   - নিচে **+ Add platform → Android** চাপো:
     - Google Play Package Name: `com.smartplaystudio.marblo`
     - Class Name: `com.arifulislam50.marblo.MainActivity`
     - Key hashes: খালি রাখতে পারো (এটা শুধু Facebook Login এর জন্য লাগে)।
   - **Save changes** চাপো।
5. **App settings → Advanced → Security** এ গিয়ে **Client token** কপি করে রাখো।
6. উপরে App Mode কে **Live** করে দাও।

---

## ধাপ ২: GitHub এ App ID আর Client Token বসানো

1. যাও: https://github.com/arifulislam50/3d-ball-adventure/settings/secrets/actions
2. **Variables** ট্যাবে গিয়ে **New repository variable** চাপো:
   - Name: `FACEBOOK_APP_ID`
   - Value: ধাপ ১ এর App ID (শুধু সংখ্যা)
3. **Secrets** ট্যাবে গিয়ে **New repository secret** চাপো:
   - Name: `FACEBOOK_CLIENT_TOKEN`
   - Value: ধাপ ১ এর Client token
4. নাম দুটো হুবহু উপরের মতো (বড় হাতের অক্ষরে) দিতে হবে।

---

## ধাপ ৩: নতুন AAB বানানো

1. যাও: https://github.com/arifulislam50/3d-ball-adventure/actions
2. বামদিকের workflow টা বেছে নাও, তারপর ডানদিকে **Run workflow → Run workflow** চাপো।
3. ১০–১৫ মিনিট পর **Releases** এ নতুন ভার্সন আসবে, সেখান থেকে `marblo.aab` নামাও।
   (build fail হলে একবার আবার Run workflow দাও। Maven বা মেমরির সাময়িক সমস্যায় এমন হয়।)
4. Play Console এ নতুন AAB আপলোড করো।

---

## ধাপ ৪: Play Console এ Data safety আপডেট (জরুরি)

SDK চালু করার আপডেট পাঠানোর **আগে** Play Console → **App content → Data safety** তে গিয়ে এগুলো যোগ করবে:

- **Device or other IDs** (Advertising ID): Collected = হ্যাঁ, Shared = হ্যাঁ।
  কারণ হিসেবে দাও: **Advertising or marketing** আর **Analytics**।
- **App activity → App interactions:** Collected = হ্যাঁ। কারণ: **Analytics**।
- তথ্য পাঠানোর সময় এনক্রিপ্ট হয় (encrypted in transit) = হ্যাঁ।

Privacy policy তেও এক লাইন যোগ করবে: গেম Meta (Facebook) SDK ব্যবহার করে ইনস্টল আর অ্যাপ খোলার হিসাব রাখার জন্য,
এবং এজন্য Advertising ID ব্যবহার হতে পারে।

---

## SDK আবার বন্ধ করতে চাইলে

GitHub থেকে `FACEBOOK_APP_ID` variable টা মুছে দিয়ে আবার Run workflow দাও। নতুন build এ SDK বন্ধ থাকবে।
