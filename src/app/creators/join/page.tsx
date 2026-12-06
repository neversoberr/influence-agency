import { redirect } from 'next/navigation';

export default function CreatorsJoinPage() {
  redirect('/register?role=INFLUENCER');
}
