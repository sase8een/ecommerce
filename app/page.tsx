import { createClient } from "@/utils/supabase/server";
import Link from "next/link";

export default async function Home() {
  const supabase = await createClient();

  const { data: products, error } = await supabase
    .from("products")
    .select("*")
    .eq("featured", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error loading products:", {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    });
  }

  return (
    <main className="min-h-screen bg-white text-zinc-900">
      {/* Header */}
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="text-2xl font-bold tracking-tight">
            ecommerce
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            <Link href="/" className="text-sm hover:text-zinc-500">
              Home
            </Link>
            <a href="#products" className="text-sm hover:text-zinc-500">
              Products
            </a>
            <a href="#categories" className="text-sm hover:text-zinc-500">
              Categories
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="rounded-full border border-zinc-300 px-4 py-2 text-sm hover:bg-zinc-100"
            >
              🔍 Search
            </button>

            <button
              type="button"
              className="rounded-full bg-zinc-900 px-4 py-2 text-sm text-white hover:bg-zinc-700"
            >
              🛒 Cart (0)
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-zinc-100">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-zinc-500">
              New Collection
            </p>

            <h1 className="max-w-xl text-5xl font-bold tracking-tight md:text-6xl">
              Everything you need, all in one place.
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-zinc-600">
              Discover quality products at great prices. Shop clothing,
              footwear, accessories and more.
            </p>

            <a
              href="#products"
              className="mt-8 inline-block rounded-full bg-zinc-900 px-7 py-3 font-medium text-white hover:bg-zinc-700"
            >
              Shop Now
            </a>
          </div>

          <div className="flex min-h-[350px] items-center justify-center rounded-3xl bg-white text-8xl shadow-sm">
            🛍️
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
            Browse
          </p>
          <h2 className="mt-2 text-3xl font-bold">Shop by category</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["👕", "Clothing"],
            ["👟", "Footwear"],
            ["🎒", "Bags"],
            ["⌚", "Accessories"],
          ].map(([icon, name]) => (
            <a
              key={name}
              href="#products"
              className="rounded-2xl border border-zinc-200 p-6 transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="text-4xl">{icon}</div>
              <h3 className="mt-4 font-semibold">{name}</h3>
              <p className="mt-1 text-sm text-zinc-500">
                Explore our {name.toLowerCase()}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="bg-zinc-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
              Featured
            </p>
            <h2 className="mt-2 text-3xl font-bold">Popular products</h2>
          </div>

          {!products || products.length === 0 ? (
            <p className="text-zinc-500">No products found.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <article
                  key={product.id}
                  className="overflow-hidden rounded-2xl border border-zinc-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <Link href={`/products/${product.slug}`} className="block">
                    <div className="flex h-64 items-center justify-center bg-zinc-100 text-7xl">
                      🛍️
                    </div>

                    <div className="p-5">
                      <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                        Product
                      </p>

                      <h3 className="mt-2 font-semibold">
                        {product.name}
                      </h3>

                      <p className="mt-2 text-sm text-zinc-500">
                        {product.description}
                      </p>

                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-lg font-bold">
                          ₹{Number(product.price).toLocaleString("en-IN")}
                        </span>

                        <span className="rounded-full bg-zinc-900 px-4 py-2 text-sm text-white">
                          View Product
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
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