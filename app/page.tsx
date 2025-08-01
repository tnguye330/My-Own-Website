"use client"

import { Suspense, useState } from "react"
import { Canvas } from "@react-three/fiber"
import { Float, Environment, Box, Torus, Octahedron, Dodecahedron, Icosahedron } from "@react-three/drei"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Menu, X, ArrowRight, Mail, Github, Linkedin, ExternalLink } from "lucide-react"
import Image from "next/image"

export default function Component() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-6">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-yellow-400">
            TOMNGUYEN.DESIGN
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-white hover:bg-white/10"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-black/80 backdrop-blur-lg p-6 rounded-b-2xl">
            <div className="flex flex-col space-y-4">
              <a href="#work" className="text-xl font-bold hover:text-pink-400 transition-colors">
                Work
              </a>
              <a href="#about" className="text-xl font-bold hover:text-pink-400 transition-colors">
                About
              </a>
              <a href="#contact" className="text-xl font-bold hover:text-pink-400 transition-colors">
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section with 3D Objects */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <Canvas camera={{ position: [0, 0, 5] }}>
            <Suspense fallback={null}>
              <Environment preset="night" />
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} />

              <Float speed={2} rotationIntensity={1} floatIntensity={2}>
                <Box args={[1.8, 1.8, 1.8]} position={[-3, 2, -2]} rotation={[0.5, 0.5, 0]}>
                  <meshStandardMaterial color="#ff0080" metalness={0.8} roughness={0.2} />
                </Box>
              </Float>

              <Float speed={1.5} rotationIntensity={2} floatIntensity={1}>
                <Torus args={[1.2, 0.3, 8, 16]} position={[3, -1, -1]} rotation={[0, 0, 0.5]}>
                  <meshStandardMaterial color="#c0c0c0" metalness={1} roughness={0.1} />
                </Torus>
              </Float>

              <Float speed={3} rotationIntensity={1.5} floatIntensity={3}>
                <Torus args={[0.8, 0.2, 6, 12]} position={[2, 2, -3]} rotation={[1, 0, 0]}>
                  <meshStandardMaterial color="#ffd700" metalness={1} roughness={0.05} />
                </Torus>
              </Float>

              <Float speed={2.5} rotationIntensity={0.5} floatIntensity={2}>
                <Octahedron args={[1.2]} position={[-2, -2, -1]} rotation={[0.3, 0.3, 0.3]}>
                  <meshStandardMaterial color="#00ff88" metalness={0.7} roughness={0.3} />
                </Octahedron>
              </Float>

              <Float speed={1.8} rotationIntensity={1.2} floatIntensity={1.5}>
                <Dodecahedron args={[0.9]} position={[1, -3, -2]} rotation={[0.2, 0.8, 0.1]}>
                  <meshStandardMaterial color="#ff4400" metalness={0.6} roughness={0.4} />
                </Dodecahedron>
              </Float>

              <Float speed={2.2} rotationIntensity={0.8} floatIntensity={2.5}>
                <Torus args={[1.5, 0.4, 6, 16]} position={[-1, 3, -4]} rotation={[0.8, 0.2, 0.5]}>
                  <meshStandardMaterial color="#b8860b" metalness={1} roughness={0.08} />
                </Torus>
              </Float>

              <Float speed={1.2} rotationIntensity={2.5} floatIntensity={1.8}>
                <Icosahedron args={[0.8]} position={[4, 1, -3]} rotation={[0.5, 1.2, 0.3]}>
                  <meshStandardMaterial color="#ffff00" metalness={0.9} roughness={0.15} />
                </Icosahedron>
              </Float>
            </Suspense>
          </Canvas>
        </div>

        <div className="relative z-10 text-center px-6">
          <h1 className="text-6xl md:text-8xl font-black mb-6 text-white leading-tight">
            TOM
            <br />
            NGUYEN
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-2xl mx-auto">
            Crafting bold digital experiences with playful interactions and stunning visuals
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold px-8 py-4 rounded-full text-lg"
          >
            View My Work <ArrowRight className="ml-2" />
          </Button>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black mb-16 text-center text-white">SELECTED WORK</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-transparent border-2 border-white/20 hover:border-white/40 overflow-hidden group hover:scale-105 transition-all duration-300">
              <div className="relative h-64 bg-gradient-to-br from-pink-400 to-purple-600">
                <Image
                  src="/placeholder.svg?height=300&width=500"
                  alt="Project 1"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex gap-2 mb-3">
                  <Badge className="bg-pink-500/20 text-pink-300 border-pink-500/30">UI/UX</Badge>
                  <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">Branding</Badge>
                </div>
                <h3 className="text-2xl font-bold mb-2 text-white">Vibrant App Design</h3>
                <p className="text-gray-300 mb-4">
                  A bold mobile app interface with playful animations and vibrant color schemes.
                </p>
                <Button variant="ghost" className="text-white hover:text-gray-300 p-0">
                  View Project <ExternalLink className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-transparent border-2 border-white/20 hover:border-white/40 overflow-hidden group hover:scale-105 transition-all duration-300">
              <div className="relative h-64 bg-gradient-to-br from-cyan-400 to-blue-600">
                <Image
                  src="/placeholder.svg?height=300&width=500"
                  alt="Project 2"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex gap-2 mb-3">
                  <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/30">Web Design</Badge>
                  <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">Development</Badge>
                </div>
                <h3 className="text-2xl font-bold mb-2 text-white">Interactive Portfolio</h3>
                <p className="text-gray-300 mb-4">
                  A dynamic portfolio website with 3D elements and smooth animations.
                </p>
                <Button variant="ghost" className="text-white hover:text-gray-300 p-0">
                  View Project <ExternalLink className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-transparent border-2 border-white/20 hover:border-white/40 overflow-hidden group hover:scale-105 transition-all duration-300">
              <div className="relative h-64 bg-gradient-to-br from-yellow-400 to-orange-600">
                <Image
                  src="/placeholder.svg?height=300&width=500"
                  alt="Project 3"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex gap-2 mb-3">
                  <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/30">Branding</Badge>
                  <Badge className="bg-orange-500/20 text-orange-300 border-orange-500/30">Identity</Badge>
                </div>
                <h3 className="text-2xl font-bold mb-2 text-white">Bold Brand Identity</h3>
                <p className="text-gray-300 mb-4">
                  Complete brand identity with vibrant colors and playful typography.
                </p>
                <Button variant="ghost" className="text-white hover:text-gray-300 p-0">
                  View Project <ExternalLink className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-transparent border-2 border-white/20 hover:border-white/40 overflow-hidden group hover:scale-105 transition-all duration-300">
              <div className="relative h-64 bg-gradient-to-br from-green-400 to-teal-600">
                <Image
                  src="/placeholder.svg?height=300&width=500"
                  alt="Project 4"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex gap-2 mb-3">
                  <Badge className="bg-green-500/20 text-green-300 border-green-500/30">Dashboard</Badge>
                  <Badge className="bg-teal-500/20 text-teal-300 border-teal-500/30">Data Viz</Badge>
                </div>
                <h3 className="text-2xl font-bold mb-2 text-white">Analytics Dashboard</h3>
                <p className="text-gray-300 mb-4">
                  Modern dashboard with colorful data visualizations and intuitive UX.
                </p>
                <Button variant="ghost" className="text-white hover:text-gray-300 p-0">
                  View Project <ExternalLink className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-900/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-black mb-8 text-white">ABOUT ME</h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
            I'm a creative designer who believes in the power of bold colors, playful interactions, and memorable
            experiences. With a passion for pushing boundaries and creating digital magic that makes people smile.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Badge className="bg-pink-500/20 text-pink-300 border-pink-500/30 text-lg px-4 py-2">UI/UX Design</Badge>
            <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 text-lg px-4 py-2">Branding</Badge>
            <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/30 text-lg px-4 py-2">Web Design</Badge>
            <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/30 text-lg px-4 py-2">3D Design</Badge>
            <Badge className="bg-green-500/20 text-green-300 border-green-500/30 text-lg px-4 py-2">Animation</Badge>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-black mb-8 text-white">LET'S CREATE</h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-12">
            Ready to bring your bold ideas to life? Let's make something amazing together!
          </p>

          <div className="flex justify-center gap-6 mb-12">
            <Button
              size="lg"
              className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold px-8 py-4 rounded-full"
            >
              <Mail className="mr-2" /> Get In Touch
            </Button>
          </div>

          <div className="flex justify-center gap-8">
            <Button variant="ghost" size="icon" className="text-gray-400 hover:text-pink-400 w-12 h-12">
              <Github className="w-6 h-6" />
            </Button>
            <Button variant="ghost" size="icon" className="text-gray-400 hover:text-cyan-400 w-12 h-12">
              <Linkedin className="w-6 h-6" />
            </Button>
            <Button variant="ghost" size="icon" className="text-gray-400 hover:text-purple-400 w-12 h-12">
              <Mail className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">© 2024 TomNguyen.design - Crafted with ❤️ and lots of coffee</p>
        </div>
      </footer>
    </div>
  )
}
