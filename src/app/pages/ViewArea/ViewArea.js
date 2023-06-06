import React from 'react'
import { useParams } from 'react-router-dom'
import { Card, CardBody, CardHeader, CardHeaderToolbar } from '../../../_metronic/_partials/controls'
import { Tree, Tabs } from 'antd';
import { PlusOutlined, FolderOpenOutlined, SettingOutlined, FileOutlined, FolderOutlined, RightOutlined, DownOutlined } from '@ant-design/icons'
import { useState } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import './styles.css'
import { useEffect } from 'react';
import { useRef } from 'react';
import { Modal } from 'react-bootstrap';

const { DirectoryTree } = Tree;



const ViewArea = () => {


    const fileInputRef = useRef(null);

    useEffect(() => {
        window.document.title = 'SHL | View Area'
    }, [])




    useEffect(() => {
        // fetch(`$`)
    }, [])
    



    const items = [
        {
            key: '1',
            label: `Members`,
            children: `Content of Tab Pane 1`,
        },
        {
            key: '2',
            label: `Preview`,
            children: `Content of Tab Pane 2`,
        },
   
    ];
    const params = useParams()

    const { id } = params


    const treeData = [
        {
            title: 'parent 0',
            key: '0-0',
            children: [
                {
                    title: 'leaf 0-0',
                    key: '0-0-0',
                    isLeaf: true,
                },
                {
                    title: 'leaf 0-1',
                    key: '0-0-1',
                    isLeaf: true,
                },
            ],
        },
        {
            title: 'parent 1',
            key: '0-1',
            children: [
                {
                    title: 'leaf 1-0',
                    key: '0-1-0',
                    isLeaf: true,
                },
                {
                    title: 'leaf 1-1',
                    key: '0-1-1',
                    isLeaf: true,
                },
                {
                    title: 'leaf 1-1',
                    key: '0-1-2',
                    isLeaf: true,
                },
            ],
        },
        {
            title: 'parent 3',
            key: '0-3',
            children: [
                {
                    title: 'leaf 1-3',
                    key: '0-3-0',
                    isLeaf: true,
                },
                {
                    title: 'leaf 1-1',
                    key: '0-3-1',
                    isLeaf: true,
                },
                {
                    title: 'leaf 1-1',
                    key: '0-3-2',
                    isLeaf: true,
                },
                {
                    title: 'leaf 1-1',
                    key: '0-3-3',
                    isLeaf: true,
                },
            ],
        },
    ];

    const onSelect = (keys, info) => {
        console.log('Trigger Select', keys, info);
    };
    const onExpand = (keys, info) => {
        console.log('Trigger Expand', keys, info);
    };


    const File = ({ name }) => {
        return (
            <div className="file">
                <span>{name}</span>
                <span style={{ WebkitWritingMode: 'vertical-lr' }} className="icon"><SettingOutlined /></span>
            </div>
        );
    };



    const Folder = ({ name, files }) => {
        const [isOpen, setIsOpen] = useState(false);

        const handleClick = () => {
            setIsOpen(!isOpen);
        };


        const selectFile = () => {
            fileInputRef.current.click();
        };


        return (
            <div>
                <div className="folder">
                    {/* <div style={{ WebkitWritingMode: 'vertical-lr' }}><RightOutlined /></div> */}
                    <div className='mr-2' style={{ WebkitWritingMode: 'vertical-lr' }}>{isOpen ? <DownOutlined /> : <RightOutlined />}</div>
                    <div className='mr-2' style={{ WebkitWritingMode: 'vertical-lr' }}>{isOpen ? <FolderOpenOutlined /> : <FolderOutlined />}</div>
                    <div onClick={handleClick}>{name}</div>
                    <input ref={fileInputRef} name='fileUpload' style={{ display: 'none' }} id='fileUpload' />
                    <div onClick={selectFile} style={{ WebkitWritingMode: 'vertical-lr' }} className="icon ml-2"><PlusOutlined className='plusicon' /></div>
                </div>
                <TransitionGroup>
                    {isOpen && (
                        <CSSTransition classNames="folder-contents" timeout={300}>
                            <div className="folder-contents">
                                {files.map((file, index) => (
                                    <File key={index} name={file} />
                                ))}
                            </div>
                        </CSSTransition>
                    )}
                </TransitionGroup>
            </div>
        );
    };




    const folderData = [
        {
            name: 'Folder 1',
            files: ['File 1', 'File 2', 'File 3'],
        },
        {
            name: 'Folder 2',
            files: ['File 4', 'File 5'],
        },
    ];

    const onChange = (key) => {
        console.log(key);
      };

    return (
        <>
            <Card>
                <CardHeader title="ABC Area">
                    <CardHeaderToolbar>
                        {/* <button
                            type="button"
                            className="btn btn-primary"
                        // onClick={() => {
                        // }}
                        >
                            Upload File
                        </button> */}
                    </CardHeaderToolbar>
                </CardHeader>
                <CardBody>

                    <div className='row'>
                        <div style={{
                            borderRight: '1px solid black'
                        }} className='col-md-2'>

                            {/* <DirectoryTree
                                multiple
                                defaultExpandAll
                                onSelect={onSelect}
                                onExpand={onExpand}
                                treeData={treeData}
                            /> */}
                            <div className="tree-view">
                                {folderData.map((folder, index) => (
                                    <Folder key={index} name={folder.name} files={folder.files} />
                                ))}
                            </div>
                        </div>


                        <div className='col-md-10'>
                            <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
                        </div>


                    </div>


                </CardBody>
            </Card>

            <Modal>
                <Modal.Header>
                    <Modal.Title>Add File</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    
                </Modal.Body>
                <Modal.Footer>
                    
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default ViewArea