
import React from 'react'
import { useState } from 'react'
import { Formik, Form, Field } from "formik";

const Addannouncement = ({

}) => {

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [link, setlink] = useState('')
  const [type, settype] = useState('')
  const [image, setimage] = useState('')
  const [imgShow, setimgShow] = useState('')


  return (
    <div className='container'>
      {/* <Formik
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
          <div>

          </div>
        )}
        <Form>

        </Form>
      </Formik> */}
      <div className='col-md-12'>
        <label className='text-dark'>Title</label>
        <input value={title} onChange={e => setTitle(e.target.value)} className='form-control' placeholder='Title' />
      </div>
      <div className='col-md-12'>
        <label className='text-dark'>Description</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} className='form-control' placeholder='Description' />
      </div>
      <div className='col-md-12'>
        <label className='text-dark'>Link</label>
        <input value={link} onChange={e => setlink(e.target.value)} className='form-control' placeholder='Link' />
      </div>
      <div className='col-md-12'>
        <label className='text-dark'>Image</label>
        <input onChange={e => {
          setimage(e.target.files[0])
          setimgShow(URL.createObjectURL(e.target.files[0]))
        }} className='form-control' type='file' />
      </div>
      {
        imgShow &&
        <img style={{ border: '2px solid black', padding: 10 }} src={imgShow} height={100} width={100} />

      }
      <div className='col-md-12'>
        <label className='text-dark'>Type</label>
        <select
          value={type}
          onChange={e => settype(e.target.value)}
          className='form-control'>
          <option value={''}>Select Type</option>
          <option value={'1'}>Slider</option>
          <option value={'2'}>Static</option>
        </select>
      </div>
    </div>
  )
}

export default Addannouncement