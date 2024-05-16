import React, { useEffect } from "react";
import { useState } from "react";
import { Divider, Modal } from "antd";
import { FaFolderPlus } from "react-icons/fa";
import { AiFillFileAdd } from "react-icons/ai";
const FileFolderType = ({ onHide, open,folderOpner,fileOpner }) => {
  return (
    <>
      <Modal
        title={`Add New`}
        centered
        className="my-custom-modal"
        open={open}
        okButtonProps={{ style: { display: "none" } }}
        okText={"Save"}
        onCancel={() => {
          onHide();
        }}
      >
        <div className="d-flex" style={{ justifyContent: "space-around" }}>
          <div>
            <FaFolderPlus onClick={folderOpner} style={{ fontSize: "6rem",cursor:"pointer" }} />
          </div>
          <div>
            <AiFillFileAdd onClick={fileOpner} style={{ fontSize: "6rem",cursor:"pointer" }} />
          </div>
        </div>
      </Modal>
    </>
  );
};

export default FileFolderType;
