import { Typography } from 'antd';

const { Title } = Typography;

export const Home = () => {
  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto">
      <Title level={2}>Welcome to Dashboard</Title>
      <p>This is the home page.</p>
    </div>
  );
};
