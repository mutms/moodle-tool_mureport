/**
 * Data of the system report configuration editor and its pure helpers.
 *
 * @module     tool_mureport/configure/model
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const s=t=>{const n=new Map;for(const o of t){const r=o.group??"";n.set(r,[...n.get(r)??[],o])}return[...n.entries()]},u=(t,n,o)=>{const r=n.toLocaleLowerCase().split(/\s+/).filter(e=>e!=="");return r.length===0?t:t.filter(e=>{const i=`${o(e.title)} ${o(e.group??"")} ${e.selector}`.toLocaleLowerCase();return r.every(l=>i.includes(l))})},g=(t,n,o,r)=>{const e=t.indexOf(n),i=t.indexOf(o);if(e===-1||i===-1)return null;let l=r?i+1:i;return e<l&&l--,l===e?null:l};export{g as dropPosition,s as groupItems,u as searchItems};
