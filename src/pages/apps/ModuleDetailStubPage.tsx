/**
 * ModuleDetailStubPage — Placeholder for per-module detail pages.
 * Phase 9 (hcp.pa_readiness) and Phase 10 (remaining 6 modules) replace these with full implementations.
 */
import React from 'react';
import { useParams } from 'react-router-dom';
import { Result, Typography } from 'antd';

const { Text } = Typography;

const ModuleDetailStubPage: React.FC = () => {
  const { appSlug, moduleSlug } = useParams<{ appSlug: string; moduleSlug: string }>();
  return (
    <Result
      status="info"
      title={`${appSlug} / ${moduleSlug}`}
      subTitle="Module detail page — implementation coming in Phase 9 / Phase 10"
      extra={
        <Text type="secondary">
          Service ID: {appSlug}.{moduleSlug?.replace(/-/g, '_')}
        </Text>
      }
    />
  );
};

export default ModuleDetailStubPage;
