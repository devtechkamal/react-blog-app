import React, { HTMLAttributes } from "react";

const InputError = ({
    show,
    message,
    className = "",
    ...props
}: HTMLAttributes<HTMLParagraphElement> & {
    show: string | boolean;
    message?: string;
}) => {
    return (
        <>
            {show !== "" && (
                <div
                    {...props}
                    className={`text-red-500 font-medium text-xs ` + className}
                >
                    {message}
                </div>
            )}
        </>
    );
};

export default InputError;
