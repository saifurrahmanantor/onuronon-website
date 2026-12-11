# অনুরণন — ওয়েবসাইট

বিজ্ঞান, দর্শন আর ভাবনার অনুরণন। এই ওয়েবসাইটটি [Eleventy](https://www.11ty.dev/) দিয়ে তৈরি, আর লেখা ও আপডেট যোগ করার জন্য আছে একটি dashboard ([Sveltia CMS](https://github.com/sveltia/sveltia-cms)) — কোড না ছুঁয়েই নিজে post দেওয়া যায়। Dashboard-টি ওয়েবসাইটে নেই; সেটি আলাদা একটি ব্যক্তিগত ফাইল (`onuronon-dashboard.html`), যা শুধু আপনার নিজের phone/computer-এ থাকবে — ওয়েবসাইটে কোনো login page-ই নেই, অন্য কেউ dashboard দেখতে পাবে না।

## একবারের setup (শুধু প্রথমবার)

### ১. GitHub-এ repository তৈরি করুন

1. [github.com](https://github.com)-এ login করুন (আপনার username: **saifurrahmanantor**)।
2. উপরে ডানদিকে **+** → **New repository** চাপুন।
3. Repository name দিন: `onuronon-website` — Public রাখুন, আর "Add a README file" **টিক দেবেন না**।
4. **Create repository** চাপুন।
5. পরের পেজে **"uploading an existing file"** লিংকে click করুন, তারপর এই folder-এর **সব ফাইল ও folder** (src, eleventy.config.js, package.json, netlify.toml, README.md ইত্যাদি) drag করে ছেড়ে দিন। `node_modules` আর `_site` folder থাকলে সেগুলো upload করবেন না।
6. নিচে **Commit changes** চাপুন।

### ২. Netlify-র সঙ্গে যুক্ত করুন (পুরনো address-ই থাকবে)

আপনার এখনকার সাইটের address `onuronondu.netlify.app` রাখতে হলে **নতুন সাইট না বানিয়ে, পুরনো সাইটটাতেই** repository যুক্ত করতে হবে:

1. [app.netlify.com](https://app.netlify.com)-এ login করে আপনার এখনকার **onuronondu** সাইটটি খুলুন।
2. **Site configuration → Build & deploy → Continuous deployment**-এ যান।
3. **Link repository** (বা "Link to Git provider") চাপুন → **GitHub** বেছে নিন → অনুমতি দিন।
4. Repository তালিকা থেকে **saifurrahmanantor/onuronon-website** বেছে নিন।
5. Branch: `main`। Build command আর publish directory `netlify.toml` ফাইল থেকেই আসবে — আলাদা করে কিছু লিখতে হবে না।
6. **Deploy** চাপুন। এক-দুই মিনিটের মধ্যে নতুন ওয়েবসাইট একই `onuronondu.netlify.app` address-এ live হয়ে যাবে।

এরপর থেকে dashboard-এ কিছু publish করলেই Netlify নিজে নিজে ওয়েবসাইট update করে দেবে — আর হাতে upload করতে হবে না।

### ৩. Dashboard-এ login-এর জন্য GitHub token তৈরি করুন

Dashboard-এ ঢুকতে একটি GitHub personal access token লাগবে (একবার বানালেই হবে):

1. GitHub-এ **Settings → Developer settings → Personal access tokens → Fine-grained tokens**-এ যান। সরাসরি লিংক: https://github.com/settings/personal-access-tokens/new
2. **Token name** দিন, যেমন `onuronon-dashboard`।
3. **Expiration** যত লম্বা সম্ভব দিন (যেমন 1 year)। মেয়াদ শেষ হলে নতুন token বানিয়ে আবার login করতে হবে।
4. **Repository access**-এ **Only select repositories** বেছে **saifurrahmanantor/onuronon-website** সিলেক্ট করুন।
5. **Permissions → Repository permissions**-এ **Contents**-কে **Read and write** করুন। (Metadata: Read-only আপনাআপনিই থাকবে।)
6. **Generate token** চাপুন আর token-টি copy করে নিরাপদ জায়গায় রাখুন — এটি আর দেখানো হবে না। কারও সঙ্গে share করবেন না।

> বিকল্প: classic token ব্যবহার করলে scope হিসেবে শুধু `repo` টিক দিলেই হবে।

## প্রতিদিনের ব্যবহার

### Dashboard-এ ঢোকা

Dashboard ওয়েবসাইটে নেই — সেটি আপনার কাছে থাকা আলাদা ব্যক্তিগত ফাইল **`onuronon-dashboard.html`**। ফাইলটি নিজের phone/computer-এ নিরাপদে রেখে দিন, কারও সঙ্গে share করবেন না।

Post দিতে চাইলে ফাইলটি browser-এ খুলুন → **Sign in with access token** চাপুন → উপরে বানানো token-টি paste করুন। (Internet connection লাগবে।) Token একবার দিলে browser মনে রাখে, প্রতিবার দিতে হয় না।

### নতুন লেখা post করা

1. Dashboard-এর বাঁদিকে **লেখা** → উপরে **New লেখা** চাপুন।
2. শিরোনাম, লেখক, তারিখ, বিষয় দিন; পোস্টার ছবি upload করুন; মূল লেখাটি লিখুন।
3. উপরে **Save** → তারপর **Publish** চাপুন।
4. এক-দুই মিনিটের মধ্যে লেখাটি হোম পেজের "প্রকাশিত লেখা" অংশে আর নিজের আলাদা পেজে live হয়ে যাবে।

### প্রোগ্রামের ছবি / আপডেট দেওয়া

1. Dashboard-এর বাঁদিকে **আপডেট** → **New আপডেট** চাপুন।
2. শিরোনাম ও তারিখ দিন, প্রোগ্রামের প্রধান ছবি upload করুন (আরও ছবি থাকলে "আরও ছবি"-তে যোগ করুন), বিস্তারিত লিখুন।
3. **Save** → **Publish**। আপডেটটি হোম পেজের "প্রোগ্রাম ও আপডেট" অংশে আর `/updates/` পেজে দেখাবে।

### খসড়া রাখা

কোনো লেখা/আপডেট এখনই প্রকাশ করতে না চাইলে **"খসড়া"** অপশনটি চালু করে Save করুন — সেটি ওয়েবসাইটে দেখাবে না। পরে খসড়া বন্ধ করে Publish করলেই live হবে।

## ফোল্ডার পরিচিতি (জানার জন্য)

- `src/posts/` — সব লেখা (প্রতিটি একটি Markdown ফাইল)
- `src/updates/` — সব আপডেট
- `src/images/` — লোগো, পোস্টার ও upload করা ছবি
- `src/index.njk` — হোম পেজ
- `netlify.toml` — Netlify build সেটিং

Dashboard (`onuronon-dashboard.html`) এই repository-তে নেই — সেটি শুধু আপনার নিজের device-এ থাকা ব্যক্তিগত ফাইল।

সাধারণত এসব ফাইলে হাত দেওয়ার দরকার নেই — সব কাজ dashboard থেকেই হবে।
