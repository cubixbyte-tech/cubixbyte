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
  TextArea,
} from "../../../_metronic/_partials/controls";
import { baseUrl } from "../../../services/config";
import { useState, useEffect } from "react";
import {
  MuiPickersUtilsProvider,
  KeyboardTimePicker,
  KeyboardDatePicker,
} from "@material-ui/pickers";
import { useSelector } from "react-redux";
import { useField, useFormikContext } from "formik";
import Select from "react-select";
import { Switch } from "antd";
import { PremissionChecker } from "../../../services/PremissionChecker";


//regx 

const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;





const colourStyles = {
  control: (styles) => ({ ...styles, backgroundColor: "white" }),
  option: (styles, { data, isDisabled, isFocused, isSelected }) => {
    return {
      ...styles,
      backgroundColor: isSelected ? "#187DE4d" : "white",
      color: "#000000",
      cursor: isDisabled ? "not-allowed" : "default",
    };
  },
};


const colourStylesInvalid = {
  control: (styles) => ({
    ...styles,
    backgroundColor: "white",
    borderColor: "red",
  }),
  option: (styles, { data, isDisabled, isFocused, isSelected }) => {
    return {
      ...styles,
      backgroundColor: isSelected ? "#187DE4d" : "white",
      color: "#000000",
      cursor: isDisabled ? "not-allowed" : "default",
    };
  },
};


