export interface ResumeAnalysis {
  hasPhoto: boolean;
  contactInfo: {
    email?: string;
    phone?: string;
    linkedin?: string;
    github?: string;
  };
  sections: {
    hasExperience: boolean;
    hasEducation: boolean;
    hasSkills: boolean;
    hasSummary: boolean;
  };
  metrics: {
    wordCount: number;
    pageCount: number;
  };
  keywords: string[];
}

export function analyzeResume(text: string, pageCount: number, hasImages: boolean = false): ResumeAnalysis {
  const lowerText = text.toLowerCase();

  // Extract contact information
  const emailMatch = text.match(/[\w\.-]+@[\w\.-]+\.\w+/);
  // Enhanced phone regex to match international formats like +33 666 72 99 63
  const phoneMatch = text.match(/(\+?\d{1,4}[\s.-]?)?(\(?\d{1,4}\)?[\s.-]?)(\d{1,4}[\s.-]?){1,5}\d{1,4}/);
  const linkedinMatch = text.match(/linkedin\.com\/in\/[\w-]+/i);
  const githubMatch = text.match(/github\.com\/[\w-]+/i);

  // Detect sections
  const hasExperience = /experience|work history|employment/i.test(text);
  const hasEducation = /education|academic|degree|university|college/i.test(text);
  const hasSkills = /skills|technologies|competencies/i.test(text);
  const hasSummary = /summary|objective|profile|about/i.test(text);

  // Extract common technical keywords
  const techKeywords = [
    'javascript', 'typescript', 'python', 'java', 'react', 'node',
    'aws', 'docker', 'kubernetes', 'sql', 'git', 'agile', 'api',
    'frontend', 'backend', 'fullstack', 'database', 'cloud'
  ];

  const foundKeywords = techKeywords.filter(keyword =>
    lowerText.includes(keyword)
  );

  const wordCount = text.split(/\s+/).filter(word => word.length > 0).length;

  return {
    hasPhoto: hasImages,
    contactInfo: {
      email: emailMatch ? emailMatch[0] : undefined,
      phone: phoneMatch ? phoneMatch[0] : undefined,
      linkedin: linkedinMatch ? linkedinMatch[0] : undefined,
      github: githubMatch ? githubMatch[0] : undefined,
    },
    sections: {
      hasExperience,
      hasEducation,
      hasSkills,
      hasSummary,
    },
    metrics: {
      wordCount,
      pageCount,
    },
    keywords: foundKeywords,
  };
}
