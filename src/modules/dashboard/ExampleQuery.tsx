import { useState } from 'react';
import {
  usePosts,
  useCreatePost,
  useUpdatePost,
  useDeletePost,
} from '../../api/posts';
import {
  Card,
  List,
  Spin,
  Alert,
  Typography,
  Button,
  Modal,
  Form,
  Input,
  message,
  Space,
  Popconfirm,
} from 'antd';
import { Post } from '../../types/post';
import { postFormSchema } from '../../schemas/post';
import { setZodFormErrors } from '../../utils/zodValidation';

const { Title, Text } = Typography;
const { TextArea } = Input;

export const ExampleQuery = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [form] = Form.useForm();

  const { data: posts, isLoading, error, isError } = usePosts();
  const createPostMutation = useCreatePost();
  const updatePostMutation = useUpdatePost();
  const deletePostMutation = useDeletePost();

  const handleCreate = () => {
    setEditingPost(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleEdit = (post: Post) => {
    setEditingPost(post);
    form.setFieldsValue({
      title: post.title,
      body: post.body,
      userId: post.userId,
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deletePostMutation.mutateAsync(id);
      message.success('Post deleted successfully');
    } catch (error) {
      message.error('Failed to delete post');
    }
  };

  const handleSubmit = async (values: unknown) => {
    try {
      // Validate with Zod schema
      const validatedValues = postFormSchema.parse(values);

      if (editingPost) {
        await updatePostMutation.mutateAsync({
          id: editingPost.id,
          ...validatedValues,
        });
        message.success('Post updated successfully');
      } else {
        await createPostMutation.mutateAsync(validatedValues);
        message.success('Post created successfully');
      }
      setIsModalOpen(false);
      form.resetFields();
      setEditingPost(null);
    } catch (error) {
      // Handle Zod validation errors
      if (error && typeof error === 'object' && 'issues' in error) {
        setZodFormErrors(form, error as any);
        message.error('Please fix the validation errors');
      } else {
        message.error(
          editingPost ? 'Failed to update post' : 'Failed to create post'
        );
      }
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
    setEditingPost(null);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Spin size="large" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-4">
        <Alert
          message="Error loading data"
          description={error?.message || 'An unknown error occurred'}
          type="error"
          showIcon
        />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <Title level={2} className="mb-0">
          Posts List (CRUD Example)
        </Title>
        <Button type="primary" onClick={handleCreate}>
          Create New Post
        </Button>
      </div>

      <List
        grid={{ gutter: 16, xs: 1, sm: 2, md: 2, lg: 3, xl: 3, xxl: 4 }}
        dataSource={posts}
        pagination={{
          pageSize: 12,
          showSizeChanger: true,
          showTotal: (total) => `Total ${total} posts`,
        }}
        renderItem={(post: Post) => (
          <List.Item>
            <Card
              hoverable
              className="h-full"
              title={
                <Text strong ellipsis={{ tooltip: post.title }}>
                  {post.title}
                </Text>
              }
              actions={[
                <Button key="edit" type="link" onClick={() => handleEdit(post)}>
                  Edit
                </Button>,
                <Popconfirm
                  key="delete"
                  title="Delete post"
                  description="Are you sure you want to delete this post?"
                  onConfirm={() => handleDelete(post.id)}
                  okText="Yes"
                  cancelText="No"
                >
                  <Button
                    type="link"
                    danger
                    loading={deletePostMutation.isPending}
                  >
                    Delete
                  </Button>
                </Popconfirm>,
              ]}
            >
              <Text type="secondary" className="block mb-2 text-xs">
                Post ID: {post.id} | User ID: {post.userId}
              </Text>
              <Text ellipsis={{ tooltip: post.body }}>{post.body}</Text>
            </Card>
          </List.Item>
        )}
      />

      <Modal
        title={editingPost ? 'Edit Post' : 'Create New Post'}
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{ userId: 1 }}
        >
          <Form.Item
            name="userId"
            label="User ID"
            rules={[
              {
                validator: async (_, value) => {
                  // Validate with Zod
                  const result = postFormSchema.shape.userId.safeParse(
                    value ? Number(value) : value
                  );
                  if (!result.success) {
                    throw new Error(result.error.issues[0].message);
                  }
                },
              },
            ]}
          >
            <Input type="number" placeholder="Enter user ID" />
          </Form.Item>

          <Form.Item
            name="title"
            label="Title"
            rules={[
              {
                validator: async (_, value) => {
                  // Validate with Zod
                  const result = postFormSchema.shape.title.safeParse(value);
                  if (!result.success) {
                    throw new Error(result.error.issues[0].message);
                  }
                },
              },
            ]}
          >
            <Input placeholder="Enter post title (min 3, max 200 characters)" />
          </Form.Item>

          <Form.Item
            name="body"
            label="Body"
            rules={[
              {
                validator: async (_, value) => {
                  // Validate with Zod
                  const result = postFormSchema.shape.body.safeParse(value);
                  if (!result.success) {
                    throw new Error(result.error.issues[0].message);
                  }
                },
              },
            ]}
          >
            <TextArea
              rows={4}
              placeholder="Enter post body (min 10, max 500 characters)"
              showCount
              maxLength={500}
            />
          </Form.Item>

          <Form.Item className="mb-0">
            <Space>
              <Button
                type="primary"
                htmlType="submit"
                loading={
                  createPostMutation.isPending || updatePostMutation.isPending
                }
              >
                {editingPost ? 'Update' : 'Create'}
              </Button>
              <Button onClick={handleCancel}>Cancel</Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};
