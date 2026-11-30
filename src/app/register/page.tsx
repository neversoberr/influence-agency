import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { prisma } from '@/lib/db';
import bcrypt from 'bcryptjs';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('BRAND');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const existing = await prisma.user.findUnique({ where: { email } });
      if (existing) {
        setError('Email already registered');
        return;
      }

      const passwordHash = await bcrypt.hash(password, 10);

      const user = await prisma.user.create({
        data: {
          email,
          password: passwordHash,
          name,
          role: role as any,
        },
      });

      if (role === 'BRAND') {
        await prisma.brand.create({
          data: { userId: user.id, companyName: name || 'Unnamed Brand' },
        });
      } else if (role === 'INFLUENCER') {
        await prisma.influencer.create({
          data: {
            userId: user.id,
            stageName: name || 'New Creator',
            categories: [],
            totalFollowers: 0,
            availability: true,
          },
        });
      }

      router.push('/login');
    } catch {
      setError('Something went wrong');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-full max-w-md space-y-8 p-8 bg-white rounded-xl shadow-sm border border-slate-200">
        <div className="text-center">
          <div className="w-12 h-12 bg-sky-500 rounded-lg flex items-center justify-center text-white font-bold mx-auto mb-4">
            IA
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Create Account</h1>
          <p className="text-slate-600 mt-2">Join Influence Agency as a brand or creator</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600 border border-red-100">
              {error}
            </div>
          )}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <Input type="text" placeholder="Jane Smith" value={name} onChange={(e) => setName(e.target.value)} required className="w-full" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <Input type="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <Input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Account Type</label>
              <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 outline-none">
                <option value="BRAND">Brand / Advertiser</option>
                <option value="INFLUENCER">Influencer / Creator</option>
              </select>
            </div>
          </div>
          <Button type="submit" className="w-full bg-sky-600 text-white py-3 text-lg font-medium hover:bg-sky-700 transition disabled:opacity-70" disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </Button>
        </form>

        <p className="text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link href="/login" className="text-sky-600 hover:text-sky-500 font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}