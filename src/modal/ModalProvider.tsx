import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { ModalType, ModalPayloadMap } from './types';

type ActiveModal<T extends ModalType = ModalType> = {
  type: T;
  props: ModalPayloadMap[T];
};

type ModalContextType = {
  modal: ActiveModal | null;
  openModal: <T extends ModalType>(type: T, props: ModalPayloadMap[T]) => void;
  closeModal: () => void;
};

const ModalContext = createContext<ModalContextType | null>(null);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<ActiveModal | null>(null);

  const openModal = <T extends ModalType>(
    type: T,
    props: ModalPayloadMap[T]
  ) => {
    setModal({ type, props });
  };

  const closeModal = () => {
    setModal(null);
  };

  return (
    <ModalContext.Provider value={{ modal, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModalContext() {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error('useModal must be used within ModalProvider');
  }
  return ctx;
}
