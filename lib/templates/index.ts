import { LoaiBaoCao } from '@/lib/validations/bao-cao';

export interface ReportTemplate {
  id: LoaiBaoCao;
  name: string;
  titleTemplate: string;
  sections: { title: string; placeholder: string }[];
}

/**
 * Report templates for different report types
 */
export const reportTemplates: ReportTemplate[] = [
  {
    id: 'bao_cao_thang',
    name: 'Báo cáo tháng',
    titleTemplate: 'Báo cáo công tác tháng {thang}/{nam}',
    sections: [
      { title: 'I. TÌNH HÌNH CHUNG', placeholder: 'Mô tả tình hình chung của chi bộ...' },
      { title: 'II. KẾT QUẢ THỰC HIỆN', placeholder: 'Các kết quả đạt được trong tháng...' },
      { title: 'III. TỒN TẠI, HẠN CHẾ', placeholder: 'Những tồn tại và hạn chế cần khắc phục...' },
      { title: 'IV. PHƯƠNG HƯỚNG THÁNG TỚI', placeholder: 'Phương hướng và nhiệm vụ tháng tới...' },
    ],
  },
  {
    id: 'bao_cao_quy',
    name: 'Báo cáo quý',
    titleTemplate: 'Báo cáo công tác quý {quy}/{nam}',
    sections: [
      { title: 'I. TÌNH HÌNH CHUNG', placeholder: 'Mô tả tình hình chung của chi bộ trong quý...' },
      { title: 'II. KẾT QUẢ THỰC HIỆN', placeholder: 'Các kết quả đạt được trong quý...' },
      { title: 'III. ĐÁNH GIÁ CHUNG', placeholder: 'Đánh giá tổng quan về hoạt động của chi bộ...' },
      { title: 'IV. PHƯƠNG HƯỚNG QUÝ TỚI', placeholder: 'Phương hướng và nhiệm vụ quý tới...' },
    ],
  },
  {
    id: 'bao_cao_nam',
    name: 'Báo cáo năm',
    titleTemplate: 'Báo cáo tổng kết năm {nam}',
    sections: [
      { title: 'I. ĐẶC ĐIỂM TÌNH HÌNH', placeholder: 'Đặc điểm tình hình của chi bộ trong năm...' },
      { title: 'II. KẾT QUẢ THỰC HIỆN', placeholder: 'Tổng kết các kết quả đạt được trong năm...' },
      { title: 'III. HẠN CHẾ, KHUYẾT ĐIỂM', placeholder: 'Những hạn chế và khuyết điểm cần rút kinh nghiệm...' },
      { title: 'IV. BÀI HỌC KINH NGHIỆM', placeholder: 'Bài học kinh nghiệm...' },
      { title: 'V. PHƯƠNG HƯỚNG NĂM TỚI', placeholder: 'Phương hướng và nhiệm vụ năm tới...' },
    ],
  },
  {
    id: 'nghi_quyet',
    name: 'Nghị quyết',
    titleTemplate: 'Nghị quyết số {so}/{nam}',
    sections: [
      { title: 'I. TÌNH HÌNH, NGUYÊN NHÂN', placeholder: 'Phân tích tình hình và nguyên nhân...' },
      { title: 'II. MỤC TIÊU', placeholder: 'Các mục tiêu cần đạt được...' },
      { title: 'III. NHIỆM VỤ VÀ GIẢI PHÁP', placeholder: 'Các nhiệm vụ và giải pháp thực hiện...' },
      { title: 'IV. TỔ CHỨC THỰC HIỆN', placeholder: 'Phân công tổ chức thực hiện...' },
    ],
  },
  {
    id: 'bien_ban',
    name: 'Biên bản họp',
    titleTemplate: 'Biên bản họp chi bộ tháng {thang}/{nam}',
    sections: [
      { title: 'I. THÀNH PHẦN THAM DỰ', placeholder: 'Liệt kê thành phần tham dự cuộc họp...' },
      { title: 'II. NỘI DUNG CUỘC HỌP', placeholder: 'Các nội dung được thảo luận trong cuộc họp...' },
      { title: 'III. Ý KIẾN THẢO LUẬN', placeholder: 'Tổng hợp các ý kiến thảo luận...' },
      { title: 'IV. KẾT LUẬN', placeholder: 'Kết luận của cuộc họp...' },
    ],
  },
  {
    id: 'ke_hoach',
    name: 'Kế hoạch',
    titleTemplate: 'Kế hoạch công tác {kyBaoCao}',
    sections: [
      { title: 'I. MỤC ĐÍCH, YÊU CẦU', placeholder: 'Mục đích và yêu cầu của kế hoạch...' },
      { title: 'II. NỘI DUNG', placeholder: 'Các nội dung chính của kế hoạch...' },
      { title: 'III. BIỆN PHÁP THỰC HIỆN', placeholder: 'Các biện pháp tổ chức thực hiện...' },
      { title: 'IV. TIẾN ĐỘ THỰC HIỆN', placeholder: 'Tiến độ và thời gian thực hiện...' },
    ],
  },
];

/**
 * Get template by report type
 */
export function getTemplate(loaiBaoCao: LoaiBaoCao): ReportTemplate | undefined {
  return reportTemplates.find((t) => t.id === loaiBaoCao);
}

/**
 * Generate initial content from template
 */
export function generateContentFromTemplate(template: ReportTemplate): string {
  return template.sections.map((s) => `${s.title}\n\n${s.placeholder}\n`).join('\n');
}
