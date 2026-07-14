import React, { useEffect, useState } from "react";
import { List, Card, Skeleton, Alert, Typography } from "antd";

const { Title, Paragraph } = Typography;

interface Post {
  id: number | string;
  title: string;
  body: string;
  userId: number;
}

const PostList: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=10",
        );

        if (!response.ok) {
          throw new Error(
            `Ошибка запроса: ${response.status} ${response.statusText}`,
          );
        }

        const data: Post[] = await response.json();
        setPosts(data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Произошла неизвестная ошибка при загрузке");
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (error) {
    return (
      <Alert
        message="Ошибка"
        description={error}
        type="error"
        showIcon
        style={{ margin: "20px" }}
      />
    );
  }

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      <Title level={2} style={{ marginBottom: "24px", textAlign: "center" }}>
        Список публикаций
      </Title>

      <List
        grid={{ gutter: 16, xs: 1, sm: 1, md: 2, lg: 2, xl: 2, xxl: 2 }}
        rowKey="id"
        dataSource={
          isLoading
            ? Array.from({ length: 10 }).map((_, i) => ({
                id: `skeleton-${i}`,
                title: "",
                body: "",
                userId: 0,
              }))
            : posts
        }
        renderItem={(item: Post) => (
          <List.Item>
            <Card style={{ height: "100%" }}>
              <Skeleton
                loading={isLoading}
                active
                avatar={false}
                paragraph={{ rows: 3 }}
              >
                <>
                  <Title level={4} style={{ marginTop: 0 }}>
                    {item.title}
                  </Title>
                  <Paragraph type="secondary" style={{ fontSize: "12px" }}>
                    Автор (UserID): {item.userId}
                  </Paragraph>
                  <Paragraph>{item.body}</Paragraph>
                </>
              </Skeleton>
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
};

export default PostList;
