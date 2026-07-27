/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SpecialtiesSection } from './components/SpecialtiesSection';
import { MenuSection } from './components/MenuSection';
import { VipSpaceGallery } from './components/VipSpaceGallery';
import { SeafoodLiveTank } from './components/SeafoodLiveTank';
import { ReviewsSection } from './components/ReviewsSection';
import { Footer } from './components/Footer';

import { ReservationModal } from './components/ReservationModal';
import { AiSommelierModal } from './components/AiSommelierModal';
import { PlannedMenuDrawer } from './components/PlannedMenuDrawer';

import { MenuCategory, MenuItem, AiSommelierResponse } from './types';
import { MENU_ITEMS } from './data/menuData';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('all');

  // Draft selected dishes state
  const [plannedDishes, setPlannedDishes] = useState<{ dishId: string; name: string; qty: number; price: number }[]>([
    {
      dishId: MENU_ITEMS[0].id,
      name: MENU_ITEMS[0].name,
      qty: 1,
      price: MENU_ITEMS[0].price,
    },
    {
      dishId: MENU_ITEMS[4].id, // Gà nướng lu
      name: MENU_ITEMS[4].name,
      qty: 1,
      price: MENU_ITEMS[4].price,
    },
  ]);

  // Modals state
  const [reservationOpen, setReservationOpen] = useState(false);
  const [reservationInitialData, setReservationInitialData] = useState<{
    branchId?: string;
    date?: string;
    guests?: number;
    initialMenuTitle?: string;
  }>({});

  const [aiSommelierOpen, setAiSommelierOpen] = useState(false);
  const [plannedMenuOpen, setPlannedMenuOpen] = useState(false);

  // Toggle dish in draft menu
  const handleToggleDishInPlan = (item: MenuItem) => {
    setPlannedDishes((prev) => {
      const exists = prev.find((p) => p.dishId === item.id);
      if (exists) {
        return prev.filter((p) => p.dishId !== item.id);
      } else {
        return [...prev, { dishId: item.id, name: item.name, qty: 1, price: item.price }];
      }
    });
  };

  const handleUpdateQty = (dishId: string, delta: number) => {
    setPlannedDishes((prev) =>
      prev
        .map((p) => {
          if (p.dishId === dishId) {
            const newQty = p.qty + delta;
            return newQty > 0 ? { ...p, qty: newQty } : null;
          }
          return p;
        })
        .filter(Boolean) as { dishId: string; name: string; qty: number; price: number }[]
    );
  };

  const handleRemoveDish = (dishId: string) => {
    setPlannedDishes((prev) => prev.filter((p) => p.dishId !== dishId));
  };

  const handleClearAllPlan = () => {
    setPlannedDishes([]);
  };

  // Open reservation modal
  const handleOpenReservationWithData = (data: { branchId?: string; date?: string; guests?: number }) => {
    setReservationInitialData(data);
    setReservationOpen(true);
  };

  // Apply AI Sommelier Recommendation
  const handleApplyAiRecommendationToReservation = (rec: AiSommelierResponse) => {
    setReservationInitialData({
      initialMenuTitle: rec.menuTitle,
    });
    setReservationOpen(true);
  };

  const scrollToMenuSection = () => {
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-500 selection:text-zinc-950">
      
      {/* Header */}
      <Header
        onOpenReservation={() => handleOpenReservationWithData({})}
        onOpenAiSommelier={() => setAiSommelierOpen(true)}
        onOpenPlannedMenu={() => setPlannedMenuOpen(true)}
        plannedCount={plannedDishes.reduce((acc, i) => acc + i.qty, 0)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Content Sections */}
      <main>
        <Hero
          onOpenReservationWithData={handleOpenReservationWithData}
          onOpenAiSommelier={() => setAiSommelierOpen(true)}
          onOpenMenu={scrollToMenuSection}
        />

        <SpecialtiesSection
          onSelectCategoryFilter={(cat) => setSelectedCategory(cat)}
        />

        <MenuSection
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          plannedDishes={plannedDishes}
          onToggleDishInPlan={handleToggleDishInPlan}
          onOpenAiSommelier={() => setAiSommelierOpen(true)}
        />

        <VipSpaceGallery
          onOpenReservation={() => handleOpenReservationWithData({})}
        />

        <SeafoodLiveTank
          onOpenReservation={() => handleOpenReservationWithData({})}
          onOpenMenu={scrollToMenuSection}
        />

        <ReviewsSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Drawers */}
      <ReservationModal
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
        initialData={reservationInitialData}
        plannedDishes={plannedDishes}
      />

      <AiSommelierModal
        isOpen={aiSommelierOpen}
        onClose={() => setAiSommelierOpen(false)}
        onApplyRecommendationToReservation={handleApplyAiRecommendationToReservation}
      />

      <PlannedMenuDrawer
        isOpen={plannedMenuOpen}
        onClose={() => setPlannedMenuOpen(false)}
        plannedDishes={plannedDishes}
        onUpdateQty={handleUpdateQty}
        onRemoveDish={handleRemoveDish}
        onClearAll={handleClearAllPlan}
        onProceedToReservation={() => setReservationOpen(true)}
      />

    </div>
  );
}
