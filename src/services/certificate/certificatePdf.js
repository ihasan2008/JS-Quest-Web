import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';

export async function generateQrDataUrl(url) {
  const clean = String(url || '').trim();
  if (!clean) return null;
  try {
    return await QRCode.toDataURL(clean, {
      errorCorrectionLevel: 'M',
      margin: 1,
      width: 240,
      color: {
        dark: '#0B0D10',
        light: '#FFFFFF',
      },
    });
  } catch {
    return null;
  }
}

export function formatCertificateDate(isoString, language = 'en') {
  const dt = isoString ? new Date(isoString) : new Date();
  if (Number.isNaN(dt.getTime())) {
    return new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }
  return dt.toLocaleDateString(language === 'bn' ? 'en-US' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export async function downloadCertificatePdf({
  learnerName,
  issueDate,
  topicsCompleted,
  totalTopics,
  solvedProblemsCount,
  repositoryUrl,
}) {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 297
  const pageHeight = doc.internal.pageSize.getHeight(); // 210
  const centerX = pageWidth / 2;

  // White background canvas
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Outer Black Frame
  doc.setDrawColor(17, 19, 24);
  doc.setLineWidth(1.2);
  doc.rect(10, 10, pageWidth - 20, pageHeight - 20);

  // Inner Gold Frame
  doc.setDrawColor(184, 134, 11);
  doc.setLineWidth(0.65);
  doc.rect(14.5, 14.5, pageWidth - 29, pageHeight - 29);

  // Subtle corner gold accents
  const cornerSize = 8;
  doc.setDrawColor(201, 162, 39);
  doc.setLineWidth(1.1);
  // Top-left
  doc.line(14.5, 14.5 + cornerSize, 14.5, 14.5);
  doc.line(14.5, 14.5, 14.5 + cornerSize, 14.5);
  // Top-right
  doc.line(pageWidth - 14.5 - cornerSize, 14.5, pageWidth - 14.5, 14.5);
  doc.line(pageWidth - 14.5, 14.5, pageWidth - 14.5, 14.5 + cornerSize);
  // Bottom-left
  doc.line(14.5, pageHeight - 14.5 - cornerSize, 14.5, pageHeight - 14.5);
  doc.line(14.5, pageHeight - 14.5, 14.5 + cornerSize, pageHeight - 14.5);
  // Bottom-right
  doc.line(pageWidth - 14.5 - cornerSize, pageHeight - 14.5, pageWidth - 14.5, pageHeight - 14.5);
  doc.line(pageWidth - 14.5, pageHeight - 14.5 - cornerSize, pageWidth - 14.5, pageHeight - 14.5);

  // Brand Masthead
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(184, 134, 11);
  doc.text('JS QUEST', centerX, 31, { align: 'center', charSpace: 2.2 });

  // Certificate Title
  doc.setFont('times', 'bold');
  doc.setFontSize(28);
  doc.setTextColor(17, 19, 24);
  doc.text('CERTIFICATE OF COMPLETION', centerX, 45, { align: 'center' });

  // Gold horizontal divider
  doc.setDrawColor(201, 162, 39);
  doc.setLineWidth(0.5);
  doc.line(centerX - 48, 51, centerX + 48, 51);

  // Lead-in
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.5);
  doc.setTextColor(74, 80, 90);
  doc.text('This certifies that', centerX, 64, { align: 'center' });

  // Learner Full Name
  const safeName = String(learnerName || '').trim() || 'JavaScript Learner';
  doc.setFont('times', 'bold');
  doc.setFontSize(30);
  doc.setTextColor(11, 13, 16);
  doc.text(safeName, centerX, 81, { align: 'center', maxWidth: 230 });

  // Thin rule beneath name
  doc.setDrawColor(218, 185, 92);
  doc.setLineWidth(0.4);
  doc.line(centerX - 75, 87, centerX + 75, 87);

  // Body statement
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.5);
  doc.setTextColor(58, 64, 74);
  doc.text(
    'has successfully completed the structured curriculum for',
    centerX,
    100,
    { align: 'center', maxWidth: 225 }
  );

  // Main Program Title & Subtitle
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(21);
  doc.setTextColor(17, 19, 24);
  doc.text('JavaScript', centerX, 115, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  doc.setTextColor(168, 121, 9);
  doc.text('Programming with Problem Solving', centerX, 124, { align: 'center' });

  // Verified Achievement Summary
  const formattedDate = formatCertificateDate(issueDate);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(74, 80, 90);
  const summaryLine = `${topicsCompleted} / ${totalTopics} Official Curriculum Topics  ·  ${solvedProblemsCount} Problems Solved`;
  doc.text(summaryLine, centerX, 138, { align: 'center' });

  // Footer Divider
  doc.setDrawColor(225, 228, 232);
  doc.setLineWidth(0.35);
  doc.line(26, 154, pageWidth - 26, 154);

  // Left Footer Block: Attribution (No signatures, no certificate ID)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(17, 19, 24);
  doc.text('JS Quest Learning Platform', 26, 166);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(74, 80, 90);
  doc.text('Created & Curriculum Designed by HaSaN', 26, 173);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(17, 19, 24);
  doc.text(`Issued on ${formattedDate}`, 26, 182);

  // Right Footer Block: Optional GitHub Repository QR Code
  const cleanRepo = String(repositoryUrl || '').trim();
  if (cleanRepo) {
    const qrDataUrl = await generateQrDataUrl(cleanRepo);
    if (qrDataUrl) {
      const qrSize = 27;
      const qrX = pageWidth - 26 - qrSize;
      const qrY = 158;
      doc.setDrawColor(184, 134, 11);
      doc.setLineWidth(0.4);
      doc.rect(qrX - 1.5, qrY - 1.5, qrSize + 3, qrSize + 3);
      doc.addImage(qrDataUrl, 'PNG', qrX, qrY, qrSize, qrSize);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(17, 19, 24);
      doc.text('GitHub Repository', qrX - 5, qrY + 10, { align: 'right' });

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(74, 80, 90);
      const shortRepo = cleanRepo.replace(/^https?:\/\//i, '');
      doc.text(shortRepo, qrX - 5, qrY + 16, { align: 'right', maxWidth: 105 });
    }
  } else {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(110, 116, 126);
    doc.text('Local-First Verified Record', pageWidth - 26, 173, { align: 'right' });
  }

  const slugName = safeName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'learner';
  doc.save(`js-quest-certificate-${slugName}.pdf`);
}
