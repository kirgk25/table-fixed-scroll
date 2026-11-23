/**
 * The table-fixed-scroll package places the column header cells at the top and the row header cells on the left as you scroll through the page.
 * @author Kirill Goroshko <kirgk25@yandex.ru> (https://github.com/kirgk25)
 */

import { ZIndex } from './enums/zIndex.js';

function prepareCellStyle(cell) {
    if (cell.style.backgroundColor === '') {
        cell.style.backgroundColor = 'white';
    }

    cell.style.position = 'relative';
    cell.style.zIndex = ZIndex.CELL;
}

function transformCell(cell, transform) {
    cell.style.willChange = 'transform';
    cell.style.transition = 'transform 0.3s ease';

    cell.style.transform = transform;       // Chrome
    cell.style.WebkitTransform = transform; // Safari
    cell.style.MsTransform = transform;     // IE 9
}

function getTableInitialX(table) {
    let tableInitialX = table.dataset.tableInitialX;

    if (tableInitialX === undefined) {
        tableInitialX = table.getBoundingClientRect().left + window.scrollX + 2;
        table.dataset.tableInitialX = tableInitialX;
    }

    return Math.round(tableInitialX);
}

function getCellInitialX(cell) {
    let cellInitialX = cell.dataset.cellInitialX;

    if (cellInitialX === undefined) {
        cellInitialX = cell.getBoundingClientRect().left + window.scrollX + 2;
        cell.dataset.cellInitialX = cellInitialX;
    }

    return Math.round(cellInitialX);
}

function moveCells() {
    requestAnimationFrame(() => {
        const cells = document.querySelectorAll('.table-fixed-scroll-horizontal-cell');

        for (let i = 0; i < cells.length; i++) {
            const cell = cells[i];
            const table = cell.closest('table');
            const tableInitialX = getTableInitialX(table);
            const cellInitialX = getCellInitialX(cell);
            const difference = Math.round(
                window.scrollX - tableInitialX
            );

            const isCellBeforeLeftTableBorder = difference > 0;
            const isCellBeforeRightTableBorder = Math.round(table.getBoundingClientRect().right + tableInitialX   - cellInitialX - cell.offsetWidth) > 0;
            const isCellInTableSpace = isCellBeforeLeftTableBorder && isCellBeforeRightTableBorder;

            const transform = isCellInTableSpace
                ? 'translateX('+difference+'px)'
                : 'initial';

            prepareCellStyle(cell);
            transformCell(cell, transform);
        }
    });
}

export function init() {
    (function () {
        document.addEventListener('DOMContentLoaded', () => {
            moveCells();
            document.addEventListener(
                'scroll',
                moveCells,
                { capture: true }
            );
        });
    })();
}