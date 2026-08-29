/**
 * Application entry point — thin bootstrap over the boot kernel.
 */
import '../styles/global.css'
import '../styles/components.css'
import { boot } from './boot.tsx'

const el = document.getElementById('root')
if (el === null) throw new Error('dsh-shell: missing #root')

void boot(el)
