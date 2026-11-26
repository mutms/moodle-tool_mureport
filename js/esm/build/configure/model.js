/**
 * Data of the system report configuration editor and its pure helpers.
 *
 * @module     tool_mureport/configure/model
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const s=t=>{const n=new Map;for(const r of t){const o=r.group??"";n.set(o,[...n.get(o)??[],r])}return[...n.entries()]},u=(t,n,r)=>{const o=n.toLocaleLowerCase().split(/\s+/).filter(e=>e!=="");return o.length===0?t:t.filter(e=>{const i=`${r(e.title)} ${r(e.group??"")} ${e.selector}`.toLocaleLowerCase();return o.every(l=>i.includes(l))})},g=(t,n,r,o)=>{const e=t.indexOf(n),i=t.indexOf(r);if(e===-1||i===-1)return null;let l=o?i+1:i;return e<l&&l--,l===e?null:l};export{g as dropPosition,s as groupItems,u as searchItems};
