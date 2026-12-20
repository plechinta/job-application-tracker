export type ApplicationStatus = 'Applied' | 'Interview' | 'Offer' | 'Rejected';
export interface Application {
    _id: string;
    company: string;
    position: string;
    status: ApplicationStatus;
    createdAt: string;
    updatedAt: string;
    location?: string; 
    salary?: string; 
    jobUrl?: string; 
    notes?: string;
}

export interface AuthResponse { 
    _id: string;
    name: string;
    email: string;
    token: string;
}