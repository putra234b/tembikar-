import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { MenuItem } from './data/menu';
import { useCart } from './hooks/useCart';
import { SplashLoader } from './components/SplashLoader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StorySection } from './components/StorySection';
import { MenuSection } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { FloatingControls } from './components/FloatingControls';
import { ItemModal } from './components/ItemModal';
import { CartDrawer } from './components/CartDrawer';

export default function App() {
  const {
    items,
    totalItems,
    totalPrice,
    addItem,
    updateQuantity,
    updateNote,
    removeItem,
    clearCart,
  } = useCart();

  const [cartOpen, setCartOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const handleOrderNow = useCallback(() => {
    if (totalItems > 0) {
      setCartOpen(true);
      return;
    }
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  }, [totalItems]);

  const handleQuickAdd = useCallback(
    (item: MenuItem) => {
      addItem(item, { quantity: 1 });
    },
    [addItem]
  );

  const getItemQuantityInCart = useCallback(
    (itemId: string) =>
      items
        .filter((entry) => entry.itemId === itemId)
        .reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B12]">
        <SplashLoader />

        <Navbar totalItems={totalItems} onOpenCart={() => setCartOpen(true)} />

        <main>
          <Hero totalItems={totalItems} onOrderNow={handleOrderNow} />
          <StorySection />
          <MenuSection
            onQuickAdd={handleQuickAdd}
            onSelectItem={setSelectedItem}
            getItemQuantityInCart={getItemQuantityInCart}
          />
          <GallerySection />
          <LocationSection />
        </main>

        <Footer />

        <FloatingControls hidden={cartOpen || Boolean(selectedItem)} />

        <ItemModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          onAdd={addItem}
        />

        <CartDrawer
          open={cartOpen}
          onClose={() => setCartOpen(false)}
          items={items}
          totalPrice={totalPrice}
          onUpdateQuantity={updateQuantity}
          onUpdateNote={updateNote}
          onRemoveItem={removeItem}
          onClearCart={clearCart}
        />
      </div>
    </MotionConfig>
  );
}
