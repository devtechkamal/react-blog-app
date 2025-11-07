// import {
//     useState,
//     createContext,
//     useContext,
//     PropsWithChildren,
//     Dispatch,
//     SetStateAction,
// } from "react";

// const DropDownContext = createContext<{
//     open: boolean;
//     setOpen: Dispatch<SetStateAction<boolean>>;
//     toggleOpen: () => void;
// }>({
//     open: false,
//     setOpen: () => {},
//     toggleOpen: () => {},
// });

// const Dropdown = ({ children }: PropsWithChildren) => {
//     const [open, setOpen] = useState(false);

//     const toggleOpen = () => {
//         setOpen((previousState) => !previousState);
//     };

//     return (
//         <DropDownContext.Provider value={{ open, setOpen, toggleOpen }}>
//             <div className="relative">{children}</div>
//         </DropDownContext.Provider>
//     );
// };

import React, { useState } from "react";

interface DropdownLink {
    label: string;
    url: string;
}

interface DropdownProps {
    className?: string;
    content: React.ReactNode;
    items?: DropdownLink[];
    children: React.ReactNode;
}

const Dropdown = ({
    items = [],
    content = "",
    className = "",
    children,
}: DropdownProps) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleToggle = () => setIsOpen(!isOpen);

    return (
        <>
            <div className="relative select-none">
                <div
                    className={
                        `px-2 py-2 cursor-pointer text-sm rounded-md outline-none text-black bg-gray-300 hover:bg-gray-400 ` +
                        className
                    }
                    onClick={handleToggle}
                >
                    {children}
                </div>
                {isOpen && (
                    <div className="absolute top-10 right-0 z-20 min-w-[10rem] bg-white rounded-md shadow">
                        {content}
                    </div>
                )}
            </div>
        </>
    );
};

export default Dropdown;
