import { useNavigate } from 'react-router-dom'; 

import classes from './Modal.module.css';

function Modal({ children }) {
  const navigate = useNavigate();

  function closeHandler() {
    // Changing '..' to '/' explicitly navigates to the root route
    navigate('/'); 
  }

  return (
    <>
      <div className={classes.backdrop} onClick={closeHandler}/>
      <dialog open className={classes.Modal}>
        {children}
      </dialog>
    </>
  );
}

export default Modal;

