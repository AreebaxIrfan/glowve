"use client"

import type React from "react"

import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Upload, Camera } from "lucide-react"

export default function ImageUpload({ onImageUpload }: { onImageUpload: (data: string) => void }) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [useCamera, setUseCamera] = useState(false)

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
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setUseCamera(true)
      }
    } catch (err) {
      console.error("Camera access denied:", err)
    }
  }

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d")
      if (ctx) {
        canvasRef.current.width = videoRef.current.videoWidth
        canvasRef.current.height = videoRef.current.videoHeight
        ctx.drawImage(videoRef.current, 0, 0)
        const imageData = canvasRef.current.toDataURL("image/jpeg")

        const stream = videoRef.current.srcObject as MediaStream
        stream.getTracks().forEach((track) => track.stop())

        onImageUpload(imageData)
      }
    }
  }

  if (useCamera) {
    return (
      <div className="w-full space-y-4">
        <video ref={videoRef} autoPlay playsInline className="w-full rounded-lg bg-black" />
        <canvas ref={canvasRef} className="hidden" />
        <div className="flex gap-4">
          <Button onClick={() => setUseCamera(false)} variant="outline" className="flex-1">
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
