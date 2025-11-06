"use client"

import type React from "react"

import { useRef, useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Upload, Camera } from "lucide-react"

export default function ImageUpload({ onImageUpload }: { onImageUpload: (data: string) => void }) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const [useCamera, setUseCamera] = useState(false)
  const [cameraError, setCameraError] = useState<string | null>(null)

  useEffect(() => {
    if (videoRef.current && useCamera) {
      const handleLoadedMetadata = () => {
        console.log("[v0] Video loaded - dimensions:", videoRef.current?.videoWidth, "x", videoRef.current?.videoHeight)
      }

      videoRef.current.addEventListener("loadedmetadata", handleLoadedMetadata)
      return () => {
        videoRef.current?.removeEventListener("loadedmetadata", handleLoadedMetadata)
      }
    }
  }, [useCamera])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        onImageUpload(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const startCamera = async () => {
    try {
      setCameraError(null)
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      })

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        streamRef.current = stream
        setUseCamera(true)
      }
    } catch (err) {
      console.error("[v0] Camera error:", err)
      let errorMsg = "Unable to access camera. Please check permissions."
      if (err instanceof DOMException) {
        if (err.name === "NotAllowedError") {
          errorMsg = "Camera permission denied. Please enable camera access in settings."
        } else if (err.name === "NotFoundError") {
          errorMsg = "No camera found on this device."
        }
      }
      setCameraError(errorMsg)
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    setUseCamera(false)
    setCameraError(null)
  }

  const capturePhoto = async () => {
    if (videoRef.current && canvasRef.current) {
      try {
        if (videoRef.current.videoWidth === 0 || videoRef.current.videoHeight === 0) {
          setCameraError("Waiting for camera to initialize. Please try again in a moment.")
          return
        }

        const ctx = canvasRef.current.getContext("2d")
        if (!ctx) {
          throw new Error("Could not get canvas context")
        }

        canvasRef.current.width = videoRef.current.videoWidth
        canvasRef.current.height = videoRef.current.videoHeight

        ctx.drawImage(videoRef.current, 0, 0)
        const imageData = canvasRef.current.toDataURL("image/jpeg", 0.9)

        if (!imageData || imageData === "data:,") {
          throw new Error("Failed to capture image from camera")
        }

        console.log("[v0] Photo captured successfully")
        stopCamera()
        onImageUpload(imageData)
      } catch (err) {
        console.error("[v0] Capture error:", err)
        setCameraError("Failed to capture photo. Please try again.")
      }
    }
  }

  if (useCamera) {
    return (
      <div className="w-full space-y-4">
        <div className="relative bg-black rounded-lg overflow-hidden">
          <video ref={videoRef} autoPlay playsInline className="w-full aspect-video object-cover bg-black" />
        </div>
        <canvas ref={canvasRef} className="hidden" />

        {cameraError && (
          <div className="p-3 bg-red-100 border border-red-300 rounded-lg text-sm text-red-800">{cameraError}</div>
        )}

        <div className="flex gap-4">
          <Button onClick={stopCamera} variant="outline" className="flex-1 bg-transparent">
            Cancel
          </Button>
          <Button onClick={capturePhoto} className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
            <Camera className="w-4 h-4 mr-2" />
            Capture
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />

      <div className="grid grid-cols-2 gap-4">
        <Button
          onClick={() => fileInputRef.current?.click()}
          className="bg-primary hover:bg-primary/90 text-primary-foreground h-32 flex flex-col gap-2"
        >
          <Upload className="w-6 h-6" />
          Upload Photo
        </Button>
        <Button onClick={startCamera} variant="outline" className="h-32 flex flex-col gap-2 bg-transparent">
          <Camera className="w-6 h-6" />
          Take Photo
        </Button>
      </div>

      <div className="card-subtle p-6 text-center text-sm text-muted-foreground">
        <p className="font-semibold text-foreground mb-2">Tips for best results:</p>
        <ul className="space-y-1 text-left">
          <li>• Use natural daylight</li>
          <li>• Face the light source</li>
          <li>• No filters or makeup</li>
          <li>• Clean phone lens</li>
        </ul>
      </div>
    </div>
  )
}
