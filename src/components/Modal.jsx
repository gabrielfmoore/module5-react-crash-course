import './Modal.css'

function Modal({question, onCancelDelete, onConfirmDelete}) {

  return (
    <>
      <div className="modal">
        <p className="modal__title">{question}</p>
        <div className="modal__buttons">
          <button className="btn btn__cancel" onClick={onCancelDelete}>Cancel</button>
          <button className="btn" onClick={onConfirmDelete}>Confirm</button>
        </div>
      </div>
      <div className="backdrop" />
    </>
  );
}

export default Modal;
