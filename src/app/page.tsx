import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import GallerySection from '@/components/GallerySection';
import LeaderboardSection from '@/components/LeaderboardSection';
import ManifestoSection from '@/components/ManifestoSection';
import ToolsSection from '@/components/ToolsSection';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import SlopEasterEgg from '@/components/SlopEasterEgg';

export const metadata: Metadata = {
  title: 'NoSlop - Stop Feeding the Slop Machine',
  description: 'Twitter/X is drowning in AI-generated garbage. We\'re here to flush it out. Deteksi konten AI slop, laporkan akun spam, dan kembalikan internet ke manusia.',
  keywords: ['anti-AI', 'slop', 'AI content', 'Twitter', 'X', 'AI detector', 'human content', 'anti-slop'],
  authors: [{ name: 'NoSlop' }],
  openGraph: {
    title: 'NoSlop - Stop Feeding the Slop Machine',
    description: 'Twitter/X is drowning in AI-generated garbage. We\'re here to flush it out.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Home() {
  return (
    <div className="scanlines noise">
      <CustomCursor />
      <SlopEasterEgg />
      <Navbar />
      <main>
        <HeroSection />
        <GallerySection />
        <LeaderboardSection />
        <ManifestoSection />
        <ToolsSection />
      </main>
      <Footer />
    </div>
  );
}
