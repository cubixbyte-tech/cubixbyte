import React from 'react'
import { Modal } from 'react-bootstrap';
import { ModalProgressBar } from '../../../_metronic/_partials/controls';

const DeleteRole = ({
    show,
    onHide,
    isLoading,
    deleteCustomer
}) => {
    return (
        <Modal
            show={show}
            onHide={onHide}
            aria-labelledby="example-modal-sizes-title-lg"
        >
            {/*begin::Loading*/}
            {isLoading && <ModalProgressBar />}
            {/*end::Loading*/}
            <Modal.Header closeButton>
                <Modal.Title id="example-modal-sizes-title-lg">
                    User Delete
                </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {!isLoading && (
                    <span>Are you sure to permanently delete this User?</span>
                )}
                {isLoading && <span>Role is deleting...</span>}
            </Modal.Body>
            <Modal.Footer>
                <div>
                    <button
                        type="button"
                        onClick={onHide}
                        className="btn btn-light btn-elevate"
                    >
                        Cancel
                    </button>
                    <> </>
                    <button
                        type="button"
                        onClick={deleteCustomer}
                        className="btn btn-primary btn-elevate"
                    >
                        Delete
                    </button>
                </div>
            </Modal.Footer>
        </Modal>

    )
}

export default DeleteRole