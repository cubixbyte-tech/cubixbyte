import React from 'react'
import { Modal } from 'react-bootstrap'

const ConfirmModal = ({
    modalVisible,
    hideModal,
    onClickAnyWay
}) => {


    return (
        <Modal
            show={modalVisible}

        >
            <Modal.Header>
            </Modal.Header>
            <Modal.Body>
                This User is on Leave Today Do you want to create shift anyway?
            </Modal.Body>
            <Modal.Footer>
                <button onClick={hideModal} className='btn btn-danger'>Cancel</button>
                <button onClick={onClickAnyWay} className='btn btn-primary'>Create Anyway</button>
            </Modal.Footer>
        </Modal>
    )
}

export default ConfirmModal