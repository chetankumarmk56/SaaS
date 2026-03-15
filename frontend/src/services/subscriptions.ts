import { apiClient } from './api';

export interface SubscriptionCreateInput {
  tool_name: string;
  price: number;
  billing_cycle: 'monthly' | 'yearly';
  category?: string;
  renewal_date?: string;
}

export interface Subscription {
  id: number;
  user_id: number;
  tool_name: string;
  price: number;
  billing_cycle: string;
  category: string;
  renewal_date?: string;
  created_at: string;
}

export interface SubscriptionAnalytics {
  total_monthly_cost: number;
  total_yearly_cost: number;
  number_of_tools: number;
}

export interface SubscriptionInsights {
  most_expensive_tool: string | null;
  top_category: string | null;
  monthly_cost: number;
  yearly_cost: number;
  total_tools: number;
  recommendations: string[];
}

export interface UpcomingRenewal {
  tool_name: string;
  renewal_date: string;
}

export interface SubscriptionAdvisor {
  monthly_cost: number;
  yearly_cost: number;
  top_category: string | null;
  most_expensive_tool: string | null;
  recommendations: string[];
}

export const subscriptionService = {
  list: async () => {
    const response = await apiClient.get<Subscription[]>('/subscriptions');
    return response.data;
  },
  create: async (payload: SubscriptionCreateInput) => {
    const response = await apiClient.post<Subscription>('/subscriptions', payload);
    return response.data;
  },
  delete: async (id: number) => {
    await apiClient.delete(`/subscriptions/${id}`);
  },
  analytics: async () => {
    const response = await apiClient.get<SubscriptionAnalytics>('/subscriptions/analytics');
    return response.data;
  },
  insights: async () => {
    const response = await apiClient.get<SubscriptionInsights>('/subscriptions/insights');
    return response.data;
  },
  upcomingRenewals: async () => {
    const response = await apiClient.get<UpcomingRenewal[]>('/subscriptions/upcoming-renewals');
    return response.data;
  },
  advisor: async () => {
    const response = await apiClient.get<SubscriptionAdvisor>('/subscriptions/advisor');
    return response.data;
  },
  spendingTrend: async () => {
    const response = await apiClient.get<{ month: string; cost: number }[]>('/analytics/spending-trend');
    return response.data;
  },
};
