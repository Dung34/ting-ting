export interface Bank {
  id: string;
  name: string;
  shortName: string;
  logo: string;
}

export interface CardData {
  recipientName: string;
  relationship: string;
  wishText: string;
  bankId: string;
  accountNumber: string;
  accountName: string;
  customQrUrl: string | null;
  themeColor: 'red' | 'gold' | 'cyan';
  mascotImageUrl: string | null;
}

export interface GeminiEditState {
  isEditing: boolean;
  prompt: string;
  originalImage: string | null;
  editedImage: string | null;
}
