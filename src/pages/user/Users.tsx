import { Pencil, Trash2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { users } from "../../core/services/user.service";
import Panel from "../../components/common/Panel";
import Table from "../../components/common/Table";
import { User } from "../../types/user.model";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import AuthLayout from "../../components/layout/AuthLayout";

const Users = () => {
  const [usersData, setUsersData] = useState([]);
  const [isTableLoading, setTableLoading] = useState(true);

  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = async () => {
    const response = await users();
    setUsersData(response.data);
    setTableLoading(false);
  };

  const deteteCategory = async (id: number) => {
    console.log("Call category delete", id);
  };
  return (
    <AuthLayout>
      <Panel
        title="Users"
        content={
          <div>
            <Table<User.Data>
              loader={isTableLoading}
              columns={[
                { label: "Name", name: "name" },
                { label: "Email", name: "email" },
                {
                  label: "Role",
                  name: "role",
                  renderCell: (row) => (
                    <>
                      {row.role === "Admin" && (
                        <Badge variant="primary" label={row.role ?? ""} />
                      )}
                      {row.role === "User" && <Badge label={row.role ?? ""} />}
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
              rows={usersData}
            />
          </div>
        }
      />
    </AuthLayout>
  );
};

export default Users;
