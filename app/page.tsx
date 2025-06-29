"use client"

import { useState, useEffect } from "react"
import { TypeAnimation } from "react-type-animation"
import { motion, AnimatePresence } from "framer-motion"
import { useTheme } from "next-themes"
import Link from "next/link"
import Image from "next/image"
import { Github, Linkedin, Twitter, Mail, Moon, Sun, Menu, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { useMobile } from "@/hooks/use-mobile"
import BackgroundElements from "@/components/background-elements"
import MagneticButton from "@/components/magnetic-button"
import TimelineItem from "@/components/timeline-item"
import ProjectCard from "@/components/project-card"
import ContactForm from "@/components/contact-form"

export default function Portfolio() {
  const { theme, setTheme } = useTheme()
  const isMobile = useMobile()
  const [mounted, setMounted] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("skills")

  // Ensure theme is only accessed client-side
  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleMenu = () => setMenuOpen(!menuOpen)
  const closeMenu = () => setMenuOpen(false)

  const scrollToSection = (sectionId: string, tab?: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      if (tab) {
        setActiveTab(tab)
      }
      closeMenu()
    }
  }

  const navItems = [
    { name: "About", href: "#about" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Skills", href: "#portfolio", tab: "skills" },
    { name: "Experience", href: "#portfolio", tab: "experience" },
    { name: "Projects", href: "#portfolio", tab: "projects" },
    { name: "Contact", href: "#contact" },
  ]

  const skills = [
    { name: "JavaScript", level: 90 },
    { name: "React", level: 85 },
    { name: "Node.js", level: 80 },
    { name: "Python", level: 75 },
    { name: "Data Science", level: 70 },
    { name: "Machine Learning", level: 65 },
  ]

  const experiences = [
    {
      title: "Senior Frontend Developer",
      company: "Tech Innovations Inc.",
      period: "2021 - Present",
      description:
        "Led development of multiple web applications using React, Next.js, and TypeScript. Implemented CI/CD pipelines and improved performance by 40%.",
    },
    {
      title: "Data Scientist",
      company: "Data Insights Co.",
      period: "2019 - 2021",
      description:
        "Developed machine learning models for predictive analytics. Created data visualization dashboards that increased client decision-making efficiency by 30%.",
    },
    {
      title: "Web Developer",
      company: "Creative Solutions",
      period: "2017 - 2019",
      description:
        "Built responsive websites and web applications for various clients. Specialized in frontend development with React and Vue.js.",
    },
  ]

  const projects = [
    {
      title: "SasaGrup Pty Ltd Cleaning Services Website",
      description: "Complete digital solution for a cleaning business including WordPress development, SEO optimization, and custom logo design to establish strong online presence.",
      tags: ["Wordpress", "SEO", "Logo Design", "Web Development", "Elementor"],
      image: "/Portfolio-SasaGrup.png?height=200&width=300",
      link: "#",
    },
    {
      title: "Tech Trends Central Blog Platform",
      description: "Built a WordPress-powered tech blog platform and created engaging articles covering the latest technology trends and industry insights.",
      tags: ["Wordpress", "Content Creation", "SEO", "Blog"],
      image: "/WebNetic Portfolio - TechTrendsCentral.png?height=200&width=300",
      link: "#",
    },
    {
      title: "Real-time Collaboration Tool",
      description: "A tool that allows teams to collaborate on documents in real-time.",
      tags: ["React", "Socket.io", "Express", "Redis"],
      image: "/placeholder.svg?height=200&width=300",
      link: "#",
    },
  ]

  const education = [
    {
      degree: "Master of Information Technology (Professional Computing)",
      institution: "Swinburne University of Technology",
      period: "2022 - 2024",
      description: "Specialized in Software Development and Cloud Computing.",
    },
    {
      degree: "Bachelor of Honorable Science in Computing",
      institution: "London Metropolitan University (Islignton College)",
      period: "2018 - 2021",
      description: "Graduated with honors. Focused on web and software development.",
    },
  ]

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none">
        <BackgroundElements />
      </div>

      {/* Sticky Navigation */}
      <header className="fixed top-0 z-50 w-full backdrop-blur-md bg-background/80 border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold flex items-center gap-2">
            <Image src="/Abhishek.png" alt="Logo" width={50} height={50} className="h-8 w-auto" />
            <span className="hidden sm:inline">Abhishek Bikram KC</span>
          </Link>

          {/* Mobile Menu Button */}
          {isMobile && (
            <Button variant="ghost" size="icon" onClick={toggleMenu} aria-label="Toggle menu">
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          )}

          {/* Desktop Navigation */}
          {!isMobile && (
            <nav className="flex items-center gap-6">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium hover:text-primary transition-colors"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.href.substring(1), item.tab)
                  }}
                >
                  {item.name}
                </a>
              ))}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
            </nav>
          )}
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isMobile && menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-background border-b border-border"
            >
              <nav className="flex flex-col py-4">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="px-4 py-2 text-sm font-medium hover:bg-muted"
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(item.href.substring(1), item.tab)
                    }}
                  >
                    {item.name}
                  </a>
                ))}
                <Button
                  variant="ghost"
                  className="mx-4 mt-2 justify-start"
                  onClick={() => {
                    setTheme(theme === "dark" ? "light" : "dark")
                    closeMenu()
                  }}
                >
                  {theme === "dark" ? (
                    <>
                      <Sun className="h-4 w-4 mr-2" /> Light Mode
                    </>
                  ) : (
                    <>
                      <Moon className="h-4 w-4 mr-2" /> Dark Mode
                    </>
                  )}
                </Button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center overflow-hidden">
          <div className="container mx-auto px-4 z-10 py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto text-center"
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Hi, I&apos;m <span className="text-primary">Abhishek KC</span>
              </h1>
              <div className="text-xl md:text-3xl font-medium mb-8 h-16">
                <TypeAnimation
                  sequence={[
                    "Frontend Developer",
                    1000,
                    "Data Scientist",
                    1000,
                    "UI/UX Designer",
                    1000,
                    "Problem Solver",
                    1000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Number.POSITIVE_INFINITY}
                />
              </div>
              <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
                Building innovative digital experiences with a focus on performance, accessibility, and cutting-edge
                technology.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <MagneticButton>
                  <Button size="lg" asChild>
                    <a
                      href="#portfolio"
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToSection("portfolio")
                      }}
                    >
                      View My Work
                    </a>
                  </Button>
                </MagneticButton>
                <MagneticButton>
                  <Button size="lg" variant="outline" asChild>
                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToSection("contact")
                      }}
                    >
                      Contact Me
                    </a>
                  </Button>
                </MagneticButton>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="min-h-screen py-20 bg-muted/30 flex items-center">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-center mb-16">About Me</h2>
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div className="relative">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="relative rounded-lg overflow-hidden aspect-square max-w-md mx-auto"
                  >
                    <Image
                      src="/abhishek-kc-animated.webp?height=400&width=400"
                      alt="Abhishek KC"
                      width={400}
                      height={400}
                      className="object-cover"
                    />
                  </motion.div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4">Who am I?</h3>
                  <p className="text-muted-foreground mb-6">
                    Over the past 8 years as a freelance developer, I've had the opportunity to work on everything from simple WordPress sites to complex web applications. My skillset has evolved with the industry - from traditional web development and SEO to more recent areas like prompt engineering and AI integration.
                  </p>
                  <p className="text-muted-foreground mb-6">
                    I believe the best digital solutions come from really understanding the problem you're trying to solve. That's why I spend time learning about your business and your users before diving into the technical work. The result is websites and applications that don't just look professional, but actually work hard for your business.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {["JavaScript", "React", "Next.js", "Python", "Data Science", "Machine Learning"].map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-sm">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <MagneticButton>
                      <Button size="sm" variant="outline" className="rounded-full" asChild>
                        <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-2" />
                          GitHub
                        </Link>
                      </Button>
                    </MagneticButton>
                    <MagneticButton>
                      <Button size="sm" variant="outline" className="rounded-full" asChild>
                        <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                          <Linkedin className="h-4 w-4 mr-2" />
                          LinkedIn
                        </Link>
                      </Button>
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio" className="min-h-screen py-20 flex items-center">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-center mb-16">My Portfolio</h2>

              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-4 mb-10">
                  <TabsTrigger value="skills">Skills</TabsTrigger>
                  <TabsTrigger value="experience">Experience</TabsTrigger>
                  <TabsTrigger value="projects">Projects</TabsTrigger>
                  <TabsTrigger value="education">Education</TabsTrigger>
                </TabsList>

                {/* Skills Tab */}
                <TabsContent value="skills" id="skills">
                  <div className="grid md:grid-cols-2 gap-10">
                    <Card>
                      <CardHeader>
                        <CardTitle>Technical Skills</CardTitle>
                        <CardDescription>My proficiency in various technologies and tools</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {skills.map((skill) => (
                          <div key={skill.name} className="space-y-2">
                            <div className="flex justify-between">
                              <span className="font-medium">{skill.name}</span>
                              <span>{skill.level}%</span>
                            </div>
                            <Progress value={skill.level} className="h-2" />
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <div className="space-y-6">
                      <Card>
                        <CardHeader>
                          <CardTitle>Frontend Development</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="flex flex-wrap gap-2">
                            {[
                              "HTML",
                              "CSS",
                              "JavaScript",
                              "TypeScript",
                              "React",
                              "Next.js",
                              "Vue.js",
                              "Tailwind CSS",
                              "Framer Motion",
                            ].map((tech) => (
                              <Badge key={tech} variant="outline" className="text-sm">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle>Backend Development</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="flex flex-wrap gap-2">
                            {[
                              "Node.js",
                              "Express",
                              "Python",
                              "Django",
                              "Flask",
                              "MongoDB",
                              "PostgreSQL",
                              "Firebase",
                              "AWS",
                            ].map((tech) => (
                              <Badge key={tech} variant="outline" className="text-sm">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle>Data Science</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="flex flex-wrap gap-2">
                            {[
                              "Python",
                              "Pandas",
                              "NumPy",
                              "Scikit-learn",
                              "TensorFlow",
                              "PyTorch",
                              "Matplotlib",
                              "Jupyter",
                              "R",
                            ].map((tech) => (
                              <Badge key={tech} variant="outline" className="text-sm">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>

                {/* Experience Tab */}
                <TabsContent value="experience" id="experience">
                  <div className="space-y-10">
                    {experiences.map((exp, index) => (
                      <TimelineItem
                        key={index}
                        title={exp.title}
                        subtitle={exp.company}
                        period={exp.period}
                        description={exp.description}
                        isLast={index === experiences.length - 1}
                      />
                    ))}
                  </div>
                </TabsContent>

                {/* Projects Tab */}
                <TabsContent value="projects" id="projects">
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                      <ProjectCard
                        key={index}
                        title={project.title}
                        description={project.description}
                        tags={project.tags}
                        image={project.image}
                        link={project.link}
                      />
                    ))}
                  </div>
                </TabsContent>

                {/* Education Tab */}
                <TabsContent value="education">
                  <div className="space-y-10">
                    {education.map((edu, index) => (
                      <TimelineItem
                        key={index}
                        title={edu.degree}
                        subtitle={edu.institution}
                        period={edu.period}
                        description={edu.description}
                        isLast={index === education.length - 1}
                      />
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="min-h-screen py-20 bg-muted/30 flex items-center">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-center mb-16">Get In Touch</h2>
              <div className="grid md:grid-cols-2 gap-10">
                <div>
                  <h3 className="text-2xl font-bold mb-4">Contact Information</h3>
                  <p className="text-muted-foreground mb-8">
                    Feel free to reach out to me for collaboration, job opportunities, or just to say hello. I&apos;m
                    always open to discussing new projects and creative ideas.
                  </p>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary/10 p-3 rounded-full">
                        <Mail className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Email</p>
                        <p className="text-muted-foreground">john.doe@example.com</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-primary/10 p-3 rounded-full">
                        <Linkedin className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">LinkedIn</p>
                        <p className="text-muted-foreground">linkedin.com/in/johndoe</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-primary/10 p-3 rounded-full">
                        <Twitter className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Twitter</p>
                        <p className="text-muted-foreground">@johndoe</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
                      <Button size="icon" variant="outline" className="rounded-full">
                        <Github className="h-5 w-5" />
                        <span className="sr-only">GitHub</span>
                      </Button>
                    </Link>
                    <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                      <Button size="icon" variant="outline" className="rounded-full">
                        <Linkedin className="h-5 w-5" />
                        <span className="sr-only">LinkedIn</span>
                      </Button>
                    </Link>
                    <Link href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                      <Button size="icon" variant="outline" className="rounded-full">
                        <Twitter className="h-5 w-5" />
                        <span className="sr-only">Twitter</span>
                      </Button>
                    </Link>
                  </div>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Send Me a Message</CardTitle>
                    <CardDescription>I&apos;ll get back to you as soon as possible.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ContactForm />
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="py-6 border-t">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <Image src="/logo.png" alt="Logo" width={24} height={24} className="h-6 w-auto" />
              <span className="font-bold">John Doe</span>
            </div>
            <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} John Doe. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                Privacy Policy
              </Link>
              <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
