/**
 * AffordFoundationMatchingPage — afford.foundation_matching module detail page.
 *
 * Backend result shape (RECOMMENDATION — actual fields returned):
 *   result.actions[0].recommended_flag  bool
 *   result.actions[0].action            string
 *   result.actions[0].confidence        float (0.85 if recommended)
 *   confidence                          0.85 | 0.0  (envelope)
 *
 * Note: eligibility_score is NOT in the response (intermediate value, not passed
 * through recommendation egestion mapper). UI shows only what backend returns.
 *
 * CRM reference: afford/FoundationMatchResultsPage.tsx
 * Visual pattern: BankOutlined icon, Recommended=green / Not Recommended=default Tag
 */
import React from 'react';
import { Card, Tag, Row, Col, Button, Space, Alert } from 'antd';
import { BankOutlined, PlayCircleOutlined } from '@ant-design/icons';
import ModuleDetailLayout from '@/components/ModuleDetailLayout';
import { useAIExecute } from '@/hooks/useAIExecute';
import type { AIResponse } from '@/api/types';

// ─── Types ───────────────────────────────────────────────────────────────────

interface FoundationAction {
  action: string;
  recommended_flag: boolean;
  confidence?: number;
}

interface FoundationMatchResult {
  actions: FoundationAction[];
}

// ─── Page component ──────────────────────────────────────────────────────────

const AffordFoundationMatchingPage: React.FC = () => {
  const { mutate, data, isPending, isError, error } = useAIExecute<FoundationMatchResult>();

  const handleRun = () => {
    mutate({
      service_id: 'afford.foundation_matching',
      entity_id: 'demo-case-001',
      entity_type: 'case',
      context: {
        foundation_id: 'fnd-demo-001',
        name: 'Demo Foundation',
        fund_type: 'patient_assistance',
        diagnosis_match: 0.9,
        income_eligibility: 0.85,
        coverage_gap: 0.8,
        program_capacity: 0.75,
      },
    });
  };

  const response = data as AIResponse<FoundationMatchResult> | undefined;
  const result = response?.result;
  const topAction = result?.actions?.[0];
  const matchConfidence = topAction?.confidence ?? response?.confidence ?? 0;

  return (
    <ModuleDetailLayout
      title="Foundation Matching"
      icon={<BankOutlined />}
      response={response ?? null}
    >
      <Space style={{ marginBottom: 16 }}>
        <Button
          type="primary"
          icon={<PlayCircleOutlined />}
          onClick={handleRun}
          loading={isPending}
        >
          Run Match
        </Button>
      </Space>

      {isError && (
        <Alert
          type="error"
          message="Execution failed"
          description={error instanceof Error ? error.message : 'An error occurred.'}
          showIcon
          style={{ marginBottom: 16 }}
        />
      )}

      {topAction && (
        <Card>
          <Row gutter={[24, 16]}>

            {/* Recommended flag (AFFM-01) */}
            <Col xs={24} sm={8}>
              <div style={{ fontSize: 12, color: '#8c8c8c', marginBottom: 6 }}>
                Recommendation
              </div>
              <Tag
                color={topAction.recommended_flag ? 'green' : 'default'}
                style={{ fontSize: 14, padding: '4px 12px' }}
              >
                {topAction.recommended_flag ? 'Recommended' : 'Not Recommended'}
              </Tag>
            </Col>

            {/* Action text (AFFM-02) */}
            <Col xs={24} sm={8}>
              <div style={{ fontSize: 12, color: '#8c8c8c', marginBottom: 6 }}>Action</div>
              <span style={{ fontSize: 14, color: '#262626' }}>{topAction.action}</span>
            </Col>

            {/* Match confidence (AFFM-03) */}
            <Col xs={12} sm={8}>
              <div style={{ fontSize: 12, color: '#8c8c8c', marginBottom: 6 }}>
                Match Confidence
              </div>
              <span style={{ fontSize: 20, fontWeight: 600, color: '#059669' }}>
                {Math.round(matchConfidence * 100)}%
              </span>
            </Col>
          </Row>
        </Card>
      )}
    </ModuleDetailLayout>
  );
};

export default AffordFoundationMatchingPage;
