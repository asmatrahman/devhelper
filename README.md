<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.1-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/TailwindCSS-4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="TailwindCSS" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License" />
</p>

<h1 align="center">🛠️ Developer Daily Helpers</h1>

<p align="center">
  <strong>21 essential developer tools — all in your browser, 100% private.</strong>
</p>

<p align="center">
  <a href="https://asmatrahman.github.io/devhelper">🌐 Live Demo</a> •
  <a href="#-features">Features</a> •
  <a href="#-installation">Installation</a> •
  <a href="#-tools">Tools</a>
</p>

<p align="center">
  <img src="public/01.png" alt="DevHelper Screenshot" width="100%" />
</p>

## ✨ Features

- 🔒 **Privacy First** — All processing happens in your browser. No data sent to servers.
- ⚡ **Offline Ready** — Works without internet connection (PWA support)
- 🎨 **Beautiful UI** — Dark mode, modern design with smooth animations
- ⌨️ **Keyboard Shortcuts** — Press `/` to search, navigate with ease
- 📱 **Responsive** — Works on desktop, tablet, and mobile
- 🚀 **Lightning Fast** — Static export, zero backend latency

---

## 🧰 Tools

### 📦 Encoding & Identity

| Tool                  | Description                                          |
| --------------------- | ---------------------------------------------------- |
| **QR Code Generator** | Generate QR codes for text, URLs, WiFi, and contacts |
| **Barcode Generator** | Create Code128, EAN-13, UPC barcodes                 |
| **Base64 Tool**       | Encode and decode Base64 strings with UTF-8 support  |
| **UUID Generator**    | Generate UUID v4 identifiers (bulk up to 100)        |

### 🔐 JWT Tools

| Tool            | Description                               |
| --------------- | ----------------------------------------- |
| **JWT Decoder** | Decode and inspect JSON Web Tokens        |
| **JWT Editor**  | Edit and re-encode JWTs with time helpers |

### 🧾 JSON Tools

| Tool               | Description                             |
| ------------------ | --------------------------------------- |
| **JSON Formatter** | Pretty print, minify, and validate JSON |
| **JSON Converter** | Convert JSON to CSV, YAML, TypeScript   |
| **JSON Diff**      | Compare two JSON objects side by side   |

### 🔒 Security

| Tool               | Description                                  |
| ------------------ | -------------------------------------------- |
| **Hash Generator** | Generate SHA-256, SHA-512, MD5 hashes        |
| **Password Tools** | Generate secure passwords and check strength |

### 🔧 API & Backend

| Tool                     | Description                                        |
| ------------------------ | -------------------------------------------------- |
| **CURL → Fetch/Axios**   | Convert curl commands to JavaScript fetch or axios |
| **HTTP Status Explorer** | Browse and search HTTP status codes                |

### 🌐 Web Utilities

| Tool                    | Description                                        |
| ----------------------- | -------------------------------------------------- |
| **URL Tools**           | Encode, decode, parse URLs and build query strings |
| **Timestamp Converter** | Convert between Unix timestamps and dates          |
| **Regex Tester**        | Test regular expressions with match highlighting   |

### ⏰ Time & Logic

| Tool                | Description                                   |
| ------------------- | --------------------------------------------- |
| **Cron Builder**    | Build cron expressions with visual UI         |
| **Date Calculator** | Calculate date differences, add/subtract time |

### 📂 DevOps

| Tool                     | Description                                         |
| ------------------------ | --------------------------------------------------- |
| **.env Generator**       | Create environment variable files with masking      |
| **.gitignore Generator** | Generate .gitignore with language/framework presets |
| **Code Cleaner**         | Remove console.log, comments, debugger statements   |

---

## 🚀 Installation

```bash
# Clone the repository
git clone https://github.com/asmatrahman/devhelper.git

# Navigate to the project
cd devhelper

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Build for Production

```bash
# Build static export
npm run build

# Output is in the 'out' folder
```

---

## 🛠️ Tech Stack

<div align="center">
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" height="40" alt="Next.js" />
  <img width="12" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" height="40" alt="TypeScript" />
  <img width="12" />
  <img src="https://cdn.simpleicons.org/tailwindcss/06B6D4" height="40" alt="TailwindCSS" />
  <img width="12" />
  <img src="https://cdn.simpleicons.org/react/61DAFB" height="40" alt="React" />
</div>

<p align="center">
  <strong>Next.js 16</strong> • <strong>TypeScript</strong> • <strong>Tailwind CSS 4</strong> • <strong>shadcn/ui</strong> • <strong>HugeIcons</strong>
</p>

---

## 📁 Project Structure

```
devhelper/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Homepage with tool grid
│   │   └── tools/            # Individual tool pages
│   │       ├── jwt/
│   │       ├── base64/
│   │       ├── uuid/
│   │       └── ...
│   ├── components/           # Reusable UI components
│   │   ├── ui/               # shadcn/ui components
│   │   ├── tool-layout.tsx   # Shared tool page layout
│   │   └── copy-button.tsx   # Copy to clipboard button
│   └── lib/                  # Utility functions
│       ├── jwt.ts
│       ├── base64.ts
│       └── ...
└── public/                   # Static assets
```

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-tool`)
3. Commit your changes (`git commit -m 'Add amazing tool'`)
4. Push to the branch (`git push origin feature/amazing-tool`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

<p align="center">
  <a href="https://github.com/asmatrahman">
    <img src="https://img.shields.io/badge/GitHub-asmatrahman-181717?style=for-the-badge&logo=github" alt="GitHub" />
  </a>
  <a href="https://www.linkedin.com/in/asmatrahman/">
    <img src="https://img.shields.io/badge/LinkedIn-asmatrahman-0077B5?style=for-the-badge&logo=linkedin" alt="LinkedIn" />
  </a>
  <a href="mailto:info.asmatrahman@gmail.com">
    <img src="https://img.shields.io/badge/Email-info.asmatrahman@gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" />
  </a>
</p>

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/asmatrahman">Asmat Rahman</a>
</p>

<p align="center">
  <a href="https://ko-fi.com/asmatrahman">
    <img src="https://img.shields.io/badge/Support_My_Work-Ko--fi-F16061?style=for-the-badge&logo=ko-fi&logoColor=white" alt="Ko-fi" />
  </a>
</p>
