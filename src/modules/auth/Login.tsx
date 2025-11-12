import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, Form, Input, Button, message, Divider, Typography } from 'antd';
import { GoogleOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { loginSchema, LoginFormValues } from '../../schemas/auth';
import { useLogin, useGoogleLogin } from '../../api/auth';
import { useAuth } from '../../hooks/useAuth';
import { useEffect } from 'react';

const { Title, Text, Link } = Typography;

export const Login = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const loginMutation = useLogin();
  const googleLoginMutation = useGoogleLogin();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  // Redirect to dashboard if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = async (data: LoginFormValues) => {
    try {
      await loginMutation.mutateAsync(data);
      message.success('Login successful!');
      navigate('/dashboard');
    } catch (error: any) {
      message.error(error?.response?.data?.message || 'Login failed. Please try again.');
    }
  };

  const handleGoogleLogin = async () => {
    try {
      // In production, you would integrate with Google OAuth
      // For demo purposes, we'll simulate a successful login
      message.info('Google login would be integrated here');
      
      // Mock Google login (replace with actual Google OAuth flow)
      // Example using Google Identity Services:
      // const response = await google.accounts.oauth2.initTokenClient({...});
      
      // For now, simulate successful Google login
      const mockGoogleToken = 'mock-google-token';
      await googleLoginMutation.mutateAsync(mockGoogleToken);
      message.success('Google login successful!');
      navigate('/dashboard');
    } catch (error: any) {
      message.error('Google login failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md shadow-lg">
        <div className="text-center mb-6">
          <Title level={2} className="mb-2">
            Welcome Back
          </Title>
          <Text type="secondary">Sign in to your account to continue</Text>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            <Form.Item
              validateStatus={errors.email ? 'error' : ''}
              help={errors.email?.message}
            >
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    prefix={<MailOutlined className="text-gray-400" />}
                    placeholder="Email address"
                    size="large"
                    type="email"
                    autoComplete="email"
                  />
                )}
              />
            </Form.Item>

            <Form.Item
              validateStatus={errors.password ? 'error' : ''}
              help={errors.password?.message}
            >
              <Controller
                name="password"
                control={control}
                render={({ field }) => (
                  <Input.Password
                    {...field}
                    prefix={<LockOutlined className="text-gray-400" />}
                    placeholder="Password"
                    size="large"
                    autoComplete="current-password"
                  />
                )}
              />
            </Form.Item>

            <div className="flex items-center justify-between">
              <div className="text-sm">
                <Link href="#" className="font-medium">
                  Forgot your password?
                </Link>
              </div>
            </div>

            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={isSubmitting || loginMutation.isPending}
            >
              Sign In
            </Button>
          </div>
        </form>

        <Divider plain>Or continue with</Divider>

        <Button
          icon={<GoogleOutlined />}
          size="large"
          block
          onClick={handleGoogleLogin}
          loading={googleLoginMutation.isPending}
        >
          Sign in with Google
        </Button>

        <div className="text-center mt-6">
          <Text type="secondary">
            Don't have an account?{' '}
            <Link href="/register" className="font-medium">
              Sign up
            </Link>
          </Text>
        </div>
      </Card>
    </div>
  );
};

