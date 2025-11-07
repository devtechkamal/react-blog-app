import React from "react";

interface CardProps {
  title?: string;
  header?: React.ReactNode;
  content: React.ReactNode;
  footer?: React.ReactNode;
}

const Card = ({ title, header, content, footer }: CardProps) => {
  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <div className="p-6">
        {title && <h2 className="text-lg font-bold mb-4">{title}</h2>}
        {header && <>{header}</>}
      </div>
      <div className="">{content}</div>
      {footer && <div className="bg-gray-100 p-4">{footer}</div>}
    </div>
  );
};

export default Card;
