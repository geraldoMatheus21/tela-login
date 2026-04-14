export interface LoginFormData {
  email: string;
  password: string;
}

export interface LoginApiResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}