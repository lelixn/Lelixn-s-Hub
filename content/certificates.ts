export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issuedAt: string;
  imagePath: string;
  credentialUrl?: string;
}

export const CERTIFICATES: Certificate[] = [];

