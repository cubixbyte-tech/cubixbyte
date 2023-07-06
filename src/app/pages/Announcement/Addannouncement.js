
import React, { useEffect } from 'react'
import { useState } from 'react'
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Input, TextArea } from '../../../_metronic/_partials/controls';
import { Modal } from 'react-bootstrap';
import { baseUrl } from '../../../services/config';
import { toast } from 'react-hot-toast';
import DeleteIcon from '@material-ui/icons/Delete';
import { CloseCircleFilled, PlusCircleFilled, MinusCircleFilled } from '@ant-design/icons'

const Addannouncement = ({
  onHide, reload, editItem

}) => {
  console.log(editItem)
  const [loading, setloading] = useState(false)
  const [image, setimage] = useState('')
  const [imgShow, setimgShow] = useState('')
  const [imgError, setimgError] = useState('')
  const [boxes, setBoxes] = useState([{ title: '', description: '', link: '', file: null }]);

  const authtoken = localStorage.getItem("userToken");

  const [images, setimages] = useState([])


  const urlRegex = /^(https?|ftp):\/\/([A-Z0-9.-]+\.[A-Z]{2,})(:\d{1,5})?(\/[^\s]*)?$/i;

  const CustomerEditSchema = Yup.object().shape({
    title: Yup.string().required("title is required"),
    description: Yup.string().required("description is required").max(500, "You cannot enter more then 500 character"),
    // link: Yup.string()
    //   .matches(urlRegex, 'Invalid URL')
    //   .required("link is required"),
    type: Yup.string().required('Please select an option'),
  });
  useEffect(() => {
    if (editItem) {
      let arr = []
      for (let i = 0; i < editItem.images.length; i++) {
        arr[i] = editItem.images[i].url
      }
      console.log(arr)
      setimages(arr)
    }

  }, [])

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
    if (values.type == '1') {
      for (let i = 0; i < images.length; i++) {
        console.log(i)
        fdata.append(`image[${i}]`, images[i])
      }
    } else {
      fdata.append(`image[${0}]`, images[images.length - 1])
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
    { value: '2', label: 'STATIC' },
    { value: '1', label: 'SLIDER' },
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


  //multipule images codes

  const addInputBox = () => {
    setBoxes(prevBoxes => [...prevBoxes, { title: '', description: '', file: null }]);
  };

  const hangleinputtitle = (index, value) => {
    const updatedBoxes = [...boxes];
    updatedBoxes[index].title = value;
    setBoxes(updatedBoxes);
  };

  const handleDesc = (index, value) => {
    const updatedBoxes = [...boxes];
    updatedBoxes[index].description = value;
    setBoxes(updatedBoxes);
  };

  const handleFileChange = (index, file) => {
    const updatedBoxes = [...boxes];
    updatedBoxes[index].file = file;
    setBoxes(updatedBoxes);
  };

  const removeInputBox = (index) => {
    setBoxes(prevBoxes => prevBoxes.filter((box, i) => i !== index));
  };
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
              {
                values.type == '2' &&
                <>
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
                </>
              }
              <div className='col-md-12 mt-4'>
                <label htmlFor="type">Select an option:</label>
                <select
                  disabled={editItem ? true : false}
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
              {values.type ?
                <div className='col-md-12 mt-2'>
                  {values.type == 2 ?
                    <>
                      <label className='text-dark'>Image</label>
                      <input
                        multiple={values.type == '1' ? true : false}
                        onChange={e => {
                          setimgError(false)
                          // let arr=[]
                          // arr.push(e.target.files[0])
                          setimages(Object.values(e.target.files).concat(images))

                          setimgShow(URL.createObjectURL(e.target.files[0]))
                        }} className='form-control' type='file'

                      // value={images}
                      />
                    </>

                    :
                    <>
                      <div>
                        <h2 className='mt-4' style={{ width: "100%", textAlign: "center" }}>Upload Images and Captions</h2>
                        <div className='yrrkiaanu'>
                          <div></div>
                        </div>
                        {boxes.map((box, index) => (
                          <div key={index} className='row mt-3'>
                            <div className='col-md-3'>
                              <input
                                className='form-control'
                                type="text"
                                value={box.input}
                                onChange={e => hangleinputtitle(index, e.target.value)}
                                placeholder="Title"
                              />
                            </div>
                            <div className='col-md-3'>
                              <input
                                className='form-control'
                                type="text"
                                value={box.key}
                                onChange={e => handleDesc(index, e.target.value)}
                                placeholder="Description"
                              />
                            </div>
                            <div className='col-md-3'>
                              <input
                                className='form-control'
                                type="text"
                                value={box.key}
                                onChange={e => handleDesc(index, e.target.value)}
                                placeholder="Link"
                              />
                            </div>
                            <div className='col-md-3 mt-2'>
                              <input
                                type="file"
                                onChange={e => handleFileChange(index, e.target.files[0])}
                              />
                            </div>
                            <div className='col-md-3 mt-2' style={{ paddingLeft: "50px" }}>
                              {boxes.length > 1 && (
                                <MinusCircleFilled style={{ fontSize: "2rem", color: "red" }} onClick={() => removeInputBox(index)} />
                              )}
                              {boxes.length == index + 1 && (
                                <PlusCircleFilled style={{ fontSize: "2rem", marginLeft: "5px", color: "4BB543" }} onClick={addInputBox} />
                              )}


                            </div>
                          </div>
                        ))}


                      </div>
                    </>
                  }
                  {
                    imgError ?
                      <label className='text-danger'>Image is required</label> : null
                  }
                </div> : ''}
              {
                images && <div className='row'>
                  {
                    images.map((img, i) => (
                      <div>
                        <b onClick={() => removeitem(img, i)}><DeleteIcon /></b>
                        <img style={{ border: '2px solid black', padding: 10 }} src={typeof img == "string" ? img : URL.createObjectURL(img)} height={100} width={100} />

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