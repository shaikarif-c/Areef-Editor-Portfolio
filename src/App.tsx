/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {MotionConfig} from 'motion/react';
import {AboutSection} from './components/AboutSection';
import {EditorialQuote} from './components/EditorialQuote';
import {FooterSection} from './components/FooterSection';
import {HeroSection} from './components/HeroSection';
import {ScrollProgressBar} from './components/MotionPrimitives';
import {Navbar} from './components/Navbar';
import {ReviewsSection} from './components/ReviewsSection';
import {ToolkitSection} from './components/ToolkitSection';
import {WorksSection} from './components/WorksSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        <ScrollProgressBar />
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <WorksSection />
          <EditorialQuote />
          <ToolkitSection />
          <AboutSection />
          <ReviewsSection />
        </main>
        <FooterSection />
      </div>
    </MotionConfig>
  );
}
