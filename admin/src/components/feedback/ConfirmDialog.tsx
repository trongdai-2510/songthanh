'use client';

import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Xác nhận',
  tone = 'danger',
  onConfirm,
  onClose
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  tone?: 'danger' | 'primary' | 'warning';
  onConfirm: () => void;
  onClose: () => void;
}) {
  const confirmVariant =
    tone === 'danger' ? 'danger' : tone === 'warning' ? 'secondary' : 'primary';
  const confirmClassName =
    tone === 'warning'
      ? 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100'
      : undefined;

  return (
    <Modal open={open} title={title} onClose={onClose}>
      <p className="text-sm text-slate-600">{description}</p>
      <div className="mt-5 flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>
          Hủy
        </Button>
        <Button variant={confirmVariant} className={confirmClassName} onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
