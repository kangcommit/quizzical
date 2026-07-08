# Quizzical

A modern React + TypeScript quiz application built with Vite and Tailwind CSS.

![Intro Screen](./assets/intro.png)

## Features

- 🎯 **Interactive Quiz** - Answer trivia questions across various categories
- 📝 **Multiple Choice** - Select from multiple answer options for each question
- ✅ **Instant Feedback** - Check your answers and see correct results
- 📊 **Score Tracking** - Track your score as you progress through the quiz
- 🌐 **API-Powered** - Questions fetched from the Open Trivia Database API

## Getting Started

### Install dependencies

```bash
pnpm install
```

### Development

Start the development server:

```bash
pnpm dev
```

### Build

Build for production:

```bash
pnpm build
```

### Preview

Preview the production build:

```bash
pnpm preview
```

## How It Works

### Start Quiz

![Questions](./assets/questions.png)

Click "Start Quiz" on the intro screen to begin answering questions.

### Answer Questions

Choose one of the available answers for each question. The quiz tracks your selections.

### View Results

![Answers](./assets/answers.png)

After completing all questions, see your score and review your answers.

## Code Quality

### Lint & Format

Check code for issues:

```bash
pnpm check
```

Automatically fix issues:

```bash
pnpm check:fix
```

Check only staged files:

```bash
pnpm check:staged
```

## Project Structure

```
├── src/
│   ├── api/
│   │   └── quiz.ts         # API calls for fetching quiz questions
│   ├── assets/
│   │   ├── bottom-left.svg # Decorative SVG asset
│   │   └── top-right.svg   # Decorative SVG asset
│   ├── components/
│   │   ├── Button.tsx      # Reusable button component
│   │   ├── ErrorState.tsx  # Error display component
│   │   ├── Loading.tsx     # Loading spinner component
│   │   └── QuizQuestion.tsx # Quiz question component
│   ├── hooks/
│   │   └── useQuiz.ts      # Custom hook for quiz logic
│   ├── layouts/
│   │   └── Layout.tsx      # Main layout component
│   ├── lib/
│   │   └── shuffle.ts      # Utility for shuffling arrays
│   ├── pages/
│   │   ├── Home.tsx        # Home/Intro page
│   │   ├── Quiz.tsx        # Quiz taking page
│   │   └── Results.tsx    # Results page
│   ├── types/
│   │   └── quiz.ts         # TypeScript type definitions
│   ├── App.tsx            # Main application component
│   ├── main.tsx           # Application entry point
│   └── style.css          # Global styles
├── index.html             # HTML entry point
├── vite.config.ts         # Vite configuration
├── biome.json             # Biome configuration
├── tsconfig.json          # TypeScript configuration
└── package.json          # Project dependencies
```

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 19 |
| Build Tool | Vite 8 |
| Language | TypeScript 6 |
| Styling | Tailwind CSS 4 |
| Linting | Biome 2 |
| Git Hooks | Husky 9 |
| Package Manager | pnpm |