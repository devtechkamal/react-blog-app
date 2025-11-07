import React, { InputHTMLAttributes } from "react";

type TextInputType = "text" | "email" | "password";

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
    type?: TextInputType;
    name: string;
    placeholder?: string;
}

const TextInput = ({
    type = "text",
    name,
    placeholder,
    ...props
}: TextInputProps) => {
    return (
        <input
            type={type}
            name={name}
            id={name}
            placeholder={placeholder}
            autoComplete="off"
            className="px-3 py-2 block text-sm w-full rounded-md outline-none bg-gray-50 border border-gray-300 hover:border-gray-400 focus:ring-0"
            {...props}
        />
    );
};

export default TextInput;
