import React from "react";
import { Modal } from "react-bootstrap";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import { baseUrl } from "../../../services/config";
import { toast } from "react-hot-toast";
import { Input, Checkbox } from "../../../_metronic/_partials/controls";
import SVG from "react-inlinesvg";
import { toAbsoluteUrl } from "../../../_metronic/_helpers";


export function HolidayTypeModel({
    saveCustomer,
    customer,
    actionsLoading,
    onHide,
    editItem,
    reload,
    id
}) {

    const [loading, setLoading] = useState(false)

    const authtoken = localStorage.getItem("userToken");

    const CustomerEditSchema = Yup.object().shape({
        name: Yup.string().required("Name is required"),
        // leaves: Yup.number().required("Leaves is required"),
    });

    const editinitialValues = {
        name: editItem.name,
        // leaves:  editItem.leaves,
    }
    const addinitialValues = {
        name: '',
        // leaves:'',
    }


    const handleSubmit = (values) => {
        setLoading(true)
        console.log('this is values', values)
        const data = {
            name: values.name,
            leaves: values.leaves,
        }
        const editUrl = `mgmt/leave-types/${editItem.id}?_method=PUT`
        const addUrl = `mgmt/leave-types`

        fetch(`${baseUrl}/${editItem ? editUrl : addUrl} `, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${authtoken}`,
            },
            body: JSON.stringify(data),
        }).then((resp) => {
            setLoading(false)
            resp.json().then((data) => {
                if (data.metadata) {
                    if (data.metadata.success) {
                        reload()
                        onHide()
                        toast.success(data.metadata.message)
                    } else if (!data.metadata.success) {
                        Object.values(data.metadata.message).map(msg => {
                            toast.error(msg)
                        })
                    }

                }

            });
        }).catch(err => {
            setLoading(false)
            console.log(err)
            toast.error('Opps something wents wronge')
            onHide()
        })
    }

    return (
        <>
            <Formik
                enableReinitialize={true}
                initialValues={editItem != '' ? editinitialValues : addinitialValues}
                validationSchema={CustomerEditSchema}
                onSubmit={(values) => {
                    handleSubmit(values);
                }}
            >
                {({ values }) => (
                    <>
                        <Form className="form form-label-right">

                            <Modal.Body className="overlay overlay-block cursor-default">
                                {actionsLoading && (
                                    <div className="overlay-layer bg-transparent">
                                        <div className="spinner spinner-lg spinner-success" />
                                    </div>
                                )}
                                <div className="form-group row">
                                    {/* First Name */}
                                    <div className="col-lg-6 col-md-6 col-sm-6">
                                        <label>Enter Name</label>
                                        <Field
                                            component={Input}
                                            placeholder="Enter Name"
                                            value={values.name}
                                            name="name"
                                        />
                                    </div>
                                    <div className="col-lg-1 col-md-1 col-sm-1 mt-3">
                                        <label>Paid

                                        </label>
                                        <Field
                                            component={Checkbox}
                                            // placeholder="Enter Leaves"
                                            value={values.leaves}
                                            name="paid"
                                        />
                                    </div>
                                    <div className="col-md-12 mt-5">
                                        <label>Please select image</label>
                                    </div>
                                    <div className="col-md-12 col-lg-12 col-sm-12">
                                        
                                        <label
                                            htmlFor='fileImage'
                                            style={{
                                                marginTop: 10,
                                                padding: 10,
                                                borderRadius: 5,
                                                marginRight:10,
                                                backgroundColor: '#E6E9EC',
                                                cursor: 'pointer'
                                            }}>
                                            <img
                                                style={{ height: 100, width: 100 }}
                                                src={toAbsoluteUrl("/media/logos/upload-icons.png")}
                                            />
                                        </label>
                                        <input
                                            style={{ display: "none" }}
                                            type="file"
                                            id={`fileImage`}
                                            // ref={fileRef}
                                            accept="image/png, image/jpeg"
                                        // onChange={(e) => handleChange(e.target.files[0])}
                                        />
                                    </div>

                                </div>
                            </Modal.Body>
                            <Modal.Footer>
                                <button
                                    type="button"
                                    onClick={onHide}
                                    className="btn btn-light btn-elevate"
                                >
                                    Cancel
                                </button>
                                <> </>
                                <button
                                    disabled={loading}
                                    type="submit"
                                    className="btn btn-primary btn-elevate"
                                >
                                    Save
                                </button>
                            </Modal.Footer>
                        </Form>

                    </>
                )}
            </Formik>
        </>
    );
}