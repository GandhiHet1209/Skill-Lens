import jsPDF from 'jspdf';
import { FullResumeAnalysis } from '../types/resume';

export function generateResumePdfReport(analysis: FullResumeAnalysis) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210
  const pageHeight = doc.internal.pageSize.getHeight(); // 297

  // Color Palette Constants
  const COLOR_BG_DARK = [15, 23, 42]; // #0F172A
  const COLOR_PRIMARY = [79, 70, 229]; // #4F46E5 Indigo
  const COLOR_SECONDARY = [59, 130, 246]; // #3B82F6 Blue
  const COLOR_ACCENT = [6, 182, 212]; // #06B6D4 Cyan
  const COLOR_TEXT_DARK = [30, 41, 59]; // #1E293B
  const COLOR_TEXT_MUTED = [100, 116, 139]; // #64748B
  const COLOR_SUCCESS = [34, 197, 94]; // #22C55E

  // ================= PAGE 1: COVER PAGE =================
  // Dark Background Header Banner
  doc.setFillColor(COLOR_BG_DARK[0], COLOR_BG_DARK[1], COLOR_BG_DARK[2]);
  doc.rect(0, 0, pageWidth, 100, 'F');

  // Decorative Accent Bar
  doc.setFillColor(COLOR_PRIMARY[0], COLOR_PRIMARY[1], COLOR_PRIMARY[2]);
  doc.rect(0, 97, pageWidth, 3, 'F');

  // Brand Name
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.text('Skill-Lens', 20, 32);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(148, 163, 184);
  doc.text('Professional AI Career Intelligence Platform', 20, 41);

  // Report Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text('CAREER PROFILE AUDIT & ATS INTELLIGENCE REPORT', 20, 68);

  // Metadata Box
  doc.setFontSize(9);
  doc.setTextColor(203, 213, 225);
  doc.text(`Document Name: ${analysis.fileName}`, 20, 80);
  doc.text(`Generated On: ${new Date(analysis.analyzedAt).toLocaleDateString()} at ${new Date(analysis.analyzedAt).toLocaleTimeString()}`, 20, 87);

  // Executive Summary Card
  let y = 115;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(15, y, pageWidth - 30, 55, 4, 4, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(COLOR_TEXT_DARK[0], COLOR_TEXT_DARK[1], COLOR_TEXT_DARK[2]);
  doc.text('Executive Summary', 22, y + 12);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(COLOR_TEXT_MUTED[0], COLOR_TEXT_MUTED[1], COLOR_TEXT_MUTED[2]);
  const summaryLines = doc.splitTextToSize(analysis.resumeScore.whyExplanation, pageWidth - 45);
  doc.text(summaryLines, 22, y + 22);

  // Scores Grid (Page 1)
  y = 180;
  
  // Card 1: Resume Quality Score
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(15, y, 85, 55, 4, 4, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(COLOR_TEXT_DARK[0], COLOR_TEXT_DARK[1], COLOR_TEXT_DARK[2]);
  doc.text('OVERALL CAREER SCORE', 22, y + 12);

  doc.setFontSize(32);
  doc.setTextColor(COLOR_PRIMARY[0], COLOR_PRIMARY[1], COLOR_PRIMARY[2]);
  doc.text(`${analysis.resumeScore.overallScore}/100`, 22, y + 28);

  doc.setFontSize(11);
  doc.setTextColor(COLOR_SUCCESS[0], COLOR_SUCCESS[1], COLOR_SUCCESS[2]);
  doc.text(`Rating: ${analysis.resumeScore.rating}`, 22, y + 42);

  // Card 2: ATS Score
  const atsScoreVal = analysis.atsAnalysis ? analysis.atsAnalysis.atsScore : analysis.resumeScore.overallScore;
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(110, y, 85, 55, 4, 4, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(COLOR_TEXT_DARK[0], COLOR_TEXT_DARK[1], COLOR_TEXT_DARK[2]);
  doc.text('ATS COMPATIBILITY SCORE', 117, y + 12);

  doc.setFontSize(32);
  doc.setTextColor(COLOR_ACCENT[0], COLOR_ACCENT[1], COLOR_ACCENT[2]);
  doc.text(`${atsScoreVal}%`, 117, y + 28);

  doc.setFontSize(10);
  doc.setTextColor(COLOR_TEXT_MUTED[0], COLOR_TEXT_MUTED[1], COLOR_TEXT_MUTED[2]);
  doc.text(`Matched Skills: ${analysis.atsAnalysis?.matchedSkills.length || analysis.detectedSkills.length}`, 117, y + 42);

  // Document Stats Footer Page 1
  y = 245;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(15, y, pageWidth - 30, 35, 4, 4, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(COLOR_TEXT_DARK[0], COLOR_TEXT_DARK[1], COLOR_TEXT_DARK[2]);
  doc.text('DOCUMENT STATISTICAL OVERVIEW', 22, y + 10);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(COLOR_TEXT_MUTED[0], COLOR_TEXT_MUTED[1], COLOR_TEXT_MUTED[2]);
  doc.text(`Word Count: ${analysis.resumeData.wordCount} words`, 22, y + 20);
  doc.text(`Character Count: ${analysis.resumeData.characterCount} chars`, 80, y + 20);
  doc.text(`Est. Read Time: ${analysis.resumeData.estimatedReadTimeMinutes} min`, 140, y + 20);

  doc.text(`Detected Skills: ${analysis.detectedSkills.length} competencies`, 22, y + 28);
  doc.text(`Recommendations: ${analysis.recommendations.length} action items`, 80, y + 28);

  // Page 1 Footer
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text('Page 1 of 2 - Skill-Lens Intelligence Report', pageWidth / 2, pageHeight - 8, { align: 'center' });

  // ================= PAGE 2: SKILLS & RECOMMENDATIONS =================
  doc.addPage();

  // Header Banner Page 2
  doc.setFillColor(COLOR_BG_DARK[0], COLOR_BG_DARK[1], COLOR_BG_DARK[2]);
  doc.rect(0, 0, pageWidth, 25, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('Skill-Lens - Skill Breakdown & AI Recommendations', 15, 16);

  y = 35;

  // Section 1: Detected Skills Breakdown
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(COLOR_TEXT_DARK[0], COLOR_TEXT_DARK[1], COLOR_TEXT_DARK[2]);
  doc.text('Categorized Skill Inventory', 15, y);

  y += 6;
  doc.setDrawColor(226, 232, 240);
  doc.line(15, y, pageWidth - 15, y);

  y += 8;
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');

  // Render skills in columns
  const skills = analysis.detectedSkills;
  const colWidth = (pageWidth - 40) / 2;
  
  skills.slice(0, 12).forEach((skill, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const itemX = 15 + col * (colWidth + 10);
    const itemY = y + row * 10;

    doc.setFillColor(241, 245, 249);
    doc.roundedRect(itemX, itemY, colWidth, 8, 2, 2, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(COLOR_TEXT_DARK[0], COLOR_TEXT_DARK[1], COLOR_TEXT_DARK[2]);
    doc.text(skill.name, itemX + 4, itemY + 5.5);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(COLOR_PRIMARY[0], COLOR_PRIMARY[1], COLOR_PRIMARY[2]);
    doc.text(skill.level, itemX + colWidth - 4, itemY + 5.5, { align: 'right' });
  });

  y += Math.ceil(Math.min(12, skills.length) / 2) * 10 + 12;

  // Section 2: AI Recommendations
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(COLOR_TEXT_DARK[0], COLOR_TEXT_DARK[1], COLOR_TEXT_DARK[2]);
  doc.text('Priority Actionable AI Recommendations', 15, y);

  y += 6;
  doc.line(15, y, pageWidth - 15, y);
  y += 8;

  analysis.recommendations.forEach((rec, idx) => {
    if (y > pageHeight - 35) return; // Prevent overflow

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(15, y, pageWidth - 30, 32, 3, 3, 'FD');

    // Priority Dot
    const dotColor = rec.type === 'critical' ? [239, 68, 68] : rec.type === 'important' ? [245, 158, 11] : [34, 197, 94];
    doc.setFillColor(dotColor[0], dotColor[1], dotColor[2]);
    doc.circle(22, y + 9, 2.5, 'F');

    // Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(COLOR_TEXT_DARK[0], COLOR_TEXT_DARK[1], COLOR_TEXT_DARK[2]);
    doc.text(rec.title, 28, y + 10);

    // Expected Improvement Badge
    doc.setFontSize(8.5);
    doc.setTextColor(COLOR_PRIMARY[0], COLOR_PRIMARY[1], COLOR_PRIMARY[2]);
    doc.text(rec.expectedImprovement, pageWidth - 22, y + 10, { align: 'right' });

    // Explanation
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(COLOR_TEXT_MUTED[0], COLOR_TEXT_MUTED[1], COLOR_TEXT_MUTED[2]);
    const expLines = doc.splitTextToSize(rec.explanation, pageWidth - 45);
    doc.text(expLines, 28, y + 17);

    y += 36;
  });

  // Page 2 Footer
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text('Page 2 of 2 - Generated automatically by Skill-Lens Platform', pageWidth / 2, pageHeight - 8, { align: 'center' });

  // Trigger Download
  doc.save(`${analysis.fileName.replace(/\.[^/.]+$/, "")}_SkillLens_Report.pdf`);
}

/**
 * Generates an ATS-compliant, executive resume PDF that preserves the candidate's authentic structure and design.
 */
export function generateOptimizedResumePdf(optimized: import('../types/resume').OptimizedResume) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210
  const pageHeight = doc.internal.pageSize.getHeight(); // 297
  const margin = 18;
  const contentWidth = pageWidth - margin * 2; // 174

  let y = margin;

  const checkPageBreak = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - margin) {
      doc.addPage();
      y = margin;
      return true;
    }
    return false;
  };

  // 1. CANDIDATE HEADER
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(15, 23, 42); // slate-900
  doc.text(optimized.candidateName || 'Alex Morgan', pageWidth / 2, y, { align: 'center' });
  y += 7.5;

  // Target Title
  if (optimized.targetTitle) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(0, 113, 227); // #0071e3 primary
    doc.text(optimized.targetTitle.toUpperCase(), pageWidth / 2, y, { align: 'center' });
    y += 6;
  }

  // Contact Info Line
  const contactParts = [
    optimized.contact.email,
    optimized.contact.phone,
    optimized.contact.location,
    optimized.contact.linkedin,
    optimized.contact.github || optimized.contact.portfolio
  ].filter(Boolean);

  if (contactParts.length > 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105); // slate-600
    doc.text(contactParts.join('  •  '), pageWidth / 2, y, { align: 'center' });
    y += 7.5;
  }

  // Decorative Accent Line
  doc.setDrawColor(203, 213, 225); // slate-300
  doc.setLineWidth(0.5);
  doc.line(margin, y, pageWidth - margin, y);
  y += 7;

  // Helper for Section Headings
  const renderSectionHeader = (title: string) => {
    checkPageBreak(15);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text(title.toUpperCase(), margin, y);
    y += 2.5;
    doc.setDrawColor(0, 113, 227);
    doc.setLineWidth(0.75);
    doc.line(margin, y, margin + 28, y);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.line(margin + 28, y, pageWidth - margin, y);
    y += 6;
  };

  // 2. EXECUTIVE SUMMARY
  if (optimized.summary) {
    renderSectionHeader('Professional Summary');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(30, 41, 59); // slate-800
    const summaryLines = doc.splitTextToSize(optimized.summary, contentWidth);
    doc.text(summaryLines, margin, y);
    y += summaryLines.length * 4.6 + 4.5;
  }

  // 3. SKILLS CATEGORIES
  if (optimized.skillsCategories && optimized.skillsCategories.length > 0) {
    renderSectionHeader('Technical Skills & Expertise');
    doc.setFontSize(9.5);
    
    optimized.skillsCategories.forEach((cat) => {
      checkPageBreak(8);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(15, 23, 42);
      const catLabel = `${cat.name}: `;
      doc.text(catLabel, margin, y);
      const labelWidth = doc.getTextWidth(catLabel);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(51, 65, 85);
      const skillsStr = cat.skills.join(', ');
      const skillLines = doc.splitTextToSize(skillsStr, contentWidth - labelWidth);
      
      if (skillLines.length === 1) {
        doc.text(skillLines[0], margin + labelWidth, y);
        y += 5.2;
      } else {
        doc.text(skillLines[0], margin + labelWidth, y);
        y += 4.6;
        for (let i = 1; i < skillLines.length; i++) {
          doc.text(skillLines[i], margin + 4, y);
          y += 4.6;
        }
      }
    });
    y += 3.5;
  }

  // 4. PROFESSIONAL EXPERIENCE
  if (optimized.experience && optimized.experience.length > 0) {
    renderSectionHeader('Work Experience');
    
    optimized.experience.forEach((exp) => {
      checkPageBreak(22);
      
      // Role & Period
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(15, 23, 42);
      doc.text(exp.role, margin, y);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(71, 85, 105);
      doc.text(exp.period, pageWidth - margin, y, { align: 'right' });
      y += 4.8;

      // Company & Location
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(9.5);
      doc.setTextColor(0, 113, 227);
      doc.text(exp.company, margin, y);

      if (exp.location) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(100, 116, 139);
        doc.text(exp.location, pageWidth - margin, y, { align: 'right' });
      }
      y += 5.5;

      // Bullets
      exp.bullets.forEach((bullet) => {
        checkPageBreak(12);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(30, 41, 59);

        // Bullet point dot
        doc.text('•', margin + 2, y);
        const bulletLines = doc.splitTextToSize(bullet, contentWidth - 7);
        doc.text(bulletLines, margin + 6, y);
        y += bulletLines.length * 4.4 + 2.2;
      });

      y += 4;
    });
  }

  // 5. KEY PROJECTS
  if (optimized.projects && optimized.projects.length > 0) {
    renderSectionHeader('Key Projects');
    
    optimized.projects.forEach((proj) => {
      checkPageBreak(18);
      
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      doc.text(proj.name, margin, y);

      if (proj.techStack && proj.techStack.length > 0) {
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(8.5);
        doc.setTextColor(0, 113, 227);
        doc.text(`[${proj.techStack.join(', ')}]`, pageWidth - margin, y, { align: 'right' });
      }
      y += 4.8;

      proj.bullets.forEach((bullet) => {
        checkPageBreak(11);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(30, 41, 59);
        doc.text('•', margin + 2, y);
        const bulletLines = doc.splitTextToSize(bullet, contentWidth - 7);
        doc.text(bulletLines, margin + 6, y);
        y += bulletLines.length * 4.4 + 2;
      });

      y += 3.5;
    });
  }

  // 6. EDUCATION & CERTIFICATIONS
  if ((optimized.education && optimized.education.length > 0) || (optimized.certifications && optimized.certifications.length > 0)) {
    renderSectionHeader('Education & Certifications');
    
    if (optimized.education) {
      optimized.education.forEach((edu) => {
        checkPageBreak(12);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9.5);
        doc.setTextColor(15, 23, 42);
        doc.text(edu.degree, margin, y);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(71, 85, 105);
        doc.text(edu.year, pageWidth - margin, y, { align: 'right' });
        y += 4.5;

        doc.setFont('helvetica', 'italic');
        doc.setFontSize(9);
        doc.setTextColor(71, 85, 105);
        const eduLine = edu.institution + (edu.details ? `  —  ${edu.details}` : '');
        doc.text(eduLine, margin, y);
        y += 6;
      });
    }

    if (optimized.certifications && optimized.certifications.length > 0) {
      checkPageBreak(10);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(15, 23, 42);
      doc.text('Certifications: ', margin, y);
      const certWidth = doc.getTextWidth('Certifications: ');

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);
      const certLines = doc.splitTextToSize(optimized.certifications.join('  •  '), contentWidth - certWidth);
      doc.text(certLines, margin + certWidth, y);
      y += certLines.length * 4.5 + 2;
    }
  }

  // Save the PDF
  const safeName = (optimized.candidateName || 'Resume').replace(/[^a-zA-Z0-9_-]/g, '_');
  doc.save(`${safeName}_SkillLens_Optimized.pdf`);
}

