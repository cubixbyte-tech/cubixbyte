
import React, { useEffect } from 'react'
import { useState } from 'react'
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Input, TextArea } from '../../../_metronic/_partials/controls';
import { Modal } from 'react-bootstrap';
import { baseUrl } from '../../../services/config';
import { toast } from 'react-hot-toast';
import DeleteIcon from '@material-ui/icons/Delete';


const Addannouncement = ({
  onHide, reload, editItem

}) => {
  console.log(editItem)
  const [loading, setloading] = useState(false)
  const [image, setimage] = useState('')
  const [imgShow, setimgShow] = useState('')
  const [imgError, setimgError] = useState('')
  const authtoken = localStorage.getItem("userToken");

  const [images, setimages] = useState([])


  const urlRegex = /^(https?|ftp):\/\/([A-Z0-9.-]+\.[A-Z]{2,})(:\d{1,5})?(\/[^\s]*)?$/i;

  const CustomerEditSchema = Yup.object().shape({
    title: Yup.string().required("title is required"),
    description: Yup.string().required("description is required").max(500,"You cannot enter more then 500 character"),
    // link: Yup.string()
    //   .matches(urlRegex, 'Invalid URL')
    //   .required("link is required"),
    type: Yup.string().required('Please select an option'),
  });

  const editinitialValues = {
    title: editItem.title,
    description: editItem.description,
    link: editItem.link,
    type: editItem?.type?.value
  }

  const addinitialValues = {
    title: '',
    description: '',
    link: '',
    type: '',
  }


  const handleSubmit = (values) => {
    if (!editItem) {

      if (Object.entries(images).length == 0) {
        setimgError(true)
        return
      }
    }
    setloading(true)
    const fdata = new FormData();
    fdata.append("title", values.title);
    fdata.append("description", values.description);
    fdata.append("type", values.type);
    if (values.link) {

      fdata.append("link", values.link);
    }
  console.log(images)
  if(values.type=='1'){
    for (let i = 0; i < images.length; i++) {
      console.log(i)
      fdata.append(`image[${i}]`, images[i])
     }
  }else{
    fdata.append(`image[${0}]`, images[images.length-1])
  }
  


    for (var pair of fdata.entries()) {
      console.log(pair[0] + ", " + pair[1]);
    }

    let url = editItem ? `${baseUrl}/mgmt/announcements/${editItem.id}?_method=PUT` : `${baseUrl}/mgmt/announcements`

    fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${authtoken}`,
      },
      body: fdata,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.metadata) {
          setloading(false)
          if (data.metadata.success) {
            onHide()
            toast.success("Added Successfully")
            reload()
          } else if (!data.metadata.success) {
            Object.values(data.metadata.message).map(msg => {
              toast.error(msg)
            })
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
    { value: '1', label: 'SLIDER' },
    { value: '2', label: 'STATIC' },
  ];


  const getDefaultValue = () => {
    const found = options.find(item => item.value == editItem.type?.value)
    return found.value
  }





  const removeitem = (img, index) => {

    console.log(img);
    let arr = [...images]
    // let foundindex = arr.findIndex(img)
    let filterd = arr.filter((item, i) => item !== img)

    setimages(filterd)
  }



  console.log("selected", images);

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
        {({ values, errors, touched, setFieldTouched, setFieldValue }) => (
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
              <div className='col-md-12 mt-4'>
                <label htmlFor="type">Select an option:</label>
                <select
                  className="form-control"
                  name="type"
                  id="type"
                  defaultValue={editItem.type?.value}
                  onChange={(e) => {
                    setFieldValue('type', e.target.value)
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
              <div className='col-md-12 mt-2'>
                <label className='text-dark'>Image</label>
                <input
                  multiple={values.type == '1' ? true : false}
                  onChange={e => {
                    setimgError(false)
                    // let arr=[]
                    // arr.push(e.target.files[0])
                    setimages(Object.values(e.target.files))

                    setimgShow(URL.createObjectURL(e.target.files[0]))
                  }} className='form-control' type='file'

                // value={images}
                />
                {
                  imgError ?
                    <label className='text-danger'>Image is required</label> : null
                }
              </div>
              {
                images && <div className='row'>
                  {
                    images.map((img, i) => (
                      <div>
                        <b onClick={() => removeitem(img, i)}><DeleteIcon /></b>
                        <img style={{ border: '2px solid black', padding: 10 }} src={URL.createObjectURL(img)} height={100} width={100} />
                      </div>
                    ))
                  }
                </div>
              }
              {/* {
                imgShow ?
                  <img style={{ border: '2px solid black', padding: 10 }} src={imgShow} height={100} width={100} /> :
                  editItem ?
                    <img style={{ border: '2px solid black', padding: 10 }} src={editItem.image.url} height={100} width={100} /> : ''
              } */}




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