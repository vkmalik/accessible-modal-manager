import { ModalProvider } from './modal/ModalProvider';
import { ModalRoot } from './modal/ModalRoot';
import { useModal } from './modal/useModal';

function Demo() {
  const { openModal } = useModal();

  return (
    <>
      <button
        onClick={() =>
          openModal('confirm', {
            message: 'Are you sure?',
            onConfirm: () => alert('Confirmed'),
          })
        }
      >
        Open Confirm Modal
      </button>

      <button
        onClick={() =>
          openModal('info', {
            title: 'Info',
            description: 'This is an accessible modal system',
          })
        }
      >
        Open Info Modal
      </button>
    </>
  );
}

export default function App() {
  return (
    <ModalProvider>
      <Demo />
      <ModalRoot />
    </ModalProvider>
  );
}
