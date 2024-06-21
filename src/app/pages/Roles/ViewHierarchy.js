import React from 'react'
import { INode, ReactHiererchyChart } from 'react-hierarchy-chart'
const ViewHierarchy = () => {
    const nodes = [
        {
          name: 'Caleb Matthews',
          cssClass: 'level1',
          position: 'Chief Executive Officer',
          childs: [
            {
              name: 'Antonia Sancho',
              cssClass: 'level2',
              position: 'HR Manager'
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
                }
              ]
            },
            {
              name: 'Barry Roy',
              cssClass: 'level2',
              position: 'Production Manager',
              childs: [
                {
                  name: 'Ligia Opera',
                  cssClass: 'level3',
                  position: 'Supply Chain'
                },
                {
                  name: 'Moran Perry',
                  cssClass: 'level3',
                  position: 'Operational Manager'
                }
              ]
            }
          ]
        }
      ];
  return (
    <>
        <div className='hierarchy-viewer'>
        <ReactHiererchyChart nodes={nodes} direction='vertical'
          randerNode={(node) => {
            return <div className="node-template">
              <strong>{node.position} </strong>
              <span>{node.name} </span>
              <button onClick={() => { alert(node.name); }}>ok</button>
            </div>
          }} />
      </div>
    </>
  )
}

export default ViewHierarchy