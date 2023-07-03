import React from 'react'
import { Modal } from 'react-bootstrap'
import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage, } from "formik";
import * as Yup from "yup";
import { toast } from 'react-hot-toast';
import { baseUrl } from '../../../services/config';

import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';



const UploadFileModel = ({
    visible,
    id,
    closeModel,
    isEdit,
    reload
}) => {


    const [loading, setLoading] = useState(false);
    const authtoken = localStorage.getItem("userToken");
    const [value, setValue] = useState('');
    const [selectedOption, setSelectedOption] = useState('');



    const handleOptionChange = (event) => {
        setSelectedOption(event.target.value);
    };
    const enableLoading = () => {
        setLoading(true);
    };

    const disableLoading = () => {
        setLoading(false);
    };

    const initialValues = {
        title: '',
        type: '',
        link: '',
        file: ''
    };

    const LoginSchema = Yup.object().shape({
        title: Yup.string()
            .required('Folder Name is Required'),
        type: Yup.string()
            .required('Please select Type'),
        file: Yup.mixed().when('type', {
            is: 'file',
            then: Yup.mixed().required('Please select a file'),
            otherwise: Yup.mixed()
        }),
        // link: Yup.string().when('type', {
        //     is: 'link',
        //     then: Yup.string().required('Please enter a link'),
        //     otherwise: Yup.string()
        // })
    });



    // const formik = useFormik({
    //     initialValues,
    //     validationSchema: LoginSchema,
    //     onSubmit: (values, { setStatus, setSubmitting, resetForm }) => {
    //         enableLoading();

    //         console.log(values);
    //         let formData = new FormData()


    //         formData.append('title', values.title)
    //         formData.append('type', values.type)

    //         if (values.type == 'file') {
    //             formData.append('file', values.file)
    //         }
    //         if (values.type == 'link') {
    //             formData.append('link', values.link)
    //         }


    //         let url = `${baseUrl}/mgmt/folder/${id}/files`
    //         fetch(url, {
    //             method: 'POST',
    //             headers: {
    //                 'Content-Type': 'multipart/form-data',
    //                 Authorization: `Bearer ${authtoken}`,
    //             },
    //             body: JSON.stringify(values)
    //         }).then(res => res.json())
    //             .then((data) => {
    //                 if (data.metadata.success) {
    //                     toast.success(data.metadata.message)
    //                     disableLoading()
    //                     reload()
    //                     closeModel()
    //                     resetForm()
    //                 } else if (!data.metadata.success) {
    //                     Object.values(data.metadata.message).map(msg => {
    //                         toast.error(msg)
    //                     })
    //                     disableLoading()

    //                 } else {
    //                     toast.error('unknown error!')
    //                     disableLoading()

    //                 }

    //             }).catch(err => {
    //                 disableLoading()

    //                 console.log(err)
    //             })


    //     },
    // });


    // const getInputClasses = (fieldname) => {
    //     if (formik.touched[fieldname] && formik.errors[fieldname]) {
    //         return "is-invalid";
    //     }

    //     if (formik.touched[fieldname] && !formik.errors[fieldname]) {
    //         return "is-valid";
    //     }

    //     return "";
    // };





    const handleSubmit = (values, resetForm) => {

        enableLoading();

        console.log(values);
        let formData = new FormData()

        formData.append('title', values.title)
        formData.append('type', values.type)

        if (values.type == 'file') {
            formData.append('file', values.file)
        }
        if (values.type == 'link' && selectedOption=="linkbuilder") {
            formData.append('html_tags', value)
        }
        if (values.type == 'link' && selectedOption=="link") {
            formData.append('link', values.link)
        }


        let url = `${baseUrl}/mgmt/folder/${id}/files`
        fetch(url, {
            method: 'POST',
            headers: {
                // 'Content-Type': 'multipart/form-data',
                Authorization: `Bearer ${authtoken}`,
            },
            body: formData
        }).then(res => res.json())
            .then((data) => {
                if (data.metadata.success) {
                    toast.success(data.metadata.message)
                    disableLoading()
                    reload()
                    closeModel()
                    setValue('')
                    // resetForm()
                } else if (!data.metadata.success) {
                    if (toString.call(data.metadata.message) == "[object Array]") {
                        Object.values(data.metadata.message).map(msg => {
                            toast.error(msg)
                        })
                    } else {
                        toast.error(data.metadata.message)
                    }
                    disableLoading()

                } else {
                    toast.error('unknown error!')
                    disableLoading()

                }

            }).catch(err => {
                disableLoading()
                console.log(err)
            })
    }


    return (
        <Modal
            show={visible}
            centered
            animation
            size='lg'
        //  dialogAs={'animate'}
        >
            <Modal.Header closeButton={true}>
                <Modal.Title>Upload File/Link</Modal.Title>
            </Modal.Header>
            <Formik
                initialValues={initialValues}
                validationSchema={LoginSchema}
                onSubmit={handleSubmit}
            >
                {({ setFieldValue, values }) => (
                    <Form>
                        <Modal.Body>

                            <div className="form-group">
                                <label htmlFor="title">Title:</label>
                                <Field
                                    id="title"
                                    name="title"
                                    type="text"

                                    className="form-control"
                                />
                                <ErrorMessage name="title" component="div" className="text-danger" />
                            </div>

                            <div className="form-group">
                                <label htmlFor="type">Type:</label>
                                <Field
                                    as="select"
                                    id="type"
                                    name="type"
                                    className="form-control"
                                >
                                    <option value="">Select Type</option>
                                    <option value="file">File</option>
                                    <option value="link">Link</option>
                                </Field>
                                <ErrorMessage name="type" component="div" className="text-danger" />
                            </div>


                            {values.type === 'file' && (
                                <div className="form-group">
                                    <label htmlFor="file">File:</label>
                                    <input
                                        id="file"
                                        name="file"
                                        type="file"
                                        onChange={(event) => {
                                            setFieldValue('file', event.currentTarget.files[0]);
                                        }}
                                    />
                                    <ErrorMessage name="file" component="div" className="text-danger" />
                                </div>
                            )}

                            {
                                values.type == 'link' &&
                                <div className="btn-group" data-toggle="buttons">
                                    <label onClick={()=>setSelectedOption('link')} className={`btn btn-secondary ${selectedOption === 'link' ? 'btn btn-primary' : ''}`}>
                                        {/* <input
                                            type="radio"
                                            value="link"
                                            className='mt-2'
                                            checked={selectedOption === 'link'}
                                            onChange={handleOptionChange}
                                        /> */}
                                        Link
                                    </label>
                                    <label onClick={()=>setSelectedOption('linkbuilder')} className={`btn btn-secondary ${selectedOption === 'linkbuilder' ? 'btn btn-primary' : ''}`}>
                                        {/* <input
                                            type="radio"
                                            value="linkbuilder"
                                            checked={selectedOption === 'linkbuilder'}
                                            onChange={handleOptionChange}
                                        /> */}
                                        Page Builder
                                    </label>

                                </div>

                            }

                            {selectedOption === 'link' && (
                                <div className="form-group">
                                    <label htmlFor="link">Link:</label>
                                    <Field
                                        id="link"
                                        name="link"
                                        type="text"
                                        className="form-control"
                                    />
                                    <ErrorMessage name="link" component="div" className="text-danger" />
                                </div>
                            )}

                            {
                                selectedOption === 'linkbuilder' &&
                                <ReactQuill theme="snow" value={value} onChange={setValue} />
                            }

                        </Modal.Body>
                        <Modal.Footer>
                            <button disabled={loading} type="submit" className="btn btn-primary">Submit</button>
                            <div onClick={closeModel} className="btn btn-danger ml-2">Close</div>
                            {/* <button onClick={closeModel} className="btn btn-danger">Close</button> */}
                        </Modal.Footer>
                    </Form>
                )}
            </Formik>
        </Modal>
    )
}

export default UploadFileModel