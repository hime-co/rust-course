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
          },
        ],
        keyPoints: [
          'Rust เร็วเท่า C/C++ แต่ปลอดภัยกว่า',
          'Compiler ช่วยจับ bug ก่อนรันโปรแกรม',
          'บริษัทใหญ่ๆ เช่น Discord, AWS, Cloudflare ใช้ Rust',
          'โปรแกรม Rust เริ่มที่ fn main()',
        ],
        analogy: 'Rust เหมือนเกมที่มี tutorial บังคับ — อาจรู้สึกยุ่งยากตอนแรก แต่พอผ่านไปแล้วจะเล่นได้ดีกว่าคนอื่นเยอะ เพราะ compiler สอนเราตั้งแต่แรก',
        funFact: 'Rust ได้รับโหวตเป็น "ภาษาที่นักพัฒนาอยากเขียนมากที่สุด" บน Stack Overflow ติดต่อกัน 8 ปีซ้อน (2016-2023)!',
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
          },
        ],
        keyPoints: [
          'Rust เร็วเท่า C แต่ปลอดภัยเท่า Java/Go',
          'Memory safety ตรวจตอน compile ไม่ใช่ตอน run',
          'ไม่มี garbage collector ทำให้ไม่มี GC pause',
          'Error handling เป็นส่วนหนึ่งของ type system',
        ],
        analogy: 'C เหมือนขี่มอเตอร์ไซค์ไม่ใส่หมวกกันน็อค — เร็วดี แต่ล้มทีเจ็บมาก / Rust เหมือนขี่มอเตอร์ไซค์ใส่ชุดเต็มยศ — เร็วเท่ากัน แต่ปลอดภัยกว่า',
        funFact: 'Microsoft บอกว่า 70% ของ security bugs ใน Windows มาจาก memory safety issues — ถ้าใช้ Rust จะหายไปเลย!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q1-1',
          type: 'multiple-choice',
          question: 'Rust ถูกสร้างโดยบริษัทอะไร?',
          options: ['Google', 'Microsoft', 'Mozilla', 'Apple'],
          correctAnswer: 2,
          explanation: 'Mozilla (คนทำ Firefox) เป็นคนสร้าง Rust ออกมาครั้งแรก',
          difficulty: 1,
          relatedModules: [1],
          timeEstimate: 10,
        },
        {
          id: 'q1-2',
          type: 'true-false',
          question: 'Rust มี garbage collector เหมือน Java',
          correctAnswer: 'false',
          explanation: 'Rust ไม่มี garbage collector — ใช้ระบบ ownership จัดการ memory แทน ทำให้เร็วกว่า',
          difficulty: 1,
          relatedModules: [1],
          timeEstimate: 8,
        },
        {
          id: 'q1-3',
          type: 'multiple-choice',
          question: 'แอปไหนต่อไปนี้ใช้ Rust?',
          options: ['Instagram', 'Discord', 'TikTok', 'LINE'],
          correctAnswer: 1,
          explanation: 'Discord ย้ายจาก Go มาใช้ Rust และทำให้ระบบเร็วขึ้นมาก',
          difficulty: 1,
          relatedModules: [1],
          timeEstimate: 10,
        },
        {
          id: 'q1-4',
          type: 'multiple-choice',
          question: 'ฟังก์ชันไหนเป็นจุดเริ่มต้นของโปรแกรม Rust?',
          options: ['fn start()', 'fn main()', 'fn run()', 'fn init()'],
          correctAnswer: 1,
          explanation: 'ทุกโปรแกรม Rust เริ่มทำงานที่ fn main() เสมอ',
          difficulty: 1,
          relatedModules: [1],
          timeEstimate: 8,
        },
        {
          id: 'q1-5',
          type: 'true-false',
          question: 'Rust ทำงานช้ากว่า Python เพราะต้อง compile ก่อน',
          correctAnswer: 'false',
          explanation: 'แม้ Rust ต้อง compile ก่อนรัน แต่ผลลัพธ์ที่ได้ทำงานเร็วกว่า Python 10-100 เท่า',
          difficulty: 1,
          relatedModules: [1],
          timeEstimate: 10,
        },
        {
          id: 'q1-6',
          type: 'multiple-choice',
          question: 'println! ใน Rust มีเครื่องหมาย ! เพราะอะไร?',
          options: [
            'เป็นการตะโกน (shout)',
            'เป็น macro ไม่ใช่ function ธรรมดา',
            'เป็น error handling',
            'เป็นการบังคับให้แสดงผล',
          ],
          correctAnswer: 1,
          explanation: 'เครื่องหมาย ! หมายความว่ามันเป็น macro — เราจะเรียนเรื่อง macro เพิ่มเติมในบทหลังๆ',
          difficulty: 2,
          relatedModules: [1],
          hints: ['ลองสังเกตว่า function ปกติใน Rust ไม่มี ! ต่อท้าย'],
          timeEstimate: 15,
        },
        {
          id: 'q1-7',
          type: 'ordering',
          question: 'เรียงลำดับภาษาจากเร็วที่สุดไปช้าที่สุด',
          options: ['Python', 'Rust', 'JavaScript', 'C'],
          correctAnswer: 'C,Rust,JavaScript,Python',
          explanation: 'C และ Rust เร็วใกล้เคียงกัน (compile to native) > JavaScript (JIT compiled) > Python (interpreted)',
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
          },
          {
            code: `# คำสั่ง cargo ที่ใช้บ่อย
cargo build          # compile โปรเจค
cargo run            # compile + รัน
cargo check          # เช็คว่าโค้ดถูกมั้ย (ไม่สร้างไฟล์)
cargo test           # รัน test
cargo build --release  # compile แบบ optimized (เร็วสุด)`,
            explanation: 'cargo run ใช้บ่อยสุดตอนเขียนโค้ด — compile แล้วรันให้เลยในคำสั่งเดียว',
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
          },
        ],
        keyPoints: [
          'ติดตั้ง Rust ด้วย rustup',
          'cargo เป็น package manager (เหมือน npm)',
          'cargo new สร้างโปรเจค, cargo run รันโปรแกรม',
          'Cargo.toml เป็นไฟล์ตั้งค่า (เหมือน package.json)',
        ],
        analogy: 'rustup เหมือน App Store ของ Rust — ดาวน์โหลด update ให้อัตโนมัติ / cargo เหมือนเลขาส่วนตัว — สั่ง build, run, test ได้หมด',
        funFact: 'ชื่อ "Cargo" มาจาก Rust crate (ลัง) — crate คือชื่อเรียก package ใน Rust เหมือน crate ไม้ที่ใช้ขนส่งสินค้า!',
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
            output: '=== Player Info ===\nName: DragonSlayer69\nLevel: 42\nHP: 9001.5\n===================',
          },
        ],
        keyPoints: [
          'fn main() คือจุดเริ่มต้นโปรแกรม',
          'println! ใช้แสดงผล พร้อม {} เป็น placeholder',
          'ทุกบรรทัดจบด้วย ; (semicolon)',
          'String ใช้ double quotes " " เท่านั้น',
        ],
        analogy: 'fn main() เหมือน spawn point ในเกม — ทุกครั้งที่เริ่มเกม ตัวละครจะเริ่มที่นี่เสมอ',
        funFact: '"Hello, World!" ถูกใช้ครั้งแรกในหนังสือ "The C Programming Language" ปี 1978 — เก่ากว่าพ่อแม่หลายคนเลย!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q2-1',
          type: 'multiple-choice',
          question: 'คำสั่งไหนใช้สร้างโปรเจค Rust ใหม่?',
          options: ['rust new myapp', 'cargo new myapp', 'rustup new myapp', 'rustc new myapp'],
          correctAnswer: 1,
          explanation: 'cargo new ใช้สร้างโปรเจคใหม่ — cargo เป็น build tool/package manager ของ Rust',
          difficulty: 1,
          relatedModules: [2],
          timeEstimate: 8,
        },
        {
          id: 'q2-2',
          type: 'multiple-choice',
          question: 'ไฟล์ Cargo.toml เปรียบเทียบได้กับอะไรใน JavaScript?',
          options: ['index.js', 'package.json', '.gitignore', 'node_modules'],
          correctAnswer: 1,
          explanation: 'Cargo.toml เก็บข้อมูลโปรเจค + dependencies เหมือน package.json',
          difficulty: 1,
          relatedModules: [2, 1],
          timeEstimate: 10,
        },
        {
          id: 'q2-3',
          type: 'code-completion',
          question: 'เติมโค้ดให้แสดงผล "HP: 100"\n\nfn main() {\n    let hp = 100;\n    println!("HP: ___", hp);\n}',
          correctAnswer: '{}',
          explanation: '{} เป็น placeholder ใน println! สำหรับแทนค่าตัวแปร',
          difficulty: 1,
          relatedModules: [2],
          timeEstimate: 12,
        },
        {
          id: 'q2-4',
          type: 'true-false',
          question: 'ใน Rust สามารถใช้ single quotes สำหรับ string ได้ เช่น println!(\'hello\')',
          correctAnswer: 'false',
          explanation: "Single quotes ใน Rust ใช้สำหรับ char (ตัวอักษรตัวเดียว) เท่านั้น เช่น 'a' — String ต้องใช้ double quotes",
          difficulty: 2,
          relatedModules: [2],
          hints: ['ลองนึกถึง char vs String — ต่างกันยังไง?'],
          timeEstimate: 12,
        },
        {
          id: 'q2-5',
          type: 'multiple-choice',
          question: 'คำสั่งไหน compile + รันโปรแกรม Rust ในคำสั่งเดียว?',
          options: ['cargo build', 'cargo run', 'cargo check', 'cargo start'],
          correctAnswer: 1,
          explanation: 'cargo run = build + run ในคำสั่งเดียว สะดวกมากตอนพัฒนา',
          difficulty: 1,
          relatedModules: [2],
          timeEstimate: 8,
        },
        {
          id: 'q2-6',
          type: 'code-completion',
          question: 'เติมให้ถูก:\n\n___ main() {\n    println!("Game Start!");\n}',
          correctAnswer: 'fn',
          explanation: 'fn เป็น keyword สำหรับประกาศ function ใน Rust',
          difficulty: 1,
          relatedModules: [2, 1],
          timeEstimate: 8,
        },
        {
          id: 'q2-7',
          type: 'ordering',
          question: 'เรียงลำดับขั้นตอนการสร้างโปรแกรม Rust ตั้งแต่เริ่มต้น',
          options: ['cargo run', 'cargo new myapp', 'เขียนโค้ดใน src/main.rs', 'ติดตั้ง rustup'],
          correctAnswer: 'ติดตั้ง rustup,cargo new myapp,เขียนโค้ดใน src/main.rs,cargo run',
          explanation: 'ติดตั้ง > สร้างโปรเจค > เขียนโค้ด > รัน — เป็นลำดับพื้นฐาน',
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
          },
        ],
        keyPoints: [
          'ตัวแปร Rust เป็น immutable โดย default',
          'ใส่ mut เพื่อให้เปลี่ยนค่าได้',
          'Shadowing คือประกาศ let ชื่อซ้ำ — เปลี่ยน type ได้',
          'const ต้องระบุ type และใช้ SCREAMING_SNAKE_CASE',
        ],
        analogy: 'let เหมือนเขียนด้วยปากกา (ลบไม่ได้) / let mut เหมือนเขียนด้วยดินสอ (ลบได้) / const เหมือนสักลาย (ถาวร 100%)',
        funFact: 'Rust เป็นหนึ่งในไม่กี่ภาษาที่ให้ตัวแปรเป็น immutable โดย default — ภาษาอื่นส่วนใหญ่ให้ mutable เป็น default',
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
          },
        ],
        keyPoints: [
          'i32 เป็น integer default, f64 เป็น float default',
          'u = unsigned (ไม่ติดลบ), i = signed (ติดลบได้)',
          'char ใช้ single quotes, String ใช้ double quotes',
          'Rust ไม่แปลง type ให้อัตโนมัติ ต้องใช้ as',
          'Tuple ผสม type ได้, Array ต้อง type เดียว + ขนาดคงที่',
        ],
        analogy: 'Type system ของ Rust เหมือนกล่องใส่ของ — กล่อง i32 ใส่ได้แค่เลขจำนวนเต็ม กล่อง String ใส่ได้แค่ข้อความ ถ้าจะย้ายของข้ามกล่อง ต้องแปลงให้ตรง type ก่อน',
        funFact: 'Rust มี type inference ที่ดีมาก — บางทีไม่ต้องเขียน type เลยสักตัว compiler ก็เดาได้หมด!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q3-1',
          type: 'multiple-choice',
          question: 'ตัวแปรใน Rust เป็นอะไรโดย default?',
          options: ['mutable', 'immutable', 'constant', 'static'],
          correctAnswer: 1,
          explanation: 'ตัวแปรใน Rust เป็น immutable (เปลี่ยนค่าไม่ได้) โดย default ต้องใส่ mut ถ้าจะเปลี่ยน',
          difficulty: 1,
          relatedModules: [3],
          timeEstimate: 8,
        },
        {
          id: 'q3-2',
          type: 'code-completion',
          question: 'แก้โค้ดให้ทำงานได้:\n\nlet ___ score = 0;\nscore = 100;',
          correctAnswer: 'mut',
          explanation: 'ต้องใส่ mut เพื่อให้ตัวแปร score เปลี่ยนค่าได้',
          difficulty: 1,
          relatedModules: [3],
          timeEstimate: 10,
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
          correctAnswer: 1,
          explanation: 'i = signed (มีลบ) / u = unsigned (0 ขึ้นไปเท่านั้น) — ทั้งคู่ 32-bit เท่ากัน',
          difficulty: 1,
          relatedModules: [3],
          timeEstimate: 12,
        },
        {
          id: 'q3-4',
          type: 'true-false',
          question: "char ใน Rust ใช้ double quotes เช่น let c = \"A\";",
          correctAnswer: 'false',
          explanation: "char ใช้ single quotes เช่น 'A' — double quotes สำหรับ string (&str)",
          difficulty: 1,
          relatedModules: [3],
          timeEstimate: 8,
        },
        {
          id: 'q3-5',
          type: 'multiple-choice',
          question: 'โค้ดนี้ผลลัพธ์คืออะไร?\n\nlet x = 5;\nlet x = x + 1;\nlet x = x * 2;\nprintln!("{}", x);',
          options: ['5', '6', '10', '12'],
          correctAnswer: 3,
          explanation: 'Shadowing: x = 5 → x = 5+1 = 6 → x = 6*2 = 12',
          difficulty: 2,
          relatedModules: [3],
          hints: ['ลองคำนวณทีละบรรทัด — shadowing คือการสร้างตัวแปรใหม่ทุกครั้ง'],
          timeEstimate: 15,
        },
        {
          id: 'q3-6',
          type: 'true-false',
          question: 'Rust สามารถบวก i32 กับ f64 ได้ตรงๆ เช่น let x: i32 = 5; let y: f64 = 3.0; let z = x + y;',
          correctAnswer: 'false',
          explanation: 'Rust ไม่แปลง type ให้อัตโนมัติ — ต้องใช้ as เช่น x as f64 + y',
          difficulty: 2,
          relatedModules: [3],
          timeEstimate: 10,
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
          correctAnswer: 0,
          explanation: 'println! เป็น macro ที่ตรวจ type ของ {} ตอน compile time — ทำให้ใส่ i32, f64, String ปนกันใน format string ได้',
          difficulty: 3,
          relatedModules: [1, 2, 3],
          hints: ['ลองคิดว่าถ้า println เป็น function ธรรมดา มันจะรับ argument กี่ตัวและ type อะไร?'],
          timeEstimate: 20,
        },
        {
          id: 'q3-8',
          type: 'code-completion',
          question: 'สร้าง array ของ HP ปาร์ตี้ 4 คน ค่าเริ่มต้น 100 ทุกคน:\n\nlet party_hp: [i32; 4] = ___;',
          correctAnswer: '[100; 4]',
          explanation: '[value; count] สร้าง array ที่มีค่า value ซ้ำจำนวน count ตัว',
          difficulty: 2,
          relatedModules: [3],
          hints: ['Rust มี syntax พิเศษสำหรับสร้าง array ซ้ำค่า: [ค่า; จำนวน]'],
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
            output: '=== สร้างตัวละคร ===\nชื่อตัวละคร:\n> Ferris\nLevel (1-99):\n> 42\n\n=== Ferris ===\nLevel: 42\nHP:    4250\n==================',
          },
        ],
        keyPoints: [
          'ใช้ std::io::stdin().read_line() รับ input',
          'input เป็น String เสมอ — ต้อง parse() ถ้าจะเป็นตัวเลข',
          'trim() ลบ whitespace/newline ท้ายบรรทัด',
          'unwrap_or(default) ปลอดภัยกว่า unwrap()',
        ],
        analogy: 'read_line เหมือนรับออเดอร์ลูกค้า — ได้มาเป็นกระดาษ (String) ต้องอ่านแปลเป็นสิ่งที่ต้องการ (parse)',
        funFact: 'Rust บังคับให้จัดการ error ทุกครั้ง — แม้แต่ read_line ก็ return Result เพราะอาจเกิด error ได้ (เช่นคอมหน่วยความจำเต็ม)',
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
            output: 'Party: ["Warrior", "Mage", "Healer"]\nStats: (100, 50, 0.75)\nParty (pretty):\n[\n    "Warrior",\n    "Mage",\n    "Healer",\n]\n[DEBUG] Game loaded!',
          },
        ],
        keyPoints: [
          'println! ใช้ {} สำหรับ Display, {:?} สำหรับ Debug',
          'format specifier: {:.2} ทศนิยม, {:>10} ชิดขวา, {:0>5} เติม 0',
          'eprintln! แสดงผลไป stderr (ใช้สำหรับ debug)',
          'Named parameters ทำให้ format string อ่านง่ายขึ้น',
        ],
        analogy: 'println! เหมือน Instagram filter — ข้อมูลเดียวกัน แต่ใส่ format ต่างกัน ออกมาหน้าตาต่างกัน',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q4-1',
          type: 'code-completion',
          question: 'เติมโค้ดให้รับ input จากผู้ใช้:\n\nuse std::io;\nlet mut name = String::new();\nio::stdin().___(&mut name).expect("error");',
          correctAnswer: 'read_line',
          explanation: 'read_line อ่านข้อมูลจาก stdin ทีละบรรทัด',
          difficulty: 1,
          relatedModules: [4],
          timeEstimate: 10,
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
          correctAnswer: 1,
          explanation: 'เมื่อผู้ใช้กด Enter ตัว \\n จะติดมากับ input ด้วย — trim() ลบออก',
          difficulty: 1,
          relatedModules: [4],
          timeEstimate: 10,
        },
        {
          id: 'q4-3',
          type: 'code-completion',
          question: 'แปลง String เป็น i32:\n\nlet num: i32 = input.trim().___().expect("ไม่ใช่ตัวเลข");',
          correctAnswer: 'parse',
          explanation: 'parse() แปลง String เป็น type ที่ระบุ — Rust ดูจาก type annotation ว่าต้องแปลงเป็นอะไร',
          difficulty: 1,
          relatedModules: [4, 3],
          timeEstimate: 10,
        },
        {
          id: 'q4-4',
          type: 'multiple-choice',
          question: 'format specifier ไหนแสดงทศนิยม 2 ตำแหน่ง?',
          options: ['{:2}', '{:.2}', '{:#2}', '{:02}'],
          correctAnswer: 1,
          explanation: '{:.2} = ทศนิยม 2 ตำแหน่ง / {:2} = ความกว้างอย่างน้อย 2 ตัวอักษร',
          difficulty: 2,
          relatedModules: [4],
          timeEstimate: 12,
        },
        {
          id: 'q4-5',
          type: 'true-false',
          question: 'read_line() อ่านข้อมูลเข้ามาเป็น type i32 เสมอ',
          correctAnswer: 'false',
          explanation: 'read_line() อ่านเข้ามาเป็น String เสมอ — ถ้าจะเป็นตัวเลขต้อง parse() เอง',
          difficulty: 1,
          relatedModules: [4, 3],
          timeEstimate: 8,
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
          correctAnswer: 1,
          explanation: 'unwrap() จะทำให้โปรแกรม crash ถ้า error / unwrap_or(default) จะใช้ค่า default แทน — ปลอดภัยกว่า',
          difficulty: 2,
          relatedModules: [4],
          hints: ['คิดว่า unwrap เหมือนแกะของขวัญ — ถ้าไม่มีของข้างในล่ะ?'],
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
            output: 'มีของอยู่ 5 ชิ้น\nสถานะกระเป๋า: ไม่ว่าง',
          },
        ],
        keyPoints: [
          'if ใน Rust ไม่ต้องวงเล็บ แต่ต้องมี { }',
          'เงื่อนไขต้องเป็น bool เท่านั้น (ไม่มี truthy/falsy)',
          'if เป็น expression — ใช้ assign ค่าได้',
          'operators: && (and), || (or), ! (not), == != > < >= <=',
        ],
        analogy: 'if/else เหมือน NPC ในเกมที่ให้เลือกตัวเลือก — แต่ใน Rust ทุกตัวเลือกต้องชัดเจน ไม่มี "บางที" แบบ truthy/falsy',
        funFact: 'Rust ไม่มี ternary operator (? :) เหมือนภาษาอื่น เพราะ if เป็น expression อยู่แล้ว — ทำหน้าที่เดียวกันได้เลย!',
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
            output: 'Level 15 | Premium: true => Pro Dungeon + Bonus',
          },
        ],
        keyPoints: [
          'match ต้อง exhaustive (ครอบคลุมทุกกรณี)',
          'ใช้ _ เป็น catch-all (เหมือน default)',
          'match เป็น expression — assign ค่าได้',
          'ใช้ ..= สำหรับ range, | สำหรับ "หรือ"',
        ],
        analogy: 'match เหมือนเครื่องคัดแยกอัตโนมัติที่ไปรษณีย์ — จดหมายเข้ามา ดู pattern แล้วส่งไปถังที่ถูกต้อง ต้องมีถังรับทุกกรณี ไม่งั้นจดหมายหล่นพื้น!',
        funFact: 'Pattern matching ใน Rust ได้แรงบันดาลใจจากภาษา functional อย่าง ML และ Haskell — มันทรงพลังมากจนหลายภาษาเริ่มก็อปไปใช้!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q5-1',
          type: 'true-false',
          question: 'ใน Rust เงื่อนไข if สามารถใช้ตัวเลขได้ เช่น if 1 { ... }',
          correctAnswer: 'false',
          explanation: 'Rust ไม่มี truthy/falsy — เงื่อนไขต้องเป็น bool เท่านั้น ต้องเขียน if 1 > 0 { ... }',
          difficulty: 1,
          relatedModules: [5, 3],
          timeEstimate: 8,
        },
        {
          id: 'q5-2',
          type: 'code-completion',
          question: 'ใช้ if expression assign ค่า:\n\nlet status = ___ hp > 0 { "alive" } else { "dead" };',
          correctAnswer: 'if',
          explanation: 'if เป็น expression ใน Rust — ใช้ assign ค่าให้ตัวแปรได้เลย',
          difficulty: 1,
          relatedModules: [5],
          timeEstimate: 8,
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
          correctAnswer: 1,
          explanation: 'match ต้อง exhaustive — ครอบคลุมทุกกรณีที่เป็นไปได้ ถ้าไม่ครบ compile ไม่ผ่าน',
          difficulty: 2,
          relatedModules: [5],
          timeEstimate: 12,
        },
        {
          id: 'q5-4',
          type: 'multiple-choice',
          question: 'โค้ดนี้ผลลัพธ์คืออะไร?\n\nlet x = 5;\nlet y = match x {\n    1 => 10,\n    5 => 50,\n    _ => 0,\n};\nprintln!("{}", y);',
          options: ['10', '50', '0', 'Error'],
          correctAnswer: 1,
          explanation: 'x = 5 ตรงกับ pattern 5 => 50 ดังนั้น y = 50',
          difficulty: 1,
          relatedModules: [5],
          timeEstimate: 10,
        },
        {
          id: 'q5-5',
          type: 'code-completion',
          question: 'ใช้ match กับ range:\n\nlet grade = match score {\n    90___100 => "A",\n    _ => "Other",\n};',
          correctAnswer: '..=',
          explanation: '..= คือ inclusive range ใน match: 90..=100 หมายถึง 90 ถึง 100 (รวม 100)',
          difficulty: 2,
          relatedModules: [5],
          hints: ['Rust ใช้ ..= สำหรับ inclusive range (รวมค่าขอบบน)'],
          timeEstimate: 12,
        },
        {
          id: 'q5-6',
          type: 'true-false',
          question: 'if expression ใน Rust ต้องมี else เสมอเมื่อใช้ assign ค่าให้ตัวแปร',
          correctAnswer: 'true',
          explanation: 'ถ้าใช้ if เป็น expression (let x = if ...) ต้องมี else เสมอ เพราะต้องมีค่า return ทุกกรณี',
          difficulty: 2,
          relatedModules: [5, 3],
          hints: ['คิดว่าถ้าไม่มี else แล้ว false case จะ return อะไร?'],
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
          correctAnswer: 1,
          explanation: 'parse() ต้อง trim() ก่อน (ลบ \\n) และ parse() return Result ต้อง unwrap/handle ก่อนเทียบกับ 90',
          difficulty: 3,
          relatedModules: [2, 3, 4, 5],
          hints: ['read_line มี \\n ติดมา แล้ว parse() return อะไร?'],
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
        analogy: 'loop เหมือนเปิดเพลงซ้ำ repeat 1 — ไม่หยุดจนกดหยุดเอง / while เหมือน repeat จนแบตหมด / for เหมือนเล่น playlist จนครบทุกเพลง',
        funFact: 'Rust ไม่มี do-while loop เหมือน C/Java! ถ้าอยากวนอย่างน้อย 1 ครั้ง ใช้ loop { ... if condition { break; } } แทน',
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
          correctAnswer: 1,
          explanation: 'loop ไม่มีเงื่อนไข วนตลอดจนกว่าจะ break / while มีเงื่อนไขตรวจทุกรอบ',
          difficulty: 1,
          relatedModules: [6],
          timeEstimate: 10,
        },
        {
          id: 'q6-2',
          type: 'code-completion',
          question: 'วน loop แสดงเลข 1 ถึง 5 (รวม 5):\n\nfor i in 1___5 {\n    println!("{}", i);\n}',
          correctAnswer: '..=',
          explanation: '1..=5 คือ inclusive range = 1, 2, 3, 4, 5 / ถ้าใช้ 1..5 จะได้แค่ 1, 2, 3, 4',
          difficulty: 1,
          relatedModules: [6],
          timeEstimate: 10,
        },
        {
          id: 'q6-3',
          type: 'multiple-choice',
          question: 'คำสั่งไหนข้ามรอบปัจจุบันไปรอบถัดไปใน loop?',
          options: ['break', 'continue', 'skip', 'next'],
          correctAnswer: 1,
          explanation: 'continue ข้ามรอบปัจจุบัน / break ออกจาก loop เลย',
          difficulty: 1,
          relatedModules: [6],
          timeEstimate: 8,
        },
        {
          id: 'q6-4',
          type: 'multiple-choice',
          question: 'โค้ดนี้ result มีค่าเท่าไหร่?\n\nlet mut i = 0;\nlet result = loop {\n    i += 1;\n    if i == 5 { break i * 10; }\n};',
          options: ['5', '10', '50', 'Error'],
          correctAnswer: 2,
          explanation: 'loop วนจน i == 5 แล้ว break i * 10 = 50 — loop return ค่าผ่าน break ได้',
          difficulty: 2,
          relatedModules: [6],
          timeEstimate: 15,
        },
        {
          id: 'q6-5',
          type: 'true-false',
          question: 'for i in 0..5 จะวน 5 รอบ (0, 1, 2, 3, 4)',
          correctAnswer: 'true',
          explanation: '0..5 คือ exclusive range = 0, 1, 2, 3, 4 (ไม่รวม 5) รวม 5 รอบ',
          difficulty: 1,
          relatedModules: [6],
          timeEstimate: 8,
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
          correctAnswer: 3,
          explanation: 'ทั้ง !input.is_empty() และ input != "" ใช้ได้ — สำคัญคือต้องเป็น bool ไม่ใช่ String ตรงๆ',
          difficulty: 2,
          relatedModules: [3, 5, 6],
          timeEstimate: 15,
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
        analogy: 'ฟังก์ชันเหมือนสูตรอาหาร — บอกวัตถุดิบที่ต้องใช้ (parameters) วิธีทำ (body) และได้อาหารออกมา (return value)',
        funFact: 'Rust ไม่มี function overloading (ฟังก์ชันชื่อเดียวกัน parameter ต่างกัน) เหมือน Java/C++ — ใช้ generics หรือ trait แทน!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q7-1',
          type: 'code-completion',
          question: 'เติมให้ฟังก์ชัน return ค่า:\n\nfn double(x: i32) -> i32 {\n    x ___ 2\n}',
          correctAnswer: '*',
          explanation: 'x * 2 ไม่มี ; ท้ายบรรทัด = expression = return x * 2 อัตโนมัติ',
          difficulty: 1,
          relatedModules: [7],
          timeEstimate: 8,
        },
        {
          id: 'q7-2',
          type: 'true-false',
          question: 'ฟังก์ชันนี้ compile ได้:\n\nfn greet(name: &str) -> String {\n    format!("Hello {}", name);\n}',
          correctAnswer: 'false',
          explanation: 'มี ; ท้าย format! ทำให้เป็น statement (return ()) แต่ฟังก์ชันบอกว่า return String — ลบ ; ออกถึงจะ compile ได้',
          difficulty: 2,
          relatedModules: [7],
          hints: ['สังเกต ; ท้ายบรรทัด — มันเปลี่ยน expression เป็น statement'],
          timeEstimate: 15,
        },
        {
          id: 'q7-3',
          type: 'multiple-choice',
          question: 'Rust ตั้งชื่อฟังก์ชันแบบไหน?',
          options: ['camelCase', 'PascalCase', 'snake_case', 'SCREAMING_CASE'],
          correctAnswer: 2,
          explanation: 'ฟังก์ชันและตัวแปรใช้ snake_case / Struct/Enum ใช้ PascalCase / Constant ใช้ SCREAMING_CASE',
          difficulty: 1,
          relatedModules: [7, 3],
          timeEstimate: 8,
        },
        {
          id: 'q7-4',
          type: 'multiple-choice',
          question: 'ฟังก์ชันที่ไม่มี -> ReturnType จะ return อะไร?',
          options: ['null', 'undefined', 'unit type ()', '0'],
          correctAnswer: 2,
          explanation: 'ฟังก์ชันที่ไม่ระบุ return type จะ return () (unit type) — เหมือน void ในภาษาอื่น',
          difficulty: 2,
          relatedModules: [7],
          timeEstimate: 10,
        },
        {
          id: 'q7-5',
          type: 'code-completion',
          question: 'Destructure tuple จากฟังก์ชัน:\n\nfn stats() -> (i32, i32) { (100, 50) }\n\nlet (hp, ___) = stats();',
          correctAnswer: 'mp',
          explanation: 'Destructuring tuple ใช้ let (a, b) = tuple — ตั้งชื่ออะไรก็ได้',
          difficulty: 1,
          relatedModules: [7, 3],
          timeEstimate: 10,
        },
        {
          id: 'q7-6',
          type: 'multiple-choice',
          question: '(สะสม) เมื่อเขียน for i in 0..5 { ... } ตัว i มี type อะไร?',
          options: ['i32', 'u32', 'usize', 'Rust เดาให้ตาม context'],
          correctAnswer: 3,
          explanation: 'Rust ใช้ type inference — ถ้าใช้ i กับ i32 จะเป็น i32 ถ้าใช้เป็น index จะเป็น usize',
          difficulty: 2,
          relatedModules: [3, 6, 7],
          timeEstimate: 15,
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
        analogy: 'Ownership เหมือนกฎใน Minecraft — ไอเทมแต่ละชิ้นอยู่ใน inventory ได้แค่คนเดียว / ถ้าโยนให้เพื่อน มันก็หายจาก inventory เรา / clone เหมือน copy item ด้วย creative mode',
        funFact: 'ระบบ Ownership ทำให้ Rust ไม่ต้องมี garbage collector แต่ยังปลอดภัยเท่า Java — เป็น zero-cost abstraction จริงๆ!',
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
          correctAnswer: 1,
          explanation: 'กฎสำคัญ: ทุกค่ามี owner ได้แค่คนเดียว ณ เวลาใดเวลาหนึ่ง',
          difficulty: 1,
          relatedModules: [8],
          timeEstimate: 8,
        },
        {
          id: 'q8-2',
          type: 'true-false',
          question: 'โค้ดนี้ compile ได้:\nlet s1 = String::from("hi");\nlet s2 = s1;\nprintln!("{}", s1);',
          correctAnswer: 'false',
          explanation: 's1 ถูก move ไป s2 แล้ว — ใช้ s1 อีกไม่ได้ (ownership ย้ายไปแล้ว)',
          difficulty: 1,
          relatedModules: [8],
          timeEstimate: 10,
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
          correctAnswer: 1,
          explanation: 'Stack types (i32, bool, char) implement Copy trait จึง copy อัตโนมัติ / Heap types ต้อง move หรือ clone',
          difficulty: 2,
          relatedModules: [8, 3],
          timeEstimate: 15,
        },
        {
          id: 'q8-4',
          type: 'code-completion',
          question: 'ทำให้โค้ดนี้ compile ได้โดยไม่ move:\nlet s1 = String::from("hi");\nlet s2 = s1.___();\nprintln!("{} {}", s1, s2);',
          correctAnswer: 'clone',
          explanation: 'clone() สร้าง deep copy ทำให้ s1 ยังอยู่ — s2 เป็นสำเนาใหม่',
          difficulty: 1,
          relatedModules: [8],
          timeEstimate: 10,
        },
        {
          id: 'q8-5',
          type: 'true-false',
          question: 'ส่ง String เข้าฟังก์ชันเท่ากับ move ownership ไปให้ฟังก์ชันนั้น',
          correctAnswer: 'true',
          explanation: 'ส่ง String เข้าฟังก์ชัน = move ownership ตัวเดิมใช้ไม่ได้แล้ว (เว้นแต่จะ return กลับ)',
          difficulty: 1,
          relatedModules: [8, 7],
          timeEstimate: 8,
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
          correctAnswer: 1,
          explanation: 'Ownership + Scope ทำให้ compiler รู้ว่า memory จะถูก free เมื่อไหร่ — ไม่ต้องมี GC วิ่งตามเก็บ',
          difficulty: 2,
          relatedModules: [1, 8],
          timeEstimate: 15,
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
            output: 'มี 2 ชิ้น\nมี 3 ชิ้น\nBag: ["Sword", "Shield", "Potion"]',
          },
        ],
        keyPoints: [
          '& = shared reference (ยืมอ่าน) / &mut = mutable reference (ยืมแก้ไข)',
          'มีได้หลาย & พร้อมกัน หรือ 1 &mut แต่ไม่ทั้งสองพร้อมกัน',
          'borrow ไม่ย้าย ownership — ตัวเดิมยังใช้ได้',
          'ฟังก์ชันที่รับ &T จะแก้ข้อมูลไม่ได้ ปลอดภัย',
        ],
        analogy: '& เหมือนดูเมนูอาหารบนโต๊ะ — ดูพร้อมกันหลายคนได้ / &mut เหมือนเขียนบนกระดาน — เขียนได้ทีละคน ไม่งั้นเละ',
        funFact: 'กฎ Borrowing ป้องกัน data race ตั้งแต่ตอน compile — ภาษาอื่นต้องรอ crash ตอน runtime ถึงจะรู้!',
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
          correctAnswer: 1,
          explanation: '& = shared reference (อ่านอย่างเดียว) / &mut = mutable reference (อ่าน+แก้ไข)',
          difficulty: 1,
          relatedModules: [9],
          timeEstimate: 8,
        },
        {
          id: 'q9-2',
          type: 'true-false',
          question: 'สามารถมี &String และ &mut String ชี้ไปที่ข้อมูลเดียวกันพร้อมกันได้',
          correctAnswer: 'false',
          explanation: 'กฎ Borrowing: ณ เวลาใดเวลาหนึ่ง มีได้แค่ หลาย & หรือ 1 &mut ไม่มีทั้งสองพร้อมกัน',
          difficulty: 2,
          relatedModules: [9],
          timeEstimate: 10,
        },
        {
          id: 'q9-3',
          type: 'code-completion',
          question: 'เติมให้ฟังก์ชันรับ borrow แทน move:\n\nfn greet(name: ___String) {\n    println!("Hi {}", name);\n}',
          correctAnswer: '&',
          explanation: '& ก่อน type หมายถึง borrow (ยืมมาอ่าน) — ไม่ move ownership',
          difficulty: 1,
          relatedModules: [9, 7],
          timeEstimate: 8,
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
          correctAnswer: 1,
          explanation: 'Types ที่ implement Copy trait (i32, bool, char) จะ copy อัตโนมัติ ไม่ต้อง borrow',
          difficulty: 2,
          relatedModules: [3, 8, 9],
          hints: ['ย้อนดูเรื่อง Stack vs Heap จากโมดูล 8'],
          timeEstimate: 15,
        },
        {
          id: 'q9-5',
          type: 'true-false',
          question: 'Borrowing ป้องกัน data race ได้ตั้งแต่ตอน compile',
          correctAnswer: 'true',
          explanation: 'กฎ borrowing ทำให้ compiler ตรวจจับ data race ตอน compile — ไม่ต้องรอ runtime',
          difficulty: 1,
          relatedModules: [9, 1],
          timeEstimate: 8,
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
        analogy: 'String เหมือนสมุดโน้ตของเราเอง — เขียนเพิ่มได้ ลบได้ / &str เหมือนอ่านสมุดโน้ตคนอื่น — ดูได้แต่แก้ไม่ได้',
        funFact: 'String ใน Rust เป็น UTF-8 เสมอ — ภาษาไทย emoji ใส่ได้หมด! แต่ระวัง: "ก".len() = 3 ไม่ใช่ 1 เพราะนับเป็น bytes',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q10-1',
          type: 'multiple-choice',
          question: '"hello" มี type อะไร?',
          options: ['String', '&str', 'str', 'char'],
          correctAnswer: 1,
          explanation: 'String literal "hello" มี type เป็น &str (string slice) ไม่ใช่ String',
          difficulty: 1,
          relatedModules: [10],
          timeEstimate: 8,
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
          correctAnswer: 2,
          explanation: 'ใช้ &str เป็น parameter เพราะรับทั้ง &String และ &str ได้ — เป็น Rust idiom',
          difficulty: 2,
          relatedModules: [10, 9],
          timeEstimate: 12,
        },
        {
          id: 'q10-3',
          type: 'code-completion',
          question: 'แปลง &str เป็น String:\n\nlet s: String = "hello".___();',
          correctAnswer: 'to_string',
          explanation: '.to_string() แปลง &str เป็น String / อีกวิธีคือ String::from("hello")',
          difficulty: 1,
          relatedModules: [10],
          timeEstimate: 8,
        },
        {
          id: 'q10-4',
          type: 'true-false',
          question: 'format!("{}{}", a, b) จะ move ตัวแปร a และ b',
          correctAnswer: 'false',
          explanation: 'format! ไม่ move ตัวแปร — มันแค่ borrow มาสร้าง String ใหม่',
          difficulty: 2,
          relatedModules: [10, 8, 9],
          timeEstimate: 10,
        },
        {
          id: 'q10-5',
          type: 'multiple-choice',
          question: '(สะสม) "ก".len() ใน Rust ได้ค่าอะไร?',
          options: ['1', '2', '3', 'Error'],
          correctAnswer: 2,
          explanation: 'Rust String เป็น UTF-8 — ตัวอักษรไทย "ก" ใช้ 3 bytes ดังนั้น len() = 3',
          difficulty: 3,
          relatedModules: [3, 10],
          hints: ['len() นับ bytes ไม่ใช่ characters — UTF-8 ภาษาไทยใช้กี่ bytes?'],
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
        analogy: 'struct เหมือนฟอร์มสมัครเกม — กำหนดว่าต้องกรอกอะไรบ้าง (name, level, hp) / impl เหมือน skill tree — เพิ่มความสามารถให้ตัวละคร',
        funFact: 'Rust ไม่มี class หรือ inheritance เหมือน OOP ทั่วไป — ใช้ struct + trait แทน ซึ่งยืดหยุ่นกว่า!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q11-1',
          type: 'code-completion',
          question: 'สร้าง method ที่อ่านค่า hp:\n\nimpl Player {\n    fn get_hp(___) -> i32 {\n        self.hp\n    }\n}',
          correctAnswer: '&self',
          explanation: '&self = borrow ตัวเอง (อ่านอย่างเดียว) — ใช้เมื่อ method ไม่ต้องแก้ไข struct',
          difficulty: 1,
          relatedModules: [11, 9],
          timeEstimate: 10,
        },
        {
          id: 'q11-2',
          type: 'multiple-choice',
          question: 'Player::new("Ferris", 50) เรียกว่าอะไร?',
          options: ['method', 'associated function', 'static method', 'constructor'],
          correctAnswer: 1,
          explanation: 'ฟังก์ชันใน impl ที่ไม่มี self parameter เรียกว่า associated function — เรียกผ่าน :: ไม่ใช่ .',
          difficulty: 2,
          relatedModules: [11],
          timeEstimate: 12,
        },
        {
          id: 'q11-3',
          type: 'true-false',
          question: 'Struct field ควรใช้ &str แทน String เพื่อประหยัด memory',
          correctAnswer: 'false',
          explanation: 'Struct field ที่เป็นข้อความควรใช้ String (owned) เพราะ struct ต้องเป็นเจ้าของข้อมูล — ถ้าใช้ &str ต้องจัดการ lifetime',
          difficulty: 2,
          relatedModules: [10, 11],
          timeEstimate: 12,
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
          correctAnswer: 1,
          explanation: 'derive ให้ compiler สร้าง trait implementation อัตโนมัติ — Debug ทำให้ println!("{:?}", x) ใช้ได้',
          difficulty: 1,
          relatedModules: [11],
          timeEstimate: 10,
        },
        {
          id: 'q11-5',
          type: 'code-completion',
          question: 'เติม method ที่แก้ไข struct:\n\nimpl Player {\n    fn take_damage(___ self, dmg: i32) {\n        self.hp -= dmg;\n    }\n}',
          correctAnswer: '&mut',
          explanation: '&mut self = mutable borrow ตัวเอง — ใช้เมื่อ method ต้องแก้ไข field ของ struct',
          difficulty: 1,
          relatedModules: [11, 9],
          timeEstimate: 10,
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
          correctAnswer: 0,
          explanation: 'p.name ถูก replace ด้วย String::from("B") ใน p2 / p.hp ถูก copy (i32 เป็น Copy) — ดังนั้น println!("{}", p.hp) ใช้ได้! แต่ p.name ใช้ไม่ได้',
          difficulty: 3,
          relatedModules: [8, 9, 10, 11],
          hints: ['ดูว่า ..p copy field อะไร / field ไหน String (move) field ไหน i32 (copy)'],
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
        analogy: 'Enum เหมือนตู้หยอดเหรียญ gacha — ผลที่ออกมาเป็นได้หลายแบบ (SSR, SR, R, N) แต่ทีละครั้งได้แค่แบบเดียว / Option เหมือนกล่องที่อาจมีของหรือว่างเปล่า',
        funFact: 'Rust ไม่มี null/nil/undefined เลย! Tony Hoare (คนสร้าง null) เรียก null ว่า "billion-dollar mistake" ของเขาเอง',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q12-1',
          type: 'multiple-choice',
          question: 'Rust ใช้อะไรแทน null?',
          options: ['nil', 'undefined', 'Option<T>', 'void'],
          correctAnswer: 2,
          explanation: 'Rust ไม่มี null — ใช้ Option<T> ที่เป็น Some(value) หรือ None แทน',
          difficulty: 1,
          relatedModules: [12],
          timeEstimate: 8,
        },
        {
          id: 'q12-2',
          type: 'code-completion',
          question: 'ตรวจ Option ด้วย if let:\n\nlet x: Option<i32> = Some(42);\n___ let Some(val) = x {\n    println!("{}", val);\n}',
          correctAnswer: 'if',
          explanation: 'if let Some(val) = x ทำให้เข้า block เฉพาะเมื่อ x เป็น Some',
          difficulty: 1,
          relatedModules: [12],
          timeEstimate: 8,
        },
        {
          id: 'q12-3',
          type: 'multiple-choice',
          question: 'Result<String, Error> ที่สำเร็จจะเป็น variant ไหน?',
          options: ['Some(String)', 'Ok(String)', 'Success(String)', 'Value(String)'],
          correctAnswer: 1,
          explanation: 'Result ที่สำเร็จ = Ok(value) / ที่ error = Err(error)',
          difficulty: 1,
          relatedModules: [12],
          timeEstimate: 8,
        },
        {
          id: 'q12-4',
          type: 'true-false',
          question: 'Enum variant ใน Rust เก็บ data ได้ เช่น Attack::Magic { damage: 50, cost: 20 }',
          correctAnswer: 'true',
          explanation: 'Rust enum ทรงพลังมาก — variant เก็บ named fields, tuple data, หรือไม่มี data เลยก็ได้',
          difficulty: 1,
          relatedModules: [12],
          timeEstimate: 8,
        },
        {
          id: 'q12-5',
          type: 'multiple-choice',
          question: '(สะสม) unwrap() บน None จะเกิดอะไร?',
          options: ['return 0', 'return empty string', 'panic! (โปรแกรม crash)', 'return None'],
          correctAnswer: 2,
          explanation: 'unwrap() บน None จะ panic! (crash) — ควรใช้ unwrap_or(), match, หรือ if let แทน',
          difficulty: 2,
          relatedModules: [4, 12],
          timeEstimate: 10,
        },
        {
          id: 'q12-6',
          type: 'code-completion',
          question: 'ใช้ Option method ให้ค่า default:\n\nlet hp: Option<i32> = None;\nlet value = hp.___(100);',
          correctAnswer: 'unwrap_or',
          explanation: 'unwrap_or(default) ให้ค่า default ถ้าเป็น None — ปลอดภัยกว่า unwrap()',
          difficulty: 1,
          relatedModules: [12],
          timeEstimate: 10,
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
        analogy: 'Pattern matching เหมือนเครื่อง X-ray กระเป๋า — สแกนดูข้างในว่ามีอะไร แล้วจัดการตามสิ่งที่เจอ',
        funFact: 'Rust compiler ตรวจว่า pattern ครอบคลุมทุกกรณีหรือยัง — ถ้าลืม case จะบอกเลยว่า case ไหนหายไป!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q13-1',
          type: 'code-completion',
          question: 'Destructure struct:\n\nlet Player { name, ___ } = &player;',
          correctAnswer: '..',
          explanation: '.. หมายถึง "ไม่สน field ที่เหลือ" — ไม่ต้อง destructure ทุก field',
          difficulty: 1,
          relatedModules: [13, 11],
          timeEstimate: 10,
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
          correctAnswer: 1,
          explanation: 'while let วนจนไม่ match pattern — เมื่อ pop() return None จะหยุดวน',
          difficulty: 2,
          relatedModules: [13, 12, 6],
          timeEstimate: 12,
        },
        {
          id: 'q13-3',
          type: 'code-completion',
          question: 'Bind ค่าพร้อม match:\n\nmatch score {\n    s ___ 90..=100 => println!("A: {}", s),\n    _ => {}\n}',
          correctAnswer: '@',
          explanation: '@ (at sign) bind ค่าที่ match ให้ตัวแปร — ใช้เมื่อต้องการทั้ง match range และใช้ค่า',
          difficulty: 2,
          relatedModules: [13],
          timeEstimate: 12,
        },
        {
          id: 'q13-4',
          type: 'true-false',
          question: 'if let ใช้ destructure ค่าจาก Option ได้โดยไม่ต้อง match ทั้งหมด',
          correctAnswer: 'true',
          explanation: 'if let Some(x) = option { ... } จะทำเฉพาะเมื่อ option เป็น Some — ไม่ต้องเขียน None case',
          difficulty: 1,
          relatedModules: [13, 12],
          timeEstimate: 8,
        },
        {
          id: 'q13-5',
          type: 'multiple-choice',
          question: '(สะสม) matches!(c, \'a\'..=\'z\' | \'A\'..=\'Z\') return อะไร?',
          options: ['Option<bool>', 'Result<bool, Error>', 'bool', 'char'],
          correctAnswer: 2,
          explanation: 'matches! macro return bool — true ถ้า match pattern, false ถ้าไม่',
          difficulty: 2,
          relatedModules: [5, 12, 13],
          timeEstimate: 10,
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
        analogy: '? เหมือนบอกหัวหน้า "ถ้ามีปัญหา ผมส่งต่อให้พี่จัดการนะ" / unwrap เหมือน "ผมมั่นใจว่าไม่มีปัญหา ถ้ามีก็ระเบิด" / match เหมือน "ผมจัดการทุกกรณีเอง"',
        funFact: 'ทีม Rust เคยพิจารณาจะมี exception/try-catch แต่สุดท้ายเลือก Result + ? เพราะบังคับให้จัดการ error ทุกจุด ไม่มี "ลืม catch"!',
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
          correctAnswer: 1,
          explanation: '? = ถ้า Ok จะ unwrap ค่า / ถ้า Err จะ return Err ออกจากฟังก์ชันทันที',
          difficulty: 1,
          relatedModules: [14],
          timeEstimate: 10,
        },
        {
          id: 'q14-2',
          type: 'true-false',
          question: 'ใช้ ? ใน fn main() ได้เลยโดยไม่ต้องเปลี่ยน return type',
          correctAnswer: 'false',
          explanation: 'main() ปกติ return () — ถ้าจะใช้ ? ต้องเปลี่ยนเป็น fn main() -> Result<(), Error>',
          difficulty: 2,
          relatedModules: [14, 7],
          timeEstimate: 12,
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
          correctAnswer: 2,
          explanation: 'unwrap_or(default) ไม่ crash ไม่ว่ากรณีไหน — ใช้ค่า default ถ้า error',
          difficulty: 1,
          relatedModules: [14, 12],
          timeEstimate: 10,
        },
        {
          id: 'q14-4',
          type: 'code-completion',
          question: 'ใช้ ? operator:\n\nfn read(path: &str) -> Result<String, std::io::Error> {\n    let content = std::fs::read_to_string(path)___;\n    Ok(content)\n}',
          correctAnswer: '?',
          explanation: '? หลัง read_to_string(path) จะ unwrap ค่า Ok หรือ return Err ทันที',
          difficulty: 1,
          relatedModules: [14],
          timeEstimate: 10,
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
          correctAnswer: 1,
          explanation: 'Result เป็นส่วนหนึ่งของ type system — compiler บังคับให้จัดการ ไม่จัดการไม่ได้',
          difficulty: 2,
          relatedModules: [1, 12, 14],
          timeEstimate: 15,
        },
        {
          id: 'q14-6',
          type: 'true-false',
          question: 'expect("msg") กับ unwrap() ต่างกันแค่ข้อความ error ที่แสดงตอน panic',
          correctAnswer: 'true',
          explanation: 'expect() = unwrap() + custom panic message — ทั้งคู่ crash ถ้า Err/None แต่ expect บอก message ที่เข้าใจง่ายกว่า',
          difficulty: 1,
          relatedModules: [14],
          timeEstimate: 8,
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
        analogy: 'Vec เหมือนกระเป๋าเป้ที่ใส่ของเพิ่มได้เรื่อยๆ / HashMap เหมือนพจนานุกรม ค้นคำแล้วได้ความหมาย / HashSet เหมือนสมุดลงชื่อ — ลงซ้ำไม่นับ',
        funFact: 'Iterator ใน Rust เป็น "zero-cost abstraction" — chain method ยาวแค่ไหน compiler ก็ optimize ให้เร็วเท่า loop มือเขียน!',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'q15-1',
          type: 'multiple-choice',
          question: 'vec![1, 2, 3] สร้างอะไร?',
          options: ['Array [i32; 3]', 'Vec<i32>', 'Tuple (i32, i32, i32)', 'HashMap'],
          correctAnswer: 1,
          explanation: 'vec! macro สร้าง Vec (dynamic array) — ต่างจาก array [] ตรงที่ขนาดยืดหดได้',
          difficulty: 1,
          relatedModules: [15, 3],
          timeEstimate: 8,
        },
        {
          id: 'q15-2',
          type: 'code-completion',
          question: 'เพิ่มค่าใน Vec:\n\nlet mut v = Vec::new();\nv.___(42);',
          correctAnswer: 'push',
          explanation: 'push() เพิ่มค่าท้าย Vec / pop() ลบค่าท้ายสุด (return Option)',
          difficulty: 1,
          relatedModules: [15],
          timeEstimate: 8,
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
          correctAnswer: 1,
          explanation: '.get() return Option (None ถ้าเกิน) / [] panic ถ้า index เกิน — .get() ปลอดภัยกว่า',
          difficulty: 2,
          relatedModules: [15, 12],
          timeEstimate: 12,
        },
        {
          id: 'q15-4',
          type: 'code-completion',
          question: 'กรองเฉพาะคะแนน >= 80:\n\nlet high: Vec<&i32> = scores.iter().___(|&&s| s >= 80).collect();',
          correctAnswer: 'filter',
          explanation: 'filter() กรองเฉพาะที่ตรงเงื่อนไข — เหมือน .filter() ใน JavaScript',
          difficulty: 1,
          relatedModules: [15],
          timeEstimate: 10,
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
          correctAnswer: 2,
          explanation: 'entry().or_insert(0) = ถ้ามี key อยู่แล้วไม่ทำอะไร / ถ้ายังไม่มี insert ค่า 0',
          difficulty: 2,
          relatedModules: [15],
          timeEstimate: 12,
        },
        {
          id: 'q15-6',
          type: 'true-false',
          question: 'HashSet ยอมให้เก็บค่าซ้ำได้',
          correctAnswer: 'false',
          explanation: 'HashSet เก็บค่าไม่ซ้ำ — insert ค่าซ้ำจะถูก ignore',
          difficulty: 1,
          relatedModules: [15],
          timeEstimate: 8,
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
          correctAnswer: 1,
          explanation: 'Rust compiler สร้าง machine code เหมือนกันสำหรับ iterator chain และ for loop — zero-cost abstraction!',
          difficulty: 3,
          relatedModules: [1, 6, 15],
          hints: ['นึกถึง zero-cost abstraction ที่เรียนในโมดูล 1'],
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
        analogy: 'trait เหมือนใบขับขี่ — บอกว่าคุณ "ขับรถได้" (implement Drivable) ไม่ว่าจะเป็นคนไทยหรือคนญี่ปุ่น (type ต่างกัน) ก็ขับได้',
        funFact: 'Rust ใช้ traits แทน inheritance — ไม่มี class hierarchy เหมือน Java/Python แต่ยืดหยุ่นกว่ามาก!',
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
            output: 'Largest: 100\nLast alphabetically: Rust\nChest: Excalibur x1\nChest: 1000 x5',
          },
        ],
        keyPoints: [
          'Generic <T> ทำให้โค้ดใช้ได้กับหลาย type',
          'Trait bounds (T: Trait) จำกัดว่า T ต้องมีความสามารถอะไร',
          'Rust ใช้ monomorphization — ไม่มี runtime cost',
          'where clause ทำให้ complex bounds อ่านง่ายขึ้น',
        ],
        analogy: 'Generics เหมือนตู้ล็อคเกอร์ — ตู้เหมือนกันหมด แต่ข้างในใส่ได้ทุกอย่าง (เสื้อผ้า หนังสือ อาหาร) — ข้อสำคัญคือกำหนดกฎว่า "ใส่ได้เฉพาะของที่มีป้ายชื่อ" (trait bound)',
        funFact: 'Monomorphization หมายถึง compiler สร้าง version เฉพาะของ generic function ให้แต่ละ type — ทำให้เร็วเท่าเขียน type เฉพาะเอง!',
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
          difficulty: 3,
          relatedModules: [15, 17],
          timeEstimate: 15,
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
            output: 'Longer: long string\nFirst word: hello',
          },
        ],
        keyPoints: [
          "Lifetime ป้องกัน dangling reference",
          "'a annotation บอก compiler ว่า reference อยู่ได้นานแค่ไหน",
          "Compiler เดา lifetime ให้ได้หลายกรณี (elision)",
          "Output reference lifetime ต้อง <= input lifetime ที่สั้นสุด",
        ],
        analogy: "Lifetime เหมือนวันหมดอายุอาหาร — ถ้าคุณผสมนมหมดอายุวันศุกร์กับผลไม้หมดอายุวันอาทิตย์ ผลลัพธ์หมดอายุวันศุกร์ (สั้นสุด)",
        funFact: "Lifetime เป็นหนึ่งในสิ่งที่ Rust-er ใหม่กลัวมากที่สุด แต่พอเข้าใจแล้วจะรู้ว่าจริงๆ มันคือแค่ป้ายบอก compiler ว่า reference มาจากไหน!",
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
          difficulty: 2,
          relatedModules: [1, 8, 9, 18],
          timeEstimate: 15,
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
            output: '10\n10\n100\nPassed: [92, 78, 100, 55]\nTotal: 370',
          },
        ],
        keyPoints: [
          '|x| x + 1 = closure syntax',
          'Closure จับตัวแปรรอบข้างได้อัตโนมัติ',
          'Fn (borrow), FnMut (borrow mut), FnOnce (move)',
          'ใช้บ่อยกับ iterator methods',
        ],
        analogy: 'Closure เหมือนคนจดโน้ต — จำบริบทรอบข้าง (ตัวแปรนอก scope) แล้วนำไปใช้ทีหลังได้',
        funFact: 'Rust compiler อนุมาน Fn/FnMut/FnOnce ให้อัตโนมัติ — ไม่ต้องบอกเอง!',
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
          difficulty: 3,
          relatedModules: [15, 17, 19],
          hints: ['iter() ให้ reference ของแต่ละ element / filter ให้ reference ของ reference'],
          timeEstimate: 20,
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
          },
        ],
        keyPoints: [
          'mod สร้าง module / pub ทำให้เข้าถึงจากนอก module ได้',
          'use นำเข้า items จาก module อื่น',
          'Cargo.toml ใส่ dependencies (เหมือน package.json)',
          'crates.io = npm ของ Rust',
        ],
        analogy: 'Module เหมือนห้องต่างๆ ในบ้าน — ห้องนอน (private) ห้องนั่งเล่น (pub) / Crate เหมือนบ้านทั้งหลัง / crates.io เหมือนตลาดที่ไปซื้อเฟอร์นิเจอร์มาใส่',
        funFact: 'crates.io มี crate มากกว่า 130,000+ — มีทุกอย่างตั้งแต่ web server จนถึง game engine!',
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
          difficulty: 2,
          relatedModules: [20, 11],
          timeEstimate: 10,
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
            output: 'Box: 42\nCons(1, Cons(2, Nil))\nRefs: 3\nData: [1, 2, 3, 4]',
          },
        ],
        keyPoints: [
          'Box<T> — เก็บค่าบน heap, ใช้กับ recursive types',
          'Rc<T> — shared ownership (read-only, single-threaded)',
          'RefCell<T> — interior mutability (runtime borrow check)',
          'Rc<RefCell<T>> — shared + mutable (common pattern)',
        ],
        analogy: 'Box เหมือนตู้เซฟ — เก็บของบน heap ล็อคไว้ / Rc เหมือน shared Google Doc — หลายคนเปิดอ่านพร้อมกันได้ / RefCell เหมือน Google Doc ที่แก้ไขได้ แต่ถ้า 2 คนแก้พร้อมกันจะ conflict',
        funFact: 'Rc ย่อมาจาก Reference Counting — เทคนิคเดียวกับที่ Python ใช้จัดการ memory (แต่ Rust ใช้เป็น opt-in ไม่ใช่ทุก type)',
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
          difficulty: 3,
          relatedModules: [9, 15, 21],
          hints: ['Rc ให้หลายคนเข้าถึง / RefCell ให้แก้ไขได้ / รวมกันล่ะ?'],
          timeEstimate: 20,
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
            output: 'สวัสดีจาก thread!\nCounter: 5\nReceived: ping!',
          },
        ],
        keyPoints: [
          'thread::spawn สร้าง thread ใหม่',
          'Arc<Mutex<T>> สำหรับ shared mutable state ข้าม threads',
          'Channels (mpsc) สำหรับส่งข้อมูลระหว่าง threads',
          'Rust ป้องกัน data race ตอน compile time',
        ],
        analogy: 'Thread เหมือนพ่อครัวหลายคนทำอาหารพร้อมกัน / Mutex เหมือนกุญแจห้องครัว — เข้าได้ทีละคน / Channel เหมือนสายพาน — ส่งจานอาหารจากครัวออกมาเสิร์ฟ',
        funFact: 'Slogan ของ Rust concurrency: "Fearless Concurrency" — เขียน concurrent code โดยไม่ต้องกลัว data race!',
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
            output: 'A: เริ่มโหลด...\nB: เริ่มโหลด...\nB: โหลดเสร็จ!\nA: โหลดเสร็จ!\nResults: A data, B data',
          },
        ],
        keyPoints: [
          'async fn return Future — ต้อง .await เพื่อรันจริง',
          'tokio เป็น async runtime ยอดนิยม',
          '#[tokio::main] ทำให้ main เป็น async ได้',
          'tokio::join! รันหลาย futures พร้อมกัน',
          'Async เหมาะกับ I/O / Threads เหมาะกับ CPU-intensive',
        ],
        analogy: 'Async เหมือนสั่งอาหาร 3 ร้านพร้อมกันผ่าน Grab — ไม่ต้องรอร้านแรกเสร็จก่อนสั่งร้านสอง / Sequential เหมือนเดินไปซื้อเองทีละร้าน',
        funFact: 'Rust async เป็น "zero-cost" — ไม่มี overhead จาก runtime ตอนไม่ได้ใช้ ต่างจาก Go/Node.js ที่ async ติดมากับภาษาเลย!',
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
          difficulty: 2,
          relatedModules: [23],
          timeEstimate: 10,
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
            output: 'Drawing Circle(r=5)\nDrawing Square(s=3)',
          },
        ],
        keyPoints: [
          'dyn Trait = dynamic dispatch (ตัดสินใจตอน runtime)',
          'impl Trait = static dispatch (ตัดสินใจตอน compile)',
          'Associated types ลดความซับซ้อนของ generics',
          'Operator overloading ผ่าน std::ops traits',
        ],
        analogy: 'dyn Trait เหมือนรีโมทอเนกประสงค์ — กดปุ่มเปิดเหมือนกัน แต่สิ่งที่เปิดต่างกัน (TV, แอร์, ไฟ) ตัดสินใจตอนกดว่าจะสั่งอะไร',
        funFact: 'Rust ใช้ "vtable" สำหรับ trait objects — เหมือนตาราง lookup ที่ runtime ดูว่าต้องเรียก method ไหน',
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
          difficulty: 3,
          relatedModules: [8, 21, 24],
          hints: ['คิดว่า Circle กับ Square ขนาดต่างกัน — Vec ต้องรู้ขนาดทุก element'],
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
            output: 'Hello!\nHello, Ferris!\n[100, 85, 92]',
          },
        ],
        keyPoints: [
          'Macro สร้างโค้ดตอน compile time',
          'macro_rules! ใช้ pattern matching บน syntax',
          '$x:expr = match expression, $x:ty = match type',
          '$(...),* = repetition (ซ้ำหลายตัว)',
          '#[derive(...)] เป็น procedural macro',
        ],
        analogy: 'Macro เหมือนเครื่องปั้มพิมพ์ — ใส่แม่พิมพ์ (pattern) แล้วปั้มโค้ดออกมาหลายชิ้น ไม่ต้องเขียนซ้ำ',
        funFact: 'println! เป็น macro ไม่ใช่ function — เพราะมันต้องตรวจ format string ตอน compile time!',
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
            output: 'running 5 tests\ntest tests::test_normal_damage ... ok\ntest tests::test_no_negative_damage ... ok\ntest tests::test_zero_defense ... ok\ntest tests::test_critical_hit ... ok\ntest tests::test_empty_vec_panics ... ok',
          },
        ],
        keyPoints: [
          '#[test] ทำเครื่องหมายว่าเป็น test function',
          'assert!, assert_eq!, assert_ne! ตรวจเงื่อนไข',
          'cargo test รัน tests ทั้งหมด',
          '#[should_panic] ตรวจว่า function panic',
          'Integration tests อยู่ใน tests/ directory',
        ],
        analogy: 'Test เหมือนซ้อมสอบ — ทำก่อนสอบจริง (deploy) เพื่อมั่นใจว่าพร้อม',
        funFact: 'cargo test รัน tests แบบ parallel โดย default — ทำให้เร็ว! ถ้าต้องการ sequential ใช้ --test-threads=1',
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
          difficulty: 2,
          relatedModules: [26],
          timeEstimate: 10,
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
            output: '=== File Content ===\nBM:100\nNat:95\nFerris:88\nBM scored 100\nNat scored 95\nFerris scored 88',
          },
        ],
        keyPoints: [
          'fs::read_to_string อ่านทั้งไฟล์ / fs::write เขียนทั้งไฟล์',
          'BufReader อ่านทีละบรรทัด (ดีกว่าสำหรับไฟล์ใหญ่)',
          'ทุก file op return Result — ต้องจัดการ error',
          'Path/PathBuf สำหรับจัดการ file paths',
        ],
        analogy: 'File I/O เหมือนเปิด-อ่าน-เขียนสมุดบันทึก / BufReader เหมือนอ่านทีละหน้า แทนที่จะถ่ายเอกสารทั้งเล่มมาก่อน',
        funFact: 'Rust ใช้ RAII (Resource Acquisition Is Initialization) — ไฟล์ถูกปิดอัตโนมัติเมื่อ File ตัวแปร out of scope!',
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
          difficulty: 1,
          relatedModules: [14, 27],
          timeEstimate: 10,
        },
        {
          id: 'q27-3',
          type: 'true-false',
          question: 'ต้องเรียก file.close() เมื่อใช้ไฟล์เสร็จใน Rust',
          correctAnswer: 'false',
          explanation: 'Rust ใช้ RAII — File ถูกปิดอัตโนมัติเมื่อ out of scope ไม่ต้อง close() เอง',
          difficulty: 2,
          relatedModules: [8, 27],
          timeEstimate: 10,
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
          },
        ],
        keyPoints: [
          'clap parse command line arguments อัตโนมัติ',
          '#[derive(Parser)] สร้าง parser จาก struct',
          'Subcommand enum กำหนด sub-commands',
          '--help / --version ได้ฟรี',
        ],
        analogy: 'CLI app เหมือนรีโมท TV — กดปุ่มต่างๆ (arguments) เพื่อสั่งให้โปรแกรมทำสิ่งที่ต้องการ',
        funFact: 'เครื่องมือ CLI ชื่อดังมากมายเขียนด้วย Rust: ripgrep (rg), fd, bat, exa, starship, zoxide — เร็วกว่า GNU tools!',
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
          difficulty: 2,
          relatedModules: [14, 27, 28],
          timeEstimate: 12,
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
          },
        ],
        keyPoints: [
          'axum เป็น web framework จาก tokio team',
          'Router กำหนด routes / Handler จัดการ request',
          'Json extractor สำหรับ request/response JSON',
          'serde สำหรับ serialize/deserialize JSON',
          'ทุกอย่าง type-safe — ผิด type compile ไม่ผ่าน',
        ],
        analogy: 'Web server เหมือนร้านอาหาร — Router คือเมนู (บอกว่ามีอะไร) / Handler คือพ่อครัว (ทำตาม order) / Json คือจาน (รูปแบบเสิร์ฟ)',
        funFact: 'Rust web servers เร็วกว่า Node.js/Express 5-10 เท่า และเร็วกว่า Python/Django 50-100 เท่า ในหลาย benchmarks!',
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
          difficulty: 2,
          relatedModules: [1, 8, 23, 29],
          timeEstimate: 15,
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
          },
        ],
        keyPoints: [
          'เลือกโปรเจคที่สนใจ — แรงจูงใจสำคัญ!',
          'วางแผนก่อนเขียน — กำหนด structs/enums/modules',
          'จัดการ error ด้วย Result ทุกจุด',
          'เขียน tests ควบคู่กับ code',
          'ใช้ cargo fmt/clippy ทำให้โค้ดสะอาด',
        ],
        analogy: 'Final project เหมือนทำอาหารจาน masterpiece — ใช้ทุกเทคนิคที่เรียนมา (หั่น สับ ผัด ทอด) รวมเป็นจานเดียวที่สมบูรณ์',
        funFact: 'โปรเจค Rust ที่ดีที่สุดหลายตัวเกิดจากคนที่เพิ่งเรียน Rust เสร็จ — ripgrep, fd, bat ล้วนเริ่มจาก "ลองทำอะไรสักอย่าง"!',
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
          },
        ],
        keyPoints: [
          'cargo fmt + clippy ทำให้โค้ดสะอาดและ idiomatic',
          'cargo build --release สร้าง optimized binary',
          'Rust binary = single file, ไม่ต้อง runtime',
          'Cross-compile ข้ามแพลตฟอร์มได้',
        ],
        analogy: 'Deploy Rust app เหมือนส่ง USB ที่มีโปรแกรมพร้อมใช้ — เสียบแล้วรันได้เลย ไม่ต้อง install อะไรเพิ่ม',
        funFact: 'Discord ใช้ Rust ใน production ทำให้ลด memory usage จาก 1GB เหลือ 10MB สำหรับ service ตัวหนึ่ง!',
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
          difficulty: 3,
          relatedModules: [9, 10, 11, 16, 30],
          hints: ['นับ: struct, impl, &str, #[derive], &self — แต่ละอันมาจากโมดูลไหน?'],
          timeEstimate: 25,
        },
      ],
      passingScore: 70,
      timeLimit: 360,
      canReviewPrevModules: true,
    },
  },
];
