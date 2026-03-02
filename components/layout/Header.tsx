"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl md:text-2xl font-bold text-gray-900">
              GDR Scilog
            </span>
          </Link>
          
          <nav className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" asChild>
              <a
                href="https://gdr-gpl.cnrs.fr/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                Site officiel
                <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  )
}