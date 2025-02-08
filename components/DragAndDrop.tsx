import React, { useState } from "react";
import Dropzone, { DropEvent } from "react-dropzone";
import { Box, Button, Typography } from "@mui/material";
import file from "assets/icons/file.svg";
import tick from "assets/icons/tick.svg";
import Image from "next/image";

type DragAndDropProps = {
  errorMessage?: any;
  onDropFunction: any;
};

const DragAndDrop: React.FC<DragAndDropProps> = ({
  errorMessage,
  onDropFunction,
}) => {
  return (
    <div className="w-full">
      <Dropzone
        onDrop={onDropFunction}
        // accept={Acce}
        // minSize={1024}
        // maxSize={3072000}
      >
        {({
          getRootProps,
          getInputProps,
          isDragActive,
          isDragAccept,
          isDragReject,
        }) => {
          const additionalClass = isDragAccept
            ? "accept"
            : isDragReject
            ? "reject"
            : "";

          return (
            <div
              {...getRootProps({
                className: `dropzone ${additionalClass}`,
              })}
              className="border border-[#374151] border-1 rounded-md bg-white dark:bg-secondary-dark p-5 py-10"
            >
              <input {...getInputProps()} />
              <span className="flex items-center justify-center">
                <Image
                  height={56}
                  width={56}
                  src={file}
                  alt="file-icon"
                  className="p-3 border border-[#374151] border-1 rounded-xl"
                />
              </span>
              {isDragActive ? (
                <p className="text-lg font-semibold text-center mt-4">
                  Drop the files here
                </p>
              ) : (
                <p className="text-lg font-semibold text-center mt-4">
                  Drag & drop or{" "}
                  <span className="cursor-pointer" style={{ color: "skyblue" }}>
                    Browse
                  </span>
                </p>
              )}
              <p className="text-xs text-center">support all image format</p>

              {/* {files.length > 0 && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body1">Uploaded Files:</Typography>
                  <ul>
                    {files.map((file, index) => (
                      <li key={index}>{file.name}</li>
                    ))}
                  </ul>
                </Box>
              )} */}
            </div>
          );
        }}
      </Dropzone>
      {errorMessage && (
        <p className="error-message flex items-center justify-center">
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default DragAndDrop;
