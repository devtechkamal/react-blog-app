import React from "react";

interface LabelProps {
    label: string;
    required?: boolean;
    htmlFor?: string;
}

const InputLabel = ({ htmlFor = "", label, required = false }: LabelProps) => {
    return (
        <label htmlFor={htmlFor} className="block text-sm font-medium mb-1">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
        </label>
    );
};

export default InputLabel;
