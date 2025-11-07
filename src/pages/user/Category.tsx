import { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import BlogForm from "./Forms/BlogForm";
import { categories } from "../../core/services/category.service";
import Panel from "../../components/common/Panel";
import Table from "../../components/common/Table";
import Button from "../../components/common/Button";
import { Category as ICategory } from "../../types/category.model";
import AuthLayout from "../../components/layout/AuthLayout";

const Category = () => {
  const [categoryData, setCategoryData] = useState([]);
  const [isTableLoading, setTableLoading] = useState(true);

  useEffect(() => {
    getCategories();
  }, []);

  const getCategories = async () => {
    const response = await categories();
    setCategoryData(response.data);
    setTableLoading(false);
  };

  const deteteCategory = async (id: number) => {
    console.log("Call category delete", id);
  };

  return (
    <AuthLayout>
      <Panel
        header={
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">Categories</h2>
            <div>
              <BlogForm />
            </div>
          </div>
        }
        content={
          <div>
            <Table<ICategory>
              loader={isTableLoading}
              columns={[
                {
                  label: "Name",
                  name: "name",
                },
                { label: "Slug", name: "slug" },
                {
                  label: "Status",
                  name: "status",
                  renderCell: (row) => (
                    <>
                      {row.status === 0 && (
                        <span className="text-sm font-bold text-green-600">
                          Active
                        </span>
                      )}
                      {row.status === 1 && (
                        <span className="text-sm font-bold text-red-600">
                          Inactive
                        </span>
                      )}
                    </>
                  ),
                },
                {
                  label: "Action",
                  name: "",
                  renderCell: (row) => (
                    <div className="flex gap-2">
                      <Button size="sm" variant="primary">
                        <Pencil size={14} />
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => deteteCategory(row.id ?? 0)}
                      >
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  ),
                },
              ]}
              rows={categoryData}
            />
          </div>
        }
      />
    </AuthLayout>
  );
};

export default Category;
