import React from "react";

type BadgeVariant = "default" | "primary" | "secondary" | "success" | "danger";

interface BadgeProps {
    label: string;
    variant?: BadgeVariant;
    className?: string;
}

const Badge = ({ variant = "default", label, className = "" }: BadgeProps) => {
    return <span className={badgeStyle(variant, className)}>{label}</span>;
};

const badgeStyle = (type: BadgeVariant, className: string) => {
    if (type === "primary") {
        return (
            `bg-primary-100 text-primary-800 text-xs font-medium me-2 px-1 py-0.5 rounded border border-primary-400 ` +
            className
        );
    }
    if (type === "success") {
        return (
            `bg-green-100 text-green-800 text-xs font-medium me-2 px-1 py-0.5 rounded border border-green-400 ` +
            className
        );
    }
    if (type === "danger") {
        return (
            `bg-red-100 text-red-800 text-xs font-medium me-2 px-1 py-0.5 rounded border border-red-400 ` +
            className
        );
    }
    return (
        `bg-gray-100 text-gray-800 text-xs font-medium me-2 px-1 py-0.5 rounded border border-gray-400 ` +
        className
    );
};

export default Badge;
