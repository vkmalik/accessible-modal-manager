import '../styles/modal.css';
import { FocusTrap } from '../modal/FocusTrap';

type Props = {
  title: string;
  description: string;
  onClose: () => void;
};

export function InfoModal({ title, description, onClose }: Props) {
  return (
    <div className='modal-overlay' role='dialog' aria-modal='true'>
      <FocusTrap onEscape={onClose}>
        <div className='modal'>
          <h2>{title}</h2>
          <p>{description}</p>
          <div className='modal-actions'>
            <button className='primary' onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </FocusTrap>
    </div>
  );
}
