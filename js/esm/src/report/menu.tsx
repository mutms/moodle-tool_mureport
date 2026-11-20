// This file is part of MuTMS suite of plugins for Moodle™ LMS.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

/**
 * Dropdown menu or popover floating over the page, rendered into the body so scrolling containers never grow or clip it.
 *
 * Closed by Escape, a click outside, scrolling of the page or resizing, the same as native menus.
 *
 * @module     tool_mureport/report/menu
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject} from 'react';
import {createPortal} from 'react-dom';
import {PANEL_CLASS} from '@moodle/lms/tool_mulib/picker/panel';

/** Minimal distance from the viewport edge. */
const MARGIN = 4;

/** Menu props. */
export interface MenuProps {
    /** Button opening the menu. */
    anchor: RefObject<HTMLElement | null>;
    /** Align the right edge of the menu with the right edge of the button. */
    alignEnd?: boolean;
    /** Classes of the floating element, dropdown menu by default. */
    className?: string;
    onClose: () => void;
    children: ReactNode;
}

/**
 * Floating menu below or above the button, menus taller than the space on both sides get the bigger one and scroll.
 *
 * @param props
 * @returns element
 */
const Menu = ({anchor, alignEnd = false, className = 'dropdown-menu show', onClose, children}: MenuProps): ReactNode => {
    const ref = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState<{top: number; left: number; maxHeight?: number} | null>(null);

    useLayoutEffect(() => {
        const button = anchor.current;
        const menu = ref.current;
        if (!button || !menu) {
            return;
        }
        const rect = button.getBoundingClientRect();
        const width = menu.offsetWidth;
        const height = menu.offsetHeight;
        let left = alignEnd ? rect.right - width : rect.left;
        left = Math.max(MARGIN, Math.min(left, window.innerWidth - width - MARGIN));
        const below = window.innerHeight - rect.bottom - 2 - MARGIN;
        const above = rect.top - 2 - MARGIN;
        if (height <= below) {
            setPosition({top: rect.bottom + 2, left});
        } else if (height <= above) {
            setPosition({top: rect.top - height - 2, left});
        } else if (below >= above) {
            setPosition({top: rect.bottom + 2, left, maxHeight: below});
        } else {
            setPosition({top: MARGIN, left, maxHeight: above});
        }
    }, [anchor, alignEnd]);

    useEffect(() => {
        const inPicker = (target: EventTarget | null): boolean => target instanceof Element && !!target.closest(`.${PANEL_CLASS}`);
        const click = (event: MouseEvent): void => {
            const target = event.target as Node;
            if (!ref.current?.contains(target) && !anchor.current?.contains(target) && !inPicker(event.target)) {
                onClose();
            }
        };
        const key = (event: KeyboardEvent): void => {
            const nested = (event.target as Element | null)?.closest?.('[role="dialog"], [role="combobox"][aria-expanded="true"]');
            if (event.key === 'Escape' && !(nested && ref.current?.contains(nested)) && !inPicker(event.target)) {
                event.stopPropagation();
                onClose();
                anchor.current?.focus();
            }
        };
        const close = (event: Event): void => {
            if (!ref.current?.contains(event.target as Node) && !inPicker(event.target)) {
                onClose();
            }
        };
        document.addEventListener('mousedown', click);
        document.addEventListener('keydown', key, true);
        const frame = window.requestAnimationFrame(() => window.addEventListener('scroll', close, true));
        window.addEventListener('resize', close);
        return () => {
            window.cancelAnimationFrame(frame);
            document.removeEventListener('mousedown', click);
            document.removeEventListener('keydown', key, true);
            window.removeEventListener('scroll', close, true);
            window.removeEventListener('resize', close);
        };
    }, [anchor, onClose]);

    return createPortal(
        <div ref={ref} className={`${className} tool_mureport-menu`}
            style={{position: 'fixed', top: position?.top ?? 0, left: position?.left ?? 0,
                maxHeight: position?.maxHeight, overflowY: position?.maxHeight ? 'auto' : undefined,
                opacity: position ? 1 : 0, pointerEvents: position ? undefined : 'none'}}>
            {children}
        </div>,
        document.body,
    );
};

export default Menu;
