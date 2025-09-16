function validate_full_name(name) {
    return name && name.trim().length > 0;
}

function validate_Mobile(mobile){
    const cleaned = mobile.replace(/^\+91|^0/, "");
    return /^[6-9]\d{9}$/.test(cleaned)? cleaned: null;
}

function validate_pan_number(pan){
    const upper=pan.toUpperCase();
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return panRegex.test(upper) ? upper : null;
}

module.exports = {
    validate_full_name,
    validate_Mobile,
    validate_pan_number
};