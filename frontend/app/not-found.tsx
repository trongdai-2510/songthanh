import Link from 'next/link';

import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { EmptyMedia } from '@/components/ui/EmptyMedia';

const quickLinks = [
  {
    title: 'Tất cả sản phẩm',
    description: 'Quay lại danh mục sản phẩm của Song Thanh.',
    href: '/san-pham'
  },
  {
    title: 'Thiết bị đóng cắt',
    description: 'Tìm nhóm sản phẩm theo danh mục.',
    href: '/san-pham'
  },
  {
    title: 'Liên hệ hỗ trợ',
    description: 'Gửi yêu cầu tư vấn trực tiếp.',
    href: '/lien-he'
  }
];

export default function NotFound() {
  return (
    <div className="bg-white">
      <section className="py-20">
        <Container className="grid min-h-[720px] items-center gap-12 lg:grid-cols-[minmax(0,608px)_minmax(0,608px)]" size="narrow">
          <div className="space-y-7">
            <p className="type-eyebrow text-primary">
              Không tìm thấy trang
            </p>
            <div className="space-y-5">
              <p className="type-display-number text-primary">404</p>
              <h1 className="type-page-title text-secondary">
                Rất tiếc, trang bạn đang tìm kiếm không tồn tại.
              </h1>
              <p className="type-body-lg max-w-xl text-body">
                Có vẻ như liên kết đã hết hạn hoặc có lỗi trong quá trình nhập địa chỉ. Hãy thử quay lại trang chủ hoặc xem danh mục sản phẩm.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link className="type-button-lg inline-flex h-14 items-center rounded-xs bg-primary px-7 text-white shadow-action" href="/">
                Quay lại Trang chủ
              </Link>
              <Link className="type-button-lg inline-flex h-14 items-center rounded-xs bg-accent px-7 text-primary" href="/lien-he">
                Liên hệ hỗ trợ
              </Link>
            </div>
            <div className="type-caption font-bold uppercase text-body">
              <p>Liên kết chưa sẵn sàng hoặc đã thay đổi</p>
            </div>
          </div>

          <EmptyMedia
            caption="Khu vực minh họa trạng thái không tìm thấy trang."
            className="min-h-[542px]"
            label="Minh họa 404 đang cập nhật"
            variant="dark"
          />
        </Container>
      </section>

      <section className="bg-subtle py-14">
        <Container className="space-y-5 text-center" size="narrow">
          <p className="type-eyebrow text-body">
            Tìm kiếm sản phẩm hoặc dịch vụ
          </p>
          <form action="/san-pham" className="mx-auto flex max-w-[620px] overflow-hidden rounded-xs border border-borderBlue bg-white shadow-card">
            <input
              className="type-body-sm h-14 min-w-0 flex-1 px-5 outline-none"
              name="q"
              placeholder="Nhập từ khóa thiết bị, mã sản phẩm hoặc giải pháp..."
              type="search"
            />
            <button className="type-button h-14 bg-primary px-6 text-white" type="submit">
              Tìm
            </button>
          </form>
        </Container>
      </section>

      <section className="bg-panel py-16">
        <Container className="space-y-8" size="narrow">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3">
              <p className="type-eyebrow text-primary">Điều hướng nhanh</p>
              <h2 className="type-section-title text-secondary">Khám phá danh mục nổi bật</h2>
            </div>
            <Link className="type-button text-primary" href="/san-pham">
              Tất cả sản phẩm
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {quickLinks.map((item) => (
              <Link href={item.href} key={item.title}>
                <Card className="min-h-[132px] p-7">
                  <h3 className="type-card-title text-secondary">{item.title}</h3>
                  <p className="type-body-sm mt-3 text-body">{item.description}</p>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
