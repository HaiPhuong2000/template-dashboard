import { useNavigate } from 'react-router-dom';
import { Card, Typography, Button, Space, Avatar } from 'antd';
import { LogoutOutlined, UserOutlined } from '@ant-design/icons';
import { useAuth } from '../../hooks/useAuth';
import { useLogout } from '../../api/auth';

const { Title, Text } = Typography;

export const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const logoutMutation = useLogout();

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
      logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Title level={3} className="mb-0">
              Dashboard
            </Title>
            <Space>
              <Avatar size="large" icon={<UserOutlined />} src={user?.avatar} />
              <div className="hidden sm:block">
                <Text strong className="block">
                  {user?.name || 'User'}
                </Text>
                <Text type="secondary" className="text-xs">
                  {user?.email}
                </Text>
              </div>
              <Button
                icon={<LogoutOutlined />}
                onClick={handleLogout}
                loading={logoutMutation.isPending}
              >
                Logout
              </Button>
            </Space>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card
            hoverable
            onClick={() => navigate('/example-query')}
            className="cursor-pointer"
          >
            <Title level={4}>CRUD Example</Title>
            <Text type="secondary">
              View example of Create, Read, Update, Delete operations with React
              Query
            </Text>
          </Card>
        </div>
      </div>
    </div>
  );
};
