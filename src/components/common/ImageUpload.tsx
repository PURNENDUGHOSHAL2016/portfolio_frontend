import { useUploadImageMutation } from "@/services/api/uploadApi"
import { useEffect } from "react"
import { toast } from "sonner"

interface ImageUploadProps {
  value?: string
  onChange?: (value: string) => void
}

export const ImageUpload = ({ value, onChange }: ImageUploadProps) => {
  const [uploadImage, { data, isLoading, isSuccess, isError, error }] =
    useUploadImageMutation()

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) {
      return
    }

    const formData = new FormData()
    formData.append("image", file)

    uploadImage(formData)
  }

  useEffect(() => {
    if (isSuccess && data) {
      onChange?.(data?.imageUrl)
    } else if (isError) {
      toast.error((error as any)?.data?.message)
    }
  }, [isSuccess, data, isError, error])
  return (
    <div>
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        disabled={isLoading}
      />
      {value && (
        <img
          src={value}
          alt="Preview"
          className="h-40 w-full rounded-md border object-cover"
        />
      )}
    </div>
  )
}
