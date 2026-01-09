import { describe, it, expect } from 'vitest';
import { reportTemplates, generateContentFromTemplate } from '@/lib/templates';

describe('Report templates', () => {
  it('should have all required templates', () => {
    const templateIds = reportTemplates.map((t) => t.id);

    expect(templateIds).toContain('bao_cao_thang');
    expect(templateIds).toContain('bao_cao_quy');
    expect(templateIds).toContain('bao_cao_nam');
    expect(templateIds).toContain('nghi_quyet');
    expect(templateIds).toContain('bien_ban');
    expect(templateIds).toContain('ke_hoach');
  });

  it('should generate content from template', () => {
    const monthlyTemplate = reportTemplates.find((t) => t.id === 'bao_cao_thang');
    expect(monthlyTemplate).toBeDefined();

    if (monthlyTemplate) {
      const content = generateContentFromTemplate(monthlyTemplate);

      expect(content).toContain('TÌNH HÌNH CHUNG');
      expect(content).toContain('KẾT QUẢ THỰC HIỆN');
      expect(content).toContain('PHƯƠNG HƯỚNG');
    }
  });

  it('should have valid template structure', () => {
    reportTemplates.forEach((template) => {
      expect(template.id).toBeDefined();
      expect(template.name).toBeDefined();
      expect(template.titleTemplate).toBeDefined();
      expect(template.sections).toBeDefined();
      expect(Array.isArray(template.sections)).toBe(true);
      expect(template.sections.length).toBeGreaterThan(0);
    });
  });

  it('should have sections with title and placeholder', () => {
    reportTemplates.forEach((template) => {
      template.sections.forEach((section) => {
        expect(section.title).toBeDefined();
        expect(typeof section.title).toBe('string');
        expect(section.placeholder).toBeDefined();
        expect(typeof section.placeholder).toBe('string');
      });
    });
  });
});
