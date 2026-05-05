"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  LogOut,
  Plus,
  Pencil,
  Trash2,
  X,
  Check,
  Tag,
  ShoppingBag,
  ChevronDown,
  ImageIcon,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Category {
  id: number;
  name: string;
  slug: string;
  image_url: string;
}

interface Product {
  id: number;
  name: string;
  slug: string;
  category: Category | null;
  price: string;
  description: string;
  image_url: string;
  badge: string;
  is_featured: boolean;
}

// ─── Slugify helper ───────────────────────────────────────────────────────────
function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// ─── Image Upload Field ───────────────────────────────────────────────────────
function ImageUploadField({
  currentUrl,
  onChange,
}: {
  currentUrl?: string;
  onChange: (file: File | null) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(currentUrl || null);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    onChange(file);
    if (file) setPreview(URL.createObjectURL(file));
  }

  return (
    <div>
      <label className="text-xs text-gray-400 mb-1 block">Product Image</label>
      <div
        onClick={() => inputRef.current?.click()}
        className="relative w-full h-32 bg-[#111] border border-dashed border-white/20 hover:border-purple-500 transition-colors cursor-pointer flex items-center justify-center overflow-hidden"
      >
        {preview ? (
          <>
            <Image src={preview} alt="Preview" fill sizes="400px" className="object-contain" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
              <span className="text-xs text-white">Change image</span>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center gap-1 text-gray-500">
            <ImageIcon size={24} />
            <span className="text-xs">Click to upload</span>
          </div>
        )}
      </div>
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
    </div>
  );
}

// ─── Small reusable components ────────────────────────────────────────────────
function Badge({ label }: { label: string }) {
  if (!label) return null;
  return (
    <span className="inline-block bg-purple-700/30 text-purple-300 text-xs px-2 py-0.5 rounded">
      {label}
    </span>
  );
}

