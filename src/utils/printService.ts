export const printHTML = (html: string, style: string) => {
  const iframe = document.createElement("iframe")

  iframe.style.position = "fixed"
  iframe.style.right = "0"
  iframe.style.bottom = "0"
  iframe.style.width = "0"
  iframe.style.height = "0"
  iframe.style.border = "none"

  document.body.appendChild(iframe)

  const doc = iframe.contentDocument
  if (!doc) return

  doc.open()
  doc.close()

  if (doc.head) {
    // Salin semua CSS dari halaman utama agar Tailwind dan style global ikut terbawa
    const parentStyles = document.head.querySelectorAll('style, link[rel="stylesheet"]');
    parentStyles.forEach(s => {
      doc.head.appendChild(s.cloneNode(true));
    });

    // Tambahkan custom print style
    const styleElement = doc.createElement('style');
    styleElement.innerHTML = style;
    doc.head.appendChild(styleElement);
  }

  if (doc.body) {
    doc.body.innerHTML = html
  }

  const triggerPrint = () => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        iframe.contentWindow?.focus()
        iframe.contentWindow?.print()

        setTimeout(() => {
          document.body.removeChild(iframe)
        }, 1000)
      })
    })
  }

  // 👇 WAIT FOR IMAGES
  const images = doc.images
  let loaded = 0

  if (images.length === 0) {
    triggerPrint()
  } else {
    for (let img of images) {
      if (img.complete) {
        loaded++
      } else {
        img.onload = img.onerror = () => {
          loaded++
          if (loaded === images.length) {
            triggerPrint()
          }
        }
      }
    }

    // in case all were already cached
    if (loaded === images.length) {
      triggerPrint()
    }
  }
}