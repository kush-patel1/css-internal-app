export interface Client {
  id: number;
  name: string;
  description: string;
  loanAmount: string;
  creditScore: string;
  documents: File[];
}