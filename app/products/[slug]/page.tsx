import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import { notFound } from "next/navigation";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { slug } = await params;

  const supabase = await createClient();

  const { data: product, error } = await supabase
    .from("products")
    .select(`
      *,
      categories (
        id,
        name,
        slug
      )
    `)
    .eq("slug", slug)
    .single();

  if (error || !product) {
    console.error("Error loading product:", {
      message: error?.message,
      details: error?.details,
      hint: error?.hint,
      code: error?.code,
    });

    notFound();
  }

  return (
    <main className="min-h-screen bg-white text-zinc-900">
      {/* Header */}
      <header className="border-b border-zinc-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tight"
          >
            ecommerce
          </Link>

          <Link
            href="/"
            className="text-sm text-zinc-600 hover:text-zinc-900"
          >
            ← Continue Shopping
          </Link>
        </div>
      </header>

      {/* Product */}
      <section className="mx-auto max-w-7xl px-6 py-12 md:py-20">
        <div className="grid gap-12 md:grid-cols-2">
          {/* Product Image */}
          <div className="flex min-h-[400px] items-center justify-center rounded-3xl bg-zinc-100 text-9xl">
            🛍️
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
              {product.categories?.name ?? "Product"}
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
              {product.name}
            </h1>

            <p className="mt-6 text-3xl font-bold">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </p>

            <div className="my-8 h-px bg-zinc-200" />

            <p className="text-lg leading-8 text-zinc-600">
              {product.description}
            </p>

            {/* Stock */}
            <div className="mt-6">
              {product.stock > 0 ? (
                <p className="font-medium text-green-700">
                  ✓ In stock ({product.stock} available)
                </p>
              ) : (
                <p className="font-medium text-red-600">
                  Out of stock
                </p>
              )}
            </div>

            {/* Quantity + Cart */}
            {product.stock > 0 && (
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <div className="flex items-center rounded-full border border-zinc-300">
                  <button
                    type="button"
                    className="px-5 py-3 text-lg hover:bg-zinc-100"
                  >
                    −
                  </button>

                  <span className="px-4 font-medium">
                    1
                  </span>

                  <button
                    type="button"
                    className="px-5 py-3 text-lg hover:bg-zinc-100"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className="flex-1 rounded-full bg-zinc-900 px-8 py-3 font-medium text-white hover:bg-zinc-700"
                >
                  Add to Cart
                </button>
              </div>
            )}

            {/* Product details */}
            <div className="mt-10 rounded-2xl border border-zinc-200 p-6">
              <h2 className="font-semibold">
                Product Information
              </h2>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500">Category</dt>
                  <dd className="font-medium">
                    {product.categories?.name ?? "—"}
                  </dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500">Product ID</dt>
                  <dd className="font-medium">
                    #{product.id}
                  </dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500">Availability</dt>
                  <dd className="font-medium">
                    {product.stock > 0
                      ? "Available"
                      : "Unavailable"}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200">
        <div className="mx-auto max-w-7xl px-6 py-8 text-center text-sm text-zinc-500">
          © 2026 ecommerce. All rights reserved.
        </div>
      </footer>
    </main>
  );
}