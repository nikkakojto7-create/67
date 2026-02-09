export type PaymentMethodType = 'monobank' | 'usdt';

export interface PaymentMethod {
  id: PaymentMethodType;
  name: string;
  icon: string;
  currency: string;
  color: string;
}

export interface PaymentDetails {
  steamId: string;
  amount: number;
  method: PaymentMethodType | null;
}

export interface User {
  id: number;
  username: string;
  email: string;
  steam_id?: string;
  discord_id?: string;
  created_at: string;
}

export type DonationStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export enum Step {
  SELECT_METHOD = 0,
  INPUT_DATA = 1,
  PAYMENT_PROCESS = 2,
  SHOP = 3,
  MONEY_FOR_VIDEO = 4,
  PAYMENT_CONFIRMATION = 5,
  PRIVACY = 6,
  OFFER = 7,
  RULES = 8,
  LOGIN = 9,
  REGISTER = 10,
  CABINET = 11,
  ADMIN = 99,
  FORGOT_PASSWORD = 12,
  RESET_PASSWORD = 13,
}