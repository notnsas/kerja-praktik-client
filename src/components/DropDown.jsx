/* eslint-disable react/prop-types */
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import { CheckIcon, ChevronDownIcon } from '@heroicons/react/20/solid'
import clsx from 'clsx'
import { useState } from 'react'

const DropDown = ({items, formName, selected, setSelected, setHasPredictionChanged}) => {
  
  console.log('selected', selected)
  console.log('items adalah', items)
  return (
    <div>
      <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">{formName}</label>
    <div className="mx-auto block h-8 w-full">
      <Listbox value={selected} onChange={setSelected}>
        <ListboxButton
        onClick={() => {
          console.log("CLICKED selected", setSelected);
          setHasPredictionChanged(false);
        }}
          className={clsx(
            'relative block w-full rounded-lg border border-outline bg-surface-container-highest py-2 pr-8 pl-3 text-left text-sm/6 text-black',
            'focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-white/25'
          )}
        >
          {selected.name}
          <ChevronDownIcon
            className="group pointer-events-none absolute top-2.5 right-2.5 size-4 fill-secondary r"
            aria-hidden="true"
          />
        </ListboxButton>
        <ListboxOptions
          anchor="bottom"
          transition
          className={clsx(
            'z-[999] w-(--button-width) rounded-xl border border-outline-variant bg-surface-container-highest p-1 focus:outline-none mt-1',
            
            // animation base
            'transition duration-100 ease-out',

            // ENTER
            'data-[closed]:opacity-0 data-[closed]:scale-95',

            // OPEN
            'data-[enter]:opacity-100 data-[enter]:scale-100',

            // LEAVE
            'data-[leave]:opacity-0 data-[leave]:scale-95'
          )}
        >
          {items.map((item) => (
            <ListboxOption
              key={item.id}
              value={item}
              className="group flex cursor-default items-center gap-2 rounded-lg px-3 py-1.5 select-none data-focus:bg-black/3"
            >
              <CheckIcon className="invisible size-4 fill-secondary group-data-selected:visible" />
              <div className="text-sm/6 text-on-surface">{item.name}</div>
            </ListboxOption>
          ))}
        </ListboxOptions>
      </Listbox>
    </div>
    </div>
  )
}

export default DropDown