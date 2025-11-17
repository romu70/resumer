import chalk from 'chalk';
import type { ResumeAnalysis } from './analyzer';

export function formatAnalysis(analysis: ResumeAnalysis): string {
  const lines: string[] = [];

  lines.push(chalk.bold.blue('\n📄 Resume Analysis Results\n'));
  lines.push(chalk.bold('━'.repeat(50)));

  // Photo Detection
  lines.push(chalk.bold.cyan('\n📷 Photo:'));
  if (analysis.hasPhoto) {
    lines.push(`  ${chalk.green('✓')} Photo detected in resume`);
  } else {
    lines.push(`  ${chalk.red('✗')} No photo detected`);
  }

  // Contact Information
  lines.push(chalk.bold.cyan('\n📧 Contact Information:'));
  if (analysis.contactInfo.email) {
    lines.push(`  Email: ${chalk.green(analysis.contactInfo.email)}`);
  }
  if (analysis.contactInfo.phone) {
    lines.push(`  Phone: ${chalk.green(analysis.contactInfo.phone)}`);
  }
  if (analysis.contactInfo.linkedin) {
    lines.push(`  LinkedIn: ${chalk.green(analysis.contactInfo.linkedin)}`);
  }
  if (analysis.contactInfo.github) {
    lines.push(`  GitHub: ${chalk.green(analysis.contactInfo.github)}`);
  }

  const hasAnyContact = Object.values(analysis.contactInfo).some(v => v);
  if (!hasAnyContact) {
    lines.push(chalk.yellow('  No contact information detected'));
  }

  // Sections
  lines.push(chalk.bold.cyan('\n📋 Resume Sections:'));
  const checkMark = chalk.green('✓');
  const crossMark = chalk.red('✗');

  lines.push(`  ${analysis.sections.hasExperience ? checkMark : crossMark} Work Experience`);
  lines.push(`  ${analysis.sections.hasEducation ? checkMark : crossMark} Education`);
  lines.push(`  ${analysis.sections.hasSkills ? checkMark : crossMark} Skills`);
  lines.push(`  ${analysis.sections.hasSummary ? checkMark : crossMark} Summary/Objective`);

  // Metrics
  lines.push(chalk.bold.cyan('\n📊 Metrics:'));
  lines.push(`  Pages: ${chalk.yellow(analysis.metrics.pageCount)}`);
  lines.push(`  Word Count: ${chalk.yellow(analysis.metrics.wordCount)}`);

  // Keywords
  lines.push(chalk.bold.cyan('\n🔑 Technical Keywords Found:'));
  if (analysis.keywords.length > 0) {
    lines.push(`  ${analysis.keywords.map(k => chalk.magenta(k)).join(', ')}`);
  } else {
    lines.push(chalk.yellow('  No common technical keywords detected'));
  }

  lines.push(chalk.bold('\n' + '━'.repeat(50) + '\n'));

  return lines.join('\n');
}
