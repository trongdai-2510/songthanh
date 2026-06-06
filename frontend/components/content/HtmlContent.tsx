type HtmlContentProps = {
  html: string;
  className?: string;
};

export function HtmlContent({ html, className }: HtmlContentProps) {
  return (
    <div
      className={[
        'text-body [&_h2]:type-card-title-lg [&_h2]:mt-8 [&_h2]:text-secondary [&_h3]:type-card-title [&_h3]:mt-6 [&_h3]:text-secondary [&_ol]:mt-4 [&_ol]:space-y-2 [&_ol]:pl-5 [&_p]:type-body [&_p]:text-body [&_p+*]:mt-4 [&_strong]:font-semibold [&_ul]:mt-4 [&_ul]:space-y-2 [&_ul]:pl-5',
        className ?? ''
      ].join(' ')}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