/**
 * Downloads a clean, formatted Word-ready .doc or markdown file of the optimized resume.
 */
export function downloadResumeWordDoc(optimized: import('../types/resume').OptimizedResume) {
  let text = '';
  text += `${optimized.candidateName.toUpperCase()}\n`;
  if (optimized.targetTitle) text += `${optimized.targetTitle}\n`;
  
  const contacts = [
    optimized.contact.email,
    optimized.contact.phone,
    optimized.contact.location,
    optimized.contact.linkedin,
    optimized.contact.github
  ].filter(Boolean).join(' | ');
  text += `${contacts}\n\n`;
  text += `========================================================\n\n`;

  if (optimized.summary) {
    text += `PROFESSIONAL SUMMARY\n`;
    text += `--------------------\n`;
    text += `${optimized.summary}\n\n`;
  }

  if (optimized.skillsCategories && optimized.skillsCategories.length > 0) {
    text += `TECHNICAL SKILLS & EXPERTISE\n`;
    text += `----------------------------\n`;
    optimized.skillsCategories.forEach((cat) => {
      text += `• ${cat.name}: ${cat.skills.join(', ')}\n`;
    });
    text += `\n`;
  }

  if (optimized.experience && optimized.experience.length > 0) {
    text += `WORK EXPERIENCE\n`;
    text += `---------------\n`;
    optimized.experience.forEach((exp) => {
      text += `${exp.role} | ${exp.company} (${exp.period})\n`;
      if (exp.location) text += `Location: ${exp.location}\n`;
      exp.bullets.forEach((b) => {
        text += `  • ${b}\n`;
      });
      text += `\n`;
    });
  }

  if (optimized.projects && optimized.projects.length > 0) {
    text += `KEY PROJECTS\n`;
    text += `------------\n`;
    optimized.projects.forEach((p) => {
      text += `${p.name} [Tech: ${p.techStack.join(', ')}]\n`;
      p.bullets.forEach((b) => {
        text += `  • ${b}\n`;
      });
      text += `\n`;
    });
  }

  if (optimized.education && optimized.education.length > 0) {
    text += `EDUCATION & CERTIFICATIONS\n`;
    text += `--------------------------\n`;
    optimized.education.forEach((edu) => {
      text += `• ${edu.degree} - ${edu.institution} (${edu.year})${edu.details ? ` [${edu.details}]` : ''}\n`;
    });
    if (optimized.certifications && optimized.certifications.length > 0) {
      text += `• Certifications: ${optimized.certifications.join(', ')}\n`;
    }
    text += `\n`;
  }

  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const safeName = (optimized.candidateName || 'Resume').replace(/[^a-zA-Z0-9_-]/g, '_');
  a.download = `${safeName}_SkillLens_Optimized.doc`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
