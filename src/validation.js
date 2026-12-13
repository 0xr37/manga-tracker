const USERNAME_RE = /^[A-Za-z0-9_]{3,30}$/;

function validateUsername(value) {
    return typeof value === 'string' && USERNAME_RE.test(value);
}

function validatePassword(value) {
    return (
        typeof value === 'string' &&
        Buffer.byteLength(value, 'utf8') >= 8 &&
        Buffer.byteLength(value, 'utf8') <= 72
    );
}

function positiveInt(value) {
    if (typeof value === 'number') return Number.isInteger(value) && value > 0;
    return /^\d+$/.test(String(value)) && Number(value) > 0;
}

function dateString(value) {
    if (value === null) return true;
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value))
        return false;
    const d = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

function integerInRange(value, min, max) {
    const number = Number(value);
    return Number.isInteger(number) && number >= min && number <= max;
}

module.exports = {
    validateUsername,
    validatePassword,
    positiveInt,
    dateString,
    integerInRange,
};
