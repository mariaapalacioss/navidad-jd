import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import type { StopData } from '../../data/christmas';

interface CakeBoxStopProps {
  stop: StopData;
}

export function CakeBoxStop({ stop }: CakeBoxStopProps) {
  const [isBoxOpen, setIsBoxOpen] = useState(false);
  const order = stop.pickup ?? stop.cake;

  if (!order) {
    return null;
  }

  const orderDate = order.orderDate ?? order.pickupDate ?? '';

  return (
    <div className="space-y-5">
      <p className="text-center text-sm leading-relaxed text-[#795F53]">
        {stop.introNote}
      </p>

      <AnimatePresence mode="wait">
        {!isBoxOpen ? (
          <motion.button
            key="closed-cake-box"
            type="button"
            onClick={() => setIsBoxOpen(true)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16, scale: 0.95 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="mx-auto flex w-full max-w-sm flex-col items-center rounded-3xl border border-[#D9B68F]/70 bg-[#FFFDF8] px-6 py-8 text-center shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#AD3B49]"
          >
            <div className="relative flex flex-col items-center">
              <img
                src="/assets/illustrations/red-bow.svg"
                alt=""
                aria-hidden="true"
                className="sticker-shadow -mb-5 z-10 w-20"
              />
              <div className="h-6 w-48 rounded-t-xl border-2 border-[#D9B68F] bg-[#EAC8C7]/45" />
              <div className="flex h-24 w-44 flex-col items-center justify-center rounded-b-xl border-x-2 border-b-2 border-[#D9B68F] bg-[#FBF5E9]">
                <span className="font-serif-vintage text-base font-semibold text-[#AD3B49]">
                  {order.shopName}
                </span>
                <span className="font-handwriting text-sm text-[#977D70]">
                  Ya pedido para ti
                </span>
              </div>
            </div>

            <span className="font-serif-vintage mt-5 text-2xl font-semibold text-[#AD3B49]">
              Abrir mi sorpresa dulce
            </span>
          </motion.button>
        ) : (
          <motion.div
            key="opened-cake-box"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="scrapbook-card rounded-3xl p-5 sm:p-6"
          >
            <div className="flex flex-col items-center text-center">
              <motion.img
                src="/assets/illustrations/cheesecake.svg"
                alt="Dulce ilustrado en acuarela"
                initial={{ scale: 0.8, y: 10 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="sticker-shadow h-28 w-32 object-contain"
              />
              <h3 className="font-serif-vintage mt-2 text-2xl font-semibold text-[#AD3B49]">
                Tu pedido en Chök
              </h3>
              <p className="mt-1 text-sm text-[#795F53]">
                {order.shopName} · {order.address}
              </p>
            </div>

            <div className="mt-5 space-y-3 rounded-2xl bg-[#FBF5E9] p-4">
              <div className="flex items-start gap-2 text-[#AD3B49]">
                <ShoppingBag className="mt-0.5 h-4 w-4 shrink-0" />
                <p className="font-serif-vintage text-sm font-semibold leading-snug">
                  {order.fulfillmentSummary}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9B68F]/40 pb-2.5">
                <span className="text-xs tracking-wider text-[#977D70] uppercase">
                  Pedido para
                </span>
                <span className="font-serif-vintage text-base font-semibold text-[#AD3B49]">
                  {orderDate}
                </span>
              </div>
              <p className="text-xs text-[#977D70]">
                Referencia:{' '}
                <strong className="text-[#795F53]">
                  {order.orderReferencePlaceholder}
                </strong>
              </p>
              <ul className="space-y-2 text-sm text-[#795F53]">
                {order.pickupInstructions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#AD3B49]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}