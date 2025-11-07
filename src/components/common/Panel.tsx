import React, { ReactNode } from "react";

interface CardProps {
    title?: string;
    header?: ReactNode;
    content: ReactNode;
    footer?: ReactNode;
}

const Panel = ({ title, header, content, footer }: CardProps) => {
    return (
        <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="p-6">
                {title && <h2 className="text-lg font-bold mb-4">{title}</h2>}
                {header && <>{header}</>}
                <div className="">{content}</div>
            </div>
            {footer && <div className="bg-gray-100 p-4">{footer}</div>}
        </div>
    );
};

export default Panel;