function ConfirmModal({
  message,
  onConfirm,
  onCancel,
}: {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center px-4">
      <div className="bg-[#1a1a1a] border border-white/10 p-6 w-full max-w-sm">
        <p className="text-sm text-gray-200 mb-6">{message}</p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm border border-white/10 hover:border-white/30 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 text-sm bg-red-700 hover:bg-red-600 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Product Form Modal ───────────────────────────────────────────────────────
function ProductModal({
  initial,
  categories,
  onSave,
  onClose,
}: {
  initial?: Product;
  categories: Category[];
  onSave: (fd: FormData) => Promise<void>;
  onClose: () => void;
}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [categoryId, setCategoryId] = useState<string | number>(initial?.category?.id ?? "");
  const [price, setPrice] = useState(initial?.price ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [badge, setBadge] = useState(initial?.badge ?? "");
  const [isFeatured, setIsFeatured] = useState(initial?.is_featured ?? false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("name", name);
      fd.append("slug", slug);
      if (categoryId) fd.append("category_id", String(categoryId));
      fd.append("price", String(price));
      fd.append("description", description);
      fd.append("badge", badge);
      fd.append("is_featured", isFeatured ? "true" : "false");
      if (imageFile) fd.append("image", imageFile);
      await onSave(fd);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to save product.");
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-start justify-center px-4 py-8 overflow-y-auto">
      <div className="bg-[#1a1a1a] border border-white/10 w-full max-w-lg">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <h2 className="font-semibold text-sm tracking-wide">
            {initial ? "Edit Product" : "New Product"}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          {/* Name */}
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Product Name *</label>
            <input
              required
              value={name}
              onChange={(e) => { setName(e.target.value); if (!initial) setSlug(slugify(e.target.value)); }}
              className="w-full bg-[#111] border border-white/10 text-white px-3 py-2 text-sm focus:outline-none focus:border-purple-500"
            />
          </div>

          {/* Slug */}
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Slug *</label>
            <input
              required
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="w-full bg-[#111] border border-white/10 text-white px-3 py-2 text-sm focus:outline-none focus:border-purple-500 font-mono"
            />
          </div>

          {/* Category + Price row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Category</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full bg-[#111] border border-white/10 text-white px-3 py-2 text-sm focus:outline-none focus:border-purple-500 appearance-none"
              >
                <option value="">— None —</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Price (₦) *</label>
              <input
                required
                type="number"
                step="0.01"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full bg-[#111] border border-white/10 text-white px-3 py-2 text-sm focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          {/* Image upload */}
          <ImageUploadField currentUrl={initial?.image_url} onChange={setImageFile} />

          {/* Badge */}
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Badge (optional)</label>
            <input
              placeholder="New, Hot, Sale…"
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              className="w-full bg-[#111] border border-white/10 text-white px-3 py-2 text-sm focus:outline-none focus:border-purple-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#111] border border-white/10 text-white px-3 py-2 text-sm focus:outline-none focus:border-purple-500 resize-none"
            />
          </div>

          {/* Featured toggle */}
          <label className="flex items-center gap-3 cursor-pointer select-none">
            <div
              onClick={() => setIsFeatured((v) => !v)}
              className={`w-10 h-5 rounded-full transition-colors ${isFeatured ? "bg-purple-600" : "bg-white/10"} relative`}
            >
              <span
                className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${isFeatured ? "translate-x-5" : "translate-x-0.5"}`}
              />
            </div>
            <span className="text-sm text-gray-300">Featured product</span>
          </label>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <div className="flex gap-3 justify-end pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm border border-white/10 hover:border-white/30 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 text-sm bg-purple-700 hover:bg-purple-600 disabled:opacity-50 transition-colors flex items-center gap-2"
            >
              <Check size={14} />
              {saving ? "Saving…" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const router = useRouter();
  const [tab, setTab] = useState<"products" | "categories">("products");

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const [productModal, setProductModal] = useState<{
    open: boolean;
    editing?: Product;
  }>({ open: false });

  const [deleteConfirm, setDeleteConfirm] = useState<{
    type: "product" | "category";
    id: number;
    name: string;
  } | null>(null);

  const [newCategory, setNewCategory] = useState({ name: "", slug: "" });
  const [catImageFile, setCatImageFile] = useState<File | null>(null);
  const [savingCat, setSavingCat] = useState(false);
  const [catError, setCatError] = useState("");

  // ── Fetch ──────────────────────────────────────────────────────────────────
  const fetchAll = useCallback(async () => {
    setLoading(true);
    const [pRes, cRes] = await Promise.all([
      fetch("/api/admin/products"),
      fetch("/api/admin/categories"),
    ]);
    const [pData, cData] = await Promise.all([pRes.json(), cRes.json()]);
    setProducts(pData);
    setCategories(cData);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  // ── Auth ───────────────────────────────────────────────────────────────────
  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin-panel/login");
  }

  // ── Products CRUD ──────────────────────────────────────────────────────────
  async function saveProduct(fd: FormData) {
    const editing = productModal.editing;
    const url = editing ? `/api/admin/products/${editing.id}` : "/api/admin/products";
    const method = editing ? "PUT" : "POST";
    const res = await fetch(url, { method, body: fd });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(JSON.stringify(err));
    }
    setProductModal({ open: false });
    fetchAll();
  }

  async function deleteProduct(id: number) {
    await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    setDeleteConfirm(null);
    fetchAll();
  }

  // ── Categories CRUD ────────────────────────────────────────────────────────
  async function addCategory(e: React.FormEvent) {
    e.preventDefault();
    setSavingCat(true);
    setCatError("");
    const fd = new FormData();
    fd.append("name", newCategory.name);
    fd.append("slug", newCategory.slug);
    if (catImageFile) fd.append("image", catImageFile);
    const res = await fetch("/api/admin/categories", { method: "POST", body: fd });
    if (!res.ok) {
      const err = await res.json();
      setCatError(JSON.stringify(err));
    } else {
      setNewCategory({ name: "", slug: "" });
      setCatImageFile(null);
      fetchAll();
    }
    setSavingCat(false);
  }

  async function deleteCategory(id: number) {
    await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
    setDeleteConfirm(null);
    fetchAll();
  }

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-[#141414] border-b border-white/10 px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Image
            src="/images/logo.png"
            alt="Vicou's Luxury"
            width={110}
            height={34}
            className="object-contain"
          />
          <span className="hidden sm:inline text-xs text-gray-500 border-l border-white/10 pl-4 tracking-widest uppercase">
            Admin Panel
          </span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors"
        >
          <LogOut size={16} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </header>

      <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Products", value: products.length, icon: ShoppingBag },
            { label: "Featured", value: products.filter((p) => p.is_featured).length, icon: Tag },
            { label: "Categories", value: categories.length, icon: ChevronDown },
            {
              label: "With Badge",
              value: products.filter((p) => p.badge).length,
              icon: Tag,
            },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="bg-[#1a1a1a] border border-white/10 p-4">
              <div className="flex items-center gap-2 text-gray-400 text-xs mb-2">
                <Icon size={14} />
                {label}
              </div>
              <div className="text-2xl font-semibold">{value}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 border-b border-white/10">
          {(["products", "categories"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2.5 text-sm tracking-wide capitalize transition-colors border-b-2 -mb-px ${
                tab === t
                  ? "border-purple-500 text-white"
                  : "border-transparent text-gray-400 hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20 text-gray-500 text-sm">
            Loading…
          </div>
        ) : tab === "products" ? (
          // ── Products Tab ──────────────────────────────────────────────────
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold tracking-wide text-gray-300">
                {products.length} product{products.length !== 1 ? "s" : ""}
              </h2>
              <button
                onClick={() => setProductModal({ open: true })}
                className="flex items-center gap-2 bg-purple-700 hover:bg-purple-600 px-4 py-2 text-sm transition-colors"
              >
                <Plus size={15} />
                Add Product
              </button>
            </div>

            {products.length === 0 ? (
              <div className="text-gray-500 text-sm py-12 text-center">
                No products yet. Add your first one!
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-gray-400 text-xs uppercase tracking-wider">
                      <th className="text-left pb-3 pr-4">Product</th>
                      <th className="text-left pb-3 pr-4">Category</th>
                      <th className="text-left pb-3 pr-4">Price</th>
                      <th className="text-left pb-3 pr-4">Badge</th>
                      <th className="text-left pb-3 pr-4">Featured</th>
                      <th className="text-left pb-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-3">
                            <div className="relative w-10 h-10 shrink-0 bg-[#1c1c1c] overflow-hidden">
                              {p.image_url ? (
                                <Image
                                  src={p.image_url}
                                  alt={p.name}
                                  fill
                                  sizes="40px"
                                  className="object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-600">
                                  <ImageIcon size={14} />
                                </div>
                              )}
                            </div>
                            <div>
                              <div className="font-medium text-white">{p.name}</div>
                              <div className="text-xs text-gray-500 font-mono">{p.slug}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 pr-4 text-gray-300">
                          {p.category?.name ?? <span className="text-gray-600">—</span>}
                        </td>
                        <td className="py-3 pr-4 text-gray-300">
                          ₦{Number(p.price).toLocaleString()}
                        </td>
                        <td className="py-3 pr-4">
                          <Badge label={p.badge} />
                        </td>
                        <td className="py-3 pr-4">
                          {p.is_featured ? (
                            <span className="text-purple-400 text-xs">✓ Yes</span>
                          ) : (
                            <span className="text-gray-600 text-xs">No</span>
                          )}
                        </td>
                        <td className="py-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setProductModal({ open: true, editing: p })}
                              className="text-gray-400 hover:text-white transition-colors"
                              title="Edit"
                            >
                              <Pencil size={15} />
                            </button>
                            <button
                              onClick={() =>
                                setDeleteConfirm({ type: "product", id: p.id, name: p.name })
                              }
                              className="text-gray-400 hover:text-red-400 transition-colors"
                              title="Delete"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          // ── Categories Tab ────────────────────────────────────────────────
          <div>
            {/* Add category form */}
            <div className="bg-[#1a1a1a] border border-white/10 p-5 mb-6">
              <h3 className="text-sm font-semibold mb-4">Add New Category</h3>
              <form onSubmit={addCategory} className="flex flex-col gap-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Name *</label>
                    <input
                      required
                      value={newCategory.name}
                      onChange={(e) => {
                        const name = e.target.value;
                        setNewCategory((p) => ({ ...p, name, slug: slugify(name) }));
                      }}
                      className="w-full bg-[#111] border border-white/10 text-white px-3 py-2 text-sm focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Slug *</label>
                    <input
                      required
                      value={newCategory.slug}
                      onChange={(e) => setNewCategory((p) => ({ ...p, slug: e.target.value }))}
                      className="w-full bg-[#111] border border-white/10 text-white px-3 py-2 text-sm focus:outline-none focus:border-purple-500 font-mono"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">Category Image</label>
                  <label className="flex items-center gap-3 cursor-pointer w-fit">
                    <div className="relative w-16 h-16 bg-[#111] border border-dashed border-white/20 hover:border-purple-500 transition-colors overflow-hidden flex items-center justify-center">
                      {catImageFile ? (
                        <Image src={URL.createObjectURL(catImageFile)} alt="Preview" fill sizes="64px" className="object-cover" />
                      ) : (
                        <ImageIcon size={20} className="text-gray-600" />
                      )}
                    </div>
                    <span className="text-xs text-gray-400">{catImageFile ? catImageFile.name : "Choose image…"}</span>
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => setCatImageFile(e.target.files?.[0] ?? null)} />
                  </label>
                </div>
                {catError && <p className="text-red-400 text-xs">{catError}</p>}
                <div className="flex justify-end">
                  <button type="submit" disabled={savingCat} className="flex items-center gap-2 bg-purple-700 hover:bg-purple-600 disabled:opacity-50 px-4 py-2 text-sm transition-colors">
                    <Plus size={14} />
                    {savingCat ? "Adding…" : "Add Category"}
                  </button>
                </div>
              </form>
            </div>

            {/* Category list */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="bg-[#1a1a1a] border border-white/10 flex items-center gap-4 p-4"
                >
                  <div className="relative w-12 h-12 shrink-0 bg-[#111] overflow-hidden">
                    {cat.image_url ? (
                      <Image src={cat.image_url} alt={cat.name} fill sizes="48px" className="object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-600">
                        <ImageIcon size={16} />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-white truncate">{cat.name}</div>
                    <div className="text-xs text-gray-500 font-mono truncate">{cat.slug}</div>
                  </div>
                  <button
                    onClick={() =>
                      setDeleteConfirm({ type: "category", id: cat.id, name: cat.name })
                    }
                    className="text-gray-500 hover:text-red-400 transition-colors shrink-0"
                    title="Delete"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
              {categories.length === 0 && (
                <p className="col-span-3 text-gray-500 text-sm py-6">
                  No categories yet. Add one above.
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Product modal */}
      {productModal.open && (
        <ProductModal
          initial={productModal.editing}
          categories={categories}
          onSave={saveProduct}
          onClose={() => setProductModal({ open: false })}
        />
      )}

      {/* Delete confirm */}
      {deleteConfirm && (
        <ConfirmModal
          message={`Delete "${deleteConfirm.name}"? This cannot be undone.`}
          onConfirm={() =>
            deleteConfirm.type === "product"
              ? deleteProduct(deleteConfirm.id)
              : deleteCategory(deleteConfirm.id)
          }
          onCancel={() => setDeleteConfirm(null)}
        />
      )}
    </div>
  );
}
