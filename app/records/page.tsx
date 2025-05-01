import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter } from "lucide-react"
import Link from "next/link"

export default function RecordsPage() {
  return (
    <div className="container py-10">
      <div className="flex flex-col space-y-4">
        <div className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Historical Records</h1>
          <p className="text-muted-foreground">
            Browse and search through our comprehensive collection of Korean historical records
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search by title, author, content..." className="w-full pl-8" />
            </div>
          </div>
          <div className="flex flex-col space-y-2 sm:flex-row sm:space-y-0 sm:space-x-2">
            <Select defaultValue="all">
              <SelectTrigger className="w-full sm:w-[150px]">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Periods</SelectItem>
                <SelectItem value="three-kingdoms">Three Kingdoms</SelectItem>
                <SelectItem value="goryeo">Goryeo Dynasty</SelectItem>
                <SelectItem value="joseon">Joseon Dynasty</SelectItem>
                <SelectItem value="modern">Modern Era</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger className="w-full sm:w-[150px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="manuscript">Manuscripts</SelectItem>
                <SelectItem value="book">Books</SelectItem>
                <SelectItem value="record">Official Records</SelectItem>
                <SelectItem value="letter">Letters</SelectItem>
                <SelectItem value="poetry">Poetry</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              More Filters
            </Button>
          </div>
        </div>

        {/* Results Count and Sort */}
        <div className="flex items-center justify-between pt-4">
          <p className="text-sm text-muted-foreground">Showing 1-20 of 1,245 records</p>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Sort by:</span>
            <Select defaultValue="relevance">
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Relevance" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Relevance</SelectItem>
                <SelectItem value="date-asc">Date (Oldest)</SelectItem>
                <SelectItem value="date-desc">Date (Newest)</SelectItem>
                <SelectItem value="title-asc">Title (A-Z)</SelectItem>
                <SelectItem value="title-desc">Title (Z-A)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid gap-4 pt-6 md:grid-cols-2 lg:grid-cols-3">
          {records.map((record) => (
            <Link
              key={record.id}
              href={`/records/${record.id}`}
              className="group flex flex-col space-y-2 rounded-lg border p-4 transition-colors hover:bg-muted/50"
            >
              <div className="space-y-1">
                <h3 className="font-semibold group-hover:underline">{record.title}</h3>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">{record.author}</p>
                  <span className="text-xs bg-muted px-2 py-1 rounded-full">{record.period}</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-3">{record.description}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {record.tags.map((tag, index) => (
                  <span key={index} className="text-xs bg-muted px-2 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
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
            62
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
const records = [
  {
    id: "rec-001",
    title: "Samguk Sagi (삼국사기)",
    author: "Kim Busik",
    period: "Goryeo Dynasty",
    description:
      "The oldest extant Korean history text, completed in 1145. It is a chronicle of the Three Kingdoms period of Korean history: Goguryeo, Baekje, and Silla.",
    tags: ["History", "Chronicle", "Three Kingdoms"],
  },
  {
    id: "rec-002",
    title: "Hunminjeongeum Haerye (훈민정음 해례)",
    author: "Sejong the Great and scholars",
    period: "Joseon Dynasty",
    description:
      "An explanation of the principles behind the creation of Hangul, the Korean alphabet. It was published in 1446 along with the Hunminjeongeum.",
    tags: ["Linguistics", "Alphabet", "Royal Publication"],
  },
  {
    id: "rec-003",
    title: "Dongguk Tonggam (동국통감)",
    author: "Seo Geo-jeong",
    period: "Joseon Dynasty",
    description: "A comprehensive history of Korea from ancient times to the early Joseon period, completed in 1485.",
    tags: ["History", "Chronicle"],
  },
  {
    id: "rec-004",
    title: "Seungjeongwon Ilgi (승정원일기)",
    author: "Royal Secretariat",
    period: "Joseon Dynasty",
    description:
      "The daily records of the Royal Secretariat of the Joseon Dynasty, spanning over 300 years from 1623 to 1910.",
    tags: ["Royal Records", "Daily Log", "Government"],
  },
  {
    id: "rec-005",
    title: "Donguibogam (동의보감)",
    author: "Heo Jun",
    period: "Joseon Dynasty",
    description:
      "A comprehensive medical encyclopedia compiled by the royal physician Heo Jun. Completed in 1613, it is considered one of the classics of Korean medicine.",
    tags: ["Medicine", "Encyclopedia", "Science"],
  },
  {
    id: "rec-006",
    title: "Jeungbo Munheon Bigo (증보문헌비고)",
    author: "Various scholars",
    period: "Late Joseon Dynasty",
    description:
      "An expanded encyclopedia of Korean knowledge, covering history, geography, and culture. Completed in the late 18th century.",
    tags: ["Encyclopedia", "Reference", "Culture"],
  },
  {
    id: "rec-007",
    title: "Samguk Yusa (삼국유사)",
    author: "Iryeon",
    period: "Goryeo Dynasty",
    description:
      "A collection of legends, folktales, and historical accounts relating to the Three Kingdoms of Korea, as well as other periods and states.",
    tags: ["History", "Folklore", "Buddhism"],
  },
  {
    id: "rec-008",
    title: "Goryeosa (고려사)",
    author: "Kim Jongseo and others",
    period: "Joseon Dynasty",
    description:
      "The official history of the Goryeo Dynasty, completed in 1451 during the reign of King Munjong of Joseon.",
    tags: ["History", "Chronicle", "Goryeo"],
  },
  {
    id: "rec-009",
    title: "Yongbieocheonga (용비어천가)",
    author: "Various scholars",
    period: "Joseon Dynasty",
    description:
      "An epic poem praising the founding of the Joseon Dynasty and its ancestral heritage. Composed in 1445 under King Sejong's direction.",
    tags: ["Poetry", "Royal Publication", "Hangul"],
  },
]
