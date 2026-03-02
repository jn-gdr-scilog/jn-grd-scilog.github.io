import Link from "next/link"
import { getEditions } from "@/lib/editions"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Calendar, MapPin } from "lucide-react"
import { getEditionsFromGitHub } from "@/lib/editions"

export async function EditionsList() {
  const editions = [...(await getEditions()), ...(await getEditionsFromGitHub())]

  if (editions.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
        <p className="text-gray-600">Les éditions seront annoncées prochainement.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-8">
      {editions.map((edition) => (
        <Link
          key={edition.year}
          href={edition.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group"
        >
          <Card className="h-full transition-all hover:shadow-lg hover:border-gray-900">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-3xl font-bold group-hover:text-gray-600 transition-colors">
                    {edition.year}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-1 mt-2">
                    <MapPin className="w-4 h-4" />
                    {edition.location}
                  </CardDescription>
                </div>
                <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-gray-900 transition-colors" />
              </div>
            </CardHeader>
            
            <CardContent>
              {edition.dates && (
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                  <Calendar className="w-4 h-4" />
                  {edition.dates}
                </div>
              )}
              
              {edition.theme && (
                <Badge variant="outline" className="text-xs">
                  {edition.theme}
                </Badge>
              )}
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}