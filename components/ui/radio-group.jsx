'use client'

import * as React from 'react'
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'

import { cn } from '@/lib/utils'

const RadioGroup = ({ className, ...props }) => (
  <RadioGroupPrimitive.Root className={cn('flex gap-2', className)} {...props} />
)
RadioGroup.displayName = 'RadioGroup'

const RadioGroupItem = React.forwardRef(({ className, ...props }, ref) => (
  <RadioGroupPrimitive.Item
    ref={ref}
    className={cn(
      'h-4 w-4 rounded-full border bg-background focus:ring-ring focus-visible:outline-none disabled:opacity-50',
      className,
    )}
    {...props}
  />
))
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName

export { RadioGroup, RadioGroupItem }
