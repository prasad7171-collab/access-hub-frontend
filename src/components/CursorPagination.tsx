import React from 'react';
import { Button, Space, Typography } from 'antd';

const { Text } = Typography;

interface CursorPaginationProps {
  hasMore: boolean;
  loading?: boolean;
  itemCount: number;
  onLoadMore: () => void;
}

const CursorPagination: React.FC<CursorPaginationProps> = ({
  hasMore,
  loading,
  itemCount,
  onLoadMore,
}) => {
  return (
    <div style={{ textAlign: 'center', marginTop: 16 }}>
      <Space>
        <Text type="secondary">{itemCount} items loaded</Text>
        {hasMore && (
          <Button onClick={onLoadMore} loading={loading}>
            Load More
          </Button>
        )}
      </Space>
    </div>
  );
};

export default CursorPagination;
