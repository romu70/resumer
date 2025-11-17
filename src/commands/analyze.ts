import { Command } from 'commander';
import { parsePDF } from '../lib/pdf-parser';
import { analyzeResume } from '../lib/analyzer';
import { formatAnalysis } from '../lib/formatter';
import { existsSync } from 'fs';
import chalk from 'chalk';

export const analyzeCommand = new Command('analyze')
  .description('Analyze a resume PDF file')
  .argument('<file>', 'Path to the PDF resume file')
  .action(async (file: string) => {
    try {
      // Check if file exists
      if (!existsSync(file)) {
        console.error(chalk.red(`Error: File not found: ${file}`));
        process.exit(1);
      }

      // Check if file is a PDF
      if (!file.toLowerCase().endsWith('.pdf')) {
        console.error(chalk.red('Error: File must be a PDF'));
        process.exit(1);
      }

      console.log(chalk.blue(`\nAnalyzing resume: ${file}...`));

      // Parse PDF
      const parsed = await parsePDF(file);

      // Check if text was extracted
      if (!parsed.text || parsed.text.trim().length === 0) {
        console.log(chalk.bold.red('\n❌ File Not Parsable\n'));
        console.log(chalk.bold('━'.repeat(50)));
        console.log(chalk.yellow('\nThis PDF cannot be analyzed because no text could be extracted.'));
        console.log(chalk.gray('\nPossible reasons:'));
        console.log(chalk.gray('  • The PDF is image-based (scanned document)'));
        console.log(chalk.gray('  • The PDF is encrypted or protected'));
        console.log(chalk.gray('  • The PDF uses unsupported encoding'));
        console.log(chalk.bold('\n' + '━'.repeat(50) + '\n'));
        process.exit(1);
      }

      // Analyze content
      const analysis = analyzeResume(parsed.text, parsed.numPages, parsed.hasImages);

      // Display results
      console.log(formatAnalysis(analysis));

    } catch (error) {
      console.error(chalk.red('\nError:'), error instanceof Error ? error.message : 'Unknown error');
      process.exit(1);
    }
  });
