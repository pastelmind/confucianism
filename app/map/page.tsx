"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, MapPin, Info } from "lucide-react"

export default function MapPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("all")
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null)

  // In a real application, you would filter locations based on period and region
  const filteredLocations = historicalLocations

  const handleLocationClick = (locationId: string) => {
    setSelectedLocation(locationId === selectedLocation ? null : locationId)
  }

  const selectedLocationData = selectedLocation ? historicalLocations.find((loc) => loc.id === selectedLocation) : null

  return (
    <div className="container py-10">
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Historical Map</h1>
          <p className="text-muted-foreground">
            Explore the geographical context of Korean historical texts and their origins
          </p>
        </div>

        <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-4">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Select Period" />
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
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Select Region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Regions</SelectItem>
              <SelectItem value="north">Northern Region</SelectItem>
              <SelectItem value="central">Central Region</SelectItem>
              <SelectItem value="south">Southern Region</SelectItem>
              <SelectItem value="east">Eastern Region</SelectItem>
              <SelectItem value="west">Western Region</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
          <div className="relative rounded-lg border bg-background overflow-hidden">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/placeholder.svg?height=900&width=1200"
                alt="Map of Korean Peninsula"
                fill
                className="object-cover"
              />

              {/* Map Markers */}
              {filteredLocations.map((location) => (
                <button
                  key={location.id}
                  className={`absolute rounded-full border-2 transition-all ${
                    selectedLocation === location.id
                      ? "bg-primary border-primary-foreground h-6 w-6 z-10"
                      : "bg-muted border-background h-4 w-4 hover:bg-primary/80"
                  }`}
                  style={{
                    left: `${location.position.x}%`,
                    top: `${location.position.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                  onClick={() => handleLocationClick(location.id)}
                  aria-label={location.name}
                >
                  <span className="sr-only">{location.name}</span>
                </button>
              ))}
            </div>

            <div className="p-4 border-t bg-background">
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  Showing {filteredLocations.length} historical locations
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <div className="h-3 w-3 rounded-full bg-primary"></div>
                    <span className="text-xs">Major Sites</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="h-3 w-3 rounded-full bg-muted"></div>
                    <span className="text-xs">Minor Sites</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {selectedLocationData ? (
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle>{selectedLocationData.name}</CardTitle>
                    <Button variant="ghost" size="icon" onClick={() => setSelectedLocation(null)} className="h-6 w-6">
                      <span className="sr-only">Close</span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                      >
                        <path d="M18 6 6 18" />
                        <path d="m6 6 12 12" />
                      </svg>
                    </Button>
                  </div>
                  <CardDescription>{selectedLocationData.period}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm">{selectedLocationData.description}</p>

                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Notable Texts:</h4>
                    <ul className="space-y-2">
                      {selectedLocationData.texts.map((text, index) => (
                        <li key={index}>
                          <Link
                            href={`/records/${text.id}`}
                            className="flex items-start space-x-2 rounded-md p-2 text-sm hover:bg-muted"
                          >
                            <BookOpen className="mt-0.5 h-4 w-4 flex-shrink-0" />
                            <div>
                              <div className="font-medium">{text.title}</div>
                              <div className="text-xs text-muted-foreground">{text.author}</div>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button asChild className="w-full">
                    <Link href={`/locations/${selectedLocationData.id}`}>
                      <Info className="mr-2 h-4 w-4" />
                      View Full Details
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle>Location Information</CardTitle>
                  <CardDescription>Select a location on the map to view details</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex h-[200px] items-center justify-center rounded-md border border-dashed">
                    <div className="flex flex-col items-center gap-1 text-center">
                      <MapPin className="h-10 w-10 text-muted-foreground/50" />
                      <h3 className="text-lg font-medium">No location selected</h3>
                      <p className="text-sm text-muted-foreground">Click on a marker to view information</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Legend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-red-500"></div>
                      <span className="text-sm">Goryeo Sites</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-blue-500"></div>
                      <span className="text-sm">Joseon Sites</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-green-500"></div>
                      <span className="text-sm">Three Kingdoms</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                      <span className="text-sm">Modern Era</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Site Types:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4" />
                        <span className="text-sm">Libraries</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4"
                        >
                          <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z" />
                          <path d="m3 9 2.45-4.9A2 2 0 0 1 7.24 3h9.52a2 2 0 0 1 1.8 1.1L21 9" />
                          <path d="M12 3v6" />
                        </svg>
                        <span className="text-sm">Archives</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4"
                        >
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                        </svg>
                        <span className="text-sm">Royal Courts</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4"
                        >
                          <path d="M3 21h18" />
                          <path d="M5 21V7l8-4v18" />
                          <path d="M19 21V11l-6-4" />
                          <path d="M9 9h1" />
                          <path d="M9 13h1" />
                          <path d="M9 17h1" />
                        </svg>
                        <span className="text-sm">Temples</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

// Sample data
const historicalLocations = [
  {
    id: "loc-001",
    name: "Gyeongju (경주)",
    period: "Silla Kingdom / Unified Silla",
    position: { x: 75, y: 65 },
    description:
      "The capital of the Silla Kingdom for nearly a millennium. Gyeongju was a center of learning and culture, where many important historical texts were written and preserved.",
    texts: [
      { id: "rec-001", title: "Samguk Sagi", author: "Kim Busik" },
      { id: "rec-007", title: "Samguk Yusa", author: "Iryeon" },
    ],
  },
  {
    id: "loc-002",
    name: "Gaeseong (개성)",
    period: "Goryeo Dynasty",
    position: { x: 30, y: 25 },
    description:
      "The capital of the Goryeo Dynasty for almost 500 years. Gaeseong was a major center for the production and preservation of historical texts and Buddhist scriptures.",
    texts: [
      { id: "rec-003", title: "Dongguk Tonggam", author: "Seo Geo-jeong" },
      { id: "rec-008", title: "Goryeosa", author: "Kim Jongseo and others" },
    ],
  },
  {
    id: "loc-003",
    name: "Hanyang/Seoul (한양/서울)",
    period: "Joseon Dynasty",
    position: { x: 40, y: 35 },
    description:
      "The capital of the Joseon Dynasty and modern Korea. Seoul was the center of government and scholarship where many of the most important Korean historical texts were written and stored.",
    texts: [
      { id: "rec-002", title: "Hunminjeongeum Haerye", author: "Sejong the Great and scholars" },
      { id: "rec-004", title: "Seungjeongwon Ilgi", author: "Royal Secretariat" },
      { id: "rec-005", title: "Donguibogam", author: "Heo Jun" },
    ],
  },
  {
    id: "loc-004",
    name: "Pyongyang (평양)",
    period: "Goguryeo Kingdom",
    position: { x: 25, y: 15 },
    description:
      "The capital of Goguryeo, one of the Three Kingdoms. Pyongyang was an important center of culture and learning in ancient Korea.",
    texts: [
      { id: "rec-010", title: "Goguryeo Royal Annals", author: "Various court historians" },
      { id: "rec-011", title: "Hwanjo Sillok", author: "Unknown" },
    ],
  },
  {
    id: "loc-005",
    name: "Buyeo (부여)",
    period: "Baekje Kingdom",
    position: { x: 35, y: 55 },
    description:
      "The capital of Baekje, one of the Three Kingdoms. Buyeo was known for its cultural achievements and international connections.",
    texts: [
      { id: "rec-012", title: "Baekje Records", author: "Various scholars" },
      { id: "rec-013", title: "Seodong Yo", author: "Unknown" },
    ],
  },
  {
    id: "loc-006",
    name: "Andong (안동)",
    period: "Joseon Dynasty",
    position: { x: 65, y: 50 },
    description:
      "A major center of Neo-Confucian scholarship during the Joseon Dynasty. Many important scholarly works and family records were produced and preserved here.",
    texts: [
      { id: "rec-014", title: "Toegye's Writings", author: "Yi Hwang (Toegye)" },
      { id: "rec-015", title: "Andong Clan Records", author: "Various scholars" },
    ],
  },
  {
    id: "loc-007",
    name: "Jeonju (전주)",
    period: "Joseon Dynasty",
    position: { x: 40, y: 70 },
    description:
      "The ancestral home of the Joseon royal family. Jeonju was an important regional center for scholarship and the preservation of historical records.",
    texts: [
      { id: "rec-016", title: "Jeonju Lee Clan Records", author: "Various scholars" },
      { id: "rec-017", title: "Honam Geographical Records", author: "Unknown" },
    ],
  },
  {
    id: "loc-008",
    name: "Ganghwa Island (강화도)",
    period: "Goryeo and Joseon Dynasties",
    position: { x: 20, y: 30 },
    description:
      "A strategic island that served as a temporary capital during Mongol invasions. Many important texts were hidden and preserved here during times of war.",
    texts: [
      { id: "rec-018", title: "Tripitaka Koreana", author: "Various Buddhist monks" },
      { id: "rec-019", title: "Ganghwa Treaty Records", author: "Various officials" },
    ],
  },
]
