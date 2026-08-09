"use client";

import { useCart } from "@/context/CartContext";

type Props = {
  id: number;
  name: string;
  price: number;
};

export default function AddToCartButton({
  id,
  name,
  price,
}: Props) {
  const { addToCart } = useCart();

  return (
    <button
      type="button"
      onClick={() =>
        addToCart({
          id,
          name,
          price,
          quantity: 1,
        })
      }
      className="flex-1 rounded-full bg-zinc-900 px-8 py-3 font-medium text-white hover:bg-zinc-700"
    >
      Add to Cart
    </button>
  );
}