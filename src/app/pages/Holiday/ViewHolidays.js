import React, { useEffect } from 'react'
import './styles.css'


import { baseUrl } from '../../../services/config';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import { Spinner } from 'react-bootstrap';
const ViewHolidays = () => {






  return (
    <>
    <Toaster />
      <div className="card-body d-flex flex-column p-0">
        <div className="row mainqui">
        <div className="col-lg-8 col-xxl-8 ">
          <div className="row m-0 rounded-top" style={{backgroundColor:"#1e1e2d"}}>
              <div className="col px-8 py-6 mr-8 d-flex justify-content-between">
                <div className="font-size-h5 font-weight-bolder text-light ">
                 Holiday Detail
                </div>
                <div className="font-size-h5 font-weight-bolder text-light ">
                
                </div>
              </div>
            </div>

            {/* ////car inquire session//////////////////////////////////// */}

 
        

 
            
                <div className="card-spacer bg-white card-rounded flex-grow-1">

                   <div className="row m-0">
                <div className="col px-8 py-6 mr-8">
                <div className="font-size-sm text-muted font-weight-bold">Name:</div>
                      <div className="font-size-h6 font-weight-bolder">
                       Annual
                      </div>
                    </div>
                <div className="col px-8 py-6 mr-8" style={{marginLeft:"20px"}}>
                <div className="font-size-sm text-muted font-weight-bold">Leaves:</div>
                      <div className="font-size-h6 font-weight-bolder">
                     14
                      </div>
                    </div>
                </div>

                

                  

                  <div className="row m-0">
                    <div className="col px-8 py-6 mr-8">
                      <div className="font-size-sm text-muted font-weight-bold">
                        Pending Leaves:
                      </div>
                      <div className="font-size-p font-weight-bolder mt-3">
                        24
                      </div>
                    </div>
                    <div className="col px-8 py-6">
                      <div className="font-size-sm text-muted font-weight-bold">
                      Details:
                      </div>
                      <div className="font-size-p font-weight-bolder mt-3">
                      Here the details
                      </div>
                    </div>
                  </div>
            

      

                <div className="row m-0">
                    <div className="col px-8 py-6 mr-8">
                    <div className="font-size-sm text-muted font-weight-bold">Description:</div>
                      <div className="font-size-p font-weight-bolder mt-3">
                      Going on the annual leaves

                      </div>
                    </div>
                  </div>
          </div>
        
          
              </div>
          <div className="col-lg-4 col-xxl-4 ">
                <div className="row userCardquri">
                  <div className="col ">
                    <div
                    
                      className="d-flex rounded-top"
                      style={{ height: "65px", minHeight: "65px",background:"#1e1e2d" }}
                    >
                            <div className="d-flex align-items-center">
                        <div className="symbol symbol-60 symbol-xxl-100 mr-5 align-self-start align-self-xxl-center">
                        </div>
                        <div>
                          <div
                            className="font-weight-bolder font-size-h5 text-light"
                          >
                         User Detail
                        
                          </div>
                        </div>
                      </div>
            
                    </div>
         
                    <div className="card-spacer bg-white rounded-bottom flex-grow-1">
                      <div className="m-0">
                      <div className="col px-8 py-0 rolequie">
                          <div className="font-size-sm text-muted font-weight-bold">
                            Name
                          </div>
                          <div className="font-size-h5 font-weight-bolder">
                        Brooks
                          </div>
                        </div>
                        <div className="col px-8 py-3 rolequie">
                          <div className="font-size-sm text-muted font-weight-bold">
                            Email
                          </div>
                          <div className="font-size-h5 font-weight-bolder">
                        something@gmail.com
                          </div>
                        </div>
                        <div className="col px-8 py-2 rolequie">
                          <div className="font-size-sm text-muted font-weight-bold">
                           Role
                          </div>
                          <div className="font-size-h5 font-weight-bolder">
                        Manager
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
          <div className=' status-card'>
             <div className='headingstatus'>
               <h4>Actions</h4>
             </div>
             <div className='updatestatusmain'>
               <button className='btn btn-primary'>Approve</button>
               <button className='btn btn-danger mx-2'>Reject</button>
             </div>
          </div>
            
              </div>
        </div>


      </div>
    </>
  )
}

export default ViewHolidays