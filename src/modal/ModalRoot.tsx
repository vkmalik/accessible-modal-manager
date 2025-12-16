import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useModalContext } from './ModalProvider';
import { ConfirmModal } from '../modals/ConfirmModal';
import { InfoModal } from '../modals/InfoModal';

export function ModalRoot() {
  const { modal, closeModal } = useModalContext();

  useEffect(() => {
    if (!modal) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [modal, closeModal]);

  if (!modal) return null;

  if (modal.type === 'confirm') {
    return createPortal(
      <ConfirmModal
        message={modal.props.message}
        onConfirm={modal.props.onConfirm}
        onClose={closeModal}
      />,
      document.body
    );
  }

  if (modal.type === 'info') {
    return createPortal(
      <InfoModal
        title={modal.props.title}
        description={modal.props.description}
        onClose={closeModal}
      />,
      document.body
    );
  }

  return null;
}
