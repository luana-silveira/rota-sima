// ================== VIEWS ==================
export enum AppView {
  HOME = "HOME",
  REGISTER = "REGISTER",
  QUESTIONNAIRE = "QUESTIONNAIRE",
  SUCCESS = "SUCCESS",
  ADMIN_LOGIN = "ADMIN_LOGIN",
  ADMIN_DASHBOARD = "ADMIN_DASHBOARD",
}

// ================== STATUS ==================
export enum TripStatus {
  PENDING = "PENDING",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
}

// ================== QUESTIONÁRIO ==================
export interface QuestionnaireAnswer {
  question: string;
  answer: string;
  created_at?: string;
}

// ================== PERFIL BASE ==================
export interface TripProfile {
  id: string | number;
  name: string;
  email: string;
  phone: string;
  destination: string;
  duration: string;
  tripType: string;
  tripFocus: string;
  selectedPackage: string;
  status?: TripStatus;
  created_at?: string;
}

// ================== PERFIL ADMIN ==================
export interface AdminClient extends TripProfile {
  questionnaireAnswers?: QuestionnaireAnswer[];
}
