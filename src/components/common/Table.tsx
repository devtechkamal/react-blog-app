import React, { useState } from "react";
import { get } from "lodash";
import PrimaryButton from "./Button/PrimaryButton";
import Button from "./Button/Button";
import Spinner from "./Spinner";

interface TableColumn<T> {
    name: string;
    label: string;
    colSpan?: number;
    renderCell?: (row: T) => React.ReactNode;
}

interface TableProps<T> {
    loader?: boolean;
    columns: TableColumn<T>[];
    rows: T[];
}

export default function Table<T>({
    loader,
    columns = [],
    rows,
}: TableProps<T>) {
    return (
        <>
            <div className="relative overflow-x-auto border border-gray-200 sm:rounded-lg">
                <table className="w-full text-sm text-left rtl:text-right">
                    <thead className="text-sm uppercase bg-gray-50 border-b border-gray-200">
                        <tr>
                            {columns.map((column) => (
                                <th
                                    key={column.name}
                                    scope="col"
                                    className="px-6 py-3"
                                >
                                    {column.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row, index) => (
                            <tr
                                key={index}
                                className="bg-white border-b hover:bg-gray-50"
                            >
                                {columns.map((column, cindex) => (
                                    <td
                                        key={`row${index}-${cindex}`}
                                        scope="col"
                                        className="px-6 py-3"
                                    >
                                        {column.renderCell?.(row) ??
                                            get(row, column.name)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {loader && <Spinner />}
        </>
    );
}
