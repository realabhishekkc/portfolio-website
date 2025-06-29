"use client"

import { useRef, useEffect, useState } from "react"
import { useTheme } from "next-themes"

type Node = {
  id: number
  x: number
  y: number
  size: number
  connections: number[]
  color: string
  speed: number
  direction: { x: number; y: number }
}

export default function BackgroundElements() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nodesRef = useRef<Node[]>([])
  const [mousePosition, setMousePosition] = useState<{ x: number; y: number } | null>(null)
  const animationRef = useRef<number>(0)
  const { resolvedTheme } = useTheme()

  // Generate neural network nodes
  useEffect(() => {
    const generateNodes = () => {
      const nodeCount = 40
      const nodes: Node[] = []

      // Create nodes
      for (let i = 0; i < nodeCount; i++) {
        nodes.push({
          id: i,
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          size: Math.random() * 2 + 2,
          connections: [],
          color: resolvedTheme === "dark" ? "#ff3333" : "#cc0000",
          speed: Math.random() * 0.2 + 0.1,
          direction: {
            x: (Math.random() - 0.5) * 2,
            y: (Math.random() - 0.5) * 2,
          },
        })
      }

      // Create connections between nodes
      for (let i = 0; i < nodes.length; i++) {
        const connectionCount = Math.floor(Math.random() * 3) + 1
        const possibleConnections = [...Array(nodes.length).keys()].filter((id) => id !== i)

        for (let j = 0; j < connectionCount; j++) {
          if (possibleConnections.length > 0) {
            const randomIndex = Math.floor(Math.random() * possibleConnections.length)
            const connectionId = possibleConnections[randomIndex]
            nodes[i].connections.push(connectionId)
            possibleConnections.splice(randomIndex, 1)
          }
        }
      }

      nodesRef.current = nodes
    }

    generateNodes()

    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth
        canvasRef.current.height = window.innerHeight
      }
      generateNodes()
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [resolvedTheme])

  // Track mouse position
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  // Draw neural network on canvas
  useEffect(() => {
    if (!canvasRef.current || nodesRef.current.length === 0) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const drawNode = (node: Node) => {
      ctx.beginPath()
      ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2)
      ctx.fillStyle = node.color
      ctx.fill()
    }

    const drawConnections = (nodes: Node[]) => {
      nodes.forEach((node) => {
        node.connections.forEach((connId) => {
          const connectedNode = nodes.find((n) => n.id === connId)
          if (connectedNode) {
            // Calculate distance between nodes
            const dx = connectedNode.x - node.x
            const dy = connectedNode.y - node.y
            const distance = Math.sqrt(dx * dx + dy * dy)

            // Only draw connections if nodes are within a certain distance
            if (distance < 250) {
              // Make line opacity based on distance
              const opacity = 1 - distance / 250

              ctx.beginPath()
              ctx.moveTo(node.x, node.y)
              ctx.lineTo(connectedNode.x, connectedNode.y)
              ctx.strokeStyle =
                resolvedTheme === "dark" ? `rgba(255, 51, 51, ${opacity * 0.5})` : `rgba(204, 0, 0, ${opacity * 0.5})`
              ctx.lineWidth = 1
              ctx.stroke()
            }
          }
        })
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Update node positions
      nodesRef.current = nodesRef.current.map((node) => {
        let newX = node.x + node.speed * node.direction.x
        let newY = node.y + node.speed * node.direction.y

        // Bounce off edges
        if (newX < 0 || newX > canvas.width) {
          node.direction.x *= -1
          newX = node.x
        }

        if (newY < 0 || newY > canvas.height) {
          node.direction.y *= -1
          newY = node.y
        }

        // Handle mouse interaction
        if (mousePosition) {
          const dx = newX - mousePosition.x
          const dy = newY - mousePosition.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          const maxDistance = 150

          if (distance < maxDistance) {
            const angle = Math.atan2(dy, dx)
            const force = ((maxDistance - distance) / maxDistance) * 2

            newX += Math.cos(angle) * force
            newY += Math.sin(angle) * force
          }
        }

        return {
          ...node,
          x: newX,
          y: newY,
        }
      })

      // Draw connections first (so they appear behind nodes)
      drawConnections(nodesRef.current)

      // Draw nodes
      nodesRef.current.forEach(drawNode)

      // Continue animation loop
      animationRef.current = requestAnimationFrame(animate)
    }

    // Start animation
    animate()

    // Cleanup
    return () => {
      cancelAnimationFrame(animationRef.current)
    }
  }, [mousePosition, resolvedTheme])

  return <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full pointer-events-none" />
}
