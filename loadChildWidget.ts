type LoadWidgetOptions = {
  url: string
  selector: string
  config: Record<string, any>
}

export function loadChildWidget({ url, selector, config }: LoadWidgetOptions) {
  return new Promise<void>((resolve) => {

    // ✅ avoid duplicate script
    if (document.querySelector(`script[src="${url}"]`)) {
      waitForLoader(selector, config, resolve)
      return
    }

    const script = document.createElement('script')
    script.src = url
    script.async = true

    script.onload = () => {
      waitForLoader(selector, config, resolve)
    }

    document.body.appendChild(script)
  })
}

function waitForLoader(selector: string, config: any, resolve: () => void) {
  const interval = setInterval(() => {
    if ((window as any).MenuWidgetLoader) {
      clearInterval(interval)

      ;(window as any).MenuWidgetLoader.mount({
        selector,
        config
      })

      resolve()
    }
  }, 50)
}