import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Accordion({ data, defActive }) {
    // Determine initial active index if any
    const [activeIndex, setActiveIndex] = useState(defActive ?? null);

    return (
        <div className="w-full">
            <div className="mx-auto w-full max-w-lg">
                {Object.entries(data).map(([title, item], index) => (
                    <Disclosure 
                        key={title} 
                        as="div" 
                        className="pt-1" 
                        defaultOpen={index === defActive}
                    >
                        {({ open }) => (
                            <>
                                <DisclosureButton
                                    className={`group flex w-full gap-3 items-center rounded-lg px-2 py-2 text-sm transition-all duration-200 ease-in-out cursor-pointer hover:bg-[var(--black-50)]
                                    ${(activeIndex === index) ? 'bg-[var(--black-50)]' : ''} relative`}
                                    onClick={() => setActiveIndex(index)}
                                >
                                    {/* Active Indicator Line */}
                                    {activeIndex === index && (
                                        <motion.div 
                                            layoutId="activeIndicator"
                                            className="absolute left-0 w-[4px] h-4 bg-black rounded-r-full"
                                        />
                                    )}

                                    {/* Arrow */}
                                    <div className="w-4 h-4 flex items-center justify-center">
                                        {item.inner?.length > 0 && (
                                            <ChevronRight 
                                                size={16} 
                                                className={`text-[var(--black-40)] transition-transform duration-200 ${open ? 'rotate-90' : ''}`} 
                                            />
                                        )}
                                    </div>

                                    {/* Icon & Title */}
                                    <div className="flex gap-2 items-center text-[var(--black-80)]">
                                        <item.icon size={18} className="text-[var(--black-80)]" />
                                        <span className="font-medium">{title}</span>
                                    </div>
                                </DisclosureButton>

                                <AnimatePresence>
                                    {open && item.inner?.length > 0 && (
                                        <DisclosurePanel 
                                            static
                                            as={motion.div}
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="mt-1 flex flex-col gap-1 pb-2">
                                                {item.inner.map((subItem) => (
                                                    <a 
                                                        key={subItem} 
                                                        href="#" 
                                                        className="block pl-11 py-1.5 text-sm text-[var(--black-40)] hover:text-black transition-colors"
                                                    >
                                                        {subItem}
                                                    </a>
                                                ))}
                                            </div>
                                        </DisclosurePanel>
                                    )}
                                </AnimatePresence>
                            </>
                        )}
                    </Disclosure>
                ))}
            </div>
        </div>
    );
}