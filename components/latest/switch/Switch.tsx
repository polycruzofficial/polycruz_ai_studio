import React, { FC } from 'react';
import { Switch } from '@headlessui/react';
import CheckIcon from 'components/Icon/CheckIcon';
import CloseIcon from 'components/Icon/CloseIcon';
interface ToggelProps {
    disabled?: boolean,
    icon?: string,
    enabled: boolean,
    large?: boolean,
    onChange: any
}

const Toggle: FC<ToggelProps> = ({ disabled, icon, enabled, large, onChange }) => {
    return (
        large ?
            <Switch
                disabled={disabled}
                checked={enabled}
                onChange={onChange}
                className={`${!disabled && (enabled ? 'bg-primary dark:bg-dark-primary-dark-01 border-transparent' : 'bg-light-light-container dark:bg-black border-light-grey-01 dark:border-grey')}
                            ${disabled && enabled && 'dark:bg-light-light-container/[0.20] bg-light-black-02/[0.20] border-transparent'}
                            ${disabled && !enabled && 'bg-white-light-01/[0.20] border-light-black-02/[0.20] dark:bg-dark-black-02/[0.20] dark:border-light-light-container/[0.20]'}
                                relative inline-flex items-center h-[32px] w-[52px] shrink-0 cursor-pointer rounded-full border transition-colors
                                duration-200 ease-in-out focus:outline-none group`}
            >
                <span className="sr-only">Use setting</span>
                <span
                    aria-hidden="true"
                    className={`${enabled ?
                        `translate-x-6 ${disabled ? 'dark:bg-black bg-white group-hover:ring-transparent' : 'bg-white dark:bg-dark-primary-light group-hover:ring-dark-primary-dark-01/[0.20]'}`
                        : `translate-x-1 ${disabled ? 'dark:bg-light-light-container/[0.38] group-hover:ring-transparent' : 'bg-light-grey-01 dark:bg-grey group-hover:ring-grey/[0.30]'}`}
                        ${disabled && !enabled && 'bg-light-black-02/[0.38]'}
                        flex justify-center items-center group-hover:ring-offset-0 group-hover:ring-[10px]
                            pointer-events-none h-[22px] w-[22px] transform rounded-full shadow-lg transition duration-200 ease-in-out`}
                >
                    {icon && (enabled ?
                        <CheckIcon className={`h-6 w-6 stroke-2 ${disabled ? 'dark:fill-light-light-container/[0.60] fill-light-black-02/[0.38]' : 'fill-light-primary-container dark:fill-primary'}`} /> :
                        <CloseIcon className={`h-6 w-6 stroke-2 ${disabled ? 'dark:fill-dark-grey-dark fill-light-light-container' : 'fill-white dark:fill-black'}`} />
                    )}
                </span>
            </Switch>
            :
            // Small Switch
            <Switch
                disabled={disabled}
                checked={enabled}
                onChange={onChange}
                className={`${!disabled && (enabled ? 'bg-primary dark:bg-dark-primary-dark-01 border-transparent' : 'bg-light-light-container dark:bg-dark-black-light border-light-grey-01 dark:border-grey')}
                            ${disabled && enabled && 'dark:bg-light-light-container/[0.20] bg-light-black-02/[0.20] border-transparent'}
                            ${disabled && !enabled && 'bg-white-light-01/[0.20] border-light-black-02/[0.20] dark:bg-dark-black-02/[0.20] dark:border-light-light-container/[0.20]'}
                                relative inline-flex items-center h-[19px] w-[32px] shrink-0 cursor-pointer rounded-full border transition-colors
                                duration-200 ease-in-out focus:outline-none group`}
            >
                <span className="sr-only">Use setting</span>
                <span
                    aria-hidden="true"
                    className={`${enabled ?
                        `translate-x-3.5 ${disabled ? 'dark:bg-black bg-white group-hover:ring-transparent' : 'bg-white dark:bg-dark-primary-light group-hover:ring-dark-primary-dark-01/[0.20]'}`
                        : `translate-x-0.5  ${disabled ? 'dark:bg-light-light-container/[0.38] group-hover:ring-transparent' : 'bg-light-grey-01 dark:bg-grey group-hover:ring-grey/[0.30]'}`}
                        ${disabled && !enabled && 'bg-light-black-02/[0.38]'}
                        flex justify-center items-center group-hover:ring-offset-0 group-hover:ring-[6px]
                            pointer-events-none h-[13px] w-[13px] transform rounded-full shadow-lg transition duration-200 ease-in-out`}
                >
                    {
                        icon && (enabled ?
                            <CheckIcon className={`h-3 w-3 stroke-2 ${disabled ? 'dark:fill-light-light-container/[0.60] fill-light-black-02/[0.38]' : 'fill-light-primary-container dark:fill-primary'}`} /> :
                            <CloseIcon className={`h-3 w-3 stroke-2 ${disabled ? 'dark:fill-dark-grey-dark fill-light-light-container' : 'fill-white dark:fill-black'}`} />
                        )
                    }
                </span>
            </Switch>

    )
}

export default Toggle;