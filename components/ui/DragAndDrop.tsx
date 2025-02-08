import React, { FC } from "react";
import { useDropzone } from "react-dropzone";

const DragAndDrop: FC<any> = ({ children, onDrop, accept }) => {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
  });

  return (
    <div
      {...getRootProps()}
      className={`p-3 border rounded-md cursor-pointer border-black01 ${
        isDragActive ? "border-dashed border-white" : ""
      }`}
    >
      <input {...getInputProps()} />
      {children ? (
        children
      ) : (
        <p className="text-center text-white">
          {isDragActive
            ? "Drop the files here..."
            : "Drag & drop some files here, or click to select files"}
        </p>
      )}
    </div>
  );
};

export default DragAndDrop;
