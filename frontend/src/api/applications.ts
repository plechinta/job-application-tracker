import apiClient from './client';
import type { Application } from '../types/index';

export async function getApplications(): Promise<Application[]> {
    const response = await apiClient.get<Application[]>('/applications')
    return response.data
}

export async function createApplication(data: Omit<Application, '_id' | 'createdAt' | 'updatedAt'>): Promise<Application> {
    const response = await apiClient.post<Application>('/applications', data)
    return response.data
}

export async function updateApplication(id: string, data: Partial<Omit<Application, '_id' | 'createdAt' | 'updatedAt'>>): Promise<Application> {
    const response = await apiClient.put<Application>(`/applications/${id}`, data)
    return response.data
}

export async function deleteApplication(id: string): Promise<void> {
    await apiClient.delete(`/applications/${id}`)
    
}


