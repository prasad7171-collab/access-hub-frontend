import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  Row,
  Col,
  Typography,
  Space,
  Divider,
  Tag,
  Avatar,
  Skeleton,
  Alert
} from 'antd';
import { usePatientById } from '@/hooks/usePatients';
import dayjs from 'dayjs';

const { Title, Text } = Typography;

const PAReadinessPrintPage: React.FC = () => {
  const { patientId } = useParams<{ patientId: string }>();
  const { data: patient, isLoading } = usePatientById(patientId!);

  useEffect(() => {
    if (patient && !isLoading) {
      // Auto-trigger print dialog after a short delay for rendering
      setTimeout(() => {
        window.print();
      }, 1000);
    }
  }, [patient, isLoading]);

  if (isLoading) return <div style={{ padding: 40 }}><Skeleton active /></div>;
  if (!patient) return <Alert message="Patient not found" type="error" />;

  const FieldCard = ({ label, value }: { label: string, value: any }) => (
    <div style={{ padding: '12px', background: '#fff', border: '1px solid #f0f0f0', borderRadius: 8, height: '100%' }}>
      <div style={{ fontSize: 9, color: '#8c8c8c', textTransform: 'uppercase', marginBottom: 2, fontWeight: 700, letterSpacing: '0.5px' }}>{label}</div>
      <div style={{ fontSize: 13, fontWeight: 500, color: '#262626' }}>{value || '--'}</div>
    </div>
  );

  return (
    <div style={{ padding: '40px', background: '#f8fafc', minHeight: '100vh', maxWidth: '1000px', margin: '0 auto', color: '#000' }}>

      {/* Printable Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div>
          <Title level={2} style={{ margin: 0, fontWeight: 800, color: '#1890ff', letterSpacing: '-1px' }}>DIGITAL CLINICAL FORM</Title>
          <Text style={{ fontSize: 12, color: '#556675' }}>Prior Authorization Readiness Record • Generation Date: {dayjs().format('MM/DD/YYYY HH:mm A')}</Text>
        </div>
        <div style={{ textAlign: 'right' }} className="no-print">
          <Tag color="blue" style={{ borderRadius: 4, padding: '4px 12px', fontWeight: 600 }}>CONFIDENTIAL MEDICAL RECORD</Tag>
        </div>
      </div>

      {/* Patient Header Card */}
      <div style={{ background: '#fff', padding: '24px', borderRadius: 12, border: '1px solid #e1e4e8', display: 'flex', alignItems: 'center', gap: 24, marginBottom: 24 }}>
        <Avatar size={64} style={{ backgroundColor: '#1890ff', borderRadius: 10, fontWeight: 800, color: '#fff', fontSize: 24 }}>{patient.first_name[0]}{patient.last_name[0]}</Avatar>
        <div>
          <Title level={3} style={{ margin: 0, fontWeight: 700 }}>{patient.first_name} {patient.last_name}</Title>
          <Space split={<Divider type="vertical" />} style={{ fontSize: 12, color: '#8c8c8c', marginTop: 4 }}>
            <span>Case ID: {patient.id}</span>
            <span>DOB: {dayjs(patient.date_of_birth).format('MM/DD/YYYY')}</span>
            <span>Gender: {patient.gender}</span>
            <span>Status: ACTIVE</span>
          </Space>
        </div>
      </div>

      <Space direction="vertical" style={{ width: '100%' }} size={24}>
        {/* Demographics */}
        <div>
          <Title level={5} style={{ marginBottom: 12, fontSize: 14, color: '#556675', textTransform: 'uppercase', letterSpacing: '1px' }}>1. Demographic & Personal Details</Title>
          <Row gutter={[12, 12]}>
            <Col span={6}><FieldCard label="First Name" value={patient.first_name} /></Col>
            <Col span={6}><FieldCard label="Last Name" value={patient.last_name} /></Col>
            <Col span={6}><FieldCard label="Date of Birth" value={patient.date_of_birth} /></Col>
            <Col span={6}><FieldCard label="Gender" value={patient.gender} /></Col>
            <Col span={6}><FieldCard label="Enrollment Date" value={patient.enrollment_date} /></Col>
            <Col span={6}><FieldCard label="Email" value={patient.email} /></Col>
            <Col span={6}><FieldCard label="Phone" value={patient.phone} /></Col>
            <Col span={6}><FieldCard label="SSN" value={patient.ssn_last4} /></Col>
          </Row>
        </div>

        {/* Coverage */}
        <div>
          <Title level={5} style={{ marginBottom: 12, fontSize: 14, color: '#556675', textTransform: 'uppercase', letterSpacing: '1px' }}>2. Payer & Coverage Information</Title>
          <Row gutter={[12, 12]}>
            <Col span={8}><FieldCard label="Insurance Provider" value={patient.insurance_provider} /></Col>
            <Col span={8}><FieldCard label="Plan Description" value={patient.insurance_plan} /></Col>
            <Col span={8}><FieldCard label="Member ID" value={patient.insurance_member_id} /></Col>
          </Row>
        </div>

        {/* Clinical */}
        <div>
          <Title level={5} style={{ marginBottom: 12, fontSize: 14, color: '#556675', textTransform: 'uppercase', letterSpacing: '1px' }}>3. Clinical Diagnosis & Regimen</Title>
          <div style={{ background: '#fff', padding: '20px', borderRadius: 12, border: '1px solid #e1e4e8' }}>
            <Row gutter={24}>
            <Col span={12}>
              <Text type="secondary" style={{ fontSize: 10, textTransform: 'uppercase' }}>Primary Diagnosis</Text>
              <div style={{ display: 'flex', alignItems: 'center', marginTop: 4 }}>
                <Text strong style={{ fontSize: 16, marginRight: 12 }}>{patient.diagnosis_description}</Text>
                <Tag 
                  style={{ 
                    backgroundColor: '#595959', 
                    color: '#fff', 
                    border: 'none', 
                    fontWeight: 700, 
                    padding: '2px 8px', 
                    borderRadius: 4,
                    fontFamily: 'monospace',
                    fontSize: 14
                  }}
                >
                  {patient.diagnosis_code}
                </Tag>
              </div>
            </Col>
            <Col span={12}>
              <Text type="secondary" style={{ fontSize: 10, textTransform: 'uppercase' }}>Secondary Diagnosis</Text>
              <div style={{ display: 'flex', alignItems: 'center', marginTop: 4 }}>
                <Text strong style={{ fontSize: 16, marginRight: 12 }}>Hypertension</Text>
                <Tag 
                  style={{ 
                    backgroundColor: '#595959', 
                    color: '#fff', 
                    border: 'none', 
                    fontWeight: 700, 
                    padding: '2px 8px', 
                    borderRadius: 4,
                    fontFamily: 'monospace',
                    fontSize: 14
                  }}
                >
                  I10
                </Tag>
              </div>
            </Col>
          </Row>
        </div>
      </div>
    </Space>

      <div style={{ marginTop: 60, paddingTop: 40, borderTop: '1px solid #eaeaea', textAlign: 'center' }}>
        <Text type="secondary" style={{ fontSize: 10 }}>Generated securely via Access Hub AI Clinical Layer • HIPAA Bound Document</Text>
      </div>

      <style>{`
        @media print {
          body { background: #fff !important; padding: 0; margin: 0; }
          .ant-avatar { -webkit-print-color-adjust: exact; }
          .ant-tag { -webkit-print-color-adjust: exact; }
          .no-print { display: none !important; }
        }
      `}</style>
    </div>
  );
};

export default PAReadinessPrintPage;
