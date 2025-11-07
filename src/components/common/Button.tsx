import React, { ComponentProps, ReactNode } from "react";
import { Link } from "react-router-dom";

type ButtonVariant = "default" | "primary" | "secondary" | "success" | "danger";
type ButtonType = "button" | "submit" | "link";
type ButtonSize = "default" | "xs" | "sm" | "lg" | "xl";

interface ButtonProps {
  className?: string;
  isLink?: boolean;
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  type?: ButtonType;
  size?: ButtonSize;
  onClick?: () => void;
}

const Button = ({
  variant = "default",
  type = "button",
  size = "default",
  href = "",
  children,
  className,
  onClick,
}: ButtonProps) => {
  return (
    <>
      {type !== "link" && (
        <button
          type={type}
          onClick={onClick}
          className={buttonStyle(variant, className) + ` ${buttonSize(size)}`}
        >
          {children}
        </button>
      )}
      {type === "link" && (
        <Link
          to={href}
          className={`${buttonStyle(variant, className)} ${buttonSize(size)}`}
        >
          {children}
        </Link>
      )}
    </>
  );
};

const buttonStyle = (variant: ButtonVariant, className = "") => {
  if (variant === "primary") {
    return (
      `rounded-md outline-none text-white bg-primary-500 hover:bg-primary-600 ` +
      className
    );
  }

  if (variant === "danger") {
    return (
      `rounded-md outline-none text-white bg-red-500 hover:bg-red-600 ` +
      className
    );
  }

  return (
    `rounded-md outline-none text-black bg-gray-300 hover:bg-gray-400 ` +
    className
  );
};

const buttonSize = (size: ButtonSize) => {
  if (size === "sm") {
    return `px-2 py-2 text-sm`;
  }
  return `px-4 py-2 text-sm`;
};

export default Button;
