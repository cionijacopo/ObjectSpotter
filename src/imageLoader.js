
export async function loadLocalImage(file) {
  if (!file) {
    throw new Error('No image file selected.')
  }

  const imageUrl = URL.createObjectURL(file)
  const image = new Image()

  try {
    image.src = imageUrl

    await image.decode()

    if (!image.naturalWidth || !image.naturalHeight) {
      throw new Error('Invalid image dimensions.')
    }

    return {
      image,

      release() {
        URL.revokeObjectURL(imageUrl)
      }
    }
  } catch (error) {
    URL.revokeObjectURL(imageUrl)

    throw error
  }
}
