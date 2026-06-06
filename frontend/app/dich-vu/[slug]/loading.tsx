import { Container } from '@/components/ui/Container';

function SkeletonBlock({ className = '' }: { className?: string }) {
  return <div className={['animate-pulse rounded-sm bg-borderBlue/60', className].join(' ')} />;
}

export default function ServiceDetailLoading() {
  return (
    <div className="overflow-hidden bg-[oklch(0.995_0.004_248)]">
      <section className="border-b border-borderBlue bg-[oklch(0.972_0.011_246)]">
        <Container className="px-6 py-6 lg:px-8" size="wide">
          <SkeletonBlock className="h-5 w-72" />
        </Container>
      </section>
      <section>
        <Container className="grid gap-10 px-6 py-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(360px,0.92fr)] lg:items-center lg:px-8 lg:py-20" size="wide">
          <div>
            <SkeletonBlock className="h-14 w-14" />
            <SkeletonBlock className="mt-8 h-4 w-44" />
            <SkeletonBlock className="mt-5 h-14 max-w-xl" />
            <SkeletonBlock className="mt-4 h-14 max-w-lg" />
            <div className="mt-8 flex gap-3">
              <SkeletonBlock className="h-12 w-44" />
              <SkeletonBlock className="h-12 w-36" />
            </div>
          </div>
          <SkeletonBlock className="aspect-[4/3] w-full" />
        </Container>
      </section>
      <section className="bg-[oklch(0.972_0.011_246)]">
        <Container className="grid gap-6 px-6 py-14 lg:grid-cols-2 lg:px-8" size="wide">
          <SkeletonBlock className="h-36 w-full" />
          <SkeletonBlock className="h-36 w-full" />
        </Container>
      </section>
    </div>
  );
}
