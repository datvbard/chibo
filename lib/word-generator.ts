import { Document, Paragraph, TextRun, HeadingLevel, AlignmentType, Packer } from 'docx';

interface ReportData {
  tieuDe: string;
  noiDung: string;
  kyBaoCao?: string | null;
  nam: number;
  createdAt?: Date | null;
}

/**
 * Generate Word document from report data
 */
export async function generateWord(report: ReportData): Promise<Buffer> {
  // Split content by section headers (lines starting with Roman numerals)
  const lines = report.noiDung.split('\n');
  const children: Paragraph[] = [];

  // Title
  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: report.tieuDe.toUpperCase(),
          bold: true,
          size: 28,
        }),
      ],
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.CENTER,
      spacing: { after: 400 },
    })
  );

  // Metadata
  if (report.kyBaoCao) {
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `Kỳ báo cáo: ${report.kyBaoCao}`,
            italics: true,
          }),
        ],
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 },
      })
    );
  }

  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: `Năm: ${report.nam}`,
          italics: true,
        }),
      ],
      alignment: AlignmentType.CENTER,
      spacing: { after: 400 },
    })
  );

  // Content - parse sections
  for (const line of lines) {
    const trimmedLine = line.trim();

    if (!trimmedLine) {
      children.push(new Paragraph({ text: '' }));
      continue;
    }

    // Check if line is a section header (starts with Roman numeral)
    const isSectionHeader = /^(I{1,3}|IV|V|VI{0,3})\.\s/.test(trimmedLine);

    if (isSectionHeader) {
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: trimmedLine,
              bold: true,
              size: 24,
            }),
          ],
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 300, after: 200 },
        })
      );
    } else {
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: trimmedLine,
              size: 22,
            }),
          ],
          spacing: { after: 100 },
        })
      );
    }
  }

  // Footer with date
  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: `\nNgày tạo: ${report.createdAt ? new Date(report.createdAt).toLocaleDateString('vi-VN') : new Date().toLocaleDateString('vi-VN')}`,
          italics: true,
          size: 20,
        }),
      ],
      alignment: AlignmentType.RIGHT,
      spacing: { before: 400 },
    })
  );

  const doc = new Document({
    sections: [
      {
        properties: {},
        children,
      },
    ],
  });

  return await Packer.toBuffer(doc);
}
