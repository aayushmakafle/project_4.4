import '../styles.css';
function ADDPopUpModal({ isModalOpen, setModalOpen, name,course,college,batch,section }) {
    if (!isModalOpen) return null;

    return (
        <div className='modal-overlay'>
            <div className='modal-box'>
                <button className='modal-close' onClick={() => setModalOpen(false)}>x</button>
                <h2 className='add-title'>{name}</h2>
                <div className='add-content'>
                    <p>Course:{course}</p>
                    <p>College:{college}</p>
                    <p>Batch:{batch}</p>
                    <p>Section:{section}</p>
                </div>
            </div>
        </div>
    );
}
export default ADDPopUpModal;