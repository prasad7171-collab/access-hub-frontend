import React, { useState } from 'react';
import { 
  Table, 
  Card, 
  Typography, 
  Input, 
  Space, 
  Tag, 
  Breadcrumb,
  Select 
} from 'antd';
import { 
  SearchOutlined, 
  ArrowRightOutlined,
  FilterOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { usePatients } from '@/hooks/usePatients';
import dayjs from 'dayjs';

const { Title, Text } = Typography;

const PAReadinessPatientListPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const { data: patients, isLoading } = usePatients();

  const columns = [
    {
      title: 'PATIENT NAME',
      dataIndex: 'first_name',
      key: 'name',
      render: (_: any, record: any) => (
        <Space size={12}>
          <div style={{ backgroundColor: '#e6f7ff', color: '#1890ff', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 4, fontWeight: 700, fontSize: 11 }}>
            {record.first_name[0]}{record.last_name[0]}
          </div>
          <div>
            <div style={{ fontWeight: 600, color: '#1890ff', fontSize: 13 }}>{record.first_name} {record.last_name}</div>
            <div style={{ fontSize: 11, color: '#8c8c8c' }}>{record.id}</div>
          </div>
        </Space>
      ),
    },
    {
      title: 'GENDER',
      dataIndex: 'gender',
      key: 'gender',
      render: (text: string) => <Text style={{ fontSize: 13, color: '#595959' }}>{text}</Text>,
    },
    {
      title: 'INSURANCE',
      dataIndex: 'insurance_provider',
      key: 'plan',
      render: (_: any, record: any) => (
        <div>
          <div style={{ fontSize: 13, color: '#262626' }}>{record.insurance_provider}</div>
          <div style={{ fontSize: 11, color: '#8c8c8c' }}>{record.insurance_plan}</div>
        </div>
      ),
    },
    {
      title: 'ENROLLMENT DATE',
      dataIndex: 'enrollment_date',
      key: 'enrollment',
      render: (text: string) => <Text style={{ fontSize: 13, color: '#595959' }}>{dayjs(text).format('MM/DD/YYYY')}</Text>,
    },
    {
      title: 'STATUS',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        let color = 'default';
        if (status === 'active' || status === 'approved') color = 'success';
        if (status === 'pending') color = 'warning';
        if (status === 'under review') color = 'processing';
        return (
          <Tag color={color} style={{ borderRadius: 10, fontSize: 10, border: 'none', padding: '0 10px', fontWeight: 600 }}>
            {status.toUpperCase()}
          </Tag>
        );
      },
    },
    {
      title: 'ACTIONS',
      key: 'actions',
      align: 'right' as const,
      render: (_: any, record: any) => (
        <a 
          onClick={() => navigate(`/apps/hcp-connect/pa-readiness/patient/${record.id}`)}
          style={{ 
            fontSize: 12, 
            fontWeight: 600, 
            color: '#556675',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: 4,
            transition: 'all 0.3s'
          }}
          className="view-link"
        >
          Open Case <ArrowRightOutlined style={{ fontSize: 10 }} />
        </a>
      ),
    },
  ];

  const filteredData = patients?.filter(p => {
    const matchesSearch = `${p.first_name} ${p.last_name}`.toLowerCase().includes(searchText.toLowerCase()) ||
                         p.id.toLowerCase().includes(searchText.toLowerCase());
    const matchesStatus = statusFilter === 'all' || p.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', padding: '16px 40px' }}>
      <Breadcrumb items={[
        { title: <a onClick={() => navigate('/')}>Home</a> },
        { title: <a onClick={() => navigate('/apps/hcp-connect')}>HCP Connect</a> },
        { title: 'PA Readiness' },
      ]} style={{ marginBottom: 16 }} />

      <Title level={4} style={{ marginBottom: 4, fontWeight: 700 }}>PA Readiness Patients</Title>
      <Text type="secondary" style={{ display: 'block', marginBottom: 24, fontSize: 13 }}>Search and filter clinical records to verify Prior Authorization readiness.</Text>

      <Card bodyStyle={{ padding: '0' }} style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid #e1e4e8', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
        <div style={{ padding: '16px 24px', borderBottom: '1px solid #f0f0f0', background: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Input 
            placeholder="Search name or ID..." 
            prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />} 
            onChange={e => setSearchText(e.target.value)}
            style={{ width: 280, borderRadius: 6 }}
          />
          
          <Space>
            <Text style={{ fontSize: 13, color: '#8c8c8c' }}><FilterOutlined /> Filter by Status:</Text>
            <Select 
              defaultValue="all" 
              style={{ width: 140 }} 
              onChange={v => setStatusFilter(v)}
              options={[
                { value: 'all', label: 'All Status' },
                { value: 'active', label: 'Active' },
                { value: 'pending', label: 'Pending' },
                { value: 'approved', label: 'Approved' },
                { value: 'under review', label: 'Under Review' },
              ]}
            />
          </Space>
        </div>
        
        <Table 
          columns={columns} 
          dataSource={filteredData}
          loading={isLoading}
          rowKey="id"
          pagination={false}
          scroll={{ y: 'calc(100vh - 320px)' }}
          style={{ background: '#fff' }}
          className="clinical-table"
        />
      </Card>

      <style>{`
        .clinical-table .ant-table-thead > tr > th {
          background: #fff !important;
          color: #262626 !important;
          font-size: 11px !important;
          font-weight: 700 !important;
          letter-spacing: 0.5px !important;
          padding: 16px 24px !important;
          border-bottom: 2px solid #f0f0f0 !important;
        }
        .clinical-table .ant-table-tbody > tr > td {
          padding: 12px 24px !important;
          border-bottom: 1px solid #f7f9fb !important;
        }
        .clinical-table .ant-table-tbody > tr:hover > td {
          background: #fafafa !important;
        }
        .view-link:hover {
          color: #1890ff !important;
          text-decoration: underline !important;
        }
      `}</style>
    </div>
  );
};

export default PAReadinessPatientListPage;
