
import React, { useEffect } from 'react'
import { useState } from 'react'
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Input, TextArea } from '../../../_metronic/_partials/controls';
import { Modal } from 'react-bootstrap';
import { baseUrl } from '../../../services/config';
import { toast } from 'react-hot-toast';

const Addannouncement = ({
  onHide,reload,editItem
   
}) => {
console.log(editItem)
  const [loading, setloading] = useState(false)
  const [image, setimage] = useState('')
  const [imgShow, setimgShow] = useState('')
  const [imgError, setimgError] = useState('')
  const authtoken = localStorage.getItem("userToken");

  const CustomerEditSchema = Yup.object().shape({
    title: Yup.string().required("title is required"),
    description: Yup.string().required("description is required"),
    link: Yup.string().required("link is required"),
    type: Yup.string().required('Please select an option'),
  });
  
  const editinitialValues = {
    title:  editItem.title,
    description: editItem.description,
    link: editItem.link
  }
  const addinitialValues = {
    title:  '',
    description:'',
    link: '',
    type: '',
  }


  const handleSubmit=(values)=>{
    if(image==''){
       setimgError(true)
       return
    }
console.log(image)
setloading(true)
    const fdata = new FormData();
    fdata.append("title", values.title);
    fdata.append("description", values.description);
    fdata.append("type",values.type );
    fdata.append("link",values.link);
    fdata.append("image", image);
    for (var pair of fdata.entries()) {
      console.log(pair[0] + ", " + pair[1]);
    }

fetch(`${baseUrl}/mgmt/announcements`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${authtoken}`,
  },
  body:fdata,
})
  .then((res) => res.json())
  .then((data) => {
    if(data.metadata){
setloading(false)

      if(data.metadata.success){
        onHide()
        toast.success("Added Successfully")
        reload()
      }
    }
    console.log(data);
  })
  .catch((err) => {
setloading(false)

    console.log("err is re", err);
  });
  }
  const options = [
    { value: '1', label: 'STATIC' },
    { value: '2', label: 'SLIDER' },
  ];
  
  return (
    <div className='container'>
      <Formik
        enableReinitialize={true}
        initialValues={editItem != "" ? editinitialValues : addinitialValues}
        validationSchema={CustomerEditSchema}
        onSubmit={(values) => {
          // console.log(values)
          handleSubmit(values);

        }}
      >
        {({values, errors, touched, setFieldTouched,setFieldValue}) => (
  <Form>
                    <Modal.Body className="overlay overlay-block cursor-default">
        <div className='col-md-12 mt-2'>
        <label className='text-dark'>Title</label>

        <Field
                     component={Input}
                      placeholder="Title"
                      value={values.title}
                      name="title"
                    />
      </div>
      <div className='col-md-12 mt-2'>
        <label className='text-dark'>Description</label>
                     
        <Field
                     component={TextArea}
                      placeholder="Description"
                      value={values.description}
                      name="description"
                    />
      </div>
      <div className='col-md-12 mt-2'>
        <label className='text-dark'>Link</label>

        <Field
                     component={Input}
                      placeholder="Link"
                      value={values.link}
                      name="link"
                    />
      </div>
      <div className='col-md-12 mt-2'>
        <label className='text-dark'>Image</label>
        <input onChange={e => {
          setimgError(false)
          // let arr=[]
          // arr.push(e.target.files[0])
          setimage(e.target.files[0])
          setimgShow(URL.createObjectURL(e.target.files[0]))
        }} className='form-control' type='file' />
        {
          imgError?
          <label className='text-danger'>Image is required</label>:null
        }
      </div>
      
      {
        imgShow ?
        <img style={{ border: '2px solid black', padding: 10 }} src={imgShow} height={100} width={100} />:
        editItem ?
        <img style={{ border: '2px solid black', padding: 10 }} src={editItem.image.url} height={100} width={100} />:''

      }
     

<div className='col-md-12 mt-4'>
<label htmlFor="type">Select an option:</label>
        <select
        className="form-control"
        name="type"
         id="type"
         onChange={(e) =>{
          setFieldValue('type',e.target.value)
          setFieldTouched('type', false)
        }
        
        }
         >
            <option value="">Select an option</option>
            {options.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
         </select>  
         {errors.type && touched.type && (
            <div className="error text-danger">{errors.type}</div>
          )}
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
    // onClick={() =>  handleSubmit(values)}
    className="btn btn-primary btn-elevate"
  >
    Save
  </button>
</Modal.Footer>
</Form>

        )}
      
      </Formik>
    

  
   
    </div>
  )
}

export default Addannouncement