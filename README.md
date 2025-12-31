# Kodryx AI Innovation Lab Website

A modern, full-stack website for Kodryx AI Innovation Lab - a specialized division focused on voice AI agents and conversational AI solutions.

## 🚀 Features

- **Modern Design**: Beautiful, responsive UI inspired by kodryx.ai
- **Voice AI Focus**: Dedicated to showcasing voice AI agent solutions
- **Smooth Animations**: Framer Motion animations for engaging user experience
- **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **Type-Safe**: Built with TypeScript for better code quality
- **Performance Optimized**: Next.js 14 with App Router for optimal performance

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: React Hook Form

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with Header & Footer
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Footer.tsx          # Footer component
│   └── sections/
│       ├── Hero.tsx        # Hero section
│       ├── About.tsx       # About section
│       ├── Solutions.tsx   # Voice AI solutions
│       ├── Services.tsx    # Services section
│       ├── Features.tsx    # Features section
│       └── Contact.tsx     # Contact form
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 🎨 Sections

1. **Hero**: Eye-catching landing section with voice AI focus
2. **About**: Information about Kodryx AI Innovation Lab
3. **Solutions**: Voice AI agent solutions and capabilities
4. **Services**: Comprehensive service offerings
5. **Features**: Key features and benefits
6. **Contact**: Contact form and information

## 🚀 Build for Production

```bash
npm run build
npm start
```

## 📝 Customization

- Update company information in `components/Footer.tsx` and `components/sections/Contact.tsx`
- Modify colors in `tailwind.config.ts`
- Edit content in respective section components
- Add new sections by creating components in `components/sections/`

## 📄 License

Copyright © 2025 Kodryx AI Innovation Lab. All rights reserved.

