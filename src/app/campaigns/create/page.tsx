import { prisma } from '@/lib/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { campaignSchema } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Form, FormField, FormLabel, FormInput, FormTextarea, FormSelect, FormMessage } from '@/components/ui/form';

export default async function CreateCampaignPage() {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== 'BRAND') {
    redirect('/login');
  }

  const brand = await prisma.brand.findUnique({
    where: { userId: (session.user as any).id },
  });

  if (!brand) redirect('/brands');

  const influencers = await prisma.influencer.findMany({
    where: { availability: true },
    select: { id: true, stageName: true, totalFollowers: true, categories: true },
    orderBy: { totalFollowers: 'desc' },
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <a href="/campaigns" className="text-slate-600 hover:text-sky-600">
              ← Back to Campaigns
            </a>
            <Button className="bg-sky-600 text-white px-6 py-2 text-sm font-medium hover:bg-sky-700 transition">
              Create Campaign
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-8">Create New Campaign</h1>

        <Form className="space-y-8 bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField>
              <FormLabel>Campaign Title</FormLabel>
              <FormInput placeholder="e.g. Spring 2024 Fashion Launch" required />
              <FormMessage>This field is required</FormMessage>
            </FormField>

            <FormField>
              <FormLabel>Status</FormLabel>
              <FormSelect required>
                <option value="DRAFT">Draft</option>
                <option value="ACTIVE">Active</option>
              </FormSelect>
              <FormMessage>Please select a status</FormMessage>
            </FormField>

            <FormField>
              <FormLabel>Budget (USD)</FormLabel>
              <FormInput type="number" placeholder="0.00" required />
              <FormMessage>Budget must be a positive number</FormMessage>
            </FormField>

            <FormField>
              <FormLabel>Currency</FormLabel>
              <FormSelect>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
              </FormSelect>
            </FormField>

            <FormField>
              <FormLabel>Start Date</FormLabel>
              <FormInput type="date" />
            </FormField>

            <FormField>
              <FormLabel>End Date</FormLabel>
              <FormInput type="date" />
            </FormField>

            <FormField>
              <FormLabel>Deliverables Due Date</FormLabel>
              <FormInput type="date" />
            </FormField>
          </div>

          <FormField>
            <FormLabel>Description</FormLabel>
            <FormTextarea placeholder="Describe your campaign goals and requirements..." />
          </FormField>

          <FormField>
            <FormLabel>Campaign Brief</FormLabel>
            <FormTextarea placeholder="Detailed brief for influencers including deliverables, timeline, and expectations..." />
          </FormField>

          <div className="md:grid md:grid-cols-2 gap-6">
            <div>
              <FormLabel className="mb-2">Select Influencers</FormLabel>
              <div className="space-y-2">
                {influencers.map((inf) => (
                  <div key={inf.id} className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 cursor-pointer transition">
                    <input type="checkbox" className="text-sky-600 focus:ring-sky-500" />
                    <div className="flex-1">
                      <div className="font-medium text-slate-900">{inf.stageName}</div>
                      <div className="text-sm text-slate-500">{inf.totalFollowers.toLocaleString()} followers • {inf.categories.join(', ')}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Button type="submit" className="w-full bg-sky-600 text-white py-3 text-lg font-medium hover:bg-sky-700 transition">
            Create Campaign
          </Button>
        </Form>
      </div>
    </div>
  );
}