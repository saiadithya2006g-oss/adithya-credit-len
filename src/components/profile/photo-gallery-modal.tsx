
"use client";

import { useState, useEffect, type ReactNode } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type PhotoGalleryModalProps = {
  children: ReactNode;
  userId: string;
  currentAvatar: string;
  onSelect: (imageSrc: string) => void;
};

export function PhotoGalleryModal({ children, userId, currentAvatar, onSelect }: PhotoGalleryModalProps) {
  const [open, setOpen] = useState(false);
  const [gallery, setGallery] = useState<string[]>([]);
  const [selectedImage, setSelectedImage] = useState<string>(currentAvatar);

  useEffect(() => {
    if (open) {
      const storedGallery = JSON.parse(localStorage.getItem(`gallery_${userId}`) || '[]');
      setGallery(storedGallery);
      setSelectedImage(currentAvatar);
    }
  }, [open, userId, currentAvatar]);
  
  useEffect(() => {
    setSelectedImage(currentAvatar);
  }, [currentAvatar]);

  const handleSelect = () => {
    onSelect(selectedImage);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Photo Gallery</DialogTitle>
          <DialogDescription>
            Select a profile picture from your uploaded images.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-96 w-full">
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 p-4">
            {gallery.length > 0 ? (
                gallery.map((src, index) => (
                <div
                    key={index}
                    className="relative aspect-square cursor-pointer group"
                    onClick={() => setSelectedImage(src)}
                >
                    <Image
                    src={src}
                    alt={`Gallery image ${index + 1}`}
                    fill
                    className={cn(
                        "object-cover rounded-md transition-all",
                        selectedImage === src ? "ring-4 ring-primary ring-offset-2" : "group-hover:opacity-80"
                    )}
                    />
                    {selectedImage === src && (
                    <div className="absolute top-1 right-1 bg-primary rounded-full text-primary-foreground p-0.5">
                        <CheckCircle className="h-4 w-4" />
                    </div>
                    )}
                </div>
                ))
            ) : (
                <div className="col-span-full text-center text-muted-foreground py-16">
                    <p>No images uploaded yet.</p>
                    <p className="text-sm">Upload a new photo from your profile page.</p>
                </div>
            )}
            </div>
        </ScrollArea>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">Cancel</Button>
          </DialogClose>
          <Button onClick={handleSelect} disabled={selectedImage === currentAvatar}>
            Set as Profile Picture
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
