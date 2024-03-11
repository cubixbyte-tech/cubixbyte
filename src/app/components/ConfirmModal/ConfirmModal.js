import React from 'react'
import { Modal, Spinner } from 'react-bootstrap'

const ConfirmModal = ({
    modalVisible,
    hideModal,
    onClickAnyWay,
    title,
    btnText,
    modelTitle,
    loading,
    mainLoading=false
}) => {


    return (
        <Modal
        style={{opacity:mainLoading ? 0.3:1}}
            centered
            show={modalVisible}


        >
            <Modal.Header>
                <Modal.Title>{modelTitle}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {title}
            </Modal.Body>
            <Modal.Footer>
                <button onClick={hideModal} className='btn btn-danger'>Cancel</button>
               {loading ?
               <Spinner style={{marginLeft:"20px"}} animation='border' color='green' />:
               <button onClick={onClickAnyWay} className='btn btn-primary'>{btnText}</button>}
            </Modal.Footer>
        </Modal>
    )
}

export default ConfirmModal