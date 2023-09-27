import React from 'react'
import { Modal } from 'react-bootstrap'

const ConfirmModal = ({
    modalVisible,
    hideModal,
    onClickAnyWay,
    title,
    btnText,
    modelTitle
}) => {


    return (
        <Modal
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
                <button onClick={onClickAnyWay} className='btn btn-primary'>{btnText}</button>
            </Modal.Footer>
        </Modal>
    )
}

export default ConfirmModal