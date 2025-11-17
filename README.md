# Resumer

A set of tools for professional resume analysis and management.

## Features

- **Resume Analyzer**: Analyze PDF resumes and get structured insights

## Installation

```bash
bun install
```

## Usage

### Analyze a Resume

```bash
# Development mode
bun dev analyze <path-to-resume.pdf>

# Or build and run
bun run build
bun start analyze <path-to-resume.pdf>
```

### What the Analyzer Detects

- **Contact Information**: Email, phone, LinkedIn, GitHub
- **Resume Sections**: Experience, Education, Skills, Summary
- **Metrics**: Page count, word count
- **Technical Keywords**: Common technologies and skills

## Example Output

```
📄 Resume Analysis Results

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📧 Contact Information:
  Email: john.doe@example.com
  LinkedIn: linkedin.com/in/johndoe

📋 Resume Sections:
  ✓ Work Experience
  ✓ Education
  ✓ Skills
  ✓ Summary/Objective

📊 Metrics:
  Pages: 2
  Word Count: 450

🔑 Technical Keywords Found:
  javascript, typescript, react, node, aws, docker

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

## Development

```bash
# Run in development mode
bun dev analyze <file.pdf>

# Type check
bun run typecheck

# Build
bun run build
```

## Project Structure

```
resumer/
├── src/
│   ├── index.ts           # CLI entry point
│   ├── commands/
│   │   └── analyze.ts     # Analyze command
│   └── lib/
│       ├── pdf-parser.ts  # PDF parsing logic
│       ├── analyzer.ts    # Resume analysis logic
│       └── formatter.ts   # Output formatting
├── package.json
└── tsconfig.json
```

## License

MIT
