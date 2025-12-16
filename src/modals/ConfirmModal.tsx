import '../styles/modal.css';
import { FocusTrap } from '../modal/FocusTrap';

type Props = {
  message: string;
  onConfirm: () => void;
  onClose: () => void;
};

export function ConfirmModal({ message, onConfirm, onClose }: Props) {
  return (
    <div className='modal-overlay' role='dialog' aria-modal='true'>
      <FocusTrap onEscape={onClose}>
        <div className='modal'>
          <h2>Confirm action</h2>
          <p>{message}</p>
          <div className='modal-actions'>
            <button className='secondary' onClick={onClose}>
              Cancel
            </button>
            <button
              className='primary'
              onClick={() => {
                onConfirm();
                onClose();
              }}
            >
              Confirm
            </button>
          </div>
        </div>
      </FocusTrap>
    </div>
  );
}
