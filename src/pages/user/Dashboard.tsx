import Panel from "../../components/common/Panel";
import AuthLayout from "../../components/layout/AuthLayout";

const Dashboard = () => {
  return (
    <AuthLayout>
      <Panel title="Dashboard" content={<div></div>} />
    </AuthLayout>
  );
};

export default Dashboard;
