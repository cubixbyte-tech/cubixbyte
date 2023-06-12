import React, { useState } from 'react'
import { Paper } from '@material-ui/core'
import { Card, CardBody, CardHeader, CardHeaderToolbar } from '../../../_metronic/_partials/controls'
import { PlusOutlined } from '@ant-design/icons'
import { Spinner } from 'react-bootstrap'
import AreaCard from '../../components/AreaCard/AreaCard'
import { Space, Table, Tag } from 'antd';
import { Link } from 'react-router-dom'


const StaffArea = () => {

    const [fetchLoading, setFetchloading] = useState(false)

    const columns = [
        {
          title: 'Name',
          dataIndex: 'name',
          key: 'name',
          render: (text) => <Link to={`/view-area/${2}`}>{text}</Link>,
        },
        {
          title: 'Views',
          dataIndex: 'views',
          key: 'views',
        },
        {
          title: 'Created By',
          dataIndex: 'address',
          key: 'address',
        },
        {
          title: 'Status',
          key: 'tags',
          dataIndex: 'tags',
          render: (_, { tags }) => (
            <>
              {tags.map((tag) => {
                let color = tag.length > 5 ? 'geekblue' : 'green';
                if (tag === 'Pending') {
                  color = 'orange';
                }else {
                  color = 'green';

                }
                return (
                  <Tag color={color} key={tag}>
                    {tag.toUpperCase()}
                  </Tag>
                );
              })}
            </>
          ),
        },
        {
            title: 'Date Created',
            dataIndex: 'address',
            key: 'address',
          },
        // {
        //   title: 'Action',
        //   key: 'action',
        //   render: (_, record) => (
        //     <Space size="middle">
        //       <a>Invite {record.name}</a>
        //       <a>Delete</a>
        //     </Space>
        //   ),
        // },
      ];
      const data = [
        {
          key: '1',
          name: 'John Brown',
          views: 32,
          address: 'New York No. 1 Lake Park',
          tags: ['Published'],
        },
        {
          key: '2',
          name: 'Jim Green',
          views: 42,
          address: 'London No. 1 Lake Park',
          tags: ['Pending'],
        },
        {
          key: '3',
          name: 'Joe Black',
          views: 32,
          address: 'Sydney No. 1 Lake Park',
          tags: ['Pending'],
        },
      ];
    return (
        <>
            <Card>
                <CardHeader title="Staff Area">
                    <CardHeaderToolbar>
                        <button
                            type="button"
                            className="btn btn-primary"
                        // onClick={() => {
                        //     setModal1Open(true)
                        // }}
                        >
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-around'
                            }}>
                                <PlusOutlined />
                                <span>Add new</span>

                            </div>
                        </button>
                    </CardHeaderToolbar>
                </CardHeader>
                <CardBody>
                    {
                        fetchLoading ?
                            <div className='d-flex justify-content-center align-items-center'>
                                <Spinner animation='border' />
                            </div>
                            :

                            <>
                                <Table columns={columns} dataSource={data} />
                            </>
                    }
                </CardBody>
            </Card>

        </>
    )
}

export default StaffArea