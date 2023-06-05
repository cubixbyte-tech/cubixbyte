import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Card, CardBody, CardHeader, CardHeaderToolbar } from '../../../_metronic/_partials/controls'
import { HolidayTypeModel } from '../HolidayTypes/HolidayTypeModel'
import { Modal } from 'react-bootstrap'

const ViewHolidayGroup = () => {

    const params = useParams()

    console.log(params)

    const { id, groupname } = params


    const authtoken = localStorage.getItem("userToken");
    const [addModal, setaddModal] = useState(false);
    const [deleteModal, setdeleteModal] = useState(false);
    const [editItem, setEditItem] = useState({});
    const [editModal, seteditModal] = useState(false);
    const [loading, setloading] = useState(false)





    return (
        <>
            <Card>
                <CardHeader title={groupname}>
                    <CardHeaderToolbar>
                        <button
                            type="button"
                            className="btn btn-primary mx-2"
                            onClick={() => {
                                setaddModal(true)
                            }}
                        >
                            New Leave Type
                        </button>
                    </CardHeaderToolbar>
                </CardHeader>
                <CardBody>

                </CardBody>
            </Card>

            <Modal
                show={addModal}
            >
                <Modal.Header><h4>
                    {editModal ? 'Edit Holiday Type' : 'Holiday Type'}
                </h4></Modal.Header>
                <HolidayTypeModel
                    editItem={editModal ? editItem : ""}
                    // reload={getHoliDaysTypes}
                    id={params.id}
                    isEdit={editModal ? true : false}
                    saveCustomer={values => console.log(values)}
                    onHide={() => setaddModal(false)}
                />
            </Modal>

        </>
    )
}

export default ViewHolidayGroup