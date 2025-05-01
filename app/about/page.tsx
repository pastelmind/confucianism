import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Users, MapPin, History, Mail } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="container py-10">
      <div className="space-y-10">
        <div className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">About the Archive</h1>
          <p className="max-w-[700px] text-muted-foreground md:text-xl">
            Preserving and providing access to Korea's rich literary and historical heritage
          </p>
        </div>

        <Tabs defaultValue="mission">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="mission">Our Mission</TabsTrigger>
            <TabsTrigger value="collection">The Collection</TabsTrigger>
            <TabsTrigger value="team">Our Team</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
          </TabsList>
          <TabsContent value="mission" className="space-y-6 pt-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 items-center">
              <div className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight">Our Mission</h2>
                <p className="text-muted-foreground">
                  The Korean Historical Records Database is dedicated to preserving, digitizing, and providing open
                  access to Korea's rich literary and historical heritage. Our mission is to make these invaluable
                  cultural resources accessible to scholars, students, and the general public worldwide.
                </p>
                <p className="text-muted-foreground">
                  We aim to create a comprehensive digital repository of Korean historical texts spanning from the Three
                  Kingdoms period to the modern era, accompanied by scholarly annotations, translations, and contextual
                  information to enhance understanding and appreciation of Korea's cultural legacy.
                </p>
                <div className="flex flex-col gap-2 min-[400px]:flex-row pt-4">
                  <Button asChild>
                    <Link href="/records">
                      <BookOpen className="mr-2 h-4 w-4" />
                      Explore Records
                    </Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/about/support">Support Our Work</Link>
                  </Button>
                </div>
              </div>
              <div className="relative aspect-video overflow-hidden rounded-xl border">
                <Image
                  src="/placeholder.svg?height=720&width=1280"
                  alt="Ancient Korean manuscript being digitized"
                  width={1280}
                  height={720}
                  className="object-cover"
                />
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3 pt-6">
              <Card>
                <CardHeader>
                  <BookOpen className="h-6 w-6 mb-2" />
                  <CardTitle>Preservation</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    We digitize and preserve fragile historical texts to ensure they remain accessible for future
                    generations, protecting Korea's literary heritage from physical deterioration and potential loss.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <Users className="h-6 w-6 mb-2" />
                  <CardTitle>Education</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    We provide educational resources and contextual information to help students, scholars, and the
                    general public understand and appreciate the significance of these historical texts.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <History className="h-6 w-6 mb-2" />
                  <CardTitle>Research</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    We support scholarly research by providing comprehensive search tools, accurate metadata, and
                    connections between related texts, authors, and historical contexts.
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="collection" className="space-y-6 pt-6">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">Our Collection</h2>
              <p className="text-muted-foreground">
                The Korean Historical Records Database houses a diverse collection of historical texts spanning over a
                millennium of Korean history. Our digital archive includes royal court records, historical chronicles,
                literary works, philosophical texts, medical treatises, and more.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-2">
                <div className="text-3xl font-bold">1,200+</div>
                <p className="text-sm text-muted-foreground">Historical texts</p>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold">500+</div>
                <p className="text-sm text-muted-foreground">Authors and scholars</p>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold">8</div>
                <p className="text-sm text-muted-foreground">Historical periods</p>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold">50,000+</div>
                <p className="text-sm text-muted-foreground">Pages digitized</p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 pt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Collection Highlights</CardTitle>
                  <CardDescription>Notable works in our digital archive</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <BookOpen className="mt-0.5 h-4 w-4 flex-shrink-0" />
                      <div>
                        <div className="font-medium">Samguk Sagi (삼국사기)</div>
                        <p className="text-sm text-muted-foreground">The oldest extant Korean history text</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <BookOpen className="mt-0.5 h-4 w-4 flex-shrink-0" />
                      <div>
                        <div className="font-medium">Hunminjeongeum Haerye (훈민정음 해례)</div>
                        <p className="text-sm text-muted-foreground">Explanation of the Korean alphabet creation</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <BookOpen className="mt-0.5 h-4 w-4 flex-shrink-0" />
                      <div>
                        <div className="font-medium">Donguibogam (동의보감)</div>
                        <p className="text-sm text-muted-foreground">Comprehensive medical encyclopedia</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <BookOpen className="mt-0.5 h-4 w-4 flex-shrink-0" />
                      <div>
                        <div className="font-medium">Seungjeongwon Ilgi (승정원일기)</div>
                        <p className="text-sm text-muted-foreground">Daily records of the Joseon royal court</p>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Collection Growth</CardTitle>
                  <CardDescription>Our ongoing digitization efforts</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Our collection continues to grow through partnerships with museums, libraries, universities, and
                    private collectors across Korea and internationally. Our digitization team works to add
                    approximately 100 new texts each year.
                  </p>
                  <p className="text-sm text-muted-foreground">Current digitization priorities include:</p>
                  <ul className="space-y-1 mt-2 text-sm text-muted-foreground">
                    <li>• Local and regional historical records</li>
                    <li>• Family genealogies and clan records</li>
                    <li>• Early modern transition documents (1876-1910)</li>
                    <li>• Personal diaries and correspondence</li>
                    <li>• Maps and geographical surveys</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="team" className="space-y-6 pt-6">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">Our Team</h2>
              <p className="text-muted-foreground">
                The Korean Historical Records Database is maintained by a dedicated team of historians, librarians,
                digital humanities specialists, and technology experts committed to preserving and sharing Korea's
                literary heritage.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {teamMembers.map((member) => (
                <Card key={member.name}>
                  <CardHeader className="pb-2">
                    <div className="relative w-full aspect-square overflow-hidden rounded-lg mb-4">
                      <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                    </div>
                    <CardTitle>{member.name}</CardTitle>
                    <CardDescription>{member.role}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{member.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="pt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Our Partners</CardTitle>
                  <CardDescription>Institutions we collaborate with</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {partners.map((partner) => (
                      <div key={partner.name} className="flex flex-col items-center text-center">
                        <div className="relative w-24 h-24 mb-2">
                          <Image
                            src={partner.logo || "/placeholder.svg"}
                            alt={partner.name}
                            fill
                            className="object-contain"
                          />
                        </div>
                        <div className="text-sm font-medium">{partner.name}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="contact" className="space-y-6 pt-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Us</CardTitle>
                  <CardDescription>Get in touch with our team</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 flex-shrink-0 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Email</div>
                      <p className="text-sm text-muted-foreground">info@koreanhistoricalrecords.org</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Address</div>
                      <p className="text-sm text-muted-foreground">
                        Korean Historical Records Center
                        <br />
                        123 Sejong-daero, Jongno-gu
                        <br />
                        Seoul, Republic of Korea, 03172
                      </p>
                    </div>
                  </div>
                  <div className="pt-4">
                    <Button asChild className="w-full">
                      <Link href="/contact">
                        <Mail className="mr-2 h-4 w-4" />
                        Send Message
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Visit Our Archives</CardTitle>
                  <CardDescription>Schedule a research visit</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    While our digital collection is accessible online, researchers can also visit our physical archives
                    by appointment to view original materials and work with our specialist team.
                  </p>
                  <div className="space-y-2">
                    <div className="font-medium">Opening Hours</div>
                    <p className="text-sm text-muted-foreground">
                      Monday - Friday: 9:00 AM - 5:00 PM
                      <br />
                      Saturday: 10:00 AM - 3:00 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                  <div className="pt-4">
                    <Button variant="outline" asChild className="w-full">
                      <Link href="/visit">Schedule a Visit</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  {faqs.map((faq, index) => (
                    <div key={index} className="space-y-2">
                      <h3 className="font-medium">{faq.question}</h3>
                      <p className="text-sm text-muted-foreground">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

// Sample data
const teamMembers = [
  {
    name: "Dr. Min-ji Kim",
    role: "Director & Chief Historian",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Dr. Kim specializes in Joseon Dynasty intellectual history and has led the archive since 2018. She previously worked at the National Museum of Korea and Seoul National University.",
  },
  {
    name: "Dr. Jae-sung Park",
    role: "Head of Digital Preservation",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Dr. Park oversees the digitization process and digital preservation strategies. He has a background in library science and digital humanities from Korea University.",
  },
  {
    name: "Dr. Soo-yeon Lee",
    role: "Senior Researcher",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Dr. Lee specializes in Three Kingdoms and Goryeo period texts. She has published extensively on early Korean historical chronicles and Buddhist manuscripts.",
  },
  {
    name: "Ji-hoon Choi",
    role: "Technical Director",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Ji-hoon leads the technical team responsible for the database architecture, search functionality, and web development. He has over 15 years of experience in digital archives.",
  },
  {
    name: "Dr. Yuna Kang",
    role: "Translation Coordinator",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Dr. Kang coordinates the translation of historical texts into modern Korean and English. She specializes in classical Chinese and early Korean literature.",
  },
  {
    name: "Hyun-woo Jeong",
    role: "Outreach & Education",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Hyun-woo develops educational programs and partnerships with schools, universities, and cultural institutions to promote the use of the archive for research and learning.",
  },
]

const partners = [
  {
    name: "National Museum of Korea",
    logo: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "Seoul National University",
    logo: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "Academy of Korean Studies",
    logo: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "National Library of Korea",
    logo: "/placeholder.svg?height=200&width=200",
  },
]

const faqs = [
  {
    question: "How can I access the full text of historical records?",
    answer:
      "All digitized texts in our collection are freely accessible through our website. Simply create a free account to access full-text views, downloads, and advanced search features.",
  },
  {
    question: "Are translations available for the historical texts?",
    answer:
      "Many texts have translations in modern Korean, and we are gradually adding English translations. Each record page indicates which translations are available.",
  },
  {
    question: "Can I contribute to the archive?",
    answer:
      "Yes! We welcome contributions from scholars, translators, and private collectors. Please contact us to discuss potential collaborations or donations.",
  },
  {
    question: "How do I cite materials from this database?",
    answer:
      "Each record has a suggested citation format available on its page. We follow international scholarly citation standards for digital archives.",
  },
  {
    question: "Is the database available for educational use?",
    answer:
      "Yes, we encourage educational use of our resources. Teachers and professors can request special access for classroom use and educational projects.",
  },
  {
    question: "How often is new content added?",
    answer:
      "We update the database with new content monthly. Major additions are announced on our homepage and through our newsletter.",
  },
]
