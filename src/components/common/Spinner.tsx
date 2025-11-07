import React from "react";
import { Loader as LucideLoader } from "lucide-react";

interface LoaderProps {
    size?: number;
    color?: string;
}

const Spinner = ({ size = 40, color = "#000" }: LoaderProps) => {
    return (
        <div className="flex w-full p-8 h-full items-center justify-center bg-gray-200 rounded-md">
            <LucideLoader size={size} color={color} className="animate-spin" />
        </div>
    );
};

export default Spinner;
