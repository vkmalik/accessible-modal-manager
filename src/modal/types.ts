export type ModalType = 'confirm' | 'info';

export type ModalPayloadMap = {
  confirm: {
    message: string;
    onConfirm: () => void;
  };
  info: {
    title: string;
    description: string;
  };
};