export default function AddUser({
  saveCustomer,
  customer,
  actionsLoading,
  onHide,
  onChangeRole,
  editItem,
  setStatus,
  status,
  isEdit,
  pattrenOpner
}) {
  console.log(editItem);

  const addinitialValues = {
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    contact: "",
    address: "",
    employment_start_date: "",
    emergency_contact: "",
    role_name: "",
    emergency_contact_name: "",
    date_of_birth: "",
    town: "",
    postal_code: "",
    country: "",
    driving_licence_number: "",
    enquiring_companies: "",
    request_purpose: "",
    fair_processing_declaration: "",
    dvla_consent_start_date: "",
    dvla_consent_end_date: "",
    password: ''

    // status: status ? 1 : 0
  };
  const editinitialValues = {
    username: editItem.username,
    first_name: editItem.first_name,
    last_name: editItem.last_name,
    email: editItem.email,
    contact: editItem.contact,
    address: editItem.address,
    employment_start_date: editItem.employment_start_date,
    date_of_birth: editItem?.dob,
    emergency_contact: editItem.emergency_contact,
    emergency_contact_name: editItem.emergency_contact_name,
    role_name: editItem ? editItem?.role[0]?.id : "",
    town: editItem.town,
    postal_code: editItem.postal_code,
    country: editItem.country,
    driving_licence_number: editItem.driving_licence_number,
    enquiring_companies: editItem.enquiring_companies,
    request_purpose: editItem.request_purpose,
    fair_processing_declaration: editItem.fair_processing_declaration,
    dvla_consent_start_date: editItem.dvla_consent_start_date,
    dvla_consent_end_date: editItem.dvla_consent_end_date,
    // status: status ? 1 : 0
  };

  const authtoken = localStorage.getItem("userToken");
  const user = useSelector((state) => state.user.user);

  const [roles, setRoles] = useState([]);
// Validation schema
const CustomerEditSchema = Yup.object().shape({
  username: Yup.string().required("User Name is required"),
  first_name: Yup.string().required("First Name is required").matches(/^[a-zA-Z]+$/, 'Only Alphabet Allow'),
  last_name: Yup.string().required("Last Name is required").matches(/^[a-zA-Z]+$/, 'Only Alphabet Allow'),
  email: Yup.string()
    .matches(emailRegex, 'Must be correct Email')
    .email("Email Address must be correct")
    .required("Email is required"),
  contact: Yup.string()
    .required("Contact number is required")
  ,
  address: Yup.string().required("Address is required"),
  employment_start_date: Yup.date().required("Start date is required"),
  date_of_birth: Yup.date().required("Date of birth is required"),
  emergency_contact: Yup.string().required(
    "Emergency Contact number is required"
  ),
  password:editItem?Yup.string().notRequired('Password is required').nullable(): Yup.string().required('Password is required'),
  role_name: Yup.string().required("Role is required"),
  emergency_contact_name: Yup.string().required("Emergency Contact Name is required"),

});
  useEffect(() => {
    getRoles();
  }, []);

  const getRoles = () => {
    fetch(`${baseUrl}/mgmt/roles`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${authtoken}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        let arr = [];

        data.payload.forEach((element) => {
          arr.push({
            id: element.id,
            label: element.name,
            value: element.id,
          });
        });
        setRoles(arr);
      })
      .catch((err) => {
        console.log(err);
      });
  };



  function generateUsername(name) {
    // Remove any spaces and convert name to lowercase
    const username = name.replace(/\s+/g, '').toLowerCase();

    // Generate random number between 100 and 999 (for 3 digits)
    // or between 10 and 99 (for 2 digits)
    const randomNumber = Math.floor(Math.random() * (900) + 100);

    // Combine username and random number to form final username
    const finalUsername = username + randomNumber.toString();

    return finalUsername;
  }





  // let title =['title','title','title'] 
  // let title =['des','title','title'] 





  function generateRandomPassword() {
    const length = 8; // Length of the password (excluding "shl")
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-_=+[{]}\\|;:\'",<.>/?'; // Available characters
    let password = 'shl'; // Start with "shl"

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      password += chars[randomIndex];
    }

    return password;
  }



  return (
    <>
      <Formik
        enableReinitialize={true}
        initialValues={editItem != "" ? editinitialValues : addinitialValues}
        validationSchema={CustomerEditSchema}
        onSubmit={(values) => {
          // console.log(values)
          saveCustomer(values);
        }}
      >
        {({
          handleSubmit,
          isSubmitting,
          setFieldValue,
          handleBlur,
          values,
          errors,
          touched,
          setFieldError,
          setFieldTouched,
          setValues
        }) => (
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
                    <label>First Name</label>
                    <Field
                      value={values.first_name}
                      name="first_name"
                      component={Input}
                      // onChange={(e) => {
                      //   setValues('first_name', e.target.value)
                      //   console.log(e.target.value)
                      // }
                      // }
                      placeholder="Enter First Name"
                      maxLength={120}
                    />
                  </div>
                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <label>Last Name</label>
                    <Field
                      value={values.last_name}
                      name="last_name"
                      component={Input}
                      onChange={(e) => {
                        setFieldValue("last_name", e.target.value)
                        setFieldValue("username", generateUsername(`${values.first_name} ${e.target.value}`))
                        setFieldValue("password", `shl-${values.first_name.toLowerCase()}${e.target.value.toLowerCase()}`)
                      }}
                      placeholder="Enter Last Name"
                      maxLength={120}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  {/* First Name */}

                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <label> User Name</label>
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
                    <label> Email Address</label>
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
                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <label>Town</label>
                    <Field
                      value={values.town}
                      name="town"
                      component={Input}
                      placeholder="Enter Town"
                    />
                  </div>
                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <label>Postal Code</label>
                    <Field
                      value={values.postal_code}
                      name="postal_code"
                      component={Input}
                      placeholder="Enter Postel Code"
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
                      type="text"
                      placeholder="Enter Contact number"
                    // maxLength={120}
                    />
                  </div>
                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <label>Emergency contact number</label>
                    <Field
                      value={values.emergency_contact}
                      name="emergency_contact"
                      component={Input}
                      type="text"
                      placeholder="Enter Emergency Contact number"
                    // maxLength={120}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  <div className="col-lg-12 col-md-12 col-sm-12">
                    <label> Home Address</label>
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
                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <label> Emergency Contact Name</label>
                    <Field
                      value={values.emergency_contact_name}
                      name="emergency_contact_name"
                      component={Input}
                      placeholder="Enter Emergency Contact Name"
                    />
                  </div>
                  {
                    !isEdit &&
                    <div className="col-lg-6 col-md-6 col-sm-6">
                      <label>Password</label>
                      <Field
                        value={values.password}
                        readOnly
                        name="password"
                        component={Input}
                        // onChange={(e) => {
                        //   setFieldValue("password", `shl-${values.username}`)
                        // }}
                        placeholder="Enter Password"
                      />
                    </div>

                  }
                </div>
                {/* <div className="form-group row">

                </div> */}
                <div className="form-group row">
                  {/* First Name */}

                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <label>Employment Start Date</label>
                  <div>
                  <DatePickerField
                      placeholderText="Select Start Date"
                      name="employment_start_date"
                      label="Date of Birth"
                    />
                  </div>
                  </div>
                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <label>Role</label>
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
                      defaultValue={
                        editItem
                          ? {
                            label: editItem.role[0]?.name,
                            value: editItem.role[0]?.id,
                          }
                          : null
                      }
                      name="role_name"
                      options={roles}
                      className="react-select-container"
                      classNamePrefix="react-select"
                      styles={
                        errors.role_name && touched.role_name
                          ? colourStylesInvalid
                          : colourStyles
                      }
                      onChange={(option) =>
                        setFieldValue("role_name", option.value)
                      } // <=== How to get setFieldValue?
                      onBlur={handleBlur}
                      values={values.role_name}
                    />
                    {errors.role_name && touched.role_name && (
                      <span style={{ color: "red", marginTop: ".5rem" }}>
                        {errors.role_name}
                      </span>
                    )}
                    {/* {errors.role_name && (
                      <div className="text-danger feedback">
                        {errors.role_name}
                      </div>
                    ) } */}
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <label>Date of Birth</label>
                    <div>
                      <DatePickerField
                      placeholderText="Select Date Of Birth"

                        name="date_of_birth"
                        label="Date of Birth"
                      />
                    </div>
                  </div>
                  
              
                    {/* <div className="col-lg-3 col-md-3 col-sm-3">
                      <label>Dvla Check</label>
                      <div className="mt-2">
                        <Switch defaultChecked={editItem?.ttc_check} onChange={(e) => setStatus(e)} />


                      </div>
                    </div> */}
                      {PremissionChecker(user, "work_pattern.list") ? (
                    <div className="col-lg-3 col-md-3 col-sm-3 mt-7">
                      <button type="button" className="btn btn-primary" onClick={pattrenOpner}>Add Work Pattern</button>
                    </div>
                        ) : null}

                

                </div>
                {/* {
                  status ?
                    <>
                      <div>

                        <div className="form-group row">
                          <div className="col-lg-6 col-md-6 col-sm-6">
                            <label>Country</label>
                            <Field
                              value={values.country}
                              name="country"
                              component={Input}
                              placeholder="Enter Country"
                            />
                          </div>
                          <div className="col-lg-6 col-md-6 col-sm-6">
                            <label>Driving Licence Number</label>
                            <Field
                              value={values.driving_licence_number}
                              name="driving_licence_number"
                              component={Input}
                              placeholder="Enter Driving Licence number"
                            />
                          </div>
                        </div>
                        <div className="form-group row">
                          <div className="col-lg-6 col-md-6 col-sm-6">
                            <label>Enquiring Companies</label>
                            <Field
                              value={values.enquiring_companies}
                              name="enquiring_companies"
                              component={Input}
                              placeholder="Enter enquiring companies"
                            />
                          </div>
                          <div className="col-lg-6 col-md-6 col-sm-6">
                            <label>Request Purpose</label>
                            <Field
                              value={values.request_purpose}
                              name="request_purpose"
                              component={Input}
                              placeholder="Enter request purpose"
                            />
                          </div>

                        </div>

                        <div className="form-group row">
                          <div className="col-lg-12 col-md-12 col-sm-12">
                            <label>Fair Processing Declaration</label>
                            <Field
                              value={values.fair_processing_declaration}
                              name="fair_processing_declaration"
                              component={Input}
                              placeholder="Enter fair processing declaration"
                            />
                          </div>
                        </div>
                        <div className="form-group row">
                          <div className="col-lg-6 col-md-6 col-sm-6">
                            <label>DVLA Consent Start Date</label>

                            <input
                              type="datetime-local"
                              className="form-control"
                              value={values.dvla_consent_start_date}
                              onChange={(e) => setFieldValue('dvla_consent_start_date', e.target.value)}
                            />
                            <Field
                              value={values.dvla_consent_start_date}
                              name="dvla_consent_start_date"
                              component={Input}
                              type="date"
                              // placeholder="Enter fair processing declaration"
                            />
                            <DatePickerField
                              name="dvla_consent_start_date"
                              label="Dvla Consent Start Date"
                            />
                          </div>
                          <div className="col-lg-6 col-md-6 col-sm-6">
                            <label>DVLA Consent End Date</label>
                            <input
                              type="datetime-local"
                              className="form-control"
                              value={values.dvla_consent_end_date}
                              onChange={(e) => setFieldValue('dvla_consent_end_date', e.target.value)}
                            />
                            <DatePickerField
                              name="dvla_consent_end_date"
                              label="DVLA consent end date"
                            />
                          </div>
                        </div>
                      </div>

                    </>
                    : null
                } */}
              </Form>
            </Modal.Body>
            <Modal.Footer>
              {actionsLoading ? (
                <Spinner animation="border" />
              ) : (
                <>
                  <button
                    type="button"
                    onClick={onHide}
                    className="btn btn-danger"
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
              )}
            </Modal.Footer>
          </>
        )}
      </Formik>
    </>
  );
}
