import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search } from "lucide-react"

export default function AuthorsPage() {
  return (
    <div className="container py-10">
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Historical Authors</h1>
          <p className="text-muted-foreground">
            Explore the scholars, scribes, and writers behind Korean historical texts
          </p>
        </div>

        <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search authors by name..." className="w-full pl-8" />
            </div>
          </div>
          <Select defaultValue="all">
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Periods</SelectItem>
              <SelectItem value="three-kingdoms">Three Kingdoms</SelectItem>
              <SelectItem value="unified-silla">Unified Silla</SelectItem>
              <SelectItem value="goryeo">Goryeo Dynasty</SelectItem>
              <SelectItem value="joseon">Joseon Dynasty</SelectItem>
              <SelectItem value="modern">Modern Era</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {authors.map((author) => (
            <Link
              key={author.id}
              href={`/authors/${author.id}`}
              className="group relative flex flex-col overflow-hidden rounded-lg border"
            >
              <div className="relative aspect-[4/3] bg-muted">
                <Image
                  src={author.image || "/placeholder.svg"}
                  alt={author.name}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-0 w-full p-4">
                  <div className="space-y-1 text-white">
                    <h3 className="font-bold">{author.name}</h3>
                    <p className="text-sm opacity-90">{author.period}</p>
                  </div>
                </div>
              </div>
              <div className="flex-1 p-4">
                <p className="line-clamp-3 text-sm text-muted-foreground">{author.bio}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {author.knownFor.slice(0, 2).map((work, index) => (
                    <span key={index} className="text-xs bg-muted px-2 py-1 rounded-full">
                      {work}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center space-x-2 py-8">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
            1
          </Button>
          <Button variant="outline" size="sm">
            2
          </Button>
          <Button variant="outline" size="sm">
            3
          </Button>
          <span>...</span>
          <Button variant="outline" size="sm">
            8
          </Button>
          <Button variant="outline" size="sm">
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}

// Sample data
const authors = [
  {
    id: "auth-001",
    name: "Kim Busik (김부식)",
    koreanName: "김부식",
    period: "Goryeo Dynasty, 1075-1151",
    image: "/placeholder.svg?height=400&width=600",
    bio: "Kim Busik was a Korean historian and government official during the Goryeo Dynasty. He is best known for compiling the Samguk Sagi (History of the Three Kingdoms), which is the oldest extant Korean history.",
    knownFor: ["Samguk Sagi", "Confucian Scholar", "Government Official"],
  },
  {
    id: "auth-002",
    name: "Iryeon (일연)",
    koreanName: "일연",
    period: "Goryeo Dynasty, 1206-1289",
    image: "/placeholder.svg?height=400&width=600",
    bio: "Iryeon was a Korean Buddhist monk and historian during the Goryeo Dynasty. He is known for compiling the Samguk Yusa, a collection of legends, folktales, and historical accounts relating to the Three Kingdoms of Korea.",
    knownFor: ["Samguk Yusa", "Buddhist Monk", "Historian"],
  },
  {
    id: "auth-003",
    name: "Sejong the Great (세종대왕)",
    koreanName: "세종대왕",
    period: "Joseon Dynasty, 1397-1450",
    image: "/placeholder.svg?height=400&width=600",
    bio: "King Sejong the Great was the fourth king of the Joseon Dynasty of Korea. He is best known for creating the Korean alphabet, Hangul. He also promoted science, technology, arts, and scholarship during his reign.",
    knownFor: ["Hunminjeongeum", "Hangul Creator", "Scientific Advancement"],
  },
  {
    id: "auth-004",
    name: "Heo Jun (허준)",
    koreanName: "허준",
    period: "Joseon Dynasty, 1539-1615",
    image: "/placeholder.svg?height=400&width=600",
    bio: "Heo Jun was a Korean royal physician during the Joseon Dynasty. He is known for his book Donguibogam, a comprehensive medical encyclopedia that is considered one of the classics of Korean medicine.",
    knownFor: ["Donguibogam", "Royal Physician", "Medical Scholar"],
  },
  {
    id: "auth-005",
    name: "Seo Geo-jeong (서거정)",
    koreanName: "서거정",
    period: "Joseon Dynasty, 1420-1488",
    image: "/placeholder.svg?height=400&width=600",
    bio: "Seo Geo-jeong was a Korean scholar-official, poet, and writer during the early Joseon Dynasty. He compiled the Dongguk Tonggam, a comprehensive history of Korea from ancient times to the early Joseon period.",
    knownFor: ["Dongguk Tonggam", "Poet", "Government Official"],
  },
  {
    id: "auth-006",
    name: "Yi Hwang (이황)",
    koreanName: "이황",
    period: "Joseon Dynasty, 1501-1570",
    image: "/placeholder.svg?height=400&width=600",
    bio: "Yi Hwang, also known by his pen name Toegye, was a Korean Confucian scholar and philosopher during the Joseon Dynasty. He is considered one of the most important Neo-Confucian thinkers in Korean history.",
    knownFor: ["Neo-Confucian Philosophy", "Ten Diagrams on Sage Learning", "Educational Reformer"],
  },
  {
    id: "auth-007",
    name: "Jeong Yak-yong (정약용)",
    koreanName: "정약용",
    period: "Joseon Dynasty, 1762-1836",
    image: "/placeholder.svg?height=400&width=600",
    bio: "Jeong Yak-yong, also known by his pen name Dasan, was a Korean philosopher, poet, and government official during the late Joseon Dynasty. He is known for his practical approach to Confucianism and his numerous writings on governance, economics, and social issues.",
    knownFor: ["Practical Learning", "Political Reform", "Encyclopedic Scholar"],
  },
  {
    id: "auth-008",
    name: "Kim Jeong-ho (김정호)",
    koreanName: "김정호",
    period: "Joseon Dynasty, c. 1804-1866",
    image: "/placeholder.svg?height=400&width=600",
    bio: "Kim Jeong-ho was a Korean geographer and cartographer during the late Joseon Dynasty. He is known for creating the Daedongyeojido, the most detailed map of Korea produced in the 19th century.",
    knownFor: ["Daedongyeojido", "Cartographer", "Geographer"],
  },
  {
    id: "auth-009",
    name: "Yu Giljun (유길준)",
    koreanName: "유길준",
    period: "Late Joseon to Korean Empire, 1856-1914",
    image: "/placeholder.svg?height=400&width=600",
    bio: "Yu Giljun was a Korean scholar, writer, and government official during the late Joseon Dynasty and Korean Empire period. He is known for writing Seoyugyeonmun (Observations on a Journey to the West), the first Korean travelogue about the Western world.",
    knownFor: ["Seoyugyeonmun", "Modernization Advocate", "Educational Reformer"],
  },
]
