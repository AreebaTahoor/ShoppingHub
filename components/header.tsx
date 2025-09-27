"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Search, ShoppingCart, User, Heart, Menu, Phone, Mail, MapPin } from "lucide-react"
import Link from "next/link"

export function Header() {
  const [cartItems] = useState(3)

  return (
    <header className="border-b">
      {/* Top Bar */}
      <div className="bg-muted/50 py-2">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between text-sm">
            <div className="hidden md:flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>support@store.com</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span>Free shipping on orders over $50!</span>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Track Order</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="text-2xl font-bold">ShopHub</span>
            </Link>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input placeholder="Search for products..." className="pl-10 pr-4 py-3 w-full" />
                <Button className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8">Search</Button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Wishlist */}
              <Button variant="ghost" size="icon" className="hidden sm:flex">
                <Heart className="w-5 h-5" />
              </Button>

              {/* Cart */}
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="w-5 h-5" />
                {cartItems > 0 && (
                  <Badge className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center p-0 text-xs">
                    {cartItems}
                  </Badge>
                )}
              </Button>

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <User className="w-5 h-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile">Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/orders">Orders</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/wishlist">Wishlist</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Sign Out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Mobile Menu */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80">
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Categories</h3>
                      <div className="space-y-2">
                        <Link href="/category/electronics" className="block py-2 hover:text-primary">
                          Electronics
                        </Link>
                        <Link href="/category/fashion" className="block py-2 hover:text-primary">
                          Fashion
                        </Link>
                        <Link href="/category/home" className="block py-2 hover:text-primary">
                          Home & Garden
                        </Link>
                        <Link href="/category/sports" className="block py-2 hover:text-primary">
                          Sports
                        </Link>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Account</h3>
                      <div className="space-y-2">
                        <Link href="/login" className="block py-2 hover:text-primary">
                          Sign In
                        </Link>
                        <Link href="/register" className="block py-2 hover:text-primary">
                          Create Account
                        </Link>
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="border-t bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="hidden md:flex items-center gap-8 py-3">
            <Link href="/category/electronics" className="hover:text-primary transition-colors">
              Electronics
            </Link>
            <Link href="/category/fashion" className="hover:text-primary transition-colors">
              Fashion
            </Link>
            <Link href="/category/home" className="hover:text-primary transition-colors">
              Home & Garden
            </Link>
            <Link href="/category/sports" className="hover:text-primary transition-colors">
              Sports
            </Link>
            <Link href="/category/books" className="hover:text-primary transition-colors">
              Books
            </Link>
            <Link href="/category/beauty" className="hover:text-primary transition-colors">
              Beauty
            </Link>
            <Link href="/deals" className="text-red-600 font-semibold hover:text-red-700 transition-colors">
              🔥 Hot Deals
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
