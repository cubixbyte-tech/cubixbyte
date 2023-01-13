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
    DatePickerField,
    TextArea
} from "../../../_metronic/_partials/controls";
import { baseUrl } from "../../../services/config";
import { useState, useEffect } from "react";
import {
    MuiPickersUtilsProvider,
    KeyboardTimePicker,
    KeyboardDatePicker,
} from '@material-ui/pickers';
import { useField, useFormikContext } from "formik";
import Select from 'react-select';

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
    employment_start_date: Yup.date()
        .required('Start date in required'),
    emergency_contact: Yup.string()
        .required('Emergency Contact number in required'),
    role_name: Yup.string()
        .required('Role in required'),
});




const colourStyles = {
    control: styles => ({ ...styles, backgroundColor: 'white', }),
    option: (styles, { data, isDisabled, isFocused, isSelected }) => {
        return {
            ...styles,
            backgroundColor: isSelected ? '#187DE4d' : 'white',
            color: '#000000',
            cursor: isDisabled ? 'not-allowed' : 'default',
        };
    },

};
const colourStylesInvalid = {
    control: styles => ({ ...styles, backgroundColor: 'white', borderColor: 'red', }),
    option: (styles, { data, isDisabled, isFocused, isSelected }) => {
        return {
            ...styles,

            backgroundColor: isSelected ? '#187DE4d' : 'white',
            color: '#000000',
            cursor: isDisabled ? 'not-allowed' : 'default',
        };
    },

};


export default function AddUser({
    saveCustomer,
    customer,
    actionsLoading,
    onHide,
    onChangeRole,
    editItem
}) {
    console.log(editItem)
 
    const addinitialValues = {
        username:'',
        first_name:'',
        last_name:'',
        email:'',
        contact:'',
        address:'',
        employment_start_date:'',
        emergency_contact:'',
        role_name:'',

    }
    const editinitialValues = {
        username:editItem.username,
        first_name:editItem.first_name,
        last_name:editItem.last_name,
        email:editItem.email,
        contact:editItem.contact,
        address:editItem.address,
        employment_start_date:editItem.employment_start_date,
        emergency_contact:editItem.emergency_contact,
        role_name:'',

    }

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

                let arr = []

                data.payload.forEach(element => {
                    arr.push({
                        id: element.id,
                        label: element.name,
                        value: element.name
                    })
                });
                setRoles(arr)
            }).catch(err => {
                console.log(err)
            })
    }

    return (
        <>
            <Formik
                enableReinitialize={true}
                initialValues={editItem !='' ?editinitialValues:addinitialValues}
                validationSchema={CustomerEditSchema}
                onSubmit={(values) => {
                    // console.log(values)
                    saveCustomer(values);
                }}
            >
                {({ handleSubmit, isSubmitting, setFieldValue, handleBlur, values, errors, touched }) => (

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
                                           value={values.first_name}
                                            name="first_name"
                                            component={Input}
                                            placeholder="Enter First Name"
                                            maxLength={120}

                                        />

                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-6">
                                        <label>Enter Last Name</label>
                                        <Field
                                           value={values.last_name}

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
                                           value={values.username}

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
                                           value={values.email}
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
                                        <label>Contact number</label>
                                        <Field
                                           value={values.contact}
                                            name="contact"
                                            component={Input}
                                            type="number"
                                            placeholder="Contact number"
                                        // maxLength={120}

                                        />

                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-6">
                                        <label>Emergency contact number</label>
                                        <Field
                                           value={values.emergency_contact}
                                            name="emergency_contact"
                                            component={Input}
                                            type="number"
                                            placeholder="Emergency Contact number"
                                        // maxLength={120}

                                        />

                                    </div>
                                </div>
                                <div className="form-group row">
                                    <div className="col-lg-12 col-md-12 col-sm-12">
                                        <label>Enter Home Address</label>
                                        <Field
                                           value={values.address}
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

                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-6">
                                        <label>
                                            Select Role
                                        </label>
                                        {/* old select */}
                                        {/* <select
                                            onChange={(e) => onChangeRole(e.target.value)}
                                            className="form-control"
                                            as="select"
                                            name={'role_name'}
                                        >
                                            <option value={''}>{'Select Role'}</option>

                                            {roles.map((rol) => (
                                                <option key={rol.id} value={rol.name}>{rol.name}</option>
                                            ))}
                                        </select> */}

                                        <Select
                                          defaultValue={editItem?{
                                            label: editItem.role[0].name,
                                            value: editItem.role[0].id,
                                          }:null}
                                            name="role_name"
                                            options={roles}
                                            className="react-select-container"
                                            classNamePrefix="react-select"
                                            styles={errors.role_name ? colourStylesInvalid : colourStyles}
                                            onChange={option => setFieldValue("role_name", option.value)}   // <=== How to get setFieldValue?
                                            onBlur={handleBlur}
                                            values={values.role_name}
                                        />
                                        {
                                            errors.role_name ?
                                                (
                                                    <div className="text-danger feedback">
                                                        {errors.role_name}
                                                    </div>
                                                )
                                                :
                                                null
                                        }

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
