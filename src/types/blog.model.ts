import { Category } from "./category.model";
import { User } from "./user.model";

export namespace Blog {
    export interface Data {
        id?: number;
        title: string;
        slug: string;
        categoryId: Category;
        creator: User.Data;
        createdBy: number;
        rejector: User.Data;
        rejectedBy: number;
        approver: User.Data;
        approveddBy: number;
        shortDescription: string;
        longDescription: string;
        status: Status;
    }

    export type Status = "Draft" | "Publish" | "Review" | "Approved" | "Reject";
}
