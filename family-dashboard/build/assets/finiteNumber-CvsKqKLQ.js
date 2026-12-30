function n(n){if("number"!=typeof n&&"string"!=typeof n)return null;if("string"==typeof n&&!n.trim())return null;const r=Number(n);return Number.isFinite(r)?r:null}export{n as f};
