import React from 'react'
import { INode, ReactHiererchyChart } from 'react-hierarchy-chart'
import './hierarchy.scss'
import {Divider, Space } from 'antd';
import AvatarGroup from '@material-ui/lab/AvatarGroup';
import Avatar from '@material-ui/core/Avatar';

const ViewHierarchy = () => {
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
          <div className='d-flex justify-content-center'>
             <h1>Roles Hierarchy</h1>
          </div>
          <Divider/>

        <ReactHiererchyChart nodes={nodes} direction='vertical'
          randerNode={(node) => {
            return <div className="node-template">
            <div className='hierarchy-title'>
            <strong >{node.position} </strong>
            </div>
            <div className=''>
            <Space size="middle">
                              <AvatarGroup max={4}>
                              {
                                  users?.map((usr) => (
                                    <Avatar sizes='small' style={{ backgroundColor: `${usr.color}` }} alt={usr?.username?.toUpperCase()} src="#" />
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