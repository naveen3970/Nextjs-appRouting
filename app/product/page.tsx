"use client";

import { useEffect, useState, useCallback } from "react";
import ProductCard from "../productCard/page";
import useStore from "@/store/store";
interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
  category: string;
  rating: { rate: number; count: number };
}

export default function ProductPage() {

  const [allProducts, setAllProducts] = useState<Product[]>([]);

  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const filters = useStore((state) => state.filters);
  const setSearchQuery = useStore((state) => state.setSearchQuery);
  const setCategory = useStore((state) => state.setCategory);
  const setPriceRange = useStore((state) => state.setPriceRange);
  const resetFilters = useStore((state) => state.resetFilters);

  const [minInput, setMinInput] = useState("");
  const [maxInput, setMaxInput] = useState("");
  const [currentPage, setCurrentPage] = useState(1);


  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const res = await fetch("/ApiGeneration/data");
        if (!res.ok) throw new Error("Failed to fetch products");
        const data: Product[] = await res.json();
        setAllProducts(data);

        const cats = [...new Set(data.map((p) => p.category))];
        setCategories(cats);
      } catch (err) {
        setError("Could not load products. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  const productsPerPage = 8
  const applyFilters = useCallback(() => {
    let result = [...allProducts];
    if (filters.searchQuery.trim()) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    if (filters.selectedCategory) {
      result = result.filter((p) => p.category === filters.selectedCategory);
    }
    if (filters.minPrice > 0) {
      result = result.filter((p) => p.price >= filters.minPrice);
    }
    if (filters.maxPrice > 0) {
      result = result.filter((p) => p.price <= filters.maxPrice);
    }

    switch (filters.sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      default:
        break;
    }

    setFilteredProducts(result);
  }, [allProducts, filters]);
  useEffect(() => {
    applyFilters();
  }, [applyFilters]);
  const handleApplyPrice = () => {
    const min = minInput ? parseFloat(minInput) : 0;
    const max = maxInput ? parseFloat(maxInput) : 0;
    setPriceRange(min, max);
  };
  const handleReset = () => {
    resetFilters();
    setMinInput("");
    setMaxInput("");
  };
  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const startIndex =
    (currentPage - 1) * productsPerPage;

  const paginatedProducts =
    filteredProducts.slice(
      startIndex,
      startIndex + productsPerPage
    );
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500" />
      </div>
    );
  }
  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-red-500 text-lg">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">

      <div className="bg-white shadow-sm py-6 px-4 mb-6  flex">
        <div className="flex  w-full">
          <div className="flex gap-3">

            <input
              type="text"
              placeholder="Search products "
              value={filters.searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-1/2 pl-10 pr-4 py-1 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700"
            />
            <select
              name="category"
              value={filters.selectedCategory}
              onChange={(e) => setCategory(e.target.value)}
              className="w-1/2 px-3 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer capitalize"
            >
              <option value="">category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
            <button
              onClick={handleReset}
              className=" pl-4 pr-4 py-2 bg-red-500  rounded-xl  focus:ring-2 focus:ring-white text-white"
            >
              Reset
            </button>
          </div>




        </div>
        <div className="">
          <div className="flex gap-2 ">
            <input
              type="number"
              placeholder="Min price range"
              value={minInput}
              onChange={(e) => setMinInput(e.target.value)}
              min="0"
              className=" w-2/4 border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
            />
            <input
              type="number"
              placeholder="Max price range"
              value={maxInput}
              onChange={(e) => setMaxInput(e.target.value)}
              min="0"
              className="w-2/4 border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
            />
            <button
              onClick={handleApplyPrice}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white text-sm py-2 rounded-lg"
            >
              Apply Price
            </button>
          </div>

          {(filters.minPrice > 0 || filters.maxPrice > 0) && (
            <p className="text-xs text-blue-600 mt-1">
              Active: ${filters.minPrice || "0"} – ${filters.maxPrice || "∞"}
            </p>
          )}
        </div>
      </div>




      <div className="px-4 flex flex-col md:flex-row gap-6">


        <main className="flex-1 ">

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4  gap-7  pb-15 flex items-center ">


            {paginatedProducts.length > 0 ? (
              paginatedProducts.map((product) => (


                <ProductCard
                  key={product.id}
                  data={product}
                />
              ))
            ) : (
              <h3>No Products Found</h3>
            )}
          </div>

          <div className="mt-2 flex gap-10 justify-center"
              >
              <button
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage(currentPage - 1)
              }
              >
              Prev
              </button>

            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                onClick={() =>
                  setCurrentPage(index + 1)
                }
              >
                {index + 1}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage(currentPage + 1)
              }
            >
              Next
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}