/**
 * The table-fixed-scroll package places the column header cells at the top and the row header cells on the left as you scroll through the page.
 * @author Kirill Goroshko <kirgk25@yandex.ru> (https://github.com/kirgk25)
 */
import * as tableFixedScrollVertical from './src/table-fixed-scroll-vertical.js';
import * as tableFixedScrollHorizontal from './src/table-fixed-scroll-horizontal-cell.js';

export function init() {
    (function () {
        tableFixedScrollVertical.init();
        tableFixedScrollHorizontal.init();
    })();
}