import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, MapPin, User, Calendar, Download, Share, Bookmark, ArrowLeft } from "lucide-react"

export default function RecordDetailPage({ params }: { params: { id: string } }) {
  // In a real application, you would fetch the record data based on the ID
  // For this example, we'll use a mock record
  const record = {
    id: params.id,
    title: "Samguk Sagi (삼국사기)",
    originalTitle: "三國史記",
    author: "Kim Busik (김부식)",
    period: "Goryeo Dynasty, 1145 CE",
    location: "Gyeongju, Silla Kingdom (now South Korea)",
    description:
      "The Samguk Sagi is the oldest extant Korean history text. It was compiled by Kim Busik and a team of scholars by order of King Injong of Goryeo. The work covers the history of the Three Kingdoms of Korea: Goguryeo, Baekje, and Silla, from their legendary foundations to the unification of the peninsula under Silla in the 7th century. It is written in Classical Chinese, the written language of the educated elite in traditional Korea.",
    content:
      "The Samguk Sagi is divided into several sections: the Annals (본기, Bongi), containing the chronological records of events in the three kingdoms; the Monographs (지, Ji), covering various aspects of culture, economy, and geography; and the Biographies (열전, Yeoljeon), which contain the lives of important people.\n\nThe text begins with the founding myth of Gojoseon by Dangun in 2333 BCE and continues through the Three Kingdoms period, providing valuable insights into early Korean history, politics, and culture.",
    physicalDescription: "The original text consisted of 50 volumes  politics, and culture.",
    physicalDescription:
      "The original text consisted of 50 volumes in Classical Chinese. The surviving versions are later copies, as the original manuscript has been lost. The text is traditionally written on mulberry paper with brush and ink, bound in the traditional East Asian style.",
    preservation:
      "Several copies of the Samguk Sagi have been preserved in various archives and museums across Korea and Japan. The most complete version is housed in the National Museum of Korea in Seoul.",
    significance:
      "The Samguk Sagi is considered one of the most important historical documents for studying early Korean history. It provides crucial information about the Three Kingdoms period and serves as a foundation for understanding Korean cultural development.",
    relatedWorks: ["Samguk Yusa", "Goryeosa", "Jewang Ungi"],
    tags: ["History", "Chronicle", "Three Kingdoms", "Goryeo Dynasty", "Classical Chinese"],
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  }

  return (
    <div className="container py-10">
      <div className="mb-6">
        <Link href="/records" className="flex items-center text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Records
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-sm bg-muted px-2 py-1 rounded-full">{record.period}</span>
              <span className="text-sm bg-muted px-2 py-1 rounded-full">Historical Text</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">{record.title}</h1>
            <p className="text-xl text-muted-foreground">{record.originalTitle}</p>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <User className="h-4 w-4" />
              <span>Author: {record.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>Period: {record.period}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span>Location: {record.location}</span>
            </div>
          </div>

          <div className="relative aspect-video overflow-hidden rounded-lg border">
            <Image src={record.images[0] || "/placeholder.svg"} alt={record.title} fill className="object-cover" />
          </div>

          <Tabs defaultValue="overview">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="content">Content</TabsTrigger>
              <TabsTrigger value="images">Images</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="space-y-4 pt-4">
              <div className="prose max-w-none">
                <h3 className="text-xl font-semibold">Description</h3>
                <p>{record.description}</p>
                <h3 className="text-xl font-semibold">Significance</h3>
                <p>{record.significance}</p>
                <h3 className="text-xl font-semibold">Preservation</h3>
                <p>{record.preservation}</p>
              </div>
            </TabsContent>
            <TabsContent value="content" className="space-y-4 pt-4">
              <div className="prose max-w-none">
                <h3 className="text-xl font-semibold">Content</h3>
                <p className="whitespace-pre-line">{record.content}</p>
              </div>
            </TabsContent>
            <TabsContent value="images" className="pt-4">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {record.images.map((image, index) => (
                  <div key={index} className="relative aspect-square overflow-hidden rounded-lg border">
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`${record.title} - Image ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="details" className="space-y-4 pt-4">
              <div className="prose max-w-none">
                <h3 className="text-xl font-semibold">Physical Description</h3>
                <p>{record.physicalDescription}</p>
                <h3 className="text-xl font-semibold">Related Works</h3>
                <ul>
                  {record.relatedWorks.map((work, index) => (
                    <li key={index}>
                      <Link href={`/search?q=${encodeURIComponent(work)}`} className="text-primary hover:underline">
                        {work}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-6">
          <div className="rounded-lg border p-4">
            <h3 className="mb-4 text-lg font-semibold">Actions</h3>
            <div className="grid gap-2">
              <Button className="w-full justify-start">
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Share className="mr-2 h-4 w-4" />
                Share
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Bookmark className="mr-2 h-4 w-4" />
                Save to Collection
              </Button>
            </div>
          </div>

          <div className="rounded-lg border p-4">
            <h3 className="mb-4 text-lg font-semibold">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {record.tags.map((tag, index) => (
                <Link
                  key={index}
                  href={`/search?tag=${encodeURIComponent(tag)}`}
                  className="text-sm bg-muted hover:bg-muted/80 px-2 py-1 rounded-full"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-lg border p-4">
            <h3 className="mb-4 text-lg font-semibold">Related Records</h3>
            <div className="space-y-4">
              <Link href="/records/rec-007" className="flex items-start space-x-3 rounded-lg p-2 hover:bg-muted/50">
                <BookOpen className="mt-1 h-4 w-4 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-medium">Samguk Yusa (삼국유사)</h4>
                  <p className="text-xs text-muted-foreground">Iryeon, Goryeo Dynasty</p>
                </div>
              </Link>
              <Link href="/records/rec-008" className="flex items-start space-x-3 rounded-lg p-2 hover:bg-muted/50">
                <BookOpen className="mt-1 h-4 w-4 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-medium">Goryeosa (고려사)</h4>
                  <p className="text-xs text-muted-foreground">Kim Jongseo, Joseon Dynasty</p>
                </div>
              </Link>
              <Link href="/records/rec-009" className="flex items-start space-x-3 rounded-lg p-2 hover:bg-muted/50">
                <BookOpen className="mt-1 h-4 w-4 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-medium">Jewang Ungi (제왕운기)</h4>
                  <p className="text-xs text-muted-foreground">Yi Seunghyu, Goryeo Dynasty</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
