import Link from 'next/link';

import { Container } from '@/components/ui/Container';

export default function ServiceDetailNotFound() {
  return (
    <section className="bg-[oklch(0.995_0.004_248)] py-16">
      <Container className="max-w-3xl px-6 lg:px-8" size="narrow">
        <p className="type-eyebrow text-primary">Không tìm thấy dịch vụ</p>
        <h1 className="mt-3 font-display text-[34px] font-extrabold leading-[1.18] text-secondary">
          Dịch vụ này chưa sẵn sàng trên website.
        </h1>
        <p className="mt-4 text-[16px] leading-[1.65] text-body">
          Quý khách có thể quay lại danh sách dịch vụ hoặc gửi yêu cầu trực tiếp để Song Thanh hỗ trợ đúng nhu cầu.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            className="type-button-lg inline-flex min-h-12 items-center justify-center rounded-xs bg-primary px-6 text-[oklch(0.99_0.006_248)] shadow-action transition-colors duration-200 ease-out hover:bg-primaryStrong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            href="/dich-vu"
          >
            Về trang dịch vụ
          </Link>
          <Link
            className="type-button-lg inline-flex min-h-12 items-center justify-center rounded-xs border border-primary/25 bg-[oklch(0.99_0.006_248)] px-6 text-primaryStrong transition-colors duration-200 ease-out hover:border-primary hover:bg-primarySoft/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            href="/lien-he"
          >
            Liên hệ Song Thanh
          </Link>
        </div>
      </Container>
    </section>
  );
}
