'use server';

/**
 * @fileOverview This file defines a Genkit flow to dynamically update the featured YouTube video URL.
 *
 * - updateFeaturedVideo - A function to update the featured video URL.
 * - UpdateFeaturedVideoInput - The input type for the updateFeaturedVideo function.
 * - UpdateFeaturedVideoOutput - The return type for the updateFeaturedVideo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const UpdateFeaturedVideoInputSchema = z.object({
  youtubeLink: z.string().describe('The YouTube video link to be featured.'),
});
export type UpdateFeaturedVideoInput = z.infer<typeof UpdateFeaturedVideoInputSchema>;

const UpdateFeaturedVideoOutputSchema = z.object({
  success: z.boolean().describe('Indicates if the video URL was successfully updated.'),
  message: z.string().describe('A message indicating the status of the update.'),
});
export type UpdateFeaturedVideoOutput = z.infer<typeof UpdateFeaturedVideoOutputSchema>;

export async function updateFeaturedVideo(input: UpdateFeaturedVideoInput): Promise<UpdateFeaturedVideoOutput> {
  return updateFeaturedVideoFlow(input);
}

const updateFeaturedVideoPrompt = ai.definePrompt({
  name: 'updateFeaturedVideoPrompt',
  input: {schema: UpdateFeaturedVideoInputSchema},
  output: {schema: UpdateFeaturedVideoOutputSchema},
  prompt: `You are responsible for updating the featured YouTube video URL on the Astra Collective portfolio website.

  The user will provide a YouTube link, and you should confirm that the link is valid and update the website's configuration with the new link.

  YouTube Link: {{{youtubeLink}}}

  Respond with a JSON object indicating the success status and a message.
  `,
});

const updateFeaturedVideoFlow = ai.defineFlow(
  {
    name: 'updateFeaturedVideoFlow',
    inputSchema: UpdateFeaturedVideoInputSchema,
    outputSchema: UpdateFeaturedVideoOutputSchema,
  },
  async input => {
    // In a real-world scenario, you would update a database or CMS here.
    // For this example, we'll just return a success message.
    try {
      const {output} = await updateFeaturedVideoPrompt(input);
      // Assuming the prompt returns a JSON object with success and message fields
      return output!;
    } catch (error: any) {
      console.error('Error updating featured video:', error);
      return {
        success: false,
        message: `Failed to update featured video: ${error.message ?? 'Unknown error'}`,
      };
    }
  }
);
