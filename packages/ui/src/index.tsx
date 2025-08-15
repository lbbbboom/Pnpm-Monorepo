import React from 'react';
import { Button as AntdButton } from 'antd';

export default function Button({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <AntdButton>{children}</AntdButton>
    </div>
  );
}
