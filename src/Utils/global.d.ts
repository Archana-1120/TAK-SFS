export {};

declare global {
  interface Window {
    APP_CONFIG: {
      API_URL: string;
      LOGIN_URL: string;
    };
  }
}
