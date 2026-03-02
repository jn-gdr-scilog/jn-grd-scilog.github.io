import { Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-gray-50 mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center space-y-4">
          <div className="text-sm text-gray-600">
            <p>© {new Date().getFullYear()} GDR Scilog. Tous droits réservés.</p>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm">
            <Mail className="w-4 h-4 text-gray-500" />
            <a 
              href="mailto:contact@gdr-scilog.fr"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              contact@gdr-scilog.fr
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}