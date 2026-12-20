import type { AuthResponse } from '../types/index';
import apiClient from './client';


export async function registerUser(name: string, email: string, password: string): Promise<AuthResponse> {
        const response = await apiClient.post<AuthResponse>('/auth/register', { 
            name, 
            email, 
            password })
        return response.data
}

export async function loginUser(email: string, password: string): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/login', {
        email,
        password
    })
    return response.data
}