'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Megaphone, AlertCircle, Handshake, FileText, PenLine, ChevronDown } from 'lucide-react';
import { useScrollReveal } from './useScrollReveal';
import SectionHeader from './SectionHeader';

const responsibilities = [
  {
    id: 1,
    icon: BookOpen,
    title: 'Chấp Hành Pháp Luật',
    basis: 'Điều 6 Luật PCTN',
    summary: 'Tự giữ mình trong sạch, giáo dục gia đình.',
    details: [
      'Bản thân: Chủ động tự "giữ mình" trong sạch, tuyệt đối không thực hiện hoặc tiếp tay cho các hành vi lợi dụng chức vụ, quyền hạn để vụ lợi.',
      'Gia đình: Giáo dục, nhắc nhở và vận động người thân nghiêm túc tuân thủ các quy định pháp luật về phòng, chống tham nhũng.',
    ],
    accentColor: '#D62828',
    glowColor: 'rgba(214,40,40,',
  },
  {
    id: 2,
    icon: Megaphone,
    title: 'Lên Án & Đấu Tranh',
    basis: 'Điều 6 Luật PCTN',
    summary: 'Phê phán, góp ý, tạo áp lực dư luận xã hội.',
    details: [
      'Có thái độ phê phán, lên án mạnh mẽ các biểu hiện sai trái và hành vi tham nhũng.',
      'Chủ động nhắc nhở, góp ý từ sớm khi phát hiện dấu hiệu vụ lợi lệch lạc trong cuộc sống và công việc.',
      'Tích cực tham gia đấu tranh nhằm tạo áp lực dư luận xã hội mạnh mẽ, răn đe kẻ có ý định tham nhũng.',
    ],
    accentColor: '#F4C430',
    glowColor: 'rgba(244,196,48,',
  },
  {
    id: 3,
    icon: AlertCircle,
    title: 'Phát Hiện & Tố Cáo',
    basis: 'Điều 64 Luật PCTN',
    summary: 'Quyền và nghĩa vụ tố cáo, được Nhà nước bảo vệ.',
    details: [
      'Phản ánh: Gửi thông tin thông qua Ban thanh tra nhân dân hoặc các tổ chức đoàn thể.',
      'Tố cáo: Trực tiếp gửi đơn đến cơ quan có thẩm quyền với họ tên, địa chỉ và tài liệu trung thực.',
      'Quyền lợi: Được giữ bí mật thông tin và được Nhà nước bảo vệ an toàn (tính mạng, tài sản, danh dự).',
      'Chế tài: Nghiêm cấm lợi dụng quyền tố cáo để vu khống, bôi nhọ người khác.',
    ],
    accentColor: '#3B82F6',
    glowColor: 'rgba(59,130,246,',
  },
  {
    id: 4,
    icon: Handshake,
    title: 'Hợp Tác Cơ Quan Chức Năng',
    basis: 'Điều 24 NĐ 47/2007',
    summary: 'Cung cấp trung thực thông tin, chứng cứ khi được yêu cầu.',
    details: [
      'Cung cấp đầy đủ, trung thực thông tin và chứng cứ khi cơ quan chức năng tiến hành xác minh, điều tra.',
      'Cố tình che giấu, từ chối khai báo mà không có lý do chính đáng sẽ bị xử lý kỷ luật, phạt hành chính hoặc truy cứu trách nhiệm hình sự.',
    ],
    accentColor: '#D62828',
    glowColor: 'rgba(214,40,40,',
  },
  {
    id: 5,
    icon: FileText,
    title: 'Kiến Nghị Hoàn Thiện Chính Sách',
    basis: 'Điều 6 Luật PCTN',
    summary: 'Phát hiện "lỗ hổng" pháp luật, yêu cầu minh bạch thông tin.',
    details: [
      'Phát hiện những sơ hở, "lỗ hổng" quản lý trong quy định pháp luật để kiến nghị cơ quan có thẩm quyền sửa đổi.',
      'Công dân có quyền yêu cầu các cơ quan, chính quyền địa phương công khai, cung cấp thông tin hoạt động để phục vụ cho việc kiểm tra, giám sát.',
    ],
    accentColor: '#F4C430',
    glowColor: 'rgba(244,196,48,',
  },
  {
    id: 6,
    icon: PenLine,
    title: 'Góp Ý Xây Dựng Pháp Luật',
    basis: 'Điều 6 Luật PCTN',
    summary: 'Đóng góp vào dự thảo luật, nâng cao tính thực tế, khả thi.',
    details: [
      'Tích cực đóng góp ý kiến xây dựng vào các dự thảo luật thông qua hội thảo, diễn đàn hoặc các cổng thông tin điện tử của Nhà nước.',
      'Mục tiêu: nâng cao tính thực tế và khả thi của các quy định pháp luật trong công tác phòng, chống tham nhũng.',
    ],
    accentColor: '#3B82F6',
    glowColor: 'rgba(59,130,246,',
  },
];

