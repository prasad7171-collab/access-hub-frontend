// src/api/types.ts
// Shared TypeScript interfaces for AI Layer API responses

export interface AIRequest {
  service_id: string;
  entity_id: string;
  entity_type: string;
  context: Record<string, unknown>;
  programme_id?: string;
}

export interface AIResponse<T = unknown> {
  execution_id: string;
  service_id: string;
  entity_id: string;
  status: 'success' | 'error' | 'pending';
  result_type: 'score' | 'detection' | 'recommendation' | 'automation' | 'generation' | 'optimization' | 'analytics';
  result: T;
  confidence: number;
  explanation: string;
  execution_time_ms: number;
  schema_version: string;
  executed_at: string;
  engine: 'rules' | 'ml' | 'llm' | 'hybrid';
}

export interface AIService {
  service_id: string;
  app_name: string;
  module_key: string;
  display_name: string;
  description: string;
  category: 'SCORING' | 'DETECTION' | 'RECOMMENDATION' | 'GENERATION' | 'OPTIMIZATION' | 'ANALYTICS' | 'AUTOMATION';
  engine: string;
  enabled: boolean;
  result_type: string;
  config_table: string;
}

export interface Programme {
  id: string;
  name: string;
  code: string;
  active: boolean;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  size: number;
  has_more: boolean;
  next_cursor?: string;
}

export interface AIExecuteRequest {
  service_id: string;
  entity_id: string;
  entity_type: string;
  context: Record<string, unknown>;
  programme_id?: string;
}

export interface ProgrammeOverride {
  field: string;
  default_value: unknown;
  effective_value: unknown;
  programme_id: string;
}

// ─── Service Registry ────────────────────────────────────────

export interface ServiceRegistration {
  service_id: string;
  app_name: string;
  module_key: string;
  display_name: string;
  description: string | null;
  category: 'SCORING' | 'DETECTION' | 'RECOMMENDATION' | 'GENERATION' | 'OPTIMIZATION' | 'ANALYTICS' | 'AUTOMATION';
  execution_pattern: string;
  enabled: boolean;
  icon: string | null;
  created_at: string;
  updated_at: string;
}

export interface ServiceRegistrationListResponse {
  items: ServiceRegistration[];
  next_cursor: string | null;
  has_more: boolean;
}
