import { JSDOM } from 'jsdom'

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'http://localhost/',
})

const win = dom.window

globalThis.window = win
globalThis.document = win.document
globalThis.navigator = win.navigator
globalThis.Storage = win.Storage
globalThis.localStorage = win.localStorage
globalThis.sessionStorage = win.sessionStorage

for (const key of Object.getOwnPropertyNames(win)) {
  if (!(key in globalThis)) {
    Object.defineProperty(globalThis, key, {
      value: win[key],
      configurable: true,
      writable: true,
    })
  }
}
