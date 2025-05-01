import Link from "next/link"
import Image from "next/image"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section with Search */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-[#f8f5f0] border-b">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                Korean Historical Records Archive
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Explore thousands of historical Korean texts, manuscripts, and records spanning centuries of rich
                cultural heritage.
              </p>
            </div>
            <div className="w-full max-w-2xl space-y-2">
              <form className="flex w-full max-w-2xl items-center space-x-2">
                <div className="relative flex-1">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search by title, author, period, or keyword..."
                    className="w-full bg-white pl-8 rounded-lg border-gray-200"
                  />
                </div>
                <Button type="submit">Search</Button>
              </form>
              <p className="text-xs text-muted-foreground">
                Popular searches: Joseon Dynasty, Goryeo, Samguk Sagi, Hunminjeongeum
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="w-full py-12 md:py-16 lg:py-20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Featured Collections</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Discover our curated collections of significant historical texts and records
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3">
            {featuredCollections.map((collection, index) => (
              <Link
                key={index}
                href={collection.href}
                className="group relative overflow-hidden rounded-lg border bg-background p-2 transition-colors hover:bg-muted/50"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                  <Image
                    src={collection.image || "/placeholder.svg"}
                    alt={collection.title}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="pt-3">
                  <h3 className="font-semibold">{collection.title}</h3>
                  <p className="text-sm text-muted-foreground">{collection.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Historical Map Preview */}
      <section className="w-full py-12 md:py-16 lg:py-20 bg-[#f8f5f0]">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="space-y-4">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Interactive Map</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Explore the Geography of Korean Literature
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                Discover where historical texts were written, preserved, and discovered across the Korean peninsula
                throughout history.
              </p>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="/map">
                  <Button>Explore the Map</Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline">Learn More</Button>
                </Link>
              </div>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-xl border bg-white shadow-lg">
              <Link href="/map">
                <Image
                  src="/placeholder.svg?height=720&width=1280"
                  alt="Map of Korean Peninsula showing historical literary sites"
                  width={1280}
                  height={720}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                  <p className="text-white font-medium">Interactive map of historical literary sites</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Additions */}
      <section className="w-full py-12 md:py-16 lg:py-20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div className="space-y-1">
              <h2 className="text-3xl font-bold tracking-tighter">Recent Additions</h2>
              <p className="max-w-[600px] text-muted-foreground">
                Newly digitized and added historical records and manuscripts
              </p>
            </div>
            <Link href="/records">
              <Button variant="outline">View All Records</Button>
            </Link>
          </div>
          <div className="grid gap-6 pt-8 md:grid-cols-2 lg:grid-cols-3">
            {recentAdditions.map((record, index) => (
              <Link
                key={index}
                href={`/records/${record.id}`}
                className="group flex flex-col space-y-2 rounded-lg border p-4 transition-colors hover:bg-muted/50"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h3 className="font-semibold group-hover:underline">{record.title}</h3>
                    <p className="text-sm text-muted-foreground">{record.author}</p>
                  </div>
                  <div className="text-xs text-muted-foreground">{record.period}</div>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">{record.description}</p>
                <div className="flex items-center pt-2">
                  <span className="text-xs text-muted-foreground">Added {record.addedDate}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

// Sample data
const featuredCollections = [
  {
    title: "Joseon Dynasty Records",
    description: "Royal court records and literary works from 1392-1897",
    image: "/placeholder.svg?height=300&width=400",
    href: "/collections/joseon",
  },
  {
    title: "Buddhist Manuscripts",
    description: "Ancient Buddhist texts and temple records",
    image: "/placeholder.svg?height=300&width=400",
    href: "/collections/buddhist",
  },
  {
    title: "Early Modern Transition",
    description: "Records from the late 19th and early 20th centuries",
    image: "/placeholder.svg?height=300&width=400",
    href: "/collections/modern",
  },
]

const recentAdditions = [
  {
    id: "rec-001",
    title: "Samguk Sagi Manuscript",
    author: "Kim Busik",
    period: "Goryeo Dynasty",
    description: "A newly discovered partial manuscript of the Samguk Sagi, the oldest surviving Korean history text.",
    addedDate: "3 days ago",
  },
  {
    id: "rec-002",
    title: "Hunminjeongeum Haerye",
    author: "Sejong the Great and scholars",
    period: "Joseon Dynasty",
    description: "Explanatory text on the creation of the Korean alphabet, designated as a UNESCO Memory of the World.",
    addedDate: "1 week ago",
  },
  {
    id: "rec-003",
    title: "Dongguk Tonggam",
    author: "Seo Geo-jeong",
    period: "Joseon Dynasty",
    description: "Comprehensive history of Korea from ancient times to the early Joseon period.",
    addedDate: "2 weeks ago",
  },
  {
    id: "rec-004",
    title: "Seungjeongwon Ilgi",
    author: "Royal Secretariat",
    period: "Joseon Dynasty",
    description: "Daily records of the royal court of the Joseon Dynasty, spanning over 300 years.",
    addedDate: "3 weeks ago",
  },
  {
    id: "rec-005",
    title: "Donguibogam",
    author: "Heo Jun",
    period: "Joseon Dynasty",
    description: "Comprehensive medical encyclopedia and treasured medical text of traditional Korean medicine.",
    addedDate: "1 month ago",
  },
  {
    id: "rec-006",
    title: "Jeungbo Munheon Bigo",
    author: "Various scholars",
    period: "Late Joseon Dynasty",
    description: "Expanded encyclopedia of Korean knowledge, covering history, geography, and culture.",
    addedDate: "1 month ago",
  },
]
