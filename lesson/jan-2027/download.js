import { t } from '../../lib/i18n'
export async function offlineSource() {
  const res = await fetch(process.env.NEXT_PUBLIC_BASE_PATH + '/work/resources/classroom.txt', {
    mode: 'same-origin', redirect:'error'
  })
  if (!res.ok) throw new Error('offline source')
  const source = await res.text()
  if (!source.startsWith('<!doctype html>') || source.includes('__next_f')) throw new Error('offline source')
  return source
}
export function downloadFailed() {
  alert(t(document.documentElement.lang === 'en' ? 'en' : 'zh-HK', 'loadFailed'))
}