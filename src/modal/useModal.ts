import { useModalContext } from './ModalProvider';

export function useModal() {
  const { openModal, closeModal } = useModalContext();
  return { openModal, closeModal };
}