function ResponsibilityCard({ item, index, isVisible }: {
  item: typeof responsibilities[0]; index: number; isVisible: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const Icon = item.icon;

  return (
    <motion.div className="group"
      initial={{ opacity: 0, y: 32 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.09 + 0.2, ease: [0.16, 1, 0.3, 1] }}>
      <motion.div
        className="relative overflow-hidden cursor-pointer glass-card transition-all duration-300"
        whileHover={{ y: -3 }}
        transition={{ duration: 0.25 }}
        onClick={() => setExpanded(!expanded)}
        style={{
          borderColor: expanded ? `${item.glowColor}0.25)` : 'rgba(248,250,252,0.06)',
          boxShadow: expanded ? `0 0 0 1px ${item.glowColor}0.2), 0 16px 40px ${item.glowColor}0.1)` : '0 4px 20px rgba(0,0,0,0.3)',
          background: expanded ? 'rgba(18,26,43,0.95)' : 'rgba(18,26,43,0.7)',
        }}>

        {/* Left accent bar */}
        <div className="absolute top-0 left-0 bottom-0 w-0.5"
          style={{ background: expanded ? item.accentColor : 'transparent', transition: 'background 0.3s' }} />

        {/* Top accent line when expanded */}
        {expanded && (
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background: `linear-gradient(90deg, ${item.accentColor}, transparent)` }} />
        )}

        <div className="p-5">
          <div className="flex items-start gap-4">
            {/* Icon */}
            <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 transition-all duration-300"
              style={{
                background: expanded ? `${item.glowColor}0.12)` : `${item.glowColor}0.07)`,
                border: `1px solid ${item.glowColor}${expanded ? '0.25' : '0.12'})`,
              }}>
              <Icon size={18} style={{ color: item.accentColor }} />
            </div>

            <div className="flex-1 min-w-0">
              {/* Badge */}
              <div className="inline-block text-[10px] font-bold tracking-[0.18em] uppercase px-2 py-0.5 mb-2"
                style={{ color: item.accentColor, background: `${item.glowColor}0.08)`, border: `1px solid ${item.glowColor}0.15)` }}>
                {item.basis}
              </div>
              <h3 className="font-sans font-bold text-base mb-1 leading-snug"
                style={{ color: 'var(--text-primary)', letterSpacing: '-0.005em' }}>
                {item.title}
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                {item.summary}
              </p>
            </div>

            {/* Toggle */}
            <motion.div className="flex-shrink-0 mt-0.5"
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}>
              <ChevronDown size={15} style={{ color: `${item.glowColor}0.6)` }} />
            </motion.div>
          </div>
        </div>

        {/* Expanded content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-5 pt-0"
                style={{ borderTop: `1px solid ${item.glowColor}0.1)` }}>
                <ul className="space-y-2.5 mt-4">
                  {item.details.map((detail, i) => (
                    <motion.li key={i}
                      className="flex items-start gap-2.5 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.07 }}>
                      <div className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: item.accentColor, boxShadow: `0 0 6px ${item.glowColor}0.5)` }} />
                      {detail}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

export default function TrachNhiemSection() {
  const { ref, isVisible } = useScrollReveal(0.05);

  return (
    <section id="trach-nhiem" className="py-24 md:py-32 relative overflow-hidden" ref={ref}
      style={{ background: 'var(--bg-primary)' }}>

      <div className="absolute inset-0 tech-grid opacity-25" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] opacity-[0.04] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(59,130,246,0.8), transparent 70%)', filter: 'blur(80px)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Quyền & Nghĩa Vụ"
          title="Trách Nhiệm Của"
          titleHighlight="Công Dân"
          subtitle="Căn cứ Điều 6 Luật Phòng, chống tham nhũng và Điều 24 Nghị định số 47/2007/NĐ-CP, mỗi công dân có 6 trách nhiệm cụ thể sau:"
          isVisible={isVisible}
        />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {responsibilities.map((item, index) => (
            <ResponsibilityCard key={item.id} item={item} index={index} isVisible={isVisible} />
          ))}
        </div>

        {/* Note */}
        <motion.div className="mt-10 p-5 text-center max-w-3xl mx-auto"
          style={{ border: '1px solid rgba(244,196,48,0.12)', background: 'rgba(244,196,48,0.04)' }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            <span className="font-bold" style={{ color: 'var(--accent-yellow)' }}>Lưu ý:</span>{' '}
            Đây vừa là quyền, vừa là nghĩa vụ của công dân. Cố tình không hợp tác hoặc che giấu thông tin
            có thể bị truy cứu trách nhiệm hình sự. Người tố cáo trung thực sẽ được Nhà nước bảo vệ an toàn
            tính mạng, tài sản và danh dự.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
