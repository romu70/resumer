#!/usr/bin/env bun
import { Command } from 'commander';
import { analyzeCommand } from './commands/analyze';

const program = new Command();

program
  .name('resumer')
  .description('A set of tools for professional resume analysis and management')
  .version('0.1.0');

program.addCommand(analyzeCommand);

program.parse();
