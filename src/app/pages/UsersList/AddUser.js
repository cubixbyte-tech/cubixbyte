// Form is based on Formik
// Data validation is based on Yup
// Please, be familiar with article first:
// https://hackernoon.com/react-form-validation-with-formik-and-yup-8b76bda62e10
import React from "react";
import { Modal, Spinner } from "react-bootstrap";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import {
    Input,
    Select,
    DatePickerField,
    TextArea
} from "../../../_metronic/_partials/controls";
import { baseUrl } from "../../../services/config";
import { useState, useEffect } from "react";

// Validation schema
const CustomerEditSchema = Yup.object().shape({

    username: Yup.string()
        .required("Username is required"),
    first_name: Yup.string()
        .required("First Name is required"),
    last_name: Yup.string()
        .required("Last Name is required"),
    email: Yup.string()
        .email('Email must be correct')
        .required("Email is required"),
    contact: Yup.string()
        .required("Contact is required"),
    address: Yup.string()
        .required('Address in required'),
    employment_start_date: Yup.string()
        .required('Start date in required'),
    emergency_contact: Yup.string()
        .required('Emergency Contact number in required'),


});

export default function AddUser({
    saveCustomer,
    customer,
    actionsLoading,
    onHide,
    onChangeRole
}) {

    const authtoken = localStorage.getItem("userToken");

    const [roles, setRoles] = useState([])

    useEffect(() => {
        getRoles()
    }, [])



    const getRoles = () => {
        fetch(`${baseUrl}/admin/roles`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${authtoken}`,
            }
        }).then(res => res.json())
            .then((data) => {
                setRoles(data.payload)
            }).catch(err => {
                console.log(err)
            })
    }




    return (
        <>
            <Formik
                enableReinitialize={true}
                initialValues={customer}
                validationSchema={CustomerEditSchema}
                onSubmit={(values) => {
                    saveCustomer(values);
                }}
            >
                {({ handleSubmit, isSubmitting }) => (
                    <>
                        <Modal.Body className="overlay overlay-block cursor-default">
                            {actionsLoading && (
                                <div className="overlay-layer bg-transparent">
                                    <div className="spinner spinner-lg spinner-success" />
                                </div>
                            )}
                            <Form onSubmit={handleSubmit} className="form form-label-right">
                                <div className="form-group row">
                                    {/* First Name */}

                                    <div className="col-lg-6 col-md-6 col-sm-6">
                                        <label>Enter First Name</label>
                                        <Field
                                            name="first_name"
                                            component={Input}
                                            placeholder="Enter First Name"
                                            maxLength={120}

                                        />

                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-6">
                                        <label>Enter Last Name</label>
                                        <Field
                                            name="last_name"
                                            component={Input}
                                            placeholder="Enter Last Name"
                                            maxLength={120}

                                        />

                                    </div>
                                </div>
                                <div className="form-group row">
                                    {/* First Name */}

                                    <div className="col-lg-6 col-md-6 col-sm-6">
                                        <label>Enter User Name</label>
                                        <Field
                                            name="username"
                                            component={Input}
                                            placeholder="Enter User Name"
                                            maxLength={120}
                                            type={"text"}

                                        />

                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-6">
                                        <label>Enter Email Address</label>
                                        <Field
                                            name="email"
                                            component={Input}
                                            placeholder="Enter Email Address"
                                            maxLength={120}

                                        />

                                    </div>
                                </div>
                                <div className="form-group row">
                                    {/* First Name */}

                                    <div className="col-lg-6 col-md-6 col-sm-6">
                                        <label>Enter Contact</label>
                                        <Field
                                            name="contact"
                                            component={Input}
                                            type="number"
                                            placeholder="Enter Contact"
                                        // maxLength={120}

                                        />

                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-6">
                                        <label>Enter Emergency Contact</label>
                                        <Field
                                            name="emergency_contact"
                                            component={Input}
                                            type="number"
                                            placeholder="Enter Emergency Contact"
                                        // maxLength={120}

                                        />

                                    </div>
                                </div>
                                <div className="form-group row">
                                    <div className="col-lg-12 col-md-12 col-sm-12">
                                        <label>Enter Home Address</label>
                                        <Field

                                            name="address"
                                            component={TextArea}
                                            placeholder="Enter Home Address"
                                        // maxLength={120}

                                        />

                                    </div>

                                </div>
                                <div className="form-group row">
                                    {/* First Name */}

                                    <div className="col-lg-6 col-md-6 col-sm-6">
                                        <label>Select Employment Start Date</label>
                                        <DatePickerField
                                            name="employment_start_date"
                                            label="Date of Birth"
                                        />


                                        {/* <Field

                                            name="employment_start_date"
                                            component={DatePickerField}
                                            placeholder="Select Employment Start Date"
                                        /> */}

                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-6">
                                        <select
                                            onChange={(e) => onChangeRole(e.target.value)}
                                            className="form-control"
                                            as="select"
                                            name={'role_name'}>
                                            <option value={''}>{'Select Role'}</option>

                                            {roles.map((rol) => (
                                                <option value={rol.name}>{rol.name}</option>
                                            ))}
                                        </select>
                                        {/* <Select name="role_name" label="Role">
                                            {
                                                roles.map(rol => (
                                                    <option value={rol.name}>{rol.name}</option>
                                                ))
                                            }
                                
                                        </Select> */}

                                    </div>
                                </div>
                            </Form>
                        </Modal.Body>
                        <Modal.Footer>
                            {
                                actionsLoading ?
                                    <Spinner animation="border" />
                                    :
                                    <>
                                        <button
                                            type="button"
                                            onClick={onHide}
                                            className="btn btn-light btn-elevate"
                                        >
                                            Cancel
                                        </button>
                                        <> </>
                                        <button
                                            type="submit"
                                            onClick={() => handleSubmit()}
                                            className="btn btn-primary btn-elevate"
                                        >
                                            Save
                                        </button>


                                    </>
                            }
                        </Modal.Footer>
                    </>
                )}
            </Formik>
        </>
    );
}
