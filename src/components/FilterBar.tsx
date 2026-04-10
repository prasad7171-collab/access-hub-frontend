import React from 'react';
import { Space } from 'antd';

interface FilterBarProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

const FilterBar: React.FC<FilterBarProps> = ({ children, style }) => {
  return (
    <Space wrap style={{ marginBottom: 16, ...style }}>
      {children}
    </Space>
  );
};

export default FilterBar;
