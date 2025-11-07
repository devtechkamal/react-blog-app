import React from "react";
import Button from "./Button";

interface ModalProps {
  isOpen: boolean;
  title: string;
  onAccept?: () => void;
  onClose?: () => void;
  className?: string;
  children: React.ReactNode;
}

const Model = ({
  isOpen,
  title,
  children,
  onClose,
  onAccept,
  className = "",
}: ModalProps) => {
  if (!isOpen) {
    return null;
  }
  return (
    <>
      <div className="bg-gray-950/50 z-50 h-screen w-screen fixed top-0 left-0 flex justify-center">
        <div
          className={
            `overflow-y-auto overflow-x-hidden mt-10 justify-center items-center ` +
            className
          }
        >
          <div className="relative p-4 w-full max-w-2xl max-h-full">
            <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
              <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-600">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {title}
                </h3>
                <button
                  type="button"
                  className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                  data-modal-hide="default-modal"
                >
                  <span className="sr-only">Close modal</span>
                </button>
              </div>
              <div className="p-4 md:p-5 space-y-4">{children}</div>
              <div className="flex gap-3 items-center p-4 md:p-5 border-t border-gray-200 rounded-b">
                <Button variant="primary" onClick={onAccept}>
                  Save
                </Button>
                <Button onClick={onClose}>Cancel</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Model;
