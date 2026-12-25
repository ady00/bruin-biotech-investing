import { redirect } from 'next/navigation';

// The portfolio now lives on the Work page; this keeps old links working
export default function PitchesPage() {
  redirect('/our-work#portfolio');
}
