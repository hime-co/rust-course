import type { Module } from '../lib/types';

export const modules: Module[] = [
  // ============================================================
  // MODULE 1: Rust คืออะไร?
  // ============================================================
  {
    id: 1,
    title: 'What is Rust?',
    titleTh: 'Rust คืออะไร? ทำไมต้อง Rust?',
    description: 'รู้จักภาษา Rust ว่ามันคืออะไร ทำไมคนถึงชอบ แล้วมันเจ๋งยังไง',
    difficulty: 1,
    category: 'basic',
    prerequisites: [],
    lessons: [
      {
        id: '1-1',
        title: 'ทำความรู้จัก Rust',
        content: `# Rust คืออะไร?

Rust เป็นภาษาโปรแกรมที่สร้างโดย Mozilla (คนทำ Firefox) ออกมาครั้งแรกปี 2015

ลองคิดแบบนี้ — ถ้าภาษาโปรแกรมเป็นรถ:
- **Python** = รถออโต้ ขับง่าย แต่ช้า
- **C/C++** = รถแข่ง F1 เร็วมาก แต่พลาดนิดเดียวชนกำแพง
- **Rust** = รถสปอร์ตที่มีระบบเบรก ABS + ถุงลม — เร็วเหมือน C แต่ปลอดภัยกว่าเยอะ

## ทำไม Rust ถึงเจ๋ง?

1. **เร็วมาก** — เร็วเท่า C/C++ เพราะไม่มี garbage collector
2. **ปลอดภัย** — compiler จะตรวจจับ bug ให้ก่อนรันโปรแกรม
3. **ไม่มี null** — ไม่มี NullPointerException แบบ Java
4. **Concurrency ดี** — เขียนโปรแกรมที่ทำหลายอย่างพร้อมกันได้ปลอดภัย

## ใครใช้ Rust?

- **Discord** — ย้ายจาก Go มา Rust ทำให้เร็วขึ้น 10 เท่า
- **Firefox** — engine ใหม่เขียนด้วย Rust
- **Cloudflare** — ระบบที่รองรับ 25% ของเว็บทั่วโลก
- **Linux Kernel** — เริ่มใช้ Rust ตั้งแต่ปี 2022
- **Amazon AWS** — ใช้ Rust สร้าง Firecracker (ระบบ serverless)`,
        codeExamples: [
          {
            code: `// โปรแกรม Rust แรกของเรา
fn main() {
    println!("สวัสดี Rust!");
}`,
            explanation: 'โปรแกรม Rust ทุกตัวเริ่มที่ฟังก์ชัน main() — เหมือนด่านแรกของเกม ต้องผ่านตรงนี้ก่อน',
            explanationEn: 'Every Rust program starts at the main() function. It is like the first level of a game. You always start here.',
            output: 'สวัสดี Rust!',
          },
          {
            code: `// เปรียบเทียบกับ Python
// Python:  print("Hello")
// Rust:    println!("Hello");
//
// สังเกตว่า Rust มี ! หลัง println
// และต้องมี ; (semicolon) ท้ายบรรทัด`,
            explanation: 'println! มีเครื่องหมาย ! เพราะมันเป็น macro ไม่ใช่ function ธรรมดา (จะเรียนเรื่อง macro ทีหลัง)',
            explanationEn: 'println! has an ! mark because it is a macro, not a normal function. We will learn about macros later.',
          },
          {
            code: `// Rust vs Python vs JavaScript
// ลองคิดว่าเราจะบวกเลข

// Python:   x = 5 + 3
// JS:       let x = 5 + 3;
// Rust:     let x = 5 + 3;
//
// Rust กับ JS คล้ายกันเนอะ!`,
            explanation: 'syntax ของ Rust คล้าย JavaScript/TypeScript พอสมควร ถ้าเคยเขียน JS มาก่อนจะปรับตัวได้เร็ว',
            explanationEn: 'Rust syntax looks a lot like JavaScript or TypeScript. If you know JS, you can learn Rust faster.',
          },
        ],
        keyPoints: [
          'Rust เร็วเท่า C/C++ แต่ปลอดภัยกว่า',
          'Compiler ช่วยจับ bug ก่อนรันโปรแกรม',
          'บริษัทใหญ่ๆ เช่น Discord, AWS, Cloudflare ใช้ Rust',
          'โปรแกรม Rust เริ่มที่ fn main()',
        ],
        keyPointsEn: [
          'Rust is as fast as C/C++ but much safer',
          'The compiler catches bugs before your program runs',
          'Big companies like Discord, AWS, and Cloudflare use Rust',
          'Every Rust program starts at fn main()',
        ],
        contentEn: `# What is Rust?

Rust is a computer language. It was made by Mozilla (the people who made Firefox). It came out in 2015.

Think of it like this. If programming languages were cars:
- **Python** = An automatic car. Easy to drive but slow.
- **C/C++** = A Formula 1 race car. Very fast but one small mistake and you crash.
- **Rust** = A sports car with ABS brakes and airbags. Fast like C but much safer.

## Why is Rust cool?

1. **Very fast** — As fast as C/C++ because there is no garbage collector
2. **Safe** — The compiler finds bugs before you run your program
3. **No null** — No NullPointerException like in Java
4. **Good concurrency** — You can do many things at once, safely

## Who uses Rust?

- **Discord** — Moved from Go to Rust and got 10x faster
- **Firefox** — New engine is written in Rust
- **Cloudflare** — Handles 25% of all websites
- **Linux Kernel** — Started using Rust in 2022
- **Amazon AWS** — Uses Rust for Firecracker (serverless system)`,
        analogy: 'Rust เหมือนเกมที่มี tutorial บังคับ — อาจรู้สึกยุ่งยากตอนแรก แต่พอผ่านไปแล้วจะเล่นได้ดีกว่าคนอื่นเยอะ เพราะ compiler สอนเราตั้งแต่แรก',
        analogyEn: 'Rust is like a game with a required tutorial. It feels hard at first. But after you finish it, you play better than everyone else because the compiler teaches you from the start.',
        funFact: 'Rust ได้รับโหวตเป็น "ภาษาที่นักพัฒนาอยากเขียนมากที่สุด" บน Stack Overflow ติดต่อกัน 8 ปีซ้อน (2016-2023)!',
        funFactEn: 'Rust was voted the "most loved programming language" on Stack Overflow for 8 years in a row (2016-2023)!',
      },
      {
        id: '1-2',
        title: 'Rust เปรียบเทียบกับภาษาอื่น',
        content: `# Rust vs ภาษาอื่น

## Speed Comparison (เร็วแค่ไหน?)

| ภาษา | ความเร็ว | ความปลอดภัย | ความง่าย |
|------|---------|------------|---------|
| C | เร็วมาก | ต่ำ (segfault!) | ยาก |
| Rust | เร็วมาก | สูงมาก | ปานกลาง |
| Go | เร็ว | สูง | ง่าย |
| Java | ปานกลาง | สูง | ปานกลาง |
| Python | ช้า | สูง | ง่ายมาก |
| JavaScript | ปานกลาง | ปานกลาง | ง่าย |

## Memory Safety — ทำไมมันสำคัญ?

ลองนึกภาพ — เราเปิดแอปแล้วแอปค้าง crash ไม่มีเหตุผล นั่นมักเกิดจาก "memory bug"

ใน C/C++: โปรแกรมเมอร์ต้องจัดการ memory เอง (malloc/free) — ลืม free = memory leak, free ซ้ำ = crash

ใน Rust: compiler ตรวจเรื่อง memory ให้ตั้งแต่ตอน compile — ถ้าผิดก็ compile ไม่ผ่าน ไม่มีทาง crash ตอนรัน

เหมือนครูตรวจการบ้านก่อนส่ง vs ให้ส่งเลยแล้วค่อยรู้ทีหลังว่าผิด`,
        codeExamples: [
          {
            code: `// C — อันตราย! (ใช้ memory หลัง free)
// char *s = malloc(10);
// free(s);
// printf("%s", s);  // BOOM! undefined behavior

// Rust — compiler จะไม่ยอม
// let s = String::from("hello");
// drop(s);
// println!("{}", s);  // Compile Error! ปลอดภัย!`,
            explanation: 'Rust จะไม่ยอมให้เราใช้ข้อมูลที่ถูกลบไปแล้ว — compiler เป็นเหมือนเพื่อนที่คอยเตือนก่อนเราทำพลาด',
            explanationEn: 'Rust will not let you use data that was already deleted. The compiler is like a friend who warns you before you make a mistake.',
          },
          {
            code: `// Python — ช้าแต่สบาย
// nums = [1, 2, 3, 4, 5]
// total = sum(nums)  # ง่ายดี!

// Rust — เร็วและปลอดภัย
fn main() {
    let nums = vec![1, 2, 3, 4, 5];
    let total: i32 = nums.iter().sum();
    println!("รวม: {}", total);  // รวม: 15
}`,
            explanation: 'Rust อาจดูยาวกว่า Python นิดหน่อย แต่เร็วกว่า 10-100 เท่า เหมาะกับงานหนักๆ',
            explanationEn: 'Rust code may look a bit longer than Python. But it runs 10 to 100 times faster. Good for heavy work.',
            output: 'รวม: 15',
          },
          {
            code: `// เปรียบเทียบ Error Handling
// JavaScript:
// JSON.parse("invalid")  // throws runtime error

// Rust:
// let result = "42".parse::<i32>();
// match result {
//     Ok(num) => println!("ได้เลข: {}", num),
//     Err(e) => println!("แปลงไม่ได้: {}", e),
// }
// Rust บังคับให้เราจัดการ error ทุกกรณี!`,
            explanation: 'Rust ไม่มี try/catch แบบ JS — แต่ใช้ Result type ที่บังคับให้เราจัดการทุก error case',
            explanationEn: 'Rust does not have try/catch like JS. It uses a Result type that makes you handle every error case.',
          },
        ],
        keyPoints: [
          'Rust เร็วเท่า C แต่ปลอดภัยเท่า Java/Go',
          'Memory safety ตรวจตอน compile ไม่ใช่ตอน run',
          'ไม่มี garbage collector ทำให้ไม่มี GC pause',
          'Error handling เป็นส่วนหนึ่งของ type system',
        ],
        keyPointsEn: [
          'Rust is as fast as C but as safe as Java/Go',
          'Memory safety is checked when you compile, not when you run',
          'No garbage collector means no GC pause',
          'Error handling is part of the type system',
        ],
        contentEn: `# Rust vs Other Languages

## Speed Comparison

| Language | Speed | Safety | Ease |
|----------|-------|--------|------|
| C | Very fast | Low (segfault!) | Hard |
| Rust | Very fast | Very high | Medium |
| Go | Fast | High | Easy |
| Java | Medium | High | Medium |
| Python | Slow | High | Very easy |
| JavaScript | Medium | Medium | Easy |

## Memory Safety — Why does it matter?

Imagine you open an app and it freezes or crashes for no reason. That is usually a "memory bug."

In C/C++: The programmer must manage memory by hand (malloc/free). Forget to free = memory leak. Free twice = crash.

In Rust: The compiler checks memory at compile time. If something is wrong, it will not compile. No crash at runtime.

It is like a teacher checking your homework before you submit it, instead of letting you submit and finding out later it was wrong.`,
        analogy: 'C เหมือนขี่มอเตอร์ไซค์ไม่ใส่หมวกกันน็อค — เร็วดี แต่ล้มทีเจ็บมาก / Rust เหมือนขี่มอเตอร์ไซค์ใส่ชุดเต็มยศ — เร็วเท่ากัน แต่ปลอดภัยกว่า',
        analogyEn: 'C is like riding a motorcycle without a helmet. Fast, but one fall hurts a lot. Rust is like riding with full gear. Same speed, but much safer.',
        funFact: 'Microsoft บอกว่า 70% ของ security bugs ใน Windows มาจาก memory safety issues — ถ้าใช้ Rust จะหายไปเลย!',
        funFactEn: 'Microsoft says 70% of security bugs in Windows come from memory safety issues. If they used Rust, those bugs would disappear!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q1-1',
          type: 'multiple-choice',
          question: 'Rust ถูกสร้างโดยบริษัทอะไร?',
          questionEn: 'Which company created Rust?',
          options: ['Google', 'Microsoft', 'Mozilla', 'Apple'],
          optionsEn: ['Google', 'Microsoft', 'Mozilla', 'Apple'],
          correctAnswer: 2,
          explanation: 'Mozilla (คนทำ Firefox) เป็นคนสร้าง Rust ออกมาครั้งแรก',
          explanationEn: 'Mozilla (the makers of Firefox) created Rust.',
          difficulty: 1,
          relatedModules: [1],
          timeEstimate: 10,
        },
        {
          id: 'q1-2',
          type: 'true-false',
          question: 'Rust มี garbage collector เหมือน Java',
          questionEn: 'Rust has a garbage collector like Java',
          correctAnswer: 'false',
          explanation: 'Rust ไม่มี garbage collector — ใช้ระบบ ownership จัดการ memory แทน ทำให้เร็วกว่า',
          explanationEn: 'Rust does not have a garbage collector. It uses an ownership system to manage memory. This makes it faster.',
          difficulty: 1,
          relatedModules: [1],
          timeEstimate: 8,
        },
        {
          id: 'q1-3',
          type: 'multiple-choice',
          question: 'แอปไหนต่อไปนี้ใช้ Rust?',
          questionEn: 'Which of these apps uses Rust?',
          options: ['Instagram', 'Discord', 'TikTok', 'LINE'],
          optionsEn: ['Instagram', 'Discord', 'TikTok', 'LINE'],
          correctAnswer: 1,
          explanation: 'Discord ย้ายจาก Go มาใช้ Rust และทำให้ระบบเร็วขึ้นมาก',
          explanationEn: 'Discord moved from Go to Rust and made their system much faster.',
          difficulty: 1,
          relatedModules: [1],
          timeEstimate: 10,
        },
        {
          id: 'q1-4',
          type: 'multiple-choice',
          question: 'ฟังก์ชันไหนเป็นจุดเริ่มต้นของโปรแกรม Rust?',
          questionEn: 'Which function is the starting point of a Rust program?',
          options: ['fn start()', 'fn main()', 'fn run()', 'fn init()'],
          optionsEn: ['fn start()', 'fn main()', 'fn run()', 'fn init()'],
          correctAnswer: 1,
          explanation: 'ทุกโปรแกรม Rust เริ่มทำงานที่ fn main() เสมอ',
          explanationEn: 'Every Rust program always starts at fn main().',
          difficulty: 1,
          relatedModules: [1],
          timeEstimate: 8,
        },
        {
          id: 'q1-5',
          type: 'true-false',
          question: 'Rust ทำงานช้ากว่า Python เพราะต้อง compile ก่อน',
          questionEn: 'Rust is slower than Python because it needs to compile first',
          correctAnswer: 'false',
          explanation: 'แม้ Rust ต้อง compile ก่อนรัน แต่ผลลัพธ์ที่ได้ทำงานเร็วกว่า Python 10-100 เท่า',
          explanationEn: 'Even though Rust must compile first, the result runs 10 to 100 times faster than Python.',
          difficulty: 1,
          relatedModules: [1],
          timeEstimate: 10,
        },
        {
          id: 'q1-6',
          type: 'multiple-choice',
          question: 'println! ใน Rust มีเครื่องหมาย ! เพราะอะไร?',
          questionEn: 'Why does println! in Rust have an ! mark?',
          options: [
            'เป็นการตะโกน (shout)',
            'เป็น macro ไม่ใช่ function ธรรมดา',
            'เป็น error handling',
            'เป็นการบังคับให้แสดงผล',
          ],
          optionsEn: [
            'It is a shout',
            'It is a macro, not a normal function',
            'It is error handling',
            'It forces the output to display',
          ],
          correctAnswer: 1,
          explanation: 'เครื่องหมาย ! หมายความว่ามันเป็น macro — เราจะเรียนเรื่อง macro เพิ่มเติมในบทหลังๆ',
          explanationEn: 'The ! mark means it is a macro. We will learn more about macros in later lessons.',
          difficulty: 2,
          relatedModules: [1],
          hints: ['ลองสังเกตว่า function ปกติใน Rust ไม่มี ! ต่อท้าย'],
          hintsEn: ['Notice that normal functions in Rust do not have ! at the end'],
          timeEstimate: 15,
        },
        {
          id: 'q1-7',
          type: 'ordering',
          question: 'เรียงลำดับภาษาจากเร็วที่สุดไปช้าที่สุด',
          questionEn: 'Order the languages from fastest to slowest',
          options: ['Python', 'Rust', 'JavaScript', 'C'],
          optionsEn: ['Python', 'Rust', 'JavaScript', 'C'],
          correctAnswer: 'C,Rust,JavaScript,Python',
          explanation: 'C และ Rust เร็วใกล้เคียงกัน (compile to native) > JavaScript (JIT compiled) > Python (interpreted)',
          explanationEn: 'C and Rust are about the same speed (compile to native) > JavaScript (JIT compiled) > Python (interpreted)',
          difficulty: 2,
          relatedModules: [1],
          timeEstimate: 20,
        },
      ],
      passingScore: 70,
      timeLimit: 300,
      canReviewPrevModules: false,
    },
  },

  // ============================================================
  // MODULE 2: ติดตั้ง Rust + Hello World
  // ============================================================
  {
    id: 2,
    title: 'Install Rust + Hello World',
    titleTh: 'ติดตั้ง Rust + Hello World',
    description: 'ติดตั้ง Rust ลงเครื่อง สร้างโปรเจคแรก แล้วรันโปรแกรมแรกของเรา',
    difficulty: 1,
    category: 'basic',
    prerequisites: [1],
    lessons: [
      {
        id: '2-1',
        title: 'ติดตั้ง Rust ด้วย rustup',
        content: `# ติดตั้ง Rust

## Step 1: ติดตั้ง rustup

rustup คือตัวจัดการ Rust — เหมือน nvm ของ Node.js หรือ pyenv ของ Python

**Mac/Linux:**
\`\`\`bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
\`\`\`

**Windows:**
ดาวน์โหลดจาก https://rustup.rs

## Step 2: เช็คว่าติดตั้งสำเร็จ

\`\`\`bash
rustc --version    # ดูเวอร์ชัน Rust compiler
cargo --version    # ดูเวอร์ชัน Cargo (package manager)
\`\`\`

## เครื่องมือที่ได้มา

- **rustc** — compiler (แปลงโค้ดเป็นโปรแกรม)
- **cargo** — package manager + build tool (เหมือน npm ของ JS)
- **rustup** — ตัวจัดการเวอร์ชัน Rust

คิดซะว่า cargo เป็น "พ่อบ้านแม่บ้าน" ของโปรเจค Rust — จัดการทุกอย่างให้หมด`,
        codeExamples: [
          {
            code: `# สร้างโปรเจคใหม่ด้วย cargo
cargo new my_first_app
cd my_first_app

# โครงสร้างที่ได้:
# my_first_app/
# ├── Cargo.toml    <- ไฟล์ตั้งค่าโปรเจค (เหมือน package.json)
# ├── src/
# │   └── main.rs   <- โค้ดหลัก
# └── .gitignore`,
            explanation: 'cargo new สร้างโปรเจคใหม่พร้อม git repo ให้เลย — สะดวกมาก',
            explanationEn: 'cargo new creates a new project with a git repo ready. Very convenient!',
          },
          {
            code: `# คำสั่ง cargo ที่ใช้บ่อย
cargo build          # compile โปรเจค
cargo run            # compile + รัน
cargo check          # เช็คว่าโค้ดถูกมั้ย (ไม่สร้างไฟล์)
cargo test           # รัน test
cargo build --release  # compile แบบ optimized (เร็วสุด)`,
            explanation: 'cargo run ใช้บ่อยสุดตอนเขียนโค้ด — compile แล้วรันให้เลยในคำสั่งเดียว',
            explanationEn: 'cargo run is used the most when coding. It compiles and runs in one command.',
          },
          {
            code: `# ดู Cargo.toml (ไฟล์ตั้งค่าโปรเจค)
[package]
name = "my_first_app"
version = "0.1.0"
edition = "2021"

[dependencies]
# เพิ่ม library ที่นี่ (เหมือน dependencies ใน package.json)`,
            explanation: 'Cargo.toml เหมือน package.json ของ JavaScript — บอกชื่อโปรเจค เวอร์ชัน และ dependencies',
            explanationEn: 'Cargo.toml is like package.json in JavaScript. It tells the project name, version, and dependencies.',
          },
        ],
        keyPoints: [
          'ติดตั้ง Rust ด้วย rustup',
          'cargo เป็น package manager (เหมือน npm)',
          'cargo new สร้างโปรเจค, cargo run รันโปรแกรม',
          'Cargo.toml เป็นไฟล์ตั้งค่า (เหมือน package.json)',
        ],
        keyPointsEn: [
          'Install Rust with rustup',
          'cargo is a package manager (like npm)',
          'cargo new creates a project, cargo run runs it',
          'Cargo.toml is the config file (like package.json)',
        ],
        contentEn: `# Installing Rust

## Step 1: Install rustup

rustup is the Rust manager. It is like nvm for Node.js or pyenv for Python.

**Mac/Linux:**
\`\`\`bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
\`\`\`

**Windows:**
Download from https://rustup.rs

## Step 2: Check that it worked

\`\`\`bash
rustc --version    # See Rust compiler version
cargo --version    # See Cargo (package manager) version
\`\`\`

## Tools you get

- **rustc** — compiler (turns code into a program)
- **cargo** — package manager + build tool (like npm for JS)
- **rustup** — manages Rust versions

Think of cargo as a "butler" for your Rust project. It handles everything for you.`,
        analogy: 'rustup เหมือน App Store ของ Rust — ดาวน์โหลด update ให้อัตโนมัติ / cargo เหมือนเลขาส่วนตัว — สั่ง build, run, test ได้หมด',
        analogyEn: 'rustup is like the App Store for Rust. It downloads updates for you. cargo is like a personal assistant. It builds, runs, and tests for you.',
        funFact: 'ชื่อ "Cargo" มาจาก Rust crate (ลัง) — crate คือชื่อเรียก package ใน Rust เหมือน crate ไม้ที่ใช้ขนส่งสินค้า!',
        funFactEn: 'The name "Cargo" comes from Rust crate (a wooden box). Crate is what we call a package in Rust!',
      },
      {
        id: '2-2',
        title: 'Hello World แบบละเอียด',
        content: `# Hello World — ทีละบรรทัด

มาดูโปรแกรมแรกของเราแบบละเอียด:

\`\`\`rust
fn main() {
    println!("Hello, world!");
}
\`\`\`

## แยกดูทีละส่วน:

- \`fn\` — keyword บอกว่า "นี่คือ function"
- \`main\` — ชื่อ function (จุดเริ่มต้นโปรแกรม)
- \`()\` — parameters (ตอนนี้ไม่มี)
- \`{ }\` — body ของ function
- \`println!\` — macro สำหรับแสดงผล
- \`"Hello, world!"\` — string (ข้อความ)
- \`;\` — จบคำสั่ง (สำคัญมาก! ลืมแล้วจะ error)

## กฎสำคัญ

1. ทุกบรรทัดต้องจบด้วย \`;\` (ยกเว้นบางกรณี)
2. String ใช้ \`".."\` (double quotes เท่านั้น)
3. Rust เป็น case-sensitive: \`Main\` ไม่เหมือน \`main\``,
        codeExamples: [
          {
            code: `fn main() {
    // comment บรรทัดเดียว — ใช้ //

    /* comment
       หลายบรรทัด
       ใช้แบบนี้ */

    println!("สวัสดีชาว Rust!");
    println!("ฉันชื่อ BM");
    println!("อายุ {} ปี", 17);
}`,
            explanation: 'comment ใน Rust ใช้ // หรือ /* */ เหมือนภาษา C, Java, JavaScript',
            explanationEn: 'Comments in Rust use // or /* */ just like C, Java, and JavaScript.',
            output: 'สวัสดีชาว Rust!\nฉันชื่อ BM\nอายุ 17 ปี',
          },
          {
            code: `fn main() {
    // println! รองรับ formatting ด้วย {}
    println!("ชื่อ: {}", "ซอมกิจ");
    println!("{} + {} = {}", 1, 2, 3);
    println!("HP: {hp} / MP: {mp}", hp = 100, mp = 50);
}`,
            explanation: '{} คือ placeholder — ใส่ค่าอะไรก็ได้เข้าไป คล้าย f-string ของ Python หรือ template literal ของ JS',
            explanationEn: '{} is a placeholder. You can put any value inside it. It is like f-string in Python or template literal in JS.',
            output: 'ชื่อ: ซอมกิจ\n1 + 2 = 3\nHP: 100 / MP: 50',
          },
          {
            code: `fn main() {
    // สร้างตัวละคร RPG
    let player_name = "DragonSlayer69";
    let level = 42;
    let hp = 9001.5;

    println!("=== Player Info ===");
    println!("Name: {}", player_name);
    println!("Level: {}", level);
    println!("HP: {:.1}", hp);  // ทศนิยม 1 ตำแหน่ง
    println!("===================");
}`,
            explanation: '{:.1} หมายถึงแสดงทศนิยม 1 ตำแหน่ง — Rust มี formatting options เยอะมาก',
            explanationEn: '{:.1} means show 1 decimal place. Rust has many formatting options.',
            output: '=== Player Info ===\nName: DragonSlayer69\nLevel: 42\nHP: 9001.5\n===================',
          },
        ],
        keyPoints: [
          'fn main() คือจุดเริ่มต้นโปรแกรม',
          'println! ใช้แสดงผล พร้อม {} เป็น placeholder',
          'ทุกบรรทัดจบด้วย ; (semicolon)',
          'String ใช้ double quotes " " เท่านั้น',
        ],
        keyPointsEn: [
          'fn main() is where the program starts',
          'println! prints output, {} is a placeholder',
          'Every line ends with ; (semicolon)',
          'Strings use double quotes " " only',
        ],
        contentEn: `# Hello World — Line by Line

Let us look at our first program in detail:

\`\`\`rust
fn main() {
    println!("Hello, world!");
}
\`\`\`

## Each part explained:

- \`fn\` — keyword that says "this is a function"
- \`main\` — the function name (program starting point)
- \`()\` — parameters (none right now)
- \`{ }\` — the body of the function
- \`println!\` — a macro for printing output
- \`"Hello, world!"\` — a string (text)
- \`;\` — end of statement (very important! Forget this and you get an error)

## Important rules

1. Every line must end with \`;\` (with some exceptions)
2. Strings use \`".."\` (double quotes only)
3. Rust is case-sensitive: \`Main\` is not the same as \`main\``,
        analogy: 'fn main() เหมือน spawn point ในเกม — ทุกครั้งที่เริ่มเกม ตัวละครจะเริ่มที่นี่เสมอ',
        analogyEn: 'fn main() is like a spawn point in a game. Every time you start the game, your character always starts here.',
        funFact: '"Hello, World!" ถูกใช้ครั้งแรกในหนังสือ "The C Programming Language" ปี 1978 — เก่ากว่าพ่อแม่หลายคนเลย!',
        funFactEn: '"Hello, World!" was first used in the book "The C Programming Language" in 1978. That is older than many parents!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q2-1',
          type: 'multiple-choice',
          question: 'คำสั่งไหนใช้สร้างโปรเจค Rust ใหม่?',
          questionEn: 'Which command creates a new Rust project?',
          options: ['rust new myapp', 'cargo new myapp', 'rustup new myapp', 'rustc new myapp'],
          optionsEn: ['rust new myapp', 'cargo new myapp', 'rustup new myapp', 'rustc new myapp'],
          correctAnswer: 1,
          explanation: 'cargo new ใช้สร้างโปรเจคใหม่ — cargo เป็น build tool/package manager ของ Rust',
          explanationEn: 'cargo new creates a new project. cargo is the build tool and package manager for Rust.',
          difficulty: 1,
          relatedModules: [2],
          timeEstimate: 8,
        },
        {
          id: 'q2-2',
          type: 'multiple-choice',
          question: 'ไฟล์ Cargo.toml เปรียบเทียบได้กับอะไรใน JavaScript?',
          questionEn: 'What is Cargo.toml similar to in JavaScript?',
          options: ['index.js', 'package.json', '.gitignore', 'node_modules'],
          optionsEn: ['index.js', 'package.json', '.gitignore', 'node_modules'],
          correctAnswer: 1,
          explanation: 'Cargo.toml เก็บข้อมูลโปรเจค + dependencies เหมือน package.json',
          explanationEn: 'Cargo.toml stores project info and dependencies, just like package.json.',
          difficulty: 1,
          relatedModules: [2, 1],
          timeEstimate: 10,
        },
        {
          id: 'q2-3',
          type: 'code-completion',
          question: 'เติมโค้ดให้แสดงผล "HP: 100"\n\nfn main() {\n    let hp = 100;\n    println!("HP: ___", hp);\n}',
          questionEn: 'Fill in the code to display "HP: 100"\n\nfn main() {\n    let hp = 100;\n    println!("HP: ___", hp);\n}',
          correctAnswer: '{}',
          explanation: '{} เป็น placeholder ใน println! สำหรับแทนค่าตัวแปร',
          explanationEn: '{} is a placeholder in println! that gets replaced with a variable value.',
          difficulty: 1,
          relatedModules: [2],
          timeEstimate: 12,
        },
        {
          id: 'q2-4',
          type: 'true-false',
          question: 'ใน Rust สามารถใช้ single quotes สำหรับ string ได้ เช่น println!(\'hello\')',
          questionEn: "In Rust, you can use single quotes for strings like println!('hello')",
          correctAnswer: 'false',
          explanation: "Single quotes ใน Rust ใช้สำหรับ char (ตัวอักษรตัวเดียว) เท่านั้น เช่น 'a' — String ต้องใช้ double quotes",
          explanationEn: "Single quotes in Rust are only for char (a single character) like 'a'. Strings must use double quotes.",
          difficulty: 2,
          relatedModules: [2],
          hints: ['ลองนึกถึง char vs String — ต่างกันยังไง?'],
          hintsEn: ['Think about char vs String. How are they different?'],
          timeEstimate: 12,
        },
        {
          id: 'q2-5',
          type: 'multiple-choice',
          question: 'คำสั่งไหน compile + รันโปรแกรม Rust ในคำสั่งเดียว?',
          questionEn: 'Which command compiles and runs a Rust program in one step?',
          options: ['cargo build', 'cargo run', 'cargo check', 'cargo start'],
          optionsEn: ['cargo build', 'cargo run', 'cargo check', 'cargo start'],
          correctAnswer: 1,
          explanation: 'cargo run = build + run ในคำสั่งเดียว สะดวกมากตอนพัฒนา',
          explanationEn: 'cargo run = build + run in one command. Very handy when coding.',
          difficulty: 1,
          relatedModules: [2],
          timeEstimate: 8,
        },
        {
          id: 'q2-6',
          type: 'code-completion',
          question: 'เติมให้ถูก:\n\n___ main() {\n    println!("Game Start!");\n}',
          questionEn: 'Fill in the blank:\n\n___ main() {\n    println!("Game Start!");\n}',
          correctAnswer: 'fn',
          explanation: 'fn เป็น keyword สำหรับประกาศ function ใน Rust',
          explanationEn: 'fn is the keyword for declaring a function in Rust.',
          difficulty: 1,
          relatedModules: [2, 1],
          timeEstimate: 8,
        },
        {
          id: 'q2-7',
          type: 'ordering',
          question: 'เรียงลำดับขั้นตอนการสร้างโปรแกรม Rust ตั้งแต่เริ่มต้น',
          questionEn: 'Order the steps to create a Rust program from scratch',
          options: ['cargo run', 'cargo new myapp', 'เขียนโค้ดใน src/main.rs', 'ติดตั้ง rustup'],
          optionsEn: ['cargo run', 'cargo new myapp', 'Write code in src/main.rs', 'Install rustup'],
          correctAnswer: 'ติดตั้ง rustup,cargo new myapp,เขียนโค้ดใน src/main.rs,cargo run',
          explanation: 'ติดตั้ง > สร้างโปรเจค > เขียนโค้ด > รัน — เป็นลำดับพื้นฐาน',
          explanationEn: 'Install > Create project > Write code > Run. This is the basic order.',
          difficulty: 1,
          relatedModules: [2],
          timeEstimate: 15,
        },
      ],
      passingScore: 70,
      timeLimit: 300,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 3: ตัวแปรและชนิดข้อมูล
  // ============================================================
  {
    id: 3,
    title: 'Variables and Data Types',
    titleTh: 'ตัวแปรและชนิดข้อมูล',
    description: 'เรียนรู้วิธีสร้างตัวแปร ชนิดข้อมูลต่างๆ และระบบ type ของ Rust',
    difficulty: 1,
    category: 'basic',
    prerequisites: [2],
    lessons: [
      {
        id: '3-1',
        title: 'let, mut, และ const',
        content: `# ตัวแปรใน Rust

## let — สร้างตัวแปร

ใน Rust ตัวแปรเป็น **immutable (เปลี่ยนค่าไม่ได้)** โดย default!

คิดซะว่าเขียนด้วยปากกา — เขียนแล้วลบไม่ได้ ต้องหน้าใหม่

## mut — ทำให้เปลี่ยนค่าได้

ถ้าอยากเปลี่ยนค่าได้ ต้องบอก \`mut\` (mutable) — เหมือนเขียนด้วยดินสอ ลบได้

## ทำไม Rust ให้ immutable เป็น default?

เพราะถ้าตัวแปรเปลี่ยนค่าไม่ได้ → bug น้อยลง → โปรแกรมปลอดภัยกว่า
คิดเหมือนกฎห้องสอบ — ห้ามแก้คำตอบหลังส่ง เว้นแต่ขออนุญาตก่อน (mut)

## Shadowing — สร้างตัวแปรชื่อซ้ำได้

Rust ยอมให้ประกาศตัวแปรชื่อเดิมซ้ำได้ — ตัวเก่าจะถูก "บัง" (shadow) ไป`,
        codeExamples: [
          {
            code: `fn main() {
    // immutable — เปลี่ยนค่าไม่ได้
    let player_name = "ShadowNinja";
    // player_name = "DarkKnight";  // ERROR! ไม่ได้!

    // mutable — เปลี่ยนค่าได้
    let mut score = 0;
    score = 100;      // OK!
    score += 50;      // OK! score = 150

    println!("{}: {} points", player_name, score);
}`,
            explanation: 'ตัวแปรปกติ (let) เปลี่ยนค่าไม่ได้ ต้องใส่ mut ถ้าจะเปลี่ยน',
            output: 'ShadowNinja: 150 points',
            explanationEn: 'Normal variables (let) cannot change. You must add mut if you want to change them.',
          },
          {
            code: `fn main() {
    // Shadowing — ประกาศซ้ำได้!
    let x = 5;
    let x = x + 1;     // x = 6 (shadow ตัวเก่า)
    let x = x * 2;     // x = 12

    println!("x = {}", x);  // 12

    // Shadowing เปลี่ยน type ได้ด้วย!
    let spaces = "   ";        // &str (string)
    let spaces = spaces.len(); // usize (number)
    println!("spaces = {}", spaces);  // 3
}`,
            explanation: 'Shadowing ต่างจาก mut ตรงที่สามารถเปลี่ยน type ได้ด้วย — สร้างตัวแปรใหม่ที่บังตัวเก่า',
            output: 'x = 12\nspaces = 3',
            explanationEn: 'Shadowing is different from mut because it can change the type too. It creates a new variable that hides the old one.',
          },
          {
            code: `fn main() {
    // const — ค่าคงที่แท้จริง ต้องระบุ type
    const MAX_HP: i32 = 9999;
    const GAME_NAME: &str = "Rust Quest";
    const PI: f64 = 3.14159;

    // const vs let:
    // - const ต้องระบุ type เสมอ
    // - const ใช้ SCREAMING_SNAKE_CASE
    // - const กำหนดค่าตอน compile (ไม่ใช่ตอนรัน)

    println!("{} - Max HP: {}", GAME_NAME, MAX_HP);
}`,
            explanation: 'const เป็นค่าคงที่แท้ๆ ที่ไม่มีวันเปลี่ยน — ต้องระบุ type และใช้ตัวพิมพ์ใหญ่',
            output: 'Rust Quest - Max HP: 9999',
            explanationEn: 'const is a true constant that never changes. You must specify the type and use UPPERCASE letters.',
          },
        ],
        keyPoints: [
          'ตัวแปร Rust เป็น immutable โดย default',
          'ใส่ mut เพื่อให้เปลี่ยนค่าได้',
          'Shadowing คือประกาศ let ชื่อซ้ำ — เปลี่ยน type ได้',
          'const ต้องระบุ type และใช้ SCREAMING_SNAKE_CASE',
        ],
        keyPointsEn: [
          'Rust variables are immutable (cannot change) by default',
          'Add mut to let a variable change its value',
          'Shadowing means declaring let with the same name again. It can even change the type',
          'const must have a type and uses SCREAMING_SNAKE_CASE',
        ],
        contentEn: `# Variables in Rust

## let — Create a variable

In Rust, variables are **immutable (cannot change)** by default!

Think of it like writing with a pen. Once you write, you cannot erase it.

## mut — Make it changeable

If you want to change a value, you need to say \`mut\` (mutable). It is like writing with a pencil. You can erase it.

## Why does Rust use immutable by default?

Because if variables cannot change, there are fewer bugs and programs are safer.
Think of it like exam rules. You cannot change your answer after submitting, unless you ask permission first (mut).

## Shadowing — Re-declare a variable with the same name

Rust lets you declare a variable with the same name again. The old one gets "hidden" (shadowed).`,
        analogy: 'let เหมือนเขียนด้วยปากกา (ลบไม่ได้) / let mut เหมือนเขียนด้วยดินสอ (ลบได้) / const เหมือนสักลาย (ถาวร 100%)',
        analogyEn: 'let is like writing with a pen (cannot erase). let mut is like writing with a pencil (can erase). const is like a tattoo (permanent 100%).',
        funFact: 'Rust เป็นหนึ่งในไม่กี่ภาษาที่ให้ตัวแปรเป็น immutable โดย default — ภาษาอื่นส่วนใหญ่ให้ mutable เป็น default',
        funFactEn: 'Rust is one of very few languages that makes variables immutable by default. Most other languages make them mutable by default.',
      },
      {
        id: '3-2',
        title: 'ชนิดข้อมูลพื้นฐาน',
        content: `# Data Types ใน Rust

Rust เป็น **statically typed** — ต้องรู้ type ของทุกตัวแปรตอน compile
แต่ส่วนใหญ่ Rust จะ "เดา" type ให้เอง (type inference)

## ชนิดตัวเลข

### Integer (จำนวนเต็ม)
| Type | ขนาด | ช่วง |
|------|------|------|
| i8 | 8-bit | -128 ถึง 127 |
| i16 | 16-bit | -32,768 ถึง 32,767 |
| i32 | 32-bit | ประมาณ +/- 2 พันล้าน |
| i64 | 64-bit | ใหญ่มากก |
| u8 | 8-bit | 0 ถึง 255 |
| u32 | 32-bit | 0 ถึง ~4 พันล้าน |

- \`i\` = signed (มีลบ), \`u\` = unsigned (ไม่มีลบ)
- **i32 เป็น default** ถ้าไม่ระบุ

### Float (ทศนิยม)
- f32 — ทศนิยม 32-bit
- **f64 — ทศนิยม 64-bit (default)**

## อื่นๆ
- **bool** — true/false
- **char** — ตัวอักษรตัวเดียว (ใช้ single quotes)
- **String** — ข้อความ (owned)
- **&str** — ข้อความ (borrowed/ยืม)`,
        codeExamples: [
          {
            code: `fn main() {
    // Integer types
    let hp: i32 = 100;           // ระบุ type ชัดเจน
    let mp = 50;                  // Rust เดาว่าเป็น i32
    let damage: u32 = 25;        // unsigned (ไม่ติดลบ)
    let gold: i64 = 999_999_999; // underscore ช่วยอ่านง่าย

    // Float types
    let crit_rate: f64 = 0.75;   // 75% crit chance
    let speed = 3.14;            // Rust เดาว่าเป็น f64

    println!("HP: {} | MP: {} | DMG: {}", hp, mp, damage);
    println!("Gold: {} | Crit: {:.0}%", gold, crit_rate * 100.0);
}`,
            explanation: 'Rust มี type inference ที่ฉลาด — ส่วนใหญ่ไม่ต้องเขียน type เอง แต่เขียนได้ถ้าอยากชัดเจน',
            output: 'HP: 100 | MP: 50 | DMG: 25\nGold: 999999999 | Crit: 75%',
            explanationEn: 'Rust has smart type inference. You usually do not need to write the type yourself, but you can if you want to be clear.',
          },
          {
            code: `fn main() {
    // bool
    let is_alive = true;
    let is_boss = false;

    // char — ตัวอักษรตัวเดียว (รองรับ Unicode!)
    let grade = 'A';
    let emoji = '🦀';  // ปูนี่คือ mascot ของ Rust!
    let thai = 'ก';

    // String vs &str
    let greeting: &str = "สวัสดี";           // string slice (ยืม)
    let name: String = String::from("Rust");  // owned String
    let name2 = "World".to_string();          // อีกวิธีสร้าง String

    println!("{} {} {} {}", is_alive, grade, emoji, thai);
    println!("{} {}", greeting, name);
}`,
            explanation: 'char ใน Rust รองรับ Unicode เต็มรูปแบบ — ใช้ภาษาไทยหรือ emoji ได้เลย!',
            output: 'true A 🦀 ก\nสวัสดี Rust',
            explanationEn: 'char in Rust supports full Unicode. You can use Thai characters or emoji!',
          },
          {
            code: `fn main() {
    // Tuple — กลุ่มข้อมูลหลาย type
    let player: (&str, i32, f64) = ("Warrior", 50, 0.8);
    println!("Class: {}, Level: {}, Crit: {}", player.0, player.1, player.2);

    // Array — กลุ่มข้อมูล type เดียวกัน ขนาดคงที่
    let party: [&str; 3] = ["Warrior", "Mage", "Healer"];
    println!("Leader: {}", party[0]);
    println!("Party size: {}", party.len());

    // Array แบบซ้ำค่า
    let zeros = [0; 5];  // [0, 0, 0, 0, 0]
    println!("Zeros: {:?}", zeros);
}`,
            explanation: 'Tuple ผสม type ได้ / Array ต้อง type เดียวกัน ขนาดตายตัว (จะเรียน Vec ที่ยืดหดได้ทีหลัง)',
            explanationEn: 'Tuples can mix types. Arrays must be the same type with a fixed size. We will learn Vec (resizable) later.',
            output: 'Class: Warrior, Level: 50, Crit: 0.8\nLeader: Warrior\nParty size: 3\nZeros: [0, 0, 0, 0, 0]',
          },
          {
            code: `fn main() {
    // Type conversion (casting)
    let x: i32 = 42;
    let y: f64 = x as f64;       // i32 -> f64
    let z: u8 = 255;
    // let overflow: u8 = 256;    // ERROR! u8 ไม่เกิน 255

    // การบวก — ต้อง type เดียวกัน!
    let a: i32 = 10;
    let b: f64 = 3.14;
    // let c = a + b;  // ERROR! i32 + f64 ไม่ได้
    let c = a as f64 + b;  // OK! แปลง a เป็น f64 ก่อน

    println!("{} + {} = {}", a, b, c);
}`,
            explanation: 'Rust เข้มงวดมากเรื่อง type — จะบวก i32 กับ f64 ตรงๆ ไม่ได้ ต้อง cast ก่อน',
            output: '10 + 3.14 = 13.14',
            explanationEn: 'Rust is very strict about types. You cannot add i32 and f64 directly. You must cast first.',
          },
        ],
        keyPoints: [
          'i32 เป็น integer default, f64 เป็น float default',
          'u = unsigned (ไม่ติดลบ), i = signed (ติดลบได้)',
          'char ใช้ single quotes, String ใช้ double quotes',
          'Rust ไม่แปลง type ให้อัตโนมัติ ต้องใช้ as',
          'Tuple ผสม type ได้, Array ต้อง type เดียว + ขนาดคงที่',
        ],
        keyPointsEn: [
          'i32 is the default integer, f64 is the default float',
          'u = unsigned (no negatives), i = signed (can be negative)',
          'char uses single quotes, String uses double quotes',
          'Rust does not convert types automatically. You must use as',
          'Tuples can mix types, Arrays must be the same type with a fixed size',
        ],
        contentEn: `# Data Types in Rust

Rust is **statically typed**. Every variable must have a known type at compile time.
But most of the time, Rust can "guess" the type for you (type inference).

## Number Types

### Integer (whole numbers)
| Type | Size | Range |
|------|------|-------|
| i8 | 8-bit | -128 to 127 |
| i16 | 16-bit | -32,768 to 32,767 |
| i32 | 32-bit | About +/- 2 billion |
| i64 | 64-bit | Very large |
| u8 | 8-bit | 0 to 255 |
| u32 | 32-bit | 0 to about 4 billion |

- \`i\` = signed (can be negative), \`u\` = unsigned (no negatives)
- **i32 is the default** if you do not specify

### Float (decimals)
- f32 — 32-bit decimal
- **f64 — 64-bit decimal (default)**

## Others
- **bool** — true/false
- **char** — a single character (uses single quotes)
- **String** — text (owned)
- **&str** — text (borrowed)`,
        analogy: 'Type system ของ Rust เหมือนกล่องใส่ของ — กล่อง i32 ใส่ได้แค่เลขจำนวนเต็ม กล่อง String ใส่ได้แค่ข้อความ ถ้าจะย้ายของข้ามกล่อง ต้องแปลงให้ตรง type ก่อน',
        analogyEn: 'The type system in Rust is like labeled boxes. An i32 box can only hold whole numbers. A String box can only hold text. To move things between boxes, you must convert to the right type first.',
        funFact: 'Rust มี type inference ที่ดีมาก — บางทีไม่ต้องเขียน type เลยสักตัว compiler ก็เดาได้หมด!',
        funFactEn: 'Rust has great type inference. Sometimes you do not need to write any type at all. The compiler can guess everything!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q3-1',
          type: 'multiple-choice',
          question: 'ตัวแปรใน Rust เป็นอะไรโดย default?',
          options: ['mutable', 'immutable', 'constant', 'static'],
          questionEn: 'What are variables in Rust by default?',
          optionsEn: ['mutable', 'immutable', 'constant', 'static'],
          correctAnswer: 1,
          explanation: 'ตัวแปรใน Rust เป็น immutable (เปลี่ยนค่าไม่ได้) โดย default ต้องใส่ mut ถ้าจะเปลี่ยน',
          difficulty: 1,
          relatedModules: [3],
          timeEstimate: 8,
          explanationEn: 'Variables in Rust are immutable (cannot change) by default. You must add mut to change them.',
        },
        {
          id: 'q3-2',
          type: 'code-completion',
          question: 'แก้โค้ดให้ทำงานได้:\n\nlet ___ score = 0;\nscore = 100;',
          questionEn: 'Fix the code to make it work:\n\nlet ___ score = 0;\nscore = 100;',
          correctAnswer: 'mut',
          explanation: 'ต้องใส่ mut เพื่อให้ตัวแปร score เปลี่ยนค่าได้',
          difficulty: 1,
          relatedModules: [3],
          timeEstimate: 10,
          explanationEn: 'You must add mut so the variable score can change its value.',
        },
        {
          id: 'q3-3',
          type: 'multiple-choice',
          question: 'i32 กับ u32 ต่างกันยังไง?',
          options: [
            'ขนาดต่างกัน (i32 ใหญ่กว่า)',
            'i32 เก็บลบได้ u32 เก็บลบไม่ได้',
            'i32 เป็น integer u32 เป็น unsigned float',
            'ไม่ต่างกัน',
          ],
          questionEn: 'How are i32 and u32 different?',
          optionsEn: [
            'Different size (i32 is bigger)',
            'i32 can store negatives, u32 cannot',
            'i32 is integer, u32 is unsigned float',
            'No difference',
          ],
          correctAnswer: 1,
          explanation: 'i = signed (มีลบ) / u = unsigned (0 ขึ้นไปเท่านั้น) — ทั้งคู่ 32-bit เท่ากัน',
          difficulty: 1,
          relatedModules: [3],
          timeEstimate: 12,
          explanationEn: 'i = signed (can be negative). u = unsigned (0 and above only). Both are 32-bit.',
        },
        {
          id: 'q3-4',
          type: 'true-false',
          question: "char ใน Rust ใช้ double quotes เช่น let c = \"A\";",
          questionEn: 'char in Rust uses double quotes like let c = "A";',
          correctAnswer: 'false',
          explanation: "char ใช้ single quotes เช่น 'A' — double quotes สำหรับ string (&str)",
          difficulty: 1,
          relatedModules: [3],
          timeEstimate: 8,
          explanationEn: "char uses single quotes like 'A'. Double quotes are for strings (&str).",
        },
        {
          id: 'q3-5',
          type: 'multiple-choice',
          question: 'โค้ดนี้ผลลัพธ์คืออะไร?\n\nlet x = 5;\nlet x = x + 1;\nlet x = x * 2;\nprintln!("{}", x);',
          options: ['5', '6', '10', '12'],
          questionEn: 'What does this code output?\n\nlet x = 5;\nlet x = x + 1;\nlet x = x * 2;\nprintln!("{}", x);',
          optionsEn: ['5', '6', '10', '12'],
          correctAnswer: 3,
          explanation: 'Shadowing: x = 5 → x = 5+1 = 6 → x = 6*2 = 12',
          difficulty: 2,
          relatedModules: [3],
          hints: ['ลองคำนวณทีละบรรทัด — shadowing คือการสร้างตัวแปรใหม่ทุกครั้ง'],
          explanationEn: 'Shadowing: x = 5, then x = 5+1 = 6, then x = 6*2 = 12.',
          hintsEn: ['Calculate line by line. Shadowing creates a new variable each time.'],
          timeEstimate: 15,
        },
        {
          id: 'q3-6',
          type: 'true-false',
          question: 'Rust สามารถบวก i32 กับ f64 ได้ตรงๆ เช่น let x: i32 = 5; let y: f64 = 3.0; let z = x + y;',
          questionEn: 'Rust can add i32 and f64 directly like let x: i32 = 5; let y: f64 = 3.0; let z = x + y;',
          correctAnswer: 'false',
          explanation: 'Rust ไม่แปลง type ให้อัตโนมัติ — ต้องใช้ as เช่น x as f64 + y',
          difficulty: 2,
          relatedModules: [3],
          timeEstimate: 10,
          explanationEn: 'Rust does not convert types automatically. You must use as, like x as f64 + y.',
        },
        {
          id: 'q3-7',
          type: 'multiple-choice',
          question: 'จากโมดูล 1-3: println! มีเครื่องหมาย ! เพราะอะไร และทำไมมันถึงสำคัญกับ type system?',
          options: [
            'เป็น macro ที่รองรับ argument หลาย type ได้โดยไม่ต้อง generic',
            'เป็น function พิเศษที่ทำงานเร็วกว่า',
            'เป็นสัญลักษณ์บอกว่าจะ panic ถ้าผิด type',
            'ไม่มีความเกี่ยวข้องกับ type system',
          ],
          questionEn: 'From modules 1-3: Why does println! have an ! and why is it important for the type system?',
          optionsEn: [
            'It is a macro that accepts multiple types without generics',
            'It is a special function that runs faster',
            'It is a symbol meaning it will panic on wrong type',
            'It has nothing to do with the type system',
          ],
          correctAnswer: 0,
          explanation: 'println! เป็น macro ที่ตรวจ type ของ {} ตอน compile time — ทำให้ใส่ i32, f64, String ปนกันใน format string ได้',
          difficulty: 3,
          relatedModules: [1, 2, 3],
          hints: ['ลองคิดว่าถ้า println เป็น function ธรรมดา มันจะรับ argument กี่ตัวและ type อะไร?'],
          explanationEn: 'println! is a macro that checks the type of {} at compile time. This lets you mix i32, f64, and String in a format string.',
          hintsEn: ['Think about this: if println were a normal function, how many arguments and what types would it accept?'],
          timeEstimate: 20,
        },
        {
          id: 'q3-8',
          type: 'code-completion',
          question: 'สร้าง array ของ HP ปาร์ตี้ 4 คน ค่าเริ่มต้น 100 ทุกคน:\n\nlet party_hp: [i32; 4] = ___;',
          questionEn: 'Create an array of HP for 4 party members, all starting at 100:\n\nlet party_hp: [i32; 4] = ___;',
          correctAnswer: '[100; 4]',
          explanation: '[value; count] สร้าง array ที่มีค่า value ซ้ำจำนวน count ตัว',
          difficulty: 2,
          relatedModules: [3],
          hints: ['Rust มี syntax พิเศษสำหรับสร้าง array ซ้ำค่า: [ค่า; จำนวน]'],
          explanationEn: '[value; count] creates an array with value repeated count times.',
          hintsEn: ['Rust has a special syntax to create arrays with repeated values: [value; count]'],
          timeEstimate: 15,
        },
      ],
      passingScore: 70,
      timeLimit: 360,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 4: การรับ input + แสดงผล
  // ============================================================
  {
    id: 4,
    title: 'Input & Output',
    titleTh: 'การรับ input + แสดงผล',
    description: 'เรียนรู้วิธีรับข้อมูลจากผู้ใช้ แสดงผลสวยๆ และ format string',
    difficulty: 1,
    category: 'basic',
    prerequisites: [3],
    lessons: [
      {
        id: '4-1',
        title: 'รับ input จากผู้ใช้',
        content: `# stdin — รับข้อมูลจากคีย์บอร์ด

Rust ใช้ \`std::io\` สำหรับรับ input — ไม่ง่ายเท่า Python (input()) แต่ปลอดภัยกว่ามาก

## ขั้นตอน:
1. สร้าง String ว่างเก็บ input
2. เรียก \`stdin().read_line()\`
3. \`trim()\` ลบ \\n ท้ายบรรทัด
4. แปลง type ถ้าจำเป็น (เช่น String → i32)

เหมือนสั่งอาหาร: สร้างจาน (String) → รับออเดอร์ (read_line) → ลบเศษที่ไม่ต้องการ (trim) → เสิร์ฟในรูปแบบที่ต้องการ (parse)`,
        codeExamples: [
          {
            code: `use std::io;

fn main() {
    println!("ชื่อเล่นอะไร?");

    let mut name = String::new();
    io::stdin()
        .read_line(&mut name)
        .expect("อ่าน input ไม่ได้!");

    let name = name.trim(); // ลบ \\n ท้ายบรรทัด
    println!("สวัสดี {}! ยินดีต้อนรับสู่ Rust!", name);
}`,
            explanation: 'read_line ต้องการ &mut String — เพราะมันจะ "เขียน" ข้อมูลลงในตัวแปร name',
            explanationEn: 'read_line needs &mut String because it will "write" data into the name variable.',
            output: 'ชื่อเล่นอะไร?\n> BM\nสวัสดี BM! ยินดีต้อนรับสู่ Rust!',
          },
          {
            code: `use std::io;

fn main() {
    println!("ใส่พลังโจมตี:");

    let mut input = String::new();
    io::stdin().read_line(&mut input).expect("อ่านไม่ได้");

    // แปลง String เป็น i32
    let attack: i32 = input.trim().parse().expect("ใส่ตัวเลขนะ!");

    let damage = attack * 2;
    println!("โจมตี {} x2 = {} damage!", attack, damage);
}`,
            explanation: 'parse() แปลง String เป็น type อื่น — Rust จะดูจาก type annotation (: i32) ว่าต้องแปลงเป็นอะไร',
            explanationEn: 'parse() converts a String to another type. Rust looks at the type annotation (: i32) to know what to convert to.',
            output: 'ใส่พลังโจมตี:\n> 50\nโจมตี 50 x2 = 100 damage!',
          },
          {
            code: `use std::io;

fn main() {
    // Mini RPG character creator
    println!("=== สร้างตัวละคร ===");

    println!("ชื่อตัวละคร:");
    let mut char_name = String::new();
    io::stdin().read_line(&mut char_name).unwrap();
    let char_name = char_name.trim();

    println!("Level (1-99):");
    let mut level_input = String::new();
    io::stdin().read_line(&mut level_input).unwrap();
    let level: u32 = level_input.trim().parse().unwrap_or(1);

    let hp = level * 100 + 50;

    println!("\\n=== {} ===", char_name);
    println!("Level: {}", level);
    println!("HP:    {}", hp);
    println!("==================");
}`,
            explanation: 'unwrap_or(1) หมายถึง "ถ้าแปลงไม่ได้ ใช้ค่า 1 แทน" — ปลอดภัยกว่า unwrap() เฉยๆ',
            explanationEn: 'unwrap_or(1) means "if conversion fails, use 1 instead." Safer than just unwrap().',
            output: '=== สร้างตัวละคร ===\nชื่อตัวละคร:\n> Ferris\nLevel (1-99):\n> 42\n\n=== Ferris ===\nLevel: 42\nHP:    4250\n==================',
          },
        ],
        keyPoints: [
          'ใช้ std::io::stdin().read_line() รับ input',
          'input เป็น String เสมอ — ต้อง parse() ถ้าจะเป็นตัวเลข',
          'trim() ลบ whitespace/newline ท้ายบรรทัด',
          'unwrap_or(default) ปลอดภัยกว่า unwrap()',
        ],
        keyPointsEn: [
          'Use std::io::stdin().read_line() to get input',
          'Input is always a String. You must parse() to get a number',
          'trim() removes whitespace and newline at the end',
          'unwrap_or(default) is safer than unwrap()',
        ],
        contentEn: `# stdin — Getting input from the keyboard

Rust uses \`std::io\` for input. It is not as easy as Python (input()) but much safer.

## Steps:
1. Create an empty String to store input
2. Call \`stdin().read_line()\`
3. \`trim()\` to remove the newline at the end
4. Convert the type if needed (like String to i32)

It is like ordering food: create a plate (String) -> take the order (read_line) -> remove what you do not need (trim) -> serve in the format you want (parse).`,
        analogy: 'read_line เหมือนรับออเดอร์ลูกค้า — ได้มาเป็นกระดาษ (String) ต้องอ่านแปลเป็นสิ่งที่ต้องการ (parse)',
        analogyEn: 'read_line is like taking a customer order. You get it on paper (String) and must read and convert it into what you need (parse).',
        funFact: 'Rust บังคับให้จัดการ error ทุกครั้ง — แม้แต่ read_line ก็ return Result เพราะอาจเกิด error ได้ (เช่นคอมหน่วยความจำเต็ม)',
        funFactEn: 'Rust forces you to handle errors every time. Even read_line returns a Result because errors can happen (like running out of memory).',
      },
      {
        id: '4-2',
        title: 'Formatting output แบบมือโปร',
        content: `# println! และ format! — เครื่องมือแสดงผล

Rust มี formatting ที่ทรงพลังมาก — ใช้ \`{}\` เป็นหลัก แต่ใส่ format specifier ได้

## Format specifiers ที่ใช้บ่อย:
- \`{}\` — แสดงผลปกติ (Display)
- \`{:?}\` — debug mode (ดูโครงสร้าง)
- \`{:#?}\` — debug แบบสวย (pretty print)
- \`{:.2}\` — ทศนิยม 2 ตำแหน่ง
- \`{:>10}\` — ชิดขวา ความกว้าง 10
- \`{:<10}\` — ชิดซ้าย ความกว้าง 10
- \`{:^10}\` — กึ่งกลาง ความกว้าง 10
- \`{:0>5}\` — เติม 0 ข้างหน้าให้ครบ 5 หลัก`,
        codeExamples: [
          {
            code: `fn main() {
    let name = "Ferris";
    let hp = 1234;
    let crit = 0.567;

    // Format ตัวเลข
    println!("HP: {}", hp);           // HP: 1234
    println!("HP: {:>10}", hp);       // HP:       1234
    println!("HP: {:0>8}", hp);       // HP: 00001234
    println!("Crit: {:.1}%", crit * 100.0);  // Crit: 56.7%

    // Named parameters
    println!("{name} has {hp} HP and {crit:.0}% crit",
        name = name, hp = hp, crit = crit * 100.0);
}`,
            explanation: 'format specifier อยู่หลัง : ใน {} — ควบคุม alignment, width, precision ได้หมด',
            explanationEn: 'Format specifiers go after : inside {}. You can control alignment, width, and precision.',
            output: 'HP: 1234\nHP:       1234\nHP: 00001234\nCrit: 56.7%\nFerris has 1234 HP and 57% crit',
          },
          {
            code: `fn main() {
    // สร้าง scoreboard สวยๆ
    println!("{:=^40}", " SCOREBOARD ");
    println!("{:<15} {:>10} {:>10}", "Player", "Score", "Level");
    println!("{:-^40}", "");
    println!("{:<15} {:>10} {:>10}", "xXDarkLordXx", 99_999, 99);
    println!("{:<15} {:>10} {:>10}", "CuteCat42", 85_420, 87);
    println!("{:<15} {:>10} {:>10}", "RustNewbie", 1_234, 5);
    println!("{:=^40}", "");
}`,
            explanation: 'ใช้ {:=^40} เพื่อเติม = ทั้งสองข้างให้ครบ 40 ตัวอักษร สร้างกรอบสวยๆ',
            explanationEn: 'Use {:=^40} to fill both sides with = to make 40 characters total. Creates a nice border.',
            output: '============== SCOREBOARD ==============\nPlayer               Score      Level\n----------------------------------------\nxXDarkLordXx         99999         99\nCuteCat42            85420         87\nRustNewbie            1234          5\n========================================',
          },
          {
            code: `fn main() {
    // Debug format สำหรับดู data structure
    let party = ["Warrior", "Mage", "Healer"];
    let stats = (100, 50, 0.75);

    println!("Party: {:?}", party);
    println!("Stats: {:?}", stats);

    // Pretty debug
    println!("Party (pretty):\\n{:#?}", party);

    // eprintln! — แสดงผลไป stderr (ใช้ debug)
    eprintln!("[DEBUG] Game loaded!");
}`,
            explanation: '{:?} คือ Debug format — ดูโครงสร้างข้อมูลแบบละเอียด เหมือน console.log ใน JS',
            explanationEn: '{:?} is the Debug format. It shows data structure details, like console.log in JS.',
            output: 'Party: ["Warrior", "Mage", "Healer"]\nStats: (100, 50, 0.75)\nParty (pretty):\n[\n    "Warrior",\n    "Mage",\n    "Healer",\n]\n[DEBUG] Game loaded!',
          },
        ],
        keyPoints: [
          'println! ใช้ {} สำหรับ Display, {:?} สำหรับ Debug',
          'format specifier: {:.2} ทศนิยม, {:>10} ชิดขวา, {:0>5} เติม 0',
          'eprintln! แสดงผลไป stderr (ใช้สำหรับ debug)',
          'Named parameters ทำให้ format string อ่านง่ายขึ้น',
        ],
        keyPointsEn: [
          'println! uses {} for Display, {:?} for Debug',
          'Format specifiers: {:.2} decimals, {:>10} right-align, {:0>5} pad with zeros',
          'eprintln! outputs to stderr (used for debugging)',
          'Named parameters make format strings easier to read',
        ],
        contentEn: `# println! and format! — Output tools

Rust has powerful formatting using \`{}\` as the main placeholder with format specifiers.

## Common format specifiers:
- \`{}\` — normal output (Display)
- \`{:?}\` — debug mode (see structure)
- \`{:#?}\` — pretty debug (formatted nicely)
- \`{:.2}\` — 2 decimal places
- \`{:>10}\` — right-align, width 10
- \`{:<10}\` — left-align, width 10
- \`{:^10}\` — center, width 10
- \`{:0>5}\` — pad with zeros to 5 digits`,
        analogy: 'println! เหมือน Instagram filter — ข้อมูลเดียวกัน แต่ใส่ format ต่างกัน ออกมาหน้าตาต่างกัน',
        analogyEn: 'println! is like an Instagram filter. Same data, different format, different look.',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q4-1',
          type: 'code-completion',
          question: 'เติมโค้ดให้รับ input จากผู้ใช้:\n\nuse std::io;\nlet mut name = String::new();\nio::stdin().___(&mut name).expect("error");',
          questionEn: 'Fill in the code to get input from the user:\n\nuse std::io;\nlet mut name = String::new();\nio::stdin().___(&mut name).expect("error");',
          correctAnswer: 'read_line',
          explanation: 'read_line อ่านข้อมูลจาก stdin ทีละบรรทัด',
          difficulty: 1,
          relatedModules: [4],
          timeEstimate: 10,
          explanationEn: 'read_line reads data from stdin one line at a time.',
        },
        {
          id: 'q4-2',
          type: 'multiple-choice',
          question: 'ทำไมต้อง trim() หลัง read_line?',
          options: [
            'เพราะ read_line ใส่ space ข้างหน้า',
            'เพราะ read_line ใส่ \\n (newline) ท้ายบรรทัด',
            'เพราะ Rust บังคับให้ trim ก่อน parse',
            'ไม่จำเป็นต้อง trim',
          ],
          questionEn: 'Why do you need trim() after read_line?',
          optionsEn: [
            'Because read_line adds spaces at the front',
            'Because read_line adds \\n (newline) at the end',
            'Because Rust requires trim before parse',
            'trim is not necessary',
          ],
          correctAnswer: 1,
          explanation: 'เมื่อผู้ใช้กด Enter ตัว \\n จะติดมากับ input ด้วย — trim() ลบออก',
          difficulty: 1,
          relatedModules: [4],
          timeEstimate: 10,
          explanationEn: 'When the user presses Enter, \\n comes with the input. trim() removes it.',
        },
        {
          id: 'q4-3',
          type: 'code-completion',
          question: 'แปลง String เป็น i32:\n\nlet num: i32 = input.trim().___().expect("ไม่ใช่ตัวเลข");',
          questionEn: 'Convert String to i32:\n\nlet num: i32 = input.trim().___().expect("not a number");',
          correctAnswer: 'parse',
          explanation: 'parse() แปลง String เป็น type ที่ระบุ — Rust ดูจาก type annotation ว่าต้องแปลงเป็นอะไร',
          difficulty: 1,
          relatedModules: [4, 3],
          timeEstimate: 10,
          explanationEn: 'parse() converts String to the specified type. Rust looks at the type annotation to know what to convert to.',
        },
        {
          id: 'q4-4',
          type: 'multiple-choice',
          question: 'format specifier ไหนแสดงทศนิยม 2 ตำแหน่ง?',
          options: ['{:2}', '{:.2}', '{:#2}', '{:02}'],
          questionEn: 'Which format specifier shows 2 decimal places?',
          optionsEn: ['{:2}', '{:.2}', '{:#2}', '{:02}'],
          correctAnswer: 1,
          explanation: '{:.2} = ทศนิยม 2 ตำแหน่ง / {:2} = ความกว้างอย่างน้อย 2 ตัวอักษร',
          difficulty: 2,
          relatedModules: [4],
          timeEstimate: 12,
          explanationEn: '{:.2} = 2 decimal places. {:2} = minimum width of 2 characters.',
        },
        {
          id: 'q4-5',
          type: 'true-false',
          question: 'read_line() อ่านข้อมูลเข้ามาเป็น type i32 เสมอ',
          questionEn: 'read_line() always reads data as type i32',
          correctAnswer: 'false',
          explanation: 'read_line() อ่านเข้ามาเป็น String เสมอ — ถ้าจะเป็นตัวเลขต้อง parse() เอง',
          difficulty: 1,
          relatedModules: [4, 3],
          timeEstimate: 8,
          explanationEn: 'read_line() always reads as String. You must parse() yourself to get a number.',
        },
        {
          id: 'q4-6',
          type: 'multiple-choice',
          question: 'unwrap_or(0) ต่างจาก unwrap() ยังไง?',
          options: [
            'ไม่ต่างกัน',
            'unwrap_or(0) ใช้ค่า 0 แทนถ้า error / unwrap() จะ panic',
            'unwrap_or(0) เร็วกว่า',
            'unwrap() ใช้ค่า 0 แทนถ้า error',
          ],
          questionEn: 'How is unwrap_or(0) different from unwrap()?',
          optionsEn: [
            'No difference',
            'unwrap_or(0) uses 0 on error / unwrap() will panic',
            'unwrap_or(0) is faster',
            'unwrap() uses 0 on error',
          ],
          correctAnswer: 1,
          explanation: 'unwrap() จะทำให้โปรแกรม crash ถ้า error / unwrap_or(default) จะใช้ค่า default แทน — ปลอดภัยกว่า',
          difficulty: 2,
          relatedModules: [4],
          hints: ['คิดว่า unwrap เหมือนแกะของขวัญ — ถ้าไม่มีของข้างในล่ะ?'],
          explanationEn: 'unwrap() will crash the program on error. unwrap_or(default) uses the default value instead. Safer.',
          hintsEn: ['Think of unwrap as opening a gift. What if there is nothing inside?'],
          timeEstimate: 15,
        },
      ],
      passingScore: 70,
      timeLimit: 300,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 5: เงื่อนไข if/else
  // ============================================================
  {
    id: 5,
    title: 'Conditions: if/else & match',
    titleTh: 'เงื่อนไข if/else + match เบื้องต้น',
    description: 'เรียนรู้การตัดสินใจในโปรแกรม — if/else, else if, และ match สำหรับเลือกทำอะไร',
    difficulty: 1,
    category: 'basic',
    prerequisites: [4],
    lessons: [
      {
        id: '5-1',
        title: 'if, else if, else',
        content: `# เงื่อนไขใน Rust

## if/else — คล้ายภาษาอื่นเลย

ใน Rust เงื่อนไข **ไม่ต้องใส่วงเล็บ** (ไม่เหมือน C/Java/JS) แต่ต้องมี \`{ }\` เสมอ

## สิ่งที่ต่างจากภาษาอื่น:
1. ไม่มีวงเล็บรอบเงื่อนไข (optional)
2. เงื่อนไขต้องเป็น \`bool\` เท่านั้น — Rust ไม่ truthy/falsy เหมือน JS
3. if เป็น **expression** — มีค่า return ได้!

เหมือนเลือกทางในเกม RPG — ทุกทางเลือกมีผลลัพธ์ชัดเจน`,
        codeExamples: [
          {
            code: `fn main() {
    let hp = 30;

    // ไม่ต้องวงเล็บรอบเงื่อนไข
    if hp > 70 {
        println!("สถานะ: สุขภาพดี");
    } else if hp > 30 {
        println!("สถานะ: บาดเจ็บ");
    } else if hp > 0 {
        println!("สถานะ: ใกล้ตาย!");
    } else {
        println!("สถานะ: ตายแล้ว...");
    }
}`,
            explanation: 'if ใน Rust ไม่ต้องมีวงเล็บรอบเงื่อนไข (แต่ใส่ได้) — สะอาดกว่า C/Java',
            output: 'สถานะ: ใกล้ตาย!',
            explanationEn: 'if in Rust does not need parentheses around the condition (but you can add them). Cleaner than C/Java.',
          },
          {
            code: `fn main() {
    let level = 25;
    let has_key = true;

    // if เป็น expression — ใช้ assign ค่าได้!
    let rank = if level >= 50 {
        "Master"
    } else if level >= 20 {
        "Veteran"
    } else {
        "Rookie"
    };  // สังเกต ; ตรงนี้ เพราะเป็น let statement

    // combine conditions
    let can_enter_dungeon = level >= 20 && has_key;

    if can_enter_dungeon {
        println!("{} (Lv.{}) เข้า dungeon ได้!", rank, level);
    } else {
        println!("ยังเข้า dungeon ไม่ได้!");
    }
}`,
            explanation: 'if เป็น expression ใน Rust — assign ค่าจาก if ให้ตัวแปรได้เลย (เหมือน ternary ?: ในภาษาอื่น)',
            output: 'Veteran (Lv.25) เข้า dungeon ได้!',
            explanationEn: 'if is an expression in Rust. You can assign a value from if to a variable (like ternary ?: in other languages).',
          },
          {
            code: `fn main() {
    // Rust ไม่มี truthy/falsy!
    let count = 5;

    // JavaScript:  if (count) { ... }     // OK ใน JS
    // Rust:        if count { ... }        // ERROR!
    // Rust:        if count > 0 { ... }    // ต้องเป็น bool!

    if count > 0 {
        println!("มีของอยู่ {} ชิ้น", count);
    }

    // ternary-style ด้วย if expression
    let status = if count > 0 { "ไม่ว่าง" } else { "ว่าง" };
    println!("สถานะกระเป๋า: {}", status);
}`,
            explanation: 'Rust เข้มงวดกว่า JS มาก — เงื่อนไขต้องเป็น bool เท่านั้น 5 ไม่ใช่ true!',
            explanationEn: 'Rust is much stricter than JS. Conditions must be bool only. 5 is not true!',
            output: 'มีของอยู่ 5 ชิ้น\nสถานะกระเป๋า: ไม่ว่าง',
          },
        ],
        keyPoints: [
          'if ใน Rust ไม่ต้องวงเล็บ แต่ต้องมี { }',
          'เงื่อนไขต้องเป็น bool เท่านั้น (ไม่มี truthy/falsy)',
          'if เป็น expression — ใช้ assign ค่าได้',
          'operators: && (and), || (or), ! (not), == != > < >= <=',
        ],
        keyPointsEn: [
          'if in Rust does not need parentheses but must have { }',
          'Conditions must be bool only (no truthy/falsy)',
          'if is an expression. You can assign values with it',
          'Operators: && (and), || (or), ! (not), == != > < >= <=',
        ],
        contentEn: `# Conditions in Rust

## if/else — Similar to other languages

In Rust, conditions **do not need parentheses** (unlike C/Java/JS) but must have \`{ }\` always.

## What is different from other languages:
1. No parentheses around conditions (optional)
2. Conditions must be \`bool\` only. Rust has no truthy/falsy like JS
3. if is an **expression**. It can return a value!

It is like choosing a path in an RPG game. Every choice has a clear result.`,
        analogy: 'if/else เหมือน NPC ในเกมที่ให้เลือกตัวเลือก — แต่ใน Rust ทุกตัวเลือกต้องชัดเจน ไม่มี "บางที" แบบ truthy/falsy',
        analogyEn: 'if/else is like an NPC in a game giving you choices. But in Rust, every choice must be clear. No "maybe" like truthy/falsy.',
        funFact: 'Rust ไม่มี ternary operator (? :) เหมือนภาษาอื่น เพราะ if เป็น expression อยู่แล้ว — ทำหน้าที่เดียวกันได้เลย!',
        funFactEn: 'Rust does not have a ternary operator (? :) like other languages. Because if is already an expression, it does the same thing!',
      },
      {
        id: '5-2',
        title: 'match — Pattern Matching เบื้องต้น',
        content: `# match — switch บนสเตียรอยด์

\`match\` ใน Rust เหมือน switch ในภาษาอื่น แต่ทรงพลังกว่ามาก!

## กฎสำคัญ:
1. **ต้องครอบคลุมทุกกรณี** (exhaustive) — ไม่งั้น compile ไม่ผ่าน
2. ใช้ \`_\` เป็น "catch-all" (เหมือน default ใน switch)
3. match เป็น expression — มีค่า return ได้
4. ไม่ต้อง break เหมือน switch (ไม่มี fall-through)`,
        codeExamples: [
          {
            code: `fn main() {
    let weapon = "sword";

    let damage = match weapon {
        "sword"  => 50,
        "bow"    => 35,
        "staff"  => 20,
        "hammer" => 65,
        _        => 10,  // อาวุธอื่นๆ = 10
    };

    println!("{}: {} damage", weapon, damage);
}`,
            explanation: 'match เปรียบเทียบค่า weapon กับแต่ละ pattern — ตรงอันไหนก็ใช้ค่านั้น / _ คือ catch-all',
            output: 'sword: 50 damage',
            explanationEn: 'match compares the weapon value against each pattern. Whichever matches, that value is used. _ is the catch-all.',
          },
          {
            code: `fn main() {
    let score = 85;

    // match กับ range
    let grade = match score {
        90..=100 => "A",
        80..=89  => "B",
        70..=79  => "C",
        60..=69  => "D",
        0..=59   => "F",
        _        => "Invalid",
    };

    println!("คะแนน {} = เกรด {}", score, grade);

    // match กับหลายค่า
    let day = 6;
    let day_type = match day {
        1..=5 => "วันเรียน",
        6 | 7 => "วันหยุด",
        _     => "???",
    };
    println!("วันที่ {} = {}", day, day_type);
}`,
            explanation: '..= คือ inclusive range / | คือ "หรือ" — match ใช้กับ range และหลายค่าได้',
            explanationEn: '..= is an inclusive range. | means "or". match works with ranges and multiple values.',
            output: 'คะแนน 85 = เกรด B\nวันที่ 6 = วันหยุด',
          },
          {
            code: `fn main() {
    let level = 15;
    let is_premium = true;

    // match กับ tuple
    let access = match (level, is_premium) {
        (50.., true)  => "VIP Dungeon + Bonus",
        (50.., false) => "VIP Dungeon",
        (20.., true)  => "Pro Dungeon + Bonus",
        (20.., _)     => "Pro Dungeon",
        (10.., _)     => "Normal Dungeon",
        _             => "ยังเข้า dungeon ไม่ได้",
    };

    println!("Level {} | Premium: {} => {}", level, is_premium, access);
}`,
            explanation: 'match กับ tuple ช่วยตรวจหลายเงื่อนไขพร้อมกัน — สะอาดกว่า if/else ซ้อนกัน',
            explanationEn: 'match with tuples checks multiple conditions at once. Cleaner than nested if/else.',
            output: 'Level 15 | Premium: true => Pro Dungeon + Bonus',
          },
        ],
        keyPoints: [
          'match ต้อง exhaustive (ครอบคลุมทุกกรณี)',
          'ใช้ _ เป็น catch-all (เหมือน default)',
          'match เป็น expression — assign ค่าได้',
          'ใช้ ..= สำหรับ range, | สำหรับ "หรือ"',
        ],
        keyPointsEn: [
          'match must be exhaustive (cover every case)',
          'Use _ as catch-all (like default)',
          'match is an expression. You can assign values',
          'Use ..= for ranges, | for "or"',
        ],
        contentEn: `# match — switch on steroids

\`match\` in Rust is like switch in other languages, but much more powerful!

## Important rules:
1. **Must cover every case** (exhaustive). Otherwise it will not compile
2. Use \`_\` as a "catch-all" (like default in switch)
3. match is an expression. It can return a value
4. No need for break like switch (no fall-through)`,
        analogy: 'match เหมือนเครื่องคัดแยกอัตโนมัติที่ไปรษณีย์ — จดหมายเข้ามา ดู pattern แล้วส่งไปถังที่ถูกต้อง ต้องมีถังรับทุกกรณี ไม่งั้นจดหมายหล่นพื้น!',
        analogyEn: 'match is like an automatic mail sorter at the post office. Mail comes in, it checks the pattern, sends it to the right bin. There must be a bin for every case or mail falls on the floor!',
        funFact: 'Pattern matching ใน Rust ได้แรงบันดาลใจจากภาษา functional อย่าง ML และ Haskell — มันทรงพลังมากจนหลายภาษาเริ่มก็อปไปใช้!',
        funFactEn: 'Pattern matching in Rust was inspired by functional languages like ML and Haskell. It is so powerful that many languages have started copying it!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q5-1',
          type: 'true-false',
          question: 'ใน Rust เงื่อนไข if สามารถใช้ตัวเลขได้ เช่น if 1 { ... }',
          questionEn: 'In Rust, if conditions can use numbers like if 1 { ... }',
          correctAnswer: 'false',
          explanation: 'Rust ไม่มี truthy/falsy — เงื่อนไขต้องเป็น bool เท่านั้น ต้องเขียน if 1 > 0 { ... }',
          difficulty: 1,
          relatedModules: [5, 3],
          timeEstimate: 8,
          explanationEn: 'Rust has no truthy/falsy. Conditions must be bool only. Write if 1 > 0 { ... }.',
        },
        {
          id: 'q5-2',
          type: 'code-completion',
          question: 'ใช้ if expression assign ค่า:\n\nlet status = ___ hp > 0 { "alive" } else { "dead" };',
          questionEn: 'Use if expression to assign a value:\n\nlet status = ___ hp > 0 { "alive" } else { "dead" };',
          correctAnswer: 'if',
          explanation: 'if เป็น expression ใน Rust — ใช้ assign ค่าให้ตัวแปรได้เลย',
          difficulty: 1,
          relatedModules: [5],
          timeEstimate: 8,
          explanationEn: 'if is an expression in Rust. You can assign a value to a variable with it.',
        },
        {
          id: 'q5-3',
          type: 'multiple-choice',
          question: 'match ต่างจาก switch ในภาษาอื่นยังไง?',
          options: [
            'match ช้ากว่า switch',
            'match ต้องครอบคลุมทุกกรณี (exhaustive)',
            'match ใช้ได้เฉพาะกับ integer',
            'match ต้อง break ทุก case',
          ],
          questionEn: 'How is match different from switch in other languages?',
          optionsEn: [
            'match is slower than switch',
            'match must cover every case (exhaustive)',
            'match only works with integers',
            'match needs break for every case',
          ],
          correctAnswer: 1,
          explanation: 'match ต้อง exhaustive — ครอบคลุมทุกกรณีที่เป็นไปได้ ถ้าไม่ครบ compile ไม่ผ่าน',
          difficulty: 2,
          relatedModules: [5],
          timeEstimate: 12,
          explanationEn: 'match must be exhaustive. It must cover every possible case. If not complete, it will not compile.',
        },
        {
          id: 'q5-4',
          type: 'multiple-choice',
          question: 'โค้ดนี้ผลลัพธ์คืออะไร?\n\nlet x = 5;\nlet y = match x {\n    1 => 10,\n    5 => 50,\n    _ => 0,\n};\nprintln!("{}", y);',
          options: ['10', '50', '0', 'Error'],
          questionEn: 'What does this code output?\n\nlet x = 5;\nlet y = match x {\n    1 => 10,\n    5 => 50,\n    _ => 0,\n};\nprintln!("{}", y);',
          optionsEn: ['10', '50', '0', 'Error'],
          correctAnswer: 1,
          explanation: 'x = 5 ตรงกับ pattern 5 => 50 ดังนั้น y = 50',
          difficulty: 1,
          relatedModules: [5],
          timeEstimate: 10,
          explanationEn: 'x = 5 matches the pattern 5 => 50 so y = 50.',
        },
        {
          id: 'q5-5',
          type: 'code-completion',
          question: 'ใช้ match กับ range:\n\nlet grade = match score {\n    90___100 => "A",\n    _ => "Other",\n};',
          questionEn: 'Use match with a range:\n\nlet grade = match score {\n    90___100 => "A",\n    _ => "Other",\n};',
          correctAnswer: '..=',
          explanation: '..= คือ inclusive range ใน match: 90..=100 หมายถึง 90 ถึง 100 (รวม 100)',
          difficulty: 2,
          relatedModules: [5],
          hints: ['Rust ใช้ ..= สำหรับ inclusive range (รวมค่าขอบบน)'],
          explanationEn: '..= is an inclusive range in match: 90..=100 means 90 to 100 (including 100).',
          hintsEn: ['Rust uses ..= for inclusive ranges (includes the upper bound)'],
          timeEstimate: 12,
        },
        {
          id: 'q5-6',
          type: 'true-false',
          question: 'if expression ใน Rust ต้องมี else เสมอเมื่อใช้ assign ค่าให้ตัวแปร',
          questionEn: 'if expression in Rust must always have else when assigning to a variable',
          correctAnswer: 'true',
          explanation: 'ถ้าใช้ if เป็น expression (let x = if ...) ต้องมี else เสมอ เพราะต้องมีค่า return ทุกกรณี',
          difficulty: 2,
          relatedModules: [5, 3],
          hints: ['คิดว่าถ้าไม่มี else แล้ว false case จะ return อะไร?'],
          explanationEn: 'When using if as an expression (let x = if ...) you must always have else because every case needs a return value.',
          hintsEn: ['Think about it: if there is no else, what would the false case return?'],
          timeEstimate: 12,
        },
        {
          id: 'q5-7',
          type: 'multiple-choice',
          question: '(สะสม) จากโมดูล 2-5: โค้ดนี้มีปัญหาอะไร?\n\nlet mut input = String::new();\nstdin().read_line(&mut input);\nlet score = input.parse::<i32>();\nif score > 90 { println!("A"); }',
          options: [
            'ไม่ได้ use std::io',
            'ไม่ได้ trim() ก่อน parse และไม่ได้ handle Result จาก parse',
            'ไม่ได้ใส่ ; หลัง println',
            'ต้องใช้ match แทน if',
          ],
          questionEn: '(Cumulative) From modules 2-5: What is wrong with this code?\n\nlet mut input = String::new();\nstdin().read_line(&mut input);\nlet score = input.parse::<i32>();\nif score > 90 { println!("A"); }',
          optionsEn: [
            'Did not use std::io',
            'Did not trim() before parse and did not handle Result from parse',
            'Did not add ; after println',
            'Must use match instead of if',
          ],
          correctAnswer: 1,
          explanation: 'parse() ต้อง trim() ก่อน (ลบ \\n) และ parse() return Result ต้อง unwrap/handle ก่อนเทียบกับ 90',
          difficulty: 3,
          relatedModules: [2, 3, 4, 5],
          hints: ['read_line มี \\n ติดมา แล้ว parse() return อะไร?'],
          explanationEn: 'parse() needs trim() first (to remove \\n) and parse() returns Result which must be unwrapped/handled before comparing with 90.',
          hintsEn: ['read_line has \\n attached. And what does parse() return?'],
          timeEstimate: 25,
        },
      ],
      passingScore: 70,
      timeLimit: 360,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 6: วนซ้ำ loop, while, for
  // ============================================================
  {
    id: 6,
    title: 'Loops: loop, while, for',
    titleTh: 'วนซ้ำ loop, while, for',
    description: 'เรียนรู้การวนซ้ำทั้ง 3 แบบ — loop (วนไม่จบ), while (วนจนเงื่อนไขเป็น false), for (วนตามจำนวน)',
    difficulty: 1,
    category: 'basic',
    prerequisites: [5],
    lessons: [
      {
        id: '6-1',
        title: 'loop, while, for',
        content: `# Loops ใน Rust

Rust มี loop 3 แบบ:

## 1. loop — วนไม่จบ (ต้อง break เอง)
เหมือนเกมที่วน game loop ไปเรื่อยๆ จนกด exit

## 2. while — วนจนเงื่อนไขเป็น false
เหมือนกินบุฟเฟ่ต์ — กินจนอิ่ม (เงื่อนไข = ยังไม่อิ่ม)

## 3. for — วนตามจำนวน/collection
เหมือนแจก handout ให้ทุกคนในห้อง — วนทุกคนจนหมด

## break กับ continue
- \`break\` — ออกจาก loop ทันที
- \`continue\` — ข้ามรอบนี้ ไปรอบถัดไป`,
        codeExamples: [
          {
            code: `fn main() {
    // loop — วนไม่จบ ต้อง break
    let mut hp = 100;

    loop {
        hp -= 15;  // โดนโจมตี
        println!("HP: {}", hp);

        if hp <= 0 {
            println!("Game Over!");
            break;
        }
    }

    // loop เป็น expression ได้! (return ค่าจาก break)
    let mut counter = 0;
    let result = loop {
        counter += 1;
        if counter == 10 {
            break counter * 2;  // return 20
        }
    };
    println!("Result: {}", result);
}`,
            explanation: 'loop วนไปเรื่อยๆ จนกว่าจะ break — break สามารถ return ค่าได้ด้วย!',
            explanationEn: 'loop keeps going until you break. break can even return a value!',
            output: 'HP: 85\nHP: 70\nHP: 55\nHP: 40\nHP: 25\nHP: 10\nHP: -5\nGame Over!\nResult: 20',
          },
          {
            code: `fn main() {
    // while — วนจนเงื่อนไขเป็น false
    let mut stamina = 50;

    while stamina > 0 {
        println!("วิ่ง! Stamina: {}", stamina);
        stamina -= 12;
    }
    println!("หมดแรง!");

    // for กับ range
    println!("\\n=== Countdown ===");
    for i in (1..=5).rev() {
        println!("{}...", i);
    }
    println!("GO!");

    // for กับ array
    let items = ["Sword", "Shield", "Potion"];
    for item in items {
        println!("ได้รับ: {}", item);
    }
}`,
            explanation: 'while วนจนเงื่อนไข false / for .. in วนแต่ละสมาชิก / 1..=5 คือ range 1 ถึง 5 / .rev() กลับลำดับ',
            explanationEn: 'while loops until the condition is false. for .. in iterates each item. 1..=5 is range 1 to 5. .rev() reverses the order.',
            output: 'วิ่ง! Stamina: 50\nวิ่ง! Stamina: 38\nวิ่ง! Stamina: 26\nวิ่ง! Stamina: 14\nวิ่ง! Stamina: 2\nหมดแรง!\n\n=== Countdown ===\n5...\n4...\n3...\n2...\n1...\nGO!\nได้รับ: Sword\nได้รับ: Shield\nได้รับ: Potion',
          },
          {
            code: `fn main() {
    // break กับ continue
    for i in 1..=20 {
        if i % 7 == 0 {
            println!("{} — เลขนำโชค! หยุด!", i);
            break;
        }
        if i % 2 == 0 {
            continue;  // ข้ามเลขคู่
        }
        println!("{}", i);
    }

    // Nested loops กับ label
    'outer: for x in 0..5 {
        for y in 0..5 {
            if x + y > 4 {
                println!("Break at ({}, {})", x, y);
                break 'outer;  // break ออกจาก loop นอก!
            }
        }
    }
}`,
            explanation: "break ออกจาก loop / continue ข้ามไปรอบถัดไป / 'outer: label ใช้ break loop ข้างนอกจาก loop ข้างใน",
            explanationEn: "break exits the loop. continue skips to the next round. 'outer: label lets you break an outer loop from an inner loop.",
            output: '1\n3\n5\n7 — เลขนำโชค! หยุด!\nBreak at (0, 5)',
          },
          {
            code: `fn main() {
    // enumerate — ได้ index ด้วย
    let playlist = ["ลูกอม", "ก่อนฤดูฝน", "แสนรัก"];

    for (i, song) in playlist.iter().enumerate() {
        println!("{}. {}", i + 1, song);
    }

    // Range ต่างๆ
    // 0..5    = 0, 1, 2, 3, 4       (exclusive end)
    // 0..=5   = 0, 1, 2, 3, 4, 5    (inclusive end)
    // (0..5).step_by(2) = 0, 2, 4   (ข้ามทีละ 2)
    for n in (0..10).step_by(3) {
        print!("{} ", n);
    }
    println!();
}`,
            explanation: 'enumerate() ให้ (index, value) / step_by(n) ข้ามทีละ n — ใช้ iter() กับ array ก่อน enumerate',
            explanationEn: 'enumerate() gives (index, value). step_by(n) skips by n. Use iter() on arrays before enumerate.',
            output: '1. ลูกอม\n2. ก่อนฤดูฝน\n3. แสนรัก\n0 3 6 9',
          },
        ],
        keyPoints: [
          'loop = วนไม่จบ / while = วนจนเงื่อนไข false / for = วนตาม collection',
          'loop break สามารถ return ค่าได้',
          'for i in 0..5 (exclusive) vs 0..=5 (inclusive)',
          "break 'label ใช้ออกจาก nested loop",
          'enumerate() ได้ทั้ง index และ value',
        ],
        keyPointsEn: [
          'loop = infinite / while = loop until condition is false / for = loop over a collection',
          'loop break can return a value',
          'for i in 0..5 (exclusive) vs 0..=5 (inclusive)',
          "break 'label exits a nested loop",
          'enumerate() gives both index and value',
        ],
        contentEn: `# Loops in Rust

Rust has 3 types of loops:

## 1. loop — Infinite loop (must break yourself)
Like a game loop that runs forever until you press exit.

## 2. while — Loop until condition is false
Like eating at a buffet. Eat until full (condition = not full yet).

## 3. for — Loop over a count or collection
Like handing out papers to everyone in the room. Go through each person until done.

## break and continue
- \`break\` — exit the loop immediately
- \`continue\` — skip this round, go to the next one`,
        analogy: 'loop เหมือนเปิดเพลงซ้ำ repeat 1 — ไม่หยุดจนกดหยุดเอง / while เหมือน repeat จนแบตหมด / for เหมือนเล่น playlist จนครบทุกเพลง',
        analogyEn: 'loop is like repeat one song. It does not stop until you press stop. while is like repeat until the battery dies. for is like playing a playlist until every song finishes.',
        funFact: 'Rust ไม่มี do-while loop เหมือน C/Java! ถ้าอยากวนอย่างน้อย 1 ครั้ง ใช้ loop { ... if condition { break; } } แทน',
        funFactEn: 'Rust does not have do-while loop like C/Java! If you want to loop at least once, use loop { ... if condition { break; } } instead.',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q6-1',
          type: 'multiple-choice',
          question: 'loop ต่างจาก while ยังไง?',
          options: [
            'loop เร็วกว่า while',
            'loop วนไม่จบจนกว่าจะ break / while วนจนเงื่อนไข false',
            'loop ใช้กับ array เท่านั้น',
            'ไม่ต่างกัน',
          ],
          questionEn: 'How is loop different from while?',
          optionsEn: [
            'loop is faster than while',
            'loop runs forever until break / while runs until condition is false',
            'loop only works with arrays',
            'No difference',
          ],
          correctAnswer: 1,
          explanation: 'loop ไม่มีเงื่อนไข วนตลอดจนกว่าจะ break / while มีเงื่อนไขตรวจทุกรอบ',
          difficulty: 1,
          relatedModules: [6],
          timeEstimate: 10,
          explanationEn: 'loop has no condition and runs forever until break. while checks a condition every round.',
        },
        {
          id: 'q6-2',
          type: 'code-completion',
          question: 'วน loop แสดงเลข 1 ถึง 5 (รวม 5):\n\nfor i in 1___5 {\n    println!("{}", i);\n}',
          questionEn: 'Loop to show numbers 1 to 5 (including 5):\n\nfor i in 1___5 {\n    println!("{}", i);\n}',
          correctAnswer: '..=',
          explanation: '1..=5 คือ inclusive range = 1, 2, 3, 4, 5 / ถ้าใช้ 1..5 จะได้แค่ 1, 2, 3, 4',
          difficulty: 1,
          relatedModules: [6],
          timeEstimate: 10,
          explanationEn: '1..=5 is an inclusive range = 1, 2, 3, 4, 5. If you use 1..5 you only get 1, 2, 3, 4.',
        },
        {
          id: 'q6-3',
          type: 'multiple-choice',
          question: 'คำสั่งไหนข้ามรอบปัจจุบันไปรอบถัดไปใน loop?',
          options: ['break', 'continue', 'skip', 'next'],
          questionEn: 'Which command skips the current round to the next one in a loop?',
          optionsEn: ['break', 'continue', 'skip', 'next'],
          correctAnswer: 1,
          explanation: 'continue ข้ามรอบปัจจุบัน / break ออกจาก loop เลย',
          difficulty: 1,
          relatedModules: [6],
          timeEstimate: 8,
          explanationEn: 'continue skips the current round. break exits the loop.',
        },
        {
          id: 'q6-4',
          type: 'multiple-choice',
          question: 'โค้ดนี้ result มีค่าเท่าไหร่?\n\nlet mut i = 0;\nlet result = loop {\n    i += 1;\n    if i == 5 { break i * 10; }\n};',
          options: ['5', '10', '50', 'Error'],
          questionEn: 'What value does result have?\n\nlet mut i = 0;\nlet result = loop {\n    i += 1;\n    if i == 5 { break i * 10; }\n};',
          optionsEn: ['5', '10', '50', 'Error'],
          correctAnswer: 2,
          explanation: 'loop วนจน i == 5 แล้ว break i * 10 = 50 — loop return ค่าผ่าน break ได้',
          difficulty: 2,
          relatedModules: [6],
          timeEstimate: 15,
          explanationEn: 'loop runs until i == 5 then break i * 10 = 50. loop can return a value through break.',
        },
        {
          id: 'q6-5',
          type: 'true-false',
          question: 'for i in 0..5 จะวน 5 รอบ (0, 1, 2, 3, 4)',
          questionEn: 'for i in 0..5 will loop 5 times (0, 1, 2, 3, 4)',
          correctAnswer: 'true',
          explanation: '0..5 คือ exclusive range = 0, 1, 2, 3, 4 (ไม่รวม 5) รวม 5 รอบ',
          difficulty: 1,
          relatedModules: [6],
          timeEstimate: 8,
          explanationEn: '0..5 is an exclusive range = 0, 1, 2, 3, 4 (not including 5). Total 5 rounds.',
        },
        {
          id: 'q6-6',
          type: 'multiple-choice',
          question: "(สะสม) ถ้า Rust ไม่มี truthy/falsy จะเขียน while loop ตรวจ String ว่างได้ยังไง?",
          options: [
            'while input { ... }',
            'while !input.is_empty() { ... }',
            'while input != "" { ... }',
            'ข้อ 2 และ 3 ถูกทั้งคู่',
          ],
          questionEn: '(Cumulative) If Rust has no truthy/falsy, how do you check for an empty String in a while loop?',
          optionsEn: [
            'while input { ... }',
            'while !input.is_empty() { ... }',
            'while input != "" { ... }',
            'Both options 2 and 3 are correct',
          ],
          correctAnswer: 3,
          explanation: 'ทั้ง !input.is_empty() และ input != "" ใช้ได้ — สำคัญคือต้องเป็น bool ไม่ใช่ String ตรงๆ',
          difficulty: 2,
          relatedModules: [3, 5, 6],
          timeEstimate: 15,
          explanationEn: 'Both !input.is_empty() and input != "" work. The key is it must be bool, not String directly.',
        },
      ],
      passingScore: 70,
      timeLimit: 300,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 7: ฟังก์ชัน
  // ============================================================
  {
    id: 7,
    title: 'Functions',
    titleTh: 'ฟังก์ชัน',
    description: 'สร้างฟังก์ชันเอง — parameters, return values, expressions vs statements',
    difficulty: 1,
    category: 'basic',
    prerequisites: [6],
    lessons: [
      {
        id: '7-1',
        title: 'สร้างฟังก์ชัน',
        content: `# ฟังก์ชันใน Rust

## Syntax พื้นฐาน:
\`\`\`rust
fn function_name(param: Type) -> ReturnType {
    // body
}
\`\`\`

## กฎสำคัญ:
1. ชื่อฟังก์ชันใช้ **snake_case** (ตัวเล็ก + underscore)
2. **ต้องระบุ type** ของทุก parameter
3. return type ใช้ \`->\` บอก
4. ถ้าไม่มี return type = return unit type \`()\` (เหมือน void)
5. **บรรทัดสุดท้ายที่ไม่มี ;** จะเป็นค่า return อัตโนมัติ!

## Expression vs Statement
- **Expression** — มีค่า return (เช่น 5 + 3, if x > 0 { 1 } else { 0 })
- **Statement** — ไม่มีค่า return (เช่น let x = 5;)
- บรรทัดที่ไม่มี \`;\` = expression = return อัตโนมัติ`,
        codeExamples: [
          {
            code: `// ฟังก์ชันคำนวณ damage
fn calculate_damage(attack: i32, defense: i32) -> i32 {
    let raw = attack - defense;
    if raw < 0 { 0 } else { raw }  // ไม่มี ; = return อัตโนมัติ
}

// ฟังก์ชันไม่ return ค่า
fn show_hp_bar(current: i32, max: i32) {
    let pct = (current as f64 / max as f64 * 100.0) as i32;
    let bars = pct / 10;
    let empty = 10 - bars;
    println!("[{}{}] {}%",
        "#".repeat(bars as usize),
        "-".repeat(empty as usize),
        pct);
}

fn main() {
    let dmg = calculate_damage(80, 30);
    println!("Damage: {}", dmg);
    show_hp_bar(75, 100);
}`,
            explanation: 'ไม่มี ; ท้ายบรรทัด = expression = return ค่าอัตโนมัติ ไม่ต้องเขียน return',
            explanationEn: 'No ; at the end of a line = expression = automatic return value. You do not need to write return.',
            output: 'Damage: 50\n[#######---] 75%',
          },
          {
            code: `// Expression vs Statement
fn add(a: i32, b: i32) -> i32 {
    a + b       // expression (ไม่มี ;) = return a + b
}

fn add_wrong(a: i32, b: i32) -> i32 {
    a + b;      // statement (มี ;) = return () = ERROR!
    // Fix: ลบ ; หรือเขียน return a + b;
}

// Multiple return กับ tuple
fn get_player_stats() -> (&'static str, i32, f64) {
    ("Warrior", 50, 0.85)
}

fn main() {
    let sum = add(3, 7);
    println!("3 + 7 = {}", sum);

    let (class, level, crit) = get_player_stats();
    println!("{} Lv.{} Crit: {:.0}%", class, level, crit * 100.0);
}`,
            explanation: 'ระวัง ; ดีๆ — มี ; = statement (ไม่มีค่า) / ไม่มี ; = expression (มีค่า return)!',
            explanationEn: 'Watch the ; carefully. With ; = statement (no value). Without ; = expression (has a return value)!',
            output: '3 + 7 = 10\nWarrior Lv.50 Crit: 85%',
          },
          {
            code: `// ฟังก์ชัน helper ที่มีประโยชน์
fn clamp(value: i32, min: i32, max: i32) -> i32 {
    if value < min { min }
    else if value > max { max }
    else { value }
}

fn level_up_message(name: &str, old_level: i32, new_level: i32) {
    println!("=========================");
    println!("  {} Level Up!", name);
    println!("  {} -> {}", old_level, new_level);
    println!("  HP +{}", (new_level - old_level) * 100);
    println!("=========================");
}

fn main() {
    let hp = clamp(150, 0, 100);
    println!("HP (clamped): {}", hp);  // 100

    level_up_message("Ferris", 9, 10);
}`,
            explanation: 'ฟังก์ชันทำให้โค้ดอ่านง่าย ใช้ซ้ำได้ — สร้าง helper functions เยอะๆ ดีต่อการ maintain',
            explanationEn: 'Functions make code easier to read and reuse. Create many helper functions for easier maintenance.',
            output: 'HP (clamped): 100\n=========================\n  Ferris Level Up!\n  9 -> 10\n  HP +100\n=========================',
          },
        ],
        keyPoints: [
          'fn ชื่อ(param: Type) -> ReturnType { ... }',
          'ชื่อฟังก์ชันใช้ snake_case',
          'ต้องระบุ type ของทุก parameter',
          'ไม่มี ; = expression = return อัตโนมัติ',
          'Tuple ใช้ return หลายค่าได้',
        ],
        keyPointsEn: [
          'fn name(param: Type) -> ReturnType { ... }',
          'Function names use snake_case',
          'You must specify the type of every parameter',
          'No ; = expression = automatic return',
          'Tuples can return multiple values',
        ],
        contentEn: `# Functions in Rust

## Basic syntax:
\`\`\`rust
fn function_name(param: Type) -> ReturnType {
    // body
}
\`\`\`

## Important rules:
1. Function names use **snake_case** (lowercase + underscore)
2. **Must specify the type** of every parameter
3. Return type uses \`->\`
4. No return type = returns unit type \`()\` (like void)
5. **The last line without ;** is automatically the return value!

## Expression vs Statement
- **Expression** — has a return value (like 5 + 3, if x > 0 { 1 } else { 0 })
- **Statement** — no return value (like let x = 5;)
- A line without \`;\` = expression = automatic return`,
        analogy: 'ฟังก์ชันเหมือนสูตรอาหาร — บอกวัตถุดิบที่ต้องใช้ (parameters) วิธีทำ (body) และได้อาหารออกมา (return value)',
        analogyEn: 'Functions are like recipes. They list ingredients needed (parameters), cooking steps (body), and the dish you get (return value).',
        funFact: 'Rust ไม่มี function overloading (ฟังก์ชันชื่อเดียวกัน parameter ต่างกัน) เหมือน Java/C++ — ใช้ generics หรือ trait แทน!',
        funFactEn: 'Rust does not have function overloading (same name, different parameters) like Java/C++. Use generics or traits instead!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q7-1',
          type: 'code-completion',
          question: 'เติมให้ฟังก์ชัน return ค่า:\n\nfn double(x: i32) -> i32 {\n    x ___ 2\n}',
          questionEn: 'Fill in to make the function return a value:\n\nfn double(x: i32) -> i32 {\n    x ___ 2\n}',
          correctAnswer: '*',
          explanation: 'x * 2 ไม่มี ; ท้ายบรรทัด = expression = return x * 2 อัตโนมัติ',
          difficulty: 1,
          relatedModules: [7],
          timeEstimate: 8,
          explanationEn: 'x * 2 has no ; at the end = expression = automatically returns x * 2.',
        },
        {
          id: 'q7-2',
          type: 'true-false',
          question: 'ฟังก์ชันนี้ compile ได้:\n\nfn greet(name: &str) -> String {\n    format!("Hello {}", name);\n}',
          questionEn: 'This function compiles successfully:\n\nfn greet(name: &str) -> String {\n    format!("Hello {}", name);\n}',
          correctAnswer: 'false',
          explanation: 'มี ; ท้าย format! ทำให้เป็น statement (return ()) แต่ฟังก์ชันบอกว่า return String — ลบ ; ออกถึงจะ compile ได้',
          difficulty: 2,
          relatedModules: [7],
          hints: ['สังเกต ; ท้ายบรรทัด — มันเปลี่ยน expression เป็น statement'],
          explanationEn: 'The ; after format! makes it a statement (returns ()) but the function says it returns String. Remove ; to compile.',
          hintsEn: ['Notice the ; at the end. It changes an expression into a statement.'],
          timeEstimate: 15,
        },
        {
          id: 'q7-3',
          type: 'multiple-choice',
          question: 'Rust ตั้งชื่อฟังก์ชันแบบไหน?',
          options: ['camelCase', 'PascalCase', 'snake_case', 'SCREAMING_CASE'],
          questionEn: 'What naming convention does Rust use for functions?',
          optionsEn: ['camelCase', 'PascalCase', 'snake_case', 'SCREAMING_CASE'],
          correctAnswer: 2,
          explanation: 'ฟังก์ชันและตัวแปรใช้ snake_case / Struct/Enum ใช้ PascalCase / Constant ใช้ SCREAMING_CASE',
          difficulty: 1,
          relatedModules: [7, 3],
          timeEstimate: 8,
          explanationEn: 'Functions and variables use snake_case. Structs/Enums use PascalCase. Constants use SCREAMING_CASE.',
        },
        {
          id: 'q7-4',
          type: 'multiple-choice',
          question: 'ฟังก์ชันที่ไม่มี -> ReturnType จะ return อะไร?',
          options: ['null', 'undefined', 'unit type ()', '0'],
          questionEn: 'What does a function without -> ReturnType return?',
          optionsEn: ['null', 'undefined', 'unit type ()', '0'],
          correctAnswer: 2,
          explanation: 'ฟังก์ชันที่ไม่ระบุ return type จะ return () (unit type) — เหมือน void ในภาษาอื่น',
          difficulty: 2,
          relatedModules: [7],
          timeEstimate: 10,
          explanationEn: 'A function without a return type returns () (unit type), like void in other languages.',
        },
        {
          id: 'q7-5',
          type: 'code-completion',
          question: 'Destructure tuple จากฟังก์ชัน:\n\nfn stats() -> (i32, i32) { (100, 50) }\n\nlet (hp, ___) = stats();',
          questionEn: 'Destructure tuple from a function:\n\nfn stats() -> (i32, i32) { (100, 50) }\n\nlet (hp, ___) = stats();',
          correctAnswer: 'mp',
          explanation: 'Destructuring tuple ใช้ let (a, b) = tuple — ตั้งชื่ออะไรก็ได้',
          difficulty: 1,
          relatedModules: [7, 3],
          timeEstimate: 10,
          explanationEn: 'Destructuring a tuple uses let (a, b) = tuple. You can name them anything.',
        },
        {
          id: 'q7-6',
          type: 'multiple-choice',
          question: '(สะสม) เมื่อเขียน for i in 0..5 { ... } ตัว i มี type อะไร?',
          options: ['i32', 'u32', 'usize', 'Rust เดาให้ตาม context'],
          questionEn: '(Cumulative) When you write for i in 0..5 { ... }, what type is i?',
          optionsEn: ['i32', 'u32', 'usize', 'Rust infers based on context'],
          correctAnswer: 3,
          explanation: 'Rust ใช้ type inference — ถ้าใช้ i กับ i32 จะเป็น i32 ถ้าใช้เป็น index จะเป็น usize',
          difficulty: 2,
          relatedModules: [3, 6, 7],
          timeEstimate: 15,
          explanationEn: 'Rust uses type inference. If i is used with i32 it becomes i32. If used as an index it becomes usize.',
        },
      ],
      passingScore: 70,
      timeLimit: 300,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 8: Ownership เบื้องต้น
  // ============================================================
  {
    id: 8,
    title: 'Ownership Basics',
    titleTh: 'Ownership เบื้องต้น',
    description: 'แนวคิดที่สำคัญที่สุดของ Rust — Ownership, Stack vs Heap, Move semantics',
    difficulty: 2,
    category: 'basic',
    prerequisites: [7],
    lessons: [
      {
        id: '8-1',
        title: 'Ownership คืออะไร?',
        content: `# Ownership — หัวใจของ Rust

Ownership เป็นแนวคิดที่ทำให้ Rust ปลอดภัยโดยไม่ต้องมี garbage collector

## กฎ 3 ข้อ:
1. **ทุกค่ามีเจ้าของ (owner) ได้แค่คนเดียว**
2. **เมื่อ owner หายไป (out of scope) ค่าจะถูกทำลาย**
3. **ณ เวลาใดเวลาหนึ่ง มีเจ้าของได้แค่คนเดียว**

## เปรียบเทียบ:
- คิดว่าทุกค่าเป็น "ของจริง" ไม่ใช่ "สำเนา"
- ถ้าเรายื่นโทรศัพท์ให้เพื่อน เราก็ไม่มีโทรศัพท์แล้ว (move)
- ไม่เหมือน JS/Python ที่ copy reference ไปเรื่อยๆ

## Stack vs Heap
- **Stack**: เร็ว, ขนาดคงที่ (i32, bool, char, tuples)
- **Heap**: ช้ากว่า, ขนาดยืดหดได้ (String, Vec)

ข้อมูลบน stack จะ **copy** อัตโนมัติ / ข้อมูลบน heap จะ **move**`,
        codeExamples: [
          {
            code: `fn main() {
    // Stack types — COPY (สำเนา)
    let x = 42;       // i32 อยู่บน stack
    let y = x;         // copy ค่า x ไป y
    println!("x={}, y={}", x, y);  // OK! ทั้งคู่ใช้ได้

    // Heap types — MOVE (ย้ายเจ้าของ)
    let s1 = String::from("hello");
    let s2 = s1;       // s1 ย้ายไป s2 แล้ว!
    // println!("{}", s1);  // ERROR! s1 ไม่มีค่าแล้ว
    println!("{}", s2);    // OK! s2 เป็นเจ้าของ
}`,
            explanation: 'i32 อยู่บน stack = copy ได้ / String อยู่บน heap = move เจ้าของ (ตัวเก่าใช้ไม่ได้)',
            explanationEn: 'i32 lives on the stack = can copy. String lives on the heap = moves ownership (the old one cannot be used).',
            output: 'x=42, y=42\nhello',
          },
          {
            code: `fn take_ownership(s: String) {
    println!("ฉันได้รับ: {}", s);
}   // s ถูกทำลายตรงนี้ (out of scope)

fn make_copy(n: i32) {
    println!("ก็อปปี้: {}", n);
}   // n ถูกทำลาย (แต่ตัวเดิมยังอยู่ เพราะเป็น copy)

fn main() {
    let msg = String::from("สวัสดี");
    take_ownership(msg);
    // println!("{}", msg);  // ERROR! msg ถูก move ไปแล้ว

    let num = 42;
    make_copy(num);
    println!("num ยังอยู่: {}", num);  // OK! เป็น copy
}`,
            explanation: 'ส่ง String เข้าฟังก์ชัน = move ownership / ส่ง i32 = copy (ตัวเดิมยังใช้ได้)',
            explanationEn: 'Passing String to a function = move ownership. Passing i32 = copy (original still works).',
            output: 'ฉันได้รับ: สวัสดี\nก็อปปี้: 42\nnum ยังอยู่: 42',
          },
          {
            code: `fn main() {
    // clone — สร้างสำเนา heap data (ช้ากว่า move แต่ตัวเก่ายังอยู่)
    let s1 = String::from("Dragon Slayer");
    let s2 = s1.clone();  // สำเนาจริงๆ
    println!("s1: {}", s1);  // OK! s1 ยังอยู่
    println!("s2: {}", s2);  // OK!

    // return ownership กลับมา
    let s3 = give_back(String::from("Magic Sword"));
    println!("ได้คืน: {}", s3);
}

fn give_back(s: String) -> String {
    println!("ถือไว้ก่อน... {}", s);
    s  // return ownership กลับ
}`,
            explanation: 'clone() สร้าง deep copy ของ heap data — ใช้เมื่อจำเป็นต้องเก็บตัวเดิมไว้ (แต่ต้อง borrow จะดีกว่า)',
            explanationEn: 'clone() creates a deep copy of heap data. Use when you need to keep the original (but borrowing is usually better).',
            output: 's1: Dragon Slayer\ns2: Dragon Slayer\nถือไว้ก่อน... Magic Sword\nได้คืน: Magic Sword',
          },
        ],
        keyPoints: [
          'ทุกค่ามี owner เดียว — move แล้วตัวเดิมใช้ไม่ได้',
          'Stack types (i32, bool, char) = copy อัตโนมัติ',
          'Heap types (String, Vec) = move ownership',
          'clone() สร้างสำเนาจริงๆ แต่ช้ากว่า (ใช้เท่าที่จำเป็น)',
          'เมื่อ owner out of scope ค่าจะถูกทำลายอัตโนมัติ',
        ],
        keyPointsEn: [
          'Every value has one owner. After move, the original cannot be used',
          'Stack types (i32, bool, char) = automatic copy',
          'Heap types (String, Vec) = move ownership',
          'clone() creates a real copy but is slower (use only when needed)',
          'When the owner goes out of scope, the value is automatically destroyed',
        ],
        contentEn: `# Ownership — The Heart of Rust

Ownership is the concept that makes Rust safe without a garbage collector.

## 3 Rules:
1. **Every value has only one owner**
2. **When the owner goes away (out of scope), the value is destroyed**
3. **At any time, there can be only one owner**

## Think of it this way:
- Every value is a "real thing," not a "copy"
- If you hand your phone to a friend, you no longer have it (move)
- This is different from JS/Python where references are copied freely

## Stack vs Heap
- **Stack**: Fast, fixed size (i32, bool, char, tuples)
- **Heap**: Slower, flexible size (String, Vec)

Stack data is **copied** automatically. Heap data is **moved**.`,
        analogy: 'Ownership เหมือนกฎใน Minecraft — ไอเทมแต่ละชิ้นอยู่ใน inventory ได้แค่คนเดียว / ถ้าโยนให้เพื่อน มันก็หายจาก inventory เรา / clone เหมือน copy item ด้วย creative mode',
        analogyEn: 'Ownership is like a Minecraft rule. Each item can only be in one inventory. If you throw it to a friend, it disappears from yours. clone is like copying an item in creative mode.',
        funFact: 'ระบบ Ownership ทำให้ Rust ไม่ต้องมี garbage collector แต่ยังปลอดภัยเท่า Java — เป็น zero-cost abstraction จริงๆ!',
        funFactEn: 'The ownership system lets Rust skip the garbage collector while being as safe as Java. A true zero-cost abstraction!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q8-1',
          type: 'multiple-choice',
          question: 'กฎ Ownership ข้อไหนถูก?',
          options: [
            'ค่าหนึ่งมี owner ได้หลายคน',
            'ค่าหนึ่งมี owner ได้แค่คนเดียว',
            'owner ไม่สำคัญ Rust จัดการเอง',
            'ค่าทุกตัวถูกทำลายเมื่อโปรแกรมจบ',
          ],
          questionEn: 'Which ownership rule is correct?',
          optionsEn: [
            'A value can have multiple owners',
            'A value can only have one owner',
            'Ownership does not matter, Rust handles it',
            'All values are destroyed when the program ends',
          ],
          correctAnswer: 1,
          explanation: 'กฎสำคัญ: ทุกค่ามี owner ได้แค่คนเดียว ณ เวลาใดเวลาหนึ่ง',
          difficulty: 1,
          relatedModules: [8],
          timeEstimate: 8,
          explanationEn: 'Key rule: every value can only have one owner at any given time.',
        },
        {
          id: 'q8-2',
          type: 'true-false',
          question: 'โค้ดนี้ compile ได้:\nlet s1 = String::from("hi");\nlet s2 = s1;\nprintln!("{}", s1);',
          questionEn: 'This code compiles:\nlet s1 = String::from("hi");\nlet s2 = s1;\nprintln!("{}", s1);',
          correctAnswer: 'false',
          explanation: 's1 ถูก move ไป s2 แล้ว — ใช้ s1 อีกไม่ได้ (ownership ย้ายไปแล้ว)',
          difficulty: 1,
          relatedModules: [8],
          timeEstimate: 10,
          explanationEn: 's1 was moved to s2. You cannot use s1 anymore (ownership was transferred).',
        },
        {
          id: 'q8-3',
          type: 'multiple-choice',
          question: 'ทำไม i32 assign ให้ตัวแปรอื่นแล้วตัวเดิมยังใช้ได้ แต่ String ใช้ไม่ได้?',
          options: [
            'i32 ใช้ reference counting',
            'i32 อยู่บน stack จึง copy อัตโนมัติ / String อยู่บน heap จึง move',
            'i32 เป็น primitive type ไม่มี ownership',
            'Bug ของ Rust',
          ],
          questionEn: 'Why can i32 be assigned to another variable and the original still works, but String cannot?',
          optionsEn: [
            'i32 uses reference counting',
            'i32 lives on the stack so it copies automatically / String lives on the heap so it moves',
            'i32 is a primitive type without ownership',
            'It is a Rust bug',
          ],
          correctAnswer: 1,
          explanation: 'Stack types (i32, bool, char) implement Copy trait จึง copy อัตโนมัติ / Heap types ต้อง move หรือ clone',
          difficulty: 2,
          relatedModules: [8, 3],
          timeEstimate: 15,
          explanationEn: 'Stack types (i32, bool, char) implement the Copy trait so they copy automatically. Heap types must move or clone.',
        },
        {
          id: 'q8-4',
          type: 'code-completion',
          question: 'ทำให้โค้ดนี้ compile ได้โดยไม่ move:\nlet s1 = String::from("hi");\nlet s2 = s1.___();\nprintln!("{} {}", s1, s2);',
          questionEn: 'Make this code compile without moving:\nlet s1 = String::from("hi");\nlet s2 = s1.___();\nprintln!("{} {}", s1, s2);',
          correctAnswer: 'clone',
          explanation: 'clone() สร้าง deep copy ทำให้ s1 ยังอยู่ — s2 เป็นสำเนาใหม่',
          difficulty: 1,
          relatedModules: [8],
          timeEstimate: 10,
          explanationEn: 'clone() creates a deep copy so s1 still exists. s2 is a new copy.',
        },
        {
          id: 'q8-5',
          type: 'true-false',
          question: 'ส่ง String เข้าฟังก์ชันเท่ากับ move ownership ไปให้ฟังก์ชันนั้น',
          questionEn: 'Passing a String to a function is the same as moving ownership to that function',
          correctAnswer: 'true',
          explanation: 'ส่ง String เข้าฟังก์ชัน = move ownership ตัวเดิมใช้ไม่ได้แล้ว (เว้นแต่จะ return กลับ)',
          difficulty: 1,
          relatedModules: [8, 7],
          timeEstimate: 8,
          explanationEn: 'Passing String to a function = move ownership. The original cannot be used anymore (unless returned back).',
        },
        {
          id: 'q8-6',
          type: 'multiple-choice',
          question: '(สะสม) ทำไม Rust ถึงไม่มี garbage collector?',
          options: [
            'เพราะ Rust ไม่มี heap',
            'เพราะระบบ Ownership ทำให้รู้ว่าข้อมูลจะถูกทำลายเมื่อไหร่ตั้งแต่ตอน compile',
            'เพราะ Rust ปล่อยให้ memory leak',
            'เพราะ Rust ใช้ reference counting แทน',
          ],
          questionEn: '(Cumulative) Why does Rust not have a garbage collector?',
          optionsEn: [
            'Because Rust has no heap',
            'Because the ownership system knows when data will be destroyed at compile time',
            'Because Rust allows memory leaks',
            'Because Rust uses reference counting instead',
          ],
          correctAnswer: 1,
          explanation: 'Ownership + Scope ทำให้ compiler รู้ว่า memory จะถูก free เมื่อไหร่ — ไม่ต้องมี GC วิ่งตามเก็บ',
          difficulty: 2,
          relatedModules: [1, 8],
          timeEstimate: 15,
          explanationEn: 'Ownership + Scope lets the compiler know when memory will be freed. No GC needed to chase after it.',
        },
      ],
      passingScore: 70,
      timeLimit: 300,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 9: Borrowing & References
  // ============================================================
  {
    id: 9,
    title: 'Borrowing & References',
    titleTh: 'Borrowing & References',
    description: 'ยืมข้อมูลโดยไม่ต้อง move — & (ยืมอ่าน) กับ &mut (ยืมแก้ไข)',
    difficulty: 2,
    category: 'basic',
    prerequisites: [8],
    lessons: [
      {
        id: '9-1',
        title: '& กับ &mut',
        content: `# Borrowing — ยืมของโดยไม่ต้องเอาไป

แทนที่จะ move ownership (ยกของไปเลย) เราสามารถ "ยืม" (borrow) ได้

## 2 แบบ:
1. **&T** — shared reference (ยืมอ่าน) — ยืมได้หลายคนพร้อมกัน
2. **&mut T** — mutable reference (ยืมแก้ไข) — ยืมได้แค่คนเดียว

## กฎ Borrowing:
- ณ เวลาใดเวลาหนึ่ง: **หลาย &T** หรือ **หนึ่ง &mut T** (ไม่มีทั้งสองพร้อมกัน)
- Reference ต้องมีอายุยาวกว่าข้อมูลที่ยืม

เหมือนยืมหนังสือจากห้องสมุด:
- อ่านอย่างเดียว (&) = ใครจะอ่านก็ได้พร้อมกัน
- ยืมไปเขียน (&mut) = ต้องยืมไปคนเดียว ไม่งั้นเขียนทับกัน`,
        codeExamples: [
          {
            code: `fn print_name(name: &String) {  // ยืมอ่านอย่างเดียว
    println!("ชื่อ: {}", name);
}  // name หมดอายุ แต่ข้อมูลยังอยู่ (แค่ยืมมา)

fn main() {
    let player = String::from("ShadowBlade");
    print_name(&player);          // ยืมให้ฟังก์ชัน
    println!("ยังใช้ได้: {}", player);  // OK! ไม่ได้ move
}`,
            explanation: '& คือ borrow — ส่ง reference แทนการ move ownership ทำให้ตัวเดิมยังใช้ได้',
            explanationEn: '& is borrow. Send a reference instead of moving ownership. The original can still be used.',
            output: 'ชื่อ: ShadowBlade\nยังใช้ได้: ShadowBlade',
          },
          {
            code: `fn add_title(name: &mut String) {  // ยืมแก้ไข
    name.push_str(" the Brave");
}

fn main() {
    let mut hero = String::from("Ferris");
    add_title(&mut hero);  // ยืมแบบแก้ไขได้
    println!("{}", hero);  // "Ferris the Brave"

    // กฎ: หลาย &T พร้อมกันได้
    let r1 = &hero;
    let r2 = &hero;
    println!("{}, {}", r1, r2);  // OK!

    // กฎ: &T กับ &mut T พร้อมกันไม่ได้
    // let r3 = &hero;
    // let r4 = &mut hero;  // ERROR!
}`,
            explanation: '&mut ยืมแก้ไข — ได้แค่ตัวเดียว / ห้ามมี & กับ &mut พร้อมกัน (ป้องกัน data race)',
            explanationEn: '&mut borrows for editing. Only one allowed. You cannot have & and &mut at the same time (prevents data race).',
            output: 'Ferris the Brave\nFerris the Brave, Ferris the Brave',
          },
          {
            code: `// ตัวอย่าง: ระบบ Inventory
fn count_items(inventory: &Vec<String>) -> usize {
    inventory.len()  // อ่านอย่างเดียว ไม่แก้ไข
}

fn add_item(inventory: &mut Vec<String>, item: String) {
    inventory.push(item);  // แก้ไข inventory
}

fn main() {
    let mut bag = vec![
        String::from("Sword"),
        String::from("Shield"),
    ];

    println!("มี {} ชิ้น", count_items(&bag));
    add_item(&mut bag, String::from("Potion"));
    println!("มี {} ชิ้น", count_items(&bag));
    println!("Bag: {:?}", bag);
}`,
            explanation: 'ส่ง &Vec อ่านอย่างเดียว / ส่ง &mut Vec ถ้าจะแก้ — ออกแบบให้ชัดเจนว่าฟังก์ชันไหนแก้ข้อมูล',
            explanationEn: 'Pass &Vec to read only. Pass &mut Vec to modify. This makes it clear which functions change data.',
            output: 'มี 2 ชิ้น\nมี 3 ชิ้น\nBag: ["Sword", "Shield", "Potion"]',
          },
        ],
        keyPoints: [
          '& = shared reference (ยืมอ่าน) / &mut = mutable reference (ยืมแก้ไข)',
          'มีได้หลาย & พร้อมกัน หรือ 1 &mut แต่ไม่ทั้งสองพร้อมกัน',
          'borrow ไม่ย้าย ownership — ตัวเดิมยังใช้ได้',
          'ฟังก์ชันที่รับ &T จะแก้ข้อมูลไม่ได้ ปลอดภัย',
        ],
        keyPointsEn: [
          '& = shared reference (borrow to read) / &mut = mutable reference (borrow to edit)',
          'Many & at once OR one &mut, but not both at the same time',
          'Borrowing does not move ownership. The original still works',
          'Functions that take &T cannot modify data. Safe.',
        ],
        contentEn: `# Borrowing — Borrow without taking

Instead of moving ownership (taking it away), you can "borrow" it.

## 2 types:
1. **&T** — shared reference (borrow to read). Many can borrow at once
2. **&mut T** — mutable reference (borrow to edit). Only one at a time

## Borrowing rules:
- At any time: **many &T** or **one &mut T** (never both)
- References must live longer than the data they borrow

Like borrowing a book from the library:
- Read only (&) = anyone can read at the same time
- Borrow to write (&mut) = only one person, otherwise they overwrite each other`,
        analogy: '& เหมือนดูเมนูอาหารบนโต๊ะ — ดูพร้อมกันหลายคนได้ / &mut เหมือนเขียนบนกระดาน — เขียนได้ทีละคน ไม่งั้นเละ',
        analogyEn: '& is like looking at a restaurant menu on the table. Many people can look at once. &mut is like writing on a whiteboard. Only one person at a time, or it gets messy.',
        funFact: 'กฎ Borrowing ป้องกัน data race ตั้งแต่ตอน compile — ภาษาอื่นต้องรอ crash ตอน runtime ถึงจะรู้!',
        funFactEn: 'Borrowing rules prevent data races at compile time. Other languages must wait for a runtime crash to find out!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q9-1',
          type: 'multiple-choice',
          question: '& กับ &mut ต่างกันยังไง?',
          options: [
            '& เร็วกว่า &mut',
            '& อ่านอย่างเดียว / &mut อ่าน+แก้ไขได้',
            '& ใช้กับ Stack / &mut ใช้กับ Heap',
            'ไม่ต่างกัน',
          ],
          questionEn: 'How are & and &mut different?',
          optionsEn: [
            '& is faster than &mut',
            '& is read only / &mut can read and modify',
            '& is for Stack / &mut is for Heap',
            'No difference',
          ],
          correctAnswer: 1,
          explanation: '& = shared reference (อ่านอย่างเดียว) / &mut = mutable reference (อ่าน+แก้ไข)',
          difficulty: 1,
          relatedModules: [9],
          timeEstimate: 8,
          explanationEn: '& = shared reference (read only). &mut = mutable reference (read and modify).',
        },
        {
          id: 'q9-2',
          type: 'true-false',
          question: 'สามารถมี &String และ &mut String ชี้ไปที่ข้อมูลเดียวกันพร้อมกันได้',
          questionEn: 'You can have &String and &mut String pointing to the same data at the same time',
          correctAnswer: 'false',
          explanation: 'กฎ Borrowing: ณ เวลาใดเวลาหนึ่ง มีได้แค่ หลาย & หรือ 1 &mut ไม่มีทั้งสองพร้อมกัน',
          difficulty: 2,
          relatedModules: [9],
          timeEstimate: 10,
          explanationEn: 'Borrowing rule: At any given time, you can have many & or one &mut, but never both.',
        },
        {
          id: 'q9-3',
          type: 'code-completion',
          question: 'เติมให้ฟังก์ชันรับ borrow แทน move:\n\nfn greet(name: ___String) {\n    println!("Hi {}", name);\n}',
          questionEn: 'Fill in to make the function borrow instead of move:\n\nfn greet(name: ___String) {\n    println!("Hi {}", name);\n}',
          correctAnswer: '&',
          explanation: '& ก่อน type หมายถึง borrow (ยืมมาอ่าน) — ไม่ move ownership',
          difficulty: 1,
          relatedModules: [9, 7],
          timeEstimate: 8,
          explanationEn: '& before the type means borrow (read only). Does not move ownership.',
        },
        {
          id: 'q9-4',
          type: 'multiple-choice',
          question: '(สะสม) ทำไม i32 ไม่ต้อง borrow ก็ตัวเดิมยังใช้ได้?',
          options: [
            'i32 ไม่มี ownership',
            'i32 implement Copy trait จึง copy อัตโนมัติเมื่อ assign',
            'i32 ใช้ reference counting',
            'i32 อยู่บน heap เลยไม่ move',
          ],
          questionEn: '(Cumulative) Why does i32 not need borrowing and the original still works?',
          optionsEn: [
            'i32 has no ownership',
            'i32 implements Copy trait so it copies automatically on assign',
            'i32 uses reference counting',
            'i32 lives on heap so it does not move',
          ],
          correctAnswer: 1,
          explanation: 'Types ที่ implement Copy trait (i32, bool, char) จะ copy อัตโนมัติ ไม่ต้อง borrow',
          difficulty: 2,
          relatedModules: [3, 8, 9],
          hints: ['ย้อนดูเรื่อง Stack vs Heap จากโมดูล 8'],
          explanationEn: 'Types that implement the Copy trait (i32, bool, char) copy automatically. No borrowing needed.',
          hintsEn: ['Review Stack vs Heap from module 8.'],
          timeEstimate: 15,
        },
        {
          id: 'q9-5',
          type: 'true-false',
          question: 'Borrowing ป้องกัน data race ได้ตั้งแต่ตอน compile',
          questionEn: 'Borrowing prevents data races at compile time',
          correctAnswer: 'true',
          explanation: 'กฎ borrowing ทำให้ compiler ตรวจจับ data race ตอน compile — ไม่ต้องรอ runtime',
          difficulty: 1,
          relatedModules: [9, 1],
          timeEstimate: 8,
          explanationEn: 'Borrowing rules let the compiler catch data races at compile time. No waiting for runtime.',
        },
      ],
      passingScore: 70,
      timeLimit: 300,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 10: String vs &str
  // ============================================================
  {
    id: 10,
    title: 'String vs &str',
    titleTh: 'String vs &str',
    description: 'ทำความเข้าใจ String (owned) กับ &str (borrowed) — เมื่อไหร่ใช้อะไร',
    difficulty: 2,
    category: 'basic',
    prerequisites: [9],
    lessons: [
      {
        id: '10-1',
        title: 'String vs &str ต่างกันยังไง?',
        content: `# String vs &str

นี่คือหนึ่งในสิ่งที่ทำให้คนเริ่มเรียน Rust สับสนที่สุด!

## String (owned string)
- อยู่บน **heap**
- **เปลี่ยนแปลงได้** (ถ้า mut)
- **เป็นเจ้าของข้อมูล**
- ขนาดยืดหดได้

## &str (string slice)
- อาจอยู่บน stack, heap, หรือ binary
- **อ่านอย่างเดียว** (ดูแต่ไม่แก้)
- เป็นแค่ "มุมมอง" (view) ของข้อมูล
- ขนาดคงที่

## กฎง่ายๆ:
- \`"hello"\` = &str (string literal)
- \`String::from("hello")\` = String
- ฟังก์ชันรับ **&str** เป็น parameter (ยืดหยุ่นกว่า)
- Struct เก็บ **String** เป็น field (เป็นเจ้าของ)`,
        codeExamples: [
          {
            code: `fn main() {
    // &str — string literal (อยู่ในตัวโปรแกรม)
    let greeting: &str = "สวัสดี";

    // String — owned, แก้ไขได้
    let mut name = String::from("Ferris");
    name.push_str(" the Crab");
    println!("{} {}", greeting, name);

    // แปลงไปมา
    let s: String = "hello".to_string();   // &str -> String
    let s2: String = String::from("hi");    // &str -> String
    let r: &str = &s;                       // String -> &str (auto deref)
    println!("{} {} {}", s, s2, r);
}`,
            explanation: '&str เหมือนป้ายบอกทาง (ชี้ไปที่ข้อความ) / String เหมือนกระดาษที่เราเป็นเจ้าของ (เขียนเพิ่มได้)',
            explanationEn: '&str is like a road sign (points to text). String is like paper you own (you can write more on it).',
            output: 'สวัสดี Ferris the Crab\nhello hi hello',
          },
          {
            code: `// ฟังก์ชันรับ &str — ยืดหยุ่นกว่า!
fn greet(name: &str) {
    println!("Hello, {}!", name);
}

fn main() {
    let owned = String::from("BM");
    let borrowed = "Nat";

    greet(&owned);    // String -> &str อัตโนมัติ
    greet(borrowed);  // &str ใส่ได้ตรงๆ

    // String methods ที่ใช้บ่อย
    let mut msg = String::from("Rust");
    msg.push(' ');            // เพิ่ม char
    msg.push_str("is fun");  // เพิ่ม &str
    println!("{}", msg);
    println!("length: {}", msg.len());
    println!("empty: {}", msg.is_empty());
    println!("contains 'fun': {}", msg.contains("fun"));
    println!("upper: {}", msg.to_uppercase());
}`,
            explanation: 'ฟังก์ชันที่รับ &str ยืดหยุ่นกว่า — รับทั้ง String (ผ่าน &) และ &str ได้',
            explanationEn: 'Functions that take &str are more flexible. They accept both String (through &) and &str.',
            output: 'Hello, BM!\nHello, Nat!\nRust is fun\nlength: 11\nempty: false\ncontains \'fun\': true\nupper: RUST IS FUN',
          },
          {
            code: `fn main() {
    // format! — สร้าง String ใหม่จากหลายส่วน
    let first = "Dark";
    let last = "Knight";
    let level = 99;
    let full_name = format!("{} {} Lv.{}", first, last, level);
    println!("{}", full_name);

    // String concatenation (หลายวิธี)
    let a = String::from("Hello");
    let b = String::from(" World");

    // วิธี 1: + (move a, borrow b)
    let c = a + &b;  // a ถูก move! ใช้ a ต่อไม่ได้
    println!("{}", c);

    // วิธี 2: format! (ไม่ move อะไร)
    let x = String::from("Hello");
    let y = String::from(" World");
    let z = format!("{}{}", x, y);  // x, y ยังใช้ได้
    println!("{}", z);
}`,
            explanation: 'format! สร้าง String ใหม่โดยไม่ move อะไร — ปลอดภัยกว่าใช้ + / ใช้ + แล้วตัวซ้ายจะถูก move',
            explanationEn: 'format! creates a new String without moving anything. Safer than +. Using + moves the left side.',
            output: 'Dark Knight Lv.99\nHello World\nHello World',
          },
        ],
        keyPoints: [
          'String = owned, แก้ไขได้, heap / &str = borrowed, อ่านอย่างเดียว',
          'ฟังก์ชัน parameter ใช้ &str (ยืดหยุ่นกว่า)',
          'Struct field ใช้ String (เป็นเจ้าของ)',
          'format! ดีกว่า + สำหรับ concatenation (ไม่ move)',
          '.to_string() หรือ String::from() แปลง &str -> String',
        ],
        keyPointsEn: [
          'String = owned, editable, heap / &str = borrowed, read-only',
          'Function parameters should use &str (more flexible)',
          'Struct fields should use String (owns the data)',
          'format! is better than + for concatenation (no move)',
          '.to_string() or String::from() converts &str -> String',
        ],
        contentEn: `# String vs &str

This is one of the most confusing things for Rust beginners!

## String (owned string)
- Lives on the **heap**
- **Can be changed** (if mut)
- **Owns the data**
- Size can grow and shrink

## &str (string slice)
- May live on stack, heap, or binary
- **Read only** (look but do not touch)
- Just a "view" of data
- Fixed size

## Simple rules:
- \`"hello"\` = &str (string literal)
- \`String::from("hello")\` = String
- Function parameters: use **&str** (more flexible)
- Struct fields: use **String** (owns the data)`,
        analogy: 'String เหมือนสมุดโน้ตของเราเอง — เขียนเพิ่มได้ ลบได้ / &str เหมือนอ่านสมุดโน้ตคนอื่น — ดูได้แต่แก้ไม่ได้',
        analogyEn: 'String is like your own notebook. You can write and erase. &str is like reading someone else\'s notebook. You can look but cannot change it.',
        funFact: 'String ใน Rust เป็น UTF-8 เสมอ — ภาษาไทย emoji ใส่ได้หมด! แต่ระวัง: "ก".len() = 3 ไม่ใช่ 1 เพราะนับเป็น bytes',
        funFactEn: 'String in Rust is always UTF-8. Thai characters and emoji all work! But be careful: "ก".len() = 3 not 1, because it counts bytes.',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q10-1',
          type: 'multiple-choice',
          question: '"hello" มี type อะไร?',
          options: ['String', '&str', 'str', 'char'],
          questionEn: 'What type is "hello"?',
          optionsEn: ['String', '&str', 'str', 'char'],
          correctAnswer: 1,
          explanation: 'String literal "hello" มี type เป็น &str (string slice) ไม่ใช่ String',
          difficulty: 1,
          relatedModules: [10],
          timeEstimate: 8,
          explanationEn: 'String literal "hello" has the type &str (string slice), not String.',
        },
        {
          id: 'q10-2',
          type: 'multiple-choice',
          question: 'ฟังก์ชัน parameter ควรใช้ type อะไรสำหรับข้อความ?',
          options: [
            'String เสมอ',
            '&str เสมอ',
            '&str (ยืดหยุ่นกว่า รับทั้ง String และ &str)',
            '&String',
          ],
          questionEn: 'What type should function parameters use for text?',
          optionsEn: [
            'Always String',
            'Always &str',
            '&str (more flexible, accepts both String and &str)',
            '&String',
          ],
          correctAnswer: 2,
          explanation: 'ใช้ &str เป็น parameter เพราะรับทั้ง &String และ &str ได้ — เป็น Rust idiom',
          difficulty: 2,
          relatedModules: [10, 9],
          timeEstimate: 12,
          explanationEn: 'Use &str as a parameter because it accepts both &String and &str. This is a Rust idiom.',
        },
        {
          id: 'q10-3',
          type: 'code-completion',
          question: 'แปลง &str เป็น String:\n\nlet s: String = "hello".___();',
          questionEn: 'Convert &str to String:\n\nlet s: String = "hello".___();',
          correctAnswer: 'to_string',
          explanation: '.to_string() แปลง &str เป็น String / อีกวิธีคือ String::from("hello")',
          difficulty: 1,
          relatedModules: [10],
          timeEstimate: 8,
          explanationEn: '.to_string() converts &str to String. Another way is String::from("hello").',
        },
        {
          id: 'q10-4',
          type: 'true-false',
          question: 'format!("{}{}", a, b) จะ move ตัวแปร a และ b',
          questionEn: 'format!("{}{}", a, b) will move variables a and b',
          correctAnswer: 'false',
          explanation: 'format! ไม่ move ตัวแปร — มันแค่ borrow มาสร้าง String ใหม่',
          difficulty: 2,
          relatedModules: [10, 8, 9],
          timeEstimate: 10,
          explanationEn: 'format! does not move variables. It only borrows them to create a new String.',
        },
        {
          id: 'q10-5',
          type: 'multiple-choice',
          question: '(สะสม) "ก".len() ใน Rust ได้ค่าอะไร?',
          options: ['1', '2', '3', 'Error'],
          questionEn: '(Cumulative) What does "ก".len() return in Rust?',
          optionsEn: ['1', '2', '3', 'Error'],
          correctAnswer: 2,
          explanation: 'Rust String เป็น UTF-8 — ตัวอักษรไทย "ก" ใช้ 3 bytes ดังนั้น len() = 3',
          difficulty: 3,
          relatedModules: [3, 10],
          hints: ['len() นับ bytes ไม่ใช่ characters — UTF-8 ภาษาไทยใช้กี่ bytes?'],
          explanationEn: 'Rust String is UTF-8. Thai character "ก" uses 3 bytes so len() = 3.',
          hintsEn: ['len() counts bytes not characters. How many bytes does UTF-8 Thai use?'],
          timeEstimate: 15,
        },
      ],
      passingScore: 70,
      timeLimit: 300,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 11: Struct
  // ============================================================
  {
    id: 11,
    title: 'Structs',
    titleTh: 'Struct — สร้าง type ของตัวเอง',
    description: 'สร้าง data type ของตัวเอง — struct, methods, impl blocks',
    difficulty: 2,
    category: 'intermediate',
    prerequisites: [10],
    lessons: [
      {
        id: '11-1',
        title: 'Defining & Using Structs',
        content: `# Struct — กล่องข้อมูลที่เราออกแบบเอง

Struct เหมือนแม่พิมพ์สร้างข้อมูล — กำหนดว่าข้อมูลมีอะไรบ้าง แล้วสร้างจริงทีหลัง

เหมือนสร้าง class ในเกม RPG:
- กำหนดว่า Player มี name, hp, level
- แล้วสร้างตัวละครจริงจากแม่พิมพ์นั้น

## 3 ชนิด:
1. **Named struct** — มีชื่อ field (ใช้บ่อยสุด)
2. **Tuple struct** — ไม่มีชื่อ field
3. **Unit struct** — ไม่มี field เลย (ใช้ทำ marker)`,
        codeExamples: [
          {
            code: `// Named struct
struct Player {
    name: String,
    hp: i32,
    level: u32,
    is_alive: bool,
}

fn main() {
    // สร้าง instance
    let player1 = Player {
        name: String::from("DragonSlayer"),
        hp: 100,
        level: 1,
        is_alive: true,
    };

    println!("{} | HP: {} | Lv.{}", player1.name, player1.hp, player1.level);

    // Mutable struct
    let mut player2 = Player {
        name: String::from("ShadowMage"),
        hp: 80,
        level: 5,
        is_alive: true,
    };
    player2.hp -= 30;
    println!("{} HP: {}", player2.name, player2.hp);

    // Struct update syntax (copy ค่าจาก struct อื่น)
    let player3 = Player {
        name: String::from("CopyCat"),
        ..player2  // copy ที่เหลือจาก player2
    };
    println!("{} Lv.{}", player3.name, player3.level);
}`,
            explanation: 'struct คล้าย class ในภาษาอื่น — กำหนด field แล้วสร้าง instance / .. syntax copy field ที่เหลือ',
            explanationEn: 'struct is similar to class in other languages. Define fields then create instances. .. syntax copies remaining fields.',
            output: 'DragonSlayer | HP: 100 | Lv.1\nShadowMage HP: 50\nCopyCat Lv.5',
          },
          {
            code: `struct Player {
    name: String,
    hp: i32,
    max_hp: i32,
    attack: i32,
}

// impl block — เพิ่ม method ให้ struct
impl Player {
    // Associated function (constructor) — ไม่มี &self
    fn new(name: &str, attack: i32) -> Player {
        Player {
            name: String::from(name),
            hp: 100,
            max_hp: 100,
            attack,  // shorthand: field กับ param ชื่อเดียวกัน
        }
    }

    // Method — มี &self (ยืมอ่าน)
    fn is_alive(&self) -> bool {
        self.hp > 0
    }

    // Method — มี &mut self (ยืมแก้ไข)
    fn take_damage(&mut self, damage: i32) {
        self.hp = (self.hp - damage).max(0);
        if !self.is_alive() {
            println!("{} has been defeated!", self.name);
        }
    }

    fn heal(&mut self, amount: i32) {
        self.hp = (self.hp + amount).min(self.max_hp);
    }

    fn status(&self) {
        println!("[{}] HP: {}/{} ATK: {}",
            self.name, self.hp, self.max_hp, self.attack);
    }
}

fn main() {
    let mut hero = Player::new("Ferris", 50);
    hero.status();
    hero.take_damage(30);
    hero.status();
    hero.heal(20);
    hero.status();
}`,
            explanation: 'impl เพิ่ม method ให้ struct / &self = อ่านอย่างเดียว / &mut self = แก้ไขได้ / ไม่มี self = associated function',
            explanationEn: 'impl adds methods to a struct. &self = read only. &mut self = can modify. No self = associated function.',
            output: '[Ferris] HP: 100/100 ATK: 50\n[Ferris] HP: 70/100 ATK: 50\n[Ferris] HP: 90/100 ATK: 50',
          },
          {
            code: `// Tuple struct — ไม่มีชื่อ field
struct Color(u8, u8, u8);
struct Meters(f64);

// Derive traits อัตโนมัติ
#[derive(Debug, Clone)]
struct Monster {
    name: String,
    hp: i32,
    exp_reward: u32,
}

fn main() {
    let red = Color(255, 0, 0);
    println!("R:{} G:{} B:{}", red.0, red.1, red.2);

    let distance = Meters(42.5);
    println!("Distance: {:.1}m", distance.0);

    // Debug trait ทำให้ใช้ {:?} ได้
    let slime = Monster {
        name: String::from("Slime"),
        hp: 20,
        exp_reward: 5,
    };
    println!("{:?}", slime);

    // Clone trait ทำให้ clone ได้
    let slime2 = slime.clone();
    println!("Clone: {:?}", slime2);
}`,
            explanation: '#[derive(Debug, Clone)] ให้ compiler สร้าง trait implementation ให้อัตโนมัติ — ไม่ต้องเขียนเอง',
            explanationEn: '#[derive(Debug, Clone)] lets the compiler auto-generate trait implementations. No need to write them yourself.',
            output: 'R:255 G:0 B:0\nDistance: 42.5m\nMonster { name: "Slime", hp: 20, exp_reward: 5 }\nClone: Monster { name: "Slime", hp: 20, exp_reward: 5 }',
          },
        ],
        keyPoints: [
          'struct = custom data type ที่เราออกแบบเอง',
          'impl block เพิ่ม methods ให้ struct',
          '&self = อ่าน / &mut self = แก้ไข / ไม่มี self = constructor',
          '#[derive(Debug, Clone)] ให้ compiler สร้าง trait ให้',
          'Struct field ที่เป็นข้อความให้ใช้ String (owned)',
        ],
        keyPointsEn: [
          'struct = custom data type that you design',
          'impl block adds methods to a struct',
          '&self = read / &mut self = modify / no self = constructor',
          '#[derive(Debug, Clone)] lets the compiler generate traits',
          'Struct fields for text should use String (owned)',
        ],
        contentEn: `# Struct — Custom data boxes you design

Structs are like templates for data. Define what data a thing has, then create real instances later.

Like creating a character class in an RPG:
- Define that a Player has name, hp, level
- Then create real characters from that template

## 3 types:
1. **Named struct** — has named fields (used most often)
2. **Tuple struct** — no field names
3. **Unit struct** — no fields at all (used as markers)`,
        analogy: 'struct เหมือนฟอร์มสมัครเกม — กำหนดว่าต้องกรอกอะไรบ้าง (name, level, hp) / impl เหมือน skill tree — เพิ่มความสามารถให้ตัวละคร',
        analogyEn: 'struct is like a game registration form. It says what you need to fill in (name, level, hp). impl is like a skill tree. It adds abilities to the character.',
        funFact: 'Rust ไม่มี class หรือ inheritance เหมือน OOP ทั่วไป — ใช้ struct + trait แทน ซึ่งยืดหยุ่นกว่า!',
        funFactEn: 'Rust has no class or inheritance like traditional OOP. It uses struct + trait instead, which is more flexible!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q11-1',
          type: 'code-completion',
          question: 'สร้าง method ที่อ่านค่า hp:\n\nimpl Player {\n    fn get_hp(___) -> i32 {\n        self.hp\n    }\n}',
          questionEn: 'Create a method that reads hp:\n\nimpl Player {\n    fn get_hp(___) -> i32 {\n        self.hp\n    }\n}',
          correctAnswer: '&self',
          explanation: '&self = borrow ตัวเอง (อ่านอย่างเดียว) — ใช้เมื่อ method ไม่ต้องแก้ไข struct',
          difficulty: 1,
          relatedModules: [11, 9],
          timeEstimate: 10,
          explanationEn: '&self = borrow self (read only). Used when the method does not need to modify the struct.',
        },
        {
          id: 'q11-2',
          type: 'multiple-choice',
          question: 'Player::new("Ferris", 50) เรียกว่าอะไร?',
          options: ['method', 'associated function', 'static method', 'constructor'],
          questionEn: 'What is Player::new("Ferris", 50) called?',
          optionsEn: ['method', 'associated function', 'static method', 'constructor'],
          correctAnswer: 1,
          explanation: 'ฟังก์ชันใน impl ที่ไม่มี self parameter เรียกว่า associated function — เรียกผ่าน :: ไม่ใช่ .',
          difficulty: 2,
          relatedModules: [11],
          timeEstimate: 12,
          explanationEn: 'A function in impl without a self parameter is called an associated function. Called with :: not .',
        },
        {
          id: 'q11-3',
          type: 'true-false',
          question: 'Struct field ควรใช้ &str แทน String เพื่อประหยัด memory',
          questionEn: 'Struct fields should use &str instead of String to save memory',
          correctAnswer: 'false',
          explanation: 'Struct field ที่เป็นข้อความควรใช้ String (owned) เพราะ struct ต้องเป็นเจ้าของข้อมูล — ถ้าใช้ &str ต้องจัดการ lifetime',
          difficulty: 2,
          relatedModules: [10, 11],
          timeEstimate: 12,
          explanationEn: 'Struct text fields should use String (owned) because structs need to own their data. Using &str requires managing lifetimes.',
        },
        {
          id: 'q11-4',
          type: 'multiple-choice',
          question: '#[derive(Debug)] ทำอะไร?',
          options: [
            'เปิด debug mode ให้โปรแกรม',
            'ให้ compiler สร้าง Debug trait ให้ struct อัตโนมัติ เพื่อใช้ {:?} ได้',
            'เพิ่ม breakpoint ให้ struct',
            'ทำให้ struct แสดง error ได้',
          ],
          questionEn: 'What does #[derive(Debug)] do?',
          optionsEn: [
            'Enables debug mode for the program',
            'Lets the compiler auto-generate the Debug trait for the struct so {:?} works',
            'Adds a breakpoint to the struct',
            'Makes the struct show errors',
          ],
          correctAnswer: 1,
          explanation: 'derive ให้ compiler สร้าง trait implementation อัตโนมัติ — Debug ทำให้ println!("{:?}", x) ใช้ได้',
          difficulty: 1,
          relatedModules: [11],
          timeEstimate: 10,
          explanationEn: 'derive lets the compiler auto-generate trait implementations. Debug makes println!("{:?}", x) work.',
        },
        {
          id: 'q11-5',
          type: 'code-completion',
          question: 'เติม method ที่แก้ไข struct:\n\nimpl Player {\n    fn take_damage(___ self, dmg: i32) {\n        self.hp -= dmg;\n    }\n}',
          questionEn: 'Fill in a method that modifies the struct:\n\nimpl Player {\n    fn take_damage(___ self, dmg: i32) {\n        self.hp -= dmg;\n    }\n}',
          correctAnswer: '&mut',
          explanation: '&mut self = mutable borrow ตัวเอง — ใช้เมื่อ method ต้องแก้ไข field ของ struct',
          difficulty: 1,
          relatedModules: [11, 9],
          timeEstimate: 10,
          explanationEn: '&mut self = mutable borrow of self. Used when the method needs to modify struct fields.',
        },
        {
          id: 'q11-6',
          type: 'multiple-choice',
          question: '(สะสม) โค้ดนี้มีปัญหาอะไร?\n\nstruct Player { name: String, hp: i32 }\nlet p = Player { name: String::from("A"), hp: 100 };\nlet p2 = Player { name: String::from("B"), ..p };\nprintln!("{}", p.hp);',
          options: [
            'ใช้ได้ปกติ ไม่มีปัญหา',
            'p.hp ยังใช้ได้เพราะ i32 เป็น Copy แต่ p.name ใช้ไม่ได้เพราะ String ถูก move',
            'p ถูก move ทั้งหมด',
            'Compile error เพราะ .. syntax ใช้ไม่ได้',
          ],
          questionEn: '(Cumulative) What is wrong with this code?\n\nstruct Player { name: String, hp: i32 }\nlet p = Player { name: String::from("A"), hp: 100 };\nlet p2 = Player { name: String::from("B"), ..p };\nprintln!("{}", p.hp);',
          optionsEn: [
            'Works fine, no problem',
            'p.hp still works because i32 is Copy, but p.name cannot be used because String was moved',
            'p is completely moved',
            'Compile error because .. syntax does not work',
          ],
          correctAnswer: 0,
          explanation: 'p.name ถูก replace ด้วย String::from("B") ใน p2 / p.hp ถูก copy (i32 เป็น Copy) — ดังนั้น println!("{}", p.hp) ใช้ได้! แต่ p.name ใช้ไม่ได้',
          difficulty: 3,
          relatedModules: [8, 9, 10, 11],
          hints: ['ดูว่า ..p copy field อะไร / field ไหน String (move) field ไหน i32 (copy)'],
          explanationEn: 'p.name is replaced by String::from("B") in p2. p.hp is copied (i32 is Copy). So println!("{}", p.hp) works! But p.name cannot be used.',
          hintsEn: ['Look at what ..p copies. Which fields are String (move) and which are i32 (copy)?'],
          timeEstimate: 25,
        },
      ],
      passingScore: 70,
      timeLimit: 360,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 12: Enum
  // ============================================================
  {
    id: 12,
    title: 'Enums',
    titleTh: 'Enum — ตัวเลือกที่ชัดเจน',
    description: 'Enum, variants, Option<T>, Result<T,E> — ระบบ type ที่ทรงพลังของ Rust',
    difficulty: 2,
    category: 'intermediate',
    prerequisites: [11],
    lessons: [
      {
        id: '12-1',
        title: 'Enum พื้นฐาน + Option & Result',
        content: `# Enum — เลือกได้อย่างเดียว

Enum (enumeration) คือ type ที่มี "ตัวเลือก" หลายแบบ แต่ ณ เวลาหนึ่งเป็นได้แค่แบบเดียว

เหมือนสถานะตัวละคร: Standing | Running | Jumping | Dead — เป็นได้ทีละสถานะ

## Option<T> — มีหรือไม่มี
Rust ไม่มี null! ใช้ Option แทน:
- \`Some(value)\` — มีค่า
- \`None\` — ไม่มีค่า

## Result<T, E> — สำเร็จหรือ error
- \`Ok(value)\` — สำเร็จ
- \`Err(error)\` — error`,
        codeExamples: [
          {
            code: `// Enum พื้นฐาน
enum Weapon {
    Sword,
    Bow,
    Staff,
    Fist,
}

// Enum กับ data
enum Attack {
    Physical { damage: i32 },
    Magic { damage: i32, mana_cost: i32 },
    Heal(i32),
    Flee,
}

fn describe_attack(atk: &Attack) {
    match atk {
        Attack::Physical { damage } => println!("โจมตีกายภาพ: {} dmg", damage),
        Attack::Magic { damage, mana_cost } => {
            println!("เวทมนตร์: {} dmg (ใช้ {} MP)", damage, mana_cost)
        }
        Attack::Heal(amount) => println!("ฮีล: +{} HP", amount),
        Attack::Flee => println!("หนี!"),
    }
}

fn main() {
    let my_weapon = Weapon::Sword;
    let my_attack = Attack::Magic { damage: 80, mana_cost: 30 };
    describe_attack(&my_attack);
    describe_attack(&Attack::Heal(50));
}`,
            explanation: 'Enum variant เก็บ data ได้ด้วย — ทรงพลังกว่า enum ในภาษาอื่นมาก',
            explanationEn: 'Enum variants can hold data too. Much more powerful than enums in other languages.',
            output: 'เวทมนตร์: 80 dmg (ใช้ 30 MP)\nฮีล: +50 HP',
          },
          {
            code: `fn find_player(id: u32) -> Option<String> {
    match id {
        1 => Some(String::from("Ferris")),
        2 => Some(String::from("Crabby")),
        _ => None,  // ไม่เจอ
    }
}

fn divide(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        Err(String::from("หารด้วย 0 ไม่ได้!"))
    } else {
        Ok(a / b)
    }
}

fn main() {
    // Option
    match find_player(1) {
        Some(name) => println!("เจอ: {}", name),
        None => println!("ไม่เจอ!"),
    }

    // unwrap_or — ค่า default ถ้า None
    let name = find_player(99).unwrap_or(String::from("Unknown"));
    println!("Player: {}", name);

    // Result
    match divide(10.0, 3.0) {
        Ok(result) => println!("10 / 3 = {:.2}", result),
        Err(e) => println!("Error: {}", e),
    }
}`,
            explanation: 'Option = มีหรือไม่มี (แทน null) / Result = สำเร็จหรือ error — Rust บังคับให้จัดการทุกกรณี',
            explanationEn: 'Option = has or does not have (replaces null). Result = success or error. Rust forces you to handle every case.',
            output: 'เจอ: Ferris\nPlayer: Unknown\n10 / 3 = 3.33',
          },
          {
            code: `fn main() {
    // if let — จัดการเฉพาะ case ที่สนใจ
    let item: Option<&str> = Some("Legendary Sword");

    if let Some(name) = item {
        println!("ได้ไอเทม: {}!", name);
    }

    // method ของ Option
    let hp: Option<i32> = Some(100);
    let no_hp: Option<i32> = None;

    println!("{}", hp.unwrap());            // 100 (panic ถ้า None!)
    println!("{}", hp.unwrap_or(0));        // 100
    println!("{}", no_hp.unwrap_or(0));     // 0
    println!("{}", hp.is_some());           // true
    println!("{}", no_hp.is_none());        // true

    // map — transform ค่าข้างใน
    let doubled = hp.map(|x| x * 2);
    println!("{:?}", doubled);  // Some(200)
}`,
            explanation: 'if let ใช้ตรวจแค่ case เดียว ไม่ต้อง match ทั้งหมด / .map() transform ค่าข้างใน Option',
            explanationEn: 'if let checks just one case, no need to match everything. .map() transforms the value inside Option.',
            output: 'ได้ไอเทม: Legendary Sword!\n100\n100\n0\ntrue\ntrue\nSome(200)',
          },
        ],
        keyPoints: [
          'Enum = type ที่เป็นได้หลายแบบ แต่ทีละแบบเดียว',
          'Enum variant เก็บ data ได้',
          'Option<T> = Some(T) | None (แทน null)',
          'Result<T,E> = Ok(T) | Err(E) (แทน exception)',
          'if let ใช้ destructure เฉพาะ case ที่สนใจ',
        ],
        keyPointsEn: [
          'Enum = a type that can be one of several variants, but only one at a time',
          'Enum variants can hold data',
          'Option<T> = Some(T) | None (replaces null)',
          'Result<T,E> = Ok(T) | Err(E) (replaces exceptions)',
          'if let destructures only the case you care about',
        ],
        contentEn: `# Enum — Choose one

Enum (enumeration) is a type with multiple "variants" but at any time can only be one variant.

Like a character status: Standing | Running | Jumping | Dead. Can only be one at a time.

## Option<T> — Has or does not have
Rust has no null! Uses Option instead:
- \`Some(value)\` — has a value
- \`None\` — no value

## Result<T, E> — Success or error
- \`Ok(value)\` — success
- \`Err(error)\` — error`,
        analogy: 'Enum เหมือนตู้หยอดเหรียญ gacha — ผลที่ออกมาเป็นได้หลายแบบ (SSR, SR, R, N) แต่ทีละครั้งได้แค่แบบเดียว / Option เหมือนกล่องที่อาจมีของหรือว่างเปล่า',
        analogyEn: 'Enum is like a gacha machine. The result can be many types (SSR, SR, R, N) but only one each time. Option is like a box that may have something or be empty.',
        funFact: 'Rust ไม่มี null/nil/undefined เลย! Tony Hoare (คนสร้าง null) เรียก null ว่า "billion-dollar mistake" ของเขาเอง',
        funFactEn: 'Rust has no null/nil/undefined at all! Tony Hoare (who created null) called null his "billion-dollar mistake."',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q12-1',
          type: 'multiple-choice',
          question: 'Rust ใช้อะไรแทน null?',
          options: ['nil', 'undefined', 'Option<T>', 'void'],
          questionEn: 'What does Rust use instead of null?',
          optionsEn: ['nil', 'undefined', 'Option<T>', 'void'],
          correctAnswer: 2,
          explanation: 'Rust ไม่มี null — ใช้ Option<T> ที่เป็น Some(value) หรือ None แทน',
          difficulty: 1,
          relatedModules: [12],
          timeEstimate: 8,
          explanationEn: 'Rust has no null. It uses Option<T> which is Some(value) or None instead.',
        },
        {
          id: 'q12-2',
          type: 'code-completion',
          question: 'ตรวจ Option ด้วย if let:\n\nlet x: Option<i32> = Some(42);\n___ let Some(val) = x {\n    println!("{}", val);\n}',
          questionEn: 'Check Option with if let:\n\nlet x: Option<i32> = Some(42);\n___ let Some(val) = x {\n    println!("{}", val);\n}',
          correctAnswer: 'if',
          explanation: 'if let Some(val) = x ทำให้เข้า block เฉพาะเมื่อ x เป็น Some',
          difficulty: 1,
          relatedModules: [12],
          timeEstimate: 8,
          explanationEn: 'if let Some(val) = x enters the block only when x is Some.',
        },
        {
          id: 'q12-3',
          type: 'multiple-choice',
          question: 'Result<String, Error> ที่สำเร็จจะเป็น variant ไหน?',
          options: ['Some(String)', 'Ok(String)', 'Success(String)', 'Value(String)'],
          questionEn: 'A successful Result<String, Error> will be which variant?',
          optionsEn: ['Some(String)', 'Ok(String)', 'Success(String)', 'Value(String)'],
          correctAnswer: 1,
          explanation: 'Result ที่สำเร็จ = Ok(value) / ที่ error = Err(error)',
          difficulty: 1,
          relatedModules: [12],
          timeEstimate: 8,
          explanationEn: 'Successful Result = Ok(value). Error = Err(error).',
        },
        {
          id: 'q12-4',
          type: 'true-false',
          question: 'Enum variant ใน Rust เก็บ data ได้ เช่น Attack::Magic { damage: 50, cost: 20 }',
          questionEn: 'Enum variants in Rust can hold data like Attack::Magic { damage: 50, cost: 20 }',
          correctAnswer: 'true',
          explanation: 'Rust enum ทรงพลังมาก — variant เก็บ named fields, tuple data, หรือไม่มี data เลยก็ได้',
          difficulty: 1,
          relatedModules: [12],
          timeEstimate: 8,
          explanationEn: 'Rust enums are very powerful. Variants can hold named fields, tuple data, or no data at all.',
        },
        {
          id: 'q12-5',
          type: 'multiple-choice',
          question: '(สะสม) unwrap() บน None จะเกิดอะไร?',
          options: ['return 0', 'return empty string', 'panic! (โปรแกรม crash)', 'return None'],
          questionEn: '(Cumulative) What happens when you unwrap() on None?',
          optionsEn: ['return 0', 'return empty string', 'panic! (program crashes)', 'return None'],
          correctAnswer: 2,
          explanation: 'unwrap() บน None จะ panic! (crash) — ควรใช้ unwrap_or(), match, หรือ if let แทน',
          difficulty: 2,
          relatedModules: [4, 12],
          timeEstimate: 10,
          explanationEn: 'unwrap() on None will panic! (crash). Use unwrap_or(), match, or if let instead.',
        },
        {
          id: 'q12-6',
          type: 'code-completion',
          question: 'ใช้ Option method ให้ค่า default:\n\nlet hp: Option<i32> = None;\nlet value = hp.___(100);',
          questionEn: 'Use an Option method for a default value:\n\nlet hp: Option<i32> = None;\nlet value = hp.___(100);',
          correctAnswer: 'unwrap_or',
          explanation: 'unwrap_or(default) ให้ค่า default ถ้าเป็น None — ปลอดภัยกว่า unwrap()',
          difficulty: 1,
          relatedModules: [12],
          timeEstimate: 10,
          explanationEn: 'unwrap_or(default) gives the default value if None. Safer than unwrap().',
        },
      ],
      passingScore: 70,
      timeLimit: 300,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 13: Pattern Matching
  // ============================================================
  {
    id: 13,
    title: 'Pattern Matching',
    titleTh: 'Pattern Matching ขั้นเทพ',
    description: 'match, if let, while let, destructuring — ใช้ pattern matching แบบมือโปร',
    difficulty: 2,
    category: 'intermediate',
    prerequisites: [12],
    lessons: [
      {
        id: '13-1',
        title: 'Advanced Pattern Matching',
        content: `# Pattern Matching — ทุกที่ใน Rust

Pattern matching ไม่ได้มีแค่ใน match! ใช้ได้ทุกที่ที่ "แกะ" ข้อมูล

## ที่ใช้ pattern ได้:
- \`match\` — เทียบหลาย pattern
- \`if let\` — เทียบ pattern เดียว
- \`while let\` — วนจนไม่ match
- \`let\` — destructure ตอนประกาศตัวแปร
- \`for\` — destructure ใน loop
- function parameters

## Pattern ที่มีประโยชน์:
- \`_\` — ไม่สน (wildcard)
- \`..\` — ไม่สนที่เหลือ
- \`@\` — bind ค่าพร้อม match
- Guard — เงื่อนไขเพิ่มเติม`,
        codeExamples: [
          {
            code: `#[derive(Debug)]
struct Player {
    name: String,
    hp: i32,
    level: u32,
}

fn main() {
    let player = Player {
        name: String::from("Ferris"),
        hp: 42,
        level: 10,
    };

    // Destructure struct ใน let
    let Player { name, hp, level } = &player;
    println!("{} HP:{} Lv:{}", name, hp, level);

    // Destructure ใน match กับ guard
    match &player {
        Player { hp, .. } if *hp <= 0 => println!("Dead!"),
        Player { hp, .. } if *hp < 30 => println!("Critical!"),
        Player { name, hp, .. } => println!("{}: {} HP", name, hp),
    }

    // Destructure tuple
    let (x, y, z) = (1, 2, 3);
    println!("{} {} {}", x, y, z);

    // Destructure array
    let [first, second, ..] = [10, 20, 30, 40, 50];
    println!("First two: {} {}", first, second);
}`,
            explanation: 'Pattern matching ใช้ได้ทั้งใน let, match, if let / .. คือ "ไม่สนที่เหลือ" / guard (if) เพิ่มเงื่อนไข',
            explanationEn: 'Pattern matching works in let, match, if let. .. means "ignore the rest." Guard (if) adds conditions.',
            output: 'Ferris HP:42 Lv:10\nFerris: 42 HP\n1 2 3\nFirst two: 10 20',
          },
          {
            code: `fn main() {
    // while let — วนจนไม่ match
    let mut stack = vec![1, 2, 3, 4, 5];
    while let Some(top) = stack.pop() {
        println!("pop: {}", top);
    }
    println!("stack empty!");

    // @ binding — bind ค่าพร้อม match
    let score = 85;
    match score {
        s @ 90..=100 => println!("เกรด A ({})", s),
        s @ 80..=89  => println!("เกรด B ({})", s),
        s @ 70..=79  => println!("เกรด C ({})", s),
        s            => println!("ต่ำกว่า C ({})", s),
    }

    // Nested pattern
    let data: Option<Result<i32, String>> = Some(Ok(42));
    if let Some(Ok(value)) = data {
        println!("Nested: {}", value);
    }
}`,
            explanation: 'while let วนจนไม่ match / @ bind ค่าพร้อม match / nested pattern แกะหลายชั้นได้',
            explanationEn: 'while let loops until no match. @ binds a value while matching. Nested patterns can unwrap multiple layers.',
            output: 'pop: 5\npop: 4\npop: 3\npop: 2\npop: 1\nstack empty!\nเกรด B (85)\nNested: 42',
          },
          {
            code: `// Pattern ใน function parameter
fn print_coordinates(&(x, y): &(i32, i32)) {
    println!("({}, {})", x, y);
}

// matches! macro — ตรวจ pattern ได้ค่า bool
fn is_letter(c: char) -> bool {
    matches!(c, 'a'..='z' | 'A'..='Z')
}

fn main() {
    let point = (10, 20);
    print_coordinates(&point);

    println!("'A' is letter: {}", is_letter('A'));
    println!("'5' is letter: {}", is_letter('5'));

    // Destructure ใน for
    let scores = vec![("BM", 95), ("Nat", 88), ("Ferris", 100)];
    for (name, score) in &scores {
        println!("{}: {}", name, score);
    }
}`,
            explanation: 'Pattern ใช้ได้แม้ใน function parameter / matches! macro ตรวจ pattern ให้ค่า bool',
            explanationEn: 'Patterns work even in function parameters. matches! macro checks a pattern and returns bool.',
            output: '(10, 20)\n\'A\' is letter: true\n\'5\' is letter: false\nBM: 95\nNat: 88\nFerris: 100',
          },
        ],
        keyPoints: [
          'Pattern matching ใช้ได้ทุกที่: match, if let, while let, let, for',
          '_ = wildcard, .. = ไม่สนที่เหลือ',
          '@ bind ค่าพร้อม match pattern',
          'Guard (if) เพิ่มเงื่อนไขใน match arm',
          'matches! macro ให้ค่า bool',
        ],
        keyPointsEn: [
          'Pattern matching works everywhere: match, if let, while let, let, for',
          '_ = wildcard, .. = ignore the rest',
          '@ binds a value while matching a pattern',
          'Guard (if) adds conditions to match arms',
          'matches! macro returns bool',
        ],
        contentEn: `# Pattern Matching — Everywhere in Rust

Pattern matching is not just in match! You can use it everywhere you "unwrap" data.

## Where you can use patterns:
- \`match\` — compare multiple patterns
- \`if let\` — compare one pattern
- \`while let\` — loop until no match
- \`let\` — destructure when declaring variables
- \`for\` — destructure in loops
- function parameters

## Useful patterns:
- \`_\` — do not care (wildcard)
- \`..\` — do not care about the rest
- \`@\` — bind a value while matching
- Guard — extra conditions`,
        analogy: 'Pattern matching เหมือนเครื่อง X-ray กระเป๋า — สแกนดูข้างในว่ามีอะไร แล้วจัดการตามสิ่งที่เจอ',
        analogyEn: 'Pattern matching is like an X-ray machine for luggage. Scan what is inside and handle it based on what you find.',
        funFact: 'Rust compiler ตรวจว่า pattern ครอบคลุมทุกกรณีหรือยัง — ถ้าลืม case จะบอกเลยว่า case ไหนหายไป!',
        funFactEn: 'The Rust compiler checks if patterns cover every case. If you forget a case, it tells you exactly which one is missing!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q13-1',
          type: 'code-completion',
          question: 'Destructure struct:\n\nlet Player { name, ___ } = &player;',
          questionEn: 'Destructure struct:\n\nlet Player { name, ___ } = &player;',
          correctAnswer: '..',
          explanation: '.. หมายถึง "ไม่สน field ที่เหลือ" — ไม่ต้อง destructure ทุก field',
          difficulty: 1,
          relatedModules: [13, 11],
          timeEstimate: 10,
          explanationEn: '.. means "ignore the remaining fields." You do not need to destructure every field.',
        },
        {
          id: 'q13-2',
          type: 'multiple-choice',
          question: 'while let Some(x) = stack.pop() ทำอะไร?',
          options: [
            'วน loop ครั้งเดียว',
            'วนจน stack ว่าง (pop() return None)',
            'Error เพราะ while ใช้กับ bool เท่านั้น',
            'วนไม่จบ',
          ],
          questionEn: 'What does while let Some(x) = stack.pop() do?',
          optionsEn: [
            'Loops once',
            'Loops until stack is empty (pop() returns None)',
            'Error because while only works with bool',
            'Loops forever',
          ],
          correctAnswer: 1,
          explanation: 'while let วนจนไม่ match pattern — เมื่อ pop() return None จะหยุดวน',
          difficulty: 2,
          relatedModules: [13, 12, 6],
          timeEstimate: 12,
          explanationEn: 'while let loops until the pattern does not match. When pop() returns None, the loop stops.',
        },
        {
          id: 'q13-3',
          type: 'code-completion',
          question: 'Bind ค่าพร้อม match:\n\nmatch score {\n    s ___ 90..=100 => println!("A: {}", s),\n    _ => {}\n}',
          questionEn: 'Bind a value while matching:\n\nmatch score {\n    s ___ 90..=100 => println!("A: {}", s),\n    _ => {}\n}',
          correctAnswer: '@',
          explanation: '@ (at sign) bind ค่าที่ match ให้ตัวแปร — ใช้เมื่อต้องการทั้ง match range และใช้ค่า',
          difficulty: 2,
          relatedModules: [13],
          timeEstimate: 12,
          explanationEn: '@ (at sign) binds the matched value to a variable. Use when you need both the range match and the value.',
        },
        {
          id: 'q13-4',
          type: 'true-false',
          question: 'if let ใช้ destructure ค่าจาก Option ได้โดยไม่ต้อง match ทั้งหมด',
          questionEn: 'if let can destructure values from Option without matching everything',
          correctAnswer: 'true',
          explanation: 'if let Some(x) = option { ... } จะทำเฉพาะเมื่อ option เป็น Some — ไม่ต้องเขียน None case',
          difficulty: 1,
          relatedModules: [13, 12],
          timeEstimate: 8,
          explanationEn: 'if let Some(x) = option { ... } runs only when option is Some. No need to write the None case.',
        },
        {
          id: 'q13-5',
          type: 'multiple-choice',
          question: '(สะสม) matches!(c, \'a\'..=\'z\' | \'A\'..=\'Z\') return อะไร?',
          options: ['Option<bool>', 'Result<bool, Error>', 'bool', 'char'],
          questionEn: '(Cumulative) What does matches!(c, \'a\'..=\'z\' | \'A\'..=\'Z\') return?',
          optionsEn: ['Option<bool>', 'Result<bool, Error>', 'bool', 'char'],
          correctAnswer: 2,
          explanation: 'matches! macro return bool — true ถ้า match pattern, false ถ้าไม่',
          difficulty: 2,
          relatedModules: [5, 12, 13],
          timeEstimate: 10,
          explanationEn: 'matches! macro returns bool. true if it matches the pattern, false if not.',
        },
      ],
      passingScore: 70,
      timeLimit: 300,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 14: Error Handling
  // ============================================================
  {
    id: 14,
    title: 'Error Handling',
    titleTh: 'การจัดการ Error',
    description: '?, unwrap, expect, custom errors — จัดการ error แบบ Rust',
    difficulty: 2,
    category: 'intermediate',
    prerequisites: [13],
    lessons: [
      {
        id: '14-1',
        title: 'Error Handling แบบ Rust',
        content: `# Error Handling — Rust ไม่มี try/catch!

Rust ใช้ Result<T, E> จัดการ error แทน exception:
- ทุก error ต้องถูกจัดการ — ไม่มี "ลืม catch"
- compiler บังคับ — ไม่จัดการไม่ได้

## วิธีจัดการ:
1. **match** — จัดการทุกกรณีเอง
2. **unwrap()** — เอาค่ามา หรือ panic (crash)
3. **expect("msg")** — เหมือน unwrap แต่มี error message
4. **?** operator — ส่ง error ต่อให้คนเรียก (ใช้บ่อยสุด!)
5. **unwrap_or(default)** — ใช้ค่า default ถ้า error

## ? operator — ยอดฮิต
\`?\` คือ shorthand ที่พอเจอ Err จะ return error ออกจากฟังก์ชันทันที`,
        codeExamples: [
          {
            code: `use std::num::ParseIntError;

// ? operator — propagate error
fn parse_and_double(input: &str) -> Result<i32, ParseIntError> {
    let num = input.trim().parse::<i32>()?;  // ถ้า Err จะ return ทันที
    Ok(num * 2)
}

fn main() {
    // วิธีต่างๆ ในการจัดการ Result
    let good = parse_and_double("21");
    let bad = parse_and_double("abc");

    // match
    match good {
        Ok(n) => println!("Good: {}", n),
        Err(e) => println!("Error: {}", e),
    }

    // unwrap_or
    println!("Bad: {}", bad.unwrap_or(-1));

    // is_ok / is_err
    println!("21 is valid: {}", parse_and_double("21").is_ok());
    println!("abc is error: {}", parse_and_double("abc").is_err());
}`,
            explanation: '? ส่ง error ต่อให้ caller จัดการ — สะอาดกว่า match ทุก Result เอง',
            explanationEn: '? passes the error to the caller to handle. Cleaner than matching every Result yourself.',
            output: 'Good: 42\nBad: -1\n21 is valid: true\nabc is error: true',
          },
          {
            code: `use std::io;
use std::fs;

// chain ? หลายอัน
fn read_level_from_file(path: &str) -> Result<i32, Box<dyn std::error::Error>> {
    let content = fs::read_to_string(path)?;    // อ่านไฟล์
    let level = content.trim().parse::<i32>()?;  // แปลงเป็นเลข
    Ok(level)
}

fn main() {
    match read_level_from_file("level.txt") {
        Ok(level) => println!("Level: {}", level),
        Err(e) => println!("Error: {}", e),
    }

    // map_err — แปลง error type
    let result: Result<i32, String> = "abc".parse::<i32>()
        .map_err(|e| format!("แปลงไม่ได้: {}", e));
    println!("{:?}", result);

    // and_then — chain Result
    let result = "42".parse::<i32>()
        .and_then(|n| if n > 0 { Ok(n) } else { Err("ต้องมากกว่า 0".parse().unwrap()) });
    println!("{:?}", result);
}`,
            explanation: 'Box<dyn std::error::Error> รองรับ error หลาย type / ? ใช้ chain หลายอันได้',
            explanationEn: 'Box<dyn std::error::Error> supports multiple error types. ? can be chained multiple times.',
            output: 'Error: No such file or directory (os error 2)\nErr("แปลงไม่ได้: invalid digit found in string")\nOk(42)',
          },
          {
            code: `// Custom Error type
#[derive(Debug)]
enum GameError {
    NotEnoughMana(i32),
    PlayerDead,
    InvalidTarget(String),
}

impl std::fmt::Display for GameError {
    fn fmt(&self, f: &mut std::fmt::Formatter) -> std::fmt::Result {
        match self {
            GameError::NotEnoughMana(need) =>
                write!(f, "MP ไม่พอ! ต้องการ {} MP", need),
            GameError::PlayerDead =>
                write!(f, "ตัวละครตายแล้ว ทำอะไรไม่ได้!"),
            GameError::InvalidTarget(name) =>
                write!(f, "เป้าหมาย '{}' ไม่ถูกต้อง", name),
        }
    }
}

fn cast_spell(mana: i32, cost: i32, alive: bool) -> Result<i32, GameError> {
    if !alive { return Err(GameError::PlayerDead); }
    if mana < cost { return Err(GameError::NotEnoughMana(cost)); }
    Ok(mana - cost)
}

fn main() {
    match cast_spell(20, 50, true) {
        Ok(remaining) => println!("ร่ายสำเร็จ! MP เหลือ {}", remaining),
        Err(e) => println!("ร่ายไม่ได้: {}", e),
    }
}`,
            explanation: 'Custom error enum ทำให้ error message ชัดเจน — แต่ละ variant อธิบาย error case ต่างกัน',
            explanationEn: 'Custom error enum makes error messages clear. Each variant describes a different error case.',
            output: 'ร่ายไม่ได้: MP ไม่พอ! ต้องการ 50 MP',
          },
        ],
        keyPoints: [
          '? operator ส่ง error ต่อให้ caller (ใช้บ่อยสุด)',
          'unwrap/expect = crash ถ้า error (ใช้เฉพาะ prototype)',
          'unwrap_or(default) ปลอดภัย — ใช้ค่า default',
          'Box<dyn Error> รองรับหลาย error type',
          'Custom error enum ทำให้ error ชัดเจนและจัดการง่าย',
        ],
        keyPointsEn: [
          '? operator passes errors to the caller (most commonly used)',
          'unwrap/expect = crash on error (only use for prototyping)',
          'unwrap_or(default) is safe. Uses the default value',
          'Box<dyn Error> supports multiple error types',
          'Custom error enum makes errors clear and easy to handle',
        ],
        contentEn: `# Error Handling — Rust has no try/catch!

Rust uses Result<T, E> for error handling instead of exceptions:
- Every error must be handled. No "forgot to catch"
- The compiler enforces it. You cannot skip it

## Ways to handle errors:
1. **match** — handle every case yourself
2. **unwrap()** — get the value or panic (crash)
3. **expect("msg")** — like unwrap but with an error message
4. **?** operator — pass the error to the caller (used most often!)
5. **unwrap_or(default)** — use a default value on error

## ? operator — The fan favorite
\`?\` is a shorthand. When it hits an Err, it returns the error from the function immediately.`,
        analogy: '? เหมือนบอกหัวหน้า "ถ้ามีปัญหา ผมส่งต่อให้พี่จัดการนะ" / unwrap เหมือน "ผมมั่นใจว่าไม่มีปัญหา ถ้ามีก็ระเบิด" / match เหมือน "ผมจัดการทุกกรณีเอง"',
        analogyEn: '? is like telling your boss "if there is a problem, I will pass it to you." unwrap is like "I am sure there is no problem. If there is, I will explode." match is like "I handle every case myself."',
        funFact: 'ทีม Rust เคยพิจารณาจะมี exception/try-catch แต่สุดท้ายเลือก Result + ? เพราะบังคับให้จัดการ error ทุกจุด ไม่มี "ลืม catch"!',
        funFactEn: 'The Rust team once considered adding exceptions/try-catch but chose Result + ? because it forces you to handle errors at every point. No "forgot to catch"!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q14-1',
          type: 'multiple-choice',
          question: '? operator ทำอะไร?',
          options: [
            'ตรวจว่าเป็น None หรือไม่',
            'ถ้า Ok ดึงค่าออก / ถ้า Err return error ออกจากฟังก์ชัน',
            'เหมือน try/catch',
            'แปลง type อัตโนมัติ',
          ],
          questionEn: 'What does the ? operator do?',
          optionsEn: [
            'Checks if it is None',
            'If Ok, extracts the value / if Err, returns the error from the function',
            'Same as try/catch',
            'Converts types automatically',
          ],
          correctAnswer: 1,
          explanation: '? = ถ้า Ok จะ unwrap ค่า / ถ้า Err จะ return Err ออกจากฟังก์ชันทันที',
          difficulty: 1,
          relatedModules: [14],
          timeEstimate: 10,
          explanationEn: '? = if Ok, unwraps the value. If Err, returns Err from the function immediately.',
        },
        {
          id: 'q14-2',
          type: 'true-false',
          question: 'ใช้ ? ใน fn main() ได้เลยโดยไม่ต้องเปลี่ยน return type',
          questionEn: 'You can use ? in fn main() without changing the return type',
          correctAnswer: 'false',
          explanation: 'main() ปกติ return () — ถ้าจะใช้ ? ต้องเปลี่ยนเป็น fn main() -> Result<(), Error>',
          difficulty: 2,
          relatedModules: [14, 7],
          timeEstimate: 12,
          explanationEn: 'main() normally returns (). To use ?, you must change it to fn main() -> Result<(), Error>.',
        },
        {
          id: 'q14-3',
          type: 'multiple-choice',
          question: 'อันไหนปลอดภัยที่สุด?',
          options: [
            'unwrap()',
            'expect("error")',
            'unwrap_or(default)',
            'panic!("error")',
          ],
          questionEn: 'Which is the safest?',
          optionsEn: [
            'unwrap()',
            'expect("error")',
            'unwrap_or(default)',
            'panic!("error")',
          ],
          correctAnswer: 2,
          explanation: 'unwrap_or(default) ไม่ crash ไม่ว่ากรณีไหน — ใช้ค่า default ถ้า error',
          difficulty: 1,
          relatedModules: [14, 12],
          timeEstimate: 10,
          explanationEn: 'unwrap_or(default) never crashes. It uses the default value on error.',
        },
        {
          id: 'q14-4',
          type: 'code-completion',
          question: 'ใช้ ? operator:\n\nfn read(path: &str) -> Result<String, std::io::Error> {\n    let content = std::fs::read_to_string(path)___;\n    Ok(content)\n}',
          questionEn: 'Use the ? operator:\n\nfn read(path: &str) -> Result<String, std::io::Error> {\n    let content = std::fs::read_to_string(path)___;\n    Ok(content)\n}',
          correctAnswer: '?',
          explanation: '? หลัง read_to_string(path) จะ unwrap ค่า Ok หรือ return Err ทันที',
          difficulty: 1,
          relatedModules: [14],
          timeEstimate: 10,
          explanationEn: '? after read_to_string(path) unwraps the Ok value or returns Err immediately.',
        },
        {
          id: 'q14-5',
          type: 'multiple-choice',
          question: '(สะสม) ทำไม Rust เลือกใช้ Result แทน try/catch?',
          options: [
            'เพราะ try/catch ช้ากว่า',
            'เพราะ Result บังคับให้จัดการ error ทุกจุด — ไม่มี "ลืม catch"',
            'เพราะ Rust ไม่มี exception เพราะเขียนยาก',
            'ไม่มีเหตุผลพิเศษ',
          ],
          questionEn: '(Cumulative) Why did Rust choose Result instead of try/catch?',
          optionsEn: [
            'Because try/catch is slower',
            'Because Result forces error handling at every point. No "forgot to catch"',
            'Because Rust has no exceptions because they are hard to write',
            'No special reason',
          ],
          correctAnswer: 1,
          explanation: 'Result เป็นส่วนหนึ่งของ type system — compiler บังคับให้จัดการ ไม่จัดการไม่ได้',
          difficulty: 2,
          relatedModules: [1, 12, 14],
          timeEstimate: 15,
          explanationEn: 'Result is part of the type system. The compiler forces you to handle it. You cannot skip it.',
        },
        {
          id: 'q14-6',
          type: 'true-false',
          question: 'expect("msg") กับ unwrap() ต่างกันแค่ข้อความ error ที่แสดงตอน panic',
          questionEn: 'expect("msg") and unwrap() only differ in the error message shown when panicking',
          correctAnswer: 'true',
          explanation: 'expect() = unwrap() + custom panic message — ทั้งคู่ crash ถ้า Err/None แต่ expect บอก message ที่เข้าใจง่ายกว่า',
          difficulty: 1,
          relatedModules: [14],
          timeEstimate: 8,
          explanationEn: 'expect() = unwrap() + custom panic message. Both crash on Err/None but expect shows a more understandable message.',
        },
      ],
      passingScore: 70,
      timeLimit: 300,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 15: Collections
  // ============================================================
  {
    id: 15,
    title: 'Collections',
    titleTh: 'Collections — Vec, HashMap, Iterators',
    description: 'เก็บข้อมูลหลายชิ้น — Vec (array ยืดได้), HashMap (dictionary), iterators',
    difficulty: 2,
    category: 'intermediate',
    prerequisites: [14],
    lessons: [
      {
        id: '15-1',
        title: 'Vec และ HashMap',
        content: `# Collections — โครงสร้างข้อมูลที่ใช้บ่อย

## Vec<T> — Dynamic Array
- เหมือน array แต่ขนาดยืดหดได้
- เหมือน ArrayList ใน Java หรือ Array ใน JS
- เก็บข้อมูล type เดียวกัน

## HashMap<K, V> — Key-Value Store
- เหมือน Object/Map ใน JS หรือ dict ใน Python
- ค้นหาด้วย key ได้เร็วมาก (O(1))

## HashSet<T> — เก็บค่าไม่ซ้ำ
- เหมือน Set ใน JS
- เพิ่มค่าซ้ำจะถูก ignore

## Iterators
- วิธีวนดูข้อมูลแบบ Rust-idiomatic
- chain method ต่อกันได้: .filter().map().collect()`,
        codeExamples: [
          {
            code: `fn main() {
    // Vec — dynamic array
    let mut inventory: Vec<String> = Vec::new();
    inventory.push(String::from("Sword"));
    inventory.push(String::from("Shield"));
    inventory.push(String::from("Potion"));

    // vec! macro — สร้างง่ายกว่า
    let scores = vec![100, 85, 92, 78, 95];

    println!("Inventory: {:?}", inventory);
    println!("First item: {}", inventory[0]);
    println!("Items: {}", inventory.len());

    // get — ปลอดภัยกว่า index (return Option)
    match inventory.get(99) {
        Some(item) => println!("Item 99: {}", item),
        None => println!("ไม่มี item ที่ 99"),
    }

    // วน loop
    for item in &inventory {
        println!("- {}", item);
    }

    // remove
    inventory.remove(1);  // ลบ Shield
    println!("After remove: {:?}", inventory);
}`,
            explanation: 'Vec เหมือน array ที่ขยายได้ / ใช้ vec![] สร้าง / .get() ปลอดภัยกว่า [] เพราะ return Option',
            explanationEn: 'Vec is like an array that can grow. Use vec![] to create one. .get() is safer than [] because it returns Option.',
            output: 'Inventory: ["Sword", "Shield", "Potion"]\nFirst item: Sword\nItems: 3\nไม่มี item ที่ 99\n- Sword\n- Shield\n- Potion\nAfter remove: ["Sword", "Potion"]',
          },
          {
            code: `use std::collections::HashMap;

fn main() {
    let mut player_scores: HashMap<String, i32> = HashMap::new();

    // insert
    player_scores.insert(String::from("BM"), 100);
    player_scores.insert(String::from("Nat"), 95);
    player_scores.insert(String::from("Ferris"), 88);

    // get (return Option<&V>)
    if let Some(score) = player_scores.get("BM") {
        println!("BM's score: {}", score);
    }

    // entry — insert ถ้ายังไม่มี
    player_scores.entry(String::from("Newbie")).or_insert(0);

    // update ค่า
    let bm_score = player_scores.entry(String::from("BM")).or_insert(0);
    *bm_score += 10;  // BM: 100 -> 110

    // วน loop
    for (name, score) in &player_scores {
        println!("{}: {}", name, score);
    }

    println!("Total players: {}", player_scores.len());
}`,
            explanation: 'HashMap เก็บ key-value / entry().or_insert() = insert ถ้ายังไม่มี key / ใช้ *score เพื่อแก้ค่า',
            explanationEn: 'HashMap stores key-value pairs. entry().or_insert() = insert if key does not exist yet. Use *score to modify the value.',
            output: "BM's score: 100\nBM: 110\nNat: 95\nFerris: 88\nNewbie: 0\nTotal players: 4",
          },
          {
            code: `fn main() {
    // Iterator methods — เชน method ต่อกันเหมือน JS
    let scores = vec![45, 92, 78, 100, 55, 88, 30, 95];

    // filter + collect
    let high_scores: Vec<&i32> = scores.iter()
        .filter(|&&s| s >= 80)
        .collect();
    println!("High scores: {:?}", high_scores);

    // map + collect
    let doubled: Vec<i32> = scores.iter()
        .map(|&s| s * 2)
        .collect();
    println!("Doubled: {:?}", doubled);

    // chain methods
    let result: i32 = scores.iter()
        .filter(|&&s| s >= 50)    // เอาเฉพาะ >= 50
        .map(|&s| s + 10)         // +10 ทุกตัว
        .sum();                    // รวม
    println!("Sum of adjusted: {}", result);

    // find, any, all, count
    let has_100 = scores.iter().any(|&s| s == 100);
    let all_pass = scores.iter().all(|&s| s >= 50);
    let first_high = scores.iter().find(|&&s| s >= 90);
    let count_pass = scores.iter().filter(|&&s| s >= 50).count();

    println!("Has 100: {} | All pass: {} | First high: {:?} | Pass count: {}",
        has_100, all_pass, first_high, count_pass);
}`,
            explanation: 'Iterator chain = filter().map().collect() — เหมือน array methods ใน JS แต่ lazy (ไม่ทำจนกว่าจะ collect)',
            explanationEn: 'Iterator chain = filter().map().collect(). Like array methods in JS but lazy (nothing happens until collect).',
            output: 'High scores: [92, 100, 88, 95]\nDoubled: [90, 184, 156, 200, 110, 176, 60, 190]\nSum of adjusted: 508\nHas 100: true | All pass: false | First high: Some(92) | Pass count: 6',
          },
          {
            code: `use std::collections::HashSet;

fn main() {
    // HashSet — ค่าไม่ซ้ำ
    let mut skills: HashSet<String> = HashSet::new();
    skills.insert(String::from("Fireball"));
    skills.insert(String::from("Heal"));
    skills.insert(String::from("Fireball"));  // ซ้ำ = ignore
    println!("Skills ({}):", skills.len());  // 2 ไม่ใช่ 3
    for skill in &skills {
        println!("- {}", skill);
    }

    // Set operations
    let mage_skills: HashSet<&str> = ["Fireball", "Ice", "Thunder"].iter().cloned().collect();
    let healer_skills: HashSet<&str> = ["Heal", "Fireball", "Barrier"].iter().cloned().collect();

    // intersection (ทักษะร่วม)
    let common: HashSet<_> = mage_skills.intersection(&healer_skills).collect();
    println!("Common: {:?}", common);

    // union (ทักษะทั้งหมด)
    let all: HashSet<_> = mage_skills.union(&healer_skills).collect();
    println!("All: {:?}", all);
}`,
            explanation: 'HashSet เก็บค่าไม่ซ้ำ / intersection = ค่าร่วม / union = รวมทุกค่า / เหมือน Set ใน math',
            explanationEn: 'HashSet stores unique values. intersection = common values. union = all values. Like Set in math.',
            output: 'Skills (2):\n- Fireball\n- Heal\nCommon: {"Fireball"}\nAll: {"Fireball", "Ice", "Thunder", "Heal", "Barrier"}',
          },
        ],
        keyPoints: [
          'Vec<T> = dynamic array (ขยายได้)',
          'HashMap<K,V> = key-value store',
          'HashSet<T> = เก็บค่าไม่ซ้ำ',
          'Iterator chain: .filter().map().collect() — lazy evaluation',
          '.get() return Option ปลอดภัยกว่า []',
        ],
        keyPointsEn: [
          'Vec<T> = dynamic array (can grow)',
          'HashMap<K,V> = key-value store',
          'HashSet<T> = stores unique values',
          'Iterator chain: .filter().map().collect() — lazy evaluation',
          '.get() returns Option, safer than []',
        ],
        contentEn: `# Collections — Data structures you use often

## Vec<T> — Dynamic Array
- Like an array but size can grow and shrink
- Like ArrayList in Java or Array in JS
- Stores data of the same type

## HashMap<K, V> — Key-Value Store
- Like Object/Map in JS or dict in Python
- Very fast lookup by key (O(1))

## HashSet<T> — Store unique values
- Like Set in JS
- Adding a duplicate is ignored

## Iterators
- The Rust-idiomatic way to loop through data
- Chain methods together: .filter().map().collect()`,
        analogy: 'Vec เหมือนกระเป๋าเป้ที่ใส่ของเพิ่มได้เรื่อยๆ / HashMap เหมือนพจนานุกรม ค้นคำแล้วได้ความหมาย / HashSet เหมือนสมุดลงชื่อ — ลงซ้ำไม่นับ',
        analogyEn: 'Vec is like a backpack where you can keep adding items. HashMap is like a dictionary where you look up a word and get the meaning. HashSet is like a sign-in sheet where signing twice does not count.',
        funFact: 'Iterator ใน Rust เป็น "zero-cost abstraction" — chain method ยาวแค่ไหน compiler ก็ optimize ให้เร็วเท่า loop มือเขียน!',
        funFactEn: 'Iterators in Rust are a "zero-cost abstraction." No matter how long the method chain is, the compiler optimizes it to be as fast as a hand-written loop!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q15-1',
          type: 'multiple-choice',
          question: 'vec![1, 2, 3] สร้างอะไร?',
          options: ['Array [i32; 3]', 'Vec<i32>', 'Tuple (i32, i32, i32)', 'HashMap'],
          questionEn: 'What does vec![1, 2, 3] create?',
          optionsEn: ['Array [i32; 3]', 'Vec<i32>', 'Tuple (i32, i32, i32)', 'HashMap'],
          correctAnswer: 1,
          explanation: 'vec! macro สร้าง Vec (dynamic array) — ต่างจาก array [] ตรงที่ขนาดยืดหดได้',
          difficulty: 1,
          relatedModules: [15, 3],
          timeEstimate: 8,
          explanationEn: 'vec! macro creates a Vec (dynamic array). Unlike array [], Vec can grow and shrink.',
        },
        {
          id: 'q15-2',
          type: 'code-completion',
          question: 'เพิ่มค่าใน Vec:\n\nlet mut v = Vec::new();\nv.___(42);',
          questionEn: 'Add a value to Vec:\n\nlet mut v = Vec::new();\nv.___(42);',
          correctAnswer: 'push',
          explanation: 'push() เพิ่มค่าท้าย Vec / pop() ลบค่าท้ายสุด (return Option)',
          difficulty: 1,
          relatedModules: [15],
          timeEstimate: 8,
          explanationEn: 'push() adds to the end of Vec. pop() removes the last item (returns Option).',
        },
        {
          id: 'q15-3',
          type: 'multiple-choice',
          question: 'v.get(99) ต่างจาก v[99] ยังไง (ถ้า v มีแค่ 3 สมาชิก)?',
          options: [
            'ไม่ต่างกัน ทั้งคู่ return None',
            'get(99) return None / v[99] panic (crash)',
            'get(99) return 0 / v[99] return 0',
            'ทั้งคู่ panic',
          ],
          questionEn: 'How is v.get(99) different from v[99] (if v has only 3 items)?',
          optionsEn: [
            'No difference, both return None',
            'get(99) returns None / v[99] panics (crashes)',
            'get(99) returns 0 / v[99] returns 0',
            'Both panic',
          ],
          correctAnswer: 1,
          explanation: '.get() return Option (None ถ้าเกิน) / [] panic ถ้า index เกิน — .get() ปลอดภัยกว่า',
          difficulty: 2,
          relatedModules: [15, 12],
          timeEstimate: 12,
          explanationEn: '.get() returns Option (None if out of bounds). [] panics if index is out of bounds. .get() is safer.',
        },
        {
          id: 'q15-4',
          type: 'code-completion',
          question: 'กรองเฉพาะคะแนน >= 80:\n\nlet high: Vec<&i32> = scores.iter().___(|&&s| s >= 80).collect();',
          questionEn: 'Filter only scores >= 80:\n\nlet high: Vec<&i32> = scores.iter().___(|&&s| s >= 80).collect();',
          correctAnswer: 'filter',
          explanation: 'filter() กรองเฉพาะที่ตรงเงื่อนไข — เหมือน .filter() ใน JavaScript',
          difficulty: 1,
          relatedModules: [15],
          timeEstimate: 10,
          explanationEn: 'filter() keeps only items that match the condition. Like .filter() in JavaScript.',
        },
        {
          id: 'q15-5',
          type: 'multiple-choice',
          question: 'HashMap::entry("key").or_insert(0) ทำอะไร?',
          options: [
            'ลบ key ออก',
            'แทนที่ค่าเป็น 0 เสมอ',
            'ใส่ค่า 0 เฉพาะถ้า key ยังไม่มี',
            'Error ถ้า key ไม่มี',
          ],
          questionEn: 'What does HashMap::entry("key").or_insert(0) do?',
          optionsEn: [
            'Deletes the key',
            'Always replaces the value with 0',
            'Inserts 0 only if the key does not exist yet',
            'Error if key does not exist',
          ],
          correctAnswer: 2,
          explanation: 'entry().or_insert(0) = ถ้ามี key อยู่แล้วไม่ทำอะไร / ถ้ายังไม่มี insert ค่า 0',
          difficulty: 2,
          relatedModules: [15],
          timeEstimate: 12,
          explanationEn: 'entry().or_insert(0) = if the key exists, do nothing. If it does not exist, insert 0.',
        },
        {
          id: 'q15-6',
          type: 'true-false',
          question: 'HashSet ยอมให้เก็บค่าซ้ำได้',
          questionEn: 'HashSet allows storing duplicate values',
          correctAnswer: 'false',
          explanation: 'HashSet เก็บค่าไม่ซ้ำ — insert ค่าซ้ำจะถูก ignore',
          difficulty: 1,
          relatedModules: [15],
          timeEstimate: 8,
          explanationEn: 'HashSet stores unique values. Inserting a duplicate is ignored.',
        },
        {
          id: 'q15-7',
          type: 'multiple-choice',
          question: '(สะสม) ทำไม iterator ใน Rust ถึงเร็วเท่า for loop ธรรมดา?',
          options: [
            'เพราะ Rust ไม่ optimize for loop',
            'เพราะ iterator เป็น zero-cost abstraction — compiler optimize ให้',
            'เพราะ iterator ทำงาน parallel อัตโนมัติ',
            'ไม่จริง iterator ช้ากว่า',
          ],
          questionEn: '(Cumulative) Why are iterators in Rust as fast as a normal for loop?',
          optionsEn: [
            'Because Rust does not optimize for loops',
            'Because iterators are a zero-cost abstraction. The compiler optimizes them',
            'Because iterators run in parallel automatically',
            'Not true, iterators are slower',
          ],
          correctAnswer: 1,
          explanation: 'Rust compiler สร้าง machine code เหมือนกันสำหรับ iterator chain และ for loop — zero-cost abstraction!',
          difficulty: 3,
          relatedModules: [1, 6, 15],
          hints: ['นึกถึง zero-cost abstraction ที่เรียนในโมดูล 1'],
          explanationEn: 'The Rust compiler generates the same machine code for iterator chains and for loops. Zero-cost abstraction!',
          hintsEn: ['Think about the zero-cost abstraction you learned in module 1.'],
          timeEstimate: 15,
        },
      ],
      passingScore: 70,
      timeLimit: 360,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 16: Traits
  // ============================================================
  {
    id: 16,
    title: 'Traits',
    titleTh: 'Traits — ความสามารถร่วม',
    description: 'สร้างและใช้ traits — เหมือน interface ในภาษาอื่นแต่ทรงพลังกว่า',
    difficulty: 3,
    category: 'intermediate',
    prerequisites: [15],
    lessons: [
      {
        id: '16-1',
        title: 'Defining & Implementing Traits',
        content: `# Traits — พิมพ์เขียวของพฤติกรรม

Trait เหมือน interface ใน Java/TS — กำหนดว่า type ต้องทำอะไรได้บ้าง

เปรียบเทียบ: trait \`Attackable\` หมายถึง "ทุก type ที่โจมตีได้ต้องมี method attack()"

## Common Traits:
- \`Display\` — แสดงผลด้วย {}
- \`Debug\` — แสดงผลด้วย {:?}
- \`Clone\` — สร้างสำเนา
- \`PartialEq\` — เปรียบเทียบ ==
- \`Default\` — ค่าเริ่มต้น`,
        codeExamples: [
          {
            code: `// Define a trait
trait Combatant {
    fn name(&self) -> &str;
    fn attack_power(&self) -> i32;

    // Default implementation
    fn battle_cry(&self) {
        println!("{} เข้าสู่สนามรบ!", self.name());
    }
}

struct Warrior { name: String, strength: i32 }
struct Mage { name: String, intelligence: i32 }

impl Combatant for Warrior {
    fn name(&self) -> &str { &self.name }
    fn attack_power(&self) -> i32 { self.strength * 2 }
}

impl Combatant for Mage {
    fn name(&self) -> &str { &self.name }
    fn attack_power(&self) -> i32 { self.intelligence * 3 }
    fn battle_cry(&self) {
        println!("{} ร่ายเวทมนตร์!", self.name);
    }
}

fn print_stats(c: &impl Combatant) {
    c.battle_cry();
    println!("ATK: {}\\n", c.attack_power());
}

fn main() {
    let w = Warrior { name: String::from("Garen"), strength: 50 };
    let m = Mage { name: String::from("Lux"), intelligence: 40 };
    print_stats(&w);
    print_stats(&m);
}`,
            explanation: 'trait กำหนด method ที่ type ต้องมี / default implementation ใช้ได้ถ้าไม่ override / &impl Trait รับ type ใดก็ได้ที่ implement trait',
            explanationEn: 'A trait defines required methods for a type / default implementations are used if not overridden / &impl Trait accepts any type that implements the trait',
            output: 'Garen เข้าสู่สนามรบ!\nATK: 100\n\nLux ร่ายเวทมนตร์!\nATK: 120\n',
          },
          {
            code: `use std::fmt;

#[derive(Debug, Clone, PartialEq)]
struct Item {
    name: String,
    rarity: u8,
}

// implement Display trait เอง
impl fmt::Display for Item {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        let stars = "*".repeat(self.rarity as usize);
        write!(f, "{} [{}]", self.name, stars)
    }
}

fn main() {
    let sword = Item { name: String::from("Excalibur"), rarity: 5 };
    let shield = Item { name: String::from("Shield"), rarity: 3 };

    println!("{}", sword);        // Display
    println!("{:?}", sword);      // Debug
    let sword2 = sword.clone();   // Clone
    println!("Same? {}", sword == sword2);  // PartialEq
}`,
            explanation: 'derive ให้ compiler สร้าง Debug, Clone, PartialEq / Display ต้อง implement เอง (กำหนด format)',
            explanationEn: 'derive lets the compiler generate Debug, Clone, PartialEq automatically / Display must be implemented manually (you define the format)',
            output: 'Excalibur [*****]\nItem { name: "Excalibur", rarity: 5 }\nSame? true',
          },
        ],
        keyPoints: [
          'trait = interface ที่กำหนดพฤติกรรม',
          'impl Trait for Type ใช้ implement',
          'Default implementation ใช้ได้ถ้าไม่ override',
          '&impl Trait ใน parameter = generic bound',
          '#[derive(...)] ให้ compiler สร้าง common traits ให้',
        ],
        keyPointsEn: [
          'Traits define shared behavior across types, similar to interfaces',
          'Use impl Trait for Type to implement a trait',
          'Default implementations are used when not overridden',
          '&impl Trait in a parameter acts as a generic bound',
          '#[derive(...)] lets the compiler auto-generate common trait implementations',
        ],
        contentEn: `# Traits — Blueprints for Behavior

A trait is similar to an interface in Java/TS — it defines what methods a type must implement.

Think of it this way: a trait \`Attackable\` means "every type that can attack must have an attack() method."

## Common Traits:
- \`Display\` — formatted output with {}
- \`Debug\` — debug output with {:?}
- \`Clone\` — create a copy
- \`PartialEq\` — compare with ==
- \`Default\` — default value`,
        analogy: 'trait เหมือนใบขับขี่ — บอกว่าคุณ "ขับรถได้" (implement Drivable) ไม่ว่าจะเป็นคนไทยหรือคนญี่ปุ่น (type ต่างกัน) ก็ขับได้',
        analogyEn: 'A trait is like a driver\'s license — it certifies you "can drive" (implement Drivable) regardless of nationality (different types).',
        funFact: 'Rust ใช้ traits แทน inheritance — ไม่มี class hierarchy เหมือน Java/Python แต่ยืดหยุ่นกว่ามาก!',
        funFactEn: 'Rust uses traits instead of inheritance — no class hierarchy like Java/Python, but far more flexible!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q16-1',
          type: 'multiple-choice',
          question: 'Trait ใน Rust เปรียบได้กับอะไรในภาษาอื่น?',
          options: ['class', 'interface', 'abstract class', 'module'],
          correctAnswer: 1,
          explanation: 'trait คล้าย interface — กำหนดว่า type ต้องมี method อะไร',
          questionEn: 'What is the closest equivalent to a Rust trait in other languages?',
          optionsEn: ['class', 'interface', 'abstract class', 'module'],
          explanationEn: 'A trait is similar to an interface — it defines what methods a type must have.',
          difficulty: 1,
          relatedModules: [16],
          timeEstimate: 8,
        },
        {
          id: 'q16-2',
          type: 'code-completion',
          question: 'Implement trait ให้ struct:\n\n___ Display for Player {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        write!(f, "{}", self.name)\n    }\n}',
          correctAnswer: 'impl',
          explanation: 'ใช้ impl TraitName for TypeName { ... } เพื่อ implement trait',
          questionEn: 'Implement a trait for a struct: ___ Display for Player { ... }',
          explanationEn: 'Use impl TraitName for TypeName { ... } to implement a trait.',
          difficulty: 1,
          relatedModules: [16, 11],
          timeEstimate: 10,
        },
        {
          id: 'q16-3',
          type: 'true-false',
          question: '#[derive(Debug)] ทำให้ใช้ {} (Display) ใน println! ได้',
          correctAnswer: 'false',
          explanation: 'Debug ใช้ {:?} / Display ใช้ {} — derive ได้แค่ Debug, Display ต้อง implement เอง',
          questionEn: '#[derive(Debug)] allows using {} (Display) in println!',
          explanationEn: 'Debug uses {:?} / Display uses {} — you can only derive Debug; Display must be implemented manually.',
          difficulty: 2,
          relatedModules: [16, 4],
          timeEstimate: 10,
        },
        {
          id: 'q16-4',
          type: 'multiple-choice',
          question: 'fn print(x: &impl Display) หมายถึงอะไร?',
          options: [
            'รับเฉพาะ String',
            'รับ type ใดก็ได้ที่ implement Display trait',
            'รับ reference เท่านั้น',
            'รับ trait object',
          ],
          correctAnswer: 1,
          explanation: '&impl Trait = รับ type ใดก็ได้ที่ implement trait นั้น — compiler สร้าง specialized version ให้แต่ละ type',
          questionEn: 'What does fn print(x: &impl Display) mean?',
          optionsEn: ['Only accepts String', 'Accepts any type that implements the Display trait', 'Only accepts references', 'Accepts a trait object'],
          explanationEn: '&impl Trait accepts any type implementing that trait — the compiler creates a specialized version for each type.',
          difficulty: 2,
          relatedModules: [16, 9],
          timeEstimate: 12,
        },
        {
          id: 'q16-5',
          type: 'multiple-choice',
          question: '(สะสม) ทำไม String ส่งเข้า println!("{}", x) ได้แต่ Vec ใช้ {} ไม่ได้?',
          options: [
            'Vec ไม่มีข้อมูล',
            'String implement Display / Vec ไม่ implement Display (ใช้ {:?} Debug แทน)',
            'println ไม่รองรับ Vec',
            'ต้อง clone Vec ก่อน',
          ],
          correctAnswer: 1,
          explanation: '{} ต้อง Display trait / {:?} ต้อง Debug trait — Vec มีแค่ Debug ไม่มี Display',
          questionEn: '(Cumulative) Why can String use {} in println! but Vec cannot?',
          optionsEn: ['Vec has no data', 'String implements Display / Vec does not (use {:?} Debug instead)', 'println does not support Vec', 'Must clone Vec first'],
          explanationEn: '{} requires Display trait / {:?} requires Debug — Vec only has Debug, not Display.',
          hintsEn: ['How should a Vec be displayed? [1, 2, 3] or 1, 2, 3? It is ambiguous, so Display is not implemented.'],
          difficulty: 3,
          relatedModules: [3, 4, 15, 16],
          hints: ['ลองคิดว่า Vec ควรแสดงยังไง? [1, 2, 3] หรือ 1, 2, 3? ไม่ชัดเจน จึงไม่มี Display'],
          timeEstimate: 20,
        },
      ],
      passingScore: 70,
      timeLimit: 300,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 17: Generics
  // ============================================================
  {
    id: 17,
    title: 'Generics',
    titleTh: 'Generics — โค้ดที่ทำงานกับหลาย type',
    description: 'เขียนฟังก์ชันและ struct ที่ทำงานกับ type ต่างๆ ได้',
    difficulty: 3,
    category: 'intermediate',
    prerequisites: [16],
    lessons: [
      {
        id: '17-1',
        title: 'Generic Functions & Structs',
        content: `# Generics — เขียนทีเดียว ใช้ได้ทุก type

เหมือนสร้างกล่องที่ใส่ของได้ทุกชนิด — Box<Sword>, Box<Potion>, Box<Gold>

## Trait Bounds
\`T: Display\` = "T ต้อง implement Display"
\`T: Display + Clone\` = "T ต้อง implement ทั้ง Display และ Clone"

## where clause
สำหรับ trait bounds ที่ซับซ้อน — อ่านง่ายกว่าใส่ใน <>`,
        codeExamples: [
          {
            code: `// Generic function
fn largest<T: PartialOrd>(list: &[T]) -> &T {
    let mut biggest = &list[0];
    for item in &list[1..] {
        if item > biggest {
            biggest = item;
        }
    }
    biggest
}

// Generic struct
#[derive(Debug)]
struct Chest<T> {
    item: T,
    count: u32,
}

impl<T: std::fmt::Display> Chest<T> {
    fn describe(&self) {
        println!("Chest: {} x{}", self.item, self.count);
    }
}

fn main() {
    let numbers = vec![34, 50, 25, 100, 65];
    println!("Largest: {}", largest(&numbers));

    let names = vec!["Rust", "Go", "Python"];
    println!("Last alphabetically: {}", largest(&names));

    let sword_chest = Chest { item: "Excalibur", count: 1 };
    let gold_chest = Chest { item: 1000, count: 5 };
    sword_chest.describe();
    gold_chest.describe();
}`,
            explanation: 'T เป็น generic type parameter — compiler สร้าง specialized version ให้แต่ละ type ที่ใช้จริง (monomorphization)',
            explanationEn: 'T is a generic type parameter — the compiler creates a specialized version for each concrete type (monomorphization).',
            output: 'Largest: 100\nLast alphabetically: Rust\nChest: Excalibur x1\nChest: 1000 x5',
          },
          {
            code: `// Generic Enum — ลองคิดว่าเป็นกล่อง Mystery Box ในเกม
#[derive(Debug)]
enum Reward<T> {
    Found(T),
    Empty,
}

impl<T: std::fmt::Display> Reward<T> {
    fn unwrap_or(self, default: T) -> T {
        match self {
            Reward::Found(item) => item,
            Reward::Empty => default,
        }
    }

    fn announce(&self) {
        match self {
            Reward::Found(item) => println!("ได้รับ: {}!", item),
            Reward::Empty => println!("กล่องว่างเปล่า..."),
        }
    }
}

fn main() {
    let gold: Reward<i32> = Reward::Found(500);
    let sword: Reward<String> = Reward::Found(String::from("Excalibur"));
    let empty: Reward<i32> = Reward::Empty;

    gold.announce();     // ได้รับ: 500!
    sword.announce();    // ได้รับ: Excalibur!
    empty.announce();    // กล่องว่างเปล่า...

    let fallback = empty.unwrap_or(0);
    println!("Fallback: {}", fallback);
}`,
            explanation: 'Enum ก็ใช้ generics ได้ — เหมือน Option<T> และ Result<T,E> ที่เราใช้ทุกวัน! จริงๆ Option<T> ก็คือ enum ที่มี Some(T) กับ None',
            explanationEn: 'Enums can use generics too — just like Option<T> and Result<T,E>! Option<T> is simply an enum with Some(T) and None.',
            output: 'ได้รับ: 500!\nได้รับ: Excalibur!\nกล่องว่างเปล่า...\nFallback: 0',
          },
          {
            code: `// where clause — สำหรับ trait bounds ที่ซับซ้อน
use std::fmt;

// แบบสั้น (ใส่ใน <>)
fn short<T: fmt::Display + Clone>(item: T) {
    println!("{}", item);
}

// แบบ where clause (อ่านง่ายกว่า)
fn detailed<T>(item: T)
where
    T: fmt::Display + Clone + PartialOrd,
{
    let copy = item.clone();
    println!("Original: {}", item);
    println!("Clone: {}", copy);
}

// Multiple generic types
fn pair_display<A, B>(a: A, b: B)
where
    A: fmt::Display,
    B: fmt::Debug,
{
    println!("Display: {} / Debug: {:?}", a, b);
}

fn main() {
    detailed(42);
    pair_display("Hello", vec![1, 2, 3]);
}`,
            explanation: 'where clause ทำให้ complex bounds อ่านง่ายขึ้นมาก — ใช้เมื่อมีหลาย generics หรือหลาย trait bounds',
            explanationEn: 'The where clause makes complex bounds much more readable — use it with multiple generics or trait bounds.',
            output: 'Original: 42\nClone: 42\nDisplay: Hello / Debug: [1, 2, 3]',
          },
          {
            code: `// Generic กับ game inventory — ตัวอย่างจริงที่ใช้ได้
#[derive(Debug)]
struct Inventory<T> {
    items: Vec<T>,
    max_slots: usize,
}

impl<T: std::fmt::Debug> Inventory<T> {
    fn new(max_slots: usize) -> Self {
        Inventory { items: Vec::new(), max_slots }
    }

    fn add(&mut self, item: T) -> Result<(), &str> {
        if self.items.len() >= self.max_slots {
            Err("กระเป๋าเต็ม!")
        } else {
            self.items.push(item);
            Ok(())
        }
    }

    fn count(&self) -> usize { self.items.len() }
    fn is_full(&self) -> bool { self.items.len() >= self.max_slots }
}

fn main() {
    // Inventory สำหรับ String
    let mut bag: Inventory<String> = Inventory::new(3);
    bag.add("Sword".into()).unwrap();
    bag.add("Shield".into()).unwrap();
    bag.add("Potion".into()).unwrap();
    println!("Items: {:?}", bag.items);
    println!("Full? {}", bag.is_full());

    // Inventory เดียวกันสำหรับ i32 (gold coins)
    let mut wallet: Inventory<i32> = Inventory::new(5);
    wallet.add(100).unwrap();
    wallet.add(50).unwrap();
    println!("Coins: {:?} ({} slots used)", wallet.items, wallet.count());
}`,
            explanation: 'Generic struct ใช้ได้กับทุก type — Inventory<String> เก็บไอเทม / Inventory<i32> เก็บเหรียญ / โค้ดเดียวกันแต่ type ต่างกัน',
            explanationEn: 'A generic struct works with any type — Inventory<String> stores items / Inventory<i32> stores coins / same code, different types.',
            output: 'Items: ["Sword", "Shield", "Potion"]\nFull? true\nCoins: [100, 50] (2 slots used)',
          },
        ],
        keyPoints: [
          'Generic <T> ทำให้โค้ดใช้ได้กับหลาย type',
          'Trait bounds (T: Trait) จำกัดว่า T ต้องมีความสามารถอะไร',
          'Rust ใช้ monomorphization — ไม่มี runtime cost',
          'where clause ทำให้ complex bounds อ่านง่ายขึ้น',
        ],
        keyPointsEn: ['Generic <T> lets code work with multiple types', 'Trait bounds (T: Trait) constrain what capabilities T must have', 'Rust uses monomorphization — zero runtime cost', 'The where clause makes complex bounds more readable'],
        contentEn: `# Generics — Write Once, Use with Any Type

Like creating a container that can hold anything — Box<Sword>, Box<Potion>, Box<Gold>

## Trait Bounds
\`T: Display\` = "T must implement Display"
\`T: Display + Clone\` = "T must implement both Display and Clone"

## where clause
For complex trait bounds — more readable than putting them in <>`,
        analogy: 'Generics เหมือนตู้ล็อคเกอร์ — ตู้เหมือนกันหมด แต่ข้างในใส่ได้ทุกอย่าง (เสื้อผ้า หนังสือ อาหาร) — ข้อสำคัญคือกำหนดกฎว่า "ใส่ได้เฉพาะของที่มีป้ายชื่อ" (trait bound)',
        analogyEn: 'Generics are like lockers — all identical, but you can store anything inside. The key rule: "only items with a name tag" (trait bound).',
        funFact: 'Monomorphization หมายถึง compiler สร้าง version เฉพาะของ generic function ให้แต่ละ type — ทำให้เร็วเท่าเขียน type เฉพาะเอง!',
        funFactEn: 'Monomorphization means the compiler generates a type-specific version of each generic function — as fast as hand-written specialized code!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q17-1',
          type: 'code-completion',
          question: 'สร้าง generic function:\n\nfn first___T___(list: &[T]) -> &T {\n    &list[0]\n}',
          correctAnswer: '<T>',
          explanation: '<T> ประกาศ generic type parameter T',
          questionEn: 'Create a generic function: fn first___T___(list: &[T]) -> &T',
          explanationEn: '<T> declares a generic type parameter T.',
          difficulty: 1,
          relatedModules: [17],
          timeEstimate: 10,
        },
        {
          id: 'q17-2',
          type: 'multiple-choice',
          question: 'T: Display + Clone หมายถึงอะไร?',
          options: [
            'T เป็น Display หรือ Clone อย่างใดอย่างหนึ่ง',
            'T ต้อง implement ทั้ง Display และ Clone',
            'T ต้องเป็น String',
            'Display บวก Clone ได้ type ใหม่',
          ],
          correctAnswer: 1,
          explanation: '+ หมายถึง "และ" — T ต้องมีทั้ง Display (แสดงผลได้) และ Clone (copy ได้)',
          questionEn: 'What does T: Display + Clone mean?',
          optionsEn: ['T is either Display or Clone', 'T must implement both Display and Clone', 'T must be a String', 'Display plus Clone creates a new type'],
          explanationEn: '+ means "and" — T must have both Display and Clone.',
          difficulty: 2,
          relatedModules: [17, 16],
          timeEstimate: 12,
        },
        {
          id: 'q17-3',
          type: 'true-false',
          question: 'Generics ใน Rust มี runtime cost เพิ่มเติม',
          correctAnswer: 'false',
          explanation: 'Rust ใช้ monomorphization — compiler สร้าง specialized code ให้ ไม่มี runtime overhead',
          questionEn: 'Generics in Rust have additional runtime cost',
          explanationEn: 'Rust uses monomorphization — the compiler generates specialized code with zero runtime overhead.',
          difficulty: 2,
          relatedModules: [17, 1],
          timeEstimate: 10,
        },
        {
          id: 'q17-4',
          type: 'multiple-choice',
          question: '(สะสม) Vec<T> ทำงานยังไงข้างใน?',
          options: [
            'เก็บ pointer ไปที่ทุก type',
            'เป็น generic struct — compiler สร้าง Vec<i32>, Vec<String> แยกกัน',
            'ใช้ type erasure เหมือน Java',
            'เก็บเป็น bytes แล้วแปลงตอนรัน',
          ],
          correctAnswer: 1,
          explanation: 'Vec<T> เป็น generic struct — Rust compiler monomorphize สร้าง version เฉพาะทาง ทำให้เร็ว',
          questionEn: '(Cumulative) How does Vec<T> work internally?',
          optionsEn: ['Stores pointers to every type', 'Generic struct — compiler generates separate Vec<i32>, Vec<String>', 'Uses type erasure like Java', 'Stores bytes, converts at runtime'],
          explanationEn: 'Vec<T> is a generic struct — the compiler monomorphizes it into type-specific versions.',
          difficulty: 3,
          relatedModules: [15, 17],
          timeEstimate: 15,
        },
        {
          id: 'q17-5',
          type: 'code-completion',
          question: 'เขียน generic struct ที่เก็บคู่ค่า:\n\nstruct Pair___A, B___ {\n    first: A,\n    second: B,\n}',
          correctAnswer: '<A, B>',
          explanation: 'ใช้ <A, B> ประกาศ 2 generic type parameters — struct หนึ่งตัวเก็บ type ต่างกันได้',
          questionEn: 'Write a generic struct for a pair: struct Pair___A, B___ { first: A, second: B }',
          explanationEn: '<A, B> declares 2 generic type parameters — one struct can hold different types.',
          difficulty: 2,
          relatedModules: [11, 17],
          timeEstimate: 12,
        },
        {
          id: 'q17-6',
          type: 'multiple-choice',
          question: 'where clause ใช้ทำอะไร?',
          options: [
            'ประกาศตัวแปร',
            'กำหนด trait bounds แบบอ่านง่าย (แทนใส่ใน <>)',
            'สร้าง loop',
            'จัดการ error',
          ],
          correctAnswer: 1,
          explanation: 'where T: Display + Clone อ่านง่ายกว่า fn foo<T: Display + Clone>() โดยเฉพาะเมื่อมีหลาย generic types',
          questionEn: 'What is a where clause used for?',
          optionsEn: ['Declaring variables', 'Specifying trait bounds readably (instead of in <>)', 'Creating loops', 'Error handling'],
          explanationEn: 'where clause makes complex bounds more readable, especially with multiple generic types.',
          difficulty: 2,
          relatedModules: [17, 16],
          timeEstimate: 12,
        },
        {
          id: 'q17-7',
          type: 'true-false',
          question: 'Generic function ใน Rust สร้างโค้ดแยกสำหรับทุก type ที่ใช้จริง (monomorphization)',
          correctAnswer: 'true',
          explanation: 'ถูกต้อง! fn foo<T>() ที่ใช้กับ i32 และ String จะถูก compile เป็น 2 functions แยกกัน — เร็วเท่าเขียนเอง',
          questionEn: 'Generic functions generate separate code for each type used (monomorphization)',
          explanationEn: 'Correct! fn foo<T>() used with i32 and String compiles into 2 separate functions.',
          difficulty: 2,
          relatedModules: [1, 17],
          timeEstimate: 10,
        },
        {
          id: 'q17-8',
          type: 'multiple-choice',
          question: '(สะสม) โค้ดนี้ compile ผ่านไหม?\n\nfn add<T>(a: T, b: T) -> T {\n    a + b\n}',
          options: [
            'ผ่าน — T รองรับ + อยู่แล้ว',
            'ไม่ผ่าน — ต้องเพิ่ม trait bound T: std::ops::Add<Output = T>',
            'ผ่าน — compiler เดา type ให้',
            'ไม่ผ่าน — ต้องใช้ macro',
          ],
          correctAnswer: 1,
          explanation: 'ต้องบอก compiler ว่า T "บวกได้" — ใช้ trait bound T: Add<Output = T> มิฉะนั้น compiler ไม่รู้ว่า T + T ได้',
          questionEn: '(Cumulative) Does this compile? fn add<T>(a: T, b: T) -> T { a + b }',
          optionsEn: ['Yes — T supports +', 'No — need T: std::ops::Add<Output = T>', 'Yes — compiler infers', 'No — need macro'],
          explanationEn: 'Must tell the compiler T "can be added" via trait bound T: Add<Output = T>.',
          hintsEn: ['T could be anything — the compiler needs to know if T has the + operator.'],
          difficulty: 3,
          relatedModules: [16, 17],
          hints: ['คิดว่า T อาจเป็นอะไรก็ได้ — compiler ต้องรู้ว่า T มี operator + ไหม'],
          timeEstimate: 20,
        },
      ],
      passingScore: 70,
      timeLimit: 240,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 18: Lifetimes
  // ============================================================
  {
    id: 18,
    title: 'Lifetimes',
    titleTh: 'Lifetime เบื้องต้น',
    description: "เรียนรู้ 'a lifetime annotation — ทำไมมี ใช้ยังไง",
    difficulty: 3,
    category: 'intermediate',
    prerequisites: [17],
    lessons: [
      {
        id: '18-1',
        title: "ทำไมต้องมี Lifetime?",
        content: `# Lifetime — อายุของ reference

Lifetime บอก compiler ว่า reference จะ "มีชีวิต" ยาวนานแค่ไหน

## ทำไมต้องมี?
ป้องกัน **dangling reference** — reference ที่ชี้ไปที่ข้อมูลที่ถูกทำลายแล้ว

## กฎ:
- ทุก reference มี lifetime (ส่วนใหญ่ compiler เดาให้)
- \`'a\` = lifetime annotation (อ่านว่า "tick A")
- ฟังก์ชันที่ return reference ต้องบอกว่า lifetime ของ output มาจาก input ไหน

## Lifetime Elision Rules
Compiler เดา lifetime ให้ 3 กรณี:
1. แต่ละ parameter ได้ lifetime แยกกัน
2. ถ้ามี input lifetime เดียว output ใช้อันเดียวกัน
3. ถ้ามี &self, output ใช้ lifetime ของ self`,
        codeExamples: [
          {
            code: `// ต้องใส่ lifetime เมื่อ return reference
fn longer<'a>(s1: &'a str, s2: &'a str) -> &'a str {
    if s1.len() > s2.len() { s1 } else { s2 }
}

// ไม่ต้องใส่ lifetime (elision rule #2)
fn first_word(s: &str) -> &str {
    let bytes = s.as_bytes();
    for (i, &byte) in bytes.iter().enumerate() {
        if byte == b' ' {
            return &s[..i];
        }
    }
    s
}

fn main() {
    let s1 = String::from("long string");
    let result;
    {
        let s2 = String::from("hi");
        result = longer(&s1, &s2);
        println!("Longer: {}", result);
    }
    // println!("{}", result);  // ERROR ถ้า s2 ตายแล้ว!

    println!("First word: {}", first_word("hello world"));
}`,
            explanation: "'a บอก compiler ว่า output reference มีอายุเท่ากับ input ที่สั้นที่สุด",
            explanationEn: "'a tells the compiler that the output reference lives as long as the shortest-lived input.",
            output: 'Longer: long string\nFirst word: hello',
          },
          {
            code: `// Lifetime ใน struct — เก็บ reference ใน struct ต้องมี lifetime
struct ChatMessage<'a> {
    sender: &'a str,
    content: &'a str,
    reply_to: Option<&'a str>,
}

impl<'a> ChatMessage<'a> {
    fn preview(&self) -> &str {
        if self.content.len() > 20 {
            &self.content[..20]
        } else {
            self.content
        }
    }

    fn display(&self) {
        match self.reply_to {
            Some(orig) => println!("[Reply to: {}] {}: {}", orig, self.sender, self.content),
            None => println!("{}: {}", self.sender, self.content),
        }
    }
}

fn main() {
    let msg1 = ChatMessage {
        sender: "BM",
        content: "ใครว่างไปเล่น Valorant?",
        reply_to: None,
    };

    let msg2 = ChatMessage {
        sender: "Nat",
        content: "ว่างๆ กี่โมงดี",
        reply_to: Some(msg1.content),
    };

    msg1.display();
    msg2.display();
    println!("Preview: {}", msg1.preview());
}`,
            explanation: "struct ที่เก็บ reference ต้องมี lifetime parameter — บอก compiler ว่า reference ใน struct มีอายุเท่ากับข้อมูลที่ชี้ไป",
            explanationEn: "A struct holding references needs a lifetime parameter — telling the compiler the references live at least as long as the data they point to.",
            output: 'BM: ใครว่างไปเล่น Valorant?\n[Reply to: ใครว่างไปเล่น Valorant?] Nat: ว่างๆ กี่โมงดี\nPreview: ใครว่างไปเล่น Val',
          },
          {
            code: `// 'static lifetime — มีอายุตลอดโปรแกรม
fn game_title() -> &'static str {
    "Rust Quest: The Borrow Checker Saga"
    // string literal มีอายุ 'static เสมอ
}

// Lifetime ที่ compiler เดาให้ (elision)
fn first_player(roster: &str) -> &str {
    // Rule #2: input lifetime เดียว → output ใช้อันเดียวกัน
    roster.split(',').next().unwrap_or("Unknown")
}

// Lifetime ที่ต้องเขียนเอง (2 inputs)
fn pick_winner<'a>(player1: &'a str, player2: &'a str, p1_score: i32, p2_score: i32) -> &'a str {
    if p1_score > p2_score { player1 } else { player2 }
}

fn main() {
    println!("Game: {}", game_title());
    println!("First: {}", first_player("Garen,Lux,Jinx"));

    let winner = pick_winner("BM", "Nat", 100, 95);
    println!("Winner: {}", winner);
}`,
            explanation: "'static = อยู่ตลอดโปรแกรม / Elision rules ช่วยไม่ต้องเขียน lifetime ทุกที่ / ต้องเขียนเองเมื่อมีหลาย input references",
            explanationEn: "'static = lives for the entire program / Elision rules let you omit lifetimes in many cases / You must annotate when there are multiple input references.",
            output: 'Game: Rust Quest: The Borrow Checker Saga\nFirst: Garen\nWinner: BM',
          },
          {
            code: `// Lifetime กับหลาย references — เลือก lifetime ที่สั้นที่สุด
fn highlight_match<'a, 'b>(text: &'a str, _query: &'b str) -> &'a str {
    // return มาจาก text ไม่ใช่ query — ใช้ 'a
    text
}

// ตัวอย่างที่ compiler ไม่ยอม (จำลอง)
// fn dangling() -> &str {
//     let s = String::from("hello");
//     &s  // ERROR! s จะตายเมื่อจบ function
// }

// ทางแก้: return owned type แทน
fn safe_create() -> String {
    let s = String::from("hello");
    s  // move ownership ออกไป ไม่ใช่ reference
}

fn main() {
    let text = String::from("Rust is awesome!");
    let query = String::from("Rust");
    let result = highlight_match(&text, &query);
    println!("{}", result);

    let owned = safe_create();
    println!("{}", owned);
}`,
            explanation: "เมื่อ return reference ไม่ได้ (เพราะ data จะตาย) ให้ return owned type แทน — นี่คือ pattern ที่พบบ่อยมากใน Rust",
            explanationEn: "When you can't return a reference (data will be dropped), return an owned type instead — a very common Rust pattern.",
            output: 'Rust is awesome!\nhello',
          },
        ],
        keyPoints: [
          "Lifetime ป้องกัน dangling reference",
          "'a annotation บอก compiler ว่า reference อยู่ได้นานแค่ไหน",
          "Compiler เดา lifetime ให้ได้หลายกรณี (elision)",
          "Output reference lifetime ต้อง <= input lifetime ที่สั้นสุด",
        ],
        keyPointsEn: ["Lifetimes prevent dangling references", "'a annotation tells the compiler how long a reference is valid", "The compiler can infer lifetimes in many cases (elision rules)", "Output reference lifetime must be <= shortest input lifetime"],
        contentEn: `# Lifetimes — How Long References Live

Lifetimes tell the compiler how long a reference remains valid.

## Why do we need them?
To prevent **dangling references** — references pointing to freed data.

## Rules:
- Every reference has a lifetime (usually inferred)
- \`'a\` = lifetime annotation (read "tick A")
- Functions returning references must specify which input lifetime the output comes from

## Lifetime Elision Rules
The compiler infers lifetimes in 3 cases:
1. Each parameter gets its own lifetime
2. If one input lifetime, output uses the same
3. If &self exists, output uses self's lifetime`,
        analogy: "Lifetime เหมือนวันหมดอายุอาหาร — ถ้าคุณผสมนมหมดอายุวันศุกร์กับผลไม้หมดอายุวันอาทิตย์ ผลลัพธ์หมดอายุวันศุกร์ (สั้นสุด)",
        analogyEn: "Lifetimes are like food expiration dates — mix milk expiring Friday with fruit expiring Sunday, the result expires Friday (shortest).",
        funFact: "Lifetime เป็นหนึ่งในสิ่งที่ Rust-er ใหม่กลัวมากที่สุด แต่พอเข้าใจแล้วจะรู้ว่าจริงๆ มันคือแค่ป้ายบอก compiler ว่า reference มาจากไหน!",
        funFactEn: "Lifetimes are one of the most feared topics for Rust beginners, but they're just labels telling the compiler where references come from!",
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q18-1',
          type: 'multiple-choice',
          question: "Lifetime 'a ใน Rust คืออะไร?",
          options: [
            'ตัวแปรชื่อ a',
            'annotation ที่บอก compiler ว่า reference มีอายุยาวแค่ไหน',
            'generic type parameter',
            'error handling syntax',
          ],
          correctAnswer: 1,
          explanation: "Lifetime annotation บอก compiler ว่า reference หลายตัวมีความสัมพันธ์กันยังไง",
          questionEn: "What is a lifetime 'a in Rust?",
          optionsEn: ['A variable named a', 'An annotation telling the compiler how long a reference lives', 'A generic type parameter', 'Error handling syntax'],
          explanationEn: "A lifetime annotation tells the compiler how multiple references relate in terms of validity.",
          difficulty: 1,
          relatedModules: [18],
          timeEstimate: 10,
        },
        {
          id: 'q18-2',
          type: 'true-false',
          question: 'ต้องเขียน lifetime annotation ทุกครั้งที่ใช้ reference',
          correctAnswer: 'false',
          explanation: 'Compiler เดา lifetime ให้ได้หลายกรณี (elision rules) — ใส่เฉพาะเมื่อ compiler เดาไม่ได้',
          questionEn: 'You must write lifetime annotations every time you use a reference',
          explanationEn: 'The compiler can infer lifetimes in many cases (elision rules) — annotate only when it cannot.',
          difficulty: 2,
          relatedModules: [18, 9],
          timeEstimate: 10,
        },
        {
          id: 'q18-3',
          type: 'code-completion',
          question: "เติม lifetime:\n\nfn longer<___>(s1: &'a str, s2: &'a str) -> &'a str { ... }",
          correctAnswer: "'a",
          explanation: "'a ประกาศ lifetime parameter — ใช้ใน parameter และ return type เพื่อบอกความสัมพันธ์",
          questionEn: "Fill in the lifetime: fn longer<___>(s1: &'a str, s2: &'a str) -> &'a str",
          explanationEn: "'a declares a lifetime parameter used in parameters and return type.",
          difficulty: 2,
          relatedModules: [18],
          timeEstimate: 12,
        },
        {
          id: 'q18-4',
          type: 'multiple-choice',
          question: '(สะสม) ทำไม Rust ถึงต้องมี lifetime แต่ภาษาอื่นไม่มี?',
          options: [
            'ภาษาอื่นไม่มี reference',
            'ภาษาอื่นใช้ garbage collector จัดการ — Rust ไม่มี GC จึงต้องตรวจตอน compile',
            'Lifetime ทำให้โค้ดเร็วขึ้น',
            'ภาษาอื่นมีเหมือนกันแค่เรียกชื่อต่าง',
          ],
          correctAnswer: 1,
          explanation: 'ภาษาที่มี GC (Java, Go, Python) ไม่ต้องกังวลเรื่อง reference อายุ — Rust ไม่มี GC จึงต้องตรวจด้วย lifetime',
          questionEn: '(Cumulative) Why does Rust need lifetimes while other languages do not?',
          optionsEn: ['Other languages have no references', 'Other languages use a GC — Rust has no GC, so it verifies at compile time', 'Lifetimes make code faster', 'Other languages have them with different names'],
          explanationEn: 'Languages with GC (Java, Go, Python) handle reference validity automatically — Rust has no GC so it must verify lifetimes at compile time.',
          difficulty: 2,
          relatedModules: [1, 8, 9, 18],
          timeEstimate: 15,
        },
        {
          id: 'q18-5',
          type: 'multiple-choice',
          question: "struct Message<'a> { text: &'a str } หมายความว่าอะไร?",
          options: [
            "struct Message มี field เป็น String",
            "reference text ต้องมีอายุอย่างน้อยเท่ากับ struct Message",
            "'a เป็น generic type",
            "struct นี้เป็น static",
          ],
          correctAnswer: 1,
          explanation: "struct ที่เก็บ reference ต้องมี lifetime — บอกว่า reference ข้างในต้องมีอายุยาวกว่าหรือเท่ากับ struct",
          questionEn: "What does struct Message<'a> { text: &'a str } mean?",
          optionsEn: ["Has a String field", "The reference text must live at least as long as the struct", "'a is a generic type", "This struct is static"],
          explanationEn: "A struct with references needs a lifetime — references inside must outlive the struct.",
          difficulty: 2,
          relatedModules: [11, 18],
          timeEstimate: 12,
        },
        {
          id: 'q18-6',
          type: 'true-false',
          question: "'static lifetime หมายถึง reference ที่มีอายุตลอดทั้งโปรแกรม",
          correctAnswer: 'true',
          explanation: "'static = อยู่ได้ตั้งแต่เริ่มจนจบโปรแกรม — เช่น string literal \"hello\" ทุกตัวเป็น &'static str",
          questionEn: "'static lifetime means a reference that lives for the entire program",
          explanationEn: "'static = lives from start to end of the program — every string literal is &'static str.",
          difficulty: 2,
          relatedModules: [4, 10, 18],
          timeEstimate: 10,
        },
        {
          id: 'q18-7',
          type: 'multiple-choice',
          question: '(สะสม) โค้ดนี้ compile ผ่านไหม?\n\nfn get_ref() -> &str {\n    let s = String::from("hi");\n    &s\n}',
          options: [
            'ผ่าน — &s เป็น reference ปกติ',
            'ไม่ผ่าน — s ถูก drop เมื่อจบ function ทำให้ reference dangling',
            'ผ่าน — compiler clone ให้อัตโนมัติ',
            'ไม่ผ่าน — ต้องใส่ mut',
          ],
          correctAnswer: 1,
          explanation: 's ถูก drop เมื่อจบ function — reference &s จะชี้ไปที่ memory ที่ถูกคืนแล้ว (dangling reference) compiler ไม่ยอม!',
          questionEn: '(Cumulative) Does this compile? fn get_ref() -> &str { let s = String::from("hi"); &s }',
          optionsEn: ['Yes — normal reference', 'No — s is dropped, creating a dangling reference', 'Yes — compiler clones automatically', 'No — must add mut'],
          explanationEn: 's is dropped when the function ends — &s would point to freed memory. The compiler rejects this!',
          hintsEn: ['s lives on the stack frame — when the function ends, the frame is gone.'],
          difficulty: 3,
          relatedModules: [8, 9, 18],
          hints: ['คิดว่า s อยู่บน stack ของ function — เมื่อ function จบ stack frame หายไป reference ชี้ไปไหน?'],
          timeEstimate: 20,
        },
        {
          id: 'q18-8',
          type: 'code-completion',
          question: "Struct ที่เก็บ reference:\n\nstruct Player___'a___ {\n    name: &'a str,\n}",
          correctAnswer: "<'a>",
          explanation: "ใช้ <'a> หลังชื่อ struct เพื่อประกาศ lifetime parameter — เหมือน generic แต่สำหรับ reference อายุ",
          questionEn: "Struct with a reference: struct Player___'a___ { name: &'a str }",
          explanationEn: "Use <'a> after the struct name to declare a lifetime parameter.",
          difficulty: 2,
          relatedModules: [11, 17, 18],
          timeEstimate: 12,
        },
      ],
      passingScore: 70,
      timeLimit: 240,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 19: Closures
  // ============================================================
  {
    id: 19,
    title: 'Closures',
    titleTh: 'Closures — ฟังก์ชันไร้ชื่อ',
    description: 'Closures, Fn/FnMut/FnOnce, ใช้กับ iterator',
    difficulty: 3,
    category: 'intermediate',
    prerequisites: [18],
    lessons: [
      {
        id: '19-1',
        title: 'Closures ใน Rust',
        content: `# Closures — ฟังก์ชันที่ "จับ" ตัวแปรรอบข้าง

Closure คือ anonymous function ที่สามารถเข้าถึงตัวแปรนอก scope ได้
เหมือน arrow function ใน JavaScript: \`(x) => x + 1\`
Rust: \`|x| x + 1\`

## 3 Traits:
- **Fn** — ยืมค่า (&) ใช้ซ้ำได้
- **FnMut** — ยืมแก้ไข (&mut) ใช้ซ้ำได้
- **FnOnce** — ย้ายเจ้าของ (move) ใช้ได้ครั้งเดียว

## ใช้บ่อยกับ iterator:
\`.map(|x| x * 2)\`
\`.filter(|x| x > &5)\`
\`.for_each(|x| println!("{}", x))\``,
        codeExamples: [
          {
            code: `fn main() {
    // Closure พื้นฐาน
    let double = |x: i32| x * 2;
    let add = |a: i32, b: i32| -> i32 { a + b };

    println!("{}", double(5));   // 10
    println!("{}", add(3, 7));   // 10

    // Closure จับตัวแปรรอบข้าง
    let bonus = 10;
    let with_bonus = |score: i32| score + bonus;
    println!("{}", with_bonus(90));  // 100

    // ใช้กับ iterator
    let scores = vec![45, 92, 78, 100, 55];
    let passed: Vec<&i32> = scores.iter()
        .filter(|&&s| s >= 60)
        .collect();
    println!("Passed: {:?}", passed);

    // closure ที่แก้ไขตัวแปร (FnMut)
    let mut total = 0;
    scores.iter().for_each(|&s| total += s);
    println!("Total: {}", total);
}`,
            explanation: '|params| body — เหมือน arrow function ใน JS / Closure จับตัวแปรรอบข้างได้อัตโนมัติ',
            explanationEn: '|params| body — similar to arrow functions in JS / Closures automatically capture surrounding variables.',
            output: '10\n10\n100\nPassed: [92, 78, 100, 55]\nTotal: 370',
          },
          {
            code: `// Closure + Iterator chains — เหมือน combo ในเกม
fn main() {
    let players = vec![
        ("BM", 1500, "Diamond"),
        ("Nat", 1200, "Gold"),
        ("Ferris", 1800, "Master"),
        ("Crab", 900, "Silver"),
        ("Lux", 1600, "Diamond"),
    ];

    // chain หลาย operations เข้าด้วยกัน
    let diamond_names: Vec<&str> = players.iter()
        .filter(|&&(_, _, rank)| rank == "Diamond")
        .map(|&(name, _, _)| name)
        .collect();
    println!("Diamond players: {:?}", diamond_names);

    // หาผู้เล่นที่ MMR สูงสุด
    let best = players.iter()
        .max_by_key(|&&(_, mmr, _)| mmr)
        .unwrap();
    println!("Best player: {} ({} MMR)", best.0, best.1);

    // สร้าง leaderboard string
    let mut sorted = players.clone();
    sorted.sort_by(|a, b| b.1.cmp(&a.1));  // sort by MMR desc
    let leaderboard: String = sorted.iter()
        .enumerate()
        .map(|(i, &(name, mmr, _))| format!("#{}: {} ({})", i + 1, name, mmr))
        .collect::<Vec<_>>()
        .join("\\n");
    println!("=== Leaderboard ===\\n{}", leaderboard);
}`,
            explanation: 'Iterator + closures = functional programming style ที่ทรงพลัง — filter/map/sort/collect chain เหมือน combo skill ที่ต่อกันได้เรื่อยๆ',
            explanationEn: 'Iterator + closures = powerful functional style — filter/map/sort/collect chains are like combo skills.',
            output: 'Diamond players: ["BM", "Lux"]\nBest player: Ferris (1800 MMR)\n=== Leaderboard ===\n#1: Ferris (1800)\n#2: Lux (1600)\n#3: BM (1500)\n#4: Nat (1200)\n#5: Crab (900)',
          },
          {
            code: `// Fn, FnMut, FnOnce — 3 traits ของ closure
fn apply_once<F: FnOnce() -> String>(f: F) -> String {
    f()  // ใช้ได้ครั้งเดียว
}

fn apply_many<F: Fn(i32) -> i32>(f: F, values: &[i32]) -> Vec<i32> {
    values.iter().map(|&x| f(x)).collect()
}

fn apply_mut<F: FnMut()>(mut f: F, times: u32) {
    for _ in 0..times {
        f();
    }
}

fn main() {
    // FnOnce — move ownership เข้า closure
    let name = String::from("BM");
    let greeting = apply_once(move || {
        format!("สวัสดีจาก {} !", name)
        // name ถูก move เข้ามา ใช้ข้างนอกไม่ได้แล้ว
    });
    println!("{}", greeting);

    // Fn — borrow เฉยๆ ใช้ซ้ำได้
    let multiplier = 3;
    let results = apply_many(|x| x * multiplier, &[1, 2, 3, 4, 5]);
    println!("x3: {:?}", results);
    println!("multiplier ยังใช้ได้: {}", multiplier);

    // FnMut — borrow แบบ mutable
    let mut counter = 0;
    apply_mut(|| { counter += 1; }, 5);
    println!("Counter: {}", counter);
}`,
            explanation: 'FnOnce = move (ใช้ครั้งเดียว) / Fn = borrow (ใช้ซ้ำได้ ไม่แก้ไข) / FnMut = borrow mut (ใช้ซ้ำได้ แก้ไขได้)',
            explanationEn: 'FnOnce = move (use once) / Fn = borrow (reusable, read-only) / FnMut = borrow mut (reusable, can modify).',
            output: 'สวัสดีจาก BM !\nx3: [3, 6, 9, 12, 15]\nmultiplier ยังใช้ได้: 3\nCounter: 5',
          },
          {
            code: `// Closure เป็น parameter — สร้าง "strategy pattern" แบบง่าย
struct ScoreCalculator {
    base_score: i32,
}

impl ScoreCalculator {
    fn calculate<F>(&self, bonus_fn: F) -> i32
    where
        F: Fn(i32) -> i32,
    {
        bonus_fn(self.base_score)
    }
}

fn main() {
    let calc = ScoreCalculator { base_score: 100 };

    // Strategy 1: double score event
    let double_event = |score: i32| score * 2;
    println!("Double: {}", calc.calculate(double_event));

    // Strategy 2: weekend bonus (+50)
    let weekend_bonus = |score: i32| score + 50;
    println!("Weekend: {}", calc.calculate(weekend_bonus));

    // Strategy 3: VIP multiplier (capture environment)
    let vip_level = 3;
    let vip_bonus = |score: i32| score + (vip_level * 20);
    println!("VIP {}: {}", vip_level, calc.calculate(vip_bonus));

    // Returning closures (ต้องใช้ Box)
    fn make_adder(n: i32) -> Box<dyn Fn(i32) -> i32> {
        Box::new(move |x| x + n)
    }
    let add_ten = make_adder(10);
    println!("100 + 10 = {}", add_ten(100));
}`,
            explanation: 'Closure เป็น parameter ทำให้ function ยืดหยุ่นมาก — เรียกว่า higher-order function / Return closure ต้อง Box เพราะ closure มี size ไม่แน่นอน',
            explanationEn: 'Closures as parameters make functions flexible — called higher-order functions / Returning closures needs Box due to unknown size.',
            output: 'Double: 200\nWeekend: 150\nVIP 3: 160\n100 + 10 = 110',
          },
        ],
        keyPoints: [
          '|x| x + 1 = closure syntax',
          'Closure จับตัวแปรรอบข้างได้อัตโนมัติ',
          'Fn (borrow), FnMut (borrow mut), FnOnce (move)',
          'ใช้บ่อยกับ iterator methods',
        ],
        keyPointsEn: ['|x| x + 1 = closure syntax', 'Closures automatically capture surrounding variables', 'Fn (borrow), FnMut (borrow mut), FnOnce (move ownership)', 'Commonly used with iterator methods'],
        contentEn: `# Closures — Functions That Capture Their Environment

A closure is an anonymous function that can access variables from its surrounding scope.
Similar to arrow functions in JavaScript: \`(x) => x + 1\`  Rust: \`|x| x + 1\`

## 3 Traits:
- **Fn** — borrows (&), reusable
- **FnMut** — borrows mutably (&mut), reusable
- **FnOnce** — moves ownership, usable only once`,
        analogy: 'Closure เหมือนคนจดโน้ต — จำบริบทรอบข้าง (ตัวแปรนอก scope) แล้วนำไปใช้ทีหลังได้',
        analogyEn: 'A closure is like someone taking notes — they remember the context and can use it later.',
        funFact: 'Rust compiler อนุมาน Fn/FnMut/FnOnce ให้อัตโนมัติ — ไม่ต้องบอกเอง!',
        funFactEn: 'The Rust compiler automatically infers Fn/FnMut/FnOnce — you don\'t have to specify it!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q19-1',
          type: 'code-completion',
          question: 'เขียน closure คูณ 3:\n\nlet triple = ___x___ x * 3;',
          correctAnswer: '|x|',
          explanation: '|x| คือ syntax สำหรับ closure parameter ใน Rust',
          questionEn: 'Write a closure that triples: let triple = ___x___ x * 3;',
          explanationEn: '|x| is the closure parameter syntax in Rust.',
          difficulty: 1,
          relatedModules: [19],
          timeEstimate: 8,
        },
        {
          id: 'q19-2',
          type: 'multiple-choice',
          question: 'Closure ต่างจาก function ยังไง?',
          options: [
            'Closure เร็วกว่า function',
            'Closure จับตัวแปรรอบข้างได้ / function ทำไม่ได้',
            'Function ใช้ซ้ำได้ / Closure ใช้ได้ครั้งเดียว',
            'ไม่ต่างกัน',
          ],
          correctAnswer: 1,
          explanation: 'Closure สามารถ "capture" ตัวแปรจาก scope ที่มันถูกสร้าง — function ไม่ได้',
          questionEn: 'How do closures differ from functions?',
          optionsEn: ['Closures are faster', 'Closures capture surrounding variables / functions cannot', 'Functions are reusable / closures are single-use', 'No difference'],
          explanationEn: 'Closures can capture variables from the scope where they were created — functions cannot.',
          difficulty: 2,
          relatedModules: [19, 7],
          timeEstimate: 12,
        },
        {
          id: 'q19-3',
          type: 'multiple-choice',
          question: '(สะสม) scores.iter().filter(|&&s| s >= 60).collect::<Vec<_>>() ผลลัพธ์เป็น type อะไร?',
          options: ['Vec<i32>', 'Vec<&i32>', 'Vec<&&i32>', 'Iterator'],
          correctAnswer: 1,
          explanation: 'iter() ให้ &i32 / filter ให้ &&i32 แต่ pattern |&&s| destructure ออก / collect สร้าง Vec<&i32>',
          questionEn: '(Cumulative) What type does scores.iter().filter(|&&s| s >= 60).collect::<Vec<_>>() produce?',
          optionsEn: ['Vec<i32>', 'Vec<&i32>', 'Vec<&&i32>', 'Iterator'],
          explanationEn: 'iter() yields &i32 / filter yields &&i32 but |&&s| destructures / collect creates Vec<&i32>.',
          hintsEn: ['iter() gives a reference to each element / filter gives a reference of a reference.'],
          difficulty: 3,
          relatedModules: [15, 17, 19],
          hints: ['iter() ให้ reference ของแต่ละ element / filter ให้ reference ของ reference'],
          timeEstimate: 20,
        },
        {
          id: 'q19-4',
          type: 'multiple-choice',
          question: 'move closure ทำอะไร?',
          options: [
            'ทำให้ closure เร็วขึ้น',
            'ย้าย ownership ของตัวแปรรอบข้างเข้ามาใน closure',
            'ทำให้ closure เป็น Fn',
            'ลบ closure ออกจาก memory',
          ],
          correctAnswer: 1,
          explanation: 'move บังคับให้ closure ย้าย ownership ของ captured variables เข้ามา — ใช้บ่อยกับ threads ที่ต้องการ data ไป thread ใหม่',
          questionEn: 'What does a move closure do?',
          optionsEn: ['Makes closure faster', 'Moves ownership of surrounding variables into the closure', 'Makes the closure Fn', 'Removes closure from memory'],
          explanationEn: 'move forces the closure to take ownership of captured variables — common with threads.',
          difficulty: 2,
          relatedModules: [8, 19],
          timeEstimate: 12,
        },
        {
          id: 'q19-5',
          type: 'true-false',
          question: 'Closure ใน Rust สามารถ return จาก function ได้โดยไม่ต้อง Box',
          correctAnswer: 'false',
          explanation: 'Closure แต่ละตัวมี unique type ที่ไม่มี size แน่นอน — ต้อง Box<dyn Fn(...)> เพื่อ return เพราะ compiler ต้องรู้ size ตอน compile',
          questionEn: 'Closures can be returned from a function without Box',
          explanationEn: 'Each closure has a unique type with unknown size — Box<dyn Fn(...)> is needed because the compiler must know the size.',
          hintsEn: ['Different closures capture different variables, so sizes differ.'],
          difficulty: 3,
          relatedModules: [19, 21, 24],
          hints: ['คิดว่า closure จับตัวแปรต่างกัน — size จึงต่างกัน compiler ไม่รู้ขนาดตอน compile'],
          timeEstimate: 15,
        },
        {
          id: 'q19-6',
          type: 'code-completion',
          question: 'ใช้ map กับ closure:\n\nlet doubled: Vec<i32> = numbers.iter().___( |&x| x * 2 ).collect();',
          correctAnswer: 'map',
          explanation: '.map() แปลงแต่ละ element ด้วย closure — เหมือน Array.map() ใน JavaScript',
          questionEn: 'Use map with a closure: numbers.iter().___( |&x| x * 2 ).collect();',
          explanationEn: '.map() transforms each element with a closure — like Array.map() in JavaScript.',
          difficulty: 1,
          relatedModules: [15, 19],
          timeEstimate: 8,
        },
        {
          id: 'q19-7',
          type: 'multiple-choice',
          question: 'FnMut กับ Fn ต่างกันยังไง?',
          options: [
            'FnMut เร็วกว่า',
            'FnMut capture แบบ &mut (แก้ไขตัวแปรรอบข้างได้) / Fn capture แบบ & (อ่านอย่างเดียว)',
            'Fn ใช้ได้ครั้งเดียว',
            'ไม่ต่างกัน',
          ],
          correctAnswer: 1,
          explanation: 'Fn = borrow (read-only) / FnMut = borrow mut (แก้ไขได้) / FnOnce = move (ใช้ครั้งเดียว)',
          questionEn: 'How does FnMut differ from Fn?',
          optionsEn: ['FnMut is faster', 'FnMut captures as &mut (can modify) / Fn captures as & (read-only)', 'Fn is single-use', 'No difference'],
          explanationEn: 'Fn = borrow (read-only) / FnMut = borrow mut (can modify) / FnOnce = move (single-use).',
          difficulty: 2,
          relatedModules: [9, 19],
          timeEstimate: 12,
        },
        {
          id: 'q19-8',
          type: 'multiple-choice',
          question: '(สะสม) ทำไม .iter().map(...).collect() ต้อง type annotation?\n\nlet result: Vec<i32> = nums.iter().map(|&x| x * 2).collect();',
          options: [
            'เพราะ Rust ไม่มี type inference',
            'เพราะ collect() สร้างได้หลาย type (Vec, HashSet, String) — ต้องบอก compiler ว่าเอาแบบไหน',
            'เพราะ map ไม่รู้ type output',
            'ไม่จำเป็น เป็นแค่ best practice',
          ],
          correctAnswer: 1,
          explanation: 'collect() เป็น generic — สร้างได้ทั้ง Vec, HashSet, BTreeMap, String ฯลฯ ต้องบอก compiler ว่าเอา type ไหน',
          questionEn: '(Cumulative) Why does .iter().map(...).collect() need a type annotation?',
          optionsEn: ['Rust has no type inference', 'collect() can produce many types (Vec, HashSet, String) — must specify', 'map does not know the output type', 'Not necessary, just best practice'],
          explanationEn: 'collect() is generic — it can produce Vec, HashSet, String, etc. You must tell the compiler which one.',
          hintsEn: ['collect() creates any container implementing FromIterator.'],
          difficulty: 3,
          relatedModules: [15, 17, 19],
          hints: ['ลองคิดว่า collect() ไม่ได้สร้างแค่ Vec — มันสร้าง container อะไรก็ได้ที่ implement FromIterator'],
          timeEstimate: 18,
        },
      ],
      passingScore: 70,
      timeLimit: 240,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 20: Modules & Crates
  // ============================================================
  {
    id: 20,
    title: 'Modules & Crates',
    titleTh: 'Modules & Crates — จัดระเบียบโค้ด',
    description: 'mod, pub, use, cargo dependencies — จัดโครงสร้างโปรเจคและใช้ library ภายนอก',
    difficulty: 2,
    category: 'intermediate',
    prerequisites: [19],
    lessons: [
      {
        id: '20-1',
        title: 'Modules, Visibility, Dependencies',
        content: `# Modules — จัดโค้ดเป็นหมวดหมู่

Module ช่วยจัดโค้ดเป็นกลุ่ม — เหมือนโฟลเดอร์ในคอมพิวเตอร์

## Keywords:
- \`mod\` — ประกาศ module
- \`pub\` — ทำให้เข้าถึงจากข้างนอกได้ (default = private)
- \`use\` — นำเข้ามาใช้ (เหมือน import ใน JS)
- \`crate\` — root ของโปรเจค

## Crate = Package
- crate เป็น unit ที่เล็กที่สุดของ Rust compilation
- crates.io = npm registry ของ Rust
- เพิ่ม dependency ใน Cargo.toml

## โครงสร้างไฟล์:
\`\`\`
src/
├── main.rs        <- binary crate root
├── lib.rs         <- library crate root
├── game/
│   ├── mod.rs     <- module declaration
│   ├── player.rs
│   └── monster.rs
\`\`\``,
        codeExamples: [
          {
            code: `// ใน main.rs
mod game {
    pub struct Player {
        pub name: String,
        hp: i32,  // private!
    }

    impl Player {
        pub fn new(name: &str) -> Player {
            Player { name: String::from(name), hp: 100 }
        }
        pub fn hp(&self) -> i32 { self.hp }
    }

    pub mod items {
        pub fn healing_potion() -> i32 { 50 }
    }
}

use game::Player;
use game::items::healing_potion;

fn main() {
    let p = Player::new("Ferris");
    println!("{} HP: {}", p.name, p.hp());
    println!("Potion heals: {}", healing_potion());
}`,
            explanation: 'pub ทำให้เข้าถึงจากข้างนอกได้ / ไม่มี pub = private / use นำเข้ามาใช้ไม่ต้อง path ยาว',
            explanationEn: 'pub makes items accessible from outside / no pub = private / use imports items without needing the full path.',
            output: 'Ferris HP: 100\nPotion heals: 50',
          },
          {
            code: `// Cargo.toml — เพิ่ม dependency
// [dependencies]
// rand = "0.8"
// serde = { version = "1.0", features = ["derive"] }
// tokio = { version = "1", features = ["full"] }

// ใช้ dependency
// use rand::Rng;
//
// fn main() {
//     let mut rng = rand::thread_rng();
//     let roll: u32 = rng.gen_range(1..=6);
//     println!("ทอยลูกเต๋า: {}", roll);
// }

// คำสั่ง cargo ที่เกี่ยวข้อง
// cargo add rand          # เพิ่ม dependency
// cargo update            # อัพเดท dependencies
// cargo doc --open        # เปิด documentation`,
            explanation: 'เพิ่ม crate ที่ Cargo.toml แล้ว use ใน code / cargo add ช่วยเพิ่มให้อัตโนมัติ',
            explanationEn: 'Add crates in Cargo.toml then use them in code / cargo add helps automatically.',
          },
          {
            code: `// Re-exports + use aliases — จัดโค้ดให้ใช้ง่าย
mod game_engine {
    pub mod physics {
        pub fn apply_gravity(velocity: f64) -> f64 {
            velocity - 9.8
        }
    }

    pub mod rendering {
        pub fn draw_frame(frame: u32) {
            println!("Rendering frame #{}", frame);
        }
    }

    // Re-export ให้เข้าถึงง่ายขึ้น
    pub use physics::apply_gravity;
    pub use rendering::draw_frame;
}

// ใช้ alias เมื่อชื่อยาวหรือชนกัน
use game_engine::physics as phys;
use game_engine::{apply_gravity, draw_frame};

fn main() {
    // เข้าถึงได้หลายทาง:
    let v1 = phys::apply_gravity(100.0);         // ผ่าน alias
    let v2 = apply_gravity(50.0);                // ผ่าน re-export
    let v3 = game_engine::physics::apply_gravity(0.0); // full path

    println!("v1={}, v2={}, v3={}", v1, v2, v3);
    draw_frame(1);
}`,
            explanation: 'pub use re-export items ออกมา / use X as Y สร้าง alias / ใช้ {} import หลายอย่างจาก module เดียวกัน',
            explanationEn: 'pub use re-exports items / use X as Y creates an alias / {} imports multiple items from the same module.',
            output: 'v1=90.2, v2=40.2, v3=-9.8\nRendering frame #1',
          },
        ],
        keyPoints: [
          'mod สร้าง module / pub ทำให้เข้าถึงจากนอก module ได้',
          'use นำเข้า items จาก module อื่น',
          'Cargo.toml ใส่ dependencies (เหมือน package.json)',
          'crates.io = npm ของ Rust',
        ],
        keyPointsEn: ['mod creates a module / pub makes items accessible outside', 'use imports items from other modules', 'Cargo.toml holds dependencies (like package.json)', 'crates.io is Rust\'s npm'],
        contentEn: `# Modules — Organize Your Code

Modules help organize code into groups — like folders on a computer.

## Keywords:
- \`mod\` — declare a module
- \`pub\` — make accessible from outside (default = private)
- \`use\` — import items (like import in JS)
- \`crate\` — project root

## Crate = Package
- A crate is the smallest compilation unit in Rust
- crates.io = Rust's package registry
- Add dependencies in Cargo.toml`,
        analogy: 'Module เหมือนห้องต่างๆ ในบ้าน — ห้องนอน (private) ห้องนั่งเล่น (pub) / Crate เหมือนบ้านทั้งหลัง / crates.io เหมือนตลาดที่ไปซื้อเฟอร์นิเจอร์มาใส่',
        analogyEn: 'Modules are like rooms in a house — bedroom (private), living room (pub) / A crate is the whole house / crates.io is the furniture store.',
        funFact: 'crates.io มี crate มากกว่า 130,000+ — มีทุกอย่างตั้งแต่ web server จนถึง game engine!',
        funFactEn: 'crates.io has over 130,000+ crates — everything from web servers to game engines!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q20-1',
          type: 'multiple-choice',
          question: 'Rust ใช้ keyword อะไรทำให้ function เข้าถึงจากนอก module ได้?',
          options: ['public', 'export', 'pub', 'open'],
          correctAnswer: 2,
          explanation: 'pub = public — ทำให้เข้าถึงจากนอก module ได้ (default = private)',
          questionEn: 'Which keyword makes a function accessible from outside a module?',
          optionsEn: ['public', 'export', 'pub', 'open'],
          explanationEn: 'pub = public — makes items accessible outside the module (default = private).',
          difficulty: 1,
          relatedModules: [20],
          timeEstimate: 8,
        },
        {
          id: 'q20-2',
          type: 'code-completion',
          question: 'นำเข้า HashMap:\n\n___ std::collections::HashMap;',
          correctAnswer: 'use',
          explanation: 'use นำเข้า items จาก module อื่น — เหมือน import ใน JavaScript',
          questionEn: 'Import a HashMap: ___ std::collections::HashMap;',
          explanationEn: 'use imports items from other modules — similar to import in JavaScript.',
          difficulty: 1,
          relatedModules: [20, 15],
          timeEstimate: 8,
        },
        {
          id: 'q20-3',
          type: 'multiple-choice',
          question: 'crates.io เปรียบเทียบได้กับอะไร?',
          options: ['GitHub', 'npm registry', 'Stack Overflow', 'Docker Hub'],
          correctAnswer: 1,
          explanation: 'crates.io = package registry ของ Rust เหมือน npm สำหรับ JavaScript',
          questionEn: 'What is crates.io comparable to?',
          optionsEn: ['GitHub', 'npm registry', 'Stack Overflow', 'Docker Hub'],
          explanationEn: 'crates.io is Rust\'s package registry, like npm for JavaScript.',
          difficulty: 1,
          relatedModules: [20, 2],
          timeEstimate: 8,
        },
        {
          id: 'q20-4',
          type: 'true-false',
          question: 'ใน Rust struct field เป็น public โดย default',
          correctAnswer: 'false',
          explanation: 'ทุกอย่างใน Rust เป็น private โดย default — ต้องใส่ pub ถ้าจะให้เข้าถึงจากนอก module',
          questionEn: 'In Rust, struct fields are public by default',
          explanationEn: 'Everything in Rust is private by default — add pub to make it accessible.',
          difficulty: 2,
          relatedModules: [20, 11],
          timeEstimate: 10,
        },
        {
          id: 'q20-5',
          type: 'multiple-choice',
          question: 'use game::items as gi; ทำอะไร?',
          options: [
            'สร้าง module ใหม่ชื่อ gi',
            'สร้าง alias gi ให้ module game::items — เรียก gi:: แทนได้',
            'ลบ module game::items',
            'copy module',
          ],
          correctAnswer: 1,
          explanation: 'as สร้าง alias — ช่วยเมื่อชื่อ module ยาวเกินไปหรือชนกับ module อื่น',
          questionEn: 'What does use game::items as gi; do?',
          optionsEn: ['Creates a new module named gi', 'Creates an alias gi for game::items', 'Deletes the module', 'Copies the module'],
          explanationEn: 'as creates an alias — useful for long module names or name conflicts.',
          difficulty: 2,
          relatedModules: [20],
          timeEstimate: 10,
        },
        {
          id: 'q20-6',
          type: 'code-completion',
          question: 'Re-export ให้เข้าถึงง่าย:\n\nmod utils {\n    pub mod helpers {\n        pub fn greet() {}\n    }\n    ___ helpers::greet;\n}',
          correctAnswer: 'pub use',
          explanation: 'pub use re-export item ออกมา — ทำให้ข้างนอกเรียก utils::greet() แทน utils::helpers::greet()',
          questionEn: 'Re-export for easier access: ___ helpers::greet;',
          explanationEn: 'pub use re-exports an item so outside code uses a shorter path.',
          difficulty: 2,
          relatedModules: [20],
          timeEstimate: 12,
        },
        {
          id: 'q20-7',
          type: 'multiple-choice',
          question: '(สะสม) pub struct Player { pub name: String, hp: i32 } — จากนอก module เข้าถึงอะไรได้?',
          options: [
            'ทั้ง name และ hp',
            'เข้าถึง name ได้แต่ hp ไม่ได้ (hp เป็น private)',
            'ไม่สามารถเข้าถึงอะไรเลย',
            'ต้อง use ก่อนถึงเข้าถึงได้',
          ],
          correctAnswer: 1,
          explanation: 'struct เป็น pub แต่ field ต้องใส่ pub แยก — name มี pub เข้าถึงได้ / hp ไม่มี pub จึงเป็น private',
          questionEn: '(Cumulative) pub struct Player { pub name: String, hp: i32 } — what is accessible from outside?',
          optionsEn: ['Both name and hp', 'Only name (hp is private)', 'Nothing at all', 'Must use before accessing'],
          explanationEn: 'The struct is pub but fields need pub individually — name has pub, hp does not.',
          difficulty: 2,
          relatedModules: [11, 20],
          timeEstimate: 12,
        },
      ],
      passingScore: 70,
      timeLimit: 240,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 21: Smart Pointers
  // ============================================================
  {
    id: 21,
    title: 'Smart Pointers',
    titleTh: 'Smart Pointers — Box, Rc, RefCell',
    description: 'เรียนรู้ smart pointers — Box (heap allocation), Rc (shared ownership), RefCell (interior mutability)',
    difficulty: 4,
    category: 'advanced',
    prerequisites: [20],
    lessons: [
      {
        id: '21-1',
        title: 'Box, Rc, RefCell',
        content: `# Smart Pointers — pointer ที่มีความสามารถพิเศษ

## Box<T> — เก็บค่าบน heap
- ใช้เมื่อ type ไม่รู้ขนาดตอน compile (เช่น recursive type)
- ใช้เมื่ออยากย้าย ownership ของ data ใหญ่ๆ โดยไม่ copy

## Rc<T> — Reference Counted (shared ownership)
- หลาย owner ได้! (ปกติ Rust ได้แค่คนเดียว)
- read-only เท่านั้น
- Single-threaded เท่านั้น

## RefCell<T> — Interior Mutability
- แก้ไขค่าได้แม้ตัวแปรไม่ใช่ mut
- ตรวจ borrowing rules ตอน runtime (ไม่ใช่ compile time)
- ถ้าผิดกฎจะ panic!`,
        codeExamples: [
          {
            code: `use std::rc::Rc;
use std::cell::RefCell;

fn main() {
    // Box — allocate on heap
    let boxed = Box::new(42);
    println!("Box: {}", boxed);  // ใช้เหมือนค่าปกติ

    // Recursive type ต้องใช้ Box
    #[derive(Debug)]
    enum List {
        Cons(i32, Box<List>),
        Nil,
    }
    let list = List::Cons(1, Box::new(List::Cons(2, Box::new(List::Nil))));
    println!("{:?}", list);

    // Rc — shared ownership
    let shared = Rc::new(String::from("Shared Data"));
    let clone1 = Rc::clone(&shared);
    let clone2 = Rc::clone(&shared);
    println!("Refs: {}", Rc::strong_count(&shared));  // 3

    // RefCell — interior mutability
    let data = RefCell::new(vec![1, 2, 3]);
    data.borrow_mut().push(4);  // แก้ไขได้แม้ไม่ mut!
    println!("Data: {:?}", data.borrow());
}`,
            explanation: 'Box = heap allocation / Rc = หลาย owner (clone เพิ่ม ref count) / RefCell = runtime borrow checking',
            explanationEn: 'Box = heap allocation / Rc = multiple owners (clone increments ref count) / RefCell = runtime borrow checking.',
            output: 'Box: 42\nCons(1, Cons(2, Nil))\nRefs: 3\nData: [1, 2, 3, 4]',
          },
          {
            code: `use std::rc::Rc;
use std::cell::RefCell;

// ตัวอย่างจริง: Game Party System — หลายคน share stats เดียวกัน
#[derive(Debug)]
struct PartyBuff {
    name: String,
    attack_bonus: i32,
    defense_bonus: i32,
}

#[derive(Debug)]
struct Player {
    name: String,
    base_attack: i32,
    buff: Rc<RefCell<PartyBuff>>,  // shared + mutable
}

impl Player {
    fn total_attack(&self) -> i32 {
        self.base_attack + self.buff.borrow().attack_bonus
    }
}

fn main() {
    // สร้าง shared buff สำหรับทั้ง party
    let party_buff = Rc::new(RefCell::new(PartyBuff {
        name: "War Cry".into(),
        attack_bonus: 10,
        defense_bonus: 5,
    }));

    let player1 = Player {
        name: "BM".into(),
        base_attack: 50,
        buff: Rc::clone(&party_buff),
    };
    let player2 = Player {
        name: "Nat".into(),
        base_attack: 40,
        buff: Rc::clone(&party_buff),
    };

    println!("{}: ATK {}", player1.name, player1.total_attack());
    println!("{}: ATK {}", player2.name, player2.total_attack());

    // Buff upgrade — ทุกคนได้ผลพร้อมกัน!
    party_buff.borrow_mut().attack_bonus = 25;
    println!("\\n--- After buff upgrade ---");
    println!("{}: ATK {}", player1.name, player1.total_attack());
    println!("{}: ATK {}", player2.name, player2.total_attack());
    println!("Ref count: {}", Rc::strong_count(&party_buff));
}`,
            explanation: 'Rc<RefCell<T>> = shared ownership + mutable access — แก้ buff ครั้งเดียว ทุก player ที่ share ได้ผลทันที',
            explanationEn: 'Rc<RefCell<T>> = shared ownership + mutable access — update the buff once and all sharing players see the change.',
            output: 'BM: ATK 60\nNat: ATK 50\n\n--- After buff upgrade ---\nBM: ATK 75\nNat: ATK 65\nRef count: 3',
          },
          {
            code: `// Box กับ trait objects — เก็บ type ต่างกันใน Vec
trait Skill {
    fn name(&self) -> &str;
    fn damage(&self) -> i32;
    fn cooldown(&self) -> u32;
    fn describe(&self) {
        println!("  {} (DMG: {}, CD: {}s)", self.name(), self.damage(), self.cooldown());
    }
}

struct Fireball;
struct IceBlast { power: i32 }
struct Heal { amount: i32 }

impl Skill for Fireball {
    fn name(&self) -> &str { "Fireball" }
    fn damage(&self) -> i32 { 100 }
    fn cooldown(&self) -> u32 { 3 }
}

impl Skill for IceBlast {
    fn name(&self) -> &str { "Ice Blast" }
    fn damage(&self) -> i32 { self.power }
    fn cooldown(&self) -> u32 { 5 }
}

impl Skill for Heal {
    fn name(&self) -> &str { "Heal" }
    fn damage(&self) -> i32 { -(self.amount) }  // negative = heal
    fn cooldown(&self) -> u32 { 8 }
}

fn main() {
    // Box<dyn Skill> ทำให้เก็บ type ต่างกันใน Vec เดียว
    let skills: Vec<Box<dyn Skill>> = vec![
        Box::new(Fireball),
        Box::new(IceBlast { power: 150 }),
        Box::new(Heal { amount: 50 }),
    ];

    println!("=== Skill List ===");
    for skill in &skills {
        skill.describe();
    }

    let total_dmg: i32 = skills.iter()
        .map(|s| s.damage())
        .filter(|&d| d > 0)
        .sum();
    println!("\\nTotal offensive damage: {}", total_dmg);
}`,
            explanation: 'Box<dyn Trait> = trait object — เก็บ type ต่างกันใน collection เดียว ตัดสินใจเรียก method ตอน runtime (dynamic dispatch)',
            explanationEn: 'Box<dyn Trait> = trait object — stores different types in one collection, resolving methods at runtime (dynamic dispatch).',
            output: '=== Skill List ===\n  Fireball (DMG: 100, CD: 3s)\n  Ice Blast (DMG: 150, CD: 5s)\n  Heal (DMG: -50, CD: 8s)\n\nTotal offensive damage: 250',
          },
        ],
        keyPoints: [
          'Box<T> — เก็บค่าบน heap, ใช้กับ recursive types',
          'Rc<T> — shared ownership (read-only, single-threaded)',
          'RefCell<T> — interior mutability (runtime borrow check)',
          'Rc<RefCell<T>> — shared + mutable (common pattern)',
        ],
        keyPointsEn: ['Box<T> — allocates on the heap, essential for recursive types', 'Rc<T> — reference-counted shared ownership (read-only, single-threaded)', 'RefCell<T> — interior mutability with runtime borrow checking', 'Rc<RefCell<T>> — shared + mutable (common pattern)'],
        contentEn: `# Smart Pointers — Pointers with Extra Capabilities

Smart pointers provide additional metadata and capabilities beyond ordinary references, with Box<T> allocating data on the heap.

## Box<T> — Store values on the heap
- Use when type size is unknown at compile time (e.g., recursive types)
- Transfer ownership of large data without copying

## Rc<T> — Reference Counted (shared ownership)
- Multiple owners allowed! (normally Rust allows only one)
- Read-only / Single-threaded only

## RefCell<T> — Interior Mutability
- Modify values even without mut
- Checks borrowing rules at runtime
- Panics if rules are violated!`,
        analogy: 'Box เหมือนตู้เซฟ — เก็บของบน heap ล็อคไว้ / Rc เหมือน shared Google Doc — หลายคนเปิดอ่านพร้อมกันได้ / RefCell เหมือน Google Doc ที่แก้ไขได้ แต่ถ้า 2 คนแก้พร้อมกันจะ conflict',
        analogyEn: 'Box is like a safe — stores items on the heap / Rc is like a shared Google Doc — multiple people read simultaneously / RefCell is like an editable Doc — but simultaneous edits cause conflicts.',
        funFact: 'Rc ย่อมาจาก Reference Counting — เทคนิคเดียวกับที่ Python ใช้จัดการ memory (แต่ Rust ใช้เป็น opt-in ไม่ใช่ทุก type)',
        funFactEn: 'Rc stands for Reference Counting — the same technique Python uses, but Rust makes it opt-in rather than the default.',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q21-1',
          type: 'multiple-choice',
          question: 'Box<T> ใช้ทำอะไรเป็นหลัก?',
          options: [
            'เร่งความเร็ว',
            'เก็บข้อมูลบน heap (ใช้กับ recursive types, large data)',
            'ทำ multi-threading',
            'ป้องกัน data race',
          ],
          correctAnswer: 1,
          explanation: 'Box เก็บค่าบน heap — ต้องใช้กับ recursive type (ที่ไม่รู้ขนาดตอน compile)',
          questionEn: 'What is the primary use of Box<T>?',
          optionsEn: ['Speed improvement', 'Heap allocation (recursive types, large data)', 'Multi-threading', 'Preventing data races'],
          explanationEn: 'Box allocates on the heap — required for recursive types with unknown compile-time size.',
          difficulty: 2,
          relatedModules: [21, 8],
          timeEstimate: 12,
        },
        {
          id: 'q21-2',
          type: 'true-false',
          question: 'Rc<T> ใช้ได้ใน multi-threaded code',
          correctAnswer: 'false',
          explanation: 'Rc เป็น single-threaded เท่านั้น — ใช้ Arc (Atomic Rc) สำหรับ multi-threading',
          questionEn: 'Rc<T> can be used in multi-threaded code',
          explanationEn: 'Rc is single-threaded only — use Arc (Atomic Rc) for multi-threading.',
          difficulty: 2,
          relatedModules: [21],
          timeEstimate: 10,
        },
        {
          id: 'q21-3',
          type: 'multiple-choice',
          question: 'RefCell ตรวจ borrowing rules เมื่อไหร่?',
          options: ['compile time', 'runtime', 'ไม่ตรวจ', 'link time'],
          correctAnswer: 1,
          explanation: 'RefCell ตรวจ borrowing rules ตอน runtime — ถ้าผิดกฎจะ panic! (ไม่ใช่ compile error)',
          questionEn: 'When does RefCell check borrowing rules?',
          optionsEn: ['compile time', 'runtime', 'never', 'link time'],
          explanationEn: 'RefCell checks borrowing rules at runtime — violations cause a panic, not a compile error.',
          difficulty: 2,
          relatedModules: [21, 9],
          timeEstimate: 10,
        },
        {
          id: 'q21-4',
          type: 'multiple-choice',
          question: '(สะสม) Rc<RefCell<Vec<i32>>> ใช้เพื่ออะไร?',
          options: [
            'ไม่มีประโยชน์',
            'Shared ownership + mutable access ของ Vec',
            'Thread-safe Vec',
            'Fast Vec',
          ],
          correctAnswer: 1,
          explanation: 'Rc = shared ownership / RefCell = mutable access — รวมกัน = หลาย owner แก้ไข Vec ได้',
          questionEn: '(Cumulative) What is Rc<RefCell<Vec<i32>>> used for?',
          optionsEn: ['No practical use', 'Shared ownership + mutable access of a Vec', 'Thread-safe Vec', 'Fast Vec'],
          explanationEn: 'Rc = shared ownership / RefCell = mutable access — combined, multiple owners can modify the Vec.',
          hintsEn: ['Rc lets multiple parts access it / RefCell lets them modify it.'],
          difficulty: 3,
          relatedModules: [9, 15, 21],
          hints: ['Rc ให้หลายคนเข้าถึง / RefCell ให้แก้ไขได้ / รวมกันล่ะ?'],
          timeEstimate: 20,
        },
        {
          id: 'q21-5',
          type: 'code-completion',
          question: 'Clone Rc เพิ่ม reference count:\n\nlet shared = Rc::new(42);\nlet clone = Rc::___(&shared);',
          correctAnswer: 'clone',
          explanation: 'Rc::clone() เพิ่ม reference count ไม่ได้ deep copy data — แค่เพิ่มจำนวน owner',
          questionEn: 'Clone Rc to increase ref count: Rc::___(&shared);',
          explanationEn: 'Rc::clone() increments the reference count without deep copying — just adds another owner.',
          difficulty: 1,
          relatedModules: [21],
          timeEstimate: 8,
        },
        {
          id: 'q21-6',
          type: 'multiple-choice',
          question: 'RefCell::borrow_mut() จะเกิดอะไรถ้ามีคนอื่น borrow อยู่?',
          options: [
            'Compile error',
            'รอจน borrow หมด',
            'panic! ตอน runtime',
            'ได้ None',
          ],
          correctAnswer: 2,
          explanation: 'RefCell ตรวจ borrowing rules ตอน runtime — ถ้าละเมิดกฎ (borrow_mut ขณะ borrow อยู่) จะ panic! ทันที',
          questionEn: 'What happens when borrow_mut() is called while someone else borrows?',
          optionsEn: ['Compile error', 'Waits until borrow ends', 'Panics at runtime', 'Returns None'],
          explanationEn: 'RefCell checks at runtime — violating rules (borrow_mut while borrowed) causes an immediate panic!',
          hintsEn: ['RefCell moves borrow checking from compile time to runtime.'],
          difficulty: 3,
          relatedModules: [9, 21],
          hints: ['RefCell ไม่ได้ตรวจตอน compile — ย้ายการตรวจไป runtime แทน'],
          timeEstimate: 15,
        },
        {
          id: 'q21-7',
          type: 'multiple-choice',
          question: '(สะสม) Box<dyn Trait> ใช้ concepts จาก modules ไหน?',
          options: [
            'แค่ Smart Pointers (21)',
            'Smart Pointers (21) + Traits (16) + Heap allocation (8)',
            'Traits (16) เท่านั้น',
            'Generics (17) + Traits (16)',
          ],
          correctAnswer: 1,
          explanation: 'Box = heap allocation (21, 8) / dyn Trait = trait object dynamic dispatch (16) — รวม 3 concepts เข้าด้วยกัน',
          questionEn: '(Cumulative) Box<dyn Trait> combines concepts from which modules?',
          optionsEn: ['Smart Pointers (21) only', 'Smart Pointers (21) + Traits (16) + Heap (8)', 'Traits (16) only', 'Generics (17) + Traits (16)'],
          explanationEn: 'Box = heap allocation (21,8) / dyn Trait = dynamic dispatch (16) — three concepts combined.',
          difficulty: 2,
          relatedModules: [8, 16, 21],
          timeEstimate: 12,
        },
      ],
      passingScore: 70,
      timeLimit: 240,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 22: Concurrency
  // ============================================================
  {
    id: 22,
    title: 'Concurrency',
    titleTh: 'Concurrency — ทำงานพร้อมกัน',
    description: 'Threads, Arc, Mutex, channels — เขียนโปรแกรมที่ทำหลายอย่างพร้อมกัน',
    difficulty: 4,
    category: 'advanced',
    prerequisites: [21],
    lessons: [
      {
        id: '22-1',
        title: 'Threads & Shared State',
        content: `# Concurrency — ทำหลายอย่างพร้อมกัน

## Threads
- \`std::thread::spawn\` สร้าง thread ใหม่
- \`.join()\` รอ thread ทำงานเสร็จ
- ใช้ \`move\` closure เพื่อย้าย ownership เข้า thread

## Shared State:
- **Arc<T>** — Atomic Rc (Rc ที่ใช้ข้าม thread ได้)
- **Mutex<T>** — Mutual Exclusion (ล็อคให้เข้าถึงทีละ thread)
- **Arc<Mutex<T>>** — shared + mutable ข้าม threads

## Channels:
- **mpsc** — Multiple Producer Single Consumer
- \`tx.send()\` ส่งข้อมูล / \`rx.recv()\` รับข้อมูล`,
        codeExamples: [
          {
            code: `use std::thread;
use std::sync::{Arc, Mutex, mpsc};

fn main() {
    // Basic thread
    let handle = thread::spawn(|| {
        println!("สวัสดีจาก thread!");
    });
    handle.join().unwrap();

    // Arc + Mutex — shared counter
    let counter = Arc::new(Mutex::new(0));
    let mut handles = vec![];

    for _ in 0..5 {
        let counter = Arc::clone(&counter);
        let handle = thread::spawn(move || {
            let mut num = counter.lock().unwrap();
            *num += 1;
        });
        handles.push(handle);
    }

    for h in handles { h.join().unwrap(); }
    println!("Counter: {}", *counter.lock().unwrap());

    // Channel
    let (tx, rx) = mpsc::channel();
    thread::spawn(move || {
        tx.send(String::from("ping!")).unwrap();
    });
    let msg = rx.recv().unwrap();
    println!("Received: {}", msg);
}`,
            explanation: 'Rust ป้องกัน data race ตอน compile — ต้องใช้ Arc+Mutex เพื่อ share data ข้าม threads',
            explanationEn: 'Rust prevents data races at compile time — Arc+Mutex is required to share data across threads.',
            output: 'สวัสดีจาก thread!\nCounter: 5\nReceived: ping!',
          },
          {
            code: `use std::thread;
use std::sync::mpsc;
use std::time::Duration;

// ตัวอย่าง: Parallel download simulation
fn main() {
    let (tx, rx) = mpsc::channel();

    let files = vec!["game.exe", "assets.pak", "config.json", "save.dat"];

    for file in files {
        let tx = tx.clone();
        thread::spawn(move || {
            let download_time = (file.len() as u64) * 100;  // fake delay
            thread::sleep(Duration::from_millis(download_time));
            tx.send(format!("Downloaded: {} ({} ms)", file, download_time)).unwrap();
        });
    }

    drop(tx);  // drop original sender เพื่อให้ rx รู้ว่าจบ

    println!("=== Downloading in parallel ===");
    for msg in rx {
        println!("  {}", msg);
    }
    println!("All downloads complete!");
}`,
            explanation: 'หลาย threads ส่งผลลัพธ์ผ่าน channel — drop(tx) บอก receiver ว่าไม่มี sender เหลือแล้ว loop จะจบ',
            explanationEn: 'Multiple threads send results through a channel — drop(tx) signals no more senders remain, so the loop ends.',
            output: '=== Downloading in parallel ===\n  Downloaded: game.exe (800 ms)\n  Downloaded: save.dat (800 ms)\n  Downloaded: config.json (1100 ms)\n  Downloaded: assets.pak (1000 ms)\nAll downloads complete!',
          },
          {
            code: `use std::thread;
use std::sync::{Arc, Mutex};

// Game Server — หลาย threads แก้ไข shared game state
#[derive(Debug)]
struct GameState {
    players_online: u32,
    total_kills: u32,
    server_uptime: u64,
}

fn main() {
    let state = Arc::new(Mutex::new(GameState {
        players_online: 0,
        total_kills: 0,
        server_uptime: 0,
    }));

    let mut handles = vec![];

    // Thread 1: Player join/leave simulation
    let state1 = Arc::clone(&state);
    handles.push(thread::spawn(move || {
        for _ in 0..10 {
            let mut s = state1.lock().unwrap();
            s.players_online += 1;
        }
    }));

    // Thread 2: Kill counter
    let state2 = Arc::clone(&state);
    handles.push(thread::spawn(move || {
        for _ in 0..50 {
            let mut s = state2.lock().unwrap();
            s.total_kills += 1;
        }
    }));

    // Thread 3: Uptime counter
    let state3 = Arc::clone(&state);
    handles.push(thread::spawn(move || {
        for _ in 0..100 {
            let mut s = state3.lock().unwrap();
            s.server_uptime += 1;
        }
    }));

    for h in handles { h.join().unwrap(); }

    let final_state = state.lock().unwrap();
    println!("=== Server Status ===");
    println!("  Players: {}", final_state.players_online);
    println!("  Total kills: {}", final_state.total_kills);
    println!("  Uptime: {}s", final_state.server_uptime);
}`,
            explanation: 'Arc<Mutex<T>> = safe shared mutable state ข้าม threads — Rust ไม่ให้ compile ถ้าไม่ใส่ protection',
            explanationEn: 'Arc<Mutex<T>> = safe shared mutable state across threads — Rust refuses to compile without proper protection.',
            output: '=== Server Status ===\n  Players: 10\n  Total kills: 50\n  Uptime: 100s',
          },
        ],
        keyPoints: [
          'thread::spawn สร้าง thread ใหม่',
          'Arc<Mutex<T>> สำหรับ shared mutable state ข้าม threads',
          'Channels (mpsc) สำหรับส่งข้อมูลระหว่าง threads',
          'Rust ป้องกัน data race ตอน compile time',
        ],
        keyPointsEn: ['thread::spawn creates a new thread', 'Arc<Mutex<T>> for shared mutable state across threads', 'Channels (mpsc) send data between threads', 'Rust prevents data races at compile time'],
        contentEn: `# Concurrency — Doing Multiple Things at Once

## Threads
- \`std::thread::spawn\` creates a new thread
- \`.join()\` waits for completion
- Use \`move\` closures to transfer ownership into threads

## Shared State:
- **Arc<T>** — Atomic Rc (thread-safe Rc)
- **Mutex<T>** — Mutual Exclusion (one thread at a time)
- **Arc<Mutex<T>>** — shared + mutable across threads

## Channels:
- **mpsc** — Multiple Producer Single Consumer
- \`tx.send()\` sends / \`rx.recv()\` receives`,
        analogy: 'Thread เหมือนพ่อครัวหลายคนทำอาหารพร้อมกัน / Mutex เหมือนกุญแจห้องครัว — เข้าได้ทีละคน / Channel เหมือนสายพาน — ส่งจานอาหารจากครัวออกมาเสิร์ฟ',
        analogyEn: 'Threads are like multiple chefs cooking simultaneously / Mutex is the kitchen key — one person at a time / Channel is a conveyor belt passing dishes.',
        funFact: 'Slogan ของ Rust concurrency: "Fearless Concurrency" — เขียน concurrent code โดยไม่ต้องกลัว data race!',
        funFactEn: 'Rust\'s concurrency slogan: "Fearless Concurrency" — write concurrent code without fearing data races!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q22-1',
          type: 'multiple-choice',
          question: 'Arc ต่างจาก Rc ยังไง?',
          options: [
            'Arc เร็วกว่า',
            'Arc ใช้ได้ข้าม threads (atomic) / Rc ใช้ได้แค่ single-thread',
            'Rc ใช้ได้ข้าม threads / Arc ใช้ได้แค่ single-thread',
            'ไม่ต่างกัน',
          ],
          correctAnswer: 1,
          explanation: 'Arc = Atomic Rc — ใช้ atomic operations ทำให้ thread-safe แต่ช้ากว่า Rc เล็กน้อย',
          questionEn: 'How does Arc differ from Rc?',
          optionsEn: ['Arc is faster', 'Arc is thread-safe (atomic) / Rc is single-threaded only', 'Rc is thread-safe / Arc is single-threaded', 'No difference'],
          explanationEn: 'Arc = Atomic Rc — uses atomic operations for thread safety, slightly slower than Rc.',
          difficulty: 2,
          relatedModules: [21, 22],
          timeEstimate: 12,
        },
        {
          id: 'q22-2',
          type: 'code-completion',
          question: 'ล็อค Mutex เพื่อแก้ไข:\n\nlet mut num = counter.___().unwrap();',
          correctAnswer: 'lock',
          explanation: '.lock() ขอล็อค Mutex — ถ้า thread อื่นถืออยู่จะรอ',
          questionEn: 'Lock a Mutex: counter.___().unwrap();',
          explanationEn: '.lock() acquires the Mutex lock — waits if another thread holds it.',
          difficulty: 1,
          relatedModules: [22],
          timeEstimate: 10,
        },
        {
          id: 'q22-3',
          type: 'true-false',
          question: 'Rust สามารถมี data race ได้ถ้าใช้ unsafe',
          correctAnswer: 'true',
          explanation: 'Rust ป้องกัน data race ใน safe code — แต่ unsafe block สามารถ bypass ได้ (ใช้ด้วยความระวัง)',
          questionEn: 'Rust can have data races when using unsafe',
          explanationEn: 'Rust prevents data races in safe code — but unsafe blocks can bypass these guarantees.',
          difficulty: 3,
          relatedModules: [22, 1],
          timeEstimate: 12,
        },
        {
          id: 'q22-4',
          type: 'multiple-choice',
          question: 'mpsc channel ย่อมาจากอะไร?',
          options: [
            'Multiple Producer Single Consumer',
            'Multi Processing Single Core',
            'Message Passing System Channel',
            'Mutual Process Sync Communication',
          ],
          correctAnswer: 0,
          explanation: 'mpsc = Multiple Producer Single Consumer — หลาย sender ส่งให้ 1 receiver',
          questionEn: 'What does mpsc stand for?',
          optionsEn: ['Multiple Producer Single Consumer', 'Multi Processing Single Core', 'Message Passing System Channel', 'Mutual Process Sync Communication'],
          explanationEn: 'mpsc = Multiple Producer Single Consumer — many senders, one receiver.',
          difficulty: 2,
          relatedModules: [22],
          timeEstimate: 10,
        },
        {
          id: 'q22-5',
          type: 'code-completion',
          question: 'ย้าย ownership เข้า thread:\n\nlet data = vec![1, 2, 3];\nthread::spawn(___ || {\n    println!("{:?}", data);\n});',
          correctAnswer: 'move',
          explanation: 'move closure ย้าย ownership ของ captured variables เข้า thread — thread ต้องเป็นเจ้าของ data เอง',
          questionEn: 'Move ownership into a thread: thread::spawn(___ || { ... });',
          explanationEn: 'A move closure transfers ownership of captured variables into the thread.',
          difficulty: 2,
          relatedModules: [8, 19, 22],
          timeEstimate: 10,
        },
        {
          id: 'q22-6',
          type: 'multiple-choice',
          question: '(สะสม) ทำไมต้อง drop(tx) ก่อน rx loop จะจบ?',
          options: [
            'ไม่จำเป็น แค่ best practice',
            'ต้อง drop sender ทั้งหมดเพื่อให้ receiver รู้ว่าจบแล้ว (channel closed)',
            'drop ทำให้เร็วขึ้น',
            'ป้องกัน memory leak',
          ],
          correctAnswer: 1,
          explanation: 'receiver loop (for msg in rx) จะจบเมื่อ sender ทั้งหมดถูก drop — ถ้ายังมี sender อยู่ loop จะรอไม่จบ',
          questionEn: '(Cumulative) Why must you drop(tx) before the rx loop terminates?',
          optionsEn: ['Just best practice', 'All senders must be dropped so the receiver knows the channel is closed', 'drop improves performance', 'Prevents memory leaks'],
          explanationEn: 'The receiver loop ends when all senders are dropped — if any remain, the loop waits forever.',
          hintsEn: ['The receiver "knows" it is done when no more senders exist.'],
          difficulty: 3,
          relatedModules: [8, 22],
          hints: ['channel receiver จะ "รู้" ว่าจบเมื่อ sender หมด — ถ้า sender ยังมีอยู่ก็รอต่อไป'],
          timeEstimate: 15,
        },
        {
          id: 'q22-7',
          type: 'true-false',
          question: 'Mutex::lock() อาจ block thread ถ้า thread อื่นถือ lock อยู่',
          correctAnswer: 'true',
          explanation: 'lock() จะรอจน thread อื่นปล่อย lock — ถ้าเกิด deadlock อาจรอตลอดไป! ต้องระวังลำดับ lock',
          questionEn: 'Mutex::lock() may block the thread if another thread holds the lock',
          explanationEn: 'lock() waits until the other thread releases — deadlocks can cause indefinite waiting.',
          difficulty: 2,
          relatedModules: [22],
          timeEstimate: 10,
        },
      ],
      passingScore: 70,
      timeLimit: 240,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 23: Async/Await
  // ============================================================
  {
    id: 23,
    title: 'Async/Await',
    titleTh: 'Async/Await — โปรแกรมแบบ asynchronous',
    description: 'เรียนรู้ async/await, tokio, futures — เขียนโปรแกรมที่รอหลายอย่างพร้อมกันได้',
    difficulty: 4,
    category: 'advanced',
    prerequisites: [22],
    lessons: [
      {
        id: '23-1',
        title: 'Async Basics กับ Tokio',
        content: `# Async/Await — ทำงานหลายอย่างโดยไม่ต้อง block

## ต่างจาก threads:
- Thread = ทำงานจริงพร้อมกัน (parallel)
- Async = สลับทำงาน (concurrent) — เหมาะกับ I/O (network, file)

## ต้องใช้ runtime:
Rust ไม่มี async runtime ในตัว — ต้องใช้ library เช่น **tokio**

\`\`\`toml
[dependencies]
tokio = { version = "1", features = ["full"] }
\`\`\`

## Keywords:
- \`async fn\` — ฟังก์ชันที่ return Future
- \`.await\` — รอ Future ให้เสร็จ
- \`tokio::spawn\` — สร้าง async task`,
        codeExamples: [
          {
            code: `// ต้องเพิ่ม tokio ใน Cargo.toml ก่อน
use tokio::time::{sleep, Duration};

async fn fetch_data(name: &str, delay: u64) -> String {
    println!("{}: เริ่มโหลด...", name);
    sleep(Duration::from_secs(delay)).await;
    println!("{}: โหลดเสร็จ!", name);
    format!("{} data", name)
}

#[tokio::main]
async fn main() {
    // Sequential (ช้า: 3 วินาที)
    // let a = fetch_data("A", 2).await;
    // let b = fetch_data("B", 1).await;

    // Concurrent (เร็ว: 2 วินาที!)
    let (a, b) = tokio::join!(
        fetch_data("A", 2),
        fetch_data("B", 1),
    );

    println!("Results: {}, {}", a, b);
}`,
            explanation: 'tokio::join! รันหลาย futures พร้อมกัน — เร็วกว่ารอทีละอัน เหมาะกับ network requests',
            explanationEn: 'tokio::join! runs multiple futures concurrently — faster than awaiting sequentially, ideal for network requests.',
            output: 'A: เริ่มโหลด...\nB: เริ่มโหลด...\nB: โหลดเสร็จ!\nA: โหลดเสร็จ!\nResults: A data, B data',
          },
          {
            code: `use tokio::time::{sleep, Duration, timeout};

// tokio::spawn — fire and forget task
async fn background_save(data: String) {
    sleep(Duration::from_millis(100)).await;
    println!("Saved: {}", data);
}

// timeout — ยกเลิกถ้านานเกินไป
async fn slow_api_call() -> String {
    sleep(Duration::from_secs(5)).await;
    "response".into()
}

#[tokio::main]
async fn main() {
    // Spawn background task
    let handle = tokio::spawn(background_save("game_state.json".into()));

    // ทำอย่างอื่นระหว่าง save
    println!("ทำงานอื่นได้เลย...");

    // รอ background task (optional)
    handle.await.unwrap();

    // Timeout pattern
    match timeout(Duration::from_secs(2), slow_api_call()).await {
        Ok(response) => println!("Got: {}", response),
        Err(_) => println!("API timeout! ข้ามไปเลย"),
    }
}`,
            explanation: 'tokio::spawn รัน task แบบ fire-and-forget / timeout ยกเลิก Future ถ้านานเกินไป — pattern สำคัญสำหรับ network code',
            explanationEn: 'tokio::spawn runs tasks fire-and-forget / timeout cancels Futures that take too long — essential for network code.',
            output: 'ทำงานอื่นได้เล���...\nSaved: game_state.json\nAPI timeout! ข้ามไปเลย',
          },
          {
            code: `use tokio::sync::mpsc;

// Async channels — เหมือน std mpsc แต่ไม่ block thread
#[derive(Debug)]
enum GameEvent {
    PlayerJoined(String),
    PlayerLeft(String),
    ChatMessage { from: String, text: String },
}

async fn event_producer(tx: mpsc::Sender<GameEvent>) {
    tx.send(GameEvent::PlayerJoined("BM".into())).await.unwrap();
    tx.send(GameEvent::ChatMessage {
        from: "BM".into(),
        text: "สวัสดีครับ".into(),
    }).await.unwrap();
    tx.send(GameEvent::PlayerJoined("Nat".into())).await.unwrap();
    tx.send(GameEvent::PlayerLeft("BM".into())).await.unwrap();
}

async fn event_consumer(mut rx: mpsc::Receiver<GameEvent>) {
    while let Some(event) = rx.recv().await {
        match event {
            GameEvent::PlayerJoined(name) => println!("[+] {} joined", name),
            GameEvent::PlayerLeft(name) => println!("[-] {} left", name),
            GameEvent::ChatMessage { from, text } => println!("[chat] {}: {}", from, text),
        }
    }
    println!("[system] Event stream closed");
}

#[tokio::main]
async fn main() {
    let (tx, rx) = mpsc::channel(32);  // buffer size 32

    let producer = tokio::spawn(event_producer(tx));
    let consumer = tokio::spawn(event_consumer(rx));

    producer.await.unwrap();
    // tx ถูก drop → rx.recv() จะได้ None → loop จบ
    consumer.await.unwrap();
}`,
            explanation: 'tokio::sync::mpsc = async channel ไม่ block thread / while let Some(x) = rx.recv().await = รอ message จนกว่า channel จะปิด',
            explanationEn: 'tokio::sync::mpsc = async channel that does not block / while let Some(x) = rx.recv().await waits for messages until the channel closes.',
            output: '[+] BM joined\n[chat] BM: สวัสดีครับ\n[+] Nat joined\n[-] BM left\n[system] Event stream closed',
          },
        ],
        keyPoints: [
          'async fn return Future — ต้อง .await เพื่อรันจริง',
          'tokio เป็น async runtime ยอดนิยม',
          '#[tokio::main] ทำให้ main เป็น async ได้',
          'tokio::join! รันหลาย futures พร้อมกัน',
          'Async เหมาะกับ I/O / Threads เหมาะกับ CPU-intensive',
        ],
        keyPointsEn: ['async fn returns a Future — must .await to execute', 'tokio is the most popular async runtime', '#[tokio::main] enables async in main', 'tokio::join! runs multiple futures concurrently', 'Async is ideal for I/O / Threads for CPU-intensive work'],
        contentEn: `# Async/Await — Do Multiple Things Without Blocking

## Difference from threads:
- Thread = truly parallel execution
- Async = cooperative switching (concurrent) — ideal for I/O

## Requires a runtime:
Rust has no built-in async runtime — use a library like **tokio**

## Keywords:
- \`async fn\` — returns a Future
- \`.await\` — waits for a Future to complete
- \`tokio::spawn\` — creates an async task`,
        analogy: 'Async เหมือนสั่งอาหาร 3 ร้านพร้อมกันผ่าน Grab — ไม่ต้องรอร้านแรกเสร็จก่อนสั่งร้านสอง / Sequential เหมือนเดินไปซื้อเองทีละร้าน',
        analogyEn: 'Async is like ordering from 3 restaurants on Grab simultaneously — no waiting for one to finish before ordering the next.',
        funFact: 'Rust async เป็น "zero-cost" — ไม่มี overhead จาก runtime ตอนไม่ได้ใช้ ต่างจาก Go/Node.js ที่ async ติดมากับภาษาเลย!',
        funFactEn: 'Rust async is "zero-cost" — no runtime overhead when you do not use it, unlike Go/Node.js where the runtime is always present.',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q23-1',
          type: 'multiple-choice',
          question: 'Rust ต้องใช้ library อะไรสำหรับ async?',
          options: ['ไม่ต้อง มีในตัว', 'tokio (หรือ async-std)', 'asyncio', 'threads'],
          correctAnswer: 1,
          explanation: 'Rust ไม่มี async runtime ในตัว — ต้องใช้ library เช่น tokio หรือ async-std',
          questionEn: 'What library does Rust need for async?',
          optionsEn: ['Not needed, built-in', 'tokio (or async-std)', 'asyncio', 'threads'],
          explanationEn: 'Rust has no built-in async runtime — you need tokio or async-std.',
          difficulty: 1,
          relatedModules: [23, 20],
          timeEstimate: 8,
        },
        {
          id: 'q23-2',
          type: 'code-completion',
          question: 'รอ async function:\n\nlet result = fetch_data().___;\nprintln!("{}", result);',
          correctAnswer: 'await',
          explanation: '.await รอ Future ให้เสร็จ — ต้องอยู่ใน async context',
          questionEn: 'Wait for an async function: fetch_data().___',
          explanationEn: '.await waits for the Future to complete — must be inside an async context.',
          difficulty: 1,
          relatedModules: [23],
          timeEstimate: 8,
        },
        {
          id: 'q23-3',
          type: 'multiple-choice',
          question: 'Async ต่างจาก threads ยังไง?',
          options: [
            'Async เร็วกว่า threads เสมอ',
            'Async สลับทำงาน (concurrent) / Threads ทำงานจริงพร้อมกัน (parallel)',
            'ไม่ต่างกัน',
            'Threads ใช้ได้ใน Rust เท่านั้น / Async ใช้ได้ทุกภาษา',
          ],
          correctAnswer: 1,
          explanation: 'Async = cooperative multitasking (สลับ) / Threads = preemptive (ทำพร้อมกันจริง)',
          questionEn: 'How does async differ from threads?',
          optionsEn: ['Async is always faster', 'Async switches cooperatively (concurrent) / Threads run in parallel', 'No difference', 'Threads are Rust-only / Async is universal'],
          explanationEn: 'Async = cooperative multitasking / Threads = preemptive parallel execution.',
          difficulty: 2,
          relatedModules: [22, 23],
          timeEstimate: 12,
        },
        {
          id: 'q23-4',
          type: 'true-false',
          question: 'async fn จะทำงานทันทีที่เรียก',
          correctAnswer: 'false',
          explanation: 'async fn return Future — ต้อง .await หรือ spawn ถึงจะทำงานจริง (lazy)',
          questionEn: 'An async fn executes immediately when called',
          explanationEn: 'async fn returns a Future — it must be .awaited or spawned to actually run (lazy evaluation).',
          difficulty: 2,
          relatedModules: [23],
          timeEstimate: 10,
        },
        {
          id: 'q23-5',
          type: 'multiple-choice',
          question: 'tokio::spawn ต่างจาก .await ยังไง?',
          options: [
            'ไม่ต่างกัน',
            'spawn รัน task แยกไม่ต้องรอ / .await รอจนเสร็จก่อนไปต่อ',
            'spawn เร็วกว่า await',
            'await ใช้ได้เฉพาะใน main',
          ],
          correctAnswer: 1,
          explanation: 'spawn = fire-and-forget (รันพื้นหลัง) / .await = block current task จนกว่า future จะเสร็จ',
          questionEn: 'How does tokio::spawn differ from .await?',
          optionsEn: ['No difference', 'spawn runs independently / .await blocks until complete', 'spawn is faster', 'await only works in main'],
          explanationEn: 'spawn = fire-and-forget (background) / .await blocks the current task until the future completes.',
          difficulty: 2,
          relatedModules: [22, 23],
          timeEstimate: 12,
        },
        {
          id: 'q23-6',
          type: 'code-completion',
          question: 'รัน 2 futures พร้อมกัน:\n\nlet (a, b) = tokio::___!(\n    fetch_user(),\n    fetch_posts(),\n);',
          correctAnswer: 'join',
          explanation: 'tokio::join! รันหลาย futures พร้อมกัน (concurrent) — เร็วกว่า await ทีละตัว เหมือน Promise.all() ใน JS',
          questionEn: 'Run 2 futures concurrently: tokio::___!(fetch_user(), fetch_posts())',
          explanationEn: 'tokio::join! runs multiple futures concurrently — like Promise.all() in JavaScript.',
          difficulty: 2,
          relatedModules: [23],
          timeEstimate: 10,
        },
        {
          id: 'q23-7',
          type: 'multiple-choice',
          question: '(สะสม) ทำไม async Rust ต้องใช้ external runtime (tokio) แต่ Node.js/Go ไม่ต้อง?',
          options: [
            'เพราะ Rust ยังพัฒนาไม่เสร็จ',
            'เพราะ Rust ใช้ zero-cost abstraction — ไม่บังคับ overhead สำหรับโปรแกรมที่ไม่ต้องใช้ async',
            'เพราะ tokio เร็วกว่า built-in runtime',
            'เพราะ Rust เป็น systems language',
          ],
          correctAnswer: 1,
          explanation: 'Rust philosophy: "you don\'t pay for what you don\'t use" — ถ้าไม่ต้อง async ก็ไม่เสีย overhead จาก runtime เลย',
          questionEn: '(Cumulative) Why does Rust async need an external runtime while Node.js/Go do not?',
          optionsEn: ['Rust is incomplete', 'Zero-cost abstraction — no overhead for programs not using async', 'tokio is faster than built-in', 'Rust is a systems language'],
          explanationEn: 'Rust philosophy: "you don\'t pay for what you don\'t use" — no async overhead when you do not need it.',
          hintsEn: ['Go includes a goroutine runtime in every binary / Rust without async has zero runtime overhead.'],
          difficulty: 3,
          relatedModules: [1, 23],
          hints: ['คิดว่า Go มี goroutine ทุก binary ต้องมี runtime / Rust binary ที่ไม่ใช้ async ไม่มี runtime overhead เลย'],
          timeEstimate: 18,
        },
      ],
      passingScore: 70,
      timeLimit: 240,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 24: Advanced Traits
  // ============================================================
  {
    id: 24,
    title: 'Advanced Traits',
    titleTh: 'Traits ขั้นสูง',
    description: 'Associated types, trait objects (dyn), impl Trait, operator overloading',
    difficulty: 4,
    category: 'advanced',
    prerequisites: [23],
    lessons: [
      {
        id: '24-1',
        title: 'Trait Objects & Advanced Patterns',
        content: `# Traits ขั้นสูง

## dyn Trait — Dynamic Dispatch
- \`&dyn Trait\` = trait object (ตัดสินใจตอน runtime ว่าเรียก method ของ type ไหน)
- ใช้เมื่อต้องเก็บ type ต่างๆ ใน collection เดียวกัน

## impl Trait
- ใน parameter: เหมือน generic (static dispatch)
- ใน return: return type ที่ implement trait โดยไม่ต้องบอก type ชัด

## Associated Types
- type ที่ผูกกับ trait — ใช้แทน generic ตอนมี type เดียวที่สมเหตุสมผล

## Operator Overloading
- implement Add, Sub, Mul traits เพื่อใช้ +, -, * กับ custom type`,
        codeExamples: [
          {
            code: `use std::fmt;

trait Drawable: fmt::Display {
    fn draw(&self);
}

struct Circle { radius: f64 }
struct Square { side: f64 }

impl fmt::Display for Circle {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "Circle(r={})", self.radius)
    }
}
impl Drawable for Circle {
    fn draw(&self) { println!("Drawing {}", self); }
}

impl fmt::Display for Square {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "Square(s={})", self.side)
    }
}
impl Drawable for Square {
    fn draw(&self) { println!("Drawing {}", self); }
}

fn main() {
    // dyn Trait — เก็บ type ต่างกันใน Vec เดียว
    let shapes: Vec<Box<dyn Drawable>> = vec![
        Box::new(Circle { radius: 5.0 }),
        Box::new(Square { side: 3.0 }),
    ];

    for shape in &shapes {
        shape.draw();
    }
}`,
            explanation: 'dyn Trait ทำให้เก็บ type ต่างกันใน collection เดียว — ตัดสินใจว่าเรียก method ไหนตอน runtime',
            explanationEn: 'dyn Trait allows storing different types in one collection — method resolution happens at runtime.',
            output: 'Drawing Circle(r=5)\nDrawing Square(s=3)',
          },
          {
            code: `// Associated Types — type ที่ผูกกับ trait
trait Craftable {
    type Material;
    type Output;

    fn craft(materials: Vec<Self::Material>) -> Self::Output;
    fn materials_needed() -> u32;
}

struct Sword;
struct Shield;

impl Craftable for Sword {
    type Material = String;  // ใช้ชื่อวัตถุดิบ
    type Output = Sword;

    fn craft(materials: Vec<String>) -> Sword {
        println!("Crafting sword from: {:?}", materials);
        Sword
    }
    fn materials_needed() -> u32 { 3 }
}

impl Craftable for Shield {
    type Material = (String, u32);  // (ชื่อ, จำนวน)
    type Output = Shield;

    fn craft(materials: Vec<(String, u32)>) -> Shield {
        println!("Crafting shield from: {:?}", materials);
        Shield
    }
    fn materials_needed() -> u32 { 2 }
}

fn main() {
    let sword = Sword::craft(vec![
        "Iron".into(), "Wood".into(), "Gem".into()
    ]);
    let shield = Shield::craft(vec![
        ("Steel".into(), 5), ("Leather".into(), 3)
    ]);
    println!("Sword needs {} materials", Sword::materials_needed());
    println!("Shield needs {} materials", Shield::materials_needed());
}`,
            explanation: 'Associated types ดีกว่า generics เมื่อ type มีแค่ค่าเดียวที่สมเหตุสมผล — Iterator ใช้ type Item แทน Iterator<T> เพราะแต่ละ iterator มี item type เดียว',
            explanationEn: 'Associated types are preferable when only one type makes sense — Iterator uses type Item instead of Iterator<T> since each iterator has exactly one item type.',
            output: 'Crafting sword from: ["Iron", "Wood", "Gem"]\nCrafting shield from: [("Steel", 5), ("Leather", 3)]\nSword needs 3 materials\nShield needs 2 materials',
          },
          {
            code: `// Operator Overloading — ใช้ +, -, * กับ custom type
use std::ops::{Add, Mul};

#[derive(Debug, Clone, Copy)]
struct GameVector {
    x: f64,
    y: f64,
}

impl Add for GameVector {
    type Output = GameVector;
    fn add(self, other: GameVector) -> GameVector {
        GameVector { x: self.x + other.x, y: self.y + other.y }
    }
}

impl Mul<f64> for GameVector {
    type Output = GameVector;
    fn mul(self, scalar: f64) -> GameVector {
        GameVector { x: self.x * scalar, y: self.y * scalar }
    }
}

impl GameVector {
    fn length(&self) -> f64 {
        (self.x * self.x + self.y * self.y).sqrt()
    }
}

fn main() {
    let velocity = GameVector { x: 3.0, y: 4.0 };
    let boost = GameVector { x: 1.0, y: 2.0 };

    let combined = velocity + boost;
    let speed_up = velocity * 2.0;

    println!("Velocity: {:?} (speed: {:.1})", velocity, velocity.length());
    println!("Combined: {:?}", combined);
    println!("Speed up: {:?}", speed_up);
}`,
            explanation: 'implement Add trait = ใช้ + ได้ / implement Mul trait = ใช้ * ได้ — operator overloading ผ่าน traits ใน std::ops',
            explanationEn: 'Implementing Add enables + / implementing Mul enables * — operator overloading via std::ops traits.',
            output: 'Velocity: GameVector { x: 3.0, y: 4.0 } (speed: 5.0)\nCombined: GameVector { x: 4.0, y: 6.0 }\nSpeed up: GameVector { x: 6.0, y: 8.0 }',
          },
          {
            code: `// Trait inheritance + impl Trait return — ยืดหยุ่นมาก
use std::fmt;

trait Entity: fmt::Display {
    fn id(&self) -> u32;
    fn entity_type(&self) -> &str;
}

trait Damageable: Entity {
    fn take_damage(&mut self, amount: i32);
    fn hp(&self) -> i32;
    fn is_alive(&self) -> bool { self.hp() > 0 }
}

struct Monster {
    id: u32,
    name: String,
    hp: i32,
}

impl fmt::Display for Monster {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{} (HP: {})", self.name, self.hp)
    }
}

impl Entity for Monster {
    fn id(&self) -> u32 { self.id }
    fn entity_type(&self) -> &str { "monster" }
}

impl Damageable for Monster {
    fn take_damage(&mut self, amount: i32) { self.hp -= amount; }
    fn hp(&self) -> i32 { self.hp }
}

// impl Trait as return type
fn spawn_boss() -> impl Damageable {
    Monster { id: 999, name: String::from("Dragon Lord"), hp: 500 }
}

fn main() {
    let mut boss = spawn_boss();
    println!("Spawned: {}", boss);
    boss.take_damage(120);
    println!("After hit: {} (alive: {})", boss, boss.is_alive());
}`,
            explanation: 'Trait inheritance: Damageable ต้อง implement Entity ก่อน / impl Trait return type ไม่ต้องบอก concrete type — ซ่อน implementation ได้',
            explanationEn: 'Trait inheritance: Damageable requires Entity first / impl Trait as return type hides the concrete type — encapsulating implementation.',
            output: 'Spawned: Dragon Lord (HP: 500)\nAfter hit: Dragon Lord (HP: 380) (alive: true)',
          },
        ],
        keyPoints: [
          'dyn Trait = dynamic dispatch (ตัดสินใจตอน runtime)',
          'impl Trait = static dispatch (ตัดสินใจตอน compile)',
          'Associated types ลดความซับซ้อนของ generics',
          'Operator overloading ผ่าน std::ops traits',
        ],
        keyPointsEn: ['dyn Trait = dynamic dispatch (runtime)', 'impl Trait = static dispatch (compile time)', 'Associated types reduce generic complexity', 'Operator overloading via std::ops traits'],
        contentEn: `# Advanced Traits

## dyn Trait — Dynamic Dispatch
- \`&dyn Trait\` = trait object (method resolved at runtime)
- Use when storing different types in the same collection

## impl Trait
- In parameters: like generics (static dispatch)
- In return: returns a type implementing the trait without naming it

## Associated Types
- Types bound to a trait — use instead of generics when only one type is meaningful

## Operator Overloading
- Implement Add, Sub, Mul traits for +, -, * with custom types`,
        analogy: 'dyn Trait เหมือนรีโมทอเนกประสงค์ — กดปุ่มเปิดเหมือนกัน แต่สิ่งที่เปิดต่างกัน (TV, แอร์, ไฟ) ตัดสินใจตอนกดว่าจะสั่งอะไร',
        analogyEn: 'dyn Trait is like a universal remote — the power button is the same, but what it controls differs (TV, AC, lights). Decision happens at press time.',
        funFact: 'Rust ใช้ "vtable" สำหรับ trait objects — เหมือนตาราง lookup ที่ runtime ดูว่าต้องเรียก method ไหน',
        funFactEn: 'Rust uses a "vtable" for trait objects — a lookup table the runtime consults to determine which method to call.',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q24-1',
          type: 'multiple-choice',
          question: 'dyn Trait กับ impl Trait ต่างกันยังไง?',
          options: [
            'ไม่ต่างกัน',
            'dyn = dynamic dispatch (runtime) / impl = static dispatch (compile time)',
            'dyn เร็วกว่า impl',
            'impl ใช้ได้เฉพาะใน parameter',
          ],
          correctAnswer: 1,
          explanation: 'dyn = runtime decision (ช้ากว่านิดหน่อย) / impl = compile time decision (เร็วกว่า)',
          questionEn: 'How do dyn Trait and impl Trait differ?',
          optionsEn: ['No difference', 'dyn = dynamic dispatch (runtime) / impl = static dispatch (compile time)', 'dyn is faster', 'impl only works in parameters'],
          explanationEn: 'dyn = runtime decision (slight overhead) / impl = compile-time decision (no overhead).',
          difficulty: 2,
          relatedModules: [16, 24],
          timeEstimate: 12,
        },
        {
          id: 'q24-2',
          type: 'true-false',
          question: 'สามารถเก็บ Vec<impl Trait> ได้',
          correctAnswer: 'false',
          explanation: 'impl Trait ใน collection ใช้ไม่ได้ — ต้องใช้ Vec<Box<dyn Trait>> แทน',
          questionEn: 'You can store Vec<impl Trait>',
          explanationEn: 'impl Trait cannot be used in collections — use Vec<Box<dyn Trait>> instead.',
          difficulty: 3,
          relatedModules: [24, 21],
          timeEstimate: 12,
        },
        {
          id: 'q24-3',
          type: 'multiple-choice',
          question: 'ทำไมต้อง Box<dyn Trait> ไม่ใช่แค่ dyn Trait?',
          options: [
            'Box ทำให้เร็วขึ้น',
            'dyn Trait ไม่รู้ขนาดตอน compile — ต้อง Box ใส่ heap',
            'เป็นแค่ convention',
            'dyn Trait ไม่มีอยู่จริง',
          ],
          correctAnswer: 1,
          explanation: 'dyn Trait เป็น unsized type — ไม่รู้ขนาดตอน compile ต้อง Box (pointer บน heap) เพื่อให้มีขนาดคงที่',
          questionEn: 'Why Box<dyn Trait> instead of just dyn Trait?',
          optionsEn: ['Box is faster', 'dyn Trait has unknown size at compile time — Box provides a fixed-size heap pointer', 'Just a convention', 'dyn Trait does not exist'],
          explanationEn: 'dyn Trait is unsized — its size is unknown at compile time. Box provides a fixed-size pointer on the heap.',
          hintsEn: ['Circle and Square have different sizes — Vec needs to know every element\'s size.'],
          difficulty: 3,
          relatedModules: [8, 21, 24],
          hints: ['คิดว่า Circle กับ Square ขนาดต่างกัน — Vec ต้องรู้ขนาดทุก element'],
          timeEstimate: 20,
        },
        {
          id: 'q24-4',
          type: 'multiple-choice',
          question: 'Associated type ต่างจาก generic type parameter ยังไง?',
          options: [
            'ไม่ต่างกัน',
            'Associated type มีได้แค่ค่าเดียวต่อ impl / Generic มีได้หลายค่า',
            'Generic เร็วกว่า',
            'Associated type ใช้ได้เฉพาะ struct',
          ],
          correctAnswer: 1,
          explanation: 'Iterator มี type Item (associated) ไม่ใช่ Iterator<T> — เพราะแต่ละ type implement Iterator ได้แค่ครั้งเดียว (มี item type เดียว)',
          questionEn: 'How do associated types differ from generics?',
          optionsEn: ['No difference', 'Associated type has one value per impl / generics can have many', 'Generics are faster', 'Associated types only work with structs'],
          explanationEn: 'Iterator uses type Item (associated) — each type implements Iterator once with exactly one item type.',
          difficulty: 2,
          relatedModules: [17, 24],
          timeEstimate: 15,
        },
        {
          id: 'q24-5',
          type: 'code-completion',
          question: 'Operator overloading สำหรับ +:\n\nimpl ___ for Point {\n    type Output = Point;\n    fn add(self, other: Point) -> Point { ... }\n}',
          correctAnswer: 'Add',
          explanation: 'implement std::ops::Add trait เพื่อใช้ operator + กับ custom type',
          questionEn: 'Operator overloading for +: impl ___ for Point { ... }',
          explanationEn: 'Implement std::ops::Add trait to use + with a custom type.',
          difficulty: 2,
          relatedModules: [16, 24],
          timeEstimate: 10,
        },
        {
          id: 'q24-6',
          type: 'true-false',
          question: 'trait A: B หมายถึง type ที่ implement A ต้อง implement B ด้วย',
          correctAnswer: 'true',
          explanation: 'Trait inheritance/supertrait — trait A: B หมายถึง B เป็น prerequisite ของ A ต้อง implement B ก่อนถึงจะ implement A ได้',
          questionEn: 'trait A: B means any type implementing A must also implement B',
          explanationEn: 'Trait inheritance — trait A: B means B is a prerequisite. You must implement B before A.',
          difficulty: 2,
          relatedModules: [16, 24],
          timeEstimate: 10,
        },
        {
          id: 'q24-7',
          type: 'multiple-choice',
          question: '(สะสม) fn process() -> impl Display กับ fn process() -> Box<dyn Display> ต่างกันยังไง?',
          options: [
            'ไม่ต่างกัน',
            'impl = ต้อง return type เดียวเสมอ (static) / dyn = return type ต่างกันได้ (dynamic)',
            'Box เร็วกว่า impl',
            'impl ใช้ได้เฉพาะใน parameter',
          ],
          correctAnswer: 1,
          explanation: 'impl Trait ใน return = concrete type เดียว (compiler รู้ตอน compile) / Box<dyn Trait> = อาจ return type ต่างๆ ตาม condition (runtime decision)',
          questionEn: '(Cumulative) How do -> impl Display and -> Box<dyn Display> differ?',
          optionsEn: ['No difference', 'impl = same type in all branches (static) / dyn = different types per branch (dynamic)', 'Box is faster', 'impl only works in parameters'],
          explanationEn: 'impl Trait = single concrete type (compile-time) / Box<dyn Trait> = can return different types per branch (runtime).',
          hintsEn: ['With impl Trait, every branch must return the same type — Box<dyn> allows different types.'],
          difficulty: 3,
          relatedModules: [17, 21, 24],
          hints: ['impl Trait return ทุก branch ต้อง return type เดียวกัน — Box<dyn> แต่ละ branch return type ต่างได้'],
          timeEstimate: 20,
        },
      ],
      passingScore: 70,
      timeLimit: 240,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 25: Macros
  // ============================================================
  {
    id: 25,
    title: 'Macros',
    titleTh: 'Macros เบื้องต้น',
    description: 'macro_rules!, derive macros — เขียนโค้ดที่สร้างโค้ด',
    difficulty: 4,
    category: 'advanced',
    prerequisites: [24],
    lessons: [
      {
        id: '25-1',
        title: 'Declarative Macros',
        content: `# Macros — โค้ดที่สร้างโค้ด

Macro คือ "metaprogramming" — เขียนโค้ดที่สร้างโค้ดให้ตอน compile

## 2 ประเภท:
1. **Declarative macros** (\`macro_rules!\`) — pattern matching บน syntax
2. **Procedural macros** — โค้ดที่รับ TokenStream แล้ว return TokenStream

## macro_rules! — ใช้บ่อยสุด
- ใช้ \`!\` หลังชื่อเรียก (เช่น \`println!\`, \`vec!\`)
- Pattern matching บน Rust syntax
- จะถูก expand ตอน compile`,
        codeExamples: [
          {
            code: `// สร้าง macro เอง
macro_rules! say_hello {
    () => {
        println!("Hello!");
    };
    ($name:expr) => {
        println!("Hello, {}!", $name);
    };
}

macro_rules! create_vec {
    ( $( $x:expr ),* ) => {
        {
            let mut v = Vec::new();
            $( v.push($x); )*
            v
        }
    };
}

fn main() {
    say_hello!();
    say_hello!("Ferris");

    let scores = create_vec![100, 85, 92];
    println!("{:?}", scores);
}`,
            explanation: 'macro_rules! สร้าง macro ด้วย pattern matching / $x:expr = expression / $(...),* = ซ้ำหลายตัว',
            explanationEn: 'macro_rules! creates macros via pattern matching / $x:expr = expression / $(...),* = zero or more repetitions.',
            output: 'Hello!\nHello, Ferris!\n[100, 85, 92]',
          },
          {
            code: `// Macro ที่ใช้จริง: สร้าง HashMap ง่ายๆ
macro_rules! hashmap {
    ( $( $key:expr => $val:expr ),* $(,)? ) => {
        {
            let mut map = std::collections::HashMap::new();
            $( map.insert($key, $val); )*
            map
        }
    };
}

// Macro สำ���รับ timing code execution
macro_rules! time_it {
    ($label:expr, $block:expr) => {
        {
            let start = std::time::Instant::now();
            let result = $block;
            let elapsed = start.elapsed();
            println!("{}: {:?}", $label, elapsed);
            result
        }
    };
}

fn main() {
    // ใช้ hashmap! macro — สวยกว่าเขียนเอง
    let scores = hashmap! {
        "BM" => 100,
        "Nat" => 95,
        "Ferris" => 88,
    };
    println!("{:?}", scores);

    // ใช้ time_it! วัดเวลา
    let result = time_it!("Calculation", {
        (0..1_000_000).sum::<u64>()
    });
    println!("Result: {}", result);
}`,
            explanation: 'macro ช่วยลดโค้ดซ้ำ — hashmap! ใช้แทน HashMap::new() + insert หลายบรรทัด / time_it! วัดเวลาง่ายๆ',
            explanationEn: 'Macros reduce boilerplate — hashmap! replaces HashMap::new() + multiple inserts / time_it! measures execution time.',
            output: '{"BM": 100, "Nat": 95, "Ferris": 88}\nCalculation: 1.2ms\nResult: 499999500000',
          },
          {
            code: `// Derive macros — โค้ดที่ compiler สร้างให้
// Debug, Clone, PartialEq, Serialize, Deserialize ล้วนเป็น derive macros

#[derive(Debug, Clone, PartialEq)]
struct GameConfig {
    difficulty: String,
    max_players: u32,
    enable_pvp: bool,
}

// เราก็สร้าง "mini derive" ด้วย macro_rules! ได้
macro_rules! impl_default_config {
    ($struct_name:ident { $($field:ident : $val:expr),* $(,)? }) => {
        impl Default for $struct_name {
            fn default() -> Self {
                $struct_name {
                    $( $field: $val, )*
                }
            }
        }
    };
}

impl_default_config!(GameConfig {
    difficulty: "normal".to_string(),
    max_players: 4,
    enable_pvp: false,
});

fn main() {
    let config = GameConfig::default();
    println!("{:#?}", config);

    let custom = GameConfig {
        difficulty: "hard".into(),
        max_players: 8,
        enable_pvp: true,
    };
    println!("Same? {}", config == custom);
    println!("Clone: {:?}", config.clone());
}`,
            explanation: '#[derive] เป็น procedural macro ที่ compiler สร้างโค้ดให้ / macro_rules! เราสร้างเองได้ — ลดโค้ดซ้ำ',
            explanationEn: '#[derive] is a procedural macro that generates code / macro_rules! lets you create your own — reducing repetition.',
            output: 'GameConfig {\n    difficulty: "normal",\n    max_players: 4,\n    enable_pvp: false,\n}\nSame? false\nClone: GameConfig { difficulty: "normal", max_players: 4, enable_pvp: false }',
          },
        ],
        keyPoints: [
          'Macro สร้างโค้ดตอน compile time',
          'macro_rules! ใช้ pattern matching บน syntax',
          '$x:expr = match expression, $x:ty = match type',
          '$(...),* = repetition (ซ้ำหลายตัว)',
          '#[derive(...)] เป็น procedural macro',
        ],
        keyPointsEn: ['Macros generate code at compile time', 'macro_rules! uses pattern matching on Rust syntax', '$x:expr = expression, $x:ty = type', '$(...),* = repetition (zero or more)', '#[derive(...)] is a procedural macro'],
        contentEn: `# Macros — Code That Writes Code

A macro is "metaprogramming" — code that generates code at compile time.

## 2 Types:
1. **Declarative macros** (\`macro_rules!\`) — pattern matching on syntax
2. **Procedural macros** — code that processes TokenStreams

## macro_rules! — Most commonly used
- Invoked with \`!\` (e.g., \`println!\`, \`vec!\`)
- Pattern matching on Rust syntax
- Expanded at compile time`,
        analogy: 'Macro เหมือนเครื่องปั้มพิมพ์ — ใส่แม่พิมพ์ (pattern) แล้วปั้มโค้ดออกมาหลายชิ้น ไม่ต้องเขียนซ้ำ',
        analogyEn: 'A macro is like a stamp mold — set the template and stamp out code in bulk.',
        funFact: 'println! เป็น macro ไม่ใช่ function — เพราะมันต้องตรวจ format string ตอน compile time!',
        funFactEn: 'println! is a macro, not a function — because it validates the format string at compile time!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q25-1',
          type: 'multiple-choice',
          question: 'ทำไม println! มีเครื่องหมาย ! ?',
          options: [
            'บังคับ',
            'เพราะเป็น macro ไม่ใช่ function',
            'เพราะจะ panic ถ้า error',
            'เป็นแค่ชื่อ',
          ],
          correctAnswer: 1,
          explanation: '! หลังชื่อหมายถึงเรียก macro — macro ถูก expand เป็นโค้ดจริงตอน compile',
          questionEn: 'Why does println! have an exclamation mark?',
          optionsEn: ['Required', 'It is a macro, not a function', 'It panics on error', 'Just a name'],
          explanationEn: '! after a name means macro invocation — macros expand into real code at compile time.',
          difficulty: 1,
          relatedModules: [1, 2, 25],
          timeEstimate: 8,
        },
        {
          id: 'q25-2',
          type: 'true-false',
          question: 'Macro ทำงานตอน runtime',
          correctAnswer: 'false',
          explanation: 'Macro expand ตอน compile time — runtime เห็นแค่โค้ดที่ macro สร้างออกมา',
          questionEn: 'Macros execute at runtime',
          explanationEn: 'Macros expand at compile time — the runtime only sees the generated code.',
          difficulty: 1,
          relatedModules: [25],
          timeEstimate: 8,
        },
        {
          id: 'q25-3',
          type: 'multiple-choice',
          question: 'vec![1, 2, 3] เป็นอะไร?',
          options: [
            'function call',
            'macro invocation',
            'method call',
            'closure',
          ],
          correctAnswer: 1,
          explanation: 'vec! เป็น macro — สังเกตจาก ! ท้ายชื่อ',
          questionEn: 'What is vec![1, 2, 3]?',
          optionsEn: ['function call', 'macro invocation', 'method call', 'closure'],
          explanationEn: 'vec! is a macro — note the ! at the end.',
          difficulty: 1,
          relatedModules: [15, 25],
          timeEstimate: 8,
        },
        {
          id: 'q25-4',
          type: 'code-completion',
          question: 'สร้าง macro ง่ายๆ:\n\n___! greet {\n    () => { println!("Hi!"); };\n}',
          correctAnswer: 'macro_rules',
          explanation: 'macro_rules! ใช้สร้าง declarative macro ใน Rust',
          questionEn: 'Create a simple macro: ___! greet { () => { println!("Hi!"); }; }',
          explanationEn: 'macro_rules! creates declarative macros in Rust.',
          difficulty: 2,
          relatedModules: [25],
          timeEstimate: 10,
        },
        {
          id: 'q25-5',
          type: 'multiple-choice',
          question: '$( $x:expr ),* ใน macro หมายถึงอะไร?',
          options: [
            'expression เดียว',
            'ซ้ำ 0 หรือมากกว่า expressions คั่นด้วย comma',
            'ประเภท type',
            'ชื่อตัวแปร',
          ],
          correctAnswer: 1,
          explanation: '$(...),* = repetition — match 0+ items คั่นด้วย comma / $x:expr = แต่ละ item เป็น expression',
          questionEn: 'What does $( $x:expr ),* mean in a macro?',
          optionsEn: ['A single expression', 'Zero or more expressions separated by commas', 'A type specifier', 'A variable name'],
          explanationEn: '$(...),* = repetition matching 0+ comma-separated items / $x:expr = each item is an expression.',
          difficulty: 2,
          relatedModules: [25],
          timeEstimate: 12,
        },
        {
          id: 'q25-6',
          type: 'multiple-choice',
          question: '(สะสม) #[derive(Debug, Clone, Serialize)] เป็น macro ประเภทไหน?',
          options: [
            'Declarative macro (macro_rules!)',
            'Procedural derive macro',
            'Function-like macro',
            'ไม่ใช่ macro',
          ],
          correctAnswer: 1,
          explanation: '#[derive] เป็น procedural macro — compiler รันโค้ด Rust เพื่อสร้าง impl ให้อัตโนมัติ (ต่างจาก macro_rules! ที่ใช้ pattern matching)',
          questionEn: '(Cumulative) What type of macro is #[derive(Debug, Clone, Serialize)]?',
          optionsEn: ['Declarative macro', 'Procedural derive macro', 'Function-like macro', 'Not a macro'],
          explanationEn: '#[derive] is a procedural macro — the compiler runs Rust code to generate impl blocks automatically.',
          hintsEn: ['Derive macros analyze the struct definition and generate the impl block.'],
          difficulty: 3,
          relatedModules: [16, 25],
          hints: ['derive macro เป็น procedural macro ประเภทหนึ่ง — มันวิเคราะห์ struct definition แล้วสร้าง impl ให้'],
          timeEstimate: 15,
        },
        {
          id: 'q25-7',
          type: 'true-false',
          question: 'macro ใน Rust สามารถรับ type ต่างๆ เป็น parameter ได้ (เช่น $t:ty)',
          correctAnswer: 'true',
          explanation: 'macro fragment types: expr (expression), ty (type), ident (identifier), stmt (statement), pat (pattern) — รับได้หลาย syntax fragments',
          questionEn: 'Rust macros can accept various types as parameters (e.g., $t:ty)',
          explanationEn: 'Macro fragment types: expr, ty, ident, stmt, pat — macros can match many syntax fragments.',
          difficulty: 2,
          relatedModules: [25],
          timeEstimate: 10,
        },
      ],
      passingScore: 70,
      timeLimit: 240,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 26: Testing
  // ============================================================
  {
    id: 26,
    title: 'Testing',
    titleTh: 'Testing — เขียน test ให้โค้ด',
    description: '#[test], assert!, integration tests — มั่นใจว่าโค้ดทำงานถูก',
    difficulty: 3,
    category: 'advanced',
    prerequisites: [20],
    lessons: [
      {
        id: '26-1',
        title: 'Unit Tests & Integration Tests',
        content: `# Testing — ตรวจว่าโค้ดทำงานถูก

## Unit Tests
- อยู่ในไฟล์เดียวกับโค้ด
- ใช้ \`#[cfg(test)]\` module
- ใช้ \`#[test]\` attribute
- \`cargo test\` รัน

## Assert macros:
- \`assert!(bool)\` — ตรวจว่า true
- \`assert_eq!(a, b)\` — ตรวจว่าเท่ากัน
- \`assert_ne!(a, b)\` — ตรวจว่าไม่เท่ากัน
- \`#[should_panic]\` — ตรวจว่า panic

## Integration Tests
- อยู่ในโฟลเดอร์ \`tests/\`
- ทดสอบจากมุมมองผู้ใช้ library`,
        codeExamples: [
          {
            code: `fn calculate_damage(attack: i32, defense: i32) -> i32 {
    (attack - defense).max(0)
}

fn is_critical_hit(roll: f64) -> bool {
    roll >= 0.9
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_normal_damage() {
        assert_eq!(calculate_damage(50, 20), 30);
    }

    #[test]
    fn test_no_negative_damage() {
        assert_eq!(calculate_damage(10, 50), 0);
    }

    #[test]
    fn test_zero_defense() {
        assert_eq!(calculate_damage(100, 0), 100);
    }

    #[test]
    fn test_critical_hit() {
        assert!(is_critical_hit(0.95));
        assert!(!is_critical_hit(0.5));
    }

    #[test]
    #[should_panic(expected = "empty")]
    fn test_empty_vec_panics() {
        let v: Vec<i32> = vec![];
        let _ = v[0];  // panic!
    }
}`,
            explanation: '#[test] ทำให้ function เป็น test / assert_eq! ตรวจว่าเท่ากัน / #[should_panic] ตรวจว่า panic',
            explanationEn: '#[test] marks a function as a test / assert_eq! verifies equality / #[should_panic] asserts the code panics.',
            output: 'running 5 tests\ntest tests::test_normal_damage ... ok\ntest tests::test_no_negative_damage ... ok\ntest tests::test_zero_defense ... ok\ntest tests::test_critical_hit ... ok\ntest tests::test_empty_vec_panics ... ok',
          },
          {
            code: `// Test organization — group tests ด้วย module
struct Inventory {
    items: Vec<String>,
    max_size: usize,
}

impl Inventory {
    fn new(max_size: usize) -> Self {
        Inventory { items: Vec::new(), max_size }
    }

    fn add(&mut self, item: &str) -> Result<(), String> {
        if self.items.len() >= self.max_size {
            return Err(format!("Inventory full! max={}", self.max_size));
        }
        self.items.push(item.to_string());
        Ok(())
    }

    fn remove(&mut self, item: &str) -> Option<String> {
        if let Some(pos) = self.items.iter().position(|i| i == item) {
            Some(self.items.remove(pos))
        } else {
            None
        }
    }

    fn contains(&self, item: &str) -> bool {
        self.items.iter().any(|i| i == item)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    // Helper function สำหรับ tests
    fn sample_inventory() -> Inventory {
        let mut inv = Inventory::new(3);
        inv.add("Sword").unwrap();
        inv.add("Shield").unwrap();
        inv
    }

    #[test]
    fn test_add_item() {
        let mut inv = Inventory::new(5);
        assert!(inv.add("Potion").is_ok());
        assert!(inv.contains("Potion"));
    }

    #[test]
    fn test_full_inventory() {
        let mut inv = sample_inventory();
        inv.add("Helm").unwrap();
        let result = inv.add("Overflow");
        assert!(result.is_err());
        assert!(result.unwrap_err().contains("full"));
    }

    #[test]
    fn test_remove_item() {
        let mut inv = sample_inventory();
        let removed = inv.remove("Sword");
        assert_eq!(removed, Some("Sword".to_string()));
        assert!(!inv.contains("Sword"));
    }

    #[test]
    fn test_remove_nonexistent() {
        let mut inv = sample_inventory();
        assert_eq!(inv.remove("Dragon"), None);
    }
}`,
            explanation: 'จัดกลุ่ม tests ใน mod tests / helper function ลดโค้ดซ้ำ / test ทั้ง happy path และ error cases',
            explanationEn: 'Group tests in mod tests / helper functions reduce duplication / test both happy paths and error cases.',
            output: 'running 4 tests\ntest tests::test_add_item ... ok\ntest tests::test_full_inventory ... ok\ntest tests::test_remove_item ... ok\ntest tests::test_remove_nonexistent ... ok',
          },
          {
            code: `// Test Result return type + Custom assert messages
fn parse_score(input: &str) -> Result<i32, String> {
    let parts: Vec<&str> = input.split(':').collect();
    if parts.len() != 2 {
        return Err(format!("Invalid format: '{}'", input));
    }
    parts[1].trim().parse::<i32>()
        .map_err(|e| format!("Parse error: {}", e))
}

fn top_scores(scores: &[i32], n: usize) -> Vec<i32> {
    let mut sorted = scores.to_vec();
    sorted.sort_unstable_by(|a, b| b.cmp(a));
    sorted.into_iter().take(n).collect()
}

#[cfg(test)]
mod tests {
    use super::*;

    // Test ที่ return Result — ใช้ ? ได้เลย!
    #[test]
    fn test_parse_valid() -> Result<(), String> {
        let score = parse_score("BM:100")?;
        assert_eq!(score, 100);
        Ok(())
    }

    #[test]
    fn test_parse_invalid_format() {
        let result = parse_score("invalid");
        assert!(result.is_err(), "Should fail on invalid format");
    }

    #[test]
    fn test_parse_invalid_number() {
        let result = parse_score("BM:abc");
        assert!(result.is_err());
    }

    // Custom assert message — ช่วย debug เมื่อ test fail
    #[test]
    fn test_top_scores() {
        let scores = vec![50, 100, 75, 25, 90];
        let top3 = top_scores(&scores, 3);
        assert_eq!(
            top3, vec![100, 90, 75],
            "Top 3 of {:?} should be [100, 90, 75] but got {:?}",
            scores, top3
        );
    }

    #[test]
    fn test_top_scores_more_than_available() {
        let scores = vec![10, 20];
        let top5 = top_scores(&scores, 5);
        assert_eq!(top5.len(), 2, "Should return all if n > len");
    }
}`,
            explanation: 'Test function return Result — ใช้ ? ได้สะดวก / Custom messages ใน assert! ช่วย debug / ทดสอบ edge cases สำคัญ',
            explanationEn: 'Test functions returning Result allow the ? operator / Custom assert messages aid debugging / Always test edge cases.',
            output: 'running 5 tests\ntest tests::test_parse_valid ... ok\ntest tests::test_parse_invalid_format ... ok\ntest tests::test_parse_invalid_number ... ok\ntest tests::test_top_scores ... ok\ntest tests::test_top_scores_more_than_available ... ok',
          },
        ],
        keyPoints: [
          '#[test] ทำเครื่องหมายว่าเป็น test function',
          'assert!, assert_eq!, assert_ne! ตรวจเงื่อนไข',
          'cargo test รัน tests ทั้งหมด',
          '#[should_panic] ตรวจว่า function panic',
          'Integration tests อยู่ใน tests/ directory',
        ],
        keyPointsEn: ['#[test] marks a function as a test case', 'assert!, assert_eq!, assert_ne! verify conditions', 'cargo test runs all tests', '#[should_panic] verifies a function panics', 'Integration tests reside in tests/ directory'],
        contentEn: `# Testing — Verifying Your Code Works

Integration tests exercise the public API surface of your crate, verifying that multiple modules interact correctly under realistic conditions.

## Unit Tests
- Live in the same file as the code
- Use \`#[cfg(test)]\` module and \`#[test]\` attribute
- Run with \`cargo test\`

## Assert macros:
- \`assert!(bool)\` — asserts true
- \`assert_eq!(a, b)\` — asserts equality
- \`assert_ne!(a, b)\` — asserts inequality
- \`#[should_panic]\` — asserts code panics

## Integration Tests
- Located in \`tests/\` directory
- Test from an external perspective`,
        analogy: 'Test เหมือนซ้อมสอบ — ทำก่อนสอบจริง (deploy) เพื่อมั่นใจว่าพร้อม',
        analogyEn: 'Tests are like practice exams — take them before the real exam (deploy) to ensure readiness.',
        funFact: 'cargo test รัน tests แบบ parallel โดย default — ทำให้เร็ว! ถ้าต้องการ sequential ใช้ --test-threads=1',
        funFactEn: 'cargo test runs tests in parallel by default — for sequential, use --test-threads=1.',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q26-1',
          type: 'code-completion',
          question: 'เขียน test function:\n\n#[___]\nfn test_add() {\n    assert_eq!(2 + 2, 4);\n}',
          correctAnswer: 'test',
          explanation: '#[test] attribute ทำเครื่องหมายว่า function นี้เป็น test',
          questionEn: 'Write a test function: #[___] fn test_add() { assert_eq!(2+2, 4); }',
          explanationEn: 'The #[test] attribute marks a function as a test case.',
          difficulty: 1,
          relatedModules: [26],
          timeEstimate: 8,
        },
        {
          id: 'q26-2',
          type: 'multiple-choice',
          question: 'assert_eq!(a, b) ทำอะไร?',
          options: [
            'assign a = b',
            'ตรวจว่า a == b ถ้าไม่เท่า test fail',
            'ตรวจว่า a != b',
            'print a และ b',
          ],
          correctAnswer: 1,
          explanation: 'assert_eq! ตรวจว่า 2 ค่าเท่ากัน — ถ้าไม่เท่า test จะ fail พร้อมแสดงค่าทั้งสอง',
          questionEn: 'What does assert_eq!(a, b) do?',
          optionsEn: ['assigns a = b', 'checks a == b; fails if different', 'checks a != b', 'prints a and b'],
          explanationEn: 'assert_eq! checks two values are equal — if not, the test fails showing both values.',
          difficulty: 1,
          relatedModules: [26],
          timeEstimate: 8,
        },
        {
          id: 'q26-3',
          type: 'multiple-choice',
          question: 'คำสั่งไหนรัน tests?',
          options: ['cargo run', 'cargo test', 'cargo check', 'cargo build --test'],
          correctAnswer: 1,
          explanation: 'cargo test compile แล้วรัน tests ทั้งหมดในโปรเจค',
          questionEn: 'Which command runs tests?',
          optionsEn: ['cargo run', 'cargo test', 'cargo check', 'cargo build --test'],
          explanationEn: 'cargo test compiles and runs all tests in the project.',
          difficulty: 1,
          relatedModules: [2, 26],
          timeEstimate: 8,
        },
        {
          id: 'q26-4',
          type: 'true-false',
          question: '#[should_panic] ทำให้ test pass เมื่อโค้ดใน test panic',
          correctAnswer: 'true',
          explanation: '#[should_panic] กลับผลลัพธ์ — panic = pass / ไม่ panic = fail',
          questionEn: '#[should_panic] causes the test to pass when code panics',
          explanationEn: '#[should_panic] inverts the result — panic = pass / no panic = fail.',
          difficulty: 2,
          relatedModules: [26],
          timeEstimate: 10,
        },
        {
          id: 'q26-5',
          type: 'multiple-choice',
          question: '#[cfg(test)] ทำอะไร?',
          options: [
            'ทำให้ test เร็วขึ้น',
            'บอก compiler ว่า module นี้ compile เฉพาะตอนรัน cargo test เท่านั้น',
            'ทำให้ function เป็น test',
            'import test framework',
          ],
          correctAnswer: 1,
          explanation: '#[cfg(test)] = conditional compilation — โค้ดข้างในจะถูก compile เฉพาะตอน cargo test ไม่รวมใน production build',
          questionEn: 'What does #[cfg(test)] do?',
          optionsEn: ['Makes tests faster', 'Module only compiled during cargo test', 'Marks function as test', 'Imports test framework'],
          explanationEn: '#[cfg(test)] = conditional compilation — code inside is only compiled during cargo test, not in production.',
          difficulty: 2,
          relatedModules: [26],
          timeEstimate: 10,
        },
        {
          id: 'q26-6',
          type: 'code-completion',
          question: 'ตรวจว่า 2 ค่าไม่เท่ากัน:\n\n___!(result, expected_wrong_value);',
          correctAnswer: 'assert_ne',
          explanation: 'assert_ne! (assert not equal) ตรวจว่า 2 ค่าไม่เท่ากัน — ถ้าเท่ากัน test fail',
          questionEn: 'Assert two values are not equal: ___!(result, wrong_value);',
          explanationEn: 'assert_ne! checks two values differ — if equal, the test fails.',
          difficulty: 1,
          relatedModules: [26],
          timeEstimate: 8,
        },
        {
          id: 'q26-7',
          type: 'multiple-choice',
          question: '(สะสม) Test function ที่ return Result<(), String> มีข้อดีอะไร?',
          options: [
            'เร็วกว่า assert!',
            'ใช้ ? operator ได้ — ลดโค้ดที่ต้องเขียน unwrap ใน test',
            'ไม่ต้อง #[test]',
            'Test pass เสมอ',
          ],
          correctAnswer: 1,
          explanation: 'Return Result ทำให้ใช้ ? ได้ — สะดวกเมื่อ test ต้องเรียก function ที่ return Result หลายตัว แทน unwrap() ทุกบรรทัด',
          questionEn: '(Cumulative) What advantage does a test returning Result<(), String> provide?',
          optionsEn: ['Faster than assert!', 'Can use ? operator — avoids unwrap() everywhere', 'No need for #[test]', 'Test always passes'],
          explanationEn: 'Returning Result allows the ? operator — much cleaner than unwrap() on every line.',
          difficulty: 2,
          relatedModules: [14, 26],
          timeEstimate: 12,
        },
      ],
      passingScore: 70,
      timeLimit: 240,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 27: File I/O
  // ============================================================
  {
    id: 27,
    title: 'File I/O',
    titleTh: 'File I/O — อ่านเขียนไฟล์',
    description: 'std::fs, reading/writing files, paths — จัดการไฟล์ใน Rust',
    difficulty: 3,
    category: 'advanced',
    prerequisites: [14],
    lessons: [
      {
        id: '27-1',
        title: 'อ่านเขียนไฟล์',
        content: `# File I/O ใน Rust

## อ่านไฟล์:
- \`fs::read_to_string(path)\` — อ่านทั้งไฟล์เป็น String
- \`BufReader\` — อ่านทีละบรรทัด (ประหยัด memory)

## เขียนไฟล์:
- \`fs::write(path, content)\` — เขียนทับทั้งไฟล์
- \`File::create\` + \`write!\` — control มากกว่า
- \`OpenOptions\` — append, create, etc.

## ทุกอย่าง return Result!
ไฟล์อาจไม่มี, permission denied, disk เต็ม — ต้องจัดการ error ทุกกรณี`,
        codeExamples: [
          {
            code: `use std::fs;
use std::io::{self, BufRead, Write};

fn main() -> Result<(), Box<dyn std::error::Error>> {
    // เขียนไฟล์
    fs::write("scores.txt", "BM:100\\nNat:95\\nFerris:88")?;

    // อ่านทั้งไฟล์
    let content = fs::read_to_string("scores.txt")?;
    println!("=== File Content ===\\n{}", content);

    // อ่านทีละบรรทัด
    let file = fs::File::open("scores.txt")?;
    let reader = io::BufReader::new(file);
    for line in reader.lines() {
        let line = line?;
        let parts: Vec<&str> = line.split(':').collect();
        if parts.len() == 2 {
            println!("{} scored {}", parts[0], parts[1]);
        }
    }

    // ลบไฟล์
    fs::remove_file("scores.txt")?;
    Ok(())
}`,
            explanation: 'ทุก file operation return Result — ใช้ ? เพื่อ propagate error / BufReader อ่านทีละบรรทัดประหยัด memory',
            explanationEn: 'Every file operation returns Result — use ? to propagate errors / BufReader reads line by line to conserve memory.',
            output: '=== File Content ===\nBM:100\nNat:95\nFerris:88\nBM scored 100\nNat scored 95\nFerris scored 88',
          },
          {
            code: `use std::fs::{self, OpenOptions};
use std::io::Write;
use std::path::Path;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    // สร้าง directory
    fs::create_dir_all("game_data/saves")?;

    // Append to file (ไม่ลบข้อมูลเดิม)
    let mut log = OpenOptions::new()
        .create(true)
        .append(true)
        .open("game_data/activity.log")?;

    writeln!(log, "[2026-05-22] Player joined")?;
    writeln!(log, "[2026-05-22] Monster defeated: Dragon")?;
    writeln!(log, "[2026-05-22] Item found: Gold x500")?;

    // อ่าน log กลับมา
    let content = fs::read_to_string("game_data/activity.log")?;
    println!("=== Activity Log ===\\n{}", content);

    // ตรวจว่าไฟล์/โฟลเดอร์มีอยู่ไหม
    let save_path = Path::new("game_data/saves/slot1.json");
    println!("Save exists? {}", save_path.exists());

    // Cleanup
    fs::remove_file("game_data/activity.log")?;
    fs::remove_dir_all("game_data")?;
    Ok(())
}`,
            explanation: 'OpenOptions ให้ control มากกว่า fs::write — append ไม่ลบข้อมูลเดิม / Path::exists() ตรวจว่ามีไฟล์หรือไม่',
            explanationEn: 'OpenOptions provides finer control than fs::write — append preserves existing content / Path::exists() checks file existence.',
            output: '=== Activity Log ===\n[2026-05-22] Player joined\n[2026-05-22] Monster defeated: Dragon\n[2026-05-22] Item found: Gold x500\n\nSave exists? false',
          },
          {
            code: `use std::fs;
use std::io::{self, BufRead};
use std::collections::HashMap;

// สร้างระบบ save/load game ง่ายๆ ด้วย JSON
fn save_game(filename: &str, player: &str, score: i32, level: u32) -> io::Result<()> {
    let data = format!(
        r#"{{"player":"{}","score":{},"level":{}}}"#,
        player, score, level
    );
    fs::write(filename, data)
}

fn load_scores(filename: &str) -> Result<HashMap<String, i32>, Box<dyn std::error::Error>> {
    let mut scores = HashMap::new();
    let file = fs::File::open(filename)?;
    let reader = io::BufReader::new(file);

    for line in reader.lines() {
        let line = line?;
        // Format: "name:score"
        if let Some((name, score_str)) = line.split_once(':') {
            if let Ok(score) = score_str.trim().parse::<i32>() {
                scores.insert(name.to_string(), score);
            }
        }
    }
    Ok(scores)
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    // Save game
    save_game("save.json", "BM", 9999, 42)?;
    let saved = fs::read_to_string("save.json")?;
    println!("Saved: {}", saved);

    // Load leaderboard
    fs::write("leaderboard.txt", "BM:100\\nNat:95\\nFerris:88\\n")?;
    let scores = load_scores("leaderboard.txt")?;
    println!("Scores: {:?}", scores);

    // Cleanup
    fs::remove_file("save.json")?;
    fs::remove_file("leaderboard.txt")?;
    Ok(())
}`,
            explanation: 'ตัวอย่างจริง: save/load game — เขียน JSON + อ่าน custom format ทีละบรรทัด / split_once แยก key:value',
            explanationEn: 'Real-world example: save/load game — write JSON + read custom format line by line / split_once splits key:value.',
            output: 'Saved: {"player":"BM","score":9999,"level":42}\nScores: {"BM": 100, "Nat": 95, "Ferris": 88}',
          },
          {
            code: `use std::path::{Path, PathBuf};
use std::fs;

fn main() {
    // PathBuf = owned path (เหมือน String)
    // &Path = borrowed path (เหมือน &str)
    let mut config_path = PathBuf::from("/home/user");
    config_path.push(".config");
    config_path.push("game");
    config_path.set_extension("toml");
    println!("Config: {}", config_path.display());

    // Path methods
    let file_path = Path::new("/home/user/saves/game.json");
    println!("File name: {:?}", file_path.file_name());
    println!("Extension: {:?}", file_path.extension());
    println!("Parent: {:?}", file_path.parent());
    println!("Is absolute: {}", file_path.is_absolute());

    // List files in directory
    let current = Path::new(".");
    if let Ok(entries) = fs::read_dir(current) {
        println!("\\n=== Files in current dir ===");
        for entry in entries.take(5) {
            if let Ok(entry) = entry {
                let path = entry.path();
                let file_type = if path.is_dir() { "DIR " } else { "FILE" };
                println!("  [{}] {}", file_type, path.display());
            }
        }
    }
}`,
            explanation: 'PathBuf/Path จัดการ file paths ข้าม OS ได้ (Windows ใช้ \\ / Unix ใช้ /) / read_dir อ่านรายชื่อไฟล์ในโฟลเดอร์',
            explanationEn: 'PathBuf/Path handle cross-OS file paths (Windows \\, Unix /) / read_dir lists directory contents.',
            output: 'Config: /home/user/.config/game.toml\nFile name: Some("game.json")\nExtension: Some("json")\nParent: Some("/home/user/saves")\nIs absolute: true\n\n=== Files in current dir ===\n  [FILE] ./Cargo.toml\n  [DIR ] ./src\n  ...',
          },
        ],
        keyPoints: [
          'fs::read_to_string อ่านทั้งไฟล์ / fs::write เขียนทั้งไฟล์',
          'BufReader อ่านทีละบรรทัด (ดีกว่าสำหรับไฟล์ใหญ่)',
          'ทุก file op return Result — ต้องจัดการ error',
          'Path/PathBuf สำหรับจัดการ file paths',
        ],
        keyPointsEn: ['fs::read_to_string reads entire file / fs::write writes entire file', 'BufReader reads line by line (better for large files)', 'Every file op returns Result — errors must be handled', 'Path/PathBuf for cross-platform path manipulation'],
        contentEn: `# File I/O in Rust

## Reading:
- \`fs::read_to_string(path)\` — reads entire file into a String
- \`BufReader\` — reads line by line (memory-efficient)

## Writing:
- \`fs::write(path, content)\` — overwrites entire file
- \`File::create\` + \`write!\` — more control
- \`OpenOptions\` — append, create, etc.

## Everything returns Result!
Files may not exist, permission denied, disk full — every case must be handled.`,
        analogy: 'File I/O เหมือนเปิด-อ่าน-เขียนสมุดบันทึก / BufReader เหมือนอ่านทีละหน้า แทนที่จะถ่ายเอกสารทั้งเล่มมาก่อน',
        analogyEn: 'File I/O is like reading/writing a notebook / BufReader reads one page at a time instead of photocopying the whole book.',
        funFact: 'Rust ใช้ RAII (Resource Acquisition Is Initialization) — ไฟล์ถูกปิดอัตโนมัติเมื่อ File ตัวแปร out of scope!',
        funFactEn: 'Rust uses RAII — files are automatically closed when the File variable goes out of scope!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q27-1',
          type: 'code-completion',
          question: 'อ่านไฟล์ทั้งหมดเป็น String:\n\nlet content = fs::___(\"data.txt\")?;',
          correctAnswer: 'read_to_string',
          explanation: 'fs::read_to_string() อ่านเนื้อหาทั้งไฟล์เป็น String',
          questionEn: 'Read entire file as String: fs::___("data.txt")?;',
          explanationEn: 'fs::read_to_string() reads the entire file into a String.',
          difficulty: 1,
          relatedModules: [27],
          timeEstimate: 8,
        },
        {
          id: 'q27-2',
          type: 'multiple-choice',
          question: 'ทำไม file operations return Result?',
          options: [
            'เพราะไฟล์เปิดเร็ว-ช้าต่างกัน',
            'เพราะอาจเกิด error (ไฟล์ไม่มี, permission denied, disk เต็ม)',
            'เพราะ Rust บังคับให้ทุก function return Result',
            'ไม่มีเหตุผลพิเศษ',
          ],
          correctAnswer: 1,
          explanation: 'File I/O มีหลายกรณีที่อาจ error — Rust บังคับให้จัดการทุกกรณี',
          questionEn: 'Why do file operations return Result?',
          optionsEn: ['Different file speeds', 'Errors can occur (not found, permission denied, disk full)', 'All Rust functions return Result', 'No reason'],
          explanationEn: 'File I/O has many failure modes — Rust forces you to handle every case.',
          difficulty: 1,
          relatedModules: [14, 27],
          timeEstimate: 10,
        },
        {
          id: 'q27-3',
          type: 'true-false',
          question: 'ต้องเรียก file.close() เมื่อใช้ไฟล์เสร็จใ��� Rust',
          correctAnswer: 'false',
          explanation: 'Rust ใช้ RAII — File ถูกปิดอัตโนมัติเมื่อ out of scope ไม่ต���อง close() เอง',
          questionEn: 'You must call file.close() when done with a file in Rust',
          explanationEn: 'Rust uses RAII — files close automatically when the variable goes out of scope.',
          difficulty: 2,
          relatedModules: [8, 27],
          timeEstimate: 10,
        },
        {
          id: 'q27-4',
          type: 'multiple-choice',
          question: 'OpenOptions::new().append(true).open(path) ทำอะไร?',
          options: [
            'ลบไฟล์เดิมแล้วสร้างใหม่',
            'เปิดไฟล์แบบ append — เขียนต่อท้ายไม่ลบข้อมูลเดิม',
            'อ่านไฟล์อย่างเดียว',
            'เปิดไฟล์แบบ read-write',
          ],
          correctAnswer: 1,
          explanation: 'append(true) เปิดไฟล์แบบเขียนต่อท้าย — ข้อมูลเดิมยังอยู่ เขียนใหม่ต่อท้าย (เหมือน >> ใน terminal)',
          questionEn: 'What does OpenOptions::new().append(true).open(path) do?',
          optionsEn: ['Deletes file, creates new', 'Opens in append mode — writes at end, preserves existing', 'Read-only', 'Read-write'],
          explanationEn: 'append(true) opens in append mode — existing content preserved, new data written at end (like >> in terminal).',
          difficulty: 2,
          relatedModules: [27],
          timeEstimate: 10,
        },
        {
          id: 'q27-5',
          type: 'code-completion',
          question: 'ตรวจว่าไฟล์มีอยู่:\n\nlet exists = Path::new("data.txt").___();',
          correctAnswer: 'exists',
          explanation: 'Path::exists() return bool — ตรวจว่า path นั้นมีอยู่จริงในระบบไฟล์หรือไม่',
          questionEn: 'Check if file exists: Path::new("data.txt").___();',
          explanationEn: 'Path::exists() returns bool — checks whether the path exists on the filesystem.',
          difficulty: 1,
          relatedModules: [27],
          timeEstimate: 8,
        },
        {
          id: 'q27-6',
          type: 'multiple-choice',
          question: '(สะสม) BufReader ดีกว่า read_to_string ตอนไหน?',
          options: [
            'เมื่อไฟล์เล็กกว่า 1KB',
            'เมื่อไฟล์ใหญ่มาก — อ่านทีละบรรทัดไม่ต้องโหลดทั้งไฟล์เข้า memory',
            'เมื่อต้องการเขียนไฟล์',
            'ไม่มีข้อดีกว่า',
          ],
          correctAnswer: 1,
          explanation: 'ไฟล์ 1GB ถ้า read_to_string จะใช้ RAM 1GB! BufReader อ่านทีละบรรทัดประหยัด memory มาก',
          questionEn: '(Cumulative) When is BufReader better than read_to_string?',
          optionsEn: ['Files smaller than 1KB', 'Very large files — reads line by line without loading everything', 'When writing', 'No advantage'],
          explanationEn: 'A 1GB file with read_to_string uses 1GB RAM! BufReader reads line by line, using far less memory.',
          hintsEn: ['What happens with a 10GB file using read_to_string?'],
          difficulty: 2,
          relatedModules: [15, 27],
          hints: ['คิดว่าถ้าไฟล์ขนาด 10GB read_to_string จะใช้ RAM เท่าไหร่?'],
          timeEstimate: 12,
        },
        {
          id: 'q27-7',
          type: 'multiple-choice',
          question: 'PathBuf กับ &Path เปรียบเทียบได้กับอะไร?',
          options: [
            'Vec กับ &[T]',
            'String กับ &str',
            'i32 กับ &i32',
            'Box กับ &T',
          ],
          correctAnswer: 1,
          explanation: 'PathBuf = owned (เหมือน String) / &Path = borrowed (เหมือน &str) — pattern เดียวกัน: owned vs reference',
          questionEn: 'PathBuf and &Path are comparable to what?',
          optionsEn: ['Vec and &[T]', 'String and &str', 'i32 and &i32', 'Box and &T'],
          explanationEn: 'PathBuf = owned (like String) / &Path = borrowed (like &str) — same pattern.',
          difficulty: 2,
          relatedModules: [10, 27],
          timeEstimate: 12,
        },
      ],
      passingScore: 70,
      timeLimit: 180,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 28: CLI App Project
  // ============================================================
  {
    id: 28,
    title: 'CLI App Project',
    titleTh: 'สร้าง CLI App จริง',
    description: 'สร้างแอป command-line ด้วย clap — รับ arguments, subcommands, help text',
    difficulty: 3,
    category: 'advanced',
    prerequisites: [27],
    lessons: [
      {
        id: '28-1',
        title: 'สร้าง CLI App ด้วย clap',
        content: `# สร้าง CLI App — เครื่องมือจริงที่ใช้งานได้

## clap — Command Line Argument Parser
\`\`\`toml
[dependencies]
clap = { version = "4", features = ["derive"] }
\`\`\`

## ขั้นตอน:
1. กำหนดโครงสร้าง arguments ด้วย struct + derive
2. Parse arguments
3. ทำงานตาม arguments

## สิ่งที่ได้ฟรี:
- \`--help\` / \`-h\` — แสดงวิธีใช้
- \`--version\` / \`-V\` — แสดงเวอร์ชัน
- Error messages ถ้าใส่ argument ผิด`,
        codeExamples: [
          {
            code: `// ตัวอย่าง: Score Tracker CLI
use clap::{Parser, Subcommand};
use std::fs;
use std::collections::HashMap;

#[derive(Parser)]
#[command(name = "scores")]
#[command(about = "Track game scores")]
struct Cli {
    #[command(subcommand)]
    command: Commands,
}

#[derive(Subcommand)]
enum Commands {
    /// Add a score for a player
    Add {
        #[arg(short, long)]
        player: String,
        #[arg(short, long)]
        score: i32,
    },
    /// Show all scores
    List,
    /// Show top N players
    Top {
        #[arg(default_value = "3")]
        count: usize,
    },
}

// cargo run -- add --player BM --score 100
// cargo run -- list
// cargo run -- top 5`,
            explanation: 'clap derive macro สร้าง argument parser จาก struct / Subcommand enum กำหนด sub-commands',
            explanationEn: 'The clap derive macro generates an argument parser from a struct / Subcommand enum defines sub-commands.',
          },
          {
            code: `// อ่าน input จาก stdin — interactive CLI
use std::io::{self, Write};

fn prompt(message: &str) -> String {
    print!("{}", message);
    io::stdout().flush().unwrap();
    let mut input = String::new();
    io::stdin().read_line(&mut input).unwrap();
    input.trim().to_string()
}

fn main() {
    println!("=== Character Creator ===");
    let name = prompt("ชื่อตัวละคร: ");
    let class = prompt("คลาส (warrior/mage/archer): ");
    let level: u32 = prompt("เลเวล: ")
        .parse()
        .unwrap_or_else(|_| {
            println!("(ใส่ตัวเลขไม่ถูก ใช้ level 1)");
            1
        });

    println!("\\n=== สร้างตัวละครสำเร็จ! ===");
    println!("ชื่อ: {}", name);
    println!("คลาส: {}", class);
    println!("เลเวล: {}", level);
}`,
            explanation: 'stdin().read_line() อ่าน input จากผู้ใช้ / flush() บังคับให้ print ก่อนรอ input / parse() แปลง string เป็น number',
            explanationEn: 'stdin().read_line() reads user input / flush() forces output before waiting / parse() converts string to number.',
            output: '=== Character Creator ===\nชื่อตัวละคร: BM\nคลาส: mage\nเลเวล: 50\n\n=== สร้างตัวละครสำเร็จ! ===\nชื่อ: BM\nคลาส: mage\nเลเวล: 50',
          },
          {
            code: `// CLI App ที่อ่านไฟล์ + แสดงผลสวยๆ (mini grep)
use std::env;
use std::fs;
use std::process;

fn search_in_file(query: &str, filename: &str) -> Result<Vec<(usize, String)>, String> {
    let content = fs::read_to_string(filename)
        .map_err(|e| format!("ไม่สามารถเปิดไฟล์ '{}': {}", filename, e))?;

    let matches: Vec<(usize, String)> = content
        .lines()
        .enumerate()
        .filter(|(_, line)| line.to_lowercase().contains(&query.to_lowercase()))
        .map(|(i, line)| (i + 1, line.to_string()))
        .collect();

    Ok(matches)
}

fn main() {
    let args: Vec<String> = env::args().collect();

    if args.len() < 3 {
        eprintln!("Usage: {} <query> <filename>", args[0]);
        eprintln!("Example: {} rust src/main.rs", args[0]);
        process::exit(1);
    }

    let query = &args[1];
    let filename = &args[2];

    match search_in_file(query, filename) {
        Ok(matches) => {
            println!("Found {} matches for '{}' in {}:", matches.len(), query, filename);
            for (line_num, line) in &matches {
                println!("  L{}: {}", line_num, line);
            }
        }
        Err(e) => {
            eprintln!("Error: {}", e);
            process::exit(1);
        }
    }
}`,
            explanation: 'env::args() ดึง command line arguments / eprintln! พิมพ์ไป stderr / process::exit(1) จบโปรแกรมพร้อม error code',
            explanationEn: 'env::args() retrieves CLI arguments / eprintln! prints to stderr / process::exit(1) terminates with an error code.',
            output: 'Found 3 matches for \'rust\' in src/main.rs:\n  L1: // Rust CLI example\n  L5: fn rust_search() {\n  L12: println!("rust is great");',
          },
          {
            code: `// Progress bar + colored output — ทำ CLI สวยๆ
use std::thread;
use std::time::Duration;

fn progress_bar(current: u32, total: u32, width: u32) -> String {
    let percentage = current as f64 / total as f64;
    let filled = (percentage * width as f64) as u32;
    let empty = width - filled;

    format!(
        "[{}{}] {:.0}%",
        "#".repeat(filled as usize),
        "-".repeat(empty as usize),
        percentage * 100.0,
    )
}

fn colored(text: &str, color: &str) -> String {
    let code = match color {
        "red" => "31",
        "green" => "32",
        "yellow" => "33",
        "blue" => "34",
        "cyan" => "36",
        _ => "0",
    };
    format!("\\x1b[{}m{}\\x1b[0m", code, text)
}

fn main() {
    println!("{}", colored("=== Downloading Game Assets ===", "cyan"));

    for i in 0..=20 {
        print!("\\r  {} ", progress_bar(i, 20, 30));
        // std::io::Write::flush(&mut std::io::stdout()).unwrap();
        thread::sleep(Duration::from_millis(50));
    }
    println!();

    println!("  {} Download complete!", colored("✓", "green"));
    println!("  {} 42 files downloaded", colored("INFO", "blue"));
    println!("  {} 2 files skipped", colored("WARN", "yellow"));
}`,
            explanation: 'ANSI escape codes ทำให้ CLI มีสี / \\r (carriage return) ทำให้ progress bar อัพเดทบรรทัดเดิมได้',
            explanationEn: 'ANSI escape codes add color to CLI output / \\r (carriage return) lets the progress bar update in place.',
            output: '=== Downloading Game Assets ===\n  [##############################] 100% \n  ✓ Download complete!\n  INFO 42 files downloaded\n  WARN 2 files skipped',
          },
        ],
        keyPoints: [
          'clap parse command line arguments อัตโนมัติ',
          '#[derive(Parser)] สร้าง parser จาก struct',
          'Subcommand enum กำหนด sub-commands',
          '--help / --version ได้ฟรี',
        ],
        keyPointsEn: ['clap automatically parses CLI arguments', '#[derive(Parser)] generates a parser from a struct', 'Subcommand enum defines sub-commands', '--help / --version provided for free'],
        contentEn: `# Building a CLI App — A Real, Usable Tool

## clap — Command Line Argument Parser
Adds --help, --version, and error messages automatically from your struct definition.

## Steps:
1. Define argument structure with struct + derive
2. Parse arguments
3. Execute logic based on arguments`,
        analogy: 'CLI app เหมือนรีโมท TV — กดปุ่มต่างๆ (arguments) เพื่อสั่งให้โปรแกรมทำสิ่งที่ต้องการ',
        analogyEn: 'A CLI app is like a TV remote — press different buttons (arguments) to command the program.',
        funFact: 'เครื่องมือ CLI ชื่อดังมากมายเขียนด้วย Rust: ripgrep (rg), fd, bat, exa, starship, zoxide — เร็วกว่า GNU tools!',
        funFactEn: 'Many famous CLI tools are written in Rust: ripgrep, fd, bat, exa, starship, zoxide — faster than GNU equivalents!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q28-1',
          type: 'multiple-choice',
          question: 'crate ยอดนิยมสำหรับ CLI argument parsing คืออะไร?',
          options: ['argparse', 'clap', 'commander', 'yargs'],
          correctAnswer: 1,
          explanation: 'clap เป็น crate ยอดนิยมสำหรับ Rust CLI — รองรับ derive macro ทำให้ใช้ง่ายมาก',
          questionEn: 'What is the most popular crate for CLI argument parsing?',
          optionsEn: ['argparse', 'clap', 'commander', 'yargs'],
          explanationEn: 'clap is the most popular Rust CLI crate with ergonomic derive macro support.',
          difficulty: 1,
          relatedModules: [28, 20],
          timeEstimate: 8,
        },
        {
          id: 'q28-2',
          type: 'true-false',
          question: 'clap สร้าง --help ให้อัตโนมัติ',
          correctAnswer: 'true',
          explanation: 'clap สร้าง --help, --version และ error messages ให้ฟรี จาก struct definition',
          questionEn: 'clap automatically generates --help',
          explanationEn: 'clap generates --help, --version, and error messages for free from your struct.',
          difficulty: 1,
          relatedModules: [28],
          timeEstimate: 8,
        },
        {
          id: 'q28-3',
          type: 'multiple-choice',
          question: '(สะสม) CLI app ที่ดีควรจัดการ error ยังไง?',
          options: [
            'ใช้ unwrap() ทุกที่',
            'ใช้ Result + ? แล้วแสดง error message ที่เข้าใจง่าย',
            'ใช้ panic!',
            'ไม่ต้องจัดการ',
          ],
          correctAnswer: 1,
          explanation: 'CLI ที่ดีใช้ Result + ? แล้วแสดง error ที่เข้าใจง่าย — ไม่ควร panic ใส่ผู้ใช้',
          questionEn: '(Cumulative) How should a good CLI app handle errors?',
          optionsEn: ['unwrap() everywhere', 'Result + ? with user-friendly error messages', 'panic!', 'No error handling'],
          explanationEn: 'A good CLI uses Result + ? and displays clear error messages — never panic at the user.',
          difficulty: 2,
          relatedModules: [14, 27, 28],
          timeEstimate: 12,
        },
        {
          id: 'q28-4',
          type: 'code-completion',
          question: 'ดึง command line arguments:\n\nlet args: Vec<String> = std::env::___().collect();',
          correctAnswer: 'args',
          explanation: 'std::env::args() return iterator ของ command line arguments — ตัวแรก (args[0]) คือชื่อโปรแกรม',
          questionEn: 'Retrieve CLI arguments: std::env::___().collect();',
          explanationEn: 'std::env::args() returns an iterator of CLI arguments — args[0] is the program name.',
          difficulty: 1,
          relatedModules: [28],
          timeEstimate: 8,
        },
        {
          id: 'q28-5',
          type: 'multiple-choice',
          question: 'eprintln! ต่างจาก println! ยังไง?',
          options: [
            'eprintln เร็วกว่า',
            'eprintln พิมพ์ไป stderr / println พิมพ์ไป stdout',
            'eprintln มีสี / println ไม่มี',
            'ไม่ต่างกัน',
          ],
          correctAnswer: 1,
          explanation: 'eprintln! พิมพ์ไป stderr (standard error) — ใช้สำหรับ error messages เพื่อแยกจาก output ปกติ (stdout)',
          questionEn: 'How does eprintln! differ from println!?',
          optionsEn: ['eprintln is faster', 'eprintln prints to stderr / println to stdout', 'eprintln has color', 'No difference'],
          explanationEn: 'eprintln! prints to stderr — used for error messages separate from normal stdout output.',
          difficulty: 2,
          relatedModules: [4, 28],
          timeEstimate: 10,
        },
        {
          id: 'q28-6',
          type: 'true-false',
          question: 'process::exit(0) หมายถึงโปรแกรมจบแบบสำเร็จ',
          correctAnswer: 'true',
          explanation: 'exit code 0 = success / exit code 1+ = error — เป็นมาตรฐานของ Unix/Linux ที่ CLI tools ทุกตัวใช้',
          questionEn: 'process::exit(0) means the program completed successfully',
          explanationEn: 'Exit code 0 = success / 1+ = error — a Unix/Linux standard used by all CLI tools.',
          difficulty: 2,
          relatedModules: [28],
          timeEstimate: 10,
        },
        {
          id: 'q28-7',
          type: 'multiple-choice',
          question: '(สะสม) ถ้าจะทำ CLI app ที่อ่าน JSON config แล้วแสดงผล ต้องใช้ concepts จากโมดูลไหนบ้าง?',
          options: [
            'แค่ File I/O (27)',
            'File I/O (27) + Error Handling (14) + Struct (11) + CLI args (28)',
            'แค่ CLI args (28)',
            'ต้องใช้ async (23)',
          ],
          correctAnswer: 1,
          explanation: 'อ่านไฟล์ (27) + จัดการ error ถ้าไฟล์ไม่มี (14) + parse JSON เป็น struct (11) + รับ filename จาก arguments (28) — ทุกอย่างต่อกัน!',
          questionEn: '(Cumulative) CLI app reading JSON config needs which concepts?',
          optionsEn: ['File I/O (27) only', 'File I/O (27) + Error Handling (14) + Struct (11) + CLI args (28)', 'CLI args (28) only', 'Must use async (23)'],
          explanationEn: 'Read file (27) + handle errors (14) + parse JSON into struct (11) + get filename from args (28) — everything connects!',
          difficulty: 2,
          relatedModules: [11, 14, 27, 28],
          timeEstimate: 15,
        },
      ],
      passingScore: 70,
      timeLimit: 180,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 29: Web Server
  // ============================================================
  {
    id: 29,
    title: 'Web Server',
    titleTh: 'Web Server เบื้องต้น',
    description: 'สร้าง REST API ด้วย axum — routes, handlers, JSON',
    difficulty: 4,
    category: 'advanced',
    prerequisites: [23, 28],
    lessons: [
      {
        id: '29-1',
        title: 'REST API ด้วย axum',
        content: `# Web Server — สร้าง API ด้วย axum

## axum — web framework โดย tokio team
\`\`\`toml
[dependencies]
axum = "0.7"
tokio = { version = "1", features = ["full"] }
serde = { version = "1", features = ["derive"] }
serde_json = "1"
\`\`\`

## โครงสร้างหลัก:
1. **Router** — กำหนด routes (GET /api/scores)
2. **Handler** — ฟังก์ชันจัดการ request
3. **Extractor** — ดึงข้อมูลจาก request (Json, Path, Query)
4. **Response** — ส่ง response กลับ (Json, StatusCode)

## ทำไม axum?
- สร้างโดย tokio team (ecosystem เดียวกัน)
- Type-safe (ผิด type compile ไม่ผ่าน)
- เร็วมาก
- ไม่มี macro magic (เข้าใจง่ายกว่า actix-web)`,
        codeExamples: [
          {
            code: `use axum::{
    routing::{get, post},
    Json, Router,
};
use serde::{Deserialize, Serialize};

#[derive(Serialize)]
struct Player {
    name: String,
    score: i32,
}

#[derive(Deserialize)]
struct CreatePlayer {
    name: String,
    score: i32,
}

async fn get_players() -> Json<Vec<Player>> {
    Json(vec![
        Player { name: "BM".into(), score: 100 },
        Player { name: "Ferris".into(), score: 95 },
    ])
}

async fn create_player(Json(payload): Json<CreatePlayer>) -> Json<Player> {
    Json(Player {
        name: payload.name,
        score: payload.score,
    })
}

#[tokio::main]
async fn main() {
    let app = Router::new()
        .route("/players", get(get_players).post(create_player));

    let listener = tokio::net::TcpListener::bind("0.0.0.0:3000")
        .await.unwrap();
    axum::serve(listener, app).await.unwrap();
}`,
            explanation: 'axum ใช้ Router กำหนด routes + handler functions — type-safe ทั้งหมด compile ไม่ผ่านถ้าผิด type',
            explanationEn: 'axum uses Router to define routes + handler functions — fully type-safe, won\'t compile with type mismatches.',
          },
          {
            code: `use axum::{
    extract::{Path, Query, State},
    routing::get,
    Json, Router,
};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::sync::{Arc, Mutex};

// Shared state สำหรับ web server
type AppState = Arc<Mutex<HashMap<String, i32>>>;

#[derive(Deserialize)]
struct ScoreQuery {
    min_score: Option<i32>,
}

#[derive(Serialize)]
struct PlayerScore {
    name: String,
    score: i32,
}

// Path parameters: GET /player/:name
async fn get_player(
    Path(name): Path<String>,
    State(state): State<AppState>,
) -> Json<PlayerScore> {
    let scores = state.lock().unwrap();
    let score = scores.get(&name).copied().unwrap_or(0);
    Json(PlayerScore { name, score })
}

// Query parameters: GET /leaderboard?min_score=50
async fn leaderboard(
    Query(params): Query<ScoreQuery>,
    State(state): State<AppState>,
) -> Json<Vec<PlayerScore>> {
    let scores = state.lock().unwrap();
    let min = params.min_score.unwrap_or(0);
    let result: Vec<PlayerScore> = scores.iter()
        .filter(|(_, &score)| score >= min)
        .map(|(name, &score)| PlayerScore { name: name.clone(), score })
        .collect();
    Json(result)
}

// GET /leaderboard?min_score=80
// GET /player/BM`,
            explanation: 'axum extractors: Path (URL params) / Query (query string) / State (shared app state) — type-safe data extraction from HTTP requests',
            explanationEn: 'axum extractors: Path (URL params) / Query (query string) / State (shared app state) — type-safe HTTP data extraction.',
          },
          {
            code: `// Middleware + Error handling ใน web server
use axum::{
    http::StatusCode,
    response::{IntoResponse, Response},
    Json,
};
use serde::Serialize;

// Custom error type สำหรับ API
enum ApiError {
    NotFound(String),
    BadRequest(String),
    Internal(String),
}

#[derive(Serialize)]
struct ErrorResponse {
    error: String,
    code: u16,
}

impl IntoResponse for ApiError {
    fn into_response(self) -> Response {
        let (status, message) = match self {
            ApiError::NotFound(msg) => (StatusCode::NOT_FOUND, msg),
            ApiError::BadRequest(msg) => (StatusCode::BAD_REQUEST, msg),
            ApiError::Internal(msg) => (StatusCode::INTERNAL_SERVER_ERROR, msg),
        };

        let body = Json(ErrorResponse {
            error: message,
            code: status.as_u16(),
        });

        (status, body).into_response()
    }
}

// Handler ที่ return Result
async fn get_item(name: &str) -> Result<Json<String>, ApiError> {
    match name {
        "" => Err(ApiError::BadRequest("Name cannot be empty".into())),
        "secret" => Err(ApiError::NotFound("Item not found".into())),
        _ => Ok(Json(format!("Found: {}", name))),
    }
}`,
            explanation: 'Custom error types + IntoResponse = type-safe error handling ใน API — แต่ละ error ส่ง HTTP status code ที่ถูกต้อง',
            explanationEn: 'Custom error types + IntoResponse = type-safe API error handling — each error maps to the correct HTTP status code.',
          },
        ],
        keyPoints: [
          'axum เป็น web framework จาก tokio team',
          'Router กำหนด routes / Handler จัดการ request',
          'Json extractor สำหรับ request/response JSON',
          'serde สำหรับ serialize/deserialize JSON',
          'ทุกอย่าง type-safe — ผิด type compile ไม่ผ่าน',
        ],
        keyPointsEn: ['axum is a web framework by the tokio team', 'Router defines routes / Handler processes requests', 'Json extractor handles JSON serialization', 'serde provides serialize/deserialize', 'Everything is type-safe — type errors cause compile failures'],
        contentEn: `# Web Server — Building APIs with axum

## axum — web framework by the tokio team

## Core architecture:
1. **Router** — defines routes (GET /api/scores)
2. **Handler** — functions processing requests
3. **Extractor** — pulls data from requests (Json, Path, Query)
4. **Response** — sends responses (Json, StatusCode)

## Why axum?
- Built by the tokio team (same ecosystem)
- Type-safe (type errors caught at compile time)
- Extremely fast
- No macro magic (easier than actix-web)`,
        analogy: 'Web server เหมือนร้านอาหาร — Router คือเมนู (บอกว่ามีอะไร) / Handler คือพ่อครัว (ทำตาม order) / Json คือจาน (รูปแบบเสิร์ฟ)',
        analogyEn: 'A web server is like a restaurant — Router is the menu / Handler is the chef / Json is the plate (serving format).',
        funFact: 'Rust web servers เร็วกว่า Node.js/Express 5-10 เท่า และเร็วกว่า Python/Django 50-100 เท่า ในหลาย benchmarks!',
        funFactEn: 'Rust web servers are 5-10x faster than Node.js/Express and 50-100x faster than Python/Django in many benchmarks!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q29-1',
          type: 'multiple-choice',
          question: 'axum ใช้ async runtime ตัวไหน?',
          options: ['async-std', 'tokio', 'smol', 'ไม่ต้องใช้'],
          correctAnswer: 1,
          explanation: 'axum สร้างโดย tokio team — ใช้ tokio เป็น async runtime',
          questionEn: 'Which async runtime does axum use?',
          optionsEn: ['async-std', 'tokio', 'smol', 'Not needed'],
          explanationEn: 'axum is built by the tokio team — uses tokio as its async runtime.',
          difficulty: 1,
          relatedModules: [23, 29],
          timeEstimate: 8,
        },
        {
          id: 'q29-2',
          type: 'multiple-choice',
          question: 'serde ใช้ทำอะไร?',
          options: [
            'Routing',
            'Serialize/Deserialize ข้อมูล (เช่น JSON)',
            'Database connection',
            'HTML rendering',
          ],
          correctAnswer: 1,
          explanation: 'serde = SERialize + DEserialize — แปลง struct <-> JSON/TOML/etc.',
          questionEn: 'What is serde used for?',
          optionsEn: ['Routing', 'Serializing/deserializing data (e.g., JSON)', 'Database connections', 'HTML rendering'],
          explanationEn: 'serde = SERialize + DEserialize — converts between structs and JSON/TOML/etc.',
          difficulty: 1,
          relatedModules: [29, 20],
          timeEstimate: 8,
        },
        {
          id: 'q29-3',
          type: 'true-false',
          question: 'axum ต้องใช้ macro บน handler function เหมือน #[get("/")]',
          correctAnswer: 'false',
          explanation: 'axum ใช้ Router::new().route("/", get(handler)) ไม่ต้อง macro บน function — ต่างจาก actix-web',
          questionEn: 'axum requires a macro on handler functions like #[get("/")]',
          explanationEn: 'axum uses Router::new().route("/", get(handler)) — no macros on functions, unlike actix-web.',
          difficulty: 2,
          relatedModules: [29],
          timeEstimate: 10,
        },
        {
          id: 'q29-4',
          type: 'multiple-choice',
          question: '(สะสม) ทำไม Rust web server ถึงเร็วกว่า Node.js มาก?',
          options: [
            'Rust ใช้ HTTP/3',
            'Rust compile เป็น native code + ไม่มี GC + zero-cost abstractions',
            'Node.js เขียนด้วย Python ข้างใน',
            'Rust ใช้ UDP แทน TCP',
          ],
          correctAnswer: 1,
          explanation: 'Native code + ไม่มี GC pause + zero-cost abstractions = memory น้อย + latency ต่ำ + throughput สูง',
          questionEn: '(Cumulative) Why are Rust web servers much faster than Node.js?',
          optionsEn: ['Rust uses HTTP/3', 'Native code + no GC + zero-cost abstractions', 'Node.js is written in Python', 'Rust uses UDP instead of TCP'],
          explanationEn: 'Native code + no GC pauses + zero-cost abstractions = low memory + low latency + high throughput.',
          difficulty: 2,
          relatedModules: [1, 8, 23, 29],
          timeEstimate: 15,
        },
        {
          id: 'q29-5',
          type: 'code-completion',
          question: 'ดึง URL parameter ใน axum handler:\n\nasync fn get_user(___(name): Path<String>) -> String {\n    format!("User: {}", name)\n}',
          correctAnswer: 'Path',
          explanation: 'Path extractor ดึง URL parameter จาก route เช่น /user/:name — axum destructure ให้เลย',
          questionEn: 'Extract URL parameter in axum: ___(name): Path<String>',
          explanationEn: 'Path extractor retrieves URL parameters from the route — axum destructures it for you.',
          difficulty: 2,
          relatedModules: [29],
          timeEstimate: 10,
        },
        {
          id: 'q29-6',
          type: 'multiple-choice',
          question: 'axum ใช้ State(state) สำหรับอะไร?',
          options: [
            'เก็บ session ของ user',
            'Share ข้อมูลระหว่าง handlers ทุกตัว (เช่น database connection, config)',
            'เก็บ HTTP status code',
            'Middleware configuration',
          ],
          correctAnswer: 1,
          questionEn: 'What is State(state) used for in axum?',
          optionsEn: ['Storing user sessions', 'Sharing data between all handlers (DB connections, config)', 'Storing HTTP status codes', 'Middleware configuration'],
          explanation: 'State extractor ให้ทุก handler เข้าถึง shared data เช่น DB pool, config — ใช้ Arc เพื��อ share ข้าม threads',
          explanationEn: 'The State extractor lets all handlers access shared data like DB pools and config — uses Arc for thread-safe sharing.',
          difficulty: 2,
          relatedModules: [21, 22, 29],
          timeEstimate: 12,
        },
        {
          id: 'q29-7',
          type: 'multiple-choice',
          question: '(สะสม) Web server ที่ดีควรใช้ Arc<Mutex<T>> สำหรับ shared state เพราะอะไร?',
          options: [
            'เป็น convention ไม่มีเหตุผลพิเศษ',
            'Arc ให้หลาย threads เข้าถึงได้ / Mutex ป้องกัน data race เมื่อ requests มาพร้อมกัน',
            'ทำให้เร็วขึ้น',
            'ทำให้ไม่ต้องจัด��าร error',
          ],
          correctAnswer: 1,
explanation: 'Web server รับ requests จากหลาย threads พร้อมกัน — Arc (shared ownership ข้าม threads) + Mutex (exclusive access) ป้องกัน data race',
          questionEn: '(Cumulative) Why use Arc<Mutex<T>> for web server shared state?',
          optionsEn: ['Just a convention', 'Arc enables multi-thread access / Mutex prevents data races', 'Improves performance', 'Eliminates error handling'],
          explanationEn: 'A web server handles concurrent requests — Arc (shared across threads) + Mutex (exclusive access) prevents data races.',
          hintsEn: ['Two requests modifying the same HashMap simultaneously — you need a lock!'],
          difficulty: 3,
          relatedModules: [21, 22, 29],
          hints: ['คิดว่า request 2 ตัวมาพร้อมกันแล้วจะแก้ไข HashMap เดียวกัน — ต้อง lock!'],
          timeEstimate: 18,
        },
      ],
      passingScore: 70,
      timeLimit: 240,
      canReviewPrevModules: true,
    },
  },

  // ============================================================
  // MODULE 30: Final Project
  // ============================================================
  {
    id: 30,
    title: 'Final Project',
    titleTh: 'Final Project — สร้าง project จริง',
    description: 'นำทุกอย่างที่เรียนมาสร้างโปรเจคจริง — ออกแบบ เขียน ทดสอบ deploy',
    difficulty: 5,
    category: 'advanced',
    prerequisites: [29],
    lessons: [
      {
        id: '30-1',
        title: 'วางแผนและสร้าง Project',
        content: `# Final Project — รวมทุกอย่าง!

## ตัวเลือกโปรเจค:

### 1. Game Score Tracker API
- REST API เก็บคะแนนเกม
- ใช้: axum, serde, HashMap/file storage
- Features: CRUD scores, leaderboard, search

### 2. Personal CLI Todo App
- CLI app จัดการ todo list
- ใช้: clap, serde_json, file I/O
- Features: add, list, complete, delete, filter

### 3. Chat Server
- Simple chat server + client
- ใช้: tokio, channels, Arc<Mutex>
- Features: multiple clients, rooms, history

### 4. Markdown → HTML Converter
- แปลง markdown เป็น HTML
- ใช้: file I/O, String processing, regex
- Features: headers, bold, italic, links, code blocks

## โครงสร้างโปรเจคที่ดี:
\`\`\`
my-project/
├── Cargo.toml
├── src/
│   ├── main.rs        <- entry point
│   ├── lib.rs         <- core logic
│   ├── models.rs      <- data structs
│   ├── handlers.rs    <- request handlers
│   └── errors.rs      <- custom errors
├── tests/
│   └── integration.rs
└── README.md
\`\`\`

## Checklist:
- [ ] ใช้ struct + impl อย่างน้อย 2 ตัว
- [ ] ใช้ enum อย่างน้อย 1 ตัว
- [ ] จัดการ error ด้วย Result (ไม่ใช่ unwrap)
- [ ] เขียน tests อย่างน้อย 5 test cases
- [ ] แบ่งโค้ดเป็น modules
- [ ] มี README อธิบายวิธีใช้
- [ ] ใช้ cargo fmt + cargo clippy`,
        codeExamples: [
          {
            code: `// ตัวอย่างโครงสร้าง: Todo CLI App
use clap::{Parser, Subcommand};
use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize, Clone)]
struct Todo {
    id: u32,
    title: String,
    completed: bool,
}

#[derive(Debug)]
enum AppError {
    IoError(std::io::Error),
    JsonError(serde_json::Error),
    NotFound(u32),
}

impl std::fmt::Display for AppError {
    fn fmt(&self, f: &mut std::fmt::Formatter) -> std::fmt::Result {
        match self {
            AppError::IoError(e) => write!(f, "File error: {}", e),
            AppError::JsonError(e) => write!(f, "JSON error: {}", e),
            AppError::NotFound(id) => write!(f, "Todo #{} not found", id),
        }
    }
}

// struct, enum, error handling, traits, modules
// ทุกอย่างที่เรียนมา!`,
            explanation: 'โปรเจคจริงใช้ทุกอย่าง — struct, enum, traits, error handling, modules, file I/O, testing',
            explanationEn: 'A real project uses everything — structs, enums, traits, error handling, modules, file I/O, and testing.',
          },
        ],
        keyPoints: [
          'เลือกโปรเจคที่สนใจ — แรงจูงใจสำคัญ!',
          'วางแผนก่อนเขียน — กำหนด structs/enums/modules',
          'จัดการ error ด้วย Result ทุกจุด',
          'เขียน tests ควบคู่กับ code',
          'ใช้ cargo fmt/clippy ทำให้โค้ดสะอาด',
        ],
        keyPointsEn: ['Choose a project that interests you — motivation matters!', 'Plan before coding — define structs/enums/modules', 'Handle errors with Result at every point', 'Write tests alongside code', 'Use cargo fmt/clippy for clean code'],
        contentEn: `# Final Project — Putting It All Together!

## Project Options:
1. **Game Score Tracker API** — REST API with axum, serde, HashMap
2. **CLI Todo App** — clap, serde_json, file I/O
3. **Chat Server** — tokio, channels, Arc<Mutex>
4. **Markdown to HTML** — file I/O, String processing, regex

## Good project structure:
\`\`\`
my-project/
├── Cargo.toml
├── src/
│   ├── main.rs, lib.rs, models.rs, handlers.rs, errors.rs
├── tests/
└── README.md
\`\`\``,
        analogy: 'Final project เหมือนทำอาหารจาน masterpiece — ใช้ทุกเทคนิคที่เรียนมา (หั่น สับ ผัด ทอด) รวมเป็นจานเดียวที่สมบูรณ์',
        analogyEn: 'The final project is like cooking a masterpiece — every technique you learned combined into one complete creation.',
        funFact: 'โปรเจค Rust ที่ดีที่สุดหลายตัวเกิดจากคนที่เพิ่งเรียน Rust เสร็จ — ripgrep, fd, bat ล้วนเริ่มจาก "ลองทำอะไรสักอย่าง"!',
        funFactEn: 'Many great Rust projects were created by people who just finished learning — ripgrep, fd, bat all started as "let me try building something"!',
      },
      {
        id: '30-2',
        title: 'Best Practices & Deploy',
        content: `# Best Practices

## Code Quality:
1. \`cargo fmt\` — format โค้ดให้สวย
2. \`cargo clippy\` — linter ที่ฉลาดมาก (บอก idiomatic Rust)
3. \`cargo doc --open\` — สร้าง documentation

## Error Handling:
- ใช้ \`thiserror\` crate สำหรับ custom errors
- ใช้ \`anyhow\` crate สำหรับ application errors

## Deploy:
- \`cargo build --release\` สร้าง optimized binary
- Binary เดียว ไม่ต้อง install runtime (ต่างจาก Python/Node)
- Cross-compile ไป Linux: \`cargo build --target x86_64-unknown-linux-gnu\`

## Share:
- Push ขึ้น GitHub
- Publish ไป crates.io (ถ้าเป็น library)
- สร้าง release ใน GitHub Releases`,
        codeExamples: [
          {
            code: `# Build & Deploy
cargo fmt                    # format code
cargo clippy                 # lint
cargo test                   # run tests
cargo build --release        # optimized build

# Binary อยู่ที่ target/release/my-app
# ส่งไฟล์เดียวนี้ให้ใครก็รันได้เลย!

# Cross-compile
rustup target add x86_64-unknown-linux-gnu
cargo build --release --target x86_64-unknown-linux-gnu`,
            explanation: 'Rust build เป็น single binary ไม่ต้อง install runtime เหมือน Python/Node — แจกไฟล์เดียวใช้ได้เลย!',
            explanationEn: 'Rust builds a single binary — no runtime needed like Python/Node. One file, just works!',
          },
          {
            code: `// Project structure ตัวอย่าง: Game Score Tracker
// src/main.rs — entry point
use clap::{Parser, Subcommand};
// mod models;
// mod storage;
// mod errors;

#[derive(Parser)]
#[command(name = "gamescore", about = "Track your game scores")]
struct Cli {
    #[command(subcommand)]
    command: Commands,
}

#[derive(Subcommand)]
enum Commands {
    /// Add a new score
    Add { player: String, score: i32 },
    /// Show top players
    Top { #[arg(default_value = "5")] count: usize },
    /// Show player stats
    Stats { player: String },
}

// ใช้ทุก concepts:
// - struct + enum (11, 12)
// - traits / derive (16)
// - error handling Result (14)
// - modules (20)
// - file I/O (27)
// - CLI args (28)
// - collections HashMap (15)
// - closures for sort/filter (19)
// - String vs &str (10)
// - borrowing & references (9)
//
// cargo run -- add BM 100
// cargo run -- top 3
// cargo run -- stats BM`,
            explanation: 'โปรเจคจริงรวมทุกอย่าง — clap (CLI), modules (แบ่งไฟล์), error handling (Result), file I/O (save/load), collections (HashMap), closures (sort/filter)',
            explanationEn: 'A real project combines everything — clap (CLI), modules, error handling (Result), file I/O, collections (HashMap), closures.',
          },
        ],
        keyPoints: [
          'cargo fmt + clippy ทำให้โค้ดสะอาดและ idiomatic',
          'cargo build --release สร้าง optimized binary',
          'Rust binary = single file, ไม่ต้อง runtime',
          'Cross-compile ข้ามแพลตฟอร์มได้',
        ],
        keyPointsEn: ['cargo fmt + clippy keep code clean and idiomatic', 'cargo build --release produces an optimized binary', 'Rust binary = single file, no runtime required', 'Cross-compilation to other platforms is straightforward'],
        contentEn: `# Best Practices

## Code Quality:
1. \`cargo fmt\` — consistent formatting
2. \`cargo clippy\` — smart linter for idiomatic Rust
3. \`cargo doc --open\` — generates documentation

## Deploy:
- \`cargo build --release\` — optimized binary
- Single binary, no runtime needed
- Cross-compile: \`cargo build --target x86_64-unknown-linux-gnu\``,
        analogy: 'Deploy Rust app เหมือนส่ง USB ที่มีโปรแกรมพร้อมใช้ — เสียบแล้วรันได้เลย ไม่ต้อง install อะไรเพิ่ม',
        analogyEn: 'Deploying a Rust app is like handing someone a USB with the program ready to go — plug in and run.',
        funFact: 'Discord ใช้ Rust ใน production ทำให้ลด memory usage จาก 1GB เหลือ 10MB สำหรับ service ตัวหนึ่ง!',
        funFactEn: 'Discord uses Rust in production — reducing memory from 1GB to 10MB for one service!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q30-1',
          type: 'multiple-choice',
          question: 'คำสั่งไหนสร้าง optimized binary?',
          options: ['cargo build', 'cargo build --release', 'cargo run', 'cargo test'],
          correctAnswer: 1,
          explanation: '--release flag เปิด optimizations — binary เล็กกว่าและเร็วกว่า debug build มาก',
          questionEn: 'Which command produces an optimized binary?',
          optionsEn: ['cargo build', 'cargo build --release', 'cargo run', 'cargo test'],
          explanationEn: '--release enables optimizations — smaller and significantly faster than debug builds.',
          difficulty: 1,
          relatedModules: [2, 30],
          timeEstimate: 8,
        },
        {
          id: 'q30-2',
          type: 'multiple-choice',
          question: 'cargo clippy ทำอะไร?',
          options: [
            'Compile โค้ด',
            'Lint โค้ด — แนะนำ idiomatic Rust',
            'Format โค้ด',
            'Run tests',
          ],
          correctAnswer: 1,
          explanation: 'clippy เป็น linter ที่บอกว่าโค้ดควรเขียนยังไงให้เป็น idiomatic Rust',
          questionEn: 'What does cargo clippy do?',
          optionsEn: ['Compiles code', 'Lints code — suggests idiomatic Rust', 'Formats code', 'Runs tests'],
          explanationEn: 'clippy is a linter that suggests how to write more idiomatic Rust code.',
          difficulty: 1,
          relatedModules: [30],
          timeEstimate: 8,
        },
        {
          id: 'q30-3',
          type: 'ordering',
          question: 'เรียงลำดับขั้นตอน deploy Rust app',
          options: [
            'cargo build --release',
            'cargo test',
            'cargo clippy',
            'ส่ง binary ไป server',
          ],
          correctAnswer: 'cargo clippy,cargo test,cargo build --release,ส่ง binary ไป server',
          explanation: 'lint > test > build release > deploy — ตรวจโค้ด > ทดสอบ > build > deploy',
          questionEn: 'Order the deploy steps for a Rust app',
          optionsEn: ['cargo build --release', 'cargo test', 'cargo clippy', 'Send binary to server'],
          explanationEn: 'lint > test > build release > deploy — check code > test > build > deploy.',
          difficulty: 2,
          relatedModules: [26, 30],
          timeEstimate: 15,
        },
        {
          id: 'q30-4',
          type: 'true-false',
          question: 'Rust binary ต้อง install Rust runtime บนเครื่องเป้าหมายก่อนรัน',
          correctAnswer: 'false',
          explanation: 'Rust compile เป็น native binary — ไม่ต้อง runtime เลย ส่งไฟล์เดียวรันได้เลย!',
          questionEn: 'A Rust binary requires installing the Rust runtime on the target machine',
          explanationEn: 'Rust compiles to a native binary — no runtime needed. One file runs anywhere!',
          difficulty: 1,
          relatedModules: [1, 30],
          timeEstimate: 8,
        },
        {
          id: 'q30-5',
          type: 'multiple-choice',
          question: '(สะสม Final) จากทุกโมดูลที่เรียนมา — ข้อไหนเป็นจุดเด่นที่สุดของ Rust?',
          options: [
            'Syntax ง่าย',
            'Memory safety + Performance + Zero-cost abstractions',
            'มี library เยอะที่สุด',
            'เขียนได้น้อยบรรทัดที่สุด',
          ],
          correctAnswer: 1,
          explanation: 'Rust เด่นที่ปลอดภัย (ownership/borrowing) + เร็ว (no GC) + ไม่เสีย performance จาก abstraction — นี่คือเหตุผลที่คนใช้ Rust!',
          questionEn: '(Final) What is Rust\'s greatest strength?',
          optionsEn: ['Simple syntax', 'Memory safety + Performance + Zero-cost abstractions', 'Most libraries', 'Fewest lines of code'],
          explanationEn: 'Rust excels at safety (ownership/borrowing) + speed (no GC) + zero-cost abstractions.',
          difficulty: 2,
          relatedModules: [1, 8, 9, 17, 30],
          timeEstimate: 15,
        },
        {
          id: 'q30-6',
          type: 'multiple-choice',
          question: '(Cumulative) โค้ดนี้ใช้ concepts จากกี่โมดูล?\n\n#[derive(Debug, Serialize)]\nstruct Player { name: String, hp: i32 }\nimpl Player {\n    fn new(name: &str) -> Self { ... }\n    fn is_alive(&self) -> bool { self.hp > 0 }\n}',
          options: [
            '3 โมดูล (struct, String, bool)',
            '5 โมดูล (struct, methods, String vs &str, traits/derive, borrowing)',
            '2 โมดูล (struct, function)',
            '7 โมดูล',
          ],
          correctAnswer: 1,
          explanation: 'struct (11) + impl methods (11) + &str parameter (10) + derive traits (16) + &self borrowing (9) = 5 concepts!',
          questionEn: '(Cumulative) How many module concepts does this code use? #[derive(Debug, Serialize)] struct Player { name: String, hp: i32 } impl Player { fn new(name: &str) -> Self { ... } }',
          optionsEn: ['3 (struct, String, bool)', '5 (struct, methods, String/&str, traits/derive, borrowing)', '2 (struct, function)', '7'],
          explanationEn: 'struct (11) + impl methods (11) + &str parameter (10) + derive traits (16) + &self borrowing (9) = 5 concepts!',
          hintsEn: ['Count: struct, impl, &str, #[derive], &self — which module does each come from?'],
          difficulty: 3,
          relatedModules: [9, 10, 11, 16, 30],
          hints: ['นับ: struct, impl, &str, #[derive], &self — แต่ละอันมาจากโมดูลไหน?'],
          timeEstimate: 25,
        },
        {
          id: 'q30-7',
          type: 'multiple-choice',
          question: 'thiserror กับ anyhow ต่างกันยังไง?',
          questionEn: 'How do thiserror and anyhow differ?',
          optionsEn: ['No difference', 'thiserror creates custom error types (libraries) / anyhow handles errors simply (applications)', 'anyhow is faster', 'thiserror only for web servers'],
          options: [
            'ไม่ต่างกัน',
            'thiserror สร้าง custom error types (library) / anyhow จัดการ error ง่ายๆ (application)',
            'anyhow เร็วกว่า',
            'thiserror ใช้ได้เฉพาะกับ web server',
          ],
          correctAnswer: 1,
          explanation: 'thiserror = สร้าง custom Error types ด้วย derive macro (เหมาะกับ library) / anyhow = ครอบ error ทุกชนิด��่ายๆ (เหมาะกับ application)',
          explanationEn: 'thiserror creates custom Error types via derive macro (for libraries) / anyhow wraps any error simply (for applications).',
          difficulty: 2,
          relatedModules: [14, 20, 30],
          timeEstimate: 12,
        },
        {
          id: 'q30-8',
          type: 'ordering',
          question: 'เรียงลำดับขั้นตอนสร้างโปรเจค Rust จากเริ่มจนเสร็จ',
          options: [
            'cargo new my-project',
            'เขียน struct/enum + logic',
            'เขีย��� tests',
            'cargo clippy + fmt',
            'cargo build --release',
          ],
          correctAnswer: 'cargo new my-project,เขียน struct/enum + logic,เขียน tests,cargo clippy + fmt,cargo build --release',
          explanation: 'สร้างโปรเจค > เขียน code > test > lint/format > build production — วงจรพัฒนาที่ดี',
          questionEn: 'Order the steps of building a Rust project',
          optionsEn: ['cargo new', 'Write struct/enum + logic', 'Write tests', 'cargo clippy + fmt', 'cargo build --release'],
          explanationEn: 'Create project > write code > test > lint/format > build production — a healthy development cycle.',
          difficulty: 2,
          relatedModules: [2, 26, 30],
          timeEstimate: 15,
        },
      ],
      passingScore: 70,
      timeLimit: 360,
      canReviewPrevModules: true,
    },
  },
];
