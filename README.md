# ⚡ React Native + Expo + Supabase Boilerplate

![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![RevenueCat](https://img.shields.io/badge/RevenueCat-ffb600?style=for-the-badge&logo=revenuecat&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

**Skip the boring setup. Ship your app in days, not weeks.**

This is the boilerplate I wish existed when I started building mobile apps. Everything is pre-configured, production-tested, and ready to extend — so you can focus on building your product, not fighting boilerplate code.

---

## 💸 Why buy this instead of starting from scratch?

Setting up Auth, Onboarding, Push Notifications, Theming, and In-App Purchases from zero takes **3–5 days minimum** — and that's if everything goes smoothly. This boilerplate gives you all of it, working out of the box, in under 30 minutes.

**What you save:**
- 🕐 ~20 hours of setup and debugging
- 🔥 Supabase Auth edge cases already handled
- 📱 RevenueCat IAP integration already wired up
- 🔔 Push notification token registration already done
- 🎨 Theming system ready to customize

---

## ✅ What's Included

| Feature | Status |
|---|---|
| Login / Register / Forgot Password | ✅ Production ready |
| Session persistence (SecureStore) | ✅ Production ready |
| Dark / Light mode with system detection | ✅ Production ready |
| Swipeable Onboarding (3 screens) | ✅ Production ready |
| Push Notifications (Expo + Supabase token) | ✅ Production ready |
| In-App Purchases (RevenueCat) | ✅ Ready to configure |
| Expo Router navigation (Stack + Tabs) | ✅ Production ready |
| UI Kit (Button, Input, Card) | ✅ Production ready |

---

## 🛠 Tech Stack

- **Framework**: [Expo](https://expo.dev/) SDK 52+
- **Language**: TypeScript
- **Backend**: [Supabase](https://supabase.com/) — Auth, Database, Storage
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/)
- **Animations**: React Native Reanimated
- **Monetization**: [RevenueCat](https://www.revenuecat.com/)
- **Styling**: React Native StyleSheet + context-based theming

---

## 🏁 Getting Started

### 1. Clone and Install
```bash
git clone <your-repo-url>
cd expo-supabase-boilerplate
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory:
```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Supabase Setup
Create a new project on [Supabase](https://supabase.com/), then run this SQL in the SQL Editor:

```sql
create table profiles (
  id uuid references auth.users on delete cascade not null primary key,
  updated_at timestamp with time zone,
  username text unique,
  full_name text,
  avatar_url text,
  expo_push_token text,
  constraint username_length check (char_length(username) >= 3)
);

alter table profiles enable row level security;
create policy "Public profiles are viewable by everyone." on profiles for select using (true);
create policy "Users can insert their own profile." on profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile." on profiles for update using (auth.uid() = id);
```

### 4. RevenueCat Setup
Open `lib/revenuecat.ts` and replace the placeholder API keys with your iOS and Android keys from the [RevenueCat dashboard](https://app.revenuecat.com/).

### 5. Run
```bash
npx expo start
```

That's it. You're running. 🚀

---

## 📂 Folder Structure

```
├── app/
│   ├── (auth)/         # Login, Register, Forgot Password
│   ├── (tabs)/         # Main app — Home, Settings
│   ├── onboarding/     # Swipeable onboarding screens
│   ├── _layout.tsx     # Root layout with all providers
│   └── index.tsx       # Entry point + routing logic
├── components/
│   └── ui/             # Button, Input, Card — all themed
├── constants/          # Theme colors, typography, spacing
├── context/            # ThemeContext (dark/light toggle)
├── hooks/              # Custom hooks
├── lib/                # Supabase, Notifications, RevenueCat
└── assets/             # Images, fonts
```

---

## 🙋 Who is this for?

- Indie developers who want to launch fast
- Freelancers building client apps who need a solid starting point
- Developers who've spent too many hours on Supabase Auth edge cases

---

## 📄 License

MIT License — use it for personal and commercial projects, no attribution required.

---

*Built with ❤️ by a developer who was tired of setting up the same stuff over and over.*
