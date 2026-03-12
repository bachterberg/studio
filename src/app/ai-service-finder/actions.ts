'use server';

import { identifyRelevantServices, IdentifyRelevantServicesOutput } from '@/ai/flows/ai-service-finder';
import { z } from 'zod';

const FormSchema = z.object({
    projectDescription: z.string().min(20, 'Please provide a more detailed description (at least 20 characters).'),
});

type FormState = {
    success: boolean;
    message?: string;
    data?: IdentifyRelevantServicesOutput;
}

export async function findRelevantServicesAction(
    prevState: FormState,
    formData: FormData,
): Promise<FormState> {
    const validatedFields = FormSchema.safeParse({
        projectDescription: formData.get('projectDescription'),
    });

    if (!validatedFields.success) {
        return {
            success: false,
            message: validatedFields.error.flatten().fieldErrors.projectDescription?.[0] || 'Invalid input.',
        };
    }

    try {
        const result = await identifyRelevantServices({ projectDescription: validatedFields.data.projectDescription });
        return { success: true, data: result };
    } catch (error) {
        console.error('Error calling AI service finder:', error);
        return { success: false, message: 'An unexpected error occurred. Please try again later.' };
    }
}
