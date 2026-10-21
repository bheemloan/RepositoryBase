"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface BlogSheetProps {
  className?: string;
}

// Finance demo blogs data
const financeBlogs = [
  {
    id: 1,
    title: "Personal Loan ke Fayde aur Nuksan",
    category: "Personal Loan",
    date: "Oct 15, 2026",
    readTime: "3 min read",
    snippet:
      "Jane kaise personal loan aapke emergency kharche aasaani se pure kar sakta hai.",
  },
  {
    id: 2,
    title: "Business Loan ke liye CIBIL Score kitna chahiye?",
    category: "Business Loan",
    date: "Oct 12, 2026",
    readTime: "4 min read",
    snippet:
      "Apne business ko grow karne ke liye best credit score ki jankari.",
  },
  {
    id: 3,
    title: "Home Loan Interest Rates 2026: Complete Guide",
    category: "Home Loan",
    date: "Oct 10, 2026",
    readTime: "5 min read",
    snippet:
      "Apne sapno ka ghar kharidne se pehle current interest rates ke baare me jane.",
  },
  {
    id: 4,
    title: "Gold Loan vs Personal Loan: Kaun sa behtar hai?",
    category: "Gold Loan",
    date: "Oct 08, 2026",
    readTime: "3 min read",
    snippet:
      "Low interest rate aur instant cash ke liye kaun sa option chunna chahiye.",
  },
  {
    id: 5,
    title: "CIBIL Score kaise improve karein?",
    category: "Credit Score",
    date: "Oct 05, 2026",
    readTime: "4 min read",
    snippet: "Aasan tarike jinse aap apna credit score 750+ le ja sakte hain.",
  },
  {
    id: 6,
    title: "Instant Loan Approval ke aasan tips",
    category: "Smart Finance",
    date: "Oct 02, 2026",
    readTime: "3 min read",
    snippet:
      "Loan application reject hone se bachane ke liye ye baatein dhyan rakhein.",
  },
  {
    id: 7,
    title: "Financial Planning: Emergency Fund kyu zaroori hai?",
    category: "Savings",
    date: "Sep 28, 2026",
    readTime: "5 min read",
    snippet: "Buri waqt ke liye paisa bachane ke smart aur asaan tarike.",
  },
];

export function BlogSheet({ className }: BlogSheetProps) {
  // Search query state
  const [searchQuery, setSearchQuery] = useState("");

  // Live filter blogs based on search query
  const filteredBlogs = financeBlogs.filter((blog) => {
    const query = searchQuery.toLowerCase();
    return (
      blog.title.toLowerCase().includes(query) ||
      blog.snippet.toLowerCase().includes(query) ||
      blog.category.toLowerCase().includes(query)
    );
  });

  return (
    <Sheet>
      <SheetTrigger
        className={`bg-transparent border-none shadow-none p-0 m-0 cursor-pointer text-left font-inherit text-inherit hover:bg-transparent ${className}`}
      >
        Blog
      </SheetTrigger>

      {/* Navbar gradient theme matching content */}
      <SheetContent
        side="right"
        className="w-[400px] sm:w-[540px] flex flex-col bg-gradient-to-br from-[#0a1535] via-[#0a2a4a] to-emerald-900 text-white border-l border-white/10 p-0 shadow-2xl"
      >
        {/* Header Section */}
        <SheetHeader className="p-6 border-b border-white/10 space-y-1">
          <SheetTitle className="text-xl font-bold text-white tracking-wide">
            Bheem Loan <span className="text-emerald-300">Blogs</span>
          </SheetTitle>
          <SheetDescription className="text-slate-300 text-xs">
            Finance, loans aur credit score se jude latest articles aur tips.
          </SheetDescription>
        </SheetHeader>

        {/* Search Bar & Cards Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Working Search Input */}
          <div className="space-y-2">
            <Label
              htmlFor="search-blog"
              className="text-xs text-slate-300 uppercase tracking-wider font-semibold"
            >
              Search Articles
            </Label>
            <div className="relative">
              <Input
                id="search-blog"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type loan, CIBIL, score, etc..."
                className="bg-white/10 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-300 focus:ring-emerald-300 rounded-lg pr-8"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Cards List Section */}
          <div className="space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
                Articles ({filteredBlogs.length})
              </h3>
              {searchQuery && (
                <span className="text-[11px] text-slate-300">
                  Showing results for &quot;{searchQuery}&quot;
                </span>
              )}
            </div>

            {/* Filtered Cards Render */}
            {filteredBlogs.length > 0 ? (
              filteredBlogs.map((blog) => (
                <div
                  key={blog.id}
                  className="group p-4 rounded-xl border border-white/10 bg-white/[0.04] transition-all duration-200 hover:border-emerald-300/50 hover:bg-emerald-400/10 cursor-pointer shadow-md"
                >
                  <div className="flex items-center justify-between text-[11px] text-emerald-300 mb-1 font-medium">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-900/60 border border-emerald-400/30">
                      {blog.category}
                    </span>
                    <span className="text-slate-400">{blog.readTime}</span>
                  </div>

                  <h4 className="font-semibold text-sm text-white group-hover:text-emerald-200 transition-colors line-clamp-1">
                    {blog.title}
                  </h4>

                  <p className="text-xs text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                    {blog.snippet}
                  </p>

                  <div className="mt-2.5 text-[10px] text-slate-400 flex items-center justify-between border-t border-white/5 pt-2">
                    <span>Published: {blog.date}</span>
                    <span className="text-emerald-300 font-medium group-hover:underline">
                      Read more →
                    </span>
                  </div>
                </div>
              ))
            ) : (
              // Empty State
              <div className="text-center py-8 px-4 rounded-xl border border-dashed border-white/10 bg-white/[0.02]">
                <p className="text-sm text-slate-300">Koi blog nahi mila!</p>
                <p className="text-xs text-slate-400 mt-1">
                  Kripya &quot;{searchQuery}&quot; ke alawa koi dusra term
                  search karein.
                </p>
                <Button
                  onClick={() => setSearchQuery("")}
                  variant="link"
                  className="text-emerald-300 text-xs mt-2"
                >
                  Clear Search
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Footer Section */}
        <SheetFooter className="p-4 border-t border-white/10 bg-[#0a1535]/80 flex items-center justify-end sm:justify-between">
          <span className="text-xs text-slate-400 hidden sm:inline">
            © 2026 Bheem Loan
          </span>
          <SheetClose asChild>
            <Button
              variant="outline"
              className="border-white/20 bg-white/10 text-white hover:bg-emerald-400/20 hover:text-emerald-200 hover:border-emerald-300 transition-all"
            >
              Close Panel
            </Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
