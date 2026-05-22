# Rust Course - Interactive Rust Programming Course for Thai Students

> Interactive Rust programming course designed for Thai high school students, with gaming analogies and bilingual content.

## Features

- 30 modules from basic to advanced Rust concepts
- 150+ quiz questions with cumulative testing
- Per-question timer with analytics
- Progress tracking + weak area analysis
- Thai explanations with gaming analogies
- Integrated Rust Playground for live coding

## Quick Start

```bash
bun install
bun dev
```

Open http://localhost:3000

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Bun runtime
- Vitest for testing

## Course Structure

### Basic (Module 1-10)

1. Rust คืออะไร? ทำไมต้อง Rust?
2. ติดตั้ง Rust + Hello World
3. ตัวแปรและชนิดข้อมูล
4. การรับ input + แสดงผล
5. เงื่อนไข if/else + match เบื้องต้น
6. วนซ้ำ loop, while, for
7. ฟังก์ชัน
8. Ownership เบื้องต้น
9. Borrowing & References
10. String vs &str

### Intermediate (Module 11-20)

11. Struct — สร้าง type ของตัวเอง
12. Enum — ตัวเลือกที่ชัดเจน
13. Pattern Matching ขั้นเทพ
14. การจัดการ Error
15. Collections — Vec, HashMap, Iterators
16. Traits — ความสามารถร่วม
17. Generics — โค้ดที่ทำงานกับหลาย type
18. Lifetime เบื้องต้น
19. Closures — ฟังก์ชันไร้ชื่อ
20. Modules & Crates — จัดระเบียบโค้ด

### Advanced (Module 21-30)

21. Smart Pointers — Box, Rc, RefCell
22. Concurrency — ทำงานพร้อมกัน
23. Async/Await — โปรแกรมแบบ asynchronous
24. Traits ขั้นสูง
25. Macros เบื้องต้น
26. Testing — เขียน test ให้โค้ด
27. File I/O — อ่านเขียนไฟล์
28. สร้าง CLI App จริง
29. Web Server เบื้องต้น
30. Final Project — สร้าง project จริง

## Testing

```bash
bun test              # Run all tests
bun test:watch        # Run in watch mode
bun test:coverage     # With coverage report
```

### Test Structure

```
src/
├── lib/__tests__/
│   ├── store.test.ts    # localStorage progress store
│   └── data.test.ts     # Course data integrity (30 modules, quiz validation)
├── components/__tests__/
│   ├── ProgressBar.test.tsx
│   ├── Timer.test.tsx
│   └── QuizQuestion.test.tsx
└── test/
    └── setup.ts         # Vitest setup (jest-dom matchers)
```

## Project Structure

```
src/
├── app/                 # Next.js app router pages
│   ├── page.tsx         # Home — module grid
│   ├── analytics/       # Progress analytics page
│   └── module/[id]/     # Module lesson + quiz pages
├── components/          # Reusable UI components
├── data/                # Course content (modules.ts — 5700+ lines)
└── lib/                 # Utilities (types, store, data helpers)
```

## Development

```bash
bun dev         # Start dev server on port 3000
bun build       # Production build
bun lint        # Run ESLint
```

## License

MIT
