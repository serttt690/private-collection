(() => {
  if (window !== window.top) return
  const back = document.createElement('a')
  back.href = '../../'
  back.className = 'collection-back'
  back.textContent = '←'
  back.setAttribute('aria-label', 'Back to Private Collection')
  back.style.cssText = 'all:initial;position:fixed;left:calc(12px + env(safe-area-inset-left));z-index:2147483647;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#151412cc;color:#fff;font:24px/1 system-ui;cursor:pointer;touch-action:manipulation'
  if (location.pathname.includes('/unform/')) back.style.top = 'calc(60px + env(safe-area-inset-top))'
  else back.style.bottom = 'calc(14px + env(safe-area-inset-bottom))'
  const start = history.length
  if (location.search === '?from=desk' && start > 1 && document.referrer.startsWith(new URL('../../',location.href).href)) {
    back.onclick = event => {
      event.preventDefault()
      history.go(Math.min(-1,start-history.length-1))
    }
  }
  document.body.append(back)
})()
