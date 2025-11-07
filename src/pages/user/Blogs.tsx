import { Pencil, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { blogs } from "../../core/services/blog.service";
import Panel from "../../components/common/Panel";
import Table from "../../components/common/Table";
import Button from "../../components/common/Button";
import { Blog } from "../../types/blog.model";
import Badge from "../../components/common/Badge";
import AuthLayout from "../../components/layout/AuthLayout";

const Blogs = () => {
  const [blogsData, setBlogsData] = useState([]);
  const [isTableLoading, setTableLoading] = useState(true);

  useEffect(() => {
    getBlogs();
  }, []);

  const getBlogs = async () => {
    const response = await blogs();
    setBlogsData(response.data);
    setTableLoading(false);
  };

  const deteteCategory = async (id: number) => {
    console.log("Call category delete", id);
  };
  return (
    <AuthLayout>
      <Panel
        title="Blogs"
        content={
          <div>
            <Table<Blog.Data>
              loader={isTableLoading}
              columns={[
                { label: "Title", name: "title" },
                { label: "Slug", name: "slug" },
                {
                  label: "Created By",
                  name: "createdBy",
                  renderCell: (row) => <>{row.creator.name}</>,
                },
                {
                  label: "Status",
                  name: "status",
                  renderCell: (row) => (
                    <>
                      {row.status === "Draft" && <Badge label={row.status} />}
                      {row.status === "Review" && (
                        <Badge variant="primary" label={row.status} />
                      )}
                      {row.status === "Approved" && (
                        <Badge variant="success" label={row.status} />
                      )}
                      {row.status === "Reject" && (
                        <Badge variant="danger" label={row.status} />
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
              rows={blogsData}
            />
          </div>
        }
      />
    </AuthLayout>
  );
};

export default Blogs;
