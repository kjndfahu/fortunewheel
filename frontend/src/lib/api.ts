import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

const apiClient = axios.create({
  baseURL: `${API_URL}/api`,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => {
    console.log(`${response.config.method?.toUpperCase()} ${response.config.url}:`, response.status, response.data);
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export type WheelSegment = {
  id: number;
  label: string;
  prize: number;
};

export type SpinResult = {
  index: number;
  value: string;
  prize: number;
  balance: number;
};

export type SegmentsResponse = {
  segments: WheelSegment[];
  balance: number;
};

export type BalanceResponse = {
  balance: number;
};

export async function fetchSegments(): Promise<SegmentsResponse> {
  const { data } = await apiClient.get<SegmentsResponse>('/wheel/segments');
  return data;
}

export async function spinWheel(): Promise<SpinResult> {
  const { data } = await apiClient.post<SpinResult>('/wheel/spin');
  return data;
}

export async function getBalance(): Promise<BalanceResponse> {
  const { data } = await apiClient.get<BalanceResponse>('/wheel/balance');
  return data;
}
