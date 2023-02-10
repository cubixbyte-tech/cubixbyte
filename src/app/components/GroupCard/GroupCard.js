import React from 'react';
import { EditOutlined, DeleteOutlined, SettingOutlined } from '@ant-design/icons';
import { Avatar, Card, Skeleton } from 'antd';

import { Dropdown } from "react-bootstrap";


const { Meta } = Card;
const GroupCard = ({
    loading,
    item,
    onEditClick,
    onDeleteClick
}) => (
    <Card
        hoverable
        // onClick={()=> alert('showwW?')}
        style={{
            width: 250,
            margin: 10
        }}
        cover={
            <img
                alt="example"
                src="https://app.connecteam.com/images/categories/shift-scheduler/calendar-icon@2x.svg"
            />
        }
        actions={[
            groupDown(),
            <SettingOutlined onClick={() => alert('aah')} key="setting" />,
            <EditOutlined onClick={() => onEditClick(item)} key="edit" />,
        ]}
        loading={loading}
    >
        <Skeleton loading={loading} avatar active>
            <Meta
                // avatar={<Avatar src="https://joeschmoe.io/api/v1/random" />}
                title={item.name}
                description="Job Scheduling"
            />

        </Skeleton>

    </Card>
);
export default GroupCard;




const groupDown = () => {
    return (
        <Dropdown className="dropdown-inline" drop="down" alignRight>
            <Dropdown.Toggle
                className="btn btn-transparent-white btn-sm font-weight-bolder dropdown-toggle px-5"
                variant="transparent"
                id="dropdown-toggle-top">
                
            </Dropdown.Toggle>
            <Dropdown.Menu className="dropdown-menu dropdown-menu-sm dropdown-menu-right">
                <ul className="navi navi-hover">
                    <li className="navi-header pb-1">
                        <span className="text-primary text-uppercase font-weight-bold font-size-sm">Setting:</span>
                    </li>
                    <li className="navi-item">
                        <a href="#" className="navi-link">
                            <span className="navi-icon"><i className="flaticon2-shopping-cart-1"></i></span>
                            <span className="navi-text">Edit assignments</span>
                        </a>
                    </li>
      
                </ul>
            </Dropdown.Menu>
        </Dropdown>
    )
}