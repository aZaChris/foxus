# React Native + Expo + Supabase Boilerplate

![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![RevenueCat](https://img.shields.io/badge/RevenueCat-ffb600?style=for-the-badge&logo=revenuecat&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

A premium, production-ready boilerplate to jumpstart your mobile app development. This starter kit includes everything you need to build, scale, and monetize your app in record time.

## 🚀 What's Included

- **Authentication**: Fully functional Login, Register, and Password Reset flows powered by Supabase Auth.
- **Dynamic Theming**: Centralized theme system with support for Light and Dark modes, including an automatic system preference detection.
- **Onboarding Flow**: A beautiful, swipeable onboarding experience to welcome your users.
- **Push Notifications**: Pre-configured setup with Expo Notifications, including push token registration and Supabase integration.
- **In-App Purchases**: RevenueCat integration ready to go for monetization.
- **Navigation**: Modern routing using Expo Router (Stack and Tab-based navigation).
- **Secure Storage**: Session persistence using `expo-secure-store`.
- **UI Kit**: Reusable, themed components (Button, Input, Card) to maintain consistency.

## 🛠 Tech Stack

- **Framework**: [Expo](https://expo.dev/) (SDK 52+)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Backend**: [Supabase](https://supabase.com/) (Auth, Database, Storage)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/)
- **Styling**: React Native StyleSheet with dynamic context-based theming
- **Animations**: [React Native Reanimated](https://www.reanimated2.com/)
- **Monetization**: [RevenueCat](https://www.revenuecat.com/)

## 🏁 Getting Started

### 1. Clone and Install
```bash
git clone <your-repo-url>
cd expo-supabase-boilerplate
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory and add your Supabase credentials:
```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Supabase Setup
- Create a new project on [Supabase](https://supabase.com/).
- Run the following SQL in the Supabase SQL Editor to create a `profiles` table:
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

-- Set up Row Level Security (RLS)
alter table profiles enable row level security;
create policy "Public profiles are viewable by everyone." on profiles for select using (true);
create policy "Users can insert their own profile." on profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile." on profiles for update using (auth.uid() = id);
```

### 4. RevenueCat Setup
Update `lib/revenuecat.ts` with your API keys for iOS and Android.

### 5. Run the App
```bash
npx expo start
```

## 📂 Folder Structure

```text
├── app/               # Expo Router screens and layouts
│   ├── (auth)/        # Authentication flow (Login, Register, Forgot Password)
│   ├── (tabs)/        # Main app navigation (Home, Settings)
│   ├── onboarding/    # Initial user onboarding slides
│   ├── _layout.tsx    # Root layout with providers
│   └── index.tsx      # Entry point and routing logic
├── components/        # Reusable UI components
│   └── ui/            # Core UI kit (Button, Input, Card)
├── constants/         # Theme definitions and constants
├── context/           # React Context providers (Theming)
├── hooks/             # Custom React hooks
├── lib/               # Third-party service configurations (Supabase, Notifications, RevenueCat)
└── assets/            # Static assets (images, fonts)
```

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
