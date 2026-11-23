/**
 * The table-fixed-scroll package places the column header cells at the top and the row header cells on the left as you scroll through the page.
 * @author Kirill Goroshko <kirgk25@yandex.ru> (https://github.com/kirgk25)
 */

import { ZIndex } from './enums/zIndex.js';

function prepareHeaderStyle(thead) {
    if (thead.style.backgroundColor === '') {
        thead.style.backgroundColor = 'white';
    }

    thead.style.position = 'relative';
    thead.style.zIndex = ZIndex.HEADER;
}

function transformHeader(thead, transform) {
    thead.style.willChange = 'transform';
    thead.style.transition = 'transform 0.3s ease';

    thead.style.transform = transform;       // Chrome
    thead.style.WebkitTransform = transform; // Safari
    thead.style.MsTransform = transform;     // IE 9
}

function moveHeaders() {
    requestAnimationFrame(() => {
        const tables = document.querySelectorAll('.table-fixed-scroll');
        const scrollTop = window.scrollY;

        for (let i = 0; i < tables.length; i++) {
            const table = tables[i];
            const thead = table.querySelector('thead');
            const tableHeight = table.offsetHeight;
            const offsetTop = table.getBoundingClientRect().top + window.scrollY;
            const difference = Math.round(scrollTop - offsetTop - 2);
            const transform = (difference > 0 && scrollTop < offsetTop + tableHeight)
                ? 'translateY('+difference+'px)'
                : 'initial';

            prepareHeaderStyle(thead);
            transformHeader(thead, transform);
        }
    });
}

export function init() {
    (function () {
        document.addEventListener('DOMContentLoaded', () => {
            moveHeaders();
            document.addEventListener(
                'scroll',
                moveHeaders,
                { capture: true }
            );
        });
    })();
}