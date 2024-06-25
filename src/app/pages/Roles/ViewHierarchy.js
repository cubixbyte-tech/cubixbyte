import React from 'react'
import { INode, ReactHiererchyChart } from 'react-hierarchy-chart'
import './hierarchy.scss'
import {Divider, Space } from 'antd';
import AvatarGroup from '@material-ui/lab/AvatarGroup';
import Avatar from '@material-ui/core/Avatar';
import { useLocation } from 'react-router-dom';
import { BsFillArrowLeftCircleFill } from "react-icons/bs";
import {Link} from 'react-router-dom'
const ViewHierarchy = () => {
  const location = useLocation();
  
  const hierarchyData = location.state.data;
    const nodes = [
        {
          name: 'Caleb Matthews',
          cssClass: 'level1',
          position: 'CEO',
          childs: [
            {
              name: 'Antonia Sancho',
              cssClass: 'level2',
              position: 'HR Manager',
              childs: [
                {
                  name: 'Eyal Matthews',
                  cssClass: 'level3',
                  position: 'Social Media'
                },
                {
                  name: 'Adam Mark',
                  cssClass: 'level3',
                  position: 'Offline Marketing'
                }
              ]
            },
            {
              name: 'Thoms Hilty',
              cssClass: 'level2',
              position: 'Marketing Manager',
              childs: [
                {
                  name: 'Eyal Matthews',
                  cssClass: 'level3',
                  position: 'Social Media'
                },
                {
                  name: 'Adam Mark',
                  cssClass: 'level3',
                  position: 'Offline Marketing'
                },
                {
                  name: 'Adam Mark',
                  cssClass: 'level3',
                  position: 'Offline Marketing'
                }
              ]
            },
            // {
            //   name: 'Barry Roy',
            //   cssClass: 'level2',
            //   position: 'Production Manager',
            //   childs: [
            //     {
            //       name: 'Ligia Opera',
            //       cssClass: 'level3',
            //       position: 'Supply Chain'
            //     },
            //     {
            //       name: 'Moran Perry',
            //       cssClass: 'level3',
            //       position: 'Operational Manager'
            //     },
            //     {
            //       name: 'Alex hales',
            //       cssClass: 'level3',
            //       position: 'Operational Manager'
            //     }
            //   ]
            // }
          ]
        }
      ];
      const users = [
        {
          color: "orange",
          username: "Alice"
        },
        {
          color: "yellow",
          username: "Bob"
        },
        {
          color: "purple",
          username: "Charlie"
        },
        {
          color: "yellow",
          username: "Diana"
        },
        {
          color: "purple",
          username: "Eve"
        },
        {
          color: "orange",
          username: "Frank"
        }
      ];
      
  return (
    <>
        <div className='hierarchy-viewer'>
          <div className='d-flex justify-content-center' style={{position:"relative"}}>
          <Link to={"/roles"}>
              <BsFillArrowLeftCircleFill
                style={{
                  top: "2px",
                  left: "35px",
                  position: "absolute",
                  fontSize: "2.5rem",
                  color: "black",
                  marginRight: "20px",
                  textDecoration: "none",
                }}
              />
            </Link>
             <h1>Roles Hierarchy</h1>
          </div>
          <Divider/>

        <ReactHiererchyChart nodes={hierarchyData} direction='vertical'
          randerNode={(node) => {
            return <div className="node-template">
            <div className='hierarchy-title'>
            <strong >{node.name} </strong>
            </div>
            <div className=''>
            <Space size="middle">
                              <AvatarGroup max={4}>
                              {
                                  node.users?.map((usr) => (
                                    <Avatar sizes='small' style={{ backgroundColor: `#${Math.floor(Math.random() * 16777215).toString(16)}` }} alt={usr?.username?.toUpperCase()} src="#" />
                                  ))
                                }

                              </AvatarGroup>
                            </Space>
        
            </div>

              {/* <span>{node.name} </span> */}
            </div>
          }} />
      </div>
    </>
  )
}

export default ViewHierarchy