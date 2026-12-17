'use client'

import Image from 'next/image'
import { usePathname } from 'next/navigation'

// The site hosts several products under one navbar. The Froben wordmark is
// right for the proof network's pages but names the wrong product on Fermah
// Pay's, so that section gets the bare Fermah wordmark with its own name.
export function NavbarLogo() {
  const isFermahPay = usePathname().split('/')[1] === 'fermah-pay'

  return (
    <span className="flex items-center gap-2">
      {isFermahPay ? (
        <span className="flex items-center gap-[6px]">
          <Image src="/images/fermah-wordmark.svg" alt="Fermah" width={99} height={19} />
          <span className="text-[23px] font-medium leading-[19px] tracking-[-0.01em] text-white">Pay</span>
        </span>
      ) : (
        <Image src="/images/fermah-froben-logo.svg" alt="Fermah Froben" width={180} height={19} />
      )}
      <span className="text-sm font-normal text-gray-500 dark:text-gray-400">Docs</span>
    </span>
  )
}
